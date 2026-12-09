---
name: audit-motion
description: Use to audit motion, gestures and haptics of the running app and log the findings.
---

# /audit-motion

1. Read [rules/animation-and-gestures.md](../rules/animation-and-gestures.md) and [rules/haptics.md](../rules/haptics.md).
2. Static pass (code):
   - `Grep` for `\.value\b` on shared values, `expo-haptics` imports outside `lib/haptics.ts`,
     `Gesture\.` (RNGH v2 API), `withTiming` on elements that should spring, `nativeID` with `entering`.
   - Spring configs only from `motion.*`; `ReduceMotion.System` present.
3. Runtime pass (iOS simulator + Android emulator): go through
   [audit/motion-and-haptics.md](../audit/motion-and-haptics.md).
4. Turn on Reduce Motion in system settings; repeat the drawer and list flows.
5. Physical device (if available): verify each haptic moment from the map.
6. Performance Monitor while dragging the sheet and scrolling.
7. Write the result with [audit/log-template.md](../audit/log-template.md).
8. Turn findings into fixes ordered by visibility to the reviewer.
