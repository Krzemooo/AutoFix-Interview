export type Status = 'ok' | 'soon' | 'overdue';

export type MaintenanceType = 'inspection' | 'insurance' | 'oil' | 'tires' | 'brakes';

export type CarModelKey = 'octavia-rs';

export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  mileageKm: number;
  modelKey: CarModelKey;
};

/** A deadline is either a date or a mileage; completing it reschedules by the interval. */
export type Due =
  | { kind: 'date'; dueDate: Date; intervalMonths: number }
  | { kind: 'mileage'; dueKm: number; intervalKm: number };

export type MaintenanceItem = {
  id: string;
  type: MaintenanceType;
  label: string;
  /** Shows the "Find parts" (cart) action when urgent. */
  needsParts: boolean;
} & Due;

export type Visit = {
  id: string;
  date: Date;
  scope: string;
  workshop: string;
  type: MaintenanceType | 'service';
};

export type TipImageKey = 'tire-pressure' | 'wipers' | 'battery' | 'oil';

export type Tip = { id: string; title: string; body: string; image: TipImageKey };

/** `month` is `YYYY-MM`; amounts are whole PLN. */
export type MonthlyCost = { month: string; amountPln: number };

export type CostPoint = { key: string; label: string; value: number; current: boolean };

/** Everything status logic needs; passed in, never read from globals, so functions stay pure. */
export type StatusContext = { today: Date; mileageKm: number };

export function assertNever(x: never): never {
  throw new Error(`Unhandled variant: ${JSON.stringify(x)}`);
}
