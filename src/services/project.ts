import { ClaudeState, DeckItem } from './desktopSessions';
import { openUrl } from './openDesktopSession';
import { STATE_PRIORITY } from './WindowStateManager';

/** What a Claude Project's sessions on this Mac are doing. Its cloud threads can't be read. */
export interface ProjectSummary {
  /** The most urgent state, or null with no sessions */
  state: ClaudeState | null;
  count: number;
  /** A session that is asking something, if any */
  askingId: string | null;
}

export function summarizeProject(items: DeckItem[], folder: string): ProjectSummary {
  const wanted = trimSlash(folder);
  const sessions = items
    .filter(item => item.projectFolder !== undefined && trimSlash(item.projectFolder) === wanted)
    .sort((a, b) => STATE_PRIORITY[b.claudeState] - STATE_PRIORITY[a.claudeState] || a.id.localeCompare(b.id));
  const top = sessions[0];
  return {
    state: top?.claudeState ?? null,
    count: sessions.length,
    askingId: top?.claudeState === 'asking' ? top.id : null,
  };
}

/** Whether a button has never been set up. Fields cleared by hand are empty, not missing, so those don't count. */
export function isNewButton({ name, folder, url }: { name?: string; folder?: string; url?: string }): boolean {
  return name === undefined && folder === undefined && url === undefined;
}

/** The id in a project's claude.ai address, or undefined if it isn't one */
export function projectId(address: string | undefined): string | undefined {
  return address?.trim().match(/^https:\/\/claude\.ai\/code\/project\/(chan_\w{6,120})(?:[/?#]|$)/)?.[1];
}

/** Open a project in the Claude app, given its claude.ai address */
export async function openProject(
  address: string | undefined, open: (url: string) => Promise<unknown> = openUrl,
): Promise<void> {
  const id = projectId(address);
  if (!id) {
    throw new Error('Not a Claude project address');
  }
  await open(`claude://code/project/${id}`);
}

const COLOURS: Record<ClaudeState | 'none', string> = {
  asking: '#EF4444', waiting: '#F59E0B', running: '#10B981', working: '#3B82F6', notRunning: '#6B7280', none: '#6B7280',
};
const MAX_NAME = 11;

/** A folder coloured by state, so it isn't mistaken for a single session's button */
export function projectImage(name: string, { state, count }: ProjectSummary): string {
  const letters = [...name]; // whole characters, so an emoji is never cut in half
  const label = letters.length > MAX_NAME ? `${letters.slice(0, MAX_NAME - 1).join('')}…` : name;
  const text = (y: number, size: number, content: string, fill = '#FFFFFF') =>
    `<text x="72" y="${y}" font-family="Helvetica, Arial" font-size="${size}" font-weight="bold" fill="${fill}" text-anchor="middle">${escapeXml(content)}</text>`;
  const svg = `<svg width="144" height="144" viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg" data-state="${state ?? 'none'}">
<rect width="144" height="144" rx="16" fill="#1F2937"/>
${text(32, 22, label)}
<path class="folder" d="M34 52a6 6 0 0 1 6-6h20l8 9h36a6 6 0 0 1 6 6v41a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" fill="${COLOURS[state ?? 'none']}"/>
${count > 0 ? text(95, 34, String(count)) : ''}
${state ? text(132, 20, state) : text(131, 15, 'none on this Mac', '#D1D5DB')}
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function trimSlash(folder: string): string {
  return folder.replace(/\/+$/, '');
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
