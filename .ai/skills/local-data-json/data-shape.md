# local-data-json — data shape

## `vehicle.json`
```json
{
  "vehicle": { "id": "v1", "make": "Skoda", "model": "Octavia 2.0 TDI", "year": 2018,
               "plate": "WX 12345", "mileageKm": 148200 },
  "nextVisit": { "date": "2026-12-18", "workshop": "AutoFix Warsaw", "scope": "Winter check" },
  "maintenance": [
    { "id": "inspection", "type": "inspection", "label": "Technical inspection", "dueDate": "2027-01-14" },
    { "id": "insurance", "type": "insurance", "label": "Liability insurance", "dueDate": "2026-12-20" },
    { "id": "oil", "type": "oil", "label": "Oil change", "dueKm": 150000 },
    { "id": "tires", "type": "tires", "label": "Winter tires", "dueDate": "2026-11-01" },
    { "id": "brakes", "type": "brakes", "label": "Brake pads", "dueKm": 160000 }
  ]
}
```

## `costs.json` (last 6 months, chart)
```json
[
  { "month": "2026-07", "amountPln": 180 }, { "month": "2026-08", "amountPln": 0 },
  { "month": "2026-09", "amountPln": 640 }, { "month": "2026-10", "amountPln": 220 },
  { "month": "2026-11", "amountPln": 1250 }, { "month": "2026-12", "amountPln": 310 }
]
```

## `tips.json` (random drawer tip)
```json
[
  { "id": "t1", "title": "Check tire pressure", "body": "Cold air lowers pressure by ~0.1 bar per 10 degrees C.", "image": "tires" },
  { "id": "t2", "title": "Winter wipers", "body": "Replace blades before the first frost.", "image": "wipers" }
]
```
Aim for 6–10 tips so "no repeat in a row" is visible.

## Notes
- Each maintenance item has EITHER `dueDate` OR `dueKm` → maps to `kind: 'date' | 'mileage'`.
- `type` drives the icon; `label` is the UI copy.
- Dates relative to "today" (2026-12-09) so that statuses show a mix of ok / soon / overdue.
