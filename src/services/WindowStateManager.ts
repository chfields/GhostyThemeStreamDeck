import { ThemePickerClient, LaunchResponse, WorkstreamInfo, WorkstreamLaunchResponse } from './ThemePickerClient';
import { DesktopSessionClient } from './DesktopSessionClient';
import { ClaudeState, DeckItem } from './desktopSessions';
import { openDesktopSession } from './openDesktopSession';
import { OpenAiSessionClient } from './OpenAiSessionClient';
import { openOpenAiSession } from './openOpenAiSession';

// Priority order for sorting windows (higher = more important = shown first)
// Matches GhosttyThemePicker's ClaudeState enum order
export const STATE_PRIORITY: Record<ClaudeState, number> = {
  asking: 5,     // Claude asked a question - highest priority
  waiting: 4,    // At prompt, ready for input
  running: 3,    // Claude detected but state unknown
  working: 2,    // Claude processing - busy
  notRunning: 1, // No Claude process - lowest priority
};

export interface WindowStateChange {
  windows: DeckItem[];
  hasChanges: boolean;
}

export type StateChangeListener = (change: WindowStateChange) => void;

/** Tracks Ghostty windows, Claude desktop sessions, ChatGPT chats and Codex threads as one list */
export class WindowStateManager {
  private pollInterval: NodeJS.Timeout | null = null;
  private lastWindowsJson: string = '';
  private listeners: Set<StateChangeListener> = new Set();
  private currentWindows: DeckItem[] = [];
  private pollInFlight = false;

  // Track when windows transition from "working" to another state
  // Key: window ID, Value: timestamp (ms) when it left "working" state
  private finishedWorkingAt: Map<string, number> = new Map();
  // Track previous state for each window to detect transitions
  private previousStates: Map<string, ClaudeState> = new Map();

  constructor(
    private readonly client: ThemePickerClient = new ThemePickerClient(),
    private readonly desktop: Pick<DesktopSessionClient, 'getSessions'> = new DesktopSessionClient(),
    private readonly openDesktop: (id: string) => Promise<void> = openDesktopSession,
    private readonly openAi: Pick<OpenAiSessionClient, 'getSessions'> = new OpenAiSessionClient(),
    private readonly openOpenAi: typeof openOpenAiSession = openOpenAiSession,
  ) {}

  /**
   * Start polling for window state changes
   */
  start(intervalMs: number = 1000): void {
    if (this.pollInterval) {
      return; // Already polling
    }

    // Initial poll
    this.poll();

    // Start periodic polling
    this.pollInterval = setInterval(() => {
      this.poll();
    }, intervalMs);
  }

  /**
   * Stop polling
   */
  stop(): void {
    if (this.pollInterval) {
      clearInterval(this.pollInterval);
      this.pollInterval = null;
    }
  }

  /**
   * Add a listener for state changes
   */
  addListener(listener: StateChangeListener): void {
    this.listeners.add(listener);
  }

  /**
   * Remove a listener
   */
  removeListener(listener: StateChangeListener): void {
    this.listeners.delete(listener);
  }

  /**
   * Get current windows sorted by priority
   */
  getWindows(): DeckItem[] {
    return this.sortWindowsByPriority([...this.currentWindows]);
  }

  /**
   * Get a specific window by ID
   */
  getWindow(windowId: string): DeckItem | undefined {
    return this.currentWindows.find(w => w.id === windowId);
  }

  /**
   * Focus a Ghostty window, or open a session in the Claude or ChatGPT app
   */
  async focusWindow(windowId: string): Promise<void> {
    const window = this.getWindow(windowId);
    if (window?.source === 'desktop') {
      return this.openDesktop(windowId);
    }
    if (window?.source === 'openai') {
      return this.openOpenAi(windowId, window.openai);
    }
    await this.client.focusWindow(windowId);
  }

  /**
   * Launch a new Ghostty window with a random theme
   */
  async launchRandom(): Promise<LaunchResponse> {
    return this.client.launchRandom();
  }

