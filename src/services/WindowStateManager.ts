import { ThemePickerClient, GhosttyWindow, LaunchResponse, WorkstreamInfo, WorkstreamLaunchResponse } from './ThemePickerClient';

export type ClaudeState = 'asking' | 'waiting' | 'working' | 'running' | 'notRunning';

// Priority order for sorting windows (higher = more important = shown first)
// Matches GhosttyThemePicker's ClaudeState enum order
const STATE_PRIORITY: Record<ClaudeState, number> = {
  asking: 5,     // Claude asked a question - highest priority
  waiting: 4,    // At prompt, ready for input
  running: 3,    // Claude detected but state unknown
  working: 2,    // Claude processing - busy
  notRunning: 1, // No Claude process - lowest priority
};

export interface WindowStateChange {
  windows: GhosttyWindow[];
  hasChanges: boolean;
}

export type StateChangeListener = (change: WindowStateChange) => void;

export class WindowStateManager {
  private client: ThemePickerClient;
  private pollInterval: NodeJS.Timeout | null = null;
  private lastWindowsJson: string = '';
  private listeners: Set<StateChangeListener> = new Set();
  private currentWindows: GhosttyWindow[] = [];
  private isPolling = false;

  // Track when windows transition from "working" to another state
  // Key: window ID, Value: timestamp (ms) when it left "working" state
  private finishedWorkingAt: Map<string, number> = new Map();
  // Track previous state for each window to detect transitions
  private previousStates: Map<string, ClaudeState> = new Map();

  constructor() {
    this.client = new ThemePickerClient();
  }

  /**
   * Start polling for window state changes
   */
  start(intervalMs: number = 1000): void {
    if (this.pollInterval) {
      return; // Already polling
    }

    this.isPolling = true;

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
    this.isPolling = false;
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
  getWindows(): GhosttyWindow[] {
    return this.sortWindowsByPriority([...this.currentWindows]);
  }

  /**
   * Get a specific window by ID
   */
  getWindow(windowId: string): GhosttyWindow | undefined {
    return this.currentWindows.find(w => w.id === windowId);
  }

  /**
   * Focus a window
   */
  async focusWindow(windowId: string): Promise<void> {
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
  private sortWindowsByPriority(windows: GhosttyWindow[]): GhosttyWindow[] {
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
  private trackStateTransitions(windows: GhosttyWindow[]): void {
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
   * Poll the API for window updates
   */
  private async poll(): Promise<void> {
    try {
      const windows = await this.client.getWindows();

      // Track state transitions before sorting
      this.trackStateTransitions(windows);

      const sortedWindows = this.sortWindowsByPriority(windows);

      // Build a stable fingerprint using only display-relevant fields in deterministic order
      const fingerprint = sortedWindows.map(w =>
        `${w.id}|${w.claudeState}|${w.displayName || ''}|${w.title || ''}|${w.workstreamName || ''}`
      ).join('\n');

      // Check if windows have changed
      const hasChanges = fingerprint !== this.lastWindowsJson;

      if (hasChanges) {
        this.lastWindowsJson = fingerprint;
        this.currentWindows = sortedWindows;

        // Notify listeners
        const change: WindowStateChange = {
          windows: sortedWindows,
          hasChanges: true,
        };

        for (const listener of this.listeners) {
          try {
            listener(change);
          } catch (err) {
            console.error('Error in state change listener:', err);
          }
        }
      }
    } catch (err) {
      // API not available - clear windows and notify
      if (this.currentWindows.length > 0) {
        this.currentWindows = [];
        this.lastWindowsJson = '';

        const change: WindowStateChange = {
          windows: [],
          hasChanges: true,
        };

        for (const listener of this.listeners) {
          try {
            listener(change);
          } catch (listenerErr) {
            console.error('Error in state change listener:', listenerErr);
          }
        }
      }
    }
  }
}
