import { formatDueText } from '@/domain/format';
import { attentionItems, costSeries, upcomingVisits } from '@/domain/selectors';
import { daysUntil, statusFor } from '@/domain/status';

import { toMaintenanceItem, toTip, toVisit } from './mappers';
import { loadSampleData } from './sampleData';

const RUN_DATES = [
  new Date(2026, 11, 9, 9, 0), // the reference date itself
  new Date(2027, 2, 15, 18, 30), // across a year and a DST change
  new Date(2028, 1, 29, 23, 59), // leap day, late evening
  new Date(2026, 5, 1, 7, 15), // before the reference date
];

describe.each(RUN_DATES)('sample data loaded on %s', (today) => {
  const data = loadSampleData(today);

  it('shows the mockup statuses', () => {
    const ctx = { today, mileageKm: data.vehicle.mileageKm };
    const statuses = Object.fromEntries(data.maintenance.map((item) => [item.id, statusFor(item, ctx)]));
    expect(statuses).toEqual({ tires: 'overdue', insurance: 'soon', oil: 'ok', brakes: 'ok', inspection: 'ok' });
    expect(attentionItems(data.maintenance, ctx).map((item) => item.id)).toEqual(['tires', 'insurance']);
  });

  it('keeps the mockup distances to the deadlines', () => {
    const ctx = { today, mileageKm: data.vehicle.mileageKm };
    const due = Object.fromEntries(data.maintenance.map((item) => [item.id, formatDueText(item, ctx)]));
    expect(due.tires).toMatch(/ · 38 days ago$/);
    expect(due.insurance).toMatch(/ · in 11 days$/);
    expect(due.oil).toBe('1 800 km left');
    expect(due.brakes).toBe('11 800 km left');
  });

  it('keeps both visits upcoming, the winter check first', () => {
    const upcoming = upcomingVisits(data.visits, today);
    expect(upcoming.map((visit) => visit.scope)).toEqual(['Winter check', 'Oil change']);
    expect(upcoming.map((visit) => daysUntil(visit.date, today))).toEqual([9, 34]);
  });

  it('ends the cost chart on the current month', () => {
    const series = costSeries(data.costs, today);
    expect(series.map((point) => point.value)).toEqual([180, 0, 640, 220, 1250, 310]);
    expect(series.map((point) => point.current)).toEqual([false, false, false, false, false, true]);
  });
});

describe('mappers', () => {
  const noShift = { days: 0, months: 0 };

  it('maps dueKm to a mileage deadline and dueDate to a local date deadline', () => {
    const base = { id: 'x', type: 'oil', label: 'Oil change', needsParts: true };
    expect(toMaintenanceItem({ ...base, dueKm: 150_000, intervalKm: 15_000 }, noShift)).toEqual({
      ...base,
      kind: 'mileage',
      dueKm: 150_000,
      intervalKm: 15_000,
    });
    expect(toMaintenanceItem({ ...base, dueDate: '2026-11-01', intervalMonths: 12 }, noShift)).toEqual({
      ...base,
      kind: 'date',
      dueDate: new Date(2026, 10, 1),
      intervalMonths: 12,
    });
  });

  it('rejects values outside the domain unions', () => {
    const item = { id: 'x', type: 'tyres', label: 'X', needsParts: false, dueKm: 1, intervalKm: 1 };
    expect(() => toMaintenanceItem(item, noShift)).toThrow('Unknown maintenance.type "tyres"');
    expect(() => toTip({ id: 't', title: 'T', body: 'B', image: 'tires' })).toThrow('Unknown tip.image');
    expect(() =>
      toVisit({ id: 'v', date: '2026-12-18', scope: 'S', workshop: 'W', type: 'wash' }, noShift),
    ).toThrow('Unknown visit.type');
  });
});
