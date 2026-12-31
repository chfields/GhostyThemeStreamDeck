import * as path from 'node:path';

export type ClaudeState = 'asking' | 'waiting' | 'working' | 'running' | 'notRunning';

/** One session or window, as shown on a button */
export interface DeckItem {
  id: string;
  source: 'ghostty' | 'desktop';
  title: string;
  displayName: string;
  claudeState: ClaudeState;
  workstreamName: string | null;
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
  transcriptMtimeMs?: number;
}

/** The desktop app's own record of a session */
export interface DesktopRecord {
  sessionId: string;
  cliSessionId?: string;
  title?: string;
  cwd: string;
  isArchived: boolean;
}

/** How long a session that stopped on a question stays on the deck */
const STOPPED_ASKING_MS = 24 * 60 * 60 * 1000;

export function resolveState(status: string | undefined, hook?: HookState): ClaudeState {
  const asking = hook?.state === 'asking';
  if (status === 'idle') {
    return asking ? 'asking' : 'waiting';
  }
  if (status === 'busy') {
    return asking && !wroteSince(hook) ? 'asking' : 'working';
  }
  return 'running';
}

/**
 * Whether the transcript has moved on since the hook fired, meaning the question was answered.
 * Hook timestamps are whole seconds, so only a write from the next second on counts.
 */
function wroteSince(hook: HookState): boolean {
  return (hook.transcriptMtimeMs ?? 0) >= hook.timestampMs + 1000;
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
        resolveState(session.status, hookBySession.get(session.sessionId))));
    }
  }

  const runningAnywhere = new Set(live.map(s => s.sessionId));
  for (const record of records) {
    const hook = record.cliSessionId ? hookBySession.get(record.cliSessionId) : undefined;
    if (hook?.state === 'asking' && nowMs - hook.timestampMs < STOPPED_ASKING_MS
      && !record.isArchived && !liveDesktop.has(record.sessionId) && !runningAnywhere.has(hook.sessionId)) {
      items.push(toItem(record.sessionId, record.title || path.basename(record.cwd), 'asking'));
    }
  }
  return items;
}

function toItem(id: string, title: string, claudeState: ClaudeState): DeckItem {
  return { id, source: 'desktop', title, displayName: title, claudeState, workstreamName: null };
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
