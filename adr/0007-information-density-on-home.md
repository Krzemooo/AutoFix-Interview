# 0007. No health score, no filter, no second attention box

- Status: Accepted
- Date: 2026-12-09

## Context
Early mockups had a 0–100 health score ring, an All/Urgent filter, section counters ("5 items · most urgent first")
and a separate "Needs attention" box listing the urgent items. Each repeated information shown elsewhere on the screen.

## Options
1. Keep them: more "dashboard" feel, more logic to demo.
2. **Remove them and let the existing elements carry the message**: hotspots on the car, a bell counter, tiles sorted by urgency.

## Decision
Option 2 (user decision during the brainstorm):
- Health score ring removed: an abstract number adds nothing a driver can act on.
- Filter removed: five items sorted by urgency do not need filtering.
- Section counters removed: no visual value.
- "Needs attention" box replaced by a bell with a counter in the vehicle card; tapping it scrolls to Maintenance and pulses the urgent tiles.

## Consequences
- Urgent items appear twice (hotspot and tile) instead of four times; the fold shows car, vehicle card, next visit and both urgent tiles.
- The interactive logic is "Done" and the bell instead of a filter.
