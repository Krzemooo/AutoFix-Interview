# Hand-off

`design/<screen>/` with `status: accepted` is the source of truth for the view.
Consumers: [ui-builder](../../agents/ui-builder/README.md) (screens, cards, primitives) and
[drawer-motion-specialist](../../agents/drawer-motion-specialist/README.md) (drawer, motion, haptics).

## Before coding
1. Open `design/<screen>/SPEC.md`. `status: draft` → stop, ask the user to finish design-first.
2. View every PNG listed in `images:` (`read` them). They are the visual target.
3. Read the mockup HTML for exact values: CSS variables map 1:1 to tokens
   ([mockup-rules.md](mockup-rules.md)). Never copy raw CSS values into components.
4. Turn the acceptance criteria into your task list. Token proposals → `theme/` first.

## Reading order per role
- **ui-builder:** Layout & hierarchy → Components → States & variants → Data used → Accessibility.
- **drawer-motion-specialist:** `mockup-drawer.html` / drawer PNG → Motion & haptics → Accessibility.
- **test-engineer / code-reviewer:** Acceptance criteria → Data used (selectors to test).

## While coding
- Match structure, hierarchy, copy, and token choices. Platform-native details are fine
  (system font rendering, native sheet handle, safe-area values from `useSafeAreaInsets`).
- Do not add elements, states, or copy that are not in the spec. Need one? Report it.

## Reporting deviations
Append to `SPEC.md` "Deviations"; never change the design silently.
```md
| Date | Item | Spec says | Built | Why | Type |
|---|---|---|---|---|---|
| 2026-12-09 | Drawer handle | 36x5, --border | gorhom default | lib renders its own | minor |
```
- **Minor** (platform constraint, <= one token step, no layout change): log it and continue.
- **Major** (layout, hierarchy, removed or new element/state, different copy):
  stop, tell the user, update the mockup, preview inline, set `status: draft`, wait for re-acceptance,
  re-export PNGs.
- Spec unclear or contradicting rules → add to Open questions and ask; do not guess.

## Done
- Every acceptance criterion ticked with evidence (test name, simulator screenshot, or note).
- Simulator screenshot side by side with the PNG for each state; differences are logged deviations.
- `SPEC.md` Deviations table up to date; no unanswered Open questions.
