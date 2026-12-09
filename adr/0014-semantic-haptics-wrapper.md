# 0014. Semantic haptics wrapper

- Status: Accepted
- Date: 2026-12-09

## Context
Haptics are graded ("at open, close and where it adds to the feel"). Calling `expo-haptics` directly in components spreads
platform differences (Android has its own `performAndroidHapticsAsync` types) and makes it easy to overuse haptics.

## Options
1. Call `expo-haptics` in each component.
2. **One wrapper `src/lib/haptics.ts` with semantic methods** mapped per platform.

## Decision
Option 2: `open` (medium impact), `close` (light impact), `select` (selection), `success` and `warning` (notifications);
Android uses `AndroidHaptics` (`Context_Click`, `Gesture_End`, `Segment_Tick`, `Confirm`, `Reject`). Errors are swallowed:
haptics are best effort and must never break the UI.

| Moment | Haptic |
|---|---|
| Drawer open / close | `open` / `close` |
| Next tip, bell, Find parts | `select` |
| Done | `success` |

## Consequences
- One place to tune the feel; components read as intent (`haptics.success()`).
- Simulators give no feedback; checking the feel needs a phone with Expo Go.
