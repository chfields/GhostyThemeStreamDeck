# Claude desktop sessions on the Stream Deck

Status: approved and built, 31 December 2026

## What and why

Claude Code sessions in the Claude desktop app should behave on the Stream Deck
the way Ghostty sessions do: a button each, showing the same states, and a press
opens the session. Today the plugin shows Ghostty windows only.

"Projects" was first read as the folders sessions work in. The user meant Claude
Projects (beta); see the project button below.

## Approaches

1. **In the plugin (picked).** The plugin reads Claude's local files itself.
   Smallest change, and works when GhosttyThemePicker is closed. Cost: state
   rules live in two places, and desktop sessions show only on the Stream Deck.
2. In GhosttyThemePicker. One set of state rules and a route to its sidebar, but
   a bigger change, and every button would depend on that app running.
3. A separate plugin. Dropped: buttons would have to be split between the two.

## Behaviour

- Existing "Ghostty Window" buttons show both kinds of session in one list. No
  buttons need to be added again.
- Same icons and order as now: asking, waiting, running, working, not running.
  Within a state, the most recently finished comes first.
- The label is the session's title from the desktop app, or its folder name if
  it has no title.
- A press opens that session in the Claude app. If it fails, the button shows
  the usual alert.
- Spare buttons keep the dice and workstream behaviour.
- If GhosttyThemePicker is closed, desktop sessions still show. If Claude's files
  are missing or unreadable, Ghostty windows still show.

### Which sessions appear

- Every desktop session whose process is running.
- A session whose process has stopped, if its last state was asking and that was
  less than 24 hours ago.
- Never an archived session.

### Working out the state

| Situation | State |
|---|---|
| Waiting (Claude Code's own status while a prompt is open) | asking |
| Busy | working |
| Idle, last reply ended with a question | asking |
| Idle otherwise | waiting |
| Running with an unknown status | running |

Hook states are matched by session id, newest first, not by process id: a desktop
session gets a new process each time the app restarts it.

## How it is built

- `DesktopSessionClient` (new) reads, and never writes:
  - `~/.claude/sessions/*.json`: running sessions and busy/idle. Only those with
    entrypoint `claude-desktop`, and only if the process is alive.
  - `~/.claude-states/*.json`: asking/waiting, from the existing hooks.
  - `~/Library/Application Support/Claude/claude-code-sessions/**/local_*.json`:
    title and archived flag.
- `WindowStateManager` merges both sources, then sorts. One source failing does
  not clear the other.
- A press on a desktop button opens
  `claude://code/continue?session=<local id>` with the macOS `open` command.
- State and filtering rules are plain functions, tested with sample files.

## Risks and first steps

- **The installed plugin does not appear to be running.** No process was found,
  its last log entry is from 12 October 2026, and its dependencies are missing.
  Get the current version running first, and bundle its dependencies into the
  build so this cannot recur.
- The link to open a session was found in the app's code, then tested with a
  running and a stopped session, and by pressing buttons on the deck.
- These files and the link are internal to Claude, so an update can change them.
  Unreadable data hides desktop buttons rather than breaking Ghostty ones.

## Added later: usage button

A second action, "Claude Usage", shows weekly plan usage for all models, its reset day, and a bar that
turns amber at 70% and red at 90%. It runs `claude -p /usage`, which uses no tokens, every 10 minutes and on
press. If a refresh fails, the last reading stays, marked as not updated. The button's `configDir` setting
picks the account folder.

## Added later: project button

A third action, "Claude Project", shows a folder coloured by the most urgent state among the sessions a
Claude Project started on this Mac, with how many there are. A press opens the session that is asking, or
else the project. The app marks these sessions with `remoteControlSpawn.projectThreadChild` and a folder, but
not which project, so they are matched by folder. Cloud threads are left out: there is no documented way for
a local program to read them.

## Not included

- Changes to GhosttyThemePicker, its sidebar or the hooks.
- Starting new desktop sessions from the deck.
- Cloud sessions, including a project's cloud threads.

## Done when

- Tests pass for the state rules, filtering and merging.
- On the real deck, a desktop session is seen working, waiting and asking, and a
  press opens the right session.
- Ghostty buttons still behave as before.
