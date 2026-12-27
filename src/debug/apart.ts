import type { DiveOptions } from '../render/world3d/dive';
import { canStandApart, roomApart } from '../render/world3d/apart';
import address from '../render/world3d/apart-worker?worker&url';
import { settings } from '../settings';

/** The rooms that the setting "3D rooms in workers" puts there. Only debug builds have this, and the worker's code with it. */
export const apart: DiveOptions['apart'] = (id, day, framing, hooks) => {
  if (settings.get().worker !== id) return undefined;
  if (!canStandApart()) {
    console.warn(`world: this browser has no 3D graphics in workers: ${id} stands in a frame`);
    return undefined;
  }
  return roomApart(id, day, framing, hooks, address);
};
