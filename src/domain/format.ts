import { daysUntil, remaining } from './status';
import { assertNever } from './types';
import type { MaintenanceItem, MaintenanceType, Status, StatusContext } from './types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/**
 * Integer with groups of three separated by a plain space ("148 200").
 * Hand-rolled because Intl grouping differs between Hermes and Node (and between locales).
 */
export function formatNumber(n: number): string {
  const rounded = Math.round(n);
  const digits = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return rounded < 0 ? `-${digits}` : digits;
}

export function formatKm(n: number): string {
  return `${formatNumber(n)} km`;
}

export function formatPln(n: number): string {
  return `${formatNumber(n)} PLN`;
}

/** Short month name of `d` ("Dec"). */
export function formatMonth(d: Date): string {
  return MONTHS[d.getMonth()] ?? '';
}

/** "1 Nov" */
export function formatShortDate(d: Date): string {
  return `${d.getDate()} ${formatMonth(d)}`;
}

/** "Fri, 18 Dec" */
export function formatVisitDate(d: Date): string {
  return `${WEEKDAYS[d.getDay()] ?? ''}, ${formatShortDate(d)}`;
}

function formatRelativeDays(days: number): string {
  if (days === 0) return 'today';
  if (days === 1) return 'tomorrow';
  if (days === -1) return 'yesterday';
  return days > 0 ? `in ${days} days` : `${-days} days ago`;
}

/** Tile caption: "1 Nov · 38 days ago", "20 Dec · in 11 days", "1 800 km left", "300 km over". */
export function formatDueText(item: MaintenanceItem, ctx: StatusContext): string {
  switch (item.kind) {
    case 'date':
      return `${formatShortDate(item.dueDate)} · ${formatRelativeDays(daysUntil(item.dueDate, ctx.today))}`;
    case 'mileage': {
      const left = remaining(item, ctx);
      return left < 0 ? `${formatKm(-left)} over` : `${formatKm(left)} left`;
    }
    default:
      return assertNever(item);
  }
}

export function statusLabel(status: Status): string {
  switch (status) {
    case 'ok':
      return 'OK';
    case 'soon':
      return 'Due soon';
    case 'overdue':
      return 'Overdue';
    default:
      return assertNever(status);
  }
}

/** One-word tag for car hotspots. */
export function shortLabel(type: MaintenanceType): string {
  switch (type) {
    case 'tires':
      return 'Tires';
    case 'insurance':
      return 'Insurance';
    case 'oil':
      return 'Oil';
    case 'brakes':
      return 'Brakes';
    case 'inspection':
      return 'Inspection';
    default:
      return assertNever(type);
  }
}
