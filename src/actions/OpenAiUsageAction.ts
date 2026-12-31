import streamDeck, { action, Action, KeyDownEvent, SingletonAction, WillAppearEvent, WillDisappearEvent } from '@elgato/streamdeck';
import { openAiLogo } from '../services/appLogos';
import { readOpenAiUsage } from '../services/openaiUsage';
import { openUsagePage } from '../services/openUsagePage';
import { PlanUsage, usageImage } from '../services/planUsage';

const REFRESH_MS = 10 * 60 * 1000;

/** Shows the weekly Codex limit of a ChatGPT plan. Refreshes every 10 minutes. Pressing it refreshes and opens the ChatGPT app's settings. */
@action({ UUID: 'com.chfields.ghostty-claude.openai-usage' })
export class OpenAiUsageAction extends SingletonAction {
  private buttons = new Map<string, Action>();
  private timer: NodeJS.Timeout | null = null;
  private last: PlanUsage | null = null;
  private reading: Promise<void> | null = null;

  override async onWillAppear(ev: WillAppearEvent<object>): Promise<void> {
    this.buttons.set(ev.action.id, ev.action);
    this.timer ??= setInterval(() => void this.refresh(), REFRESH_MS);
    await this.refresh();
  }

  override onWillDisappear(ev: WillDisappearEvent<object>): void {
    this.buttons.delete(ev.action.id);
    if (this.buttons.size === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  override async onKeyDown(ev: KeyDownEvent<object>): Promise<void> {
    const refreshed = this.refresh();
    try {
      await openUsagePage('openai');
    } catch (error) {
      streamDeck.logger.error('Could not open the usage page:', error);
      await ev.action.showAlert();
    }
    await refreshed;
  }

  /** There is one ChatGPT sign-in, so every button shows the same reading */
  private refresh(): Promise<void> {
    this.reading ??= this.read().finally(() => { this.reading = null; });
    return this.reading;
  }

  private async read(): Promise<void> {
    const usage = await readOpenAiUsage();
    if (!usage) streamDeck.logger.warn('Could not read Codex usage; is the ChatGPT app installed and signed in?');
    this.last = usage ?? this.last;
    const image = usageImage(this.last, !usage && this.last !== null, { title: 'OpenAI', logo: openAiLogo() });
    await Promise.allSettled([...this.buttons.values()].map(button => button.setImage(image)));
  }
}
