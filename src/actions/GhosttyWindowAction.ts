import * as fs from 'node:fs';
import * as path from 'node:path';
import streamDeck, {
  action,
  KeyDownEvent,
  KeyUpEvent,
  SingletonAction,
  WillAppearEvent,
  WillDisappearEvent,
  Action,
} from '@elgato/streamdeck';
import { WindowStateManager } from '../services/WindowStateManager';
import { WorkstreamInfo } from '../services/ThemePickerClient';
import { DeckItem } from '../services/desktopSessions';
import { labelImage } from '../services/buttonLabel';
import { claudeCodeBadge, claudeLogo, codexLogo, openAiBadge, openAiLogo, startBadge } from '../services/appLogos';
import { availableApps, openNewSession, placeChoices, StartApp, StartChoice } from '../services/startSession';

// Map of action ID to assigned window index
const buttonAssignments = new Map<string, number>();

// Track all active actions
const activeActions = new Map<string, Action>();

// Track used indices to find lowest available
const usedIndices = new Set<number>();

// Shared state manager instance
let stateManager: WindowStateManager | null = null;

// Track last rendered state per button to skip no-op updates
const lastRenderedState = new Map<string, string>();

// Images for each state
const STATE_IMAGES: Record<string, string> = {
  asking: 'images/asking',
  waiting: 'images/waiting',
  working: 'images/working',
  running: 'images/running',
  notRunning: 'images/not-running',
  new: 'images/new',
  start: 'images/start',
  startGhostty: 'images/start-ghostty',
  cancel: 'images/cancel',
  workstream: 'images/workstream',
  search: 'images/search',
};

// --- Menu state: buttons temporarily showing workstreams, or apps to start a session in ---
let menuActive = false;
let cachedWorkstreams: WorkstreamInfo[] = [];
let menuTimeout: ReturnType<typeof setTimeout> | null = null;
// Maps action ID -> what the button does while the menu is showing
type MenuItem = { workstream: WorkstreamInfo } | { start: StartChoice } | 'search';
const menuItems = new Map<string, MenuItem>();
// Maps action ID -> keyDown timestamp for long-press detection
const keyDownTimestamps = new Map<string, number>();

const START_NAMES: Record<StartApp, string> = { claude: 'Claude Code', claudeChat: 'Claude Chat', chatgpt: 'ChatGPT', codex: 'Codex', ghostty: 'Ghostty' };
const LONG_PRESS_MS = 500;
const MENU_TIMEOUT_MS = 10000;

@action({ UUID: 'com.chfields.ghostty-claude.window' })
export class GhosttyWindowAction extends SingletonAction {
  /**
   * Called when a button appears on the Stream Deck
   */
  override async onWillAppear(ev: WillAppearEvent<object>): Promise<void> {
    const actionInstance = ev.action;
    const actionId = actionInstance.id;

    // Track this action
    activeActions.set(actionId, actionInstance);

    // Initialize state manager on first button
    if (!stateManager) {
      stateManager = new WindowStateManager();

      // Listen for state changes
      stateManager.addListener((change) => {
        this.updateAllButtons(change.windows);
      });

      // Start polling
      stateManager.start(1000);
    }

    // Use physical position for consistent ordering across restarts
    let buttonIndex: number;
    const payload = ev.payload as { coordinates?: { row: number; column: number } };
    const coords = payload.coordinates;
    if (coords) {
      // Calculate index from position: row * columns + column
      // Standard Stream Deck has 5 columns, XL has 8, Mini has 3
      const columns = 5;
      buttonIndex = coords.row * columns + coords.column;
    } else {
      // Fallback: find lowest available index
      buttonIndex = 0;
      while (usedIndices.has(buttonIndex)) {
        buttonIndex++;
      }
    }
    usedIndices.add(buttonIndex);
    buttonAssignments.set(actionId, buttonIndex);

    // Names are drawn into the image, so clear any title Stream Deck would draw over it
    await actionInstance.setTitle('');

    // Update this button with current state
    const windows = stateManager.getWindows();
    await this.updateButton(actionInstance, buttonIndex, windows);
  }

