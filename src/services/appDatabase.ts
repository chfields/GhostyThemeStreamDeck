import { execFile } from 'node:child_process';
import * as fs from 'node:fs/promises';
import { promisify } from 'node:util';

const RETRY_MS = 5000;
/** Failed reads in a row before what was last read is no longer used */
const MAX_FAILURES = 3;

/** Reads from an app's databases only when they have changed, since buttons ask every second */
export class CachedRead<T> {
  private data: T;
  /** Which state of the files `data` came from */
  private version = '';
  private failures = 0;
  private retryAtMs = 0;

  constructor(private readonly databases: string[], private readonly read: (nowMs: number) => Promise<T>, private readonly empty: T) {
    this.data = empty;
  }

  async get(nowMs: number): Promise<T> {
    const version = (await Promise.all(this.databases.flatMap(db => [db, `${db}-wal`]).map(stamp))).join();
    if (this.version === version || nowMs < this.retryAtMs) return this.data;
    try {
      this.data = await this.read(nowMs);
      this.version = version;
      this.failures = 0;
      this.retryAtMs = 0;
    } catch {
      // Usually the app was busy writing, so keep what is shown and try again shortly. If it keeps
      // failing, the app isn't installed or an update changed its files.
      if (++this.failures > MAX_FAILURES) {
        this.data = this.empty;
        this.version = '';
      }
      this.retryAtMs = nowMs + RETRY_MS;
    }
    return this.data;
  }
}

/** Runs a query whose one result is a JSON list */
export async function query(db: string, sql: string): Promise<unknown[]> {
  try {
    return await run(db, 'mode=ro', sql);
  } catch (err) {
    // Some of the app's databases can't be opened read-only without their -wal file, which goes when
    // the app quits. Nothing is writing then, so the file can be read as unchanging.
    if (!/unable to open database file/.test(String(err)) || await stamp(`${db}-wal`) !== '-') throw err;
    return run(db, 'immutable=1', sql);
  }
}

async function run(db: string, mode: string, sql: string): Promise<unknown[]> {
  // Stream Deck's Node has no SQLite, but macOS includes the command
  const { stdout } = await promisify(execFile)('/usr/bin/sqlite3',
    ['-readonly', '-cmd', '.timeout 500', `file:${encodeURI(db).replace(/[?#]/g, encodeURIComponent)}?${mode}`, sql],
    { timeout: 1500, maxBuffer: 16 * 1024 * 1024 });
  return JSON.parse(stdout) as unknown[];
}

async function stamp(file: string): Promise<string> {
  try {
    const { mtimeMs, size } = await fs.stat(file);
    return `${mtimeMs}:${size}`;
  } catch {
    return '-';
  }
}
