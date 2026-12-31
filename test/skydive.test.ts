import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { SCRIPT, Skydive, skydiveImage, SkydiveState } from '../src/services/skydive';

const IDLE = ['', 'Speak to Skydive'];
const CONNECTING = ['', 'Cancel voice connection'];
const LISTENING = ['Mute microphone', 'Stop Skydive'];
const MUTED = ['Unmute microphone', 'Stop Skydive'];
// What Skydive shrinks to after a few seconds, with no microphone button
const SMALL = ['Expand voice input: Listening', 'Stop Skydive', 'Expand voice input: Listening'];

/** Skydive showing these buttons, one set after the other each time something is pressed */
function setup(screens: (string[] | Error)[], installed = true) {
  const done: string[] = [];
  let at = 0;
  const skydive = new Skydive(
    () => installed,
    async press => {
      const labels = screens[Math.min(at, screens.length - 1)];
      if (labels instanceof Error) {
        at++;
        throw labels;
      }
      const found = press.find(name => labels.includes(name));
      if (found) {
        done.push(`press ${found}`);
        at++;
      }
      return labels;
    },
    async url => { done.push(`open ${url}`); },
    async () => {},
  );
  return { skydive, done };
}
const CHANGING = new Error('execution error: Error: Error: Invalid index. (-1719)');

test('the state is read from the buttons Skydive shows', async () => {
  const state = (labels: string[] | Error, installed?: boolean) => setup([labels], installed).skydive.state();
  assert.equal(await state(IDLE), 'off');
  assert.equal(await state(CONNECTING), 'connecting');
  assert.equal(await state(LISTENING), 'listening');
  assert.equal(await state(SMALL), 'listening');
  assert.equal(await state(['Expand voice input: Something new']), 'unknown');
  assert.equal(await state(MUTED), 'muted');
  assert.equal(await state([]), 'closed');
  assert.equal(await state(['Something new']), 'unknown');
  assert.equal(await state([], false), 'missing');
  assert.equal(await state(new Error('osascript is not allowed assistive access. (-25211)')), 'noAccess');
  assert.equal(await state(new Error('Not authorized to send Apple events to System Events. (-1743)')), 'noAccess');
  await assert.rejects(state(new Error('timed out')), /timed out/);
});

test('a window that changes while it is read is read again', async () => {
  assert.equal(await setup([CHANGING, LISTENING]).skydive.state(), 'listening');
  await assert.rejects(setup([CHANGING]).skydive.state(), /Invalid index/);
});

/** Runs the script against a launcher with these elements, as macOS would describe them */
function runScript(all: { role: string; help?: string; value?: string; size: number[] }[], wanted: string[] = [], sizes = all.length) {
  const pressed: string[] = [];
  const elements = Object.assign(all.map(e => ({ actions: { byName: () => ({ perform: () => pressed.push(e.help ?? 'no name') }) } })), {
    role: () => all.map(e => e.role),
    help: () => all.map(e => e.help ?? null),
    value: () => all.map(e => e.value ?? null),
    size: () => all.slice(0, sizes).map(e => e.size),
  });
  const windows = Object.assign([{ uiElements: elements }], { name: () => ['Skydive Launcher'] });
  const Application = () => ({ processes: { whose: () => [{ windows }] } });
  const output = vm.runInNewContext(`${SCRIPT};run(${JSON.stringify(wanted)})`, { Application }) as string;
  return { names: JSON.parse(output) as string[], pressed };
}

test('the script names the buttons and presses the first wanted one', () => {
  const button = (help: string | undefined, size: number, value = '') => ({ role: 'AXButton', help, value, size: [size, size] });
  const listening = [{ role: 'AXStaticText', size: [90, 20] }, button('Mute microphone', 24, 'Listening'), button(undefined, 24)];
  assert.deepEqual(runScript(listening, ['Unmute microphone', 'Mute microphone', 'Stop Skydive']),
    { names: ['Mute microphone', 'Stop Skydive'], pressed: ['Mute microphone'] });
  assert.deepEqual(runScript([button(undefined, 8), button('Speak to Skydive', 24)], ['Stop Skydive']),
    { names: ['', 'Speak to Skydive'], pressed: [] });
  assert.deepEqual(runScript([button('Expand voice input', 55, 'Listening')]).names, ['Expand voice input: Listening']);
});

test('the script gives up when buttons disappear while it reads them, and is run again', async () => {
  const buttons = [{ role: 'AXButton', help: 'Mute microphone', size: [24, 24] }, { role: 'AXButton', size: [24, 24] }];
  let error: unknown;
  try { runScript(buttons, ['Mute microphone'], 1); } catch (thrown) { error = thrown; }
  assert.match(String(error), /window changed/);
  assert.equal(await setup([new Error(String(error)), LISTENING]).skydive.state(), 'listening');
});

test('pressing opens Skydive, then turns the microphone on and off', async () => {
  const press = async (screens: (string[] | Error)[], installed?: boolean) => {
    const { skydive, done } = setup(screens, installed);
    await skydive.press();
    return done;
  };
  assert.deepEqual(await press([[]]), ['open codex://skydive']);
  assert.deepEqual(await press([IDLE, CONNECTING]), ['press Speak to Skydive']);
  assert.deepEqual(await press([LISTENING, MUTED]), ['press Mute microphone']);
  assert.deepEqual(await press([MUTED, LISTENING]), ['press Unmute microphone']);
  assert.deepEqual(await press([CONNECTING, IDLE]), ['press Cancel voice connection']);
  assert.deepEqual(await press([SMALL, LISTENING, IDLE]), ['press Expand voice input: Listening', 'press Mute microphone']);
  await assert.rejects(press([SMALL]), /did not expand/);
  await assert.rejects(press([[]], false), /isn't installed/);
  // It can still be opened, but not controlled
  assert.deepEqual(await press([new Error('not allowed assistive access')]), ['open codex://skydive']);
});

test('holding stops Skydive only while it is running', async () => {
  const stop = async (labels: string[]) => {
    const { skydive, done } = setup([labels, IDLE]);
    await skydive.stop();
    return done;
  };
  assert.deepEqual(await stop(LISTENING), ['press Stop Skydive']);
  assert.deepEqual(await stop(SMALL), ['press Stop Skydive']);
  assert.deepEqual(await stop(MUTED), ['press Stop Skydive']);
  assert.deepEqual(await stop(CONNECTING), ['press Cancel voice connection']);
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
