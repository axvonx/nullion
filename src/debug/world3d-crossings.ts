import type { LayerId } from '../core/layers';

/**
 * Ways down made for one pair of rooms (owner, 2026-12-24: the usual fall everywhere, one-offs for the big moments, only as
 * the last crossing of a fall, and going down rather than zooming in). Each is real 3D standing in the arriving room's own
 * scene, built in .lavish/fidelity/dive/ways/<room>.js, so that room's lights and materials are on it.
 */
export interface Crossing {
  id: string;
  name: string;
  pair: readonly [LayerId, LayerId];
  /** How long it takes. */
  seconds: number;
  /** What the arriving room is asked to draw at progress t; it tells how far the old room has risen itself (`window.SP_GONE`). */
  pose(t: number): { way: { name: string; t: number } };
}

const way = (pair: readonly [LayerId, LayerId], id: string, name: string, seconds: number): Crossing => ({ id, name, pair, seconds, pose: (t) => ({ way: { name: `${pair[1]}/${id}`, t } }) });

/** The first of each pair is what plays unless another is picked. */
export const CROSSINGS: readonly Crossing[] = [
  way(['libraries', 'userspace'], 'floors', 'Down through the floors', 2.4),
  way(['userspace', 'kernel'], 'shaft', 'Down the shaft, a gate below', 2.9),
  way(['kernel', 'drivers'], 'train', 'Down the gear train', 2.5),
];
