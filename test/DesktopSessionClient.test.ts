import test, { TestContext } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { DesktopSessionClient } from '../src/services/DesktopSessionClient';

const NOW = 1_800_000_000_000;
const RECORDS = 'Library/Application Support/Claude/claude-code-sessions/account/org';

function makeHome(t: TestContext) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-home-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const write = (file: string, content: unknown) => {
    const full = path.join(home, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, typeof content === 'string' ? content : JSON.stringify(content));
    return full;
  };
  const session = (status: string) => write('.claude/sessions/10.json', {
    pid: 10, sessionId: 'cli-1', hostSessionId: 'local_1', entrypoint: 'claude-desktop',
    cwd: '/x/my-app', status, startedAt: 1,
  });
  const record = (title: string) => write(`${RECORDS}/local_1.json`, {
    sessionId: 'local_1', cliSessionId: 'cli-1', title, cwd: '/x/my-app', isArchived: false,
  });
  const hook = (state: string, timestamp: number, transcript = '') => write('.claude-states/state-pid-10.json', {
    state, session_id: 'cli-1', timestamp, transcript_path: transcript,
  });
  return { home, write, session, record, hook };
}
const alive = () => true;
const summary = async (c: DesktopSessionClient) =>
  (await c.getSessions(NOW)).map(i => `${i.displayName}: ${i.claudeState}`);

test('reads a session from the three folders', async (t) => {
  const h = makeHome(t);
  h.session('idle'); h.record('My session'); h.hook('asking', 1_799_999_000);
  assert.deepEqual(await summary(new DesktopSessionClient(h.home, alive)), ['My session: asking']);
});

test('reads the prompt kind and transcript time of a stopped session', async (t) => {
  const h = makeHome(t);
  const transcript = h.write('t.jsonl', 'x');
  h.record('My session');
  h.write('.claude-states/state-pid-10.json', {
    state: 'asking', session_id: 'cli-1', timestamp: 1_799_999_000, transcript_path: transcript,
    prompt: { kind: 'permission', text: 'Bash: ls' },
  });
  const client = new DesktopSessionClient(h.home, alive);
  fs.utimesSync(transcript, 1_799_999_000, 1_799_999_000);
  assert.deepEqual(await summary(client), ['My session: asking']);
  fs.utimesSync(transcript, 1_799_999_005, 1_799_999_005);
  assert.deepEqual(await summary(client), []);
});

test('half-written and wrongly shaped files are skipped, the rest still load', async (t) => {
  const h = makeHome(t);
  h.session('idle'); h.record('My session'); h.hook('asking', 1_799_999_000);
  for (const bad of ['{"pid": 1', 'null', '[]', '{}']) {
    const n = Buffer.from(bad).toString('hex');
    h.write(`.claude/sessions/${n}.json`, bad);
    h.write(`.claude-states/${n}.json`, bad);
    h.write(`${RECORDS}/local_${n}.json`, bad);
  }
  assert.deepEqual(await summary(new DesktopSessionClient(h.home, alive)), ['My session: asking']);
});

test('missing folders give no sessions', async (t) => {
  assert.deepEqual(await summary(new DesktopSessionClient(makeHome(t).home, alive)), []);
});

test('a session whose process has died is ignored', async (t) => {
  const h = makeHome(t);
  h.session('idle'); h.record('My session');
  assert.deepEqual(await summary(new DesktopSessionClient(h.home, () => false)), []);
});

test('an edited title shows on the next read', async (t) => {
  const h = makeHome(t);
  h.session('idle'); h.record('Old');
  const client = new DesktopSessionClient(h.home, alive);
  assert.deepEqual(await summary(client), ['Old: waiting']);
  const file = h.record('New title');
  fs.utimesSync(file, 1_900_000_000, 1_900_000_000);
  assert.deepEqual(await summary(client), ['New title: waiting']);
});

