---
name: svg-chart
description: Use when building the animated bar chart or gauge on react-native-svg + Reanimated instead of a chart library.
---

# svg-chart

Why custom: `victory-native` ≥43 needs `react-native-skia` ≥2.15.5, which is not in Expo Go.
`react-native-svg` 15.16.0 is in Expo Go → zero version risk, full control over typography and colors.

## Variants
- **Bars** (drawer): service costs for the last 6 months, bars grow with a staggered spring.
- **Gauge** (hero, optional): health score 0–100 as an arc (`Circle` + `strokeDashoffset`).
- Code: [examples.md](examples.md).

## Steps
1. Data from a selector (`costSeries(costs)` → `{ label, value }[]`), never raw JSON.
2. Compute geometry in plain TS (`max`, bar width, gap) — no logic inside the worklet beyond interpolation.
3. `Animated.createAnimatedComponent(Rect | Circle)` once, at module level.
4. Animate via `useAnimatedProps` + `withDelay(i * motion.stagger, withSpring(...))` after mount.
5. Labels (months, amounts) as RN `Text` under the SVG with typography tokens — easier than SVG `Text`.
6. Accessibility: wrap in a `View` with `accessibilityRole="image"` and a summary label
   ("Service costs, last 6 months: highest 1,250 PLN in November").
7. Colors from `useTheme()`; highlight the current month with `accent`, others with `surfaceAlt`/`textMuted`.

## Rules
- Clamp animated height to `>= 0` (spring overshoot can go negative at start).
- Interaction (bar tap) via `Pressable` overlays, not gestures on SVG elements (RNGH 3 host-view pitfall).
  Bar tap → `haptics.select()` + show value.
- Empty / zero values: render a 2 pt stub so the month is still visible.
- Reduce motion: `reduceMotion: ReduceMotion.System` in the spring config.
- Do not install `victory-native`, `react-native-skia` or another chart library.
