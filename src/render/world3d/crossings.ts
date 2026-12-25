import type { LayerId } from '../../core/layers';

/**
 * Ways down made for one pair of rooms (owner, 2026-12-24: the usual fall everywhere, one-offs for the big moments, only as
 * the last crossing of a fall, and going down rather than zooming in). Each is real 3D standing in the arriving room's own
 * scene, built in .lavish/fidelity/dive/ways/<room>.js, so that room's lights and materials are on it.
 */
export interface Crossing {
  id: string;
  name: string;
  pair: readonly [LayerId, LayerId];
  /** How long it takes (shortened 2026-12-25, when the reveal began to wait for the room: they were 2 to 4.4 s). */
  seconds: number;
  /** What the arriving room is asked to draw at progress t; it tells how far the old room has risen itself (`window.SP_GONE`). */
  pose(t: number): { way: { name: string; t: number } };
}

const way = (pair: readonly [LayerId, LayerId], id: string, name: string, seconds: number): Crossing => ({ id, name, pair, seconds, pose: (t) => ({ way: { name: `${pair[1]}/${id}`, t } }) });

/** One for each pair of rooms, all the owner's picks (2026-12-25 the last six). While several wait for a pick, the first of a pair plays unless another is picked in the debug viewer. */
export const CROSSINGS: readonly Crossing[] = [
  way(['application', 'runtime'], 'ledge', 'Off the edge of the square', 1.4),
  way(['runtime', 'libraries'], 'stair', 'Down the winding stair', 1.5),
  way(['libraries', 'userspace'], 'floors', 'Down through the floors', 1.6),
  way(['userspace', 'kernel'], 'shaft', 'Down the shaft, a gate below', 1.8),
  way(['kernel', 'drivers'], 'train', 'Down the gear train', 1.7),
  way(['drivers', 'firmware'], 'pins', 'Down the pins of a lock', 1.8),
  way(['firmware', 'ring-1'], 'rings', 'Down through the great rings', 2),
  way(['ring-1', 'ring-2'], 'clocks', 'Down the wall of clocks', 2.1),
  way(['ring-2', 'ring-3'], 'ice', 'Down through the stopped ice', 2.4),
];
