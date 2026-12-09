# random-tip-no-repeat — tests (`src/lib/random.test.ts`)

```ts
import { pickDifferentIndex } from './random';

describe('pickDifferentIndex', () => {
  it('returns 0 when there is at most one item', () => {
    expect(pickDifferentIndex(0, null)).toBe(0);
    expect(pickDifferentIndex(1, 0)).toBe(0);
  });

  it('never returns the previous index and stays in range', () => {
    for (let prev = 0; prev < 5; prev++) {
      for (const r of [0, 0.25, 0.5, 0.75, 0.9999]) {
        const i = pickDifferentIndex(5, prev, () => r);
        expect(i).not.toBe(prev);
        expect(i).toBeGreaterThanOrEqual(0);
        expect(i).toBeLessThan(5);
      }
    }
  });

  it('can reach every other index', () => {
    const seen = [0, 0.25, 0.5, 0.75].map((r) => pickDifferentIndex(5, 2, () => r));
    expect(seen).toEqual([0, 1, 3, 4]);
  });

  it('without a previous index uses the first n-1 slots', () => {
    expect(pickDifferentIndex(3, null, () => 0.99)).toBe(1);
  });
});
```

Run: `npx jest src/lib/random.test.ts`.

Note: with `prev === null` the last index is reachable only on later picks — acceptable for the task;
for a fully uniform first pick use `Math.floor(rnd() * length)` when `prev === null`.
