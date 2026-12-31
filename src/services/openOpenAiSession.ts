import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { OpenAiKind } from './desktopSessions';

export const OPENAI_ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** Bring the ChatGPT app forward on one chat or Codex thread */
export async function openOpenAiSession(
  id: string, kind: OpenAiKind | undefined,
  open: (args: string[]) => Promise<unknown> = args => promisify(execFile)('/usr/bin/open', args),
): Promise<void> {
  if (!OPENAI_ID.test(id)) {
    throw new Error(`Not a ChatGPT or Codex id: ${id}`);
  }
  // The app's own thread link doesn't work for ChatGPT chats, but it accepts their web address
  await open(kind === 'chatgpt' ? ['-b', 'com.openai.codex', `https://chatgpt.com/c/${id}`] : [`codex://threads/${id}`]);
}
