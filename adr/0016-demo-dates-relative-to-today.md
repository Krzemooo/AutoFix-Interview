# 0016. Sample dates shift with today's date

- Status: Accepted
- Date: 2026-12-09

## Context
Statuses depend on today's date. With fixed dates in JSON the demo is right only on the day it was designed;
a reviewer opening it a month later would see everything overdue.

## Options
1. Fixed absolute dates: realistic JSON, demo decays over time.
2. Offsets in JSON (`dueInDays: -38`): always fresh, but the data no longer looks like real data.
3. **Absolute dates authored for a `referenceDate`, shifted at load** by the distance between today and that date
   (days for dates, months for cost months).

## Decision
Option 3. `vehicle.json` has `referenceDate: "2026-12-09"`; `data/sampleData.ts` applies the shift once when the module loads.
Dates are parsed as local dates, not UTC.

## Consequences
- The demo always shows the designed mix: tyres 38 days overdue, insurance due in 11 days, the rest OK.
- Tested for several run dates, time zones and a leap day.
- If the app stays open past midnight, statuses move by a day until the next start; acceptable for a demo.
- Real data from a backend will not need the shift.
