import { daysUntil } from '@/domain/status';

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTH_PATTERN = /^(\d{4})-(\d{2})$/;

/** `YYYY-MM-DD` as a LOCAL midnight (`new Date(string)` would be UTC midnight). */
export function parseLocalDate(value: string): Date {
  const match = DATE_PATTERN.exec(value);
  if (match === null) throw new Error(`Invalid date "${value}", expected YYYY-MM-DD`);
  const [, y, m, d] = match;
  return new Date(Number(y), Number(m) - 1, Number(d));
}

/**
 * How far the real calendar has moved since the sample data's reference date.
 * Applying it keeps the demo identical whenever it runs ("38 days ago" stays 38 days ago).
 */
export type DemoShift = { days: number; months: number };

export function demoShift(referenceDate: Date, today: Date): DemoShift {
  return {
    days: daysUntil(today, referenceDate),
    months: (today.getFullYear() - referenceDate.getFullYear()) * 12 + today.getMonth() - referenceDate.getMonth(),
  };
}

/** Local calendar arithmetic, so DST changes never move a date by a day. */
export function shiftDate(date: Date, shift: DemoShift): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + shift.days);
}

/** Shifts a `YYYY-MM` key by whole months. */
export function shiftMonth(month: string, shift: DemoShift): string {
  const match = MONTH_PATTERN.exec(month);
  if (match === null) throw new Error(`Invalid month "${month}", expected YYYY-MM`);
  const [, y, m] = match;
  const shifted = new Date(Number(y), Number(m) - 1 + shift.months, 1);
  return `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, '0')}`;
}
