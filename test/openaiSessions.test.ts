import test from 'node:test';
import assert from 'node:assert/strict';
import { buildOpenAiItems, isAskingUser, OpenAiData } from '../src/services/openaiSessions';
import { openOpenAiSession } from '../src/services/openOpenAiSession';

const NOW = 1_800_000_000_000;
const MIN = 60_000;
const LIFE = 4 * 60 * MIN;
const CHAT = '11111111-1111-4111-8111-111111111111';
const THREAD = '22222222-2222-4222-8222-222222222222';
const data = (over: Partial<OpenAiData>): OpenAiData => ({ records: [], activeThreads: [], startedChats: [], ...over });
const chat = (updatedMs: number, title = 'Trip ideas') => ({ id: CHAT, title, kind: 'chatgpt' as const, updatedMs });
const thread = (updatedMs: number, title = 'Fix tests') => ({ id: THREAD, title, kind: 'codex' as const, updatedMs });
const states = (d: OpenAiData, asking = new Set<string>(), running = true) =>
  buildOpenAiItems(d, asking, running, NOW).map(i => [i.id, i.claudeState, i.displayName, i.openai]);

test('a Codex thread is working while its turn is active, then waiting', () => {
  const active = [{ id: THREAD, sinceMs: NOW - MIN }];
  assert.deepEqual(states(data({ records: [thread(NOW - MIN)], activeThreads: active })), [[THREAD, 'working', 'Fix tests', 'codex']]);
  assert.deepEqual(states(data({ records: [thread(NOW - MIN)] })), [[THREAD, 'waiting', 'Fix tests', 'codex']]);
});

test('a Codex thread with an open request is asking', () => {
  const d = data({ records: [thread(NOW)], activeThreads: [{ id: THREAD, sinceMs: NOW }] });
  assert.deepEqual(states(d, new Set([THREAD])), [[THREAD, 'asking', 'Fix tests', 'codex']]);
});

test('a chat is working from its start until its record is updated', () => {
  const startedChats = [{ id: CHAT, expiresMs: NOW - MIN + LIFE }];
  assert.deepEqual(states(data({ records: [chat(NOW - 90 * MIN)], startedChats })), [[CHAT, 'working', 'Trip ideas', 'chatgpt']]);
  assert.deepEqual(states(data({ records: [chat(NOW - 1000)], startedChats })), [[CHAT, 'waiting', 'Trip ideas', 'chatgpt']]);
});

test('a new chat has no record or title until it finishes', () => {
  assert.deepEqual(states(data({ startedChats: [{ id: CHAT, expiresMs: NOW + LIFE }] })), [[CHAT, 'working', 'New chat', 'chatgpt']]);
  assert.deepEqual(states(data({ records: [thread(NOW, '')], activeThreads: [{ id: THREAD, sinceMs: NOW }] })), [[THREAD, 'working', 'New thread', 'codex']]);
});

test('a finished one goes after an hour, and so does a chat that never finished', () => {
  assert.deepEqual(states(data({ records: [chat(NOW - 61 * MIN), thread(NOW - 61 * MIN)] })), []);
  assert.deepEqual(states(data({ startedChats: [{ id: CHAT, expiresMs: NOW - 61 * MIN + LIFE }] })), []);
  assert.deepEqual(states(data({ startedChats: [{ id: CHAT, expiresMs: NOW + 5 * MIN + LIFE }] })), [], 'an unexpected lifetime');
});

test('a chat the app never listed goes after ten minutes, as it may have been archived', () => {
  const started = (minutes: number) => [{ id: CHAT, expiresMs: NOW - minutes * MIN + LIFE }];
  assert.deepEqual(states(data({ startedChats: started(9) })), [[CHAT, 'working', 'New chat', 'chatgpt']]);
  assert.deepEqual(states(data({ startedChats: started(11) })), []);
  assert.deepEqual(states(data({ records: [chat(NOW - 90 * MIN)], startedChats: started(11) })),
    [[CHAT, 'working', 'Trip ideas', 'chatgpt']], 'a listed chat keeps the hour');
});

test('nothing is working once the app has quit', () => {
  const d = data({
    records: [thread(NOW - MIN)], activeThreads: [{ id: THREAD, sinceMs: NOW - MIN }],
    startedChats: [{ id: CHAT, expiresMs: NOW + LIFE }],
  });
  assert.deepEqual(states(d, new Set(), false), [[THREAD, 'waiting', 'Fix tests', 'codex']]);
});

const line = (payload: object, type = 'response_item') => JSON.stringify({ type, payload });
const call = (input: string, id = 'c1') => line({ type: 'custom_tool_call', name: 'exec', call_id: id, input });
const output = (id = 'c1') => line({ type: 'custom_tool_call_output', call_id: id, output: 'ok' });
const PERMISSION = 'text(await tools.permissions__request_permissions({reason: "x"}))';

test('a request is open until its output is written', () => {
  assert.equal(isAskingUser([call(PERMISSION)].join('\n')), true);
  assert.equal(isAskingUser([call(PERMISSION), output()].join('\n')), false);
  assert.equal(isAskingUser([call('await tools.request_user_input({questions: []})')].join('\n')), true);
  assert.equal(isAskingUser(line({ type: 'function_call', name: 'request_user_input', call_id: 'c', arguments: '{}' })), true);
});

test('other tool calls, and mentions of a request, are not questions', () => {
  assert.equal(isAskingUser(call('await tools.exec_command({cmd: "sleep 60"})')), false);
  assert.equal(isAskingUser(call('ALL_TOOLS.filter(x => /request_permissions/.test(x.name))')), false);
  assert.equal(isAskingUser(line({ type: 'message', content: PERMISSION })), false);
});

test('a permission request the app reviews by itself is not for the user', () => {
  const auto = line({ approvals_reviewer: 'auto_review' }, 'turn_context');
  assert.equal(isAskingUser([auto, call(PERMISSION)].join('\n')), false);
  assert.equal(isAskingUser([auto, call('await tools.request_user_input({})')].join('\n')), true);
  assert.equal(isAskingUser([auto, line({ approvals_reviewer: 'user' }, 'turn_context'), call(PERMISSION)].join('\n')), true);
});

test('a partly written or cut-off line is skipped', () => {
  assert.equal(isAskingUser(`half of a line"}\n${call(PERMISSION)}\n{"type":"respon`), true);
});

test('opens a chat by its web address and a thread by its app link', async () => {
  const calls: string[][] = [];
  const open = async (args: string[]) => { calls.push(args); };
  await openOpenAiSession(CHAT, 'chatgpt', open);
  await openOpenAiSession(THREAD, 'codex', open);
  assert.deepEqual(calls, [['-b', 'com.openai.codex', `https://chatgpt.com/c/${CHAT}`], [`codex://threads/${THREAD}`]]);
  await assert.rejects(openOpenAiSession('../x', 'chatgpt', open));
  assert.equal(calls.length, 2);
});

test('a request left open by an interrupted turn doesn\'t carry into the next', () => {
  const nextTurn = line({ type: 'task_started' }, 'event_msg');
  assert.equal(isAskingUser([call(PERMISSION), nextTurn].join('\n')), false);
  assert.equal(isAskingUser([call(PERMISSION), nextTurn, call(PERMISSION, 'c2')].join('\n')), true);
});
