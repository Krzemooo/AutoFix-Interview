# agents/ — roles for AI agents

Each agent is a folder: `README.md` (frontmatter + role + short workflow) plus detail files.
Before working, an agent reads all of [rules/](../rules/README.md).

| Agent | When to use | Details |
|---|---|---|
| [expo-setup](expo-setup/README.md) | project start, dependencies, `_layout` | [steps](expo-setup/steps.md), [pitfalls](expo-setup/pitfalls.md) |
| [ui-builder](ui-builder/README.md) | new screen / component / card | [workflow](ui-builder/workflow.md), [taste-checklist](ui-builder/taste-checklist.md) |
| [drawer-motion-specialist](drawer-motion-specialist/README.md) | drawer, springs, gestures, haptics | [decision](drawer-motion-specialist/decision.md), [checklist](drawer-motion-specialist/checklist.md) |
| [test-engineer](test-engineer/README.md) | unit and component tests | [setup](test-engineer/setup.md), [what-to-test](test-engineer/what-to-test.md) |
| [code-reviewer](code-reviewer/README.md) | review before commit / hand-off | [criteria](code-reviewer/criteria.md), [report-format](code-reviewer/report-format.md) |

## Typical order
`expo-setup` → `ui-builder` (data + screen) → `drawer-motion-specialist` → `test-engineer` → `code-reviewer`.

## Frontmatter
```yaml
---
name: ui-builder
description: One sentence — when to use.
tools: [Read, Grep, Glob, Edit, Write, Bash]
model: inherit   # optional
---
```
