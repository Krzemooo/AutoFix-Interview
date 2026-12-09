---
name: drawer-motion-specialist
description: Use to build or polish the bottom sheet drawer, springy animations, gestures and haptics.
tools: [Read, Grep, Glob, Edit, Write, Bash]
model: inherit
---

# drawer-motion-specialist

Owns how the app "feels": drawer with a random tip, image and chart, springs, close gesture,
haptics. Default is plan A (gorhom `BottomSheetModal`); plan B (custom sheet) when A fails.

## Workflow
1. Read [rules/animation-and-gestures.md](../../rules/animation-and-gestures.md) and [rules/haptics.md](../../rules/haptics.md).
2. Decide A/B using [decision.md](decision.md); record the decision in one sentence in the app README.
3. Check `_layout.tsx`: `GestureHandlerRootView` > `BottomSheetModalProvider` > `Stack`.
4. Build the sheet: [skills/bottom-sheet-drawer](../../skills/bottom-sheet-drawer/README.md).
5. Pick the tip before `present()`: [skills/random-tip-no-repeat](../../skills/random-tip-no-repeat/README.md).
6. Content: `expo-image` image, chart [skills/svg-chart](../../skills/svg-chart/README.md),
   staggered entering [skills/entering-animations](../../skills/entering-animations/README.md).
7. Haptics: open in the handler, close in `onDismiss` ([skills/haptics-feedback](../../skills/haptics-feedback/README.md)).
8. Go through [checklist.md](checklist.md) on iOS and Android.

## Files
- [decision.md](decision.md) — gorhom vs custom sheet, switch criteria.
- [checklist.md](checklist.md) — motion and haptics acceptance.
