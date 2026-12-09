# 0013. Custom SVG chart instead of a chart library

- Status: Accepted
- Date: 2026-12-09

## Context
The drawer needs a chart (six months of running costs) with an entrance animation, the current month highlighted
and typography that matches the app. It must run in Expo Go.

## Options
1. `victory-native` (XL): good API, but v43+ requires `react-native-skia` 2.15.5+, which Expo Go 58 does not ship (dev build only).
2. `victory-native` 42 or another Skia-based library pinned to Expo Go's Skia 2.14: unverified at runtime, extra dependency for six bars.
3. **Hand-written bars** with `react-native-svg` / animated Views and Reanimated.

## Decision
Option 3. Bars grow from the baseline with a staggered spring, values sit above the bars, the current month is orange with a legend,
a zero month shows a 3 pt stub. The whole chart is one accessible image with a summary label.
The same approach draws the four tip illustrations.

## Consequences
- Zero extra dependencies and full control over look and motion.
- Axes, tooltips and other chart types would have to be built by hand; for richer charts later, a dev build with Skia is the path.