  /**
   * Called when a button disappears from the Stream Deck
   */
  override async onWillDisappear(ev: WillDisappearEvent<object>): Promise<void> {
    const actionId = ev.action.id;

    // Release the index
    const buttonIndex = buttonAssignments.get(actionId);
    if (buttonIndex !== undefined) {
      usedIndices.delete(buttonIndex);
    }

    // Remove from tracking
    activeActions.delete(actionId);
    buttonAssignments.delete(actionId);
    keyDownTimestamps.delete(actionId);
    menuItems.delete(actionId);
    lastRenderedState.delete(actionId);

    // Stop state manager if no buttons left
    if (activeActions.size === 0 && stateManager) {
      stateManager.stop();
      stateManager = null;
    }
  }

  /**
   * Called when a button is pressed down
   */
  override async onKeyDown(ev: KeyDownEvent<object>): Promise<void> {
    const actionInstance = ev.action;
    const actionId = actionInstance.id;
    const buttonIndex = buttonAssignments.get(actionId);

    if (buttonIndex === undefined || !stateManager) {
      return;
    }

    if (menuActive) {
      // With the menu showing: just record timestamp (action on key up)
      keyDownTimestamps.set(actionId, Date.now());
      return;
    }

    const windows = stateManager.getWindows();

    if (buttonIndex < windows.length) {
      // Assigned window button: focus immediately for responsive feel
      const window = windows[buttonIndex];
      try {
        await stateManager.focusWindow(window.id);
        lastRenderedState.delete(actionId);
        await this.draw(actionInstance, this.stateImage(window), '...', window);
        setTimeout(async () => {
          if (stateManager) {
            await this.updateButton(actionInstance, buttonIndex, stateManager.getWindows());
          }
        }, 200);
      } catch (err) {
        console.error('Failed to focus window:', err);
        await actionInstance.showAlert();
      }
    } else {
      // Empty button: record timestamp, defer action to onKeyUp for long-press detection
      keyDownTimestamps.set(actionId, Date.now());
    }
  }

  /**
   * Called when a button is released
   */
  override async onKeyUp(ev: KeyUpEvent<object>): Promise<void> {
    const actionInstance = ev.action;
    const actionId = actionInstance.id;
    const buttonIndex = buttonAssignments.get(actionId);
    const downTimestamp = keyDownTimestamps.get(actionId);

    keyDownTimestamps.delete(actionId);

    if (buttonIndex === undefined || !stateManager) {
      return;
    }

    if (menuActive) {
      if (!downTimestamp) return; // pressed before the menu opened
      const assignment = menuItems.get(actionId);

      if (assignment === 'search') {
        // Search button: open Quick Launch panel
        try {
          await stateManager.openQuickLaunch();
        } catch (err) {
          console.error('Failed to open Quick Launch:', err);
        }
        this.exitMenu();
      } else if (assignment && 'start' in assignment) {
        this.exitMenu();
        if (assignment.start !== 'cancel') await this.startSession(actionInstance, assignment.start);
      } else if (assignment) {
        // Workstream button: launch the workstream
        try {
          lastRenderedState.delete(actionId);
          await this.draw(actionInstance, STATE_IMAGES.workstream, '...');
          await stateManager.launchWorkstream(assignment.workstream.id);
        } catch (err) {
          console.error('Failed to launch workstream:', err);
          await actionInstance.showAlert();
        }
        this.exitMenu();
      } else {
        // Not part of the menu: close it
        this.exitMenu();
      }
      return;
    }

    // Normal mode: only empty buttons reach onKeyUp (window buttons acted on keyDown)
    if (!downTimestamp) {
      return;
    }

    const windows = stateManager.getWindows();
    if (buttonIndex < windows.length) {
      // Window button — already handled in onKeyDown
      return;
    }

    const pressDuration = Date.now() - downTimestamp;

    if (pressDuration >= LONG_PRESS_MS) {
      // Long press on an empty button: enter workstream mode
      await this.enterWorkstreamMode();
    } else {
      await this.offerApps(actionInstance, buttonIndex);
    }
  }

