import test from 'node:test';
import assert from 'node:assert/strict';
import * as os from 'node:os';
import { PlanUsage, parseUsage, readUsage, usageImage } from '../src/services/planUsage';

const OUTPUT = `Warning: this sign-in can end at any time from now until 2027-01-01.
You are currently using your subscription to power your Claude Code usage

Current week (all models): 41% used · day 2 of 7 · resets Jan 5, 2027 at 8pm (America/Chicago)
Current week (Fable): 7% used · resets Jan 5, 2027 at 8pm (America/Chicago)
`;

test('reads the weekly all-models percentage and reset day', () => {
  assert.deepEqual(parseUsage(OUTPUT), { percent: 41, resets: 'Jan 5' });
});

test('a missing reset date still gives the percentage', () => {
  assert.deepEqual(parseUsage('Current week (all models): 100% used'), { percent: 100, resets: null });
});

test('reads the 5-hour limit, which Claude calls the current session, when there is one', () => {
  const read = (line: string) => parseUsage(`${line}\n${OUTPUT}`)?.fiveHour;
  assert.deepEqual(read('Current session: 63% used · resets Jan 1, 2027 at 3pm (America/Chicago)'), { percent: 63, resets: '3pm' });
  assert.deepEqual(read('Current session: 63% used · resets 3:59pm (America/Chicago)'), { percent: 63, resets: '3:59pm' });
  assert.deepEqual(read('Current session: 0% used'), { percent: 0, resets: null });
  assert.equal(read(''), undefined);
});

test('output without plan usage gives nothing', () => {
  for (const text of ['', 'Estimated cost: $0.0000', 'Current week (Fable): 7% used']) {
    assert.equal(parseUsage(text), null);
  }
});

test('asks the claude command, without provider settings that hide plan usage', async () => {
  let call: { args: string[]; env: NodeJS.ProcessEnv } | undefined;
  const usage = await readUsage('/home/me/.claude-personal', async (args, env) => { call = { args, env }; return OUTPUT; },
    { HOME: '/home/me', USER: 'me', CLAUDE_CODE_USE_BEDROCK: '1', AWS_PROFILE: 'work', ANTHROPIC_API_KEY: 'k', CLAUDE_CONFIG_DIR: '/other' });
  assert.equal(usage?.percent, 41);
  assert.deepEqual(call?.args, ['-p', '/usage', '--no-session-persistence', '--safe-mode']);
  assert.deepEqual(call?.env, { HOME: '/home/me', USER: 'me', CLAUDE_CONFIG_DIR: '/home/me/.claude-personal' });
});

test('with no account folder set, claude uses its own default', async () => {
  let env: NodeJS.ProcessEnv = {};
  await readUsage(undefined, async (_args, e) => { env = e; return OUTPUT; }, { USER: 'me' });
  assert.deepEqual(env, { USER: 'me' });
});

test('the user name is always set, because claude needs it to find its sign-in', async () => {
  let env: NodeJS.ProcessEnv = {};
  await readUsage(undefined, async (_args, e) => { env = e; return OUTPUT; }, {});
  assert.equal(env.USER, os.userInfo().username);
});

test('a failing command gives nothing rather than an error', async () => {
  assert.equal(await readUsage(undefined, async () => { throw new Error('signed out'); }, {}), null);
});

const svg = (usage: PlanUsage | null, old = false) =>
  decodeURIComponent(usageImage(usage, old, { title: 'Claude', logo: null }).replace('data:image/svg+xml,', ''));

test('the image shows the percentage, reset day and a colour for how full it is', () => {
  assert.match(svg({ percent: 41, resets: 'Jan 5' }), />41%<[\s\S]*Jan 5/);
  const colour = (percent: number) => svg({ percent, resets: null }).match(/data-level="(\w+)"/)?.[1];
  assert.deepEqual([0, 69, 70, 89, 90, 100].map(colour), ['ok', 'ok', 'high', 'high', 'full', 'full']);
});

test('an out-of-date reading is marked, and no reading shows dashes', () => {
  assert.match(svg({ percent: 41, resets: 'Jan 5' }, true), /data-level="old"[\s\S]*>41%<[\s\S]*not updated/);
  assert.match(svg(null), />--</);
});

test('a plan with a 5-hour limit shows both, and the reset of the fuller one', () => {
  const week = { percent: 41, resets: 'Jan 5' };
  const fuller = svg({ ...week, fiveHour: { percent: 92, resets: '3:00 PM' } });
  assert.match(fuller, /data-level="full"[\s\S]*>5h<[\s\S]*>92%<[\s\S]*>Week<[\s\S]*>41%<[\s\S]*>resets 3:00 PM</);
  assert.match(svg({ ...week, fiveHour: { percent: 5, resets: '3:00 PM' } }), /data-level="ok"[\s\S]*>resets Jan 5</);
  assert.match(svg({ ...week, fiveHour: { percent: 92, resets: '3:00 PM' } }, true), /data-level="old"[\s\S]*not updated/);
  assert.doesNotMatch(svg(week), />5h</);
});
