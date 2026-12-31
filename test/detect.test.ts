import test, { TestContext } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { detectAccounts, detectProjects, pickUnused } from '../src/services/detect';

const STATE = 'Library/Application Support/Claude/remote-control-state.json';
const A = { url: 'https://claude.ai/code/project/chan_01AbCdEfGh', folder: '/x/my-app', name: 'my-app' };
const B = { url: 'https://claude.ai/code/project/chan_02AbCdEfGh', folder: '/x/other', name: 'other' };

function makeHome(t: TestContext) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-detect-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const write = (file: string, content: unknown) => {
    const full = path.join(home, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, typeof content === 'string' ? content : JSON.stringify(content));
  };
  return { home, write };
}
const approved = (...pairs: [unknown, unknown][]) =>
  ({ approvedFolders: pairs.map(([channel_id, p]) => ({ channel_id, path: p })) });

test('lists each project with its approved folder, sorted by name', async (t) => {
  const h = makeHome(t);
  h.write(STATE, { identities: {
    one: approved(['chan_02AbCdEfGh', '/x/other'], ['chan_01AbCdEfGh', '/x/my-app']),
    two: approved(['chan_01AbCdEfGh', '/x/my-app/']),
  } });
  assert.deepEqual(await detectProjects(h.home), [A, B]);
});

test('entries that are not a project with a folder are skipped', async (t) => {
  const h = makeHome(t);
  h.write(STATE, { identities: {
    one: approved(['other_1', '/x/a'], ['chan_01AbCdEfGh', 'relative'], [7, '/x/a'], ['chan_01AbCdEfGh', null], ['chan_01AbCdEfGh', '/x/my-app']),
    two: null, three: { approvedFolders: 'no' }, four: { approvedFolders: [null] },
  } });
  assert.deepEqual(await detectProjects(h.home), [A]);
});

test('a missing, broken or changed file gives no projects', async (t) => {
  const h = makeHome(t);
  assert.deepEqual(await detectProjects(h.home), []);
  for (const content of ['{"identities"', 'null', '[]', '{}', '{"identities": 3}']) {
    h.write(STATE, content);
    assert.deepEqual(await detectProjects(h.home), []);
  }
});

test('a new button gets the first project that is not already on a button', () => {
  assert.deepEqual(pickUnused([A, B], []), A);
  assert.deepEqual(pickUnused([A, B], [{ url: A.url, folder: '/x/elsewhere' }]), B);
  assert.deepEqual(pickUnused([A, B], [{ url: `${A.url}/?thread=1` }]), B);
  assert.equal(pickUnused([A, B], [{ url: A.url }, { url: B.url }]), undefined);
  assert.equal(pickUnused([], []), undefined);
});

test('a new button can get a ChatGPT project, even beside one that is not set up', () => {
  const C = { url: `https://chatgpt.com/g/g-p-${'c'.repeat(32)}/project`, folder: '', name: 'Trips' };
  assert.deepEqual(pickUnused([A, C], [{ url: A.url }, {}]), C);
  assert.equal(pickUnused([A, C], [{ url: A.url }, { url: C.url }]), undefined);
});

test('lists the default account and any other account folders', async (t) => {
  const h = makeHome(t);
  h.write('.claude/settings.json', {});
  h.write('.claude-work/.claude.json', {});
  h.write('.claude-states/state-1.json', {});
  h.write('.claude-file', 'not a folder');
  assert.deepEqual(await detectAccounts(h.home), [
    { configDir: '', name: 'Default (~/.claude)' },
    { configDir: path.join(h.home, '.claude-work'), name: '~/.claude-work' },
  ]);
});

test('with no home folder to read there is still the default account', async () => {
  assert.deepEqual(await detectAccounts('/nowhere'), [{ configDir: '', name: 'Default (~/.claude)' }]);
});
