/**
 * The Landauer Limit's black hole, shared by the world and the Endless finale so they are one object.
 *
 * The Landauer setpiece (`layers/landauer.ts`) draws it idle: the shadow, a dim event horizon and a faint grey disk
 * turning slowly. When the player reaches the limit, the finale (`singularity-orbit.ts`) activates it: the world stops
 * drawing the idle disk and the finale draws the same particles at the same place, heating up and spinning faster,
 * over a horizon that brightens. Sizes are scene px; the centre is the setpiece's `bot + 46`.
 */

export const HOLE = {
  /** Shadow radius. */
  R: 40,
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

/** Where the finale puts a world object this frame: its centre (scene px), turn, scale and opacity. */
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
  /**
   * Who draws it. `flat`: the 2D world, and the finale takes its disk over. `room`: a 3D room, which wakes its own disk
   * (`HoleWake`). `still`: a room's still picture, which can't wake.
   */
  by: 'flat' | 'room' | 'still';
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

let drawnAt: { x: number; y: number } | null = null;

/** The Landauer setpiece notes where it drew the hole this frame (scene px), so the finale lines up with it exactly. */
export function noteHoleDrawn(x: number, y: number) {
  drawnAt = { x, y };
}

/** Where the world last drew the hole (scene px), or null if it never has. */
export function holeDrawnAt(): { x: number; y: number } | null {
  return drawnAt;
}

let active = false;

/** While the finale owns the hole, the world draws only its shadow and horizon (the finale draws the disk). */
export function setHoleActive(on: boolean) {
  active = on;
}

export function holeActive(): boolean {
  return active;
}
