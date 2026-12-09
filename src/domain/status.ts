import { assertNever } from './types';
import type { MaintenanceItem, Status, StatusContext } from './types';

/** A date deadline within this many days (inclusive) is "due soon". */
export const SOON_DAYS = 30;
/** A mileage deadline within this many km (inclusive) is "due soon". */
export const SOON_KM = 1000;

const MS_PER_DAY = 86_400_000;

/** Whole calendar days from `today` to `due` (negative when past). Ignores time of day and DST. */
export function daysUntil(due: Date, today: Date): number {
  const from = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const to = Date.UTC(due.getFullYear(), due.getMonth(), due.getDate());
  return Math.round((to - from) / MS_PER_DAY);
}

/** What is left until the deadline in the item's own unit: days for dates, km for mileage. */
export function remaining(item: MaintenanceItem, ctx: StatusContext): number {
  switch (item.kind) {
    case 'date':
      return daysUntil(item.dueDate, ctx.today);
    case 'mileage':
      return item.dueKm - ctx.mileageKm;
    default:
      return assertNever(item);
  }
}

/** The "due soon" window in the item's own unit. */
export function soonThreshold(item: MaintenanceItem): number {
  switch (item.kind) {
    case 'date':
      return SOON_DAYS;
    case 'mileage':
      return SOON_KM;
    default:
      return assertNever(item);
  }
}

export function statusFor(item: MaintenanceItem, ctx: StatusContext): Status {
  const left = remaining(item, ctx);
  if (left < 0) return 'overdue';
  return left <= soonThreshold(item) ? 'soon' : 'ok';
}

/** `date` plus whole months, clamped to the last day of the target month (31 Jan + 1 → 28/29 Feb). */
function addMonths(date: Date, months: number): Date {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), lastDay));
}

/** Marks the item as done today: the next deadline is one interval from now. */
export function completeItem(item: MaintenanceItem, ctx: StatusContext): MaintenanceItem {
  switch (item.kind) {
    case 'date':
      return { ...item, dueDate: addMonths(ctx.today, item.intervalMonths) };
    case 'mileage':
      return { ...item, dueKm: ctx.mileageKm + item.intervalKm };
    default:
      return assertNever(item);
  }
}
