import test from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';
import { addThreads, REMOTE_ACTIVE_MS, RemoteThreads } from '../src/services/RemoteThreads';
import { summarizeProject } from '../src/services/project';

const NOW = new Date('2027-01-01T06:30:00').getTime();
const line = (time: string, worker: string, mounts = 'app:rw+hide') =>
  `2027-01-01 ${time} [info] [remote-bash] vmUser=${worker} mounts=${mounts} cmdLen=12\n`;

async function setUp(content: string) {
  const home = await fs.mkdtemp(path.join(os.tmpdir(), 'threads-'));
  const file = path.join(home, 'Library', 'Logs', 'Claude', 'main.log');
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
  return { file, threads: new RemoteThreads(home) };
}
const ids = (items: { id: string }[]) => items.map(item => item.id).sort();

test('each thread that ran a command recently counts once, as working', async () => {
  const { threads } = await setUp(
    line('06:28:00', 'rcw-a') + line('06:28:05', 'rcw-a') + 'something else\n' + line('06:29:00', 'rcw-b'));
  const items = await threads.itemsFor('/x/app', NOW);
  assert.deepEqual(ids(items), ['rcw-a', 'rcw-b']);
  assert.deepEqual(summarizeProject(items, '/x/app/'), { state: 'working', count: 2, askingId: null });
});

test('a thread stops counting once it has been quiet for long enough', async () => {
  const { threads } = await setUp(line('06:28:00', 'rcw-a'));
  const last = new Date('2027-01-01T06:28:00').getTime();
  assert.equal((await threads.itemsFor('/x/app', last + REMOTE_ACTIVE_MS - 1)).length, 1);
  assert.equal((await threads.itemsFor('/x/app', last + REMOTE_ACTIVE_MS)).length, 0);
});

test('threads count only for a project whose folder they use', async () => {
  const { threads } = await setUp(
    line('06:29:00', 'rcw-a', 'other:rw+hide') + line('06:29:00', 'rcw-b', 'My App:ro+hide,app:rw+hide'));
  assert.deepEqual(ids(await threads.itemsFor('/x/app/', NOW)), ['rcw-b']);
  assert.deepEqual(ids(await threads.itemsFor('/x/My App', NOW)), ['rcw-b']);
  assert.deepEqual(await threads.itemsFor('', NOW), []);
});

test('picks up lines as they are added, also one written in two parts', async () => {
  const { file, threads } = await setUp(line('06:29:00', 'rcw-a'));
  await threads.itemsFor('/x/app', NOW);
  const added = line('06:29:30', 'rcw-b');
  await fs.appendFile(file, added.slice(0, 50));
  assert.deepEqual(ids(await threads.itemsFor('/x/app', NOW)), ['rcw-a']);
  await fs.appendFile(file, added.slice(50));
  assert.deepEqual(ids(await threads.itemsFor('/x/app', NOW)), ['rcw-a', 'rcw-b']);
});

test('carries on when the app starts a new log file', async () => {
  const { file, threads } = await setUp(line('06:29:00', 'rcw-a'));
  await threads.itemsFor('/x/app', NOW);
  await fs.rename(file, `${file}.old`);
  await fs.writeFile(file, line('06:29:30', 'rcw-b'));
  assert.deepEqual(ids(await threads.itemsFor('/x/app', NOW)), ['rcw-a', 'rcw-b']);
});

test('no log means no threads', async () => {
  assert.deepEqual(await new RemoteThreads('/nowhere').itemsFor('/x/app', NOW), []);
});

test('a thread and the session it opened on this Mac count once, with the session\'s state', () => {
  const item = (id: string, claudeState: 'working' | 'asking', threadId?: string) => ({
    id, source: 'desktop' as const, title: id, displayName: id, claudeState, workstreamName: null, projectFolder: '/x/app', threadId,
  });
  const all = addThreads([item('local_1', 'asking', 'rcw-a'), item('local_2', 'working')], [item('rcw-a', 'working'), item('rcw-b', 'working')]);
  assert.deepEqual(ids(all), ['local_1', 'local_2', 'rcw-b']);
  assert.deepEqual(summarizeProject(all, '/x/app'), { state: 'asking', count: 3, askingId: 'local_1' });
});
