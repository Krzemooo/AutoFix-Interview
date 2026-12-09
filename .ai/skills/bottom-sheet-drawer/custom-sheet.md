# bottom-sheet-drawer — plan B (custom, RNGH 3 + Reanimated 4)

Event field names (`translationY`, `velocityY`) in v3 callbacks `[UNVERIFIED — check the RNGH 3 upgrade guide]`.

```tsx
const offset = useSharedValue(height); // height = measured sheet height (onLayout)
const close = () => offset.set(withSpring(height, motion.spring.sheet, (done) => {
  if (done) scheduleOnRN(onClosed); // onClosed → haptics.close() + unmount
}));
const pan = usePanGesture({
  onUpdate: (e) => {
    offset.set(e.translationY < 0 ? e.translationY / 4 : e.translationY); // rubber band up
  },
  onDeactivate: (e) => {
    const shouldClose = e.translationY > height * 0.3 || e.velocityY > 800;
    offset.set(withSpring(shouldClose ? height : 0, { ...motion.spring.sheet, velocity: e.velocityY }, (done) => {
      if (done && shouldClose) scheduleOnRN(onClosed);
    }));
  },
});
const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));
const backdropStyle = useAnimatedStyle(() => ({ opacity: interpolate(offset.get(), [0, height], [0.5, 0], 'clamp') }));
```

## Render
- Absolute-fill `Animated.View` backdrop (`backgroundColor: '#000'` from tokens, `backdropStyle`) with a
  `Pressable` calling `close()`.
- `<GestureDetector gesture={pan}>` around the sheet (`Animated.View`, `sheetStyle`, bottom = 0).
- Open: mount, then `offset.set(withSpring(0, motion.spring.sheet))` in an effect.
- Add `ReduceMotion.System` to spring configs.

## Extras (why plan B)
- Haptic tick when crossing the close threshold: track a shared boolean, `scheduleOnRN(haptics.select)` once.
- Android back button: `BackHandler` → `close()`.
- `accessibilityViewIsModal` on the sheet; focus the title on open.
