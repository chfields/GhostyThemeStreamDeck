# Desktop Sessions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show Claude desktop app sessions on the existing Stream Deck buttons, with the same states, order and press-to-open as Ghostty windows.

**Architecture:** A new client reads Claude's local files; pure functions turn them into deck items. `WindowStateManager` merges those with GhosttyThemePicker's windows and sorts them together. esbuild bundles the plugin into one file so it needs no `node_modules`.

**Tech Stack:** TypeScript, `@elgato/streamdeck` 0.3.0, esbuild, `node:test`, Stream Deck's Node 20.

**Spec:** `docs/superpowers/specs/2026-12-31-desktop-sessions-design.md`

## Global Constraints

- Work on branch `desktop-sessions`; commit per task; do not push.
- Keep action UUID `com.chfields.ghostty-claude.window`, so placed buttons keep working.
- Stay on `@elgato/streamdeck` 0.3.0; no new runtime dependencies.
- Claude's files are read, never written. No changes to GhosttyThemePicker or the hooks.
- Order: asking, waiting, running, working, notRunning; then most recently finished; then id.
- Stopped sessions stay only if last asking, under 24 hours ago, and not archived.

## Review Focus

1. A file is half-written or invalid JSON: skip that file, keep the rest (Task 3).
2. A desktop session is resumed in a terminal: no second, stale desktop button (Task 3).
3. A session restarts under a new process: it keeps its last asking/waiting state (Task 3).
4. GhosttyThemePicker is closed or fails: desktop buttons stay, and the reverse (Task 4).
5. A session id is malformed: it is never passed to `open` (Task 4).

---

### Task 1: Get the current plugin running, bundled

Known cause: Stream Deck's log shows the plugin exiting with code 1 repeatedly, then "Plugin is unstable an was disabled". `@elgato/streamdeck` is not installed beside it. Confirm that before changing anything.

**Files:**
- Modify: `package.json`, `tsconfig.json` (`noEmit: true`), `.gitignore` (add `.test-build/`)
- Replace: `com.chfields.ghostty-claude.sdPlugin/bin/` with a single `plugin.js`
- Delete: the `package.json` and `package-lock.json` inside the `.sdPlugin` folder

**Interfaces:**
- Produces: `npm run build` (type-check, then bundle), `npm test`, `npm run watch`

- [ ] **Step 1:** Create the branch. Run `node com.chfields.ghostty-claude.sdPlugin/bin/plugin.js`. Expected: `Cannot find module '@elgato/streamdeck'`. If the error differs, stop and diagnose.
- [ ] **Step 2:** `npm install`, then `npm install -D esbuild`. Set the scripts:

```json
"build": "tsc && esbuild src/plugin.ts --bundle --platform=node --target=node20 --format=cjs --outfile=com.chfields.ghostty-claude.sdPlugin/bin/plugin.js",
"test": "esbuild test/*.test.ts --bundle --platform=node --target=node20 --outdir=.test-build && node --test \".test-build/*.test.js\"",
"watch": "npm run build -- --watch"
```

- [ ] **Step 3:** Remove the old `bin` contents and run `npm run build`. Run the bundle again. Expected: no missing-module error; it fails only because Stream Deck's launch arguments are absent.
- [ ] **Step 4:** Run `streamdeck restart com.chfields.ghostty-claude`. If Stream Deck keeps it disabled, ask the user before restarting the Stream Deck app. Expected: `pgrep -fl ghostty-claude` still shows the same process after 60 seconds.
- [ ] **Step 5:** Commit: `fix: bundle dependencies so the plugin starts`

### Task 2: Prove the open-session link

**Files:** none

- [ ] **Step 1:** Tell the user the Claude app is about to switch sessions. Pick a session other than this one from `~/.claude/sessions` and run `open "claude://code/continue?session=<hostSessionId>"`. Expected: the Claude app comes forward showing that session.
- [ ] **Step 2:** Repeat for a session whose process has stopped.
- [ ] **Step 3:** If either fails or asks for confirmation, stop and agree a fallback with the user. Record the working URL form in the spec.

### Task 3: Read desktop sessions and work out their state

**Files:**
- Create: `src/services/desktopSessions.ts` (pure rules), `src/services/DesktopSessionClient.ts` (file reading)
- Test: `test/desktopSessions.test.ts`, `test/DesktopSessionClient.test.ts`

**Interfaces:**
- Produces, in `desktopSessions.ts`:

```ts
export type ClaudeState = 'asking' | 'waiting' | 'working' | 'running' | 'notRunning';
export interface DeckItem {
  id: string; source: 'ghostty' | 'desktop'; title: string;
  displayName: string; claudeState: ClaudeState; workstreamName: string | null;
}
export interface LiveSession {
  pid: number; sessionId: string; hostSessionId?: string; entrypoint: string;
  cwd: string; name?: string; status?: string; startedAt: number;
}
export interface HookState {
  state: string; sessionId: string; timestampMs: number; transcriptMtimeMs?: number;
}
export interface DesktopRecord {
  sessionId: string; cliSessionId?: string; title?: string; cwd: string; isArchived: boolean;
}
export function resolveState(status: string | undefined, hook?: HookState): ClaudeState;
export function buildDesktopItems(live: LiveSession[], hooks: HookState[],
  records: DesktopRecord[], nowMs: number): DeckItem[];
```

