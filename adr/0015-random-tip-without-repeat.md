# 0015. Random tip without repeat, picked before opening

- Status: Accepted
- Date: 2026-12-09

## Context
The drawer must show a different random text on every open. Plain `Math.random()` can repeat the previous tip,
and picking during render changes the text mid-animation or on re-render.

## Options
1. `Math.floor(Math.random() * n)` on render: simple, repeats and flickers.
2. Retry until different: works, but an unbounded loop and hard to test.
3. Shuffled queue: no repeats until all are shown, more state to persist.
4. **`pickDifferentIndex(length, prev, rnd)`**: draw from the other n−1 indices, uniform, injectable `rnd`.

## Decision
Option 4 in `src/lib/random.ts`. The index is chosen in `TipSheet.open()` before `present()` and stored in state;
"Next tip" (added during the brainstorm) uses the same function. The tip pool (8 tips, 4 illustrations) is in `data/tips.json`.

## Consequences
- Never the same tip twice in a row, deterministic tests with a fake `rnd`.
- The tip is a mock of the future AI answer: the component takes a `Tip`, so an LLM response can replace the JSON pick.
