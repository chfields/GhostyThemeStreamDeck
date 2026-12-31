import streamDeck, {
  action, Action, DidReceiveSettingsEvent, KeyDownEvent, SendToPluginEvent, SingletonAction, WillAppearEvent, WillDisappearEvent,
} from '@elgato/streamdeck';
import { claudeLogo } from '../services/appLogos';
import { detectAccounts } from '../services/detect';
import { openUsagePage } from '../services/openUsagePage';
import { PlanUsage, readUsage, usageImage } from '../services/planUsage';

type UsageSettings = {
  /** Claude Code account folder, when it isn't the default ~/.claude */
  configDir?: string;
};

type ButtonState = {
  timer: NodeJS.Timeout;
  configDir?: string;
  last: PlanUsage | null;
  busy: boolean;
};

const REFRESH_MS = 10 * 60 * 1000;

/** Shows weekly plan usage. Refreshes every 10 minutes. Pressing it refreshes and opens the Claude app's usage page. */
@action({ UUID: 'com.chfields.ghostty-claude.usage' })
export class UsageAction extends SingletonAction<UsageSettings> {
  private buttons = new Map<string, ButtonState>();

  override async onWillAppear(ev: WillAppearEvent<UsageSettings>): Promise<void> {
    const { action: button, payload } = ev;
    const previous = this.buttons.get(button.id);
    clearInterval(previous?.timer);
    this.buttons.set(button.id, {
      timer: setInterval(() => void this.refresh(button), REFRESH_MS),
      configDir: payload.settings.configDir,
      last: previous?.last ?? null,
      busy: false,
    });
    await this.refresh(button);
  }

  override onWillDisappear(ev: WillDisappearEvent<UsageSettings>): void {
    clearInterval(this.buttons.get(ev.action.id)?.timer);
    this.buttons.delete(ev.action.id);
  }

  override async onKeyDown(ev: KeyDownEvent<UsageSettings>): Promise<void> {
    const refreshed = this.refresh(ev.action);
    try {
      await openUsagePage('claude');
    } catch (error) {
      streamDeck.logger.error('Could not open the usage page:', error);
      await ev.action.showAlert();
    }
    await refreshed;
  }

  /** Changed in the settings screen */
  override async onDidReceiveSettings(ev: DidReceiveSettingsEvent<UsageSettings>): Promise<void> {
    const state = this.buttons.get(ev.action.id);
    if (!state || (state.configDir ?? '') === (ev.payload.settings.configDir ?? '')) return;
    state.configDir = ev.payload.settings.configDir;
    state.last = null; // the old reading is for another account
    await this.refresh(ev.action);
  }

  /** The settings screen has opened and wants the list of accounts */
  override async onSendToPlugin(ev: SendToPluginEvent<object, UsageSettings>): Promise<void> {
    await ev.action.sendToPropertyInspector({ accounts: await detectAccounts() });
  }

  private async refresh(button: Action): Promise<void> {
    const state = this.buttons.get(button.id);
    if (!state || state.busy) return;
    state.busy = true;
    try {
      let configDir: string | undefined;
      let usage: PlanUsage | null;
      do {
        configDir = state.configDir;
        usage = await readUsage(configDir);
      } while (state.configDir !== configDir); // the account was changed during the read
      if (this.buttons.get(button.id) !== state) return; // the button went away, or came back afresh
      if (!usage) streamDeck.logger.warn('Could not read plan usage; is Claude Code signed in?');
      state.last = usage ?? state.last;
      await button.setImage(usageImage(state.last, !usage && state.last !== null, { title: 'Claude', logo: claudeLogo() }));
    } finally {
      state.busy = false;
    }
  }
}
