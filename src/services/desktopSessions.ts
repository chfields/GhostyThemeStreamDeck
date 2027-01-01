import * as path from 'node:path';

export type ClaudeState = 'asking' | 'waiting' | 'working' | 'running' | 'notRunning';

/** Which part of the ChatGPT app a chat belongs to */
export type OpenAiKind = 'chatgpt' | 'codex';

/** One session or window, as shown on a button */
export interface DeckItem {
  id: string;
  source: 'ghostty' | 'desktop' | 'openai';
  title: string;
  displayName: string;
  claudeState: ClaudeState;
  workstreamName: string | null;
  /** Folder of the Claude Project that started this session, if one did */
  projectFolder?: string;
  /** The project's remote thread that opened this session, as RemoteThreads names it */
  threadId?: string;
  /** Set for a ChatGPT chat or Codex thread */
  openai?: OpenAiKind;
}

/** A running Claude Code process (~/.claude/sessions) */
export interface LiveSession {
  pid: number;
  sessionId: string;
  hostSessionId?: string;
  entrypoint: string;
  cwd: string;
  name?: string;
  status?: string;
  startedAt: number;
}

/** What the hooks last recorded for a session (~/.claude-states) */
export interface HookState {
  state: string;
  sessionId: string;
  timestampMs: number;
  /** What was being asked: "permission" or "question" */
  kind?: string;
  transcriptMtimeMs?: number;
}

/** The desktop app's own record of a session */
export interface DesktopRecord {
  sessionId: string;
  cliSessionId?: string;
  title?: string;
  cwd: string;
  isArchived: boolean;
  /** Set when a Claude Project started this session on this Mac */
  projectFolder?: string;
  /** The title is only the name of the folder it works in */
  namedByFolder?: boolean;
  createdAt?: number;
}

/** How long a session that stopped on a question stays on the deck */
const STOPPED_ASKING_MS = 24 * 60 * 60 * 1000;

export function resolveState(status: string | undefined, hook?: HookState): ClaudeState {
  switch (status) {
    case 'waiting': // a permission prompt or question is open
      return 'asking';
    case 'busy':
      return 'working';
    case 'idle':
      // Nothing can be pending on an idle session except a question in Claude's last reply. No hook
      // fires when a permission prompt is declined, so its "asking" is left over.
      return hook?.state === 'asking' && hook.kind !== 'permission' ? 'asking' : 'waiting';
    default:
      return 'running';
  }
}

/** Whether a session that has stopped was still asking something when it did */
function stoppedAsking(hook: HookState): boolean {
  if (hook.state !== 'asking') return false;
  // The transcript moves on when a permission prompt is answered or declined. Hook times are whole
  // seconds, so only a write from the next second on counts. Questions are left alone: Claude also
  // writes a recap some minutes after asking one.
  return hook.kind !== 'permission' || (hook.transcriptMtimeMs ?? 0) < hook.timestampMs + 1000;
}

export function buildDesktopItems(
  live: LiveSession[], hooks: HookState[], records: DesktopRecord[], nowMs: number,
): DeckItem[] {
  // Matched by session, not process: the app gives a session a new process each time it restarts it
  const hookBySession = newestBy(hooks, h => h.sessionId, h => h.timestampMs);
  const recordById = new Map(records.map(r => [r.sessionId, r]));
  const liveDesktop = newestBy(
    live.filter(s => s.entrypoint === 'claude-desktop' && s.hostSessionId),
    s => s.hostSessionId!, s => s.startedAt);

  const items: DeckItem[] = [];
  for (const [id, session] of liveDesktop) {
    const record = recordById.get(id);
    if (!record?.isArchived) {
      items.push(toItem(id, record?.title || session.name || path.basename(session.cwd),
        resolveState(session.status, hookBySession.get(session.sessionId)), record?.projectFolder));
    }
  }

  const runningAnywhere = new Set(live.map(s => s.sessionId));
  for (const record of records) {
    const hook = record.cliSessionId ? hookBySession.get(record.cliSessionId) : undefined;
    if (hook && stoppedAsking(hook) && nowMs - hook.timestampMs < STOPPED_ASKING_MS
      && !record.isArchived && !liveDesktop.has(record.sessionId) && !runningAnywhere.has(hook.sessionId)) {
      items.push(toItem(record.sessionId, record.title || path.basename(record.cwd), 'asking', record.projectFolder));
    }
  }
  return numberFolderNames(items, recordById);
}

/** Tell apart sessions named after the same folder. The oldest keeps the plain name. */
function numberFolderNames(items: DeckItem[], recordById: Map<string, DesktopRecord>): DeckItem[] {
  const createdAt = (item: DeckItem) => recordById.get(item.id)?.createdAt ?? 0;
  const counts = new Map<string, number>();
  const names = new Map<string, string>();
  for (const { id, title } of items
    .filter(item => recordById.get(item.id)?.namedByFolder)
    .sort((a, b) => createdAt(a) - createdAt(b) || a.id.localeCompare(b.id))) {
    const count = (counts.get(title) ?? 0) + 1;
    counts.set(title, count);
    if (count > 1) names.set(id, `${title} ${count}`);
  }
  return items.map(item => {
    const name = names.get(item.id);
    return name ? { ...item, title: name, displayName: name } : item;
  });
}

function toItem(id: string, title: string, claudeState: ClaudeState, projectFolder?: string): DeckItem {
  return {
    id, source: 'desktop', title, displayName: title, claudeState, workstreamName: null,
    ...(projectFolder && { projectFolder }),
  };
}

function newestBy<T>(list: T[], key: (item: T) => string, time: (item: T) => number): Map<string, T> {
  const newest = new Map<string, T>();
  for (const item of list) {
    const current = newest.get(key(item));
    if (!current || time(item) > time(current)) {
      newest.set(key(item), item);
    }
  }
  return newest;
}
