import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDesktopItems, resolveState, DesktopRecord, HookState, LiveSession,
} from '../src/services/desktopSessions';

const NOW = 1_800_000_000_000;
const HOUR = 3_600_000;

const live = (over: Partial<LiveSession> = {}): LiveSession => ({
  pid: 1, sessionId: 'cli-1', hostSessionId: 'local_1', entrypoint: 'claude-desktop',
  cwd: '/Users/me/my-app', name: 'Live name', status: 'idle', startedAt: 1, ...over,
});
const record = (over: Partial<DesktopRecord> = {}): DesktopRecord => ({
  sessionId: 'local_1', cliSessionId: 'cli-1', title: 'Record title',
  cwd: '/Users/me/my-app', isArchived: false, ...over,
});
const hook = (state: string, timestampMs = 10_000, transcriptMtimeMs?: number): HookState => ({
  state, sessionId: 'cli-1', timestampMs, transcriptMtimeMs,
});

const stateCases: [string, string | undefined, HookState | undefined, string][] = [
  ['busy, no hook', 'busy', undefined, 'working'],
  ['busy, permission prompt open', 'busy', hook('asking', 10_000, 10_900), 'asking'],
  ['busy, permission answered', 'busy', hook('asking', 10_000, 11_000), 'working'],
  ['busy after an earlier finish', 'busy', hook('waiting'), 'working'],
  ['idle after a question', 'idle', hook('asking', 10_000, 15_000), 'asking'],
  ['idle after finishing', 'idle', hook('waiting'), 'waiting'],
  ['idle, no hook', 'idle', undefined, 'waiting'],
  ['status not recognised', 'other', undefined, 'running'],
  ['status missing', undefined, undefined, 'running'],
];
for (const [name, status, h, expected] of stateCases) {
  test(`state: ${name}`, () => assert.equal(resolveState(status, h), expected));
}

test('a live desktop session appears and a live terminal one does not', () => {
  const items = buildDesktopItems(
    [live(), live({ sessionId: 'cli-2', hostSessionId: undefined, entrypoint: 'cli' })], [], [record()], NOW);
  assert.deepEqual(items, [{
    id: 'local_1', source: 'desktop', title: 'Record title', displayName: 'Record title',
    claudeState: 'waiting', workstreamName: null,
  }]);
});

test('the title falls back to the live name, then the folder', () => {
  const name = (l: LiveSession, r: DesktopRecord[]) => buildDesktopItems([l], [], r, NOW)[0].displayName;
  assert.equal(name(live(), [record({ title: undefined })]), 'Live name');
  assert.equal(name(live({ name: undefined }), []), 'my-app');
});

test('an archived session is absent even when live', () => {
  assert.deepEqual(buildDesktopItems([live()], [], [record({ isArchived: true })], NOW), []);
});

test('a stopped session stays only while asking and under 24 hours old', () => {
  const ids = (h: HookState) => buildDesktopItems([], [h], [record()], NOW).map(i => `${i.id} ${i.claudeState}`);
  assert.deepEqual(ids(hook('asking', NOW - 24 * HOUR + 60_000)), ['local_1 asking']);
  assert.deepEqual(ids(hook('asking', NOW - 24 * HOUR)), []);
  assert.deepEqual(ids(hook('waiting', NOW - HOUR)), []);
});

test('an archived stopped session is absent', () => {
  assert.deepEqual(
    buildDesktopItems([], [hook('asking', NOW - HOUR)], [record({ isArchived: true })], NOW), []);
});

test('the newest hook state wins, whatever order the files are read in', () => {
  const hooks = [hook('asking', 20_000), hook('waiting', 10_000)];
  for (const h of [hooks, [...hooks].reverse()]) {
    assert.equal(buildDesktopItems([live()], h, [record()], NOW)[0].claudeState, 'asking');
  }
});

test('a stopped desktop session resumed in a terminal is absent', () => {
  const terminal = live({ entrypoint: 'cli', hostSessionId: undefined });
  assert.deepEqual(buildDesktopItems([terminal], [hook('asking', NOW - HOUR)], [record()], NOW), []);
});

test('two live entries for one session give one item from the latest start', () => {
  const older = live({ pid: 1, status: 'busy', startedAt: 1 });
  const newer = live({ pid: 2, status: 'idle', startedAt: 2 });
  for (const l of [[older, newer], [newer, older]]) {
    assert.deepEqual(buildDesktopItems(l, [], [record()], NOW).map(i => i.claudeState), ['waiting']);
  }
});
