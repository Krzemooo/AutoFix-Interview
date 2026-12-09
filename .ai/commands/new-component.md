---
name: new-component
description: Use to add a new UI component (primitive or feature part) that follows tokens, a11y and motion rules.
argument-hint: <ComponentName> <features/x | components> <short purpose>
---

# /new-component $ARGUMENTS

1. Read [rules/theme-and-ui.md](../rules/theme-and-ui.md) and [rules/code-style.md](../rules/code-style.md).
2. Decide the location: domain-aware → `src/features/<feature>/`, generic → `src/components/`.
3. Check for an existing component that can be extended instead (`Grep` for similar names).
4. Create `<ComponentName>.tsx`:
   - `type <ComponentName>Props = { ... }` with domain types, named export.
   - Styles from `useTheme()` tokens only; `StyleSheet.create` at the bottom.
   - Pressable? Spring press scale, `accessibilityRole`, `accessibilityLabel`, target ≥ 44 pt, haptics via `@/lib/haptics`.
5. Handle states: empty, long text, large font, dark mode.
6. If it has logic → move it into `domain/` as a pure function and test it.
7. `npx tsc --noEmit`.
8. Go through [agents/ui-builder/taste-checklist.md](../agents/ui-builder/taste-checklist.md).
9. Commit: `feat(<scope>): add <ComponentName>`.
