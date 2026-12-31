import streamDeck, {
  action, Action, DidReceiveSettingsEvent, KeyDownEvent, SendToPluginEvent, SingletonAction, WillAppearEvent, WillDisappearEvent,
} from '@elgato/streamdeck';
import { claudeLogo } from '../services/appLogos';
import { DesktopSessionClient } from '../services/DesktopSessionClient';
import { detectProjects, pickUnused } from '../services/detect';
import { openDesktopSession } from '../services/openDesktopSession';
import { isNewButton, openProject, projectImage, summarizeProject } from '../services/project';

type ProjectSettings = {
  /** Label on the button */
  name?: string;
  /** Folder the project works in on this Mac */
  folder?: string;
  /** The project's claude.ai address */
  url?: string;
};

const POLL_MS = 1000;

/** Shows what a Claude Project's sessions on this Mac are doing, and opens the one asking, or the project */
@action({ UUID: 'com.chfields.ghostty-claude.project' })
export class ProjectAction extends SingletonAction<ProjectSettings> {
  private readonly sessions = new DesktopSessionClient();
  private buttons = new Map<string, { button: Action; settings: ProjectSettings; shown: string }>();
  private timer: NodeJS.Timeout | null = null;
  private polling = false;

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
    await ev.action.sendToPropertyInspector({ projects: await detectProjects() });
  }

  override onWillDisappear(ev: WillDisappearEvent<ProjectSettings>): void {
    this.buttons.delete(ev.action.id);
    if (this.buttons.size === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  override async onKeyDown(ev: KeyDownEvent<ProjectSettings>): Promise<void> {
    const { folder, url } = ev.payload.settings;
    try {
      const { askingId } = summarizeProject(await this.sessions.getSessions(), folder ?? '');
      await (askingId ? openDesktopSession(askingId) : openProject(url));
    } catch (err) {
      streamDeck.logger.warn(`Could not open the project: ${err}`);
      await ev.action.showAlert();
    }
  }

  /** Set a newly added button to a project that isn't on another button on this page */
  private async pickProject(button: Action): Promise<void> {
    const entry = this.buttons.get(button.id);
    if (!entry || !isNewButton(entry.settings)) return;
    const projects = await detectProjects();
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
      const items = await this.sessions.getSessions();
      // Settled separately, so a problem with one button can't stop the others updating
      const results = await Promise.allSettled([...this.buttons.values()].map(async entry => {
        const { name, folder } = entry.settings;
        const image = projectImage(name || 'Project', summarizeProject(items, folder ?? ''), claudeLogo());
        if (image !== entry.shown) {
          await entry.button.setImage(image);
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
