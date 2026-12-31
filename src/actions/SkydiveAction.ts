import streamDeck, {
  action, Action, KeyDownEvent, KeyUpEvent, SingletonAction, WillAppearEvent, WillDisappearEvent,
} from '@elgato/streamdeck';
import { Skydive, skydiveImage, SkydiveState } from '../services/skydive';

const POLL_MS = 2000;
const HOLD_MS = 500;

/** Opens OpenAI's Skydive and turns its microphone on and off. Holding it stops Skydive. */
@action({ UUID: 'com.chfields.ghostty-claude.skydive' })
export class SkydiveAction extends SingletonAction {
  private readonly skydive = new Skydive();
  private readonly buttons = new Map<string, { button: Action; shown: string }>();
  /** Buttons held down, but not yet for long enough to stop Skydive */
  private readonly holds = new Map<string, NodeJS.Timeout>();
  private timer: NodeJS.Timeout | null = null;
  private polling = false;
  private busy = false;
  private problem = '';
  private last: SkydiveState | null = null;

  override async onWillAppear(ev: WillAppearEvent<object>): Promise<void> {
    this.buttons.set(ev.action.id, { button: ev.action, shown: '' });
    this.timer ??= setInterval(() => void this.poll(), POLL_MS);
    await this.poll();
  }

  override onWillDisappear(ev: WillDisappearEvent<object>): void {
    this.endHold(ev.action.id);
    this.buttons.delete(ev.action.id);
    if (this.buttons.size === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  override onKeyDown(ev: KeyDownEvent<object>): void {
    this.endHold(ev.action.id);
    this.holds.set(ev.action.id, setTimeout(() => {
      this.holds.delete(ev.action.id);
      void this.attempt(ev.action, () => this.skydive.stop());
    }, HOLD_MS));
  }

  override async onKeyUp(ev: KeyUpEvent<object>): Promise<void> {
    if (this.endHold(ev.action.id)) await this.attempt(ev.action, () => this.skydive.press());
  }

  /** @returns whether the button was still waiting to count as held */
  private endHold(id: string): boolean {
    clearTimeout(this.holds.get(id));
    return this.holds.delete(id);
  }

  /** One at a time, so a quick second press can't act on a state that is about to change */
  private async attempt(button: Action, run: () => Promise<void>): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      await run();
    } catch (error) {
      streamDeck.logger.warn(`Could not control Skydive: ${error}`);
      await button.showAlert();
    } finally {
      this.busy = false;
    }
    await this.poll();
  }

  private async poll(): Promise<void> {
    if (this.polling) return;
    this.polling = true;
    try {
      const state = await this.readState();
      if (state !== this.last) streamDeck.logger.info(`Skydive: ${state}`);
      this.last = state;
      const image = skydiveImage(state);
      for (const entry of this.buttons.values()) {
        if (entry.shown === image) continue;
        await entry.button.setImage(image);
        entry.shown = image;
      }
    } catch (error) {
      streamDeck.logger.warn(`Could not draw the Skydive button: ${error}`);
    } finally {
      this.polling = false;
    }
  }

  private async readState(): Promise<SkydiveState> {
    try {
      const state = await this.skydive.state();
      this.problem = '';
      return state;
    } catch (error) {
      // Logged once, not every two seconds
      if (this.problem !== String(error)) streamDeck.logger.warn(`Could not read Skydive: ${error}`);
      this.problem = String(error);
      return 'unknown'; // rather than leave an old state showing
    }
  }
}
