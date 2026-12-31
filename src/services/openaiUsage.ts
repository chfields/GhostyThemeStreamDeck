import { spawn } from 'node:child_process';
import * as os from 'node:os';
import { createInterface } from 'node:readline';
import { PlanUsage, UsageLimit } from './planUsage';

interface Limit { usedPercent?: number; windowDurationMins?: number | null; resetsAt?: number | null }
interface Limits { primary?: Limit | null; secondary?: Limit | null }

const WEEK_MINS = 7 * 24 * 60;
const FIVE_HOUR_MINS = 5 * 60;
const CODEX = {
  command: '/Applications/ChatGPT.app/Contents/Resources/codex-cli/CodexCLI.app/Contents/MacOS/codex',
  args: ['app-server'],
};

/** The weekly limit, with the 5-hour one if the plan has it. Either can come first. */
export function weeklyUsage(limits: Limits | null | undefined): PlanUsage | null {
  const find = (mins: number, format: (date: Date) => string): UsageLimit | null => {
    const limit = [limits?.primary, limits?.secondary].find(each => each?.windowDurationMins === mins);
    if (typeof limit?.usedPercent !== 'number') return null;
    return { percent: Math.round(limit.usedPercent), resets: limit.resetsAt ? format(new Date(limit.resetsAt * 1000)) : null };
  };
  const week = find(WEEK_MINS, date => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
  // Some versions put a special space before "PM"
  const fiveHour = find(FIVE_HOUR_MINS, date =>
    date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, ' '));
  return week && { ...week, ...(fiveHour && { fiveHour }) };
}

/**
 * Ask the ChatGPT app's own Codex program for the weekly Codex limit. It uses no tokens, and the
 * program signs in by itself, so this plugin never handles credentials.
 */
export function readOpenAiUsage(program = CODEX, timeoutMs = 20_000): Promise<PlanUsage | null> {
  return new Promise(resolve => {
    // An API key would report that account instead of the ChatGPT plan
    const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^(OPENAI_|CODEX_)/.test(name)));
    const child = spawn(program.command, program.args, { env, cwd: os.tmpdir(), stdio: ['pipe', 'pipe', 'ignore'] });
    const finish = (usage: PlanUsage | null) => {
      clearTimeout(timer);
      child.kill();
      setTimeout(() => child.kill('SIGKILL'), 2000).unref(); // in case it doesn't stop when asked
      resolve(usage);
    };
    const timer = setTimeout(() => finish(null), timeoutMs);
    const send = (message: object) => child.stdin.write(`${JSON.stringify(message)}\n`);

    child.on('error', () => finish(null));
    child.on('exit', () => finish(null));
    child.stdin.on('error', () => finish(null));
    createInterface({ input: child.stdout }).on('line', line => {
      let message: { id?: number; result?: { rateLimits?: Limits } };
      try {
        message = JSON.parse(line);
      } catch {
        return;
      }
      if (message?.id === 1) {
        send({ method: 'initialized' });
        send({ id: 2, method: 'account/rateLimits/read' });
      } else if (message?.id === 2) {
        finish(weeklyUsage(message.result?.rateLimits));
      }
    });
    send({ id: 1, method: 'initialize', params: { clientInfo: { name: 'stream-deck-usage', version: '1.0.0' } } });
  });
}
