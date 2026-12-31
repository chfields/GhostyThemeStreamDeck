import { execFile } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { promisify } from 'node:util';
import { drawLogo, Logo } from './appLogos';
import { svgText } from './svgText';

export interface PlanUsage {
  /** Weekly usage across all models */
  percent: number;
  /** Day the week resets, e.g. "Jan 5" */
  resets: string | null;
}

export type RunClaude = (args: string[], env: NodeJS.ProcessEnv) => Promise<string>;

export function parseUsage(text: string): PlanUsage | null {
  const line = text.match(/^Current week \(all models\): (\d+)% used.*$/m);
  if (!line) return null;
  return { percent: Number(line[1]), resets: line[0].match(/resets (\w+ \d+)/)?.[1] ?? null };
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
  const percent = usage?.percent ?? 0;
  const level = old || !usage ? 'old' : percent >= 90 ? 'full' : percent >= 70 ? 'high' : 'ok';
  const footer = old ? 'not updated' : !usage ? 'no reading' : usage.resets ? `resets ${usage.resets}` : '';
  const svg = `<svg width="144" height="144" viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg" data-level="${level}">
<rect width="144" height="144" rx="16" fill="#1F2937"/>
${owner.logo ? drawLogo(owner.logo, 12, 14, 24) : ''}${svgText(32, 20, owner.title, '#D1D5DB', owner.logo ? 82 : 72)}
${svgText(82, 46, usage ? `${percent}%` : '--')}
<rect x="16" y="96" width="112" height="12" rx="6" fill="#374151"/>
<rect x="16" y="96" width="${(112 * Math.min(percent, 100)) / 100}" height="12" rx="6" fill="${COLOURS[level]}"/>
${svgText(130, 17, footer, '#D1D5DB')}
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
