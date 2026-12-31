import streamDeck, { action, Action, KeyDownEvent, SingletonAction, WillAppearEvent, WillDisappearEvent } from '@elgato/streamdeck';
import { PlanUsage, readUsage, usageImage } from '../services/planUsage';

type UsageSettings = {
  /** Claude Code account folder, when it isn't the default ~/.claude */
  configDir?: string;
};

const REFRESH_MS = 10 * 60 * 1000;

/** Shows weekly plan usage. Refreshes every 10 minutes, or when pressed. */
@action({ UUID: 'com.chfields.ghostty-claude.usage' })
export class UsageAction extends SingletonAction<UsageSettings> {
  private buttons = new Map<string, { timer: NodeJS.Timeout; last: PlanUsage | null; busy: boolean }>();

  override async onWillAppear(ev: WillAppearEvent<UsageSettings>): Promise<void> {
    const { action: button, payload } = ev;
    clearInterval(this.buttons.get(button.id)?.timer);
    const timer = setInterval(() => void this.refresh(button, payload.settings.configDir), REFRESH_MS);
    this.buttons.set(button.id, { timer, last: this.buttons.get(button.id)?.last ?? null, busy: false });
    await this.refresh(button, payload.settings.configDir);
  }

  override onWillDisappear(ev: WillDisappearEvent<UsageSettings>): void {
    clearInterval(this.buttons.get(ev.action.id)?.timer);
    this.buttons.delete(ev.action.id);
  }

  override async onKeyDown(ev: KeyDownEvent<UsageSettings>): Promise<void> {
    await this.refresh(ev.action, ev.payload.settings.configDir);
  }

  private async refresh(button: Action, configDir?: string): Promise<void> {
    const state = this.buttons.get(button.id);
    if (!state || state.busy) return;
    state.busy = true;
    try {
      const usage = await readUsage(configDir);
      if (!usage) streamDeck.logger.warn('Could not read plan usage; is Claude Code signed in?');
      state.last = usage ?? state.last;
      await button.setImage(usageImage(state.last, !usage && state.last !== null));
    } finally {
      state.busy = false;
    }
  }
}
