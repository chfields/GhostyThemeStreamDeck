# Session Access

Stream Deck plugin that shows what each Claude Code session is doing, in Ghostty windows and in the Claude desktop app, and switches to it when you press its button. ChatGPT chats and Codex threads from the ChatGPT desktop app are shown too.

## Requirements

- macOS 11.0 or later
- [GhosttyThemePicker](https://github.com/chfields/GhosttyThemePicker), running for Ghostty windows. Its hooks also spot questions in desktop sessions' replies, even while the app is closed.
- The Claude desktop app, for desktop sessions
- The ChatGPT desktop app, for ChatGPT chats and Codex threads
- [Elgato Stream Deck](https://www.elgato.com/stream-deck) with Stream Deck software v6.0+
- [Ghostty](https://ghostty.org/) terminal

## How It Works

Buttons show Ghostty windows, Claude desktop sessions, ChatGPT chats and Codex threads in one list. Each source works without the others.

- **Ghostty windows** come from the GhosttyThemePicker app over a local HTTP API (port 49876).
- **Desktop sessions** are read from files Claude keeps on this Mac. The plugin never writes to them:
  - `~/.claude/sessions`: running sessions, and whether each is busy, idle or waiting on a prompt
  - `~/.claude-states`: whether Claude's last reply asked a question, written by GhosttyThemePicker's hooks
  - `~/Library/Application Support/Claude/claude-code-sessions`: titles and archived sessions

The files in the first and last folders are internal to Claude, so a Claude update could change them. If that happens, desktop buttons disappear and Ghostty buttons keep working.

A desktop session has a button while it is running. If it stops while asking you something, it stays for up to 24 hours. Archived sessions are never shown.

- **ChatGPT chats and Codex threads** are read from files the ChatGPT app keeps in `~/.codex`. The plugin never writes to them:
  - `sqlite/codex.db`: titles, when each was last updated, and Codex threads with a turn in progress
  - `.codex-global-state.sqlite`: when each ChatGPT chat started its latest answer
  - `state_5.sqlite` and the thread logs it points to: whether a busy Codex thread has an open request

These files are internal to the ChatGPT app, so an update could change them. If that happens, those buttons disappear and the others keep working.

A chat or thread has a button while it is working or needs you, and for an hour after it finishes.

- A new ChatGPT chat shows as "New chat" until its first answer finishes, because the app has no title for it before then.
- A Codex thread shows as asking when it uses its permission or question tool. Other kinds of approval prompt may show as working.
- Chats running on another device may not show until they finish.

### Button Display

Sessions are assigned to buttons in this order:

1. **Asking** - It asked a question or needs permission
2. **Waiting** - It has finished and is ready for input
3. **Running** - Claude detected but state unknown
4. **Working** - It is processing
5. **Not running** - Ghostty window with no Claude process

Within a state, the most recently finished comes first.

Each button shows:
- A colored state indicator icon
- The project/workstream name, or the session's title
- The OpenAI logo on ChatGPT chats and Codex threads, with a "Codex" label on threads. Without the ChatGPT app there is a text label.

Usage and project buttons show the logo of the service they are about. Logos are read from the installed Claude and ChatGPT apps, not included in this plugin.

### Button Actions

- **Press** - Focus the Ghostty window, or open the session in the Claude or ChatGPT app

### Usage button

Add a "Claude Usage" button to see weekly plan usage for all models and the day it resets. It refreshes every 10 minutes, or when pressed, by running `claude -p /usage`, which uses no tokens. If it says "not updated" or "no reading", check that Claude Code is signed in: run `claude`, then `/login`.

It reads the account in `~/.claude`. Select the key to choose another account, if you keep one in a `~/.claude-…` folder with `CLAUDE_CONFIG_DIR`.

If the plan also has a 5-hour limit, both usage buttons show it above the weekly one, with the reset time of whichever is fuller.

### OpenAI usage button

Add an "OpenAI Usage" button to see the weekly Codex limit of your ChatGPT plan and the day it resets. It refreshes every 10 minutes, or when pressed, by asking the Codex program inside the ChatGPT app, which signs in by itself. It doesn't cover message limits for ordinary ChatGPT chats.

### Project button

A "Claude Project" button shows a Claude Project (beta) by the sessions it has started on this Mac: the most urgent state, and how many there are. Press it to open the session that is asking you something, or the project if none is.

- Threads that run only in the cloud are not counted. Claude has no documented way for a local program to read them.
- Sessions are matched by folder, so two projects using the same folder are counted together.

To add one, drag "Claude Project" onto a key. It picks a project that isn't on another button on the current page. Select the key to change the project or its name.

A project is listed once you have approved a folder for it on this Mac, under the folder's name. For any other project, choose "Another project…" and paste its claude.ai address. The list comes from `~/Library/Application Support/Claude/remote-control-state.json`, which is internal to Claude, so an update could change it. Buttons already set up keep working.

## Installation

### Prerequisites

1. Install and run GhosttyThemePicker app
2. Ensure it has Screen Recording permission (System Settings > Privacy & Security > Screen Recording)

### Install the Plugin

```bash
# Clone the repository
git clone https://github.com/chfields/GhostyThemeStreamDeck.git
cd GhostyThemeStreamDeck

# Install dependencies and build
npm install
npm run build

# Install to Stream Deck
make install
```

Then restart the Stream Deck application.

### Development

```bash
# Link plugin for development (auto-reload)
make dev

# Watch for changes
npm run watch

# Run the tests
npm test
```

## Configuration

Add "Session" buttons, under Session Access in the action list, to your Stream Deck profile. The plugin assigns sessions to them by how urgently each needs you.

Typical setup: Add 4-8 buttons in a row to see all your Claude windows at a glance.

## Troubleshooting

### Buttons are blank or never change

- Stream Deck disables a plugin that keeps crashing. Run `npm run build`, then quit and reopen Stream Deck.
- `npm run build` bundles everything into `bin/plugin.js`, so the plugin folder needs no `node_modules`.

### Desktop sessions don't show as asking after Claude's reply ends with a question

- Install the hooks from GhosttyThemePicker's Hooks settings.

### Buttons show "Not Running" for all windows

- Ensure GhosttyThemePicker app is running
- Check that the port file exists: `cat ~/.ghostty-api-port`
- Test the API: `curl http://localhost:49876/api/windows`

### Window focus doesn't work

- Grant Accessibility permission to GhosttyThemePicker (System Settings > Privacy & Security > Accessibility)

### States not updating

- Grant Screen Recording permission to GhosttyThemePicker
- Window titles are needed to detect Claude's waiting/working states

## Not covered

Cloud sessions, including a project's cloud threads. They run on claude.ai, and the plugin only reads sessions on this Mac.

## API Reference

The plugin communicates with GhosttyThemePicker's API:

- `GET /api/health` - Check if app is running
- `GET /api/windows` - List all Ghostty windows with Claude state
- `POST /api/windows/:id/focus` - Focus a specific window

## License

MIT
