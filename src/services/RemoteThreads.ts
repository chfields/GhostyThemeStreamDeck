import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';
import { DeckItem } from './desktopSessions';

/** How long a thread counts as working after its last command. Threads go minutes between commands while thinking. */
export const REMOTE_ACTIVE_MS = 10 * 60 * 1000;
/** How far back to look in the log at first. It can reach 10 MB. */
const FIRST_READ_BYTES = 2 * 1024 * 1024;

const COMMAND = /^(\d{4}-\d\d-\d\d) (\d\d:\d\d:\d\d) .*?\[remote-bash\] vmUser=(\S+) mounts=(.*) cmdLen=\d+/;

/** Add threads to the sessions on this Mac. One that opened a session is left out: the session says more about it. */
export function addThreads(sessions: DeckItem[], threads: DeckItem[]): DeckItem[] {
  const opened = new Set(sessions.map(session => session.threadId));
  return [...sessions, ...threads.filter(thread => !opened.has(thread.id))];
}

/**
 * Finds a Claude Project's threads that run in the cloud but send their commands to this Mac. They aren't
 * sessions here; the only trace is a line in the Claude app's log for each command, naming the thread and the
 * folders it uses, without their full path. So this can tell that a thread is working, but not that it is
 * waiting, asking or finished. The log is internal to Claude: if it changes, no threads are found.
 */
export class RemoteThreads {
  private readonly file: string;
  private threads = new Map<string, { folders: string[]; lastMs: number }>();
  /** How much of which file has been read */
  private position: { inode: number; offset: number } | null = null;
  private reading: Promise<void> | null = null;

  constructor(homeDir: string = os.homedir()) {
    this.file = path.join(homeDir, 'Library', 'Logs', 'Claude', 'main.log');
  }

  /** The threads at work in a project's folder */
  async itemsFor(folder: string, nowMs: number = Date.now()): Promise<DeckItem[]> {
    // Buttons ask at the same time, and each part of the log must be read only once
    await (this.reading ??= this.readNew().finally(() => { this.reading = null; }));
    const name = path.basename(folder);
    if (!name) return [];
    return [...this.threads]
      .filter(([, { folders, lastMs }]) => folders.includes(name) && nowMs - lastMs < REMOTE_ACTIVE_MS)
      .map(([id]) => ({
        id, source: 'desktop', title: id, displayName: id, claudeState: 'working', workstreamName: null, projectFolder: folder,
      }));
  }

  private async readNew(): Promise<void> {
    let handle: fs.FileHandle | undefined;
    try {
      handle = await fs.open(this.file, 'r');
      const { ino, size } = await handle.stat();
      let offset = this.position ? this.position.offset : Math.max(0, size - FIRST_READ_BYTES);
      // The app starts a new file when this one is full
      if (this.position && (this.position.inode !== ino || size < offset)) offset = 0;
      const { buffer, bytesRead } = await handle.read(Buffer.alloc(size - offset), 0, size - offset, offset);
      // A line still being written is left for next time
      const end = buffer.subarray(0, bytesRead).lastIndexOf('\n') + 1;
      for (const line of buffer.toString('utf8', 0, end).split('\n')) this.note(line);
      this.position = { inode: ino, offset: offset + end };
    } catch {
      // No log, so nothing to add
    } finally {
      await handle?.close();
    }
  }

  private note(line: string): void {
    const match = line.match(COMMAND);
    if (!match) return;
    const [, day, time, id, mounts] = match;
    const folders = mounts.split(',').map(mount => mount.replace(/:[^:]*$/, ''));
    this.threads.set(id, { folders, lastMs: new Date(`${day}T${time}`).getTime() });
  }
}
