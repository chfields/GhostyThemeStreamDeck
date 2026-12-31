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
const STOP = 'Stop Skydive'; // also there, but hidden, when there is nothing to stop

/**
 * Lists the buttons in Skydive's launcher, after pressing one if asked. A button is only pressed by its
 * exact name, so if Skydive has changed in the meantime this fails and does nothing.
 */
const SCRIPT = `
function run([press]) {
  const app = Application('System Events').processes.whose({ bundleIdentifier: 'com.openai.sky.dive' });
  if (app.length === 0) return '[]';
  const buttons = [];
  const walk = (element, depth) => {
    for (const child of element.uiElements()) {
      if (child.role() === 'AXButton') buttons.push([child.description() || child.title() || '', child]);
      else if (depth < 8) walk(child, depth + 1);
    }
  };
  for (const window of app[0].windows()) if (window.name() === 'Skydive Launcher') walk(window, 0);
  if (press) {
    const found = buttons.find(([name]) => name === press);
    if (!found) throw new Error('No button named ' + press);
    found[1].actions.byName('AXPress').perform();
  }
  return JSON.stringify(buttons.map(([name]) => name));
}`;

async function useControls(press?: string): Promise<string[]> {
  const { stdout } = await promisify(execFile)('/usr/bin/osascript',
    ['-l', 'JavaScript', '-e', SCRIPT, ...(press ? [press] : [])], { timeout: 5000 });
  return JSON.parse(stdout) as string[];
}

const isInstalled = () => fs.existsSync(path.join(os.homedir(), '.codex', 'skydive', 'Skydive.app'));

/** OpenAI's Skydive, controlled through its own buttons because it has no other way to reach its microphone */
export class Skydive {
  constructor(
    private readonly installed: () => boolean = isInstalled,
    private readonly control: (press?: string) => Promise<string[]> = useControls,
    private readonly open: (url: string) => Promise<unknown> = openUrl,
  ) {}

  async state(): Promise<SkydiveState> {
    if (!this.installed()) return 'missing';
    let names: string[];
    try {
      names = await this.control();
    } catch (error) {
      if (/assistive access|not authori[sz]ed|-25211|-1719|-1743/i.test(String(error))) return 'noAccess';
      throw error;
    }
    if (names.includes(MUTE)) return 'listening';
    if (names.includes(UNMUTE)) return 'muted';
    if (names.includes(CANCEL)) return 'connecting';
    return names.includes(SPEAK) ? 'off' : 'closed';
  }

  /** Open Skydive, or turn its microphone on or off */
  async press(): Promise<void> {
    switch (await this.state()) {
      case 'missing': throw new Error("Skydive isn't installed");
      case 'closed':
      case 'noAccess': await this.open('codex://skydive'); break;
      case 'off': await this.control(SPEAK); break;
      case 'connecting': await this.control(CANCEL); break;
      case 'listening': await this.control(MUTE); break;
      case 'muted': await this.control(UNMUTE); break;
    }
  }

  /** Stop what Skydive is doing, and its microphone */
  async stop(): Promise<void> {
    const state = await this.state();
    if (state === 'listening' || state === 'muted' || state === 'connecting') await this.control(STOP);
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
