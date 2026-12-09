import { attentionItems, costSeries, costTotal, sortByUrgency, upcomingVisits } from './selectors';
import type { MaintenanceItem, MonthlyCost, StatusContext, Visit } from './types';

const today = new Date(2026, 11, 9);
const ctx: StatusContext = { today, mileageKm: 148_200 };

const dateItem = (id: string, dueDate: Date): MaintenanceItem => ({
  id,
  type: 'inspection',
  label: id,
  needsParts: false,
  kind: 'date',
  dueDate,
  intervalMonths: 12,
});

const mileageItem = (id: string, dueKm: number): MaintenanceItem => ({
  id,
  type: 'oil',
  label: id,
  needsParts: true,
  kind: 'mileage',
  dueKm,
  intervalKm: 15_000,
});

const tires = dateItem('tires', new Date(2026, 10, 1)); // 38 days overdue
const oilOver = mileageItem('oil-over', 147_900); // 300 km overdue
const insurance = dateItem('insurance', new Date(2026, 11, 20)); // soon, 11 days
const brakesSoon = mileageItem('brakes-soon', 148_700); // soon, 500 km
const oil = mileageItem('oil', 150_000); // ok, 1 800 km
const inspection = dateItem('inspection', new Date(2027, 4, 14)); // ok, 156 days
const brakes = mileageItem('brakes', 160_000); // ok, 11 800 km

const ids = (items: readonly MaintenanceItem[]): string[] => items.map((item) => item.id);

describe('sortByUrgency', () => {
  it('orders overdue, then soon, then ok, least remaining first within a group', () => {
    const sorted = sortByUrgency([brakes, inspection, insurance, oil, oilOver, brakesSoon, tires], ctx);
    expect(ids(sorted)).toEqual(['tires', 'oil-over', 'insurance', 'brakes-soon', 'oil', 'inspection', 'brakes']);
  });

  it('returns a new array and leaves the input untouched', () => {
    const input = [oil, tires];
    const sorted = sortByUrgency(input, ctx);
    expect(sorted).not.toBe(input);
    expect(ids(input)).toEqual(['oil', 'tires']);
  });
});

describe('attentionItems', () => {
  it('keeps only soon and overdue items, most urgent first', () => {
    expect(ids(attentionItems([oil, insurance, brakes, tires, inspection], ctx))).toEqual(['tires', 'insurance']);
  });

  it('is empty when everything is ok', () => {
    expect(attentionItems([oil, brakes, inspection], ctx)).toEqual([]);
  });
});

describe('upcomingVisits', () => {
  const visit = (id: string, date: Date): Visit => ({
    id,
    date,
    scope: id,
    workshop: 'AutoFix Warsaw',
    type: 'service',
  });

  it('keeps visits from today on, soonest first', () => {
    const visits = [
      visit('january', new Date(2027, 0, 12)),
      visit('yesterday', new Date(2026, 11, 8)),
      visit('later-today', new Date(2026, 11, 9, 16, 30)),
      visit('next-week', new Date(2026, 11, 18)),
    ];
    expect(upcomingVisits(visits, new Date(2026, 11, 9, 12, 0)).map((v) => v.id)).toEqual([
      'later-today',
      'next-week',
      'january',
    ]);
  });
});

describe('costSeries', () => {
  const costs: MonthlyCost[] = [
    { month: '2026-06', amountPln: 999 },
    { month: '2026-07', amountPln: 180 },
    { month: '2026-09', amountPln: 640 },
    { month: '2026-10', amountPln: 220 },
    { month: '2026-11', amountPln: 1250 },
    { month: '2026-12', amountPln: 310 },
  ];

  it('returns the last 6 months up to the current one, with zero for months without costs', () => {
    expect(costSeries(costs, today)).toEqual([
      { key: '2026-07', label: 'Jul', value: 180, current: false },
      { key: '2026-08', label: 'Aug', value: 0, current: false },
      { key: '2026-09', label: 'Sep', value: 640, current: false },
      { key: '2026-10', label: 'Oct', value: 220, current: false },
      { key: '2026-11', label: 'Nov', value: 1250, current: false },
      { key: '2026-12', label: 'Dec', value: 310, current: true },
    ]);
  });

  it('spans a year boundary', () => {
    const series = costSeries(costs, new Date(2027, 1, 3));
    expect(series.map((p) => p.key)).toEqual(['2026-09', '2026-10', '2026-11', '2026-12', '2027-01', '2027-02']);
    expect(series.map((p) => p.label)).toEqual(['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb']);
    expect(series.filter((p) => p.current).map((p) => p.key)).toEqual(['2027-02']);
  });

  it('totals the shown months only', () => {
    expect(costTotal(costSeries(costs, today))).toBe(2600);
  });
});
