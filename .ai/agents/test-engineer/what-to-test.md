# test-engineer — what to test

## Test (priority)
1. `lib/random.ts` → `pickDifferentIndex`: never returns `prev`, range `[0, length)`, `length ≤ 1` → 0,
   covers all remaining indices. Ready test: [skills/random-tip-no-repeat/test.md](../../skills/random-tip-no-repeat/test.md).
2. `domain/status.ts`:
   - `daysUntil` — same day = 0, tomorrow = 1, yesterday = −1, across DST change (March/October).
   - `statusFor` — `ok` / `soon` (threshold inclusive) / `overdue` for date and mileage deadlines.
3. `domain/selectors.ts`:
   - `sortByUrgency` — overdue → soon → ok, nearest deadline first within a group.
   - `filterItems(items, 'urgent')` — only `soon` + `overdue`; `'all'` — everything.
   - `healthScore` — 100 with no issues, drops with each `soon`/`overdue`, stays within 0–100.
4. `data/index.ts` — mapper: JSON date → correct local `Date`, item with `dueKm` → `kind: 'mileage'`.
5. Interaction (1–2 RNTL tests): tapping the "Urgent" chip changes the list and calls `haptics.select`.

```ts
const today = new Date(2026, 11, 9);
it('a deadline in 30 days is soon, in 31 days is ok', () => {
  expect(statusFor(dateItem(new Date(2027, 0, 8)), { today, mileageKm: 0 })).toBe('soon');
  expect(statusFor(dateItem(new Date(2027, 0, 9)), { today, mileageKm: 0 })).toBe('ok');
});
```

## Do not test
- Animation values, spring params, frames, entering/layout animations.
- Internals of `@gorhom/bottom-sheet`, Reanimated, Gesture Handler, `expo-haptics`.
- Styles, colors, whole-screen snapshots.
- JSON content (tips, amounts) — that is data, not behavior.
- Simple presentational components without logic (`Pill`, `Card`).
- Haptics on device — manual only ([audit/motion-and-haptics.md](../../audit/motion-and-haptics.md)).
