import type { CarModelKey, MaintenanceType } from '@/domain/types';

import * as octaviaRs from './octaviaRs';
import type { CarModel, HotspotPoint } from './types';

export type { CarModel, HotspotPoint } from './types';

/** Every model shares the same 3/4 front pose, so this map is a sensible default for any of them. */
const GENERIC_HOTSPOTS: Record<MaintenanceType, HotspotPoint> = {
  tires: { x: 0.53, y: 0.8 },
  insurance: { x: 0.4, y: 0.27 },
  brakes: { x: 0.92, y: 0.69 },
  oil: { x: 0.29, y: 0.43 },
  inspection: { x: 0.7, y: 0.19 },
};

const carModels: Record<CarModelKey, CarModel> = {
  'octavia-rs': octaviaRs,
};

export function carModelFor(key: CarModelKey): CarModel {
  return carModels[key];
}

export function hotspotFor(model: CarModel, type: MaintenanceType): HotspotPoint {
  return model.hotspots[type] ?? GENERIC_HOTSPOTS[type];
}
