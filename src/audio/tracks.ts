import type { Tune } from '#src/game/music';
import made from '#src/audio/music/tracks.json';

/** Who can play the day's tune (docs/sound.md, "Critters that play"), by their keys in the rooms. */
export const PLAYERS = { squeeze: 'squeezebox-internet', organ: 'barrel-organ-me-minix-user' } as const;
export type Player = keyof typeof PLAYERS;
export type TrackId = `${Player}-${Tune}`;

/** A note: when, how long (seconds) and how high (semitones from C4). */
export type Note = readonly [at: number, secs: number, pitch: number];
/** A phrase and the rest after it, in seconds of the track. The critter's movement follows this. */
export interface Turn {
  from: number;
  /** The first note begins, the last one ends. */
  a: number;
  b: number;
  /** A silent moment of the rest. */
  hold: number;
  to: number;
  bars: number;
  beats: readonly number[];
  melody: readonly Note[];
  back: readonly Note[];
}
/** A track as the game plays it, round and round. */
export interface Track {
  id: TrackId;
  url: string;
  secs: number;
  turns: readonly Turn[];
  /** What is cut from the recording, and where it goes: [from, secs, to]. */
  cuts: readonly (readonly [number, number, number])[];
}

const files = import.meta.glob<string>('./music/*.m4a', { query: '?url&no-inline', import: 'default', eager: true });
type Made = Record<TrackId, { lead: number; secs: number; turns: readonly Turn[] }>;
export const MADE = made as unknown as Made;

/** Seconds between two phrases, about a prompt's length (owner, 2026-12-27). */
export const REST = 20;

/** The recording with its rests made `rest` seconds long: silence goes in where it is silent. They can't be shorter than they were recorded. */
export function trackOf(player: Player, tune: Tune, rest = REST): Track {
  const id: TrackId = `${player}-${tune}`;
  const { lead, turns: raw } = MADE[id];
  const turns: Turn[] = [];
  const cuts: [number, number, number][] = [];
  let by = 0;
  let begun = 0;
  for (const t of raw) {
    const go = (v: number) => v + by;
    const notes = (l: readonly Note[]) => l.map(([at, secs, p]): Note => [go(at), secs, p]);
    const more = Math.max(0, rest - (t.to - t.b));
    cuts.push([lead + begun, t.hold - begun, begun + by]);
    begun = t.hold;
    turns.push({ from: go(t.from), a: go(t.a), b: go(t.b), hold: go(t.hold), to: go(t.to) + more, bars: t.bars, beats: t.beats.map(go), melody: notes(t.melody), back: notes(t.back) });
    by += more;
  }
  const { secs } = MADE[id];
  cuts.push([lead + begun, secs - begun, begun + by]);
  return { id, url: files[`./music/${id}.m4a`]!, secs: secs + by, turns, cuts };
}

/** The whole round as one recording that loops from end to end. */
export function laidOut(track: Track, from: AudioBuffer, make: (channels: number, length: number, rate: number) => AudioBuffer): AudioBuffer {
  const at = (secs: number) => Math.round(secs * from.sampleRate);
  const whole = make(from.numberOfChannels, at(track.secs), from.sampleRate);
  for (let c = 0; c < from.numberOfChannels; c++) {
    const src = from.getChannelData(c);
    const out = whole.getChannelData(c);
    for (const [cut, secs, to] of track.cuts) out.set(src.subarray(at(cut), Math.min(at(cut) + at(secs), at(cut) + out.length - at(to))), at(to));
  }
  return whole;
}

/** Whether a phrase is under way at `song` seconds of the round. */
export const inPhrase = (turns: readonly Turn[], song: number) => turns.some((t) => song >= t.a - 0.2 && song < t.b);
