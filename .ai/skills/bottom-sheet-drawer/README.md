---
name: bottom-sheet-drawer
description: Use when building the drawer with a random tip, image and chart — gorhom BottomSheetModal or a custom RNGH 3 sheet.
---

# bottom-sheet-drawer

## Requirements
- Opens from a button with a spring; closes by swipe down and by backdrop tap.
- Content: random tip (no repeat in a row), image (`expo-image`), chart (SVG).
- Haptics: open (`Medium`) in the button handler, close (`Light`) in `onDismiss`.
- Safe area at the bottom; reduce motion respected.

## Prerequisites
- `_layout.tsx`: `GestureHandlerRootView` > `BottomSheetModalProvider` > `Stack`.
- Wrapper `@/lib/haptics` ([haptics-feedback](../haptics-feedback/README.md)).
- `pickDifferentIndex` ([random-tip-no-repeat](../random-tip-no-repeat/README.md)).

## Choose
- **Plan A (default):** gorhom `BottomSheetModal` → [gorhom.md](gorhom.md).
- **Plan B:** custom sheet on `usePanGesture` + `withSpring` → [custom-sheet.md](custom-sheet.md).
- Criteria: [agents/drawer-motion-specialist/decision.md](../../agents/drawer-motion-specialist/decision.md).
- Known issues: [pitfalls.md](pitfalls.md).

## Structure
```
features/insights/
  InsightsSheet.tsx          # modal/sheet, backdrop, haptics, ref API
  InsightsSheetContent.tsx   # tip + image + chart (testable without the modal)
  CostsChart.tsx
```

## Done when
- Checklist [agents/drawer-motion-specialist/checklist.md](../../agents/drawer-motion-specialist/checklist.md) passes.
- Decision (A/B) + issue #2785 note in the app README.
