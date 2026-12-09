# local-data-json — mapper and selectors

## `data/raw.ts`
```ts
type RawBase = { id: string; type: string; label: string };
export type RawMaintenance = (RawBase & { dueDate: string }) | (RawBase & { dueKm: number });
```

## `data/index.ts`
```ts
import rawVehicle from './vehicle.json';
import type { RawMaintenance } from './raw';
import type { MaintenanceItem } from '@/domain/types';

const parseLocalDate = (s: string): Date => {
  const [y = 0, m = 1, d = 1] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

const toItem = (r: RawMaintenance): MaintenanceItem =>
  'dueKm' in r
    ? { id: r.id, label: r.label, kind: 'mileage', dueKm: r.dueKm }
    : { id: r.id, label: r.label, kind: 'date', dueDate: parseLocalDate(r.dueDate) };

const rawItems: readonly RawMaintenance[] = rawVehicle.maintenance; // shape checked by tsc
export const maintenance: readonly MaintenanceItem[] = rawItems.map(toItem);
```

## `domain/status.ts`
```ts
export const SOON_DAYS = 30;
export const SOON_KM = 1000;

export function daysUntil(due: Date, today: Date): number {
  const a = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const b = Date.UTC(due.getFullYear(), due.getMonth(), due.getDate());
  return Math.round((b - a) / 86_400_000);
}

export function statusFor(item: MaintenanceItem, ctx: { today: Date; mileageKm: number }): Status {
  const left = item.kind === 'date' ? daysUntil(item.dueDate, ctx.today) : item.dueKm - ctx.mileageKm;
  if (left < 0) return 'overdue';
  return left <= (item.kind === 'date' ? SOON_DAYS : SOON_KM) ? 'soon' : 'ok';
}
```

## `domain/selectors.ts`
- `sortByUrgency(items, ctx)` — rank `overdue 0, soon 1, ok 2`, then by remaining days/km.
- `filterItems(items, filter: 'all' | 'urgent', ctx)` — `'urgent'` keeps `soon` + `overdue`.
- `healthScore(items, ctx)` — `100 - 25 * overdue - 10 * soon`, clamped to `[0, 100]`.
- `costSeries(costs)` — `{ label: 'Jul', value: 180 }[]` for the chart; month label via `Intl.DateTimeFormat`.

All take `ctx`/data as arguments and return new arrays — no mutation, no `Date.now()`.
