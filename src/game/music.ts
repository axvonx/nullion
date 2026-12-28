import { rng } from '../core/day';
import type { StackMode } from '../core/layers';

/**
 * Which days have a critter that plays a tune, and which tune (docs/sound.md, "Critters that play"). Who plays it depends on who is
 * about that day, which only the rooms know (`musician` in the workshop's play.js).
 */
export type Tune = 'daisy' | 'idle';

/** The Audio Driver's own days have its music only: as in the rooms (`visits` in drivers.play.js, dealt in play.js). */
const DJ_DAYS = 16;
/** So many of the other days have no music, which leaves about 85% of all days with some (owner, 2026-12-26). */
const SILENT = 0.0934;

/** The rooms' own dice (rng in ideas/lib/roll.js), first throw. */
const dice = (seed: number) => rng(seed)();
export const djDay = (day: number) => dice(day * 6151 + 17) < 1 / DJ_DAYS;
const plays = (day: number) => !djDay(day) && dice(day * 7331 + 5) >= SILENT;

/** The day's tune, if it has one: another than on the last day with music, and in Endless the day's other one. */
export function tuneOf(day: number, mode: StackMode): Tune | undefined {
  if (mode === 'true-endless' || !plays(day)) return undefined;
  let before = 0;
  for (let d = 1; d < day; d++) if (plays(d)) before++;
  return (before + (mode === 'endless' ? 1 : 0)) % 2 ? 'idle' : 'daisy';
}
