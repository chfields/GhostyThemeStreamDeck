import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { CachedRead, query } from '../src/services/appDatabase';

test('after repeated failures, files going back to how they were are read again', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-cache-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const db = path.join(dir, 'a.db');
  fs.writeFileSync(db, 'x');
  let broken = false;
  const cached = new CachedRead([db], async () => { if (broken) throw new Error('busy'); return ['data']; }, [] as string[]);
  assert.deepEqual(await cached.get(0), ['data']);
  broken = true;
  fs.writeFileSync(`${db}-wal`, 'y');
  for (let at = 1; at <= 5; at++) await cached.get(at * 10_000);
  assert.deepEqual(await cached.get(60_000), []);
  broken = false;
  fs.rmSync(`${db}-wal`);
  assert.deepEqual(await cached.get(120_000), ['data']);
});

test('a database being written to is not read as if it were unchanging', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-lock-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const db = path.join(dir, 'a.db');
  execFileSync('/usr/bin/sqlite3', [db], { input: 'create table t(x); insert into t values(1);' });
  const { spawn } = await import('node:child_process');
  const writer = spawn('/usr/bin/sqlite3', [db]);
  t.after(() => writer.kill());
  writer.stdin.write('begin exclusive;\nselect \'locked\';\n');
  await new Promise(resolve => writer.stdout.once('data', resolve));
  await assert.rejects(query(db, 'select json_group_array(x) from t'), /locked/);
  writer.stdin.end('rollback;\n');
  await new Promise(resolve => writer.once('exit', resolve));
  assert.deepEqual(await query(db, 'select json_group_array(x) from t'), [1]);
});
