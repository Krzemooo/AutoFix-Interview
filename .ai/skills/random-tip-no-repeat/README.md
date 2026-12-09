---
name: random-tip-no-repeat
description: Use when picking a random drawer tip that must differ from the previously shown one.
---

# random-tip-no-repeat

## Function (`src/lib/random.ts`)
```ts
export function pickDifferentIndex(length: number, prev: number | null, rnd = Math.random): number {
  if (length <= 1) return 0;
  const i = Math.floor(rnd() * (length - 1)); // draw from n-1 slots
  return prev !== null && i >= prev ? i + 1 : i; // skip prev, distribution stays uniform
}
```
- Uniform over the remaining `n - 1` indices, no retry loop.
- `rnd` injected → deterministic tests.

## When to pick
- In the open handler, BEFORE `present()`; store the index in state.
- Never in render or inside the sheet — text would change during the animation / on re-render.

```tsx
const [tipIndex, setTipIndex] = useState<number | null>(null);
const handleOpen = () => {
  setTipIndex((prev) => pickDifferentIndex(tips.length, prev));
  haptics.open();
  sheetRef.current?.present();
};
const tip = tipIndex === null ? undefined : tips[tipIndex];
```

## Edge cases
- `length === 0` → returns 0; guard `tips[0]` as `undefined` (with `noUncheckedIndexedAccess`) and hide the tip block.
- `length === 1` → always 0 (repeat is unavoidable).
- Optional: persist `prev` across app launches — out of scope for the task.

## Test
- [test.md](test.md) — ready Jest tests.