test('only sessions a project started carry its folder', async (t) => {
  const h = makeHome(t);
  h.session('idle');
  const spawned = (remoteControlSpawn: unknown) => {
    const file = h.write(`${RECORDS}/local_1.json`, {
      sessionId: 'local_1', cliSessionId: 'cli-1', title: 'T', cwd: '/x/app', isArchived: false, remoteControlSpawn,
    });
    return file;
  };
  const folder = async () => (await new DesktopSessionClient(h.home, alive).getSessions(NOW))[0].projectFolder;
  spawned({ folder: '/x/app', projectThreadChild: true });
  assert.equal(await folder(), '/x/app');
  spawned({ folder: '/x/app', projectThreadChild: false });
  assert.equal(await folder(), undefined);
  spawned('unexpected');
  assert.equal(await folder(), undefined);
});

test('a project\'s session with only the app\'s placeholder name is named after the folder it works in', async (t) => {
  const h = makeHome(t);
  h.session('idle');
  const name = async (title: string, shellFolders?: unknown, projectThreadChild = true) => {
    h.write(`${RECORDS}/local_1.json`, {
      sessionId: 'local_1', cliSessionId: 'cli-1', title, cwd: '/x', isArchived: false, shellFolders,
      remoteControlSpawn: { folder: '/x/projects', projectThreadChild },
    });
    return (await new DesktopSessionClient(h.home, alive).getSessions(NOW))[0].displayName;
  };
  const placeholder = 'Local session (from a project)';
  assert.equal(await name(placeholder, ['/x/first', '/x/my-game/']), 'my-game');
  assert.equal(await name(placeholder, []), 'projects');
  assert.equal(await name(placeholder, 'unexpected'), 'projects');
  assert.equal(await name('Build the game', ['/x/my-game']), 'Build the game');
  assert.equal(await name(placeholder, ['/x/my-game'], false), placeholder);
});

test('a session a project\'s thread opened carries that thread\'s id, from the start of its transcript', async (t) => {
  const h = makeHome(t);
  h.session('busy');
  const record = (projectThreadChild: boolean) => h.write(`${RECORDS}/local_1.json`, {
    sessionId: 'local_1', cliSessionId: 'cli-1', title: 'T', cwd: '/x/my.app', isArchived: false,
    remoteControlSpawn: { folder: '/x/my.app', projectThreadChild },
  });
  const client = new DesktopSessionClient(h.home, alive);
  const threadId = async (from = client) => (await from.getSessions(NOW))[0].threadId;
  const relay = (id: string) => `${JSON.stringify({
    type: 'user', message: { content: `<relay from="coordinator" session="session_${id}" reason="spawn">\nGo` },
  })}\n`;
  record(true);
  assert.equal(await threadId(), undefined); // nothing written yet
  h.write('.claude/projects/-x-my-app/cli-1.jsonl', `{"type":"other"}\n${relay('01AbC')}${relay('01Later')}`);
  assert.equal(await threadId(), 'rcw-01abc');
  record(false);
  assert.equal(await threadId(new DesktopSessionClient(h.home, alive)), undefined);
});

test('sessions named after the same folder are numbered, oldest first; names from the app are left alone', async (t) => {
  const h = makeHome(t);
  const add = (n: number, createdAt: number, title = 'Local session (from a project)', folder = '/x/game') => {
    h.write(`.claude/sessions/${n}.json`, {
      pid: n, sessionId: `cli-${n}`, hostSessionId: `local_${n}`, entrypoint: 'claude-desktop', cwd: '/x', status: 'idle', startedAt: n,
    });
    h.write(`${RECORDS}/local_${n}.json`, {
      sessionId: `local_${n}`, cliSessionId: `cli-${n}`, title, cwd: '/x', isArchived: false, createdAt, shellFolders: [folder],
      remoteControlSpawn: { folder: '/x', projectThreadChild: true },
    });
  };
  add(1, 300); add(2, 100); add(3, 200); add(4, 50, undefined, '/x/other'); add(5, 1, 'Same title'); add(6, 2, 'Same title');
  const names = Object.fromEntries(
    (await new DesktopSessionClient(h.home, alive).getSessions(NOW)).map(item => [item.id, item.displayName]));
  assert.deepEqual(names, {
    local_1: 'game 3', local_2: 'game', local_3: 'game 2', local_4: 'other', local_5: 'Same title', local_6: 'Same title',
  });
});
