import { formatMonth } from './format';
import { daysUntil, remaining, soonThreshold, statusFor } from './status';
import { assertNever } from './types';
import type { CostPoint, MaintenanceItem, MonthlyCost, Status, StatusContext, Visit } from './types';

const COST_MONTHS = 6;

function urgencyRank(status: Status): number {
  switch (status) {
    case 'overdue':
      return 0;
    case 'soon':
      return 1;
    case 'ok':
      return 2;
    default:
      return assertNever(status);
  }
}

/**
 * Overdue → soon → ok; within a group, the least remaining first. Returns a new array.
 * Days and km are not comparable, so items are ranked by how many "due soon" windows
 * (SOON_DAYS / SOON_KM) are left: 1 800 km left = 1.8, 11 days left = 0.37.
 */
export function sortByUrgency(items: readonly MaintenanceItem[], ctx: StatusContext): MaintenanceItem[] {
  return items
    .map((item) => ({
      item,
      rank: urgencyRank(statusFor(item, ctx)),
      windowsLeft: remaining(item, ctx) / soonThreshold(item),
    }))
    .sort((a, b) => a.rank - b.rank || a.windowsLeft - b.windowsLeft)
    .map(({ item }) => item);
}

/** Items that need the driver's attention (soon + overdue), most urgent first. */
export function attentionItems(items: readonly MaintenanceItem[], ctx: StatusContext): MaintenanceItem[] {
  return sortByUrgency(
    items.filter((item) => statusFor(item, ctx) !== 'ok'),
    ctx,
  );
}

/** Visits from today on, soonest first. */
export function upcomingVisits(visits: readonly Visit[], today: Date): Visit[] {
  return visits
    .filter((visit) => daysUntil(visit.date, today) >= 0)
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** The last 6 months up to the month of `today`, oldest first; months without data are 0. */
export function costSeries(costs: readonly MonthlyCost[], today: Date): CostPoint[] {
  const byMonth = new Map<string, number>();
  for (const cost of costs) byMonth.set(cost.month, (byMonth.get(cost.month) ?? 0) + cost.amountPln);

  return Array.from({ length: COST_MONTHS }, (_, i) => {
    const offset = COST_MONTHS - 1 - i;
    const month = new Date(today.getFullYear(), today.getMonth() - offset, 1);
    const key = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;
    return { key, label: formatMonth(month), value: byMonth.get(key) ?? 0, current: offset === 0 };
  });
}

export function costTotal(points: readonly CostPoint[]): number {
  return points.reduce((sum, point) => sum + point.value, 0);
}
