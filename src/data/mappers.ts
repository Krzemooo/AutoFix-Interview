import type {
  CarModelKey,
  MaintenanceItem,
  MaintenanceType,
  MonthlyCost,
  Tip,
  TipImageKey,
  Vehicle,
  Visit,
} from '@/domain/types';

import { parseLocalDate, shiftDate, shiftMonth } from './dates';
import type { DemoShift } from './dates';
import type { RawMaintenance, RawMonthlyCost, RawTip, RawVehicle, RawVisit } from './raw';

const CAR_MODEL_KEYS: readonly CarModelKey[] = ['octavia-rs'];
const MAINTENANCE_TYPES: readonly MaintenanceType[] = ['inspection', 'insurance', 'oil', 'tires', 'brakes'];
const VISIT_TYPES: readonly Visit['type'][] = [...MAINTENANCE_TYPES, 'service'];
const TIP_IMAGE_KEYS: readonly TipImageKey[] = ['tire-pressure', 'wipers', 'battery', 'oil'];

/** Narrows a JSON string to a known union member; unknown values fail loudly at load time. */
function oneOf<T extends string>(allowed: readonly T[], value: string, field: string): T {
  const match = allowed.find((candidate) => candidate === value);
  if (match === undefined) throw new Error(`Unknown ${field} "${value}"`);
  return match;
}

export function toVehicle(raw: RawVehicle): Vehicle {
  return { ...raw, modelKey: oneOf(CAR_MODEL_KEYS, raw.modelKey, 'vehicle.modelKey') };
}

export function toMaintenanceItem(raw: RawMaintenance, shift: DemoShift): MaintenanceItem {
  const base = {
    id: raw.id,
    type: oneOf(MAINTENANCE_TYPES, raw.type, 'maintenance.type'),
    label: raw.label,
    needsParts: raw.needsParts,
  };
  return 'dueKm' in raw
    ? { ...base, kind: 'mileage', dueKm: raw.dueKm, intervalKm: raw.intervalKm }
    : {
        ...base,
        kind: 'date',
        dueDate: shiftDate(parseLocalDate(raw.dueDate), shift),
        intervalMonths: raw.intervalMonths,
      };
}

export function toVisit(raw: RawVisit, shift: DemoShift): Visit {
  return {
    ...raw,
    date: shiftDate(parseLocalDate(raw.date), shift),
    type: oneOf(VISIT_TYPES, raw.type, 'visit.type'),
  };
}

export function toTip(raw: RawTip): Tip {
  return { ...raw, image: oneOf(TIP_IMAGE_KEYS, raw.image, 'tip.image') };
}

export function toMonthlyCost(raw: RawMonthlyCost, shift: DemoShift): MonthlyCost {
  return { month: shiftMonth(raw.month, shift), amountPln: raw.amountPln };
}
