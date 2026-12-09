# 0010. Orange means action and "now"; status is colour + icon + text

- Status: Accepted
- Date: 2026-12-09

## Context
The brand colour is Autofixer orange. Status also needs colours (ok / soon / overdue), and orange sits close to the
"warning" range. Used everywhere, the accent loses meaning and competes with status.

## Options
1. Brand orange for everything highlighted, including warnings.
2. **Orange reserved for the primary action and "now"** (Tip button, next visit, current month in the chart);
   status in green / yellow / red, always with an icon and text.
3. Neutral UI with no brand colour: safe, but generic.

## Decision
Option 2. The bell counter uses the danger red (it reports a state, it is not an action). Buttons are solid black pills.
The orange hex (`#FF6A00`) is a placeholder until the real brand value is known.

## Consequences
- The eye finds the main action and the urgent items quickly; colour-blind users still get icon + text.
- Status colours have soft variants for pills and hotspot tags; all live in `theme/tokens.ts` (`statusColors`).
