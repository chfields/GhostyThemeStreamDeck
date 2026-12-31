import test from 'node:test';
import assert from 'node:assert/strict';
import { readOpenAiUsage, weeklyUsage } from '../src/services/openaiUsage';
import { usageImage } from '../src/services/planUsage';

const JAN5 = new Date(2027, 0, 5, 20).getTime() / 1000;
const week = { usedPercent: 16, windowDurationMins: 10080, resetsAt: JAN5 };
const hours = { usedPercent: 80, windowDurationMins: 300, resetsAt: JAN5 };

test('finds the weekly limit in either place', () => {
  assert.deepEqual(weeklyUsage({ primary: week, secondary: null }), { percent: 16, resets: 'Jan 5' });
  assert.deepEqual(weeklyUsage({ primary: hours, secondary: week }),
    { percent: 16, resets: 'Jan 5', fiveHour: { percent: 80, resets: '8:00 PM' } });
  assert.deepEqual(weeklyUsage({ primary: { ...week, resetsAt: null } }), { percent: 16, resets: null });
});

test('no weekly limit gives nothing', () => {
  for (const limits of [null, undefined, {}, { primary: hours }, { primary: { windowDurationMins: 10080 } }]) {
    assert.equal(weeklyUsage(limits), null);
  }
});

const server = (script: string) => ({ command: process.execPath, args: ['-e', script] });
const reply = (result: string) => `require('readline').createInterface({input: process.stdin}).on('line', l => {
  const m = JSON.parse(l);
  console.log('{"method":"note"}\\nnot json');
  if (m.id === 1) console.log(JSON.stringify({id: 1, result: {}}));
  if (m.id === 2 && m.method === 'account/rateLimits/read') console.log(JSON.stringify(${result}));
});`;

test('asks the app\'s Codex program and stops it afterwards', async () => {
  assert.deepEqual(await readOpenAiUsage(server(reply(`{id: 2, result: {rateLimits: {primary: ${JSON.stringify(week)}}}}`)), 5000),
    { percent: 16, resets: 'Jan 5' });
});

test('an error, a crash, silence or a missing program gives nothing', async () => {
  assert.equal(await readOpenAiUsage(server(reply('{id: 2, error: {message: "signed out"}}')), 5000), null);
  assert.equal(await readOpenAiUsage(server('process.exit(1)'), 5000), null);
  assert.equal(await readOpenAiUsage(server('setInterval(() => {}, 1000)'), 200), null);
  assert.equal(await readOpenAiUsage({ command: '/nowhere/codex', args: [] }, 5000), null);
});

test('the button says whose usage it is', () => {
  const svg = decodeURIComponent(usageImage({ percent: 16, resets: 'Jan 5' }, false, { title: 'OpenAI', logo: { white: 'data:image/png;base64,AAA', dark: 'data:image/png;base64,BBB' } }));
  assert.match(svg, /AAA[\s\S]*>OpenAI<[\s\S]*>16%<[\s\S]*Jan 5/);
  const plain = decodeURIComponent(usageImage(null, false, { title: 'Claude', logo: null }));
  assert.match(plain, /x="72"[^>]*>Claude</, 'centered when there is no logo');
  assert.doesNotMatch(plain, /<image/);
});
