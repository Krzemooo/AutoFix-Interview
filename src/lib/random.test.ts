import { pickDifferentIndex } from './random';

const DRAWS = [0, 0.25, 0.5, 0.75, 0.9999];

describe('pickDifferentIndex', () => {
  it('returns 0 when there is at most one item', () => {
    expect(pickDifferentIndex(0, null)).toBe(0);
    expect(pickDifferentIndex(1, null)).toBe(0);
    expect(pickDifferentIndex(1, 0)).toBe(0);
  });

  it('never returns the previous index and stays in range', () => {
    for (let prev = 0; prev < 5; prev++) {
      for (const r of DRAWS) {
        const i = pickDifferentIndex(5, prev, () => r);
        expect(i).not.toBe(prev);
        expect(i).toBeGreaterThanOrEqual(0);
        expect(i).toBeLessThan(5);
      }
    }
  });

  it('reaches every other index exactly once over evenly spaced draws', () => {
    const seen = [0, 0.25, 0.5, 0.75].map((r) => pickDifferentIndex(5, 2, () => r));
    expect(seen).toEqual([0, 1, 3, 4]);
  });

  it('can pick any index, the last one included, when there is no previous pick', () => {
    const seen = [0, 0.4, 0.9999].map((r) => pickDifferentIndex(3, null, () => r));
    expect(seen).toEqual([0, 1, 2]);
  });

  it('with two items always alternates', () => {
    for (const r of DRAWS) {
      expect(pickDifferentIndex(2, 0, () => r)).toBe(1);
      expect(pickDifferentIndex(2, 1, () => r)).toBe(0);
    }
  });
});
