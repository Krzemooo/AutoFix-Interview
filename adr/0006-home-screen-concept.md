# 0006. Home answers "what needs attention on my car"

- Status: Accepted
- Date: 2026-12-09

## Context
The product (Autofixer, a car-parts marketplace) wants to "give the driver independence". The first screen must make sense
to a private driver with an older car, often one-handed and in a hurry, and should connect to the marketplace business.

## Options
1. **"My car: what needs attention"**: vehicle, deadlines (inspection, insurance, oil, tyres, brakes) with ok / soon / overdue,
   next workshop visits, one action per item.
2. "Next AutoFix visit": built around booking; narrow, assumes a workshop relationship.
3. "Car costs": spending and fuel charts; interesting, but does not tell the driver what to do now.

## Decision
Option 1. The costs idea moved into the drawer chart; "Find parts" on parts-related items is the marketplace hook.

## Consequences
- The screen leads to an action (Done, Find parts, visit) instead of showing data for its own sake.
- Logic needed: status per item, urgency sort, attention count.
- Real value later depends on real data (service history, VIN-based parts) and the AI layer (see README "What's next").
