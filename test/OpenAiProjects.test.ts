import test, { TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { OpenAiProjects } from '../src/services/OpenAiProjects';

const NOW = 1_800_000_000_000;
const TRIPS = `g-p-${'a'.repeat(32)}`;
const APP = `g-p-${'b'.repeat(32)}`;
const id = (n: number) => `${String(n).repeat(8)}-1111-4111-8111-111111111111`;
const address = (project: string) => `https://chatgpt.com/g/${project}/project`;

function setup(t: TestContext) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-openai-projects-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  fs.mkdirSync(path.join(home, '.codex/sqlite'), { recursive: true });
  const sql = (db: string, text: string) => execFileSync('/usr/bin/sqlite3', [path.join(home, '.codex', db)], { input: text });
  sql('sqlite/codex.db', 'create table local_thread_catalog(thread_id, source_kind, source_updated_at, missing_candidate, project_id, cwd);');
  sql('.codex-global-state.sqlite', 'create table settings(scope, key, value);');
  const set = (key: string, value: unknown) =>
    sql('.codex-global-state.sqlite', `delete from settings where key='${key}'; insert into settings values('s','${key}','${JSON.stringify(value)}');`);
  const chat = (n: number, kind: string, updated: number, project: string | null, cwd = '', missing = 0) =>
    sql('sqlite/codex.db', `insert into local_thread_catalog values('${id(n)}','${kind}',${updated},${missing},${project ? `'${project}'` : 'null'},'${cwd}');`);
  return { home, sql, set, chat, projects: new OpenAiProjects(home) };
}
const SIDEBAR = { user: { projects: [{ id: TRIPS, name: 'Trips' }, { id: APP, name: 'App' }], pinnedProjects: [] } };
const LOCAL = { one: { id: 'one', name: 'App', rootPaths: ['/x/app', '/x/site/'], chatGptBacking: { projectId: APP } }, two: { id: 'two', name: 'Unlinked', rootPaths: ['/x/two'] } };

test('lists the ChatGPT projects by name', async t => {
  const h = setup(t);
  h.set('chatgpt-sidebar-state-v2', SIDEBAR);
  h.set('local-projects', LOCAL);
  assert.deepEqual(await h.projects.list(), [
    { url: address(APP), folder: '', name: 'App' },
    { url: address(TRIPS), folder: '', name: 'Trips' },
  ]);
});

test('finds a project\'s chats, and Codex threads by their project or folder, newest first', async t => {
  const h = setup(t);
  h.set('local-projects', LOCAL);
  h.set('thread-project-assignments', { [id(4)]: { projectKind: 'local', projectId: 'one' }, [id(5)]: { projectKind: 'local', projectId: 'two' } });
  h.chat(1, 'chatgpt', 10, APP);
  h.chat(2, 'chatgpt', 20, null);
  h.chat(3, 'vscode', 30, null, '/x/site/pages');
  h.chat(4, 'vscode', 40, null, '/elsewhere');
  h.chat(5, 'vscode', 50, null, '/x/app');
  h.chat(6, 'vscode', 60, null, '/x/app-other');
  h.chat(7, 'chatgpt', 70, APP, '', 1);
  h.chat(8, 'chatgpt', 80, TRIPS);
  assert.deepEqual(await h.projects.chats(NOW), [
    { id: id(8), kind: 'chatgpt', project: TRIPS },
    { id: id(4), kind: 'codex', project: APP },
    { id: id(3), kind: 'codex', project: APP },
    { id: id(1), kind: 'chatgpt', project: APP },
  ]);
});

test('missing files and unexpected contents give nothing', async t => {
  const h = setup(t);
  for (const value of [null, 3, [], { a: null }, { a: { projects: 'no' } }, { a: { projects: [null, { id: 'x', name: 'X' }, { id: APP }] } }]) {
    h.set('chatgpt-sidebar-state-v2', value);
    h.set('local-projects', value);
    assert.deepEqual(await h.projects.list(), []);
    assert.deepEqual(await h.projects.chats(NOW), []);
  }
  const none = new OpenAiProjects('/nowhere');
  assert.deepEqual([await none.list(), await none.chats(NOW)], [[], []]);
});

test('a thread in nested project folders belongs to the innermost one', async t => {
  const h = setup(t);
  h.set('local-projects', {
    outer: { id: 'outer', rootPaths: ['/x/mono'], chatGptBacking: { projectId: APP } },
    inner: { id: 'inner', rootPaths: ['/x/mono/inner'], chatGptBacking: { projectId: TRIPS } },
    unlinked: { id: 'unlinked', rootPaths: ['/x/mono/own'] },
  });
  h.chat(1, 'vscode', 30, null, '/x/mono/inner/src');
  h.chat(2, 'vscode', 20, null, '/x/mono/own');
  h.chat(3, 'vscode', 10, null, '/x/mono/src');
  assert.deepEqual((await h.projects.chats(NOW)).map(chat => [chat.id, chat.project]), [[id(1), TRIPS], [id(3), APP]]);
});

test('a project saved for two accounts is listed once', async t => {
  const h = setup(t);
  h.set('chatgpt-sidebar-state-v2', { ...SIDEBAR, second: SIDEBAR.user });
  assert.deepEqual((await h.projects.list()).map(project => project.name), ['App', 'Trips']);
});

test("finds a ChatGPT project's id on this Mac", async t => {
  const h = setup(t);
  h.set('local-projects', LOCAL);
  assert.equal(await h.projects.localId(APP), 'one');
  assert.equal(await h.projects.localId(TRIPS), undefined);
  assert.equal(await new OpenAiProjects('/nowhere').localId(APP), undefined);
});
