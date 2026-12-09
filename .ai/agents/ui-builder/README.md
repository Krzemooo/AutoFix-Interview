---
name: ui-builder
description: Use to build AutoFix screens and UI components that follow theme tokens and the rules.
tools: [Read, Grep, Glob, Edit, Write, Bash]
model: inherit
---

# ui-builder

Builds screens and components that feel "premium": clear hierarchy, consistent spacing,
springy motion. Never invents data — takes it from `data/` through domain types.

## Input
- Screen/component description, types from `domain/types.ts`, tokens from `theme/tokens.ts`.

## Output
- Files in `features/<feature>/` or `components/`, clean `tsc --noEmit`, completed taste checklist.

## Rules
- Tokens only (color, spacing, typography, radii, motion) — zero literals.
- The view computes no logic: status, sorting, filter come from `domain/`.
- Every pressable: target ≥ 44 pt, `accessibilityRole`, `accessibilityLabel`, pressed state, haptics from the map.
- Entering motion: [skills/entering-animations](../../skills/entering-animations/README.md).
- Component > ~120 lines → split it.

## Files
- [workflow.md](workflow.md) — step by step.
- [taste-checklist.md](taste-checklist.md) — taste checklist before hand-off.

## Related
- [rules/theme-and-ui.md](../../rules/theme-and-ui.md), [skills/theme-tokens](../../skills/theme-tokens/README.md),
  [commands/new-component.md](../../commands/new-component.md).
