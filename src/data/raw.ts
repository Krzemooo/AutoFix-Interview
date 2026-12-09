// Shapes of the JSON files. String unions arrive as `string` from JSON and are validated by the mappers.

export type RawVehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  mileageKm: number;
  modelKey: string;
};

type RawMaintenanceBase = { id: string; type: string; label: string; needsParts: boolean };

export type RawMaintenance =
  | (RawMaintenanceBase & { dueDate: string; intervalMonths: number })
  | (RawMaintenanceBase & { dueKm: number; intervalKm: number });

/** `vehicle.json`. Every date in the sample data is authored relative to `referenceDate` (`YYYY-MM-DD`). */
export type RawVehicleFile = {
  referenceDate: string;
  vehicle: RawVehicle;
  maintenance: readonly RawMaintenance[];
};

export type RawVisit = { id: string; date: string; scope: string; workshop: string; type: string };

export type RawTip = { id: string; title: string; body: string; image: string };

/** `month` is `YYYY-MM`. */
export type RawMonthlyCost = { month: string; amountPln: number };
