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
  /** How long it takes. */
  seconds: number;
  /** Waiting for the owner's pick: only plays when picked in the debug viewer, the usual fall until then. */
  proposed: boolean;
  /** What the arriving room is asked to draw at progress t; it tells how far the old room has risen itself (`window.SP_GONE`). */
  pose(t: number): { way: { name: string; t: number } };
}

const way = (pair: readonly [LayerId, LayerId], id: string, name: string, seconds: number, proposed = false): Crossing => ({ id, name, pair, seconds, proposed, pose: (t) => ({ way: { name: `${pair[1]}/${id}`, t } }) });

/** The way out of one room into the next that plays when nobody picked another. */
export const usualWay = (from: string | undefined, to: string | undefined): Crossing | undefined => CROSSINGS.find((c) => c.pair[0] === from && c.pair[1] === to && !c.proposed);

/** The first of each pair is what plays unless another is picked. */
export const CROSSINGS: readonly Crossing[] = [
  way(['application', 'runtime'], 'ledge', 'Off the edge of the square', 2, true),
  way(['application', 'runtime'], 'slides', 'Down the slides with the ore', 2, true),
  way(['application', 'runtime'], 'organ', 'Down the fairground organ', 2.2, true),
  way(['runtime', 'libraries'], 'stair', 'Down the winding stair', 2.1, true),
  way(['runtime', 'libraries'], 'cars', 'Down with the book cars', 2.1, true),
  way(['runtime', 'libraries'], 'oak', 'Down the hollow oak', 2.1, true),
  way(['libraries', 'userspace'], 'floors', 'Down through the floors', 2.4),
  way(['userspace', 'kernel'], 'shaft', 'Down the shaft, a gate below', 2.9),
  way(['kernel', 'drivers'], 'train', 'Down the gear train', 2.5),
  // three to pick from, the first being ours until the owner has (2026-12-24)
  way(['drivers', 'firmware'], 'pins', 'Down the pins of a lock', 2.8),
  way(['drivers', 'firmware'], 'tube', 'Down the picture tube', 2.8),
  way(['drivers', 'firmware'], 'rope', 'Down the core rope', 2.8),
  way(['firmware', 'ring-1'], 'rings', 'Down through the great rings', 3.3),
  way(['firmware', 'ring-1'], 'plain', 'Out over the plain of halls', 3.5),
  way(['firmware', 'ring-1'], 'cabinet', 'Down the cabinet of small worlds', 3.2),
  way(['ring-1', 'ring-2'], 'clocks', 'Down the wall of clocks', 3.6, true),
  way(['ring-1', 'ring-2'], 'deep', 'Down through deep time', 4.2, true),
  way(['ring-1', 'ring-2'], 'bells', 'Down the belfry', 3.6, true),
  way(['ring-2', 'ring-3'], 'ice', 'Down through the stopped ice', 4.4),
  way(['ring-2', 'ring-3'], 'well', 'Down the well, through still water', 4.4),
  way(['ring-2', 'ring-3'], 'bowls', 'Down the water clock', 4.3),
];
