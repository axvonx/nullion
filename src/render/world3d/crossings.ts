import type { LayerId } from '../../core/layers';

/**
 * Ways down made for one room (owner, 2026-12-24: going down rather than zooming in). A dive plays the one into every room it
 * passes (owner, 2026-12-26; until then only the last), each at the length it was made at. Each is real 3D standing in the arriving room's own
 * scene, built in .lavish/fidelity/dive/ways/<room>.js, so that room's lights and materials are on it. It belongs to the
 * room it leads into, whatever is above: Endless comes into the daily's rooms by the daily's ways.
 */
export interface Crossing {
  id: string;
  name: string;
  into: LayerId;
  /** How long it takes. */
  seconds: number;
  /** What the arriving room is asked to draw at progress t; it tells how far the old room has risen itself (`window.SP_GONE`). */
  pose(t: number): { way: { name: string; t: number } };
}

const way = (into: LayerId, id: string, name: string, seconds: number): Crossing => ({ id, name, into, seconds, pose: (t) => ({ way: { name: `${into}/${id}`, t } }) });

/**
 * All the owner's picks, each at the length it was picked at. They were cut to about half for a day, when the reveal began to
 * wait for the room; the owner, 2026-12-25: "I much prefer the longer falls that show the detail and soundwork, and our
 * compressions of them works to the detriment of the game experience". The first nine are the daily's.
 */
export const CROSSINGS: readonly Crossing[] = [
  way('runtime', 'ledge', 'Off the edge of the square', 2),
  way('libraries', 'stair', 'Down the winding stair', 2.1),
  way('userspace', 'floors', 'Down through the floors', 2.4),
  way('kernel', 'shaft', 'Down the shaft, a gate below', 2.9),
  way('drivers', 'train', 'Down the gear train', 2.5),
  way('firmware', 'pins', 'Down the pins of a lock', 2.8),
  way('ring-1', 'rings', 'Down through the great rings', 3.3),
  way('ring-2', 'clocks', 'Down the wall of clocks', 3.6),
  way('ring-3', 'ice', 'Down through the stopped ice', 4.4),
  way('browser', 'parcels', 'Down with the parcels', 3.4),
  way('application', 'window', 'The window that opens', 4.2),
  way('bytecode', 'harness', 'Down through the great loom', 3.3),
  way('jit', 'throat', "Down the furnace's throat", 3.4),
  way('linker', 'books', 'Between the closing books', 3.4),
  way('kernel-entry', 'water', 'Down with the water', 3.9),
  way('kernel-vfs', 'roots', 'Down the roots', 3.6),
  way('kernel-mm', 'hatch', 'Down the hatch', 3.5),
  way('kernel-block', 'pipes', 'Where the pipes join', 3.6),
  way('kernel-sched', 'plates', 'Down the spinning plates', 4),
  way('kernel-arch', 'trains', 'Make way', 4.2),
  way('bus-fabric', 'slices', 'In eight slices', 4.2),
  way('vmm', 'shadow', 'The shadow on the cloth', 4),
  way('ept', 'tables', 'The table under the table', 4.3),
  way('smram', 'chest', 'Past the searchlight', 4.7),
  way('me-minix-user', 'house', 'The house that is put together again', 4),
  way('me-minix-kern', 'plane', 'Down with the paper plane', 4),
  way('microcode', 'blocks', 'One block tumbles, then all', 4.1),
  way('uarch', 'chute', 'The chute that is laid as you go', 3.8),
  way('rtl', 'pen', 'The pen that builds', 4.2),
  way('cmos', 'hair', 'The charged globe', 5.4),
  way('litho', 'thread', 'The seed on a thread', 4.8),
  way('bandgap', 'through', 'The one that gets through', 4.6),
  way('landauer', 'tape', 'The burning tape', 4.4),
];
const INTO = new Map(CROSSINGS.map((c) => [c.into, c]));
/** The way down into a room, if one was made (a stack's first room has none, nor the pocket universes). */
export const crossingInto = (id: LayerId): Crossing | undefined => INTO.get(id);
