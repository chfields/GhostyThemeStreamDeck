import test from 'node:test';
import assert from 'node:assert/strict';
import { openUsagePage } from '../src/services/openUsagePage';

test("opens Claude's usage settings and the Codex usage web page", async () => {
  const urls: string[] = [];
  const open = async (url: string) => { urls.push(url); };
  await openUsagePage('claude', open);
  await openUsagePage('openai', open);
  assert.deepEqual(urls, ['claude://claude.ai/settings/usage', 'https://chatgpt.com/codex/cloud/settings/usage']);
});

test('a failure to open is reported', async () => {
  await assert.rejects(openUsagePage('claude', async () => { throw new Error('no app'); }), /no app/);
});
