# drawer-motion-specialist — acceptance checklist

Check on iOS simulator and Android emulator; haptics on a physical phone.

## Drawer
- [ ] Opens with a spring from the button; no first-frame "teleport".
- [ ] Closes: swipe down, backdrop tap, (Android) back button `[UNVERIFIED for gorhom]`.
- [ ] A fast flick closes even with a short drag (velocity).
- [ ] Content bottom sits above the home indicator (safe area).
- [ ] After closing, touches on the home screen work (Android, #2764).
- [ ] Next opening shows a DIFFERENT tip than the previous one.
- [ ] Text does not change during the animation or on re-render.

## Content
- [ ] Image (`expo-image`) has a fixed size → no layout jump; `contentFit="cover"`.
- [ ] Chart grows with a staggered spring after opening; labels readable in dark mode.
- [ ] Elements cascade in (`motion.stagger`), no jerk at the end.

## Haptics
- [ ] Open = `Medium`, close = `Light` (in `onDismiss`), bar selection = `selection`.
- [ ] No double haptic on close (gesture + backdrop).
- [ ] Android uses `performAndroidHapticsAsync`.

## Motion and performance
- [ ] Reduce motion: no overshoot or stagger, drawer still works.
- [ ] Performance Monitor: UI FPS ~60 while dragging.
- [ ] No new warnings except the silenced #2785.
