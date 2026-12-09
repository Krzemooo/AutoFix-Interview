---
screen: home
status: accepted
accepted: 2026-12-09
mockups: [mockup.html, mockup-drawer.html]
images: [01-default.png, 02-drawer.png]
---

# Home: "My car"

## Purpose
- Answers: is my car OK, what is urgent, what do I do now? Private driver, one-handed, in a hurry ([brief](../../docs/product-brief.md)).
- Inspirations in [inspiration/](inspiration/); what was taken and rejected: [DECISIONS.md](DECISIONS.md).

## Data used
| Shown | Source | Format |
|---|---|---|
| Vehicle box | `vehicle.make/model/year/plate/mileageKm` | `Skoda` / `Octavia RS`, `148 200 km` |
| Car model | `vehicle.modelKey` → SVG component + hotspot map (item type → x,y in 0..1) | 3/4 front view |
| Hotspots, tiles | `maintenance[]`, `statusFor`, `sortByUrgency` | ok / soon / overdue |
| Bell counter | `attentionItems(items, ctx).length` | no badge at 0 |
| Visits | `visits[]` (date, scope, workshop), soonest first | `Fri, 18 Dec · AutoFix Warsaw` |
| Tip | `tips[]` (title, body, image key), `pickDifferentIndex` | headline + body + illustration |
| Chart | `costSeries(costs)` + total | 6 bars, whole PLN |

All values are sample data ("today" = 2026-12-09). Invented: second visit, tip illustration. Car SVG: [assets/CREDITS.md](assets/CREDITS.md).

## Layout & hierarchy
1. Car model with hotspots at the very top, on a slate-to-light gradient. No header block.
2. Vehicle box, full width: make, model, bell with the attention count in its corner, Year / Plate / Mileage in a row.
3. "Scheduled visits": horizontal row, the next visit is accent-tinted.
4. "Maintenance": 2-column tiles, most urgent first. Urgent tiles have "Done" (+ cart for parts items); OK tiles are compact.
5. Light nav docked to the bottom; centered orange "Tip" button (no ring) opens the drawer. Other tabs are visual only.
6. Drawer: grabber, tip header + close, illustration, tip text, costs chart, "Next tip".

## States & variants
- `mockup.html` → `01-default.png` (2 urgent items); `mockup-drawer.html` → `02-drawer.png`.
- Tile and hotspot variants: ok / soon / overdue. Not designed: nothing urgent (bell without badge), no visits (section hidden).

## Motion & haptics
- Enter: car, vehicle box, visits, tiles with `FadeInDown.springify()` + `motion.stagger`; hotspots pop in after the car.
- "Done": `haptics.success()`; tile turns OK and slides to its new place (`LinearTransition.springify()`), hotspot shrinks, bell count drops.
- Bell: `haptics.select()`; scrolls to Maintenance and pulses the urgent tiles once.
- Tip button: `haptics.open()`; sheet opens with eased timing (`motion.sheetDuration`, no overshoot). Closes by swipe down, backdrop tap, close button; `haptics.close()`.
- Sheet content staggers in; bars grow with `motion.spring.chart` + stagger. "Next tip": `haptics.select()`, text and illustration cross-fade.
- Pressables scale with `motion.spring.press`. Reduce motion: `ReduceMotion.System`, fades only.

## Accessibility
- Labels: "Mark winter tires as done", "Find parts: winter tires", "2 items need attention", "Winter tires: overdue", "Mechanic tip".
- Car artwork hidden from screen readers; hotspots exposed. Chart = one image with a summary label. Sheet is modal.
- Status = colour + icon + text. Touch targets >= 44x44 pt. Text contrast >= 4.5:1.

## Implementation notes
- `features/home/`: `CarHero`, `Hotspot`, `cars/octaviaRs` (SVG + hotspot map), `VehicleCard`, `VisitsRow`, `MaintenanceTile`, `BottomNav`.
- `features/insights/`: `TipSheet`, `TipSheetContent`, `TipIllustration`, `CostsChart`.
- Light only: `app.json` `userInterfaceStyle: "light"`, one colour set, no `useColorScheme`.
- Tokens: copy the `:root` blocks of both mockups into `theme/tokens.ts` (camelCase), incl. `bgTop/bgMid`, `car*`, `chartBar`, `chartAxis`.
- Gradient via `react-native-svg` `LinearGradient` (already installed), not a new dependency.
- Data: `nextVisit` → `visits[]`, add `vehicle.modelKey`, label "Insurance" (tile width). No health score.

## Acceptance criteria
- [ ] Home matches `01-default.png`: car → vehicle box → Scheduled visits → Maintenance; no header, filter or health score.
- [ ] One hotspot per maintenance item at the model's map position; soon/overdue ones are enlarged with icon + tag.
- [ ] Bell shows the count of soon + overdue items, no badge at 0; tap scrolls to Maintenance, pulses urgent tiles, one haptic.
- [ ] Tiles sorted overdue → soon → ok; only urgent tiles show "Done"; cart only on tires, oil, brakes.
- [ ] "Done" turns the tile OK, shrinks its hotspot, lowers the bell count, tiles slide to their new order; one success haptic.
- [ ] Tip button opens the sheet (`02-drawer.png`) with a spring + haptic; swipe down, backdrop and close button dismiss it + haptic.
- [ ] Every open shows a different tip than the last one; "Next tip" swaps title, body and illustration without repeating.
- [ ] Chart: 6 bars from `costSeries`, values above, current month in `accent`, zero month shows a stub; bars animate in.
- [ ] App stays light in system dark mode; components use tokens only; every pressable >= 44x44 pt with role + label.

## Open questions
- Hotspot tap: assumed no action in v1 (the bell covers it). (owner: user)
- Real Autofixer orange hex and font; SVG models for other cars. (owner: user)

## Deviations
| Date | Item | Spec says | Built | Why | Type |
|---|---|---|---|---|---|
| 2026-12-09 | Maintenance grid | mockup shows 4 tiles (no Inspection tile) | one tile per item: 5 tiles, Inspection uses the `wrench` icon, odd last tile sits alone in its row | data has 5 items and the car already shows 5 hotspots; tiles must match | minor |
| 2026-12-09 | Visits row scroll | row clipped at the left content edge (16 pt) | horizontal scroll is full-bleed; cards snap to the 16 pt inset | identical at rest; cards no longer cut off at an invisible edge while swiping | minor |
| 2026-12-09 | Motion feel | springs (`motion.spring.*`), drawer on `motion.spring.sheet`, content rises with `FadeInDown` | drawer on eased timing (out-cubic, `motion.sheetDuration` 520 ms), no overshoot; all springs near critically damped; drawer content fades only; press scale 0.98 | user asked for no jump when the drawer opens, subtle motion everywhere | minor, user decision |
