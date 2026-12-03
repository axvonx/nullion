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
