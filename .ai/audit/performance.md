# Audit: performance

Measure on the Android emulator and iOS simulator with the Performance Monitor (dev menu).
Dev mode is slower than production — judge relative drops, not absolute JS FPS.

## Animation
- [ ] UI FPS ~60 during drawer drag, list entering and chart animation.
- [ ] Animations run on the UI thread (`useAnimatedStyle`/`useAnimatedProps`), not via state.
- [ ] Only `transform`/`opacity` animated on views; SVG bars via animated props.
- [ ] Layout animation builders created once (module level or `useMemo`).
- [ ] Stagger delays capped (long lists do not keep animating for seconds).

## Rendering
- [ ] No re-render storms: filter change re-renders the list, not the whole screen tree
      (React Compiler on; check with React DevTools profiler if in doubt).
- [ ] Stable keys (`id`), no inline object creation in hot lists without need.
- [ ] Derived data (sorted/filtered items, score) computed once per change, not per item.
- [ ] Drawer content mounted only when open (`BottomSheetModal` unmounts on dismiss).

## Assets
- [ ] Images via `expo-image` with fixed size and `contentFit`; local assets reasonably sized (< ~300 KB).
- [ ] No large JSON parsing on every render (import once in `data/`).

## Startup
- [ ] No heavy work at module load in screens.
- [ ] No unnecessary packages (bundle size; each library must justify itself).

## Logs
- [ ] No `console.log` in hot paths; no warning flood (except silenced #2785).

## Result
- Note device/emulator, observed FPS range for: sheet drag, list entering, chart.
