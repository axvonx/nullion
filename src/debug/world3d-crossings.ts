import type { LayerId } from '../core/layers';

/**
 * Crossings made for one pair of rooms (owner, 2026-12-24: the usual fall everywhere, one-offs for the big moments, and
 * only as the last crossing of a fall; then "ideas like going underground", three layer changes with a few variants each).
 * Each is real 3D standing in the arriving room's own scene, so that room's lights and materials are on it. The ways down
 * are built in .lavish/fidelity/dive/descents.js, the gate in the kernel's scene (scenes/kernel/z6-3t.js).
 */
export interface Crossing {
  id: string;
  name: string;
  pair: readonly [LayerId, LayerId];
  /** How long it takes. */
  seconds: number;
  /** What the arriving room is asked to draw at progress t; `rise`: rows (of 301) its lens is still above the approved view. */
  pose(t: number): { rise: number; gate?: GatePose; way?: { name: string; t: number } };
  /** Rows the old room, resting on this one's top, has risen by then; a way down tells this itself (`window.SP_GONE`). */
  from?: number;
}
/** Each 0 to 1: the wheel's turn, the bolts drawn, the leaves apart, the gate's own lamps gone. */
export interface GatePose {
  turn: number;
  draw: number;
  open: number;
  out: number;
}

const part = (t: number, from: number, to: number) => Math.max(0, Math.min(1, (t - from) / (to - from)));
const smooth = (k: number) => k * k * (3 - 2 * k);

/** Under the street stands a riveted gate. The cursor rests on its wheel, the wheel turns, the bolts draw, the leaves part. */
const gate: Crossing = {
  id: 'gate',
  name: 'The gate',
  pair: ['userspace', 'kernel'],
  seconds: 1.7,
  from: 437,
  pose(t) {
    const fall = 1 - (1 - part(t, 0, 0.42)) ** 2.4;
    const open = part(t, 0.56, 0.98);
    const slam = part(t, 0.5, 0.56);
    return {
      rise: 437 - 401 * fall - 36 * smooth(part(t, 0.52, 1)) + (slam > 0 && slam < 1 ? 2 * Math.sin(slam * 9) * (1 - slam) : 0),
      gate: {
        turn: smooth(part(t, 0.3, 0.52)),
        draw: part(t, 0.44, 0.55) ** 2,
        // heavy: slow to start, then it runs
        open: open < 0.25 ? open * open * 0.9 : 0.05625 + (open - 0.25) * 0.45 + 0.60625 * ((open - 0.25) / 0.75) ** 2,
        out: part(t, 0.72, 0.95),
      },
    };
  },
};
const way = (pair: readonly [LayerId, LayerId], id: string, name: string, seconds: number): Crossing => ({ id, name, pair, seconds, pose: (t) => ({ rise: 0, way: { name: `${pair[1]}/${id}`, t } }) });

/** The first of each pair is what plays unless another is picked. */
export const CROSSINGS: readonly Crossing[] = [
  way(['libraries', 'userspace'], 'floors', 'Down through the floors', 2.4),
  way(['libraries', 'userspace'], 'sky', 'Down from the sky', 2.3),
  way(['libraries', 'userspace'], 'under', 'Under the library', 2.3),
  way(['userspace', 'kernel'], 'shaft', 'Down the shaft, a gate below', 2.9),
  way(['userspace', 'kernel'], 'ground', 'Through the ground', 2.4),
  gate,
  way(['kernel', 'drivers'], 'train', 'Down the gear train', 2.5),
  way(['kernel', 'drivers'], 'cage', 'Down in the lift cage', 2.5),
  way(['kernel', 'drivers'], 'rock', 'Through bedrock', 2.4),
];
