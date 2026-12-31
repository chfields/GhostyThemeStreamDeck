import test from 'node:test';
import assert from 'node:assert/strict';
import { openDesktopSession } from '../src/services/openDesktopSession';

const ID = 'local_00000000-1111-2222-3333-444444444444';

test('opens the session link', async () => {
  const urls: string[] = [];
  await openDesktopSession(ID, async url => { urls.push(url); });
  assert.deepEqual(urls, [`claude://code/continue?session=${ID}`]);
});

test('a malformed id is rejected and never opened', async () => {
  const urls: string[] = [];
  for (const id of ['', 'local_', '123-0', `${ID}&x=1`, `${ID}\n`, `x${ID}`, 'local_../../etc']) {
    await assert.rejects(openDesktopSession(id, async url => { urls.push(url); }), /Not a desktop session id/);
  }
  assert.deepEqual(urls, []);
});

test('a failure to open is reported', async () => {
  await assert.rejects(openDesktopSession(ID, async () => { throw new Error('no app'); }), /no app/);
});
