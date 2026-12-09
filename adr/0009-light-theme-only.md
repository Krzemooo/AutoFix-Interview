# 0009. Light theme only

- Status: Accepted
- Date: 2026-12-09

## Context
The first mockups had light and dark variants. With a 2-hour budget, two themes double the visual QA
(contrast, car artwork, chart, illustrations) and tend to leave one of them half-finished.

## Options
1. Follow the system setting, light and dark: expected by many users, twice the polish work.
2. **Always light**: one carefully tuned colour set.
3. Always dark: strong "automotive" look, but the chosen inspirations and brand direction were light.

## Decision
Option 2 (user decision). `app.json` sets `userInterfaceStyle: "light"`; `useTheme()` returns one colour set and never reads `useColorScheme()`.

## Consequences
- Simpler tokens and components; mockups and the export script use light only.
- Users with dark mode get a light app; a dark theme would be a separate, deliberate project.
- Rules, skills and checklists in `.ai/` say "light only" so agents do not add a dark theme back.
