---
name: run-checks
description: Use before every commit and before hand-off to run type check, lint, tests and Expo health checks.
---

# /run-checks

Run in order; stop at the first failure, fix, rerun. Skip a step only if it is not configured, and say so.

```bash
npx tsc --noEmit             # types — must be 0 errors
npm run lint                 # template script (expo lint) [UNVERIFIED script name in SDK 58 template]
npx jest --ci                # if jest is configured
npx expo install --check     # versions match SDK 58
npx expo-doctor              # project health
```

## Report
```
tsc ✅ | lint ✅ (0 warnings) | jest ✅ 18/18 | expo install --check ✅ | expo-doctor ✅
```

## On failure
- `expo install --check` / doctor version errors → `npx expo install --fix`.
- Lint: fix, do not disable rules; a justified disable has a one-line "why" comment.
- Jest flake → find the source of nondeterminism (time, random), do not retry.

Automated version: [hooks/pre-commit-checks.sh](../hooks/pre-commit-checks.sh).
