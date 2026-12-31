# Start a session from an empty button

**Why:** empty session buttons only launch a random Ghostty window, which is no use without GhosttyThemePicker. They should start a session in any of the supported apps.

**Behavior**

- Empty buttons show a plus sign. Pressing one shows a choice for each app available on this Mac: Claude Code, Claude Chat, ChatGPT, Codex, and Ghostty when GhosttyThemePicker is running.
- Choices go on the empty buttons first, then cover the last sessions if there aren't enough. The pressed button becomes the cancel button, so pressing it twice changes nothing.
- A choice opens a new session in that app. Cancel, any other session button, or 10 seconds brings the sessions back.
- With only one app available, it starts straight away.
- Holding an empty button still shows Ghostty workstreams.
- Holding a project button starts a session in that project: in a Claude Project's folder, or as a chat in a ChatGPT project.

**Approaches:** choices on empty buttons (picked); a separate "New" button set to one app, which is always one press but uses a key per app; a fixed app per empty button, which doesn't work because empty buttons move as sessions come and go.

**Links:** `claude://code/new?folder=`, `claude://claude.ai/new?surface=chat`, and `codex://threads/new?mode=chat|codex&projectId=`. The `mode` and `projectId` options aren't documented. The project id must be the app's own, from `local-projects`, not the ChatGPT one.

**Not included:** choosing a folder from an empty button.
