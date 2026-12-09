import type { MaintenanceItem, MonthlyCost, Tip, Vehicle, Visit } from '@/domain/types';

import costsJson from './costs.json';
import { demoShift, parseLocalDate } from './dates';
import { toMaintenanceItem, toMonthlyCost, toTip, toVehicle, toVisit } from './mappers';
import type { RawMonthlyCost, RawTip, RawVehicleFile, RawVisit } from './raw';
import tipsJson from './tips.json';
import vehicleJson from './vehicle.json';
import visitsJson from './visits.json';

// Assignments check the JSON shapes at compile time.
const vehicleFile: RawVehicleFile = vehicleJson;
const rawVisits: readonly RawVisit[] = visitsJson;
const rawTips: readonly RawTip[] = tipsJson;
const rawCosts: readonly RawMonthlyCost[] = costsJson;

export type SampleData = {
  vehicle: Vehicle;
  maintenance: readonly MaintenanceItem[];
  visits: readonly Visit[];
  tips: readonly Tip[];
  costs: readonly MonthlyCost[];
};

/**
 * Maps the JSON to domain types, moving every sample date by the time elapsed since `referenceDate`,
 * so the demo looks like the mockup on any `today` (tires 38 days overdue, insurance in 11 days...).
 */
export function loadSampleData(today: Date): SampleData {
  const shift = demoShift(parseLocalDate(vehicleFile.referenceDate), today);
  return {
    vehicle: toVehicle(vehicleFile.vehicle),
    maintenance: vehicleFile.maintenance.map((raw) => toMaintenanceItem(raw, shift)),
    visits: rawVisits.map((raw) => toVisit(raw, shift)),
    tips: rawTips.map(toTip),
    costs: rawCosts.map((raw) => toMonthlyCost(raw, shift)),
  };
}
