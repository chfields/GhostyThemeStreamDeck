import test from 'node:test';
import assert from 'node:assert/strict';
import { Skydive, skydiveImage, SkydiveState } from '../src/services/skydive';

const IDLE = ['Speak to Skydive', 'Stop Skydive'];
const CONNECTING = ['Cancel voice connection', 'Stop Skydive'];
const LISTENING = ['Mute microphone', 'Stop Skydive'];
const MUTED = ['Unmute microphone', 'Stop Skydive'];

/** Skydive with these buttons on screen, or a failure to read them */
function setup(labels: string[] | Error, installed = true) {
  const done: string[] = [];
  const skydive = new Skydive(
    () => installed,
    async press => {
      if (labels instanceof Error) throw labels;
      if (press) done.push(`press ${press}`);
      return labels;
    },
    async url => { done.push(`open ${url}`); },
  );
  return { skydive, done };
}

test('the state is read from the buttons Skydive shows', async () => {
  const state = (labels: string[] | Error, installed?: boolean) => setup(labels, installed).skydive.state();
  assert.equal(await state(IDLE), 'off');
  assert.equal(await state(CONNECTING), 'connecting');
  assert.equal(await state(LISTENING), 'listening');
  assert.equal(await state(MUTED), 'muted');
  assert.equal(await state([]), 'closed');
  assert.equal(await state(['Something new']), 'closed');
  assert.equal(await state([], false), 'missing');
  assert.equal(await state(new Error('osascript is not allowed assistive access. (-25211)')), 'noAccess');
  assert.equal(await state(new Error('Not authorized to send Apple events to System Events. (-1743)')), 'noAccess');
  await assert.rejects(state(new Error('timed out')), /timed out/);
});

test('pressing opens Skydive, then turns the microphone on and off', async () => {
  const press = async (labels: string[] | Error, installed?: boolean) => {
    const { skydive, done } = setup(labels, installed);
    await skydive.press();
    return done;
  };
  assert.deepEqual(await press([]), ['open codex://skydive']);
  assert.deepEqual(await press(IDLE), ['press Speak to Skydive']);
  assert.deepEqual(await press(LISTENING), ['press Mute microphone']);
  assert.deepEqual(await press(MUTED), ['press Unmute microphone']);
  assert.deepEqual(await press(CONNECTING), ['press Cancel voice connection']);
  await assert.rejects(press([], false), /isn't installed/);
  // It can still be opened, but not controlled
  assert.deepEqual(await press(new Error('not allowed assistive access')), ['open codex://skydive']);
});

test('holding stops Skydive only while it is running', async () => {
  const stop = async (labels: string[]) => {
    const { skydive, done } = setup(labels);
    await skydive.stop();
    return done;
  };
  assert.deepEqual(await stop(LISTENING), ['press Stop Skydive']);
  assert.deepEqual(await stop(MUTED), ['press Stop Skydive']);
  assert.deepEqual(await stop(IDLE), []);
  assert.deepEqual(await stop([]), []);
});

test('the button says what the microphone is doing', () => {
  const draw = (state: SkydiveState) => decodeURIComponent(skydiveImage(state));
  assert.match(draw('listening'), /#EF4444[\s\S]*>listening</);
  assert.match(draw('muted'), />muted</);
  assert.match(draw('off'), />mic off</);
  assert.match(draw('closed'), />press to open</);
  assert.match(draw('noAccess'), />needs access</);
  assert.match(draw('unknown'), />can&apos;t read<|>can't read</);
  // A line through it means the microphone is off, so it's left out when that isn't certain
  for (const state of ['closed', 'off', 'muted', 'missing', 'connecting'] as const) assert.match(draw(state), /class="slash"/);
  for (const state of ['listening', 'noAccess', 'unknown'] as const) assert.doesNotMatch(draw(state), /class="slash"/);
});
