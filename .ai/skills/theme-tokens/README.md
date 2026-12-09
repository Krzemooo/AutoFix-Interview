---
name: theme-tokens
description: Use when creating or extending design tokens (colors, spacing, radii, typography, motion) and the useTheme hook.
---

# theme-tokens

Token shape inspired by Ignite (`colors / spacing / typography / timing / theme`) and Bluesky ALF
(`tokens.ts`, `themes.ts`, `atoms.ts`). Take the idea, not the code or the dependencies.

## Files
```
src/theme/
  tokens.ts     # palette, spacing, radii, typography, motion (theme-independent)
  themes.ts     # the single (light) semantic color set
  useTheme.ts   # { colors, spacing, radii, typography, motion }; no useColorScheme
```

## Rules
- Two levels: raw `palette` (hue scale) → semantic `colors` (`bg`, `text`, `danger`…). Components use only semantic.
- One light color set, typed as `ColorTokens`; no dark theme (see [rules/theme-and-ui.md](../../rules/theme-and-ui.md)).
- Spacing on a 4 pt grid; typography as named variants, never ad-hoc sizes.
- Motion tokens (`motion.spring.*`, `motion.stagger`) are part of the theme → consistent feel everywhere.
- Export objects `as const`; derive types (`type SpaceKey = keyof typeof spacing`).
- Optional ALF-style atoms (`a.row`, `a.gap_md`) only if they reduce repetition; do not build a framework.
- A `Text` component with a `variant` prop is the only place reading `typography`.

## Steps
1. Copy the shape from [tokens-example.md](tokens-example.md).
2. Pick an accent that fits AutoFix (workshop / trust); check contrast ≥ 4.5:1 on `bg` and `surface`.
3. Status colors (`ok`, `warn`, `danger`) distinct in both modes and for color-blind users (+ icon).
4. Add `Text`, `Card`, `Pill` primitives on top of tokens.
5. Replace any literal in components with a token.
