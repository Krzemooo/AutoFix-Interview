# Animation and gestures

## Reanimated 4.7.1 + worklets 0.13.0
- React Compiler is on in the template → shared values only via `sv.get()` / `sv.set(v)`,
  never `sv.value`.
- Animate on the UI thread: `useAnimatedStyle` / `useAnimatedProps`. Zero per-frame `setState`.
- Animate `transform` and `opacity`; avoid animating `width`/`height`/`margin` of layout views.
- Calling JS from a worklet: `scheduleOnRN(fn, ...args)` from `react-native-worklets`
  (replaces deprecated `runOnJS`) `[UNVERIFIED in research — check worklets docs]`.
- Check docs for "Available from 4.8" — Expo Go ships 4.7.1.

## Springs
- Parameters only from tokens in `theme/tokens.ts` → `motion.spring.*` (e.g. `sheet: { damping: 32, stiffness: 256 }`),
  stagger from `motion.stagger` (50 ms). No magic numbers in components.
- Motion is subtle (user decision): springs near critically damped, zeta = damping / (2·√stiffness) ≥ 0.85,
  no visible overshoot. Press scale `motion.pressScale` (0.98). Never `withInitialValues` (breaks layout transitions).
- Drawer open/close: `withTiming` + `Easing.out(Easing.cubic)`, `motion.sheetDuration`; never a spring (no jump).
- Spring instead of `withTiming` wherever an element "has mass" (sheet, cards, bars, press scale).

```tsx
const scale = useSharedValue(1);
const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
<Pressable
  onPressIn={() => scale.set(withSpring(0.97, motion.spring.press))}
  onPressOut={() => scale.set(withSpring(1, motion.spring.press))}
>
  <Animated.View style={style}>{children}</Animated.View>
</Pressable>
```

## Gesture Handler ~3.3 (v3 hook API)
- `GestureHandlerRootView style={{ flex: 1 }}` in `src/app/_layout.tsx` — the template does NOT have it.
- New API: `usePanGesture({ onActivate, onUpdate, onDeactivate })` + `<GestureDetector gesture={pan}>`.
  `event.canceled` replaced `success`.
- AI models generate `Gesture.Pan().onStart/onEnd` (v2, legacy). Do not mix: relations between
  v2 and v3 gestures cannot be combined.
- `GestureDetector` is now a host view. Gestures on `<Svg>` elements need
  `InterceptingGestureDetector` + `VirtualGestureDetector` — put a `Pressable` over the SVG instead.
- Android: native `Modal` content needs its own `GestureHandlerRootView`.

## Reduce motion
- Layout animations: `.reduceMotion(ReduceMotion.System)`.
- Springs: `withSpring(v, { ...cfg, reduceMotion: ReduceMotion.System })`.
- Optional effects (stagger, overshoot): `useReducedMotion()` → skip or shorten.
- Mention it in the app README.

## 60 fps
- Nothing on the JS side per frame: no `console.log`, no `setState`, no large allocations in worklets.
- Create animation builders (`FadeInDown.springify()...`) outside the component or in `useMemo`.
- Measure in Expo Go: dev menu → Performance Monitor; JS FPS drops in dev mode ≠ production.
- Details: [skills/entering-animations](../skills/entering-animations/README.md),
  [skills/bottom-sheet-drawer](../skills/bottom-sheet-drawer/README.md).
