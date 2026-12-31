import { execFile } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { promisify } from 'node:util';
import { openUrl } from './openDesktopSession';
import { svgText } from './svgText';

/** Whether Skydive is open and what its microphone is doing. noAccess: macOS doesn't let Stream Deck look. unknown: looking failed. */
export type SkydiveState = 'missing' | 'noAccess' | 'unknown' | 'closed' | 'off' | 'connecting' | 'listening' | 'muted';

// The names of Skydive's own buttons, which are the only sign of its state
const SPEAK = 'Speak to Skydive';
const CANCEL = 'Cancel voice connection';
const MUTE = 'Mute microphone';
const UNMUTE = 'Unmute microphone';
const STOP = 'Stop Skydive';
// After a few seconds it shrinks to this, and has to be expanded to reach the microphone
const SMALL_LISTENING = 'Expand voice input: Listening';

/**
 * Lists the buttons in Skydive's launcher, and presses the first of the given ones that is there. Their names
 * are in the help text, except for the stop button: that has none, and is a tiny hidden one when there is
 * nothing to stop. Properties are read for all elements at once, because each request takes a while.
 */
export const SCRIPT = `
function run(wanted) {
  const app = Application('System Events').processes.whose({ bundleIdentifier: 'com.openai.sky.dive' });
  if (app.length === 0) return '[]';
  const buttons = [];
  const walk = (parent, depth) => {
    const elements = parent.uiElements;
    const roles = elements.role();
    if (roles.includes('AXButton')) {
      const [help, value, size] = [elements.help(), elements.value(), elements.size()];
      if ([help, value, size].some(list => list.length !== roles.length)) throw new Error('Its window changed');
      roles.forEach((role, i) => {
        if (role !== 'AXButton') return;
        let name = help[i] || (size[i][0] >= 20 ? '${STOP}' : '');
        if (name === 'Expand voice input') name += ': ' + value[i];
        buttons.push([name, elements[i]]);
      });
    }
    roles.forEach((role, i) => { if (role === 'AXGroup' && depth < 8) walk(elements[i], depth + 1); });
  };
  const windows = app[0].windows;
  windows.name().forEach((name, i) => { if (name === 'Skydive Launcher') walk(windows[i], 0); });
  for (const name of wanted) {
    const found = buttons.find(button => button[0] === name);
    if (!found) continue;
    found[1].actions.byName('AXPress').perform();
    break;
  }
  return JSON.stringify(buttons.map(([name]) => name));
}`;

async function useControls(press: string[]): Promise<string[]> {
  const { stdout } = await promisify(execFile)('/usr/bin/osascript',
    ['-l', 'JavaScript', '-e', SCRIPT, ...press], { timeout: 5000 });
  return JSON.parse(stdout) as string[];
}

const isInstalled = () => fs.existsSync(path.join(os.homedir(), '.codex', 'skydive', 'Skydive.app'));

const noAccess = (error: unknown) => /assistive access|not authori[sz]ed|-25211|-1743/i.test(String(error));

/** OpenAI's Skydive, controlled through its own buttons because it has no other way to reach its microphone */
export class Skydive {
  constructor(
    private readonly installed: () => boolean = isInstalled,
    private readonly control: (press: string[]) => Promise<string[]> = useControls,
    private readonly open: (url: string) => Promise<unknown> = openUrl,
    private readonly wait: () => Promise<unknown> = () => new Promise(resolve => setTimeout(resolve, 300)),
  ) {}

  /** Skydive's buttons as they were before the first of the given ones was pressed */
  private async buttons(...press: string[]): Promise<string[]> {
    for (let attempt = 1; ; attempt++) {
      try {
        return await this.control(press);
      } catch (error) {
        // Its window changed while it was being read, so nothing was pressed
        if (attempt === 3 || !/-1719|window changed/.test(String(error)) || noAccess(error)) throw error;
        await this.wait();
      }
    }
  }

  async state(): Promise<SkydiveState> {
    if (!this.installed()) return 'missing';
    let names: string[];
    try {
      names = await this.buttons();
    } catch (error) {
      if (noAccess(error)) return 'noAccess';
      throw error;
    }
    if (names.includes(MUTE) || names.includes(SMALL_LISTENING)) return 'listening';
    if (names.includes(UNMUTE)) return 'muted';
    if (names.includes(CANCEL)) return 'connecting';
    if (names.includes(SPEAK)) return 'off';
    return names.length === 0 ? 'closed' : 'unknown';
  }

  /** Open Skydive, or turn its microphone on or off */
  async press(): Promise<void> {
    if (!this.installed()) throw new Error("Skydive isn't installed");
    const toggles = [MUTE, UNMUTE, CANCEL, SPEAK];
    try {
      for (let attempt = 0; attempt < 5; attempt++) {
        const names = await this.buttons(...toggles, SMALL_LISTENING);
        if (names.length === 0) return void await this.open('codex://skydive');
        if (toggles.some(name => names.includes(name))) return;
        if (!names.includes(SMALL_LISTENING)) throw new Error(`Skydive has unknown buttons: ${names.join(', ')}`);
        await this.wait();
      }
    } catch (error) {
      if (noAccess(error)) return void await this.open('codex://skydive');
      throw error;
    }
    throw new Error('Skydive did not expand');
  }

  /** Stop what Skydive is doing, and its microphone */
  async stop(): Promise<void> {
    if (this.installed()) await this.buttons(STOP, CANCEL);
  }
}

const LOOKS: Record<SkydiveState, [color: string, label: string]> = {
  missing: ['#6B7280', 'not installed'],
  noAccess: ['#F59E0B', 'needs access'],
  unknown: ['#F59E0B', "can't read"],
  closed: ['#6B7280', 'press to open'],
  off: ['#6B7280', 'mic off'],
  connecting: ['#3B82F6', 'connecting'],
  listening: ['#EF4444', 'listening'],
  muted: ['#6B7280', 'muted'],
};

/** A microphone in the state's color, with a line through it unless it is live, or might be */
export function skydiveImage(state: SkydiveState): string {
  const [color, label] = LOOKS[state];
  const slash = 'M46 48l52 56';
  const maybeLive = state === 'listening' || state === 'noAccess' || state === 'unknown';
  return `data:image/svg+xml,${encodeURIComponent(`<svg width="144" height="144" viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg">
<rect width="144" height="144" rx="16" fill="${state === 'listening' ? color : '#1F2937'}"/>
${svgText(32, 22, 'Skydive')}
<g fill="none" stroke="${state === 'listening' ? '#FFFFFF' : color}" stroke-width="5" stroke-linecap="round">
<rect x="61" y="46" width="22" height="36" rx="11" fill="${state === 'listening' ? '#FFFFFF' : color}"/>
<path d="M50 70a22 22 0 0 0 44 0M72 92v12M60 105h24"/>
${maybeLive ? '' : `<path d="${slash}" stroke="#1F2937" stroke-width="13"/><path class="slash" d="${slash}"/>`}
</g>
${svgText(131, 17, label)}
</svg>`)}`;
}