- Produces, in `DesktopSessionClient.ts`: `new DesktopSessionClient(homeDir = os.homedir(), isAlive = pidIsAlive)` and `getSessions(nowMs = Date.now()): Promise<DeckItem[]>`

`DeckItem.id` is the desktop id (`local_…`). `LiveSession.hostSessionId` matches `DesktopRecord.sessionId`; `HookState.sessionId` matches `cliSessionId` and `LiveSession.sessionId`.

- [ ] **Step 1:** Write failing tests for `resolveState`. Hook timestamps are whole seconds, so a transcript write counts as "since" only from the next second.

| Test | status | hook | expected |
|---|---|---|---|
| busy, no hook | `busy` | none | `working` |
| busy, permission prompt open | `busy` | asking at 10000, transcript 10900 | `asking` |
| busy, permission answered | `busy` | asking at 10000, transcript 11000 | `working` |
| idle after a question | `idle` | asking at 10000, transcript 15000 | `asking` |
| idle after finishing | `idle` | waiting | `waiting` |
| idle, no hook | `idle` | none | `waiting` |
| status not recognised | `other` or missing | none | `running` |

- [ ] **Step 2:** Write failing tests for `buildDesktopItems`:
  - a live `claude-desktop` session appears; a live `cli` one does not
  - the title comes from the record, then `name`, then the last folder of `cwd`
  - an archived session is absent, even when live
  - stopped and asking 23h59m ago is present; exactly 24h ago is absent; stopped and waiting is absent
  - the newest hook state for a session wins, whichever process wrote it
  - a stopped desktop session that is live as `cli` is absent
  - two live entries for one desktop id give one item, from the latest `startedAt`
- [ ] **Step 3:** Run `npm test`. Expected: FAIL, functions not defined. Implement `src/services/desktopSessions.ts` until it passes.
- [ ] **Step 4:** Write failing client tests against a temporary home folder: valid files give the expected item; a truncated JSON file in each folder is skipped and the others still load; missing folders give `[]`; a dead process is ignored; an edited title shows on the next read.
- [ ] **Step 5:** Implement the client with the three paths in the spec. Cache parsed desktop records by path and modified time, since there are over 100 and polling is every second. `pidIsAlive` uses `process.kill(pid, 0)` and treats `EPERM` as alive.
- [ ] **Step 6:** Run `npm test`. Expected: PASS. Commit: `feat: read Claude desktop sessions`

### Task 4: Merge both kinds and open on press

**Files:**
- Create: `src/services/openDesktopSession.ts`
- Modify: `src/services/WindowStateManager.ts`, `src/services/ThemePickerClient.ts`, `src/actions/GhosttyWindowAction.ts`
- Test: `test/WindowStateManager.test.ts`, `test/openDesktopSession.test.ts`

**Interfaces:**
- Consumes: `DeckItem`, `ClaudeState`, `DesktopSessionClient.getSessions()`
- Produces: `openDesktopSession(id: string, run = execFile-based runner): Promise<void>`; `new WindowStateManager(ghostty?, desktop?, openDesktop?)`, with the real ones as defaults; public `poll(): Promise<void>`; `getWindows(): DeckItem[]`

`ThemePickerClient.getWindows()` adds `source: 'ghostty'` to each window. The action class swaps `GhosttyWindow` for `DeckItem`; its display and dice logic stay the same.

- [ ] **Step 1:** Write failing tests:
  - mixed sources sort asking, waiting, running, working, notRunning
  - a desktop session that goes from working to waiting sorts above one already waiting
  - Ghostty rejecting leaves desktop items, and desktop rejecting leaves Ghostty items
  - both failing clears the list and notifies listeners once
  - an unchanged second poll does not notify
  - a second `poll()` during a slow one does not start another read
  - `focusWindow` calls the opener for a desktop id and the API for a Ghostty id
  - `openDesktopSession` runs `open` with the URL proven in Task 2, rejects any id not matching `/^local_[0-9a-f-]{36}$/` without running anything, and rejects when `open` fails
- [ ] **Step 2:** Run `npm test`. Expected: FAIL. Implement: `poll()` uses `Promise.allSettled` over both sources and an in-flight guard.
- [ ] **Step 3:** Run `npm test && npm run build`. Expected: PASS. Commit: `feat: show desktop sessions beside Ghostty windows`

### Task 5: Check on the real deck and document

**Files:**
- Modify: `README.md`, `com.chfields.ghostty-claude.sdPlugin/manifest.json` (version `1.2.0`, description and tooltip mention desktop sessions), `package.json` (version `1.2.0`)

- [ ] **Step 1:** Build and restart the plugin. Compare `DesktopSessionClient` output with the sessions open in the Claude app.
- [ ] **Step 2:** With the user watching the deck, confirm one desktop session shows working, asking (a question and a permission prompt) and waiting, and that a press opens the right session.
- [ ] **Step 3:** With GhosttyThemePicker open, confirm Ghostty buttons show, focus and launch as before. Close it and confirm desktop buttons stay.
- [ ] **Step 4:** Update the README: desktop support, the files it reads, that the hooks installed by GhosttyThemePicker supply asking/waiting, and the new build. Run `npm test && npm run build`. Commit: `docs: describe desktop session support`
