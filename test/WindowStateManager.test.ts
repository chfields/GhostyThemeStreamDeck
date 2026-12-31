import test from 'node:test';
import assert from 'node:assert/strict';
import { WindowStateManager } from '../src/services/WindowStateManager';
import type { ThemePickerClient } from '../src/services/ThemePickerClient';
import type { ClaudeState, DeckItem } from '../src/services/desktopSessions';

const item = (source: DeckItem['source'], id: string, claudeState: ClaudeState): DeckItem =>
  ({ id, source, claudeState, title: id, displayName: id, workstreamName: null });

function setup(ghostty: DeckItem[] | Error = [], desktop: DeckItem[] | Error = [], openai: DeckItem[] | Error = []) {
  const s = {
    ghostty, desktop, openai,
    focused: [] as string[], opened: [] as string[], shown: [] as string[][], reads: 0,
    gate: Promise.resolve(),
  };
  const give = async (v: DeckItem[] | Error) => { if (v instanceof Error) throw v; return v.map(i => ({ ...i })); };
  const manager = new WindowStateManager(
    {
      getWindows: async () => { s.reads++; await s.gate; return give(s.ghostty); },
      focusWindow: async (id: string) => { s.focused.push(id); },
    } as unknown as ThemePickerClient,
    { getSessions: () => give(s.desktop) },
    async id => { s.opened.push(id); },
    { getSessions: () => give(s.openai) },
    async (id, kind) => { s.opened.push(`${kind}:${id}`); },
  );
  manager.addListener(c => s.shown.push(c.windows.map(w => w.id)));
  return { s, manager, ids: () => manager.getWindows().map(w => w.id) };
}

test('both kinds sort together by state', async () => {
  const { manager, ids } = setup(
    [item('ghostty', 'g-none', 'notRunning'), item('ghostty', 'g-wait', 'waiting'), item('ghostty', 'g-run', 'running')],
    [item('desktop', 'd-work', 'working'), item('desktop', 'd-ask', 'asking')]);
  await manager.poll();
  assert.deepEqual(ids(), ['d-ask', 'g-wait', 'g-run', 'd-work', 'g-none']);
});

test('a desktop session that just finished sorts above one already waiting', async () => {
  const { s, manager, ids } = setup([item('ghostty', 'a', 'waiting')], [item('desktop', 'b', 'working')]);
  await manager.poll();
  s.desktop = [item('desktop', 'b', 'waiting')];
  await manager.poll();
  assert.deepEqual(ids(), ['b', 'a']);
});

test('one source failing leaves the other', async () => {
  const { s, manager, ids } = setup([item('ghostty', 'g', 'waiting')], [item('desktop', 'd', 'waiting')]);
  await manager.poll();
  s.ghostty = new Error('closed');
  await manager.poll();
  assert.deepEqual(ids(), ['d']);
  s.ghostty = [item('ghostty', 'g', 'waiting')];
  s.desktop = new Error('unreadable');
  await manager.poll();
  assert.deepEqual(ids(), ['g']);
});

test('both failing clears the list and notifies once', async () => {
  const { s, manager } = setup([item('ghostty', 'g', 'waiting')]);
  await manager.poll();
  s.ghostty = new Error('closed');
  s.desktop = new Error('unreadable');
  await manager.poll();
  await manager.poll();
  assert.deepEqual(s.shown, [['g'], []]);
});

test('an unchanged poll does not notify', async () => {
  const { s, manager } = setup([], [item('desktop', 'd', 'waiting')]);
  await manager.poll();
  await manager.poll();
  assert.equal(s.shown.length, 1);
});

test('a poll during a slow one does not read again', async () => {
  const { s, manager } = setup();
  let release = () => {};
  s.gate = new Promise(r => { release = r; });
  const slow = manager.poll();
  await manager.poll();
  assert.equal(s.reads, 1);
  release();
  await slow;
  await manager.poll();
  assert.equal(s.reads, 2);
});

test('a press opens a desktop session and focuses a Ghostty window', async () => {
  const { s, manager } = setup([item('ghostty', 'g', 'waiting')], [item('desktop', 'd', 'waiting')]);
  await manager.poll();
  await manager.focusWindow('d');
  await manager.focusWindow('g');
  assert.deepEqual([s.opened, s.focused], [['d'], ['g']]);
});

test('ChatGPT and Codex join the same list and open in their app', async () => {
  const { s, manager, ids } = setup([item('ghostty', 'g', 'waiting')], [item('desktop', 'd', 'working')],
    [{ ...item('openai', 'thread', 'asking'), openai: 'codex' }, { ...item('openai', 'chat', 'working'), openai: 'chatgpt' }]);
  await manager.poll();
  assert.deepEqual(ids(), ['thread', 'g', 'chat', 'd']);
  await manager.focusWindow('chat');
  await manager.focusWindow('thread');
  assert.deepEqual(s.opened, ['chatgpt:chat', 'codex:thread']);
  assert.deepEqual(s.focused, []);
});
