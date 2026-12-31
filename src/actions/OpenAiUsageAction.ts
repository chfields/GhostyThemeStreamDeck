import streamDeck, { action, Action, KeyDownEvent, SingletonAction, WillAppearEvent, WillDisappearEvent } from '@elgato/streamdeck';
import { drawLogo, openAiLogo } from '../services/openaiLogo';
import { readOpenAiUsage } from '../services/openaiUsage';
import { PlanUsage, usageImage } from '../services/planUsage';

const REFRESH_MS = 10 * 60 * 1000;

/** Shows the weekly Codex limit of a ChatGPT plan. Refreshes every 10 minutes, or when pressed. */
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

  override async onKeyDown(_ev: KeyDownEvent<object>): Promise<void> {
    await this.refresh();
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
    const logo = openAiLogo();
    const image = usageImage(this.last, !usage && this.last !== null,
      { title: 'OpenAI', artwork: logo ? drawLogo(logo, 12, 14, 24) : '' });
    await Promise.allSettled([...this.buttons.values()].map(button => button.setImage(image)));
  }
}