  /**
   * Check if API is available
   */
  async isAvailable(): Promise<boolean> {
    return this.client.isAvailable();
  }

  /**
   * Get all configured workstreams
   */
  async getWorkstreams(): Promise<WorkstreamInfo[]> {
    return this.client.getWorkstreams();
  }

  /**
   * Launch a workstream by ID
   */
  async launchWorkstream(id: string): Promise<WorkstreamLaunchResponse> {
    return this.client.launchWorkstream(id);
  }

  /**
   * Open the Quick Launch panel on the Mac
   */
  async openQuickLaunch(): Promise<void> {
    return this.client.openQuickLaunch();
  }

  /**
   * Sort windows by Claude state priority
   * Priority: asking > waiting > running > working > notRunning
   * Secondary: within same state, most recently finished working first
   */
  private sortWindowsByPriority(windows: DeckItem[]): DeckItem[] {
    return windows.sort((a, b) => {
      const priorityA = STATE_PRIORITY[a.claudeState];
      const priorityB = STATE_PRIORITY[b.claudeState];

      // Primary sort by state priority
      if (priorityA !== priorityB) {
        return priorityB - priorityA; // Higher priority first
      }

      // Secondary sort: most recently finished working comes first
      const finishedA = this.finishedWorkingAt.get(a.id) ?? 0;
      const finishedB = this.finishedWorkingAt.get(b.id) ?? 0;
      if (finishedA !== finishedB) {
        return finishedB - finishedA; // More recent first
      }

      // Stable tiebreaker: sort by window ID to prevent flickering
      return a.id.localeCompare(b.id);
    });
  }

  /**
   * Track state transitions to detect when windows finish working
   */
  private trackStateTransitions(windows: DeckItem[]): void {
    const now = Date.now();

    for (const window of windows) {
      const prevState = this.previousStates.get(window.id);
      const currentState = window.claudeState;

      // If transitioned FROM working to something else, record the timestamp
      if (prevState === 'working' && currentState !== 'working') {
        this.finishedWorkingAt.set(window.id, now);
      }

      // Update previous state
      this.previousStates.set(window.id, currentState);
    }

    // Clean up stale entries for windows that no longer exist
    const currentIds = new Set(windows.map(w => w.id));
    for (const id of this.previousStates.keys()) {
      if (!currentIds.has(id)) {
        this.previousStates.delete(id);
        this.finishedWorkingAt.delete(id);
      }
    }
  }

  /**
   * Read every source and notify listeners if anything shown has changed.
   * A source that fails (e.g. GhosttyThemePicker is closed) counts as empty, leaving the others.
   */
  async poll(): Promise<void> {
    if (this.pollInFlight) {
      return;
    }
    this.pollInFlight = true;
    try {
      const results = await Promise.allSettled([this.client.getWindows(), this.desktop.getSessions(), this.openAi.getSessions()]);
      this.update(results.flatMap((result): DeckItem[] => result.status === 'fulfilled' ? result.value : []));
    } finally {
      this.pollInFlight = false;
    }
  }

  private update(windows: DeckItem[]): void {
    // Track state transitions before sorting
    this.trackStateTransitions(windows);
    const sortedWindows = this.sortWindowsByPriority(windows);

    // Build a stable fingerprint using only display-relevant fields in deterministic order
    const fingerprint = sortedWindows.map(w =>
      `${w.id}|${w.claudeState}|${w.displayName || ''}|${w.title || ''}|${w.workstreamName || ''}`
    ).join('\n');
    if (fingerprint === this.lastWindowsJson) {
      return;
    }
    this.lastWindowsJson = fingerprint;
    this.currentWindows = sortedWindows;

    for (const listener of this.listeners) {
      try {
        listener({ windows: sortedWindows, hasChanges: true });
      } catch (err) {
        console.error('Error in state change listener:', err);
      }
    }
  }
}
