/** Where a session button is. One inside a multi-action has no row or column. */
export interface KeyPlace {
  device: string;
  row?: number;
  column?: number;
}

/**
 * Which session each button shows: the first on a deck's first session button in reading order, and
 * so on. Keys used by other buttons aren't counted, or their turn would hide a session.
 */
export function numberKeys(keys: Map<string, KeyPlace>): Map<string, number> {
  const last = Number.MAX_SAFE_INTEGER;
  const inOrder = [...keys].sort(([, a], [, b]) =>
    (a.row ?? last) - (b.row ?? last) || (a.column ?? last) - (b.column ?? last));
  const counts = new Map<string, number>();
  return new Map(inOrder.map(([id, { device }]) => {
    const number = counts.get(device) ?? 0;
    counts.set(device, number + 1);
    return [id, number];
  }));
}
