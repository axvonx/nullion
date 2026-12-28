/**
 * The Landauer limit's black hole: the shape of its disk, and what the Endless finale (`singularity-orbit.ts`) and the
 * room it is in (`world3d/`) tell each other about it. The door to the Void (`void-hole.ts`) is the same disk again.
 */

export const HOLE = {
  /** The disk runs from diskIn·R to diskOut·R, tilted: its vertical extent is `tilt` of its horizontal. */
  diskIn: 1.35,
  diskOut: 3.7,
  tilt: 0.5,
  /** Idle spin, radians per second at the disk's inner edge (falls off as r^-1.5). */
  idleSpin: 0.35,
} as const;

export interface DiskParticle {
  /** 0 = inner edge, 1 = outer edge. */
  f: number;
  /** Angle at phase 0. */
  a: number;
}

/** The disk's particles, fixed so the idle and active disks are the same matter. */
export const DISK: readonly DiskParticle[] = (() => {
  let seed = 7;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 900 }, () => ({ f: Math.pow(rnd(), 1.6), a: rnd() * Math.PI * 2 }));
})();

/**
 * A particle's radius (scene px, before tilt) and angle at disk phase `phase` (Keplerian: inner turns faster). The angle
 * falls with phase, the way the finale's bodies orbit (`singularity-orbit.ts`, `a0 - t·ω`): the disk's left side then
 * turns toward the viewer, and it is the side drawn brighter (Doppler beaming).
 */
export function diskPoint(p: DiskParticle, R: number, phase: number): { r: number; a: number } {
  const r = R * (HOLE.diskIn + (HOLE.diskOut - HOLE.diskIn) * p.f);
  return { r, a: p.a - phase * Math.pow((R * HOLE.diskIn) / r, 1.5) };
}

/** Where the finale puts the cursor this frame: its centre (scene px), turn, scale and opacity. */
export interface OrbitPose {
  x: number;
  y: number;
  rot: number;
  scale: number;
  alpha: number;
}

/** Natural centre and size (scene px) → pose, or null to leave it out this frame. */
export type OrbitWarp = (key: object, x: number, y: number, w: number, h: number) => OrbitPose | null;

/** Where the hole is on screen, and its shadow's radius. */
export interface HoleSpot {
  x: number;
  y: number;
  r: number;
  /** Who draws it: a 3D `room`, which wakes its own disk (`HoleWake`), or a room's `still` picture, which can't wake. */
  by: 'room' | 'still';
}

/** What the finale asks of a 3D room's hole. */
export interface HoleWake {
  /** Radians its disk has turned beyond its idle spin. */
  spin: number;
  /** How hot it has become, 0 to 1. */
  heat: number;
  /** How far the room's things are on their way into it, 0 to 1. */
  fall: number;
}
