import type { Drone } from '../../audio/sound';
import { hzOf, type NoteName } from '../../audio/tonal';

/** Lowest pitch a bed's upper voices may sit at: below about G2 laptop and phone speakers play nothing. */
export const AUDIBLE_HZ = 97;

/**
 * The plain bed the Endless-only and True Endless layers share: a low triangle on the root, a quiet sine one or more
 * octaves up (the first octave at or above `AUDIBLE_HZ`, so the bed is heard even when the root is subsonic), and one
 * colour voice `colour` semitones above that, the note that tells neighbouring layers apart. Keep `colour` inside the
 * layer's key (src/audio/tonal.ts; the tonal test checks it).
 */
export function plainBed(root: NoteName, colour: number): Drone[] {
  let up = 12;
  while (hzOf(root, up) < AUDIBLE_HZ) up += 12;
  return [
    { interval: 0, wave: 'triangle', filterHz: 220, gain: 0.32 },
    { interval: up, wave: 'sine', filterHz: 800, gain: 0.1 },
    { interval: up + colour, wave: 'sine', filterHz: 1000, gain: 0.05 },
  ];
}
