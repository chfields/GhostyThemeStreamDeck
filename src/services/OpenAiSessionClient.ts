import { execFile } from 'node:child_process';
import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';
import { promisify } from 'node:util';
import { DeckItem } from './desktopSessions';
import { buildOpenAiItems, isAskingUser, OpenAiData, OpenAiRecord } from './openaiSessions';
import { OPENAI_ID } from './openOpenAiSession';

const EMPTY: OpenAiData = { records: [], activeThreads: [], startedChats: [] };
/** How much of the end of a thread's log to search for an open request */
const LOG_TAIL_BYTES = 512 * 1024;
const RETRY_MS = 5000;
/** Failed reads in a row before what was last read is no longer shown */
const MAX_FAILURES = 3;

// These entries also hold tokens, so only the chat's id and the expiry time are taken
const STARTED_SQL = `select json_group_array(json_object('id', json_extract(entry.key, '$[1]'), 'expiresMs', json_extract(entry.value, '$.expiresAtMs')))
  from settings, json_each(settings.value) entry where settings.key = 'chatgpt-conversation-resume-tokens-v1'`;

/**
 * Reads ChatGPT chats and Codex threads from files the ChatGPT app keeps on this Mac. Never writes.
 * The files are internal to the app, so anything missing or unexpected means nothing to show, not an error.
 */
export class OpenAiSessionClient {
  private readonly dir: string;
  private readonly catalogDb: string;
  private readonly settingsDb: string;
  private data = EMPTY;
  /** Which state of the files `data` came from */
  private version = '';
  private failures = 0;
  private retryAtMs = 0;
  private logs = new Map<string, { file: string; size: number; asking: boolean }>();

  constructor(homeDir: string = os.homedir(), private readonly appIsRunning: () => Promise<boolean> = chatGptIsRunning) {
    this.dir = path.join(homeDir, '.codex');
    this.catalogDb = path.join(this.dir, 'sqlite', 'codex.db');
    this.settingsDb = path.join(this.dir, '.codex-global-state.sqlite');
  }

  async getSessions(nowMs: number = Date.now()): Promise<DeckItem[]> {
    const data = await this.readData(nowMs);
    const mayBeBusy = buildOpenAiItems(data, new Set(), true, nowMs).some(item => item.claudeState === 'working');
    const running = mayBeBusy && await this.appIsRunning();
    const asking = running ? await this.readAsking(data.activeThreads.map(thread => thread.id)) : new Set<string>();
    return buildOpenAiItems(data, asking, running, nowMs);
  }

  /** Queries only when a file has changed, since this runs every second */
  private async readData(nowMs: number): Promise<OpenAiData> {
    const version = (await Promise.all([this.catalogDb, this.settingsDb].flatMap(db => [db, `${db}-wal`]).map(stamp))).join();
    if (this.version === version || nowMs < this.retryAtMs) return this.data;
    try {
      this.data = await this.queryData(nowMs);
      this.version = version;
      this.failures = 0;
      this.retryAtMs = 0;
    } catch {
      // Usually the app was busy writing, so keep what is shown and try again shortly. If it keeps
      // failing, the app isn't installed or an update changed its files.
      if (++this.failures > MAX_FAILURES) this.data = EMPTY;
      this.retryAtMs = nowMs + RETRY_MS;
    }
    return this.data;
  }

  private async queryData(nowMs: number): Promise<OpenAiData> {
    const startedChats = (await query(this.settingsDb, STARTED_SQL) as OpenAiData['startedChats'])
      .filter(chat => OPENAI_ID.test(chat.id) && typeof chat.expiresMs === 'number');
    const ids = startedChats.map(chat => `'${chat.id}'`).join();
    const [records, activeThreads] = await Promise.all([
      query(this.catalogDb, `select json_group_array(json_object('id', thread_id, 'title', display_title, 'deleted', missing_candidate,
        'kind', iif(source_kind = 'chatgpt', 'chatgpt', 'codex'), 'updatedMs', source_updated_at * 1000))
        from local_thread_catalog where source_updated_at > ${Math.floor(nowMs / 1000) - 3600}
        or thread_id in (${ids}) or thread_id in (select thread_id from active_chat_turns)`),
      query(this.catalogDb, `select json_group_array(json_object('id', thread_id, 'sinceMs', observed_at_ms)) from active_chat_turns`),
    ]) as [(OpenAiRecord & { deleted: number })[], OpenAiData['activeThreads']];
    const deleted = new Set(records.filter(record => record.deleted).map(record => record.id));
    return {
      records: records.filter(record => !record.deleted),
      activeThreads,
      // A deleted chat can leave its entry behind
      startedChats: startedChats.filter(chat => !deleted.has(chat.id)),
    };
  }

  private async readAsking(ids: string[]): Promise<Set<string>> {
    const next: typeof this.logs = new Map();
    await Promise.all(ids.filter(id => OPENAI_ID.test(id)).map(async id => {
      try {
        const known = this.logs.get(id);
        const file = known?.file ?? (await query(path.join(this.dir, 'state_5.sqlite'),
          `select json_group_array(rollout_path) from threads where id = '${id}'`))[0] as string;
        const { size } = await fs.stat(file);
        next.set(id, known?.size === size ? known : { file, size, asking: isAskingUser(await readEnd(file, size)) });
      } catch {
        // No log yet, or it can't be read: shown as working
      }
    }));
    this.logs = next;
    return new Set([...next].filter(([, log]) => log.asking).map(([id]) => id));
  }
}

/** Runs a query whose one result is a JSON list */
async function query(db: string, sql: string): Promise<unknown[]> {
  // The app's databases can't be opened read-only without their -wal file, which goes when the app
  // quits. Nothing is writing then, so the file can be read as unchanging.
  const mode = await stamp(`${db}-wal`) === '-' ? 'immutable=1' : 'mode=ro';
  // Stream Deck's Node has no SQLite, but macOS includes the command
  const { stdout } = await promisify(execFile)('/usr/bin/sqlite3',
    ['-readonly', '-cmd', '.timeout 500', `file:${encodeURI(db).replace(/[?#]/g, encodeURIComponent)}?${mode}`, sql],
    { timeout: 1500, maxBuffer: 16 * 1024 * 1024 });
  return JSON.parse(stdout) as unknown[];
}

async function readEnd(file: string, size: number): Promise<string> {
  const start = Math.max(0, size - LOG_TAIL_BYTES);
  const handle = await fs.open(file);
  try {
    const { buffer, bytesRead } = await handle.read(Buffer.alloc(size - start), 0, size - start, start);
    return buffer.toString('utf-8', 0, bytesRead);
  } finally {
    await handle.close();
  }
}

async function stamp(file: string): Promise<string> {
  try {
    const { mtimeMs, size } = await fs.stat(file);
    return `${mtimeMs}:${size}`;
  } catch {
    return '-';
  }
}

async function chatGptIsRunning(): Promise<boolean> {
  try {
    await promisify(execFile)('/usr/bin/pgrep', ['-x', 'ChatGPT']);
    return true;
  } catch {
    return false;
  }
}
