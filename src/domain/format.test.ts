import {
  formatDueText,
  formatKm,
  formatNumber,
  formatPln,
  formatShortDate,
  formatVisitDate,
  shortLabel,
  statusLabel,
} from './format';
import type { MaintenanceItem, StatusContext } from './types';

const ctx: StatusContext = { today: new Date(2026, 11, 9), mileageKm: 148_200 };

const dateItem = (dueDate: Date): MaintenanceItem => ({
  id: 'tires',
  type: 'tires',
  label: 'Winter tires',
  needsParts: true,
  kind: 'date',
  dueDate,
  intervalMonths: 12,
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

describe('number formatting', () => {
  it('groups thousands with a space', () => {
    expect(formatNumber(0)).toBe('0');
    expect(formatNumber(999)).toBe('999');
    expect(formatNumber(1000)).toBe('1 000');
    expect(formatNumber(1_234_567)).toBe('1 234 567');
    expect(formatNumber(-1800)).toBe('-1 800');
  });

  it('formats mileage and money as in the mockup', () => {
    expect(formatKm(148_200)).toBe('148 200 km');
    expect(formatPln(2600)).toBe('2 600 PLN');
    expect(formatPln(1250)).toBe('1 250 PLN');
  });
});

describe('date formatting', () => {
  it('formats short and visit dates', () => {
    expect(formatShortDate(new Date(2026, 10, 1))).toBe('1 Nov');
    expect(formatVisitDate(new Date(2026, 11, 18))).toBe('Fri, 18 Dec');
    expect(formatVisitDate(new Date(2027, 0, 12))).toBe('Tue, 12 Jan');
  });
});

describe('formatDueText', () => {
  it('shows the date and how far it is for date deadlines', () => {
    expect(formatDueText(dateItem(new Date(2026, 10, 1)), ctx)).toBe('1 Nov · 38 days ago');
    expect(formatDueText(dateItem(new Date(2026, 11, 20)), ctx)).toBe('20 Dec · in 11 days');
  });

  it('uses words for today, tomorrow and yesterday', () => {
    expect(formatDueText(dateItem(new Date(2026, 11, 9)), ctx)).toBe('9 Dec · today');
    expect(formatDueText(dateItem(new Date(2026, 11, 10)), ctx)).toBe('10 Dec · tomorrow');
    expect(formatDueText(dateItem(new Date(2026, 11, 8)), ctx)).toBe('8 Dec · yesterday');
  });

  it('shows km left or km over for mileage deadlines', () => {
    expect(formatDueText(mileageItem(150_000), ctx)).toBe('1 800 km left');
    expect(formatDueText(mileageItem(160_000), ctx)).toBe('11 800 km left');
    expect(formatDueText(mileageItem(148_200), ctx)).toBe('0 km left');
    expect(formatDueText(mileageItem(147_900), ctx)).toBe('300 km over');
  });
});

describe('labels', () => {
  it('names every status', () => {
    expect([statusLabel('ok'), statusLabel('soon'), statusLabel('overdue')]).toEqual(['OK', 'Due soon', 'Overdue']);
  });

  it('gives every maintenance type a short hotspot tag', () => {
    expect(shortLabel('tires')).toBe('Tires');
    expect(shortLabel('insurance')).toBe('Insurance');
    expect(shortLabel('oil')).toBe('Oil');
    expect(shortLabel('brakes')).toBe('Brakes');
    expect(shortLabel('inspection')).toBe('Inspection');
  });
});
