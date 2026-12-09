# test-engineer — setup

> Verified on SDK 58 (jest-expo 58.0.x, jest 30, TypeScript 6) for pure `domain/`, `lib/`, `data/` tests.
> Component tests (Testing Library, Reanimated mocks) are still `[UNVERIFIED]`.

## Install
```bash
npx expo install jest-expo jest @types/jest -- -D
# add @testing-library/react-native for component tests
```
- On SDK 58 this wrote the packages to `dependencies` despite `-D`: move them to `devDependencies`
  by hand, then run `npm install` to sync the lockfile.

## `package.json`
```json
{
  "scripts": { "test": "jest" },
  "jest": {
    "preset": "jest-expo",
    "moduleNameMapper": { "^@/(.*)$": "<rootDir>/src/$1" }
  }
}
```
- `moduleNameMapper` — Jest does not know the `@/` alias from tsconfig.
- Do not put `jest --watchAll` in the `test` script (blocks CI and hooks).

## `tsconfig.json`
- TypeScript 6 no longer loads `@types/*` automatically: add `"types": ["jest"]` to `compilerOptions`,
  otherwise `tsc` cannot find `describe` / `expect` / `jest`.

## Gotchas
- `await import()` inside a test fails without `--experimental-vm-modules`. Do not re-import a module to
  change its load-time `new Date()`: export a pure function taking `today` and test that instead.

## Mocks for component tests (`jest.setup.ts`, add `"setupFiles": ["<rootDir>/jest.setup.ts"]`)
```ts
jest.mock('@/lib/haptics', () => ({
  haptics: { open: jest.fn(), close: jest.fn(), select: jest.fn(), success: jest.fn(), warning: jest.fn() },
}));
// Reanimated 4: official test helper, e.g. require('react-native-reanimated').setUpTests()
// [UNVERIFIED name and whether react-native-worklets needs a mock]
```
- Mock your own wrapper, not `expo-haptics` — tests assert "was `haptics.select` called".
- `@gorhom/bottom-sheet` in component tests: test the sheet content (`TipSheetContent`) on its own,
  without the modal.

## Running
```bash
npx jest --ci                 # everything
npx jest src/domain           # domain only
npx jest -t "pickDifferentIndex"
```