  /** Show the apps a session can be started in, or start it straight away if there is only one */
  private async offerApps(pressed: Action, pressedIndex: number): Promise<void> {
    const apps = availableApps(await stateManager?.isAvailable() ?? false);
    if (!stateManager || menuActive) return; // changed while checking
    if (apps.length === 0) return void await pressed.showAlert();
    if (apps.length === 1) return this.startSession(pressed, apps[0]);

    const choices = placeChoices([...buttonAssignments.values()], stateManager.getWindows().length, pressedIndex, apps);
    menuItems.clear();
    for (const [actionId, index] of buttonAssignments) {
      const start = choices.get(index);
      if (start) menuItems.set(actionId, { start });
    }
    menuActive = true;
    this.resetMenuTimeout();
    await this.renderMenu();
  }

  private async startSession(button: Action, app: StartApp): Promise<void> {
    try {
      await (app === 'ghostty' ? stateManager?.launchRandom() : openNewSession(app));
    } catch (err) {
      streamDeck.logger.error(`Could not start a session in ${app}:`, err);
      await button.showAlert();
    }
  }

  /**
   * Enter workstream mode: fetch workstreams and assign to empty buttons
   */
  private async enterWorkstreamMode(): Promise<void> {
    if (!stateManager) return;

    try {
      const allWorkstreams = await stateManager.getWorkstreams();
      // Exclude workstreams that are already open
      const openWorkstreamNames = new Set(
        stateManager.getWindows()
          .map(w => w.workstreamName)
          .filter((name): name is string => name != null)
      );
      cachedWorkstreams = allWorkstreams.filter(ws => !openWorkstreamNames.has(ws.name));
    } catch (err) {
      console.error('Failed to fetch workstreams:', err);
      return;
    }

    // 0 available workstreams: open Quick Launch directly instead
    if (cachedWorkstreams.length === 0) {
      try {
        await stateManager.openQuickLaunch();
      } catch (err) {
        console.error('Failed to open Quick Launch:', err);
      }
      return;
    }

    menuActive = true;
    menuItems.clear();

    // Find empty buttons (those beyond window count)
    const windows = stateManager.getWindows();
    const emptyActionIds: string[] = [];

    for (const [actionId] of activeActions) {
      const idx = buttonAssignments.get(actionId);
      if (idx !== undefined && idx >= windows.length) {
        emptyActionIds.push(actionId);
      }
    }

    // Sort empty buttons by their button index for consistent ordering
    emptyActionIds.sort((a, b) => {
      const idxA = buttonAssignments.get(a) ?? 0;
      const idxB = buttonAssignments.get(b) ?? 0;
      return idxA - idxB;
    });

    // Assign workstreams to empty buttons
    const needsSearchButton = cachedWorkstreams.length >= emptyActionIds.length;
    const workstreamSlots = needsSearchButton ? emptyActionIds.length - 1 : emptyActionIds.length;

    for (let i = 0; i < emptyActionIds.length; i++) {
      const actionId = emptyActionIds[i];
      if (i < workstreamSlots && i < cachedWorkstreams.length) {
        menuItems.set(actionId, { workstream: cachedWorkstreams[i] });
      } else if (needsSearchButton && i === workstreamSlots) {
        menuItems.set(actionId, 'search');
      }
      // Remaining empty buttons (if any) get no assignment — pressing exits mode
    }

    await this.renderMenu();
    this.resetMenuTimeout();
  }

  /**
   * Close the menu and restore normal display
   */
  private exitMenu(): void {
    menuActive = false;
    cachedWorkstreams = [];
    menuItems.clear();

    if (menuTimeout) {
      clearTimeout(menuTimeout);
      menuTimeout = null;
    }

    // Restore normal display
    if (stateManager) {
      const windows = stateManager.getWindows();
      this.updateAllButtons(windows);
    }
  }

