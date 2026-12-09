# 0012. Drawer on `@gorhom/bottom-sheet`

- Status: Accepted
- Date: 2026-12-09

## Context
The drawer must open smoothly, close by gesture, backdrop tap and a close button, size itself to its content and work in Expo Go
with Reanimated 4.7.1 and Gesture Handler 3.3. The library repo has been quiet since May 2026 and has known issues
(#2785 warning flood, #2811 peer range, #2764 invisible backdrop blocking touches on some Androids).

## Options
1. **`@gorhom/bottom-sheet` 5.2.14 `BottomSheetModal`**: dynamic sizing, backdrop, pan-to-close, scroll views and accessibility handled.
2. Custom sheet on Gesture Handler 3 `usePanGesture` + Reanimated: full control, more code and more edge cases (velocity, keyboard, back button).
3. React Native `Modal`: no gesture, no sheet feel.

## Decision
Option 1, with the custom sheet documented as plan B in `.ai/skills/bottom-sheet-drawer/`. `BottomSheetModal` (not `BottomSheet`)
because it unmounts when closed. The #2785 warning is silenced with `LogBox.ignoreLogs` in `_layout.tsx`.

## Consequences
- Open, swipe, backdrop and close button all end in `onDismiss`, so the close haptic fires exactly once.
- `BottomSheetScrollView` keeps "Next tip" reachable on small screens and large text.
- Dependency risk: an unmaintained library on a fast-moving stack; plan B is ready if it breaks.
