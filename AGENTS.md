# AutoFix: agent entry point

Expo SDK 58 / React Native / TypeScript prototype: a driver home screen. Product context: [docs/product-brief.md](docs/product-brief.md).

## Read first
1. [.ai/README.md](.ai/README.md): index of rules, agents, skills, commands, hooks, audit.
2. [.ai/rules/](.ai/rules/README.md): always apply (stack, structure, TypeScript, motion, haptics, theme, language).
3. New or changed screen: run the [design-first](.ai/skills/design-first/README.md) skill before writing React.

## Hard rules
- All text written to the repo is English (chat may be Polish). See [.ai/rules/language.md](.ai/rules/language.md).
- Install packages only with `npx expo install <pkg>`. Never plain `npm install` for native packages.
- Expo changes every SDK: check `https://docs.expo.dev/versions/v58.0.0/` or `https://docs.expo.dev/llms.txt`, not memory.
- Code in `src/`, routes only in `src/app/`. Data in JSON → mapped to domain types; views never import JSON.

## Checks before finishing
```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
npx expo install --check
```
