import { ClaudeState, DeckItem, OpenAiKind } from './desktopSessions';

/** What the ChatGPT app keeps on this Mac about its chats and Codex threads */
export interface OpenAiData {
  records: OpenAiRecord[];
  /** Codex threads with a turn in progress */
  activeThreads: { id: string; sinceMs: number }[];
  /** ChatGPT chats that have started an answer. The entry stays after the answer finishes. */
  startedChats: { id: string; expiresMs: number }[];
}

export interface OpenAiRecord {
  id: string;
  title: string;
  kind: OpenAiKind;
  /** For a ChatGPT chat, this moves on when an answer finishes */
  updatedMs: number;
}

const HOUR = 60 * 60 * 1000;
/** How long a finished chat stays on the deck, and the longest an answer is believed to take */
const RECENT_MS = HOUR;
/**
 * The longest a chat the app hasn't listed yet is believed to be on its first answer. One that is
 * archived before then is never listed, and nothing on this Mac says so.
 */
const UNLISTED_MS = 10 * 60 * 1000;
/** The app's entry for a started answer expires this long after the start, which gives the start time */
const ENTRY_LIFE_MS = 4 * HOUR;
/** Guards against an entry left behind by a crash */
const LONGEST_TURN_MS = 24 * HOUR;

/** @param appRunning whether the ChatGPT app is open; nothing can be working without it */
export function buildOpenAiItems(
  { records, activeThreads, startedChats }: OpenAiData, asking: Set<string>, appRunning: boolean, nowMs: number,
): DeckItem[] {
  const recordById = new Map(records.map(record => [record.id, record]));
  const items = new Map<string, DeckItem>();
  const add = (id: string, kind: OpenAiKind, claudeState: ClaudeState) => {
    const title = recordById.get(id)?.title || (kind === 'chatgpt' ? 'New chat' : 'New thread');
    items.set(id, { id, source: 'openai', openai: kind, title, displayName: title, claudeState, workstreamName: null });
  };

  for (const record of records) {
    if (nowMs - record.updatedMs < RECENT_MS) add(record.id, record.kind, 'waiting');
  }
  if (appRunning) {
    for (const { id, expiresMs } of startedChats) {
      const startedMs = expiresMs - ENTRY_LIFE_MS;
      const record = recordById.get(id);
      const finished = (record?.updatedMs ?? 0) >= startedMs;
      const longestMs = record ? RECENT_MS : UNLISTED_MS;
      // A start in the future means the app changed how long entries last, so it can't be trusted
      if (!finished && nowMs - startedMs < longestMs && startedMs < nowMs + 60_000) add(id, 'chatgpt', 'working');
    }
    for (const { id, sinceMs } of activeThreads) {
      if (nowMs - sinceMs < LONGEST_TURN_MS) add(id, 'codex', asking.has(id) ? 'asking' : 'working');
    }
  }
  return [...items.values()];
}

const PERMISSION = /\btools\.\w*request_permissions\s*\(/;
const QUESTION = /\btools\.\w*request_user_input\s*\(/;

/**
 * Whether the end of a Codex thread's log shows a request the user hasn't answered.
 * A request is logged as a tool call, and its output only once it is answered.
 */
export function isAskingUser(log: string): boolean {
  const open = new Map<unknown, 'permission' | 'question'>();
  let autoReview = false;
  for (const line of log.split('\n')) {
    let entry: { type?: unknown; payload?: Record<string, unknown> | null };
    try {
      entry = JSON.parse(line);
    } catch {
      continue; // cut off at the start of what was read, or still being written
    }
    const payload = entry?.payload;
    if (!payload) continue;
    if (entry.type === 'turn_context') {
      autoReview = payload.approvals_reviewer === 'auto_review';
    } else if (entry.type === 'event_msg' && payload.type === 'task_started') {
      open.clear(); // an interrupted turn can leave a request without an output
    } else if (entry.type === 'response_item' && /_call$/.test(String(payload.type))) {
      const name = String(payload.name);
      const input = String(payload.input ?? '');
      if (name.endsWith('request_user_input') || QUESTION.test(input)) open.set(payload.call_id, 'question');
      else if (name.endsWith('request_permissions') || PERMISSION.test(input)) open.set(payload.call_id, 'permission');
    } else if (entry.type === 'response_item' && /_call_output$/.test(String(payload.type))) {
      open.delete(payload.call_id);
    }
  }
  return [...open.values()].some(kind => kind === 'question' || !autoReview);
}
