import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';
import { buildDesktopItems, DeckItem, DesktopRecord, HookState, LiveSession } from './desktopSessions';

type Json = Record<string, unknown>;

/** What the app calls every session a project starts, until it has a better name */
const PROJECT_PLACEHOLDER = 'Local session (from a project)';

/**
 * Reads the Claude desktop app's sessions from files Claude keeps on this Mac. Never writes.
 * The files are internal to Claude, so anything missing or unexpected is skipped, not an error.
 */
export class DesktopSessionClient {
  private readonly sessionsDir: string;
  private readonly statesDir: string;
  private readonly recordsDir: string;
  private readonly transcriptsDir: string;
  // There are over 100 records and they rarely change, so parse each only when it does
  private recordCache = new Map<string, { mtimeMs: number; record: DesktopRecord | null }>();
  /** The thread that opened each session, by the session's Claude Code id. It never changes. */
  private threadIds = new Map<string, string>();

  constructor(homeDir: string = os.homedir(), private readonly isAlive: (pid: number) => boolean = pidIsAlive) {
    this.sessionsDir = path.join(homeDir, '.claude', 'sessions');
    this.statesDir = path.join(homeDir, '.claude-states');
    this.recordsDir = path.join(homeDir, 'Library', 'Application Support', 'Claude', 'claude-code-sessions');
    this.transcriptsDir = path.join(homeDir, '.claude', 'projects');
  }

  async getSessions(nowMs: number = Date.now()): Promise<DeckItem[]> {
    const [live, hooks, records] = await Promise.all([this.readLive(), this.readHooks(), this.readRecords()]);
    const items = buildDesktopItems(live, hooks, records, nowMs);
    const recordById = new Map(records.map(record => [record.sessionId, record]));
    return Promise.all(items.map(async item => {
      const threadId = item.projectFolder ? await this.threadOf(recordById.get(item.id)) : undefined;
      return threadId ? { ...item, threadId } : item;
    }));
  }

  /** A thread opens a session with a message that gives its own id, near the start of the session's transcript */
  private async threadOf(record: DesktopRecord | undefined): Promise<string | undefined> {
    if (!record?.cliSessionId) return undefined;
    const known = this.threadIds.get(record.cliSessionId);
    if (known) return known;
    const folder = record.cwd.replace(/[^a-zA-Z0-9]/g, '-');
    const start = await readStart(path.join(this.transcriptsDir, folder, `${record.cliSessionId}.jsonl`));
    const id = start.match(/<relay from=\\"coordinator\\" session=\\"session_(\w+)\\"/)?.[1];
    if (!id) return undefined;
    const threadId = `rcw-${id.toLowerCase()}`;
    this.threadIds.set(record.cliSessionId, threadId);
    return threadId;
  }

  private async readLive(): Promise<LiveSession[]> {
    const files = await readJsonFiles(await listJson(this.sessionsDir));
    return files.flatMap(json => {
      const pid = json.pid;
      const sessionId = text(json.sessionId);
      if (typeof pid !== 'number' || !sessionId || !this.isAlive(pid)) return [];
      return [{
        pid,
        sessionId,
        hostSessionId: text(json.hostSessionId),
        entrypoint: text(json.entrypoint) ?? '',
        cwd: text(json.cwd) ?? '',
        name: text(json.name),
        status: text(json.status),
        startedAt: typeof json.startedAt === 'number' ? json.startedAt : 0,
      }];
    });
  }

  private async readHooks(): Promise<HookState[]> {
    const files = await readJsonFiles(await listJson(this.statesDir));
    const hooks = await Promise.all(files.map(async (json): Promise<HookState | null> => {
      const state = text(json.state);
      const sessionId = text(json.session_id);
      if (!state || !sessionId || typeof json.timestamp !== 'number') return null;
      const transcript = text(json.transcript_path);
      return {
        state,
        sessionId,
        timestampMs: json.timestamp * 1000,
        kind: text((json.prompt as Json | null | undefined)?.kind),
        transcriptMtimeMs: transcript ? await modifiedAt(transcript) : undefined,
      };
    }));
    return hooks.filter(h => h !== null);
  }

  private async readRecords(): Promise<DesktopRecord[]> {
    const files = (await listJson(this.recordsDir, true)).filter(f => path.basename(f).startsWith('local_'));
    const next: typeof this.recordCache = new Map();
    await Promise.all(files.map(async file => {
      const mtimeMs = await modifiedAt(file);
      if (mtimeMs === undefined) return;
      const cached = this.recordCache.get(file);
      next.set(file, cached?.mtimeMs === mtimeMs
        ? cached
        : { mtimeMs, record: toRecord(await readJson(file)) });
    }));
    this.recordCache = next;
    return [...next.values()].flatMap(entry => entry.record ?? []);
  }
}

function toRecord(json: Json | null): DesktopRecord | null {
  const sessionId = text(json?.sessionId);
  if (!json || !sessionId) return null;
  const spawn = json.remoteControlSpawn as Json | null | undefined;
  const projectFolder = spawn?.projectThreadChild === true ? text(spawn.folder) : undefined;
  const title = text(json.title);
  const namedByFolder = projectFolder !== undefined && title === PROJECT_PLACEHOLDER;
  return {
    sessionId,
    cliSessionId: text(json.cliSessionId),
    title: namedByFolder ? workFolder(json, projectFolder) : title,
    cwd: text(json.cwd) ?? '',
    isArchived: json.isArchived === true,
    projectFolder,
    namedByFolder,
    createdAt: typeof json.createdAt === 'number' ? json.createdAt : undefined,
  };
}

/** The name of the folder a session last moved to, or of its project's folder if it hasn't moved */
function workFolder(json: Json, projectFolder: string): string {
  const moved = Array.isArray(json.shellFolders) ? text(json.shellFolders.at(-1)) : undefined;
  return path.basename(moved ?? projectFolder);
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' && value !== '' ? value : undefined;
}

async function listJson(dir: string, recursive = false): Promise<string[]> {
  try {
    const names = await fs.readdir(dir, { recursive });
    return names.filter(name => name.endsWith('.json')).map(name => path.join(dir, name));
  } catch {
    return [];
  }
}

async function readJsonFiles(files: string[]): Promise<Json[]> {
  return (await Promise.all(files.map(readJson))).filter(json => json !== null);
}

async function readJson(file: string): Promise<Json | null> {
  try {
    const json: unknown = JSON.parse(await fs.readFile(file, 'utf-8'));
    return typeof json === 'object' && json !== null ? json as Json : null;
  } catch {
    return null;
  }
}

/** The first 64 KB of a file, or nothing if it can't be read */
async function readStart(file: string): Promise<string> {
  let handle: fs.FileHandle | undefined;
  try {
    handle = await fs.open(file, 'r');
    const { buffer, bytesRead } = await handle.read(Buffer.alloc(64 * 1024), 0, 64 * 1024, 0);
    return buffer.toString('utf8', 0, bytesRead);
  } catch {
    return '';
  } finally {
    await handle?.close();
  }
}

async function modifiedAt(file: string): Promise<number | undefined> {
  try {
    return (await fs.stat(file)).mtimeMs;
  } catch {
    return undefined;
  }
}

function pidIsAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return (err as NodeJS.ErrnoException).code === 'EPERM';
  }
}
