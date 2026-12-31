import test, { TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { OpenAiSessionClient } from '../src/services/OpenAiSessionClient';

const NOW = 1_800_000_000_000;
const CHAT = '11111111-1111-4111-8111-111111111111';
const THREAD = '22222222-2222-4222-8222-222222222222';

function setup(t: TestContext) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'deck openai 100%-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const codex = path.join(home, '.codex');
  fs.mkdirSync(path.join(codex, 'sqlite'), { recursive: true });
  const sql = (db: string, text: string) => execFileSync('/usr/bin/sqlite3', [path.join(codex, db)], { input: text });
  sql('sqlite/codex.db', `create table local_thread_catalog(host_id, thread_id, display_title, source_kind, source_updated_at real, missing_candidate default 0);
    pragma journal_mode = wal;
    create table active_chat_turns(thread_id, observed_at_ms);`);
  sql('.codex-global-state.sqlite', 'create table settings(scope, key, value);');
  sql('state_5.sqlite', 'create table threads(id, rollout_path);');
  const s = { running: true };
  const client = new OpenAiSessionClient(home, async () => s.running);
  const read = async (now = NOW) => (await client.getSessions(now)).map(i => [i.id, i.claudeState, i.displayName]).sort();
  return { home, codex, sql, s, read };
}
const record = (id: string, title: string, kind: string, updatedMs: number, missing = 0) =>
  `insert into local_thread_catalog values('h','${id}','${title}','${kind}',${updatedMs / 1000},${missing});`;

test('reads chats, threads and which are busy', async t => {
  const h = setup(t);
  h.sql('sqlite/codex.db', record(CHAT, 'Trip ideas', 'chatgpt', NOW - 9e6) + record(THREAD, 'Fix tests', 'vscode', NOW - 1000)
    + record('33333333-3333-4333-8333-333333333333', 'Deleted', 'chatgpt', NOW, 1)
    + `insert into active_chat_turns values('${THREAD}',${NOW - 1000});`);
  const key = JSON.stringify(['["user","account"]', CHAT]);
  h.sql('.codex-global-state.sqlite', `insert into settings values('s','chatgpt-conversation-resume-tokens-v1','${JSON.stringify({ [key]: { token: 'secret', expiresAtMs: NOW + 4 * 3600e3 - 1000 } })}');`);
  assert.deepEqual(await h.read(), [[CHAT, 'working', 'Trip ideas'], [THREAD, 'working', 'Fix tests']]);
  h.s.running = false;
  assert.deepEqual(await h.read(), [[THREAD, 'waiting', 'Fix tests']]);
});

test('an open request in the thread\'s log shows as asking, until it is answered', async t => {
  const h = setup(t);
  const log = path.join(h.codex, 'sessions/rollout.jsonl');
  fs.mkdirSync(path.dirname(log));
  const call = { type: 'response_item', payload: { type: 'custom_tool_call', call_id: 'c', name: 'exec', input: 'await tools.x__request_permissions({})' } };
  fs.writeFileSync(log, `${'x'.repeat(600_000)}\n${JSON.stringify(call)}\n`);
  h.sql('state_5.sqlite', `insert into threads values('${THREAD}','${log}');`);
  h.sql('sqlite/codex.db', record(THREAD, 'Fix tests', 'vscode', NOW) + `insert into active_chat_turns values('${THREAD}',${NOW});`);
  assert.deepEqual(await h.read(), [[THREAD, 'asking', 'Fix tests']]);
  fs.appendFileSync(log, `${JSON.stringify({ type: 'response_item', payload: { type: 'custom_tool_call_output', call_id: 'c' } })}\n`);
  assert.deepEqual(await h.read(), [[THREAD, 'working', 'Fix tests']]);
});

test('a change to the files is picked up', async t => {
  const h = setup(t);
  assert.deepEqual(await h.read(), []);
  h.sql('sqlite/codex.db', record(CHAT, 'Trip ideas', 'chatgpt', NOW - 1000));
  assert.deepEqual(await h.read(), [[CHAT, 'waiting', 'Trip ideas']]);
});

test('without the app, or with files it can\'t understand, there is nothing to show', async t => {
  assert.deepEqual(await new OpenAiSessionClient('/nowhere', async () => true).getSessions(NOW), []);
  const h = setup(t);
  h.sql('sqlite/codex.db', 'drop table active_chat_turns;');
  assert.deepEqual(await h.read(), []);
});

test('finished chats stay after the app quits and tidies its files away', async t => {
  const h = setup(t);
  h.sql('sqlite/codex.db', record(CHAT, 'Trip ideas', 'chatgpt', NOW - 1000));
  h.sql('sqlite/codex.db', 'pragma wal_checkpoint(truncate);');
  for (const side of ['-wal', '-shm']) fs.rmSync(path.join(h.codex, `sqlite/codex.db${side}`), { force: true });
  assert.deepEqual(await h.read(), [[CHAT, 'waiting', 'Trip ideas']]);
});

test('a failed read keeps what was shown and is tried again', async t => {
  const h = setup(t);
  h.sql('sqlite/codex.db', record(CHAT, 'Trip ideas', 'chatgpt', NOW - 1000));
  const shown = [[CHAT, 'waiting', 'Trip ideas']];
  assert.deepEqual(await h.read(), shown);
  h.sql('sqlite/codex.db', 'alter table active_chat_turns rename to moved;');
  assert.deepEqual(await h.read(), shown);
  h.sql('sqlite/codex.db', 'alter table moved rename to active_chat_turns;' + record(THREAD, 'Fix tests', 'vscode', NOW));
  assert.deepEqual(await h.read(NOW + 6000), [...shown, [THREAD, 'waiting', 'Fix tests']]);
});

test('files that stay unreadable stop showing old buttons', async t => {
  const h = setup(t);
  h.sql('sqlite/codex.db', record(CHAT, 'Trip ideas', 'chatgpt', NOW - 1000));
  await h.read();
  h.sql('sqlite/codex.db', 'drop table active_chat_turns;');
  for (const seconds of [0, 6, 12, 18]) await h.read(NOW + seconds * 1000);
  assert.deepEqual(await h.read(NOW + 24_000), []);
});

test('a deleted chat does not come back as a new one', async t => {
  const h = setup(t);
  h.sql('sqlite/codex.db', record(CHAT, 'Deleted', 'chatgpt', NOW - 9e6, 1));
  h.sql('.codex-global-state.sqlite', `insert into settings values('s','chatgpt-conversation-resume-tokens-v1','${JSON.stringify({ [JSON.stringify(['a', CHAT])]: { expiresAtMs: NOW + 4 * 3600e3 - 1000 } })}');`);
  assert.deepEqual(await h.read(), []);
});
