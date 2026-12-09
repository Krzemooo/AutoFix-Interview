# expo-setup — steps

1. Check Node: `node -v` (22.13+ / 24.3+ / 26+).
2. Create the project: `npx create-expo-app@latest autofix` → SDK 58, default template.
   Repo already exists? Create in a temp dir and move files in, keeping `.ai/` and `docs/`.
3. `npm run reset-project` → leaves an empty `src/app`; delete the demo folder if the script asks.
4. Dependencies: `npx expo install @gorhom/bottom-sheet expo-haptics react-native-svg expo-image`.
   Reanimated, worklets, RNGH and safe-area are already in the default template.
5. Tests (optional): [agents/test-engineer/setup.md](../test-engineer/setup.md).
6. Root layout `src/app/_layout.tsx`:

```tsx
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
```

7. Folders: `src/{data,domain,features,components,theme,lib}` per [rules/project-structure.md](../../rules/project-structure.md).
8. Verify: `npx expo-doctor`, `npx expo install --check`, `npx tsc --noEmit`.
9. Run: `npx expo start` → `i` (iOS) / `a` (Android).
10. Commit: `chore: scaffold expo sdk 58 app`.
