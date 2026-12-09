# 0005. Design first: HTML mockups accepted before React

- Status: Accepted
- Date: 2026-12-09

## Context
"Taste and details" is the first grading criterion. Iterating on layout directly in React Native is slow
(reload, simulator, native styling quirks) and makes it tempting to keep a weak layout because code already exists.

## Options
1. **`design-first` skill**: brainstorm with the user's data and inspirations, plain HTML/CSS mockups rendered inline in the session,
   one change per round, explicit acceptance, then exported PNGs + `SPEC.md` with acceptance criteria in `design/<screen>/`.
2. Figma: better tooling, but outside the agent loop and not versioned with the code.
3. Design in code: fastest start, most expensive changes.

## Decision
Option 1. Home and the drawer went through several rounds and were accepted; the mockup CSS variables map 1:1 to `src/theme/tokens.ts`.

## Consequences
- Implementation agents had a single source of truth (`design/home/SPEC.md`, PNGs) and logged deviations there.
- Choices and rejections are kept in `design/home/DECISIONS.md`.
- Mockups are static: motion is described in text and tuned later on device ([0018](0018-subtle-motion.md)).
