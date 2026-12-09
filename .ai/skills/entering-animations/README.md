---
name: entering-animations
description: Use when adding entering/exiting and layout animations with springs, stagger and reduce motion support.
---

# entering-animations

Reanimated 4.7.1 layout animations: `entering`, `exiting`, `layout` props on `Animated.View`.

## Rules
- Springy entrance: `FadeInDown.springify().damping(18).stiffness(180)`; `springify()` disables timing modifiers (`duration`).
- Stagger: `.delay(index * motion.stagger)`; cap the delay (e.g. first 6 items) so long lists do not lag.
- Build animation builders outside the component or in `useMemo` — not on every render.
- Always `.reduceMotion(ReduceMotion.System)`.
- List changes (filter, "mark done"): `layout={LinearTransition.springify()}` on items, `exiting={FadeOutLeft}` on removed ones.
- `withInitialValues` uses flat transform props (`{ translateY: 20 }`); `transform: [...]` form is deprecated since 4.4.
- An element with a custom `nativeID` will NOT run `entering` on the New Architecture.
- Entering runs on mount: drawer content animates every time the modal mounts on `present()` `[UNVERIFIED for gorhom]`.
- Do not combine `entering` with a manual `useAnimatedStyle` opacity on the same view — wrap in two views.
- APIs marked "Available from 4.8" are not in Expo Go — check the docs.

## Where to use (AutoFix)
- Home: hero → next visit card → maintenance cards, staggered.
- Drawer: title → image → tip text → chart (chart bars have their own spring, see svg-chart).
- Filter change: cards reorder with `LinearTransition`, removed cards exit.

## Examples
- [examples.md](examples.md)
