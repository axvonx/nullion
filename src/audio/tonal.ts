/**
 * The game's tonal map (docs/sound.md, "Tonal map"; owner 2026-12-02): the whole game is in C. The descent is in
 * C minor and falls in pitch as you go deeper, the same key as the Endless finale's score, so the finale is where the
 * game's sound was always heading. True Endless (the machine's dreams) is in C major, the key of the finale's
 * pop-out bloom. Pure: no audio nodes here.
 */

const PITCH_CLASS = { C: 0, D: 2, Eb: 3, E: 4, F: 5, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 } as const;
type Letter = keyof typeof PITCH_CLASS;

/** A note name with its octave, scientific pitch: C4 is middle C (261.63 Hz). */
export type NoteName = `${Letter}${1 | 2 | 3 | 4 | 5}`;

/** Pitch classes (semitones above C) of the two keys. */
export const C_MINOR: readonly number[] = [0, 2, 3, 5, 7, 8, 10];
export const C_MAJOR: readonly number[] = [0, 2, 4, 5, 7, 9, 11];

/** MIDI number of `note` (C4 = 60). */
export function midiOf(note: NoteName): number {
  const m = /^([A-G]b?)(\d)$/.exec(note);
  if (!m) throw new Error(`tonal: ${note} is not a note name`);
  return 12 * (Number(m[2]) + 1) + PITCH_CLASS[m[1] as Letter];
}

/** Frequency of a MIDI note, equal temperament, A4 = 440 Hz. */
export function hzOfMidi(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/** Frequency of `interval` semitones above `root`. */
export function hzOf(root: NoteName, interval = 0): number {
  return hzOfMidi(midiOf(root) + interval);
}

/** Semitones above C (0–11) of a MIDI note. */
export function pitchClass(midi: number): number {
  return ((midi % 12) + 12) % 12;
}

/**
 * The game's sound effects are in C major with a fixed home note, C5, on every layer (owner 2026-12-06, SFX lab:
 * "pick C MAJ for all the game SFX"). `sfxHz(d)` is scale degree `d` counted from C5 (0 C5, 1 D5, 4 G5, 7 C6,
 * -1 B4, -3 G4); `octave` shifts it by octaves (the climbs, chords and title sit one below).
 */
export const SFX_HOME = 72;
export function sfxHz(d: number, octave = 0): number {
  return hzOfMidi(degreeMidi(SFX_HOME, C_MAJOR, d) + 12 * octave);
}

/** MIDI number of scale degree `d` of `key` counted from `tonic` (a MIDI note in the key). */
export function degreeMidi(tonic: number, key: readonly number[], d: number): number {
  const pc = pitchClass(tonic);
  const i0 = key.indexOf(pc);
  if (i0 < 0) throw new Error(`tonal: tonic ${tonic} is not in the key`);
  const i = i0 + d;
  return tonic - pc + 12 * Math.floor(i / key.length) + key[((i % key.length) + key.length) % key.length]!;
}

/** The note of `key` nearest `hz` (Hz in, Hz out). */
export function nearestInKey(hz: number, key: readonly number[] = C_MAJOR): number {
  const m = 69 + 12 * Math.log2(hz / 440);
  let best = NaN;
  for (let c = Math.floor(m) - 2; c <= Math.ceil(m) + 2; c++) {
    if (key.includes(pitchClass(c)) && (Number.isNaN(best) || Math.abs(c - m) < Math.abs(best - m))) best = c;
  }
  return hzOfMidi(best);
}

/** C major pentatonic (C D E G A): what critter calls are tuned to. */
export const C_PENTATONIC: readonly number[] = [0, 2, 4, 7, 9];