  /**
   * Draw the menu on the buttons it uses
   */
  private async renderMenu(): Promise<void> {
    for (const [actionId, actionInstance] of activeActions) {
      const item = menuItems.get(actionId);
      if (!item) continue; // keeps showing its session
      lastRenderedState.delete(actionId); // so it is drawn again when the menu closes
      if (item === 'search') {
        await this.draw(actionInstance, STATE_IMAGES.search, 'Search');
      } else if ('workstream' in item) {
        await this.draw(actionInstance, STATE_IMAGES.workstream, item.workstream.name);
      } else if (item.start === 'cancel') {
        await this.draw(actionInstance, STATE_IMAGES.cancel, '');
      } else {
        const logo = item.start === 'claudeChat' ? claudeLogo() : item.start === 'chatgpt' ? openAiLogo() : item.start === 'codex' ? codexLogo() : null;
        const image = item.start === 'ghostty' ? STATE_IMAGES.startGhostty : STATE_IMAGES.start;
        await actionInstance.setImage(labelImage(iconSvg(image), START_NAMES[item.start], startBadge(item.start, logo)));
      }
    }
  }

  /**
   * Restart the time until the menu closes by itself
   */
  private resetMenuTimeout(): void {
    if (menuTimeout) {
      clearTimeout(menuTimeout);
    }
    menuTimeout = setTimeout(() => {
      if (menuActive) {
        this.exitMenu();
      }
    }, MENU_TIMEOUT_MS);
  }

  /**
   * Update all buttons with current window state
   */
  private async updateAllButtons(windows: DeckItem[]): Promise<void> {
    for (const [actionId, actionInstance] of activeActions) {
      if (menuItems.has(actionId)) continue; // showing the menu
      const buttonIndex = buttonAssignments.get(actionId);
      if (buttonIndex !== undefined) {
        await this.updateButton(actionInstance, buttonIndex, windows);
      }
    }
  }

  /**
   * Update a single button's display
   */
  private async updateButton(
    actionInstance: Action,
    buttonIndex: number,
    windows: DeckItem[]
  ): Promise<void> {
    const actionId = actionInstance.id;

    if (buttonIndex >= windows.length) {
      const stateKey = 'empty';
      if (lastRenderedState.get(actionId) === stateKey) return;
      lastRenderedState.set(actionId, stateKey);
      await this.draw(actionInstance, STATE_IMAGES.new, '');
      return;
    }

    const window = windows[buttonIndex];

    const displayName = window.displayName || window.title;

    // Skip update if nothing changed for this button
    const stateKey = `${window.id}|${window.claudeState}|${displayName}`;
    if (lastRenderedState.get(actionId) === stateKey) return;
    lastRenderedState.set(actionId, stateKey);

    await this.draw(actionInstance, this.stateImage(window), displayName, window);
  }

  private stateImage(window: DeckItem): string {
    // The usual waiting icon is a Claude mascot; ChatGPT and Codex show their logo there instead
    if (window.openai && window.claudeState === 'waiting') return 'images/waiting-plain';
    return STATE_IMAGES[window.claudeState] || STATE_IMAGES.notRunning;
  }

  /** Draw a button: its icon with a name over it, in the same font as the project button */
  private async draw(actionInstance: Action, image: string, title: string, item?: DeckItem): Promise<void> {
    const badge = !item ? ''
      : item.openai ? openAiBadge(item.openai, item.openai === 'codex' ? codexLogo() : openAiLogo(), item.claudeState === 'waiting')
        : claudeCodeBadge(item.claudeState);
    await actionInstance.setImage(labelImage(iconSvg(image), title, badge));
  }
}

const icons = new Map<string, string>();

function iconSvg(image: string): string {
  let svg = icons.get(image);
  if (svg === undefined) {
    svg = fs.readFileSync(path.join(__dirname, '..', `${image}.svg`), 'utf-8');
    icons.set(image, svg);
  }
  return svg;
}
