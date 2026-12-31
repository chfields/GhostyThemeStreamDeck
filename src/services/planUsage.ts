import { execFile } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { promisify } from 'node:util';
import { drawLogo, Logo } from './appLogos';
import { svgText } from './svgText';

export interface UsageLimit {
  percent: number;
  /** When it resets, e.g. "Jan 5" or "3:00 PM" */
  resets: string | null;
}

/** Weekly usage across all models */
export interface PlanUsage extends UsageLimit {
  /** Only on plans that also have a 5-hour limit */
  fiveHour?: UsageLimit;
}

export type RunClaude = (args: string[], env: NodeJS.ProcessEnv) => Promise<string>;

export function parseUsage(text: string): PlanUsage | null {
  const read = (name: string, resets: RegExp): UsageLimit | null => {
    const line = text.match(new RegExp(`^${name}: (\\d+)% used.*$`, 'm'));
    return line && { percent: Number(line[1]), resets: line[0].match(resets)?.[1] ?? null };
  };
  const week = read('Current week \\(all models\\)', /resets (\w+ \d+)/);
  // Claude's name for the 5-hour limit
  const fiveHour = read('Current session', /resets .*?(\d+(?::\d+)?[ap]m)/);
  return week && { ...week, ...(fiveHour && { fiveHour }) };
}

/**
 * Ask Claude Code for plan usage. `/usage` is answered without a model call, so it uses no tokens,
 * and the command signs in by itself, so this plugin never handles credentials.
 * @param configDir account folder (CLAUDE_CONFIG_DIR), or undefined for Claude Code's default
 */
export async function readUsage(
  configDir?: string, run: RunClaude = runClaude, baseEnv: NodeJS.ProcessEnv = process.env,
): Promise<PlanUsage | null> {
  // Provider and API key settings would report that account's cost instead of plan usage
  const env = Object.fromEntries(
    Object.entries(baseEnv).filter(([name]) => !/^(CLAUDE|ANTHROPIC_|AWS_)/.test(name)));
  env.USER ??= os.userInfo().username; // needed to find the sign-in
  if (configDir) env.CLAUDE_CONFIG_DIR = configDir;
  try {
    // Safe mode skips hooks, so these runs don't show up as sessions asking for attention
    return parseUsage(await run(['-p', '/usage', '--no-session-persistence', '--safe-mode'], env));
  } catch {
    return null;
  }
}

async function runClaude(args: string[], env: NodeJS.ProcessEnv): Promise<string> {
  // Stream Deck starts plugins without the shell's PATH
  const command = [path.join(os.homedir(), '.local/bin/claude'), '/opt/homebrew/bin/claude', '/usr/local/bin/claude']
    .find(file => fs.existsSync(file)) ?? 'claude';
  const running = promisify(execFile)(command, args, { env, cwd: os.tmpdir(), timeout: 60_000 });
  running.child.stdin?.end();
  return (await running).stdout;
}

const COLOURS = { ok: '#22C55E', high: '#F59E0B', full: '#EF4444', old: '#6B7280' };

/**
 * Draw the button
 * @param old the last refresh failed and this is an earlier reading
 * @param owner whose usage it is
 */
export function usageImage(usage: PlanUsage | null, old: boolean, owner: { title: string; logo: Logo | null }): string {
  const fiveHour = usage?.fiveHour;
  // The limit that runs out first decides the reset shown
  const tightest = fiveHour && usage && fiveHour.percent > usage.percent ? fiveHour : usage;
  const levelOf = (limit: UsageLimit | null) => old || !limit ? 'old' : limit.percent >= 90 ? 'full' : limit.percent >= 70 ? 'high' : 'ok';
  const bar = (limit: UsageLimit | null, y: number, height: number) => `<rect x="16" y="${y}" width="112" height="${height}" rx="${height / 2}" fill="#374151"/>
<rect x="16" y="${y}" width="${(112 * Math.min(limit?.percent ?? 0, 100)) / 100}" height="${height}" rx="${height / 2}" fill="${COLOURS[levelOf(limit)]}"/>`;
  const row = (label: string, limit: UsageLimit, y: number) =>
    `${svgText(y, 19, label, '#D1D5DB', label.length > 2 ? 40 : 27)}\n${svgText(y, 23, `${limit.percent}%`, '#FFFFFF', limit.percent >= 100 ? 98 : 104)}\n${bar(limit, y + 7, 8)}`;
  const body = usage && fiveHour
    ? `${row('5h', fiveHour, 62)}\n${row('Week', usage, 99)}`
    : `${svgText(82, 46, usage ? `${usage.percent}%` : '--')}\n${bar(usage, 96, 12)}`;
  const footer = old ? 'not updated' : !tightest ? 'no reading' : tightest.resets ? `resets ${tightest.resets}` : '';
  const svg = `<svg width="144" height="144" viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg" data-level="${levelOf(tightest)}">
<rect width="144" height="144" rx="16" fill="#1F2937"/>
${owner.logo ? drawLogo(owner.logo, 12, 14, 24) : ''}${svgText(32, 20, owner.title, '#D1D5DB', owner.logo ? 82 : 72)}
${body}
${svgText(fiveHour ? 133 : 130, fiveHour ? 15 : 17, footer, '#D1D5DB')}
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
