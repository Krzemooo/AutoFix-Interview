---
name: entering-animations
description: Use when adding entering/exiting and layout animations with springs, stagger and reduce motion support.
---

# entering-animations

Reanimated 4.7.1 layout animations: `entering`, `exiting`, `layout` props on `Animated.View`.

## Rules
- Subtle entrance: `FadeInDown.springify()` with `motion.spring.sheet` (no bounce); builder defaults only,
  no `withInitialValues` (breaks later `layout` transitions); `springify()` disables `duration`.
- Stagger: `.delay(index * motion.stagger)`; cap the delay (e.g. first 6 items) so long lists do not lag.
- Build animation builders outside the component or in `useMemo` — not on every render.
- Always `.reduceMotion(ReduceMotion.System)`.
- List changes ("mark done", re-sort): `layout={LinearTransition.springify()}` with `motion.spring.sheet` (no overshoot).
- An element with a custom `nativeID` will NOT run `entering` on the New Architecture.
- Entering runs on mount: drawer content animates every time the modal mounts on `present()` `[UNVERIFIED for gorhom]`.
- Do not combine `entering` with a manual `useAnimatedStyle` opacity on the same view — wrap in two views.
- APIs marked "Available from 4.8" are not in Expo Go — check the docs.

## Where to use (AutoFix)
- Home: hero → next visit card → maintenance cards, staggered.
- Drawer: title → image → tip text → chart (chart bars have their own spring, see svg-chart).
- "Done": tiles slide to their new order with `LinearTransition`.

## Examples
- [examples.md](examples.md)
