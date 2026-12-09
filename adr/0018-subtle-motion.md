# 0018. Subtle motion: no bounce, eased drawer

- Status: Accepted
- Date: 2026-12-09

## Context
The first implementation used underdamped springs (damping ratio 0.4–0.67): the drawer overshot and "jumped" at the end,
hotspots popped from zero, and tiles floated. The user asked for no jump and subtle motion everywhere.
While tuning, `withInitialValues` on entering animations turned out to break later layout transitions (tiles did not move)
and made the dynamically sized drawer jitter.

## Options
1. Keep bouncy springs: playful, but reads as unpolished for a utility app.
2. Timing curves everywhere: no overshoot, but loses the physical feel of pressed and moved elements.
3. **Drawer on eased timing, everything else on near critically damped springs**.

## Decision
Option 3, all values in `motion` tokens:
- Drawer: `withTiming`, `Easing.out(Easing.cubic)`, 520 ms (slowed down on request); content fades in only, it does not travel.
- Springs: damping ratio ≥ 0.85 (sheet 1.0, chart 0.93, press 0.9, pop 0.88), overshoot ≤ 0.33 %.
- Tile reorder after "Done": tiles slide to the new order (`LinearTransition.springify()`), no overshoot.
- Press scale 0.98, bell pulse +2 %, stagger 50 ms, Reduce Motion respected everywhere.
- No `withInitialValues` (rule in `.ai/rules/animation-and-gestures.md`).

## Consequences
- Motion supports the content instead of drawing attention; measured on web: the drawer header settles without returning.
- Entering travel uses the builder defaults (about 25 pt) because custom initial values are off the table.
