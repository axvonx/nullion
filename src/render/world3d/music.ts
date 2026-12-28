import { tuneOf, type Tune } from '../../game/music';
import type { StackMode } from '../../core/layers';
import { PLAYERS, REST, trackOf, type Player, type Track } from '../../audio/tracks';
import type { DayMusic } from './room';

/** What to play instead of the day's own (debug). */
export type MusicPick = 'day' | 'none' | `${Player}-${Tune}`;
export const MUSIC_PICKS: Readonly<Record<MusicPick, string>> = {
  day: "The day's own",
  none: 'Nobody',
  'squeeze-daisy': 'Squeezebox: Daisy Bell',
  'squeeze-idle': 'Squeezebox: Idle loop',
  'organ-daisy': 'Organ: Daisy Bell',
  'organ-idle': 'Organ: Idle loop',
};

/** The day's tune as either critter would play it: what the rooms are told, and what the sound plays, by the critter's key. */
export function musicFor(day: number, mode: StackMode, pick: MusicPick = 'day', rest = REST): { told: DayMusic; tracks: Readonly<Record<string, Track>> } | undefined {
  if (pick === 'none') return undefined;
  const [player, chosen] = pick === 'day' ? [] : (pick.split('-') as [Player, Tune]);
  const tune = chosen ?? tuneOf(day, mode);
  if (!tune) return undefined;
  const tracks = Object.fromEntries((Object.keys(PLAYERS) as Player[]).map((p) => [PLAYERS[p], trackOf(p, tune, rest)]));
  const of = <T>(f: (t: Track) => T) => Object.fromEntries(Object.entries(tracks).map(([k, t]) => [k, f(t)]));
  return { told: { turns: of((t) => t.turns), secs: of((t) => t.secs), ...(player ? { who: PLAYERS[player] } : {}) }, tracks };
}

/** Where in the tune whoever has it waits while nobody plays yet: in the rest before the first phrase. */
export function waiting(told: DayMusic, wall: number): number {
  const last = Object.values(told.turns)[0]!.at(-1)!;
  return last.hold + (wall % Math.max(0.1, last.to - last.hold - 3));
}
