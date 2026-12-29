/**
 * The game's tonal map (docs/sound.md, "Tonal map"; owner 2026-12-02): the whole game is in C. Its sounds are in C major,
 * and the Endless finale's score is in C minor until it opens out. Pure: no audio nodes here.
 */

/** Pitch classes (semitones above C) of the key. */
export const C_MAJOR: readonly number[] = [0, 2, 4, 5, 7, 9, 11];

/** Frequency of a MIDI note, equal temperament, A4 = 440 Hz. */
export function hzOfMidi(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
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

/** Scale degree `d` of C major from C5, the home note of every game sound effect (docs/sound.md, "Tonal map"). */
export const N = (d: number) => sfxHz(d);
/** The same an octave down, home C4: the climb, the chords and the title. */
export const N4 = (d: number) => sfxHz(d, -1);
