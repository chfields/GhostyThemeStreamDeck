# Session Access

A Stream Deck plugin for Mac that shows what your Claude, ChatGPT and Codex sessions and projects are doing, and how much of your plan you've used.

- **Sessions:** each one gets a button. The color tells you whether it needs you, has finished or is still working, and pressing it takes you there. Press an empty one to start a new session.
- **Projects:** a Claude or ChatGPT project gets one button for all its sessions, showing the most urgent state and how many there are.
- **Usage:** see your Claude and Codex limits, and when they reset.
- **Skydive:** open OpenAI's Skydive, and turn its microphone on and off.

<img src="docs/images/deck.png" width="620" alt="A Stream Deck with ten session buttons colored by state: two red ones asking, three amber ones finished, four blue ones working and a gray terminal window. Below them are Claude and OpenAI usage, and two project folders.">

*Example names and numbers, drawn by the plugin's own button code.*

It works with:

- Claude Code sessions in the Claude desktop app
- ChatGPT chats and Codex threads in the ChatGPT desktop app
- Claude Code in [Ghostty](https://ghostty.org/) terminal windows, with [GhosttyThemePicker](https://github.com/chfields/GhosttyThemePicker)

Use any of them on its own or all together. Session information is read from files on this Mac. The plugin never writes to the apps' files or handles your sign-ins.

## Requirements

- A Mac with macOS 11.0 or later. Windows isn't supported: the plugin relies on where the apps keep their files on a Mac, and on commands built into macOS.
- [Elgato Stream Deck](https://www.elgato.com/stream-deck) with Stream Deck software v6.4+
- At least one of the apps above

## Installation

1. Download `com.chfields.ghostty-claude.streamDeckPlugin` from the [latest release](https://github.com/chfields/streamdeck-session-access/releases/latest)
2. Double-click it, and confirm in Stream Deck
3. Drag the buttons you want from **Session Access** in the action list onto your keys

To update, install the newer version the same way. Your buttons stay where they are.

### From source

```bash
git clone https://github.com/chfields/streamdeck-session-access.git
cd streamdeck-session-access
npm install
npm run build
make install
```

Then restart Stream Deck.

### Optional: GhosttyThemePicker

It adds two things:

- **Ghostty windows.** Keep it running, with Screen Recording and Accessibility permission (System Settings > Privacy & Security).
- **Questions in Claude's replies.** Install the hooks from its Hooks settings, and a Claude session also shows as asking when a reply ends with a question. This works even while GhosttyThemePicker is closed.

## Buttons

### Session

Add as many as you like; 5 to 10 is typical. The plugin decides which session goes on which button, most urgent first:

| State | Color | Meaning |
|---|---|---|
| Asking | Red | It asked a question or needs permission |
| Waiting | Amber | It has finished |
| Running | Green | Claude is running, but its state isn't known |
| Working | Blue | It is working |
| Not running | Gray | A Ghostty window without Claude |

A small mark shows whose session it is: the Claude Code mascot, the OpenAI logo for ChatGPT, or the Codex flower. Within a state, the most recently finished comes first. Sessions fill your session buttons from the top left, skipping keys used for anything else. Press a button to focus the Ghostty window, or open the session in the Claude or ChatGPT app.

**Start a new session** by pressing an empty button, marked with a plus sign. The buttons then show what you can start with the apps on this Mac, covering your last sessions if there isn't room. Press the X, or wait 10 seconds, to go back:

<img src="docs/images/start.png" width="600" alt="Six buttons: Claude Code, Claude Chat, ChatGPT, Codex, Ghostty and an X to cancel.">

A Claude chat opens in the app, but doesn't get a button of its own.

Ghostty is offered while GhosttyThemePicker is running, and opens a window with a random theme. Hold an empty button instead to choose one of its workstreams.

How long a session keeps its button:

- **Claude desktop sessions:** while running. One that stops while asking you something stays for up to 24 hours. Archived sessions are never shown.
- **ChatGPT chats and Codex threads:** while working or asking, and for an hour after finishing.

### Project

Shows a Claude Project (beta) or a ChatGPT project as a folder, with the most urgent state among its sessions and how many there are. Press it to open the session that is asking you something. If none is, it opens the Claude Project, or the ChatGPT project's latest chat.

**Hold it to start a new session in the project:** in the folder of a Claude Project, or as a chat in a ChatGPT project. A ChatGPT project that isn't set up on this Mac opens in the browser instead.

A new button picks a project that isn't on another button on the page. Select the key to change the project or its name. For one that isn't listed, choose "Another project…" and paste its claude.ai or chatgpt.com address.

- **Claude Projects** are listed once you have approved a folder for them on this Mac, under the folder's name. Sessions are matched by folder, so two projects using the same folder are counted together.
- **A Claude Project's cloud threads** count as working when they run commands on this Mac, until 10 minutes after the last one. They are matched by the folder's name alone, so projects whose folders share a name both count them. A thread and the session it opens here count as one.
- **Sessions a Claude Project opens without a title** are named after the folder they work in, and numbered when several share it. Rename one in the Claude app to use your own name.
- **ChatGPT projects** include the Codex threads of a project on this Mac that is linked to them.

### Claude Usage

Shows weekly plan usage for all models and the day it resets. It refreshes every 10 minutes, or when pressed, by running `claude -p /usage`, which uses no tokens. Pressing it also opens the usage page in the Claude app. It needs [Claude Code](https://code.claude.com/docs) installed.

It reads the account in `~/.claude`. Select the key to choose another account, if you keep one in a `~/.claude-…` folder with `CLAUDE_CONFIG_DIR`.

### Skydive

Controls [Skydive](https://openai.com/index/meet-skydive/), the ChatGPT app's mode for working on your Mac by voice, if you have it. Press to open it, then to turn its microphone on and off. Hold to stop it. The key is red while Skydive is listening, and can be a few seconds behind. Listening counts toward your ChatGPT limits, even when nobody is speaking.

It works by reading and pressing Skydive's own buttons, so allow **Stream Deck** in System Settings > Privacy & Security > Accessibility, and let it control System Events when asked. Until then it only opens Skydive. A Skydive update, or Skydive in a language other than English, could stop it working.

### OpenAI Usage

Shows the weekly Codex limit of your ChatGPT plan and the day it resets. It refreshes the same way, by asking the Codex program inside the ChatGPT app. Pressing it also opens your Codex usage page in the browser, because the ChatGPT app has no link to its own. It doesn't cover message limits for ordinary ChatGPT chats.

On plans that also have a 5-hour limit, both usage buttons show it above the weekly one, with the reset time of whichever is fuller:

<img src="docs/images/usage.png" width="400" alt="Three usage buttons. The first shows a weekly limit at 41%. The others show a 5-hour limit above a weekly one.">

## Not covered

- **Sessions that run in the cloud.** Claude has no documented way for a local program to read them. The exception is a Claude Project's cloud thread that runs commands on this Mac: its project button shows it as working, but can't tell when it is asking something or has finished.
- **ChatGPT chats on another device** may not show until they finish.
- **A new ChatGPT chat** shows as "New chat", and isn't counted in its project, until its first answer finishes. The app doesn't record its title or project before then. If that takes more than 10 minutes, the chat leaves the deck until it finishes, because one archived early looks the same.
- **Some Codex approval prompts.** A thread shows as asking when it uses its permission or question tool. Other prompts may show as working.

## Where the information comes from

These files are internal to the apps, so an update could change them. If that happens, the buttons that depend on them stop updating or disappear, and the others keep working.

| File | Used for |
|---|---|
| `~/.claude/sessions` | Running Claude sessions, and whether each is busy, idle or waiting on a prompt |
| `~/.claude-states` | Whether Claude's last reply asked a question, written by GhosttyThemePicker's hooks |
| `~/Library/Application Support/Claude/claude-code-sessions` | Session titles, and which are archived |
| `~/Library/Application Support/Claude/remote-control-state.json` | The list of Claude Projects |
| `~/Library/Logs/Claude/main.log` | When a Claude Project's cloud threads run commands on this Mac |
| The start of a session's transcript in `~/.claude/projects` | Which cloud thread opened the session |
| `~/.codex/sqlite/codex.db` | ChatGPT and Codex titles, update times, projects, and threads in progress |
| `~/.codex/.codex-global-state.sqlite` | When each ChatGPT chat started its latest answer, and the list of projects |
| `~/.codex/state_5.sqlite` and the logs it points to | Whether a busy Codex thread has an open request |

The Claude, OpenAI and Codex logos are read from the installed apps, not included in this plugin.

Ghostty windows come from GhosttyThemePicker's local API on port 49876: `GET /api/windows` lists them, and `POST /api/windows/:id/focus` focuses one.

## Troubleshooting

**Buttons are blank or never change.** Stream Deck disables a plugin that keeps crashing. Run `npm run build`, then quit and reopen Stream Deck.

**A usage button says "not updated" or "no reading".** For Claude, run `claude`, then `/login`. For OpenAI, check that you are signed in to the ChatGPT app. Then press the button.

**Ghostty windows are missing or all show "Not Running".** Check that GhosttyThemePicker is running and has Screen Recording permission, which it needs to read window titles. To test it, run `curl http://localhost:49876/api/windows`.

**Pressing a Ghostty button does nothing.** Give GhosttyThemePicker Accessibility permission.

## Development

```bash
make dev        # link the plugin into Stream Deck
npm run watch   # rebuild on changes
npm test        # run the tests
```

`npm run build` bundles everything into `bin/plugin.js`, so the plugin folder needs no `node_modules`.

The plugin's ID is still `com.chfields.ghostty-claude`, from its first name. Changing it would disconnect everyone's existing buttons.

## License

[MIT](LICENSE)

This is an independent project. It isn't made, endorsed or supported by Anthropic, OpenAI or Elgato. Claude, ChatGPT, Codex and Stream Deck, and their logos, belong to their owners.
