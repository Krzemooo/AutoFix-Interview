# Decision: gorhom vs custom sheet

| | Plan A: `@gorhom/bottom-sheet` 5.2.14 `BottomSheetModal` | Plan B: custom (`usePanGesture` + `withSpring`) |
|---|---|---|
| Time | ~15–20 min | ~40–60 min (backdrop, safe area, velocity, a11y) |
| Motion | snaps, pan-to-close, backdrop out of the box | full control: rubber band on over-drag, haptics at threshold |
| Risk | repo stale since 2026-05; warning flood (#2785); wrong peerDeps semver (#2811); closed `BottomSheet` + backdrop blocks touches on some Androids (#2764); unreliable `onChange` (#2534) | own bugs; AI generates old RNGH 2 API |

## Default: plan A
- `BottomSheetModal` + `enableDynamicSizing` (single snap) + `BottomSheetBackdrop pressBehavior="close"`.
- The modal unmounts after closing → #2764 should not occur `[UNVERIFIED]`.
- Silence #2785 narrowly: `LogBox.ignoreLogs(['[Reanimated] Dependencies should only be used on the web'])`
  and document it in the README as a deliberate decision.

## Switch to plan B when
- crash / dead gestures in Expo Go after `npx expo install --fix`;
- touches under the sheet blocked on Android despite `BottomSheetModal`;
- ≥ 45 min left and you want to show custom motion (over-drag, haptics at close threshold).

## Plan B — assumptions
- Gesture: `usePanGesture({ onActivate, onUpdate, onDeactivate })`; `event.canceled` instead of `success`.
- Close when `translationY > 30% of height` or `velocityY > 800` → spring down with `velocity`.
- Upward over-drag damped (`translationY / 4`).
- Backdrop: `Animated.View` with opacity derived from position; a `Pressable` closes.
- Code: [skills/bottom-sheet-drawer/custom-sheet.md](../../skills/bottom-sheet-drawer/custom-sheet.md).
