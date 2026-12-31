import test from 'node:test';
import assert from 'node:assert/strict';
import { chatGptProjectId, isNewButton, openProject, projectImage, summarizeProject } from '../src/services/project';
import { buildDesktopItems, ClaudeState, DeckItem, DesktopRecord, LiveSession } from '../src/services/desktopSessions';

const item = (id: string, claudeState: ClaudeState, projectFolder?: string): DeckItem =>
  ({ id, source: 'desktop', title: id, displayName: id, claudeState, workstreamName: null, projectFolder });

test('shows the most urgent state among the project\'s sessions, and how many there are', () => {
  assert.deepEqual(
    summarizeProject([item('a', 'working', '/x/app'), item('b', 'asking', '/x/app'), item('c', 'working', '/x/app')], '/x/app'),
    { state: 'asking', count: 3, askingId: 'b' });
  assert.deepEqual(
    summarizeProject([item('a', 'working', '/x/app'), item('b', 'waiting', '/x/app')], '/x/app'),
    { state: 'waiting', count: 2, askingId: null });
});

test('sessions of other projects, or that no project started, do not count', () => {
  assert.deepEqual(
    summarizeProject([item('a', 'asking', '/x/other'), item('b', 'asking')], '/x/app'),
    { state: null, count: 0, askingId: null });
});

test('a trailing slash on the folder does not matter', () => {
  assert.equal(summarizeProject([item('a', 'working', '/x/app')], '/x/app/').count, 1);
});

test('sessions carry the folder of the project that started them', () => {
  const live: LiveSession = {
    pid: 1, sessionId: 'cli-1', hostSessionId: 'local_1', entrypoint: 'claude-desktop', cwd: '/x/app', status: 'idle', startedAt: 1,
  };
  const record: DesktopRecord = { sessionId: 'local_1', cliSessionId: 'cli-1', cwd: '/x/app', isArchived: false, projectFolder: '/x/app' };
  assert.equal(buildDesktopItems([live], [], [record], 0)[0].projectFolder, '/x/app');
  const hook = { state: 'asking', sessionId: 'cli-1', timestampMs: 1 };
  assert.equal(buildDesktopItems([], [hook], [record], 2)[0].projectFolder, '/x/app');
});

test('opens the project from its web address', async () => {
  const urls: string[] = [];
  const open = async (url: string) => { urls.push(url); };
  await openProject('https://claude.ai/code/project/chan_01AbCdEfGh', open);
  await openProject('https://claude.ai/code/project/chan_01AbCdEfGh/?thread=cse_123456#x', open);
  assert.deepEqual(urls, Array(2).fill('claude://code/project/chan_01AbCdEfGh'));
});

test('any other address is refused and never opened', async () => {
  const urls: string[] = [];
  for (const url of [undefined, '', 'chan_01AbCdEfGh', 'https://example.com/code/project/chan_01AbCdEfGh',
    'file:///code/project/chan_01AbCdEfGh', 'https://claude.ai/code/project/other', 'https://claude.ai/code/chan_01AbCdEfGh']) {
    await assert.rejects(openProject(url, async u => { urls.push(u); }), /Not a Claude project address/);
  }
  assert.deepEqual(urls, []);
});

const svg = (...args: Parameters<typeof projectImage>) =>
  decodeURIComponent(projectImage(...args).replace('data:image/svg+xml,', ''));

test('the image shows the name, state and session count', () => {
  assert.match(svg('My App', { state: 'asking', count: 3, askingId: 'b' }), /data-state="asking"[\s\S]*>My App<[\s\S]*class="folder"[\s\S]*>3<[\s\S]*>asking</);
});

test('with no sessions the image says so instead of showing a state', () => {
  assert.match(svg('My App', { state: null, count: 0, askingId: null }), /data-state="none"[\s\S]*>none on this Mac</);
  assert.doesNotMatch(svg('My App', { state: null, count: 0, askingId: null }), />0</);
});

test('a long name is shortened and special characters are safe', () => {
  assert.match(svg('A very long project name', { state: null, count: 0, askingId: null }), />A very lon…</);
  assert.match(svg('R&D <x>', { state: null, count: 0, askingId: null }), />R&amp;D &lt;x&gt;</);
});

test('an emoji where a long name is cut stays whole or is left out', () => {
  assert.match(svg('My proj a🚀!!', { state: null, count: 0, askingId: null }), />My proj a🚀…</);
  assert.match(svg('🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀', { state: null, count: 0, askingId: null }), />🚀{11}</u);
});

test('only a button that was never set up counts as new', () => {
  assert.equal(isNewButton({}), true);
  assert.equal(isNewButton({ name: '', folder: '', url: '' }), false, 'cleared by hand');
  assert.equal(isNewButton({ name: 'App' }), false);
});

test('the logo sits in the folder, beside the count when there is one', () => {
  const logo = { white: 'data:image/png;base64,AAA', dark: 'data:image/png;base64,BBB' };
  const empty = svg('My App', { state: null, count: 0, askingId: null }, logo);
  const busy = svg('My App', { state: 'working', count: 3, askingId: null }, logo);
  assert.match(empty, /class="folder"[\s\S]*<image x="56"[^>]*AAA/);
  assert.match(busy, /class="folder"[\s\S]*<image x="40"[^>]*AAA[\s\S]*x="89"[^>]*>3</);
});

test('recognizes a ChatGPT project address, with or without its name in it', () => {
  const id = `g-p-${'a1'.repeat(16)}`;
  for (const end of ['', '/project', '-my-trips/project', '/project?tab=chats', '/c/123']) {
    assert.equal(chatGptProjectId(`https://chatgpt.com/g/${id}${end}`), id);
  }
  for (const bad of [undefined, '', 'https://chatgpt.com/g/g-abc', `https://evil.com/g/${id}`, 'https://claude.ai/code/project/chan_01AbCdEfGh']) {
    assert.equal(chatGptProjectId(bad), undefined);
  }
});

test('a ChatGPT project counts the chats that belong to it', () => {
  const items = [item('a', 'waiting'), item('b', 'working'), item('c', 'asking')];
  assert.deepEqual(summarizeProject(items, new Set(['a', 'b'])), { state: 'waiting', count: 2, askingId: null });
  assert.deepEqual(summarizeProject(items, new Set(['b', 'c'])), { state: 'asking', count: 2, askingId: 'c' });
  assert.match(svg('Trips', summarizeProject(items, new Set()), null, 'no recent chats'), />no recent chats</);
});
