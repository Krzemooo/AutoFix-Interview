---
name: haptics-feedback
description: Use when adding haptic feedback — via the lib/haptics.ts wrapper mapped to app events and platforms.
---

# haptics-feedback

One wrapper, semantic methods, platform mapping inside. Components call `haptics.open()`,
never `expo-haptics` directly.

## API
| Method | When | iOS | Android `[UNVERIFIED enum names]` |
|---|---|---|---|
| `open()` | drawer/FAB open | `impactAsync(Medium)` | `AndroidHaptics.Context_Click` |
| `settle()` | sheet snap (optional) | `impactAsync(Soft)` | `AndroidHaptics.Segment_Tick` |
| `close()` | sheet `onDismiss` | `impactAsync(Light)` | `AndroidHaptics.Gesture_End` |
| `select()` | chip/segment/bar | `selectionAsync()` | `AndroidHaptics.Segment_Tick` |
| `success()` | mark done, book | `notificationAsync(Success)` | `AndroidHaptics.Confirm` |
| `warning()` | overdue on screen entry (once) | `notificationAsync(Warning)` | `AndroidHaptics.Reject` |

## Steps
1. Create `src/lib/haptics.ts` from [wrapper.md](wrapper.md).
2. Wire events per the map in [rules/haptics.md](../../rules/haptics.md).
3. `warning()` once: guard with a `useRef(false)` in the screen.
4. Mock the wrapper in Jest (see [agents/test-engineer/setup.md](../../agents/test-engineer/setup.md)).
5. Verify on a physical device; write the "no haptics in emulator" note in the README.

## Rules
- Fire-and-forget; errors are swallowed in the wrapper (haptics must never break UX).
- Never call in worklets directly — from a worklet use `scheduleOnRN(haptics.select)`.
- No haptics on every scroll/drag frame; at most one per threshold crossing.
- `performAndroidHapticsAsync` needs no `VIBRATE` permission.
