import { completeItem, daysUntil, SOON_DAYS, SOON_KM, statusFor } from './status';
import type { MaintenanceItem, StatusContext } from './types';

const today = new Date(2026, 11, 9);
const ctx: StatusContext = { today, mileageKm: 148_200 };

const dateItem = (dueDate: Date, intervalMonths = 12): MaintenanceItem => ({
  id: 'insurance',
  type: 'insurance',
  label: 'Insurance',
  needsParts: false,
  kind: 'date',
  dueDate,
  intervalMonths,
});

const mileageItem = (dueKm: number): MaintenanceItem => ({
  id: 'oil',
  type: 'oil',
  label: 'Oil change',
  needsParts: true,
  kind: 'mileage',
  dueKm,
  intervalKm: 15_000,
});

const inDays = (days: number): Date => new Date(2026, 11, 9 + days);

describe('daysUntil', () => {
  it('counts calendar days and ignores the time of day', () => {
    expect(daysUntil(new Date(2026, 11, 9, 0, 0), new Date(2026, 11, 9, 23, 59))).toBe(0);
    expect(daysUntil(new Date(2026, 11, 10, 0, 1), new Date(2026, 11, 9, 23, 59))).toBe(1);
    expect(daysUntil(new Date(2026, 11, 8), today)).toBe(-1);
  });

  it('is not thrown off by daylight saving changes', () => {
    expect(daysUntil(new Date(2027, 2, 29), new Date(2027, 2, 27))).toBe(2);
    expect(daysUntil(new Date(2027, 9, 31), new Date(2027, 9, 30))).toBe(1);
  });

  it('counts across a year boundary', () => {
    expect(daysUntil(new Date(2027, 0, 12), today)).toBe(34);
  });
});

describe('statusFor with a date deadline', () => {
  it('is overdue from the day after the due date', () => {
    expect(statusFor(dateItem(inDays(-1)), ctx)).toBe('overdue');
    expect(statusFor(dateItem(inDays(-38)), ctx)).toBe('overdue');
  });

  it('is due soon on the due day', () => {
    expect(statusFor(dateItem(today), ctx)).toBe('soon');
  });

  it(`is due soon up to and including ${SOON_DAYS} days ahead, ok after that`, () => {
    expect(statusFor(dateItem(inDays(SOON_DAYS)), ctx)).toBe('soon');
    expect(statusFor(dateItem(inDays(SOON_DAYS + 1)), ctx)).toBe('ok');
  });
});

describe('statusFor with a mileage deadline', () => {
  it('is overdue once the odometer passes the due mileage', () => {
    expect(statusFor(mileageItem(ctx.mileageKm - 1), ctx)).toBe('overdue');
  });

  it('is due soon at exactly the due mileage', () => {
    expect(statusFor(mileageItem(ctx.mileageKm), ctx)).toBe('soon');
  });

  it(`is due soon up to and including ${SOON_KM} km left, ok after that`, () => {
    expect(statusFor(mileageItem(ctx.mileageKm + SOON_KM), ctx)).toBe('soon');
    expect(statusFor(mileageItem(ctx.mileageKm + SOON_KM + 1), ctx)).toBe('ok');
  });
});

describe('completeItem', () => {
  it('reschedules a date deadline one interval from today and makes it ok', () => {
    const done = completeItem(dateItem(inDays(-38)), ctx);
    expect(done).toMatchObject({ kind: 'date', dueDate: new Date(2027, 11, 9), id: 'insurance' });
    expect(statusFor(done, ctx)).toBe('ok');
  });

  it('clamps to the last day of a shorter month', () => {
    const done = completeItem(dateItem(today, 1), { ...ctx, today: new Date(2027, 0, 31) });
    expect(done).toMatchObject({ dueDate: new Date(2027, 1, 28) });
  });

  it('reschedules a mileage deadline one interval from the current mileage', () => {
    const done = completeItem(mileageItem(ctx.mileageKm - 300), ctx);
    expect(done).toMatchObject({ kind: 'mileage', dueKm: 163_200 });
    expect(statusFor(done, ctx)).toBe('ok');
  });

  it('does not mutate the original item', () => {
    const item = mileageItem(ctx.mileageKm - 300);
    completeItem(item, ctx);
    expect(item).toMatchObject({ dueKm: ctx.mileageKm - 300 });
  });
});
