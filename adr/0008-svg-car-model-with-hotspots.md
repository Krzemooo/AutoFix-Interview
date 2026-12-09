# 0008. Drawn SVG car model with status hotspots

- Status: Accepted
- Date: 2026-12-09

## Context
The car should be the hero of the screen, with components marked as needing attention. The model must change with the selected car,
and the hotspots must sit on the right parts of each model. Rights to car imagery matter.

## Options
1. Generic hand-drawn side-view sedan: free and simple, but flat and "toy-like" (tried in round 2).
2. Photo of the actual model with the background removed: realistic, but a street photo looks noisy, and licences vary.
3. Car-image API renders (e.g. imagin.studio): studio quality for any model, but the demo key watermarks images and production needs a licence.
4. **Flat SVG model in a 3/4 pose**, outline traced from a CC BY 4.0 photo, inner shapes redrawn; colours from tokens.

## Decision
Option 4. Each model is a component (`features/home/cars/octaviaRs.tsx`) exporting the artwork, its aspect ratio and a hotspot map
(item type → x, y in 0..1). A generic fallback map covers types a model does not define. Documents (insurance, inspection) sit on the windows.

## Consequences
- Hotspot positions scale with the artwork on every screen size; no photo licence issues (credit in `design/home/assets/CREDITS.md`).
- Every supported model needs its own SVG and map; who produces them for the product is an open question.
- The sample vehicle was renamed to "Skoda Octavia RS, 2020" to match the drawn model.
