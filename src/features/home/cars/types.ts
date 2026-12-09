import type { ComponentType } from 'react';

import type { MaintenanceType } from '@/domain/types';

/** Centre of a hotspot in 0..1 of the artwork box (0,0 = top-left). */
export type HotspotPoint = { x: number; y: number };

export type CarModel = {
  Artwork: ComponentType;
  /** Width / height of the artwork viewBox. */
  aspectRatio: number;
  /** Model-specific positions; missing types fall back to the generic 3/4-pose map. */
  hotspots: Partial<Record<MaintenanceType, HotspotPoint>>;
};
