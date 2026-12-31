import { openUrl } from './openDesktopSession';

const PAGES = {
  claude: 'claude://claude.ai/settings/usage',
  // ChatGPT has no link to its usage page; Usage & billing is in the list beside this one
  openai: 'codex://settings/account',
};

/** Open the settings page nearest to an app's usage limits */
export async function openUsagePage(
  app: keyof typeof PAGES, open: (url: string) => Promise<unknown> = openUrl,
): Promise<void> {
  await open(PAGES[app]);
}
