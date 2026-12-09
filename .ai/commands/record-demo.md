---
name: record-demo
description: Use to record the 30-60 s demo video of the app on the iOS simulator or Android emulator.
---

# /record-demo

## Script (30–60 s)
1. Cold-ish start: home screen entering animation (car, hotspots, vehicle card, tiles).
2. Point at the hotspots (overdue / soon / ok) and the bell; tap the bell → scroll + pulse.
3. "Done" on one urgent tile → tile turns OK and slides, hotspot shrinks, bell count drops.
4. Tip button → drawer: tip, illustration, chart bars growing; tap "Next tip" twice.
5. Close with a swipe; reopen → a different tip; close via backdrop.

## iOS simulator
```bash
xcrun simctl io booted recordVideo --codec=h264 demo-ios.mov   # Ctrl+C to stop
```
`[UNVERIFIED with Xcode 27 Device Hub]` — fall back to the Device Hub recording UI if `simctl` fails.

## Android emulator
```bash
adb shell settings put system show_touches 1        # show taps
adb shell screenrecord --time-limit 60 /sdcard/demo.mp4
adb pull /sdcard/demo.mp4 demo-android.mp4
```

## Finish
- Optional compression: `ffmpeg -i demo-ios.mov -vf scale=720:-2 -c:v libx264 -crf 28 demo.mp4`.
- Haptics are not visible in recordings — mention them in the README / video description.
- Check: length 30–60 s, no dev overlays or red boxes, no debug warnings on screen.
- Link the video in the README ([audit/deliverables.md](../audit/deliverables.md)).
