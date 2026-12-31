import { openUrl } from './openDesktopSession';

const PAGES = {
  claude: 'claude://claude.ai/settings/usage',
  // The ChatGPT app has no link to its own usage page, so this one opens in the browser
  openai: 'https://chatgpt.com/codex/cloud/settings/usage',
};

/** Open the page that shows a plan's usage limits */
export async function openUsagePage(
  app: keyof typeof PAGES, open: (url: string) => Promise<unknown> = openUrl,
): Promise<void> {
  await open(PAGES[app]);
}
