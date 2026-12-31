import test from 'node:test';
import assert from 'node:assert/strict';
import { availableApps, openNewSession, placeChoices, startInProject } from '../src/services/startSession';

const CLAUDE = '/Applications/Claude.app';
const CHATGPT = '/Applications/ChatGPT.app';
const place = (buttons: number, sessions: number, pressed: number, apps: Parameters<typeof placeChoices>[3]) =>
  Object.fromEntries(placeChoices(Array.from({ length: buttons }, (_, i) => i), sessions, pressed, apps));

test('only apps on this Mac are offered', () => {
  const installed = (...paths: string[]) => (path: string) => paths.includes(path);
  assert.deepEqual(availableApps(true, installed(CLAUDE, CHATGPT)), ['claude', 'claudeChat', 'chatgpt', 'codex', 'ghostty']);
  assert.deepEqual(availableApps(false, installed(CHATGPT)), ['chatgpt', 'codex']);
  assert.deepEqual(availableApps(false, installed()), []);
});

test('choices go on the empty buttons, and the pressed one cancels', () => {
  assert.deepEqual(place(10, 2, 2, ['claude', 'codex', 'ghostty']), { 2: 'cancel', 3: 'claude', 4: 'codex', 5: 'ghostty' });
  assert.deepEqual(place(10, 2, 4, ['claude', 'codex']), { 2: 'claude', 3: 'codex', 4: 'cancel' });
  // Pressed beyond where the choices would reach
  assert.deepEqual(place(10, 2, 9, ['claude', 'codex']), { 2: 'claude', 3: 'codex', 9: 'cancel' });
});

test('without enough empty buttons, choices cover the last sessions', () => {
  assert.deepEqual(place(10, 9, 9, ['claude', 'codex', 'ghostty']), { 6: 'claude', 7: 'codex', 8: 'ghostty', 9: 'cancel' });
});

test('buttons need not be numbered from zero or in order', () => {
  assert.deepEqual(Object.fromEntries(placeChoices([12, 5, 7], 6, 7, ['claude', 'codex'])), { 5: 'claude', 7: 'cancel', 12: 'codex' });
});

test('with too few buttons for every choice, apps come before cancel', () => {
  assert.deepEqual(place(2, 1, 1, ['claude', 'codex']), { 0: 'claude', 1: 'codex' });
  assert.deepEqual(place(1, 0, 0, ['claude', 'codex']), { 0: 'claude' });
});

test("opens each app's new session link", async () => {
  const urls: string[] = [];
  await openNewSession('claude', async url => { urls.push(url); });
  await openNewSession('claudeChat', async url => { urls.push(url); });
  await openNewSession('chatgpt', async url => { urls.push(url); });
  await openNewSession('codex', async url => { urls.push(url); });
  assert.deepEqual(urls, ['claude://code/new', 'claude://claude.ai/new?surface=chat', 'codex://threads/new?mode=chat', 'codex://threads/new?mode=codex']);
  await assert.rejects(openNewSession('claude', async () => { throw new Error('no app'); }), /no app/);
});

const CLAUDE_PROJECT = 'https://claude.ai/code/project/chan_01AbCdEfGh';
const CHATGPT_PROJECT = `https://chatgpt.com/g/g-p-${'a'.repeat(32)}/project`;
const start = async (settings: { url?: string; folder?: string }, localId?: string) => {
  const urls: string[] = [];
  await startInProject(settings, async () => localId, async url => { urls.push(url); });
  return urls;
};

test("a Claude project's session starts in its folder", async () => {
  assert.deepEqual(await start({ url: CLAUDE_PROJECT, folder: '/x/My site & more' }), ['claude://code/new?folder=%2Fx%2FMy%20site%20%26%20more']);
  // Without a folder, the project itself is the closest place
  assert.deepEqual(await start({ url: CLAUDE_PROJECT, folder: '' }), ['claude://code/project/chan_01AbCdEfGh']);
});

test("a ChatGPT project's chat starts in the project", async () => {
  assert.deepEqual(await start({ url: CHATGPT_PROJECT, folder: '' }, 'one two'), ['codex://threads/new?mode=chat&projectId=one%20two']);
  // The app only accepts a project it has set up on this Mac
  assert.deepEqual(await start({ url: CHATGPT_PROJECT, folder: '' }), [CHATGPT_PROJECT]);
});

test('a button with no project is reported', async () => {
  await assert.rejects(start({}), /Not a Claude project address/);
});
