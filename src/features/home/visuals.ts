import type { IconName } from '@/components/Icon';
import type { MaintenanceType, Status, Visit } from '@/domain/types';

export const maintenanceIcon: Record<MaintenanceType, IconName> = {
  tires: 'tire',
  insurance: 'shield',
  oil: 'drop',
  brakes: 'disc',
  inspection: 'wrench',
};

/** Status is never colour alone: every status has its own glyph. */
export const statusIcon: Record<Status, IconName> = { ok: 'check', soon: 'clock', overdue: 'alert' };

/** Status glyphs are small, so they get a heavier stroke than regular icons (mockup: 2.75). */
export const STATUS_GLYPH_STROKE = 2.75;

/** The next visit always shows the calendar (it is an appointment); later ones show what they are for. */
export function visitIcon(type: Visit['type'], isNext: boolean): IconName {
  return isNext || type === 'service' ? 'calendar' : maintenanceIcon[type];
}

/** `#RRGGBB` token + alpha 0..1 → `#RRGGBBAA` (halo and glow tints of status colours). */
export function withAlpha(hex: string, alpha: number): string {
  const channel = Math.round(Math.min(Math.max(alpha, 0), 1) * 255);
  return `${hex}${channel.toString(16).padStart(2, '0')}`;
}
