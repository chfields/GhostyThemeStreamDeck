import * as fs from 'node:fs';
import { openUrl } from './openDesktopSession';
import { chatGptProjectId, openProject } from './project';

export type StartApp = 'claude' | 'claudeChat' | 'chatgpt' | 'codex' | 'ghostty';
export type StartChoice = StartApp | 'cancel';

const LINKS = {
  claude: 'claude://code/new',
  claudeChat: 'claude://claude.ai/new?surface=chat',
  chatgpt: 'codex://threads/new?mode=chat',
  codex: 'codex://threads/new?mode=codex',
};

/** What can be started with the apps on this Mac. Claude chats don't get a button afterward; the others do. */
export function availableApps(ghostty: boolean, installed: (path: string) => boolean = fs.existsSync): StartApp[] {
  const apps: StartApp[] = [];
  if (installed('/Applications/Claude.app')) apps.push('claude', 'claudeChat');
  if (installed('/Applications/ChatGPT.app')) apps.push('chatgpt', 'codex');
  if (ghostty) apps.push('ghostty');
  return apps;
}

/**
 * Which button shows which choice. Empty buttons are used first, then the last sessions are covered.
 * The pressed button cancels, so pressing it twice changes nothing.
 */
export function placeChoices(buttons: number[], sessions: number, pressed: number, apps: StartApp[]): Map<number, StartChoice> {
  const byIndex = [...buttons].sort((a, b) => a - b);
  const others = byIndex.filter(index => index !== pressed);
  const empty = others.filter(index => index >= sessions);
  const covered = others.filter(index => index < sessions).reverse();

  const cancel = others.length >= apps.length; // without room for it, the choices just time out
  const used = [...(cancel ? [] : [pressed]), ...empty, ...covered].slice(0, apps.length).sort((a, b) => a - b);
  const choices = new Map<number, StartChoice>(used.map((index, i) => [index, apps[i]]));
  return cancel ? choices.set(pressed, 'cancel') : choices;
}

/** Open a new session in the Claude or ChatGPT app */
export async function openNewSession(
  app: keyof typeof LINKS, open: (url: string) => Promise<unknown> = openUrl,
): Promise<void> {
  await open(LINKS[app]);
}

/**
 * Start a session in the project a button shows: in a Claude Project's folder, or as a chat in a ChatGPT project
 * @param localId finds the app's own id for a ChatGPT project, which it has only for those set up on this Mac
 */
export async function startInProject(
  { url, folder }: { url?: string; folder?: string },
  localId: (chatGptId: string) => Promise<string | undefined>,
  open: (url: string) => Promise<unknown> = openUrl,
): Promise<void> {
  const chatGptId = chatGptProjectId(url);
  if (chatGptId) {
    const id = await localId(chatGptId);
    await open(id ? `${LINKS.chatgpt}&projectId=${encodeURIComponent(id)}` : `https://chatgpt.com/g/${chatGptId}/project`);
  } else if (folder) {
    await open(`${LINKS.claude}?folder=${encodeURIComponent(folder)}`);
  } else {
    await openProject(url, open);
  }
}
