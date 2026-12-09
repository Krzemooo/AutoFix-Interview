import { FadeInDown, LinearTransition, ReduceMotion, ZoomIn } from 'react-native-reanimated';

import { motion } from '@/theme/tokens';

const { sheet, pop } = motion.spring;

/** Hotspots wait for the car to land before they pop in. */
const HOTSPOT_LEAD = 4;

function staggerDelay(index: number): number {
  return Math.min(index, motion.maxStaggered) * motion.stagger;
}

// Builders are created once at module load, never per render.
const CONTENT_ENTERING = Array.from({ length: motion.maxStaggered + 1 }, (_, i) =>
  FadeInDown.springify()
    .damping(sheet.damping)
    .stiffness(sheet.stiffness)
    .delay(staggerDelay(i))
    .reduceMotion(ReduceMotion.System),
);

const HOTSPOT_ENTERING = Array.from({ length: motion.maxStaggered + 1 }, (_, i) =>
  ZoomIn.springify()
    .damping(pop.damping)
    .stiffness(pop.stiffness)
    .delay(HOTSPOT_LEAD * motion.stagger + staggerDelay(i))
    .reduceMotion(ReduceMotion.System),
);

/** Staggered spring entrance for the n-th block of the screen; the delay is capped at `motion.maxStaggered`. */
export function contentEntering(index: number) {
  return CONTENT_ENTERING[Math.min(index, motion.maxStaggered)];
}

export function hotspotEntering(index: number) {
  return HOTSPOT_ENTERING[Math.min(index, motion.maxStaggered)];
}

/** "Done" re-sort: tiles slide to their new place (critically damped spring, no overshoot). */
export const tileReorder = LinearTransition.springify()
  .damping(sheet.damping)
  .stiffness(sheet.stiffness)
  .reduceMotion(ReduceMotion.System);
