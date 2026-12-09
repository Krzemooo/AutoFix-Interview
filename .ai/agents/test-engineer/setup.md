# test-engineer — setup

> The research did not cover testing. Everything here is `[UNVERIFIED for SDK 58]` — compare with
> docs.expo.dev → "Unit testing with Jest" and the Reanimated docs → "Testing".

## Install
```bash
npx expo install jest-expo jest @types/jest @testing-library/react-native -- -D
```

## `package.json`
```json
{
  "scripts": { "test": "jest", "typecheck": "tsc --noEmit" },
  "jest": {
    "preset": "jest-expo",
    "moduleNameMapper": { "^@/(.*)$": "<rootDir>/src/$1" },
    "setupFiles": ["<rootDir>/jest.setup.ts"]
  }
}
```
- `moduleNameMapper` — Jest does not know the `@/` alias from tsconfig.
- Do not put `jest --watchAll` in the `test` script (blocks CI and hooks).

## Mocks (`jest.setup.ts`)
```ts
jest.mock('@/lib/haptics', () => ({
  haptics: { open: jest.fn(), close: jest.fn(), settle: jest.fn(),
    select: jest.fn(), success: jest.fn(), warning: jest.fn() },
}));
// Reanimated 4: official test helper, e.g. require('react-native-reanimated').setUpTests()
// [UNVERIFIED name and whether react-native-worklets needs a mock]
```
- Mock your own wrapper, not `expo-haptics` — tests assert "was `haptics.select` called".
- `@gorhom/bottom-sheet` in component tests: test the sheet content (`InsightsSheetContent`) on its own,
  without the modal.

## Running
```bash
npx jest --ci                 # everything
npx jest src/domain           # domain only
npx jest -t "pickDifferentIndex"
```
