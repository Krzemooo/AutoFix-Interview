import { demoShift, parseLocalDate, shiftDate, shiftMonth } from './dates';

const reference = new Date(2026, 11, 9);

describe('parseLocalDate', () => {
  it('parses YYYY-MM-DD as local midnight', () => {
    const d = parseLocalDate('2026-11-01');
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes()]).toEqual([2026, 10, 1, 0, 0]);
  });

  it('rejects other formats', () => {
    expect(() => parseLocalDate('2026-11-1')).toThrow('Invalid date');
    expect(() => parseLocalDate('11/01/2026')).toThrow('Invalid date');
  });
});

describe('demoShift', () => {
  it('is zero on the reference date, whatever the time of day', () => {
    expect(demoShift(reference, new Date(2026, 11, 9, 21, 45))).toEqual({ days: 0, months: 0 });
  });

  it('counts days and calendar months since the reference date', () => {
    expect(demoShift(reference, new Date(2027, 2, 15))).toEqual({ days: 96, months: 3 });
  });

  it('goes negative before the reference date', () => {
    expect(demoShift(reference, new Date(2026, 5, 1))).toEqual({ days: -191, months: -6 });
  });
});

describe('shiftDate', () => {
  it('keeps the distance to today the same', () => {
    const today = new Date(2027, 2, 15);
    const shift = demoShift(reference, today);
    expect(shiftDate(new Date(2026, 10, 1), shift)).toEqual(new Date(2027, 1, 5)); // 38 days before today
    expect(shiftDate(new Date(2026, 11, 20), shift)).toEqual(new Date(2027, 2, 26)); // 11 days after today
  });

  it('lands on local midnight across a daylight saving change', () => {
    const shifted = shiftDate(new Date(2027, 2, 27), { days: 2, months: 0 });
    expect([shifted.getDate(), shifted.getHours()]).toEqual([29, 0]);
  });
});

describe('shiftMonth', () => {
  it('moves a month key by whole months across years', () => {
    expect(shiftMonth('2026-11', { days: 0, months: 3 })).toBe('2027-02');
    expect(shiftMonth('2026-07', { days: 0, months: -7 })).toBe('2025-12');
    expect(shiftMonth('2026-12', { days: 0, months: 0 })).toBe('2026-12');
  });

  it('rejects other formats', () => {
    expect(() => shiftMonth('2026-7', { days: 0, months: 1 })).toThrow('Invalid month');
  });
});
