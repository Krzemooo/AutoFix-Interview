# Home: decision log

Brainstorm of 2026-12-09. "User" = decided by the user, "Agent" = proposed by the agent and not objected to.

## Chosen
- Sample data from the skills; Autofixer orange accent (placeholder hex `#FF6A00`). User.
- Always light: the app ignores system dark mode, one colour set. User.
- Car as the hero at the very top, directly on a slate-to-light gradient, no header block. User.
- Generated SVG model in a 3/4 pose instead of a photo; one SVG + hotspot map per car model. User.
- Components can be flagged on the car as needing attention (hotspots); documents sit on the windows. User.
- Vehicle data in one full-width box; "needs attention" is a bell with a counter in its corner. User.
- Bell tap scrolls to Maintenance and highlights the urgent tiles. User.
- Scheduled visits directly under the vehicle box. User.
- Maintenance as 2-column tiles; "Find parts" is an icon button in the tile. Agent, confirmed by user.
- Light nav docked to the bottom; Mechanic tip = centered orange button without a ring. User.
- Drawer: tip header, illustration, text, costs chart with the current month in orange, "Next tip" button. User.
- Orange = primary action and "now" (next visit, current month); status = green/yellow/red with icon + text. Agent.
- Bell badge in the danger colour: it reports a state, it is not an action. Agent.
- SVG outline traced from a CC BY 4.0 photo, inner shapes redrawn; sample car renamed "Octavia RS, 2020" to match. Agent.

## Rejected
- Dark rounded header pinned at the top (round 1 to 3): replaced by the car on a gradient.
- Health score ring: "adds nothing to readability". User.
- All/Urgent filter: five items do not need a filter. User.
- Section counters ("2 upcoming", "5 items · most urgent first"): no visual value. User.
- Car photo: street photo looked noisy; licensed studio renders were not available (demo API images are watermarked).
- Partially shown car: hotspots on the rear would fall off-screen. User chose the full car.
- Separate "Needs attention" box and the text summary on the gradient: duplicated the Maintenance tiles, hard to read. User.
- Dark theme: one polished theme instead of two average ones in a 2-hour task. User.
