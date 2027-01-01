import streamDeck, {
  action, Action, DidReceiveSettingsEvent, KeyDownEvent, KeyUpEvent, SendToPluginEvent, SingletonAction, WillAppearEvent, WillDisappearEvent,
} from '@elgato/streamdeck';
import { claudeLogo, openAiLogo } from '../services/appLogos';
import { DesktopSessionClient } from '../services/DesktopSessionClient';
import { DetectedProject, detectProjects, pickUnused } from '../services/detect';
import { OpenAiProjects } from '../services/OpenAiProjects';
import { OpenAiSessionClient } from '../services/OpenAiSessionClient';
import { openDesktopSession, openUrl } from '../services/openDesktopSession';
import { openOpenAiSession } from '../services/openOpenAiSession';
import { chatGptProjectId, isNewButton, openProject, projectImage, summarizeProject } from '../services/project';
import { addThreads, RemoteThreads } from '../services/RemoteThreads';
import { startInProject } from '../services/startSession';

type ProjectSettings = {
  /** Label on the button */
  name?: string;
  /** Folder the project works in on this Mac */
  folder?: string;
  /** The project's claude.ai or chatgpt.com address */
  url?: string;
};

const POLL_MS = 1000;
const HOLD_MS = 500;

/**
 * Shows what a project's sessions on this Mac are doing, and opens the one asking. With none asking, it
 * opens a Claude Project, or a ChatGPT project's latest chat. Holding it starts a new session in the project.
 */
@action({ UUID: 'com.chfields.ghostty-claude.project' })
export class ProjectAction extends SingletonAction<ProjectSettings> {
  private readonly sessions = new DesktopSessionClient();
  private readonly remoteThreads = new RemoteThreads();
  private readonly openAiSessions = new OpenAiSessionClient();
  private readonly openAiProjects = new OpenAiProjects();
  private buttons = new Map<string, { button: Action; settings: ProjectSettings; shown: string }>();
  private timer: NodeJS.Timeout | null = null;
  private polling = false;
  /** Buttons held down, but not yet for long enough to start a session */
  private holds = new Map<string, NodeJS.Timeout>();

  override async onWillAppear(ev: WillAppearEvent<ProjectSettings>): Promise<void> {
    this.buttons.set(ev.action.id, { button: ev.action, settings: ev.payload.settings, shown: '' });
    this.timer ??= setInterval(() => void this.poll(), POLL_MS);
    await this.pickProject(ev.action);
    await this.poll();
  }

  /** Changed in the settings screen */
  override async onDidReceiveSettings(ev: DidReceiveSettingsEvent<ProjectSettings>): Promise<void> {
    const entry = this.buttons.get(ev.action.id);
    if (entry) entry.settings = ev.payload.settings;
    await this.poll();
  }

  /** The settings screen has opened and wants the list of projects */
  override async onSendToPlugin(ev: SendToPluginEvent<object, ProjectSettings>): Promise<void> {
    await ev.action.sendToPropertyInspector({ projects: await this.detectAll() });
  }

  override onWillDisappear(ev: WillDisappearEvent<ProjectSettings>): void {
    this.endHold(ev.action.id);
    this.buttons.delete(ev.action.id);
    if (this.buttons.size === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /** Held long enough, it starts a session without waiting to be let go */
  override onKeyDown(ev: KeyDownEvent<ProjectSettings>): void {
    this.endHold(ev.action.id);
    this.holds.set(ev.action.id, setTimeout(() => {
      this.holds.delete(ev.action.id);
      void this.attempt(ev.action, () => startInProject(ev.payload.settings, id => this.openAiProjects.localId(id)));
    }, HOLD_MS));
  }

  override async onKeyUp(ev: KeyUpEvent<ProjectSettings>): Promise<void> {
    if (this.endHold(ev.action.id)) await this.attempt(ev.action, () => this.open(ev.payload.settings));
  }

  /** @returns whether the button was still waiting to count as held */
  private endHold(id: string): boolean {
    clearTimeout(this.holds.get(id));
    return this.holds.delete(id);
  }

  private async attempt(button: Action, run: () => Promise<void>): Promise<void> {
    try {
      await run();
    } catch (err) {
      streamDeck.logger.warn(`Could not open the project: ${err}`);
      await button.showAlert();
    }
  }

  private async open({ folder, url }: ProjectSettings): Promise<void> {
    const chatGptId = chatGptProjectId(url);
    if (chatGptId) return this.openChatGptProject(chatGptId);
    const { askingId } = summarizeProject(await this.sessions.getSessions(), folder ?? '');
    await (askingId ? openDesktopSession(askingId) : openProject(url));
  }

  private async openChatGptProject(id: string): Promise<void> {
    const chats = (await this.openAiProjects.chats()).filter(chat => chat.project === id);
    const { askingId } = summarizeProject(await this.openAiSessions.getSessions(), new Set(chats.map(chat => chat.id)));
    const chat = chats.find(each => each.id === askingId) ?? chats[0];
    // The app has no link for a project, only for the chats in it
    await (chat ? openOpenAiSession(chat.id, chat.kind) : openUrl(`https://chatgpt.com/g/${id}/project`));
  }

  private async detectAll(): Promise<DetectedProject[]> {
    return [...await detectProjects(), ...await this.openAiProjects.list()];
  }

  /** Set a newly added button to a project that isn't on another button on this page */
  private async pickProject(button: Action): Promise<void> {
    const entry = this.buttons.get(button.id);
    if (!entry || !isNewButton(entry.settings)) return;
    const projects = await this.detectAll();
    // Nothing below waits before the choice is stored, so two new buttons can't pick the same one
    const project = pickUnused(projects, [...this.buttons.values()].map(other => other.settings));
    if (!project || !isNewButton(entry.settings)) return;
    entry.settings = { ...project };
    await button.setSettings(entry.settings);
  }

  private async poll(): Promise<void> {
    if (this.polling) return;
    this.polling = true;
    try {
      // Read once for all buttons, and only what they need
      const claude = once(() => this.sessions.getSessions());
      const chatGpt = once(() => Promise.all([this.openAiSessions.getSessions(), this.openAiProjects.chats()]));
      const summarize = async (folder: string, chatGptId?: string) => {
        if (!chatGptId) return summarizeProject(addThreads(await claude(), await this.remoteThreads.itemsFor(folder)), folder);
        const [items, chats] = await chatGpt();
        return summarizeProject(items, new Set(chats.filter(chat => chat.project === chatGptId).map(chat => chat.id)));
      };
      // Settled separately, so a problem with one button can't stop the others updating
      const results = await Promise.allSettled([...this.buttons.values()].map(async entry => {
        const { name, folder, url } = entry.settings;
        const chatGptId = chatGptProjectId(url);
        const summary = await summarize(folder ?? '', chatGptId);
        const image = chatGptId
          ? projectImage(name || 'Project', summary, openAiLogo(), 'no recent chats')
          : projectImage(name || 'Project', summary, claudeLogo());
        if (image !== entry.shown) {
          await entry.button.setImage(image);
          streamDeck.logger.info(`Project ${name || 'Project'}: ${summary.state ?? 'none'}, ${summary.count}`);
          entry.shown = image;
        }
      }));
      const failed = results.find(result => result.status === 'rejected');
      if (failed) throw failed.reason;
    } catch (err) {
      streamDeck.logger.warn(`Could not update project buttons: ${err}`);
    } finally {
      this.polling = false;
    }
  }
}

function once<T>(read: () => Promise<T>): () => Promise<T> {
  let result: Promise<T> | undefined;
  return () => result ??= read();
}
