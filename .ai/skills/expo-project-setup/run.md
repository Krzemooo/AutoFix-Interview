# expo-project-setup — run

## Start
```bash
npx expo start          # Metro + QR code
# in the terminal: i = iOS simulator, a = Android emulator, r = reload, j = debugger
npx expo start -c       # with cleared Metro cache (after installs / Babel changes)
```

## iOS
- Xcode 27 uses Device Hub instead of Simulator.app; SDK 58 CLI supports it.
- CLI installs the matching Expo Go on the simulator `[UNVERIFIED for Device Hub]`.
- Physical iPhone: Expo Go from the App Store, login required; scan the QR code.

## Android
- Start an emulator from Android Studio (Device Manager) before pressing `a`.
- `adb devices` should list it. Physical phone: Expo Go from Play Store, scan the QR code.

## Haptics
- Simulator/emulator: nothing is felt. Verify on a phone via Expo Go.

## Troubleshooting
- Red screen about Reanimated/worklets versions → `npx expo install --fix`, then `npx expo start -c`.
- Gestures do nothing → check `GestureHandlerRootView` in `_layout.tsx`.
- Node 23/25 → switch to 22 or 24 LTS.

## For the README (reviewer runs it in an emulator)
```bash
npm install
npx expo start   # then press i or a
```
