import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const DESKTOP_ID = /^local_[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** Open a link in whichever app handles it */
export const openUrl = (url: string): Promise<unknown> => promisify(execFile)('/usr/bin/open', [url]);

/** Bring the Claude app forward on one session */
export async function openDesktopSession(
  id: string,
  open: (url: string) => Promise<unknown> = openUrl,
): Promise<void> {
  if (!DESKTOP_ID.test(id)) {
    throw new Error(`Not a desktop session id: ${id}`);
  }
  await open(`claude://code/continue?session=${id}`);
}
