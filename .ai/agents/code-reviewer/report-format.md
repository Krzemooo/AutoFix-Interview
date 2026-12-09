# code-reviewer — report format

## Severities
| Severity | Meaning | Example |
|---|---|---|
| `blocker` | breaks build, crashes, violates a task requirement | `tsc` error, `npm install` reanimated, no drawer |
| `major` | breaks rules, bug risk or weak UX | `sv.value`, logic in view, haptics in `onChange` |
| `minor` | quality, readability, consistency | magic number, non-domain name |
| `nit` | cosmetic | import order |

## Template

```md
# Review: <scope, e.g. feat(insights): costs chart>

Result: ❌ changes required | ✅ OK to merge
Checks: tsc ✅ | lint ⚠️ 2 | jest ✅ 14/14

## blocker
- `src/features/insights/CostsChart.tsx:42` — `progress.value = 1` under React Compiler.
  Fix: `progress.set(withSpring(1, motion.spring.chart))`. Rule: rules/animation-and-gestures.md

## major
- ...

## minor / nit
- ...

## Strengths
- 1–3 concrete points on what was done well.
```

## Rules
- One issue = one bullet; always `file:line`.
- The fix must be actionable without follow-up questions.
- No issues at a severity → omit the section.
- Max ~20 bullets; group the rest ("same pattern in 4 files: …").
