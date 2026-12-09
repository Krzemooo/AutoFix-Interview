/**
 * Random index in `[0, length)` that differs from `prev`.
 * Draws from the `length - 1` remaining slots and skips over `prev`, so the pick is uniform without retries.
 * With `prev === null` the first pick is uniform over all indices. `length <= 1` → 0 (a repeat is unavoidable).
 */
export function pickDifferentIndex(length: number, prev: number | null, rnd: () => number = Math.random): number {
  if (length <= 1) return 0;
  if (prev === null || prev < 0 || prev >= length) return Math.floor(rnd() * length);
  const i = Math.floor(rnd() * (length - 1));
  return i >= prev ? i + 1 : i;
}
