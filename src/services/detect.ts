import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';
import { chatGptProjectId, projectId } from './project';

export interface DetectedProject {
  url: string;
  /** Empty for a ChatGPT project */
  folder: string;
  /** For a Claude Project, the folder's name; its own name isn't stored on this Mac */
  name: string;
}

export interface DetectedAccount {
  /** Empty for Claude Code's default */
  configDir: string;
  name: string;
}

/**
 * Projects allowed to work in a folder on this Mac, from the Claude app's own record of those approvals.
 * The file is internal to Claude, so anything unexpected in it is skipped, not an error.
 */
export async function detectProjects(homeDir: string = os.homedir()): Promise<DetectedProject[]> {
  const file = path.join(homeDir, 'Library', 'Application Support', 'Claude', 'remote-control-state.json');
  let identities: unknown;
  try {
    identities = JSON.parse(await fs.readFile(file, 'utf-8'))?.identities;
  } catch {
    return [];
  }
  const found = new Map<string, DetectedProject>();
  for (const identity of values(identities)) {
    for (const entry of values((identity as { approvedFolders?: unknown } | null)?.approvedFolders)) {
      const { channel_id: id, path: approved } = (entry ?? {}) as { channel_id?: unknown; path?: unknown };
      const url = `https://claude.ai/code/project/${id}`;
      if (typeof approved !== 'string' || !path.isAbsolute(approved) || !projectId(url)) continue;
      const folder = path.resolve(approved);
      found.set(`${id} ${folder}`, { url, folder, name: path.basename(folder) });
    }
  }
  return [...found.values()].sort((a, b) => a.name.localeCompare(b.name) || a.url.localeCompare(b.url));
}

/** The first project that no button shows yet */
export function pickUnused(projects: DetectedProject[], buttons: { url?: string }[]): DetectedProject | undefined {
  const idOf = ({ url }: { url?: string }) => projectId(url) ?? chatGptProjectId(url);
  const used = new Set(buttons.map(idOf));
  return projects.find(project => !used.has(idOf(project)));
}

/** Claude Code accounts on this Mac: the default, and any other folder used as CLAUDE_CONFIG_DIR */
export async function detectAccounts(homeDir: string = os.homedir()): Promise<DetectedAccount[]> {
  const accounts = [{ configDir: '', name: 'Default (~/.claude)' }];
  const names = await fs.readdir(homeDir).catch(() => []);
  for (const name of names.filter(n => n.startsWith('.claude-')).sort()) {
    const configDir = path.join(homeDir, name);
    // Only an account folder has this file; others, such as ~/.claude-states, don't
    if (await fs.access(path.join(configDir, '.claude.json')).then(() => true, () => false)) {
      accounts.push({ configDir, name: `~/${name}` });
    }
  }
  return accounts;
}

function values(value: unknown): unknown[] {
  return typeof value === 'object' && value !== null ? Object.values(value) : [];
}
