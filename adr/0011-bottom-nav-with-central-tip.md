# 0011. Docked bottom nav with a central Tip button

- Status: Accepted
- Date: 2026-12-09

## Context
The drawer must be opened by a button. It should be reachable with the thumb and look like part of a real product,
not a demo button floating on the screen.

## Options
1. Full-width sticky button at the bottom: obvious, but the app looks like a single-purpose demo.
2. Floating action button in a corner: common, but competes with content and is not centred for either hand.
3. **Bottom navigation (Home, Service, Parts, Garage) with a raised orange Tip button in the centre**.
4. A "Ask the mechanic" card near the top: far from the thumb.

## Decision
Option 3. The bar is light, docked to the bottom edge with rounded top corners (the first floating dark bar was rejected).
The Tip button has no ring. Tabs other than Home are visual only in this prototype.

## Consequences
- The primary action sits in the thumb zone and the screen reads as part of a larger app.
- Non-functional tabs are announced as disabled to screen readers; real destinations are future work.
