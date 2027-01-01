import { ClaudeState, DeckItem } from './desktopSessions';
import { openUrl } from './openDesktopSession';
import { drawLogo, Logo } from './appLogos';
import { svgText } from './svgText';
import { STATE_PRIORITY } from './WindowStateManager';

/** What a project's sessions are doing. A Claude Project's cloud threads count only while they run commands on this Mac. */
export interface ProjectSummary {
  /** The most urgent state, or null with no sessions */
  state: ClaudeState | null;
  count: number;
  /** A session that is asking something, if any */
  askingId: string | null;
}

/** @param project a Claude Project's folder, or the ids of the chats in a ChatGPT project */
export function summarizeProject(items: DeckItem[], project: string | Set<string>): ProjectSummary {
  const belongs = ({ id, projectFolder }: DeckItem) => typeof project === 'string'
    ? projectFolder !== undefined && trimSlash(projectFolder) === trimSlash(project)
    : project.has(id);
  const sessions = items
    .filter(belongs)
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

/** The id in a ChatGPT project's address, or undefined if it isn't one */
export function chatGptProjectId(address: string | undefined): string | undefined {
  return address?.trim().match(/^https:\/\/chatgpt\.com\/g\/(g-p-[0-9a-f]{32})(?:[-/?#]|$)/)?.[1];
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

/**
 * A folder coloured by state, so it isn't mistaken for a single session's button
 * @param nothing what to say when there are no sessions
 */
export function projectImage(
  name: string, { state, count }: ProjectSummary, logo: Logo | null = null, nothing = 'none on this Mac',
): string {
  const letters = [...name]; // whole characters, so an emoji is never cut in half
  const label = letters.length > MAX_NAME ? `${letters.slice(0, MAX_NAME - 1).join('')}…` : name;
  const svg = `<svg width="144" height="144" viewBox="0 0 144 144" xmlns="http://www.w3.org/2000/svg" data-state="${state ?? 'none'}">
<rect width="144" height="144" rx="16" fill="#1F2937"/>
${svgText(32, 22, label)}
<path class="folder" d="M34 52a6 6 0 0 1 6-6h20l8 9h36a6 6 0 0 1 6 6v41a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" fill="${COLOURS[state ?? 'none']}"/>
${logo ? (count > 0 ? drawLogo(logo, 40, 68, 30) : drawLogo(logo, 56, 65, 32)) : ''}
${count > 0 ? svgText(95, 34, String(count), '#FFFFFF', logo ? 89 : 72) : ''}
${state ? svgText(132, 20, state) : svgText(131, 15, nothing, '#D1D5DB')}
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function trimSlash(folder: string): string {
  return folder.replace(/\/+$/, '');
}
