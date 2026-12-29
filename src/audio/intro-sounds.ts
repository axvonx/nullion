import { unreachable } from '#src/core/enforce';
import type { SoundKit } from './voices';
import { sfxHz } from './tonal';

/**
 * The first-run intro's sounds (src/ui/intro, docs/intro.md): light striking, in C major from C5 like every game sound
 * (docs/sound.md). The player's keys are short and dry; the light coming up and opening are the two big moments. The
 * fall has no sound here: the real dive plays its own.
 */
export type IntroBeat =
  | 'key' | 'pull' | 'code' | 'enter' | 'print' | 'wipe' | 'rise' | 'land' | 'split' | 'settle' | 'over' | 'jump' | 'light' | 'up' | 'flip' | 'button' | 'press' | 'open' | 'arrive';

const N = sfxHz;
/** Degrees of C major pentatonic, walked so neighbours differ. */
const PENTA = [0, 1, 2, 4, 5];
const walk = (i: number) => PENTA[(i * 2) % 5]! + (i % 3 === 2 ? 7 : 0);
const side = (i: number) => (((i * 7) % 10) / 10 - 0.45) * 0.8;

/** The big moments keep the level they are written at; the small ones are lifted to sit with the game's own (measured). */
const BIG: ReadonlySet<IntroBeat> = new Set<IntroBeat>(['light', 'open', 'arrive']);
const LIFT = 2.4;

export function playIntroBeat(kit: SoundKit, t: number, beat: IntroBeat, i: number) {
  const lift = BIG.has(beat) ? 1 : LIFT;
  const k: Pick<SoundKit, 'voice' | 'noiseBurst'> = {
    voice: (o) => kit.voice({ ...o, gain: o.gain! * lift }),
    noiseBurst: (o) => kit.noiseBurst({ ...o, gain: o.gain! * lift }),
  };
  /** One strike of light: a grace note an octave up, the note, and a spark. */
  const ping = (d: number, { at = t, gain = 0.13, dur = 0.16, pan = 0 } = {}) => {
    k.voice({ freq: N(d + 7), at, dur: 0.035, wave: 'sine', gain: gain * 0.6, pan, attack: 0.002 });
    k.voice({ freq: N(d), at: at + 0.012, dur, wave: 'sine', gain, pan, attack: 0.004 });
    k.noiseBurst({ at, dur: 0.02, type: 'highpass', filterHz: 6000, gain: gain * 0.35, pan });
  };
  const chord = (degrees: readonly number[], at: number, roll: number, dur: number, gain: number) =>
    degrees.forEach((d, n) => k.voice({ freq: N(d), at: at + n * roll, dur, wave: 'triangle', gain, pan: (n - 1.5) * 0.3 }));
  switch (beat) {
    case 'key': return ping(walk(i), { pan: side(i) });
    case 'pull': return k.voice({ freq: N(7), toFreq: N(-7), at: t, dur: 0.5, wave: 'sine', gain: 0.09 });
    case 'code': return ping(7 + PENTA[i % 5]!, { gain: 0.055, dur: 0.09, pan: side(i) });
    case 'enter':
      k.noiseBurst({ at: t, dur: 0.06, type: 'bandpass', filterHz: 900, gain: 0.4 });
      return k.voice({ freq: N(-7), toFreq: N(-14), at: t, dur: 0.12, wave: 'triangle', gain: 0.24 });
    case 'print': return ping(4, { gain: 0.18, dur: 0.4 });
    case 'wipe':
      k.voice({ freq: N(14), toFreq: N(-14), at: t, dur: 0.22, wave: 'sine', gain: 0.1 });
      return k.noiseBurst({ at: t, dur: 0.16, type: 'bandpass', filterHz: 5000, toFilterHz: 400, gain: 0.12 });
    case 'rise': return k.voice({ freq: N(-7), toFreq: N(4), at: t, dur: 0.45, wave: 'triangle', gain: 0.13, swell: true });
    case 'land': return ping(4, { dur: 0.3 });
    case 'split': // Two threads: G5 on the left, its copy late and a little sharp on the right.
      k.voice({ freq: N(4), at: t, dur: 0.22, wave: 'sawtooth', filterHz: 1800, gain: 0.09, pan: -0.6 });
      return k.voice({ freq: N(4), at: t + 0.042, dur: 0.22, wave: 'sawtooth', filterHz: 1800, gain: 0.09, pan: 0.6, detune: 8 });
    case 'settle': return ping(-3, { gain: 0.09 });
    case 'over': return ping(walk(i), { gain: 0.055, dur: 0.07, pan: side(i) });
    case 'jump': return k.voice({ freq: N(0), toFreq: N(7), at: t, dur: 0.2, wave: 'sine', gain: 0.09 });
    case 'light':
      k.voice({ freq: N(-14), at: t, dur: 1.1, wave: 'sawtooth', filterHz: 200, toFilterHz: 2600, gain: 0.2, attack: 0.33 });
      return chord([0, 4, 7, 9], t + 0.22, 0.03, 1.1, 0.085);
    case 'up': return k.voice({ freq: N(-7), toFreq: N(0), at: t, dur: 0.2, wave: 'triangle', gain: 0.09 });
    case 'flip':
      k.voice({ freq: N(walk(i) + 7), toFreq: N(-7), at: t, dur: 0.08, wave: 'sine', gain: 0.055, pan: side(i) });
      return ping(walk(i), { at: t + 0.12, gain: 0.07, dur: 0.12, pan: side(i) });
    case 'button': return ping(2, { gain: 0.16, dur: 0.3 });
    case 'press':
      k.noiseBurst({ at: t, dur: 0.04, type: 'bandpass', filterHz: 1500, gain: 0.4 });
      k.voice({ freq: N(-7), at: t, dur: 0.09, wave: 'triangle', gain: 0.24 });
      return k.voice({ freq: N(0), at: t + 0.03, dur: 0.12, wave: 'square', filterHz: 3000, gain: 0.09 });
    case 'open':
      k.voice({ freq: N(-14), at: t, dur: 1.4, wave: 'sawtooth', filterHz: 180, toFilterHz: 3200, gain: 0.22, attack: 0.49 });
      return k.noiseBurst({ at: t, dur: 0.5, type: 'highpass', filterHz: 7000, gain: 0.05, attack: 0.15 });
    case 'arrive': return chord([0, 2, 4, 7], t, 0.07, 1.1, 0.1);
    default: return unreachable(beat, 'intro: a beat');
  }
}
