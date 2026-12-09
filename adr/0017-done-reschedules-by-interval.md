# 0017. "Done" reschedules the item by its interval

- Status: Accepted
- Date: 2026-12-09

## Context
"Mark as done" is the main interaction that changes the screen. It must update the tile, the hotspot and the bell count consistently,
and mean something for a real maintenance schedule.

## Options
1. Keep a set of "done" ids in screen state and hide or grey out those items: quick, but the item loses its next deadline.
2. **Pure `completeItem(item, ctx)`**: date items move to today + `intervalMonths`, mileage items to current km + `intervalKm`.

## Decision
Option 2 in `domain/status.ts`; every maintenance item in the JSON carries its interval. The screen keeps the items in state and
replaces the completed one; status, sorting, hotspots and the bell count are all derived from the same list.

## Consequences
- After "Done" the tile turns OK with a realistic next date (e.g. tyres in 365 days) and slides to its sorted place.
- One source of truth, no derived state to keep in sync; month-end dates are clamped (31 Jan + 1 month → 28 Feb).
- Not persisted: a restart restores the sample data.
