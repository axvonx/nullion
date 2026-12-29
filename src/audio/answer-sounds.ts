import { unreachable } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import type { TierId } from '#src/core/tiers';
import { CASCADE, TEASE_AT, WOMM } from '#src/render/reaction-fx';
import { timbreFor } from './layer-sound';
import { N, N4 } from './tonal';
import type { Voices } from './voices';

/**
 * A beat of the reveal's tier-name effect that makes a sound (`nameBeat`). `i` of `n` is the beat's place in a
 * run of them (a letter of the name, a checkmark, a drop), for panning and pitch.
 */
export interface NameBeat {
  beat: 'cell' | 'tip' | 'check' | 'sag' | 'deref' | 'stamp' | 'drop-back' | 'drip' | 'jitter' | 'clash' | 'ghost' | 'comet' | 'strike';
  i: number;
  n: number;
}
/** Degrees of C, E, G, C, E: the C major chord tones the reveal's runs of notes walk (as heard in SFX lab round 8). */
const CHORD_DEGREES = [0, 2, 4, 7, 9] as const;

/** An answer: its tier's reaction and name, and the dive it earns. */
export class AnswerSounds {
  constructor(private readonly v: Voices) {}

  /**
   * The reveal's foley: one beat of its tier name's effect. src/ui/reveal/tier-name-fx.ts calls this when the beat happens,
   * so sound and picture can't drift. Light and dry, under the tier reaction; only Bit Flip's comet whooshes (owner,
   * 2026-12-06, SFX lab round 8: "full but no whooshing except for bit flip").
   */
  nameBeat(b: NameBeat) {
    const t = this.v.now();
    if (t === null) return;
    // Left to right across the name.
    const across = b.n > 1 ? -0.6 + (1.2 * b.i) / (b.n - 1) : 0;
    const tick = (at: number, gain: number, pan: number) =>
      this.v.noiseBurst({ at, dur: 0.018, type: 'highpass', filterHz: 4200, gain, pan, track: true });
    const blip = (freq: number, at: number, dur: number, gain: number, pan = 0) =>
      this.v.voice({ freq, at, dur, wave: 'square', filterHz: 4000, gain, pan, track: true });
    switch (b.beat) {
      case 'cell':
        // Off-by-one: each letter drops into its cell.
        tick(t, 0.05, across);
        break;
      case 'tip':
        // Off-by-one: C6 then D6, one step too far.
        blip(N(7), t, 0.06, 0.09, 0.3);
        blip(N(8), t + 0.09, 0.11, 0.08, 0.5);
        break;
      case 'check':
        // WOMM: a smug arpeggio, one ding per checkmark.
        this.v.voice({ freq: N(CHORD_DEGREES[b.i % 5]!), at: t, dur: 0.12, wave: 'triangle', gain: 0.08, pan: -0.5 + (b.i % 5) * 0.25, track: true });
        break;
      case 'sag':
        // WOMM: deflates as it greys, G5 down to G4.
        this.v.voice({ freq: N(4), toFreq: N(-3), at: t, dur: 0.9, wave: 'triangle', filterHz: 2200, toFilterHz: 500, gain: 0.09, track: true });
        break;
      case 'deref':
        // Null pointer: a letter dereferences to 0.
        blip(N(7), t, 0.025, 0.035, across);
        break;
      case 'stamp':
        // Null pointer: SIGSEGV slams in, a crushed C4 and a thud.
        this.v.voice({ freq: N(-7), at: t, dur: 0.16, wave: 'pulse25', filterHz: 1800, gain: 0.12, crush: true, track: true });
        this.v.thud(t, 120, 40, 0.2, 0.3, true);
        break;
      case 'drop-back':
        // Null pointer: the letters land back, a little clatter.
        for (let i = 0; i < 5; i++) tick(t + i * 0.022, 0.05, (i % 2 ? 1 : -1) * 0.4);
        break;
      case 'drip': {
        // Memory leak: a drop plips into the puddle (rising, like water).
        const f = N(CHORD_DEGREES[(b.i * 3) % 5]! + (b.i % 2 ? 0 : 7));
        this.v.voice({ freq: f, toFreq: f * 1.5, at: t, dur: 0.06, wave: 'sine', gain: 0.065, pan: Math.sin(b.i * 1.7) * 0.5, track: true });
        break;
      }
      case 'jitter':
        // Race condition: a tick on the left, its copy on the right never quite in time.
        tick(t, 0.045, -0.7);
        tick(t + [0.03, 0.055, 0.02, 0.07, 0.04][b.i % 5]!, 0.045, 0.7);
        break;
      case 'clash':
        // Race condition: G5 twice, the second copy 42 ms late and a little sharp.
        blip(N(4), t, 0.09, 0.08, -0.5);
        this.v.voice({ freq: N(4), at: t + 0.042, dur: 0.09, wave: 'square', filterHz: 3200, gain: 0.08, pan: 0.5, detune: 8, track: true });
        this.v.noiseBurst({ at: t, dur: 0.12, type: 'highpass', filterHz: 3000, gain: 0.05, track: true });
        break;
      case 'ghost':
        // Heisenbug: a faint high note on a ghost's step; some never play (look, and it's gone).
        if (Math.random() < 0.4) break;
        this.v.voice({ freq: N(CHORD_DEGREES[Math.floor(Math.random() * 5)]! + 7), at: t, dur: 0.08, wave: 'sine', gain: 0.04, pan: Math.random() * 1.6 - 0.8, track: true });
        break;
      case 'comet':
        // Bit Flip: the comet's whoosh as it flies in.
        this.v.noiseBurst({ at: t, dur: 0.6, type: 'bandpass', filterHz: 900, toFilterHz: 6000, q: 2, gain: 0.07, attack: 0.4, pan: -0.6, toPan: 0, track: true });
        break;
      case 'strike':
        // Bit Flip: a bright crushed C6 + G6 as it strikes and inverts, then its ten 0s (C6) and 1s (C7).
        this.v.voice({ freq: N(7), at: t, dur: 0.22, wave: 'square', filterHz: 5000, gain: 0.09, crush: true, track: true });
        this.v.voice({ freq: N(11), at: t, dur: 0.22, wave: 'square', filterHz: 5000, gain: 0.06, crush: true, track: true });
        for (let i = 0; i < 10; i++) blip(N(i % 2 ? 14 : 7), t + 0.02 + i * 0.045, 0.035, 0.035, Math.cos((i / 10) * Math.PI * 2) * 0.7);
        break;
      default:
        unreachable(b.beat, 'sound: a beat of a tier name');
    }
  }

  /** Plays right when a dive actually starts moving (synced with cursor plunge & speedlines). */
  dive(frames: number, tier: TierId, layer: LayerId, durMs: number) {
    const t = this.v.now();
    if (t === null) return;
    const dur = Math.min(1.4, Math.max(0.22, durMs / 1000));
    if (tier === 'womm' || frames <= 1) {
      this.v.voice({ freq: N(-9), toFreq: N(-12), at: t, dur: Math.min(0.28, dur), wave: 'triangle', filterHz: 1100, gain: 0.24 });
      return;
    }
    const big = frames >= 5;
    this.v.noiseBurst({
      at: t,
      dur: dur * 0.85,
      type: 'bandpass',
      filterHz: big ? 2400 : 1400,
      toFilterHz: big ? 240 : 320,
      q: big ? 2.2 : 1.4,
      gain: big ? 0.36 : 0.22,
      attack: 0.04,
      crush: big,
    });
    const tm = timbreFor(layer);
    this.v.voice({
      freq: big ? N(-9) : N(-10),
      toFreq: big ? N(-21) : N(-16),
      at: t,
      dur: dur * 0.9,
      wave: tm.wave,
      filterHz: big ? 1600 : 900,
      toFilterHz: 180,
      gain: big ? 0.32 : 0.2,
    });
  }

  /** Landing sound after a dive: tiny anticlimactic plink for +1 / WOMM, heavy sub-boom + FM chime for big dives. */
  land(frames: number, tier: TierId, layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    if (tier === 'womm' || frames <= 1) {
      this.v.layered({ freq: N(-9), toFreq: N(-11), at: t, dur: 0.1, tm, gain: 0.26, click: true });
    } else if (frames >= 5) {
      this.v.thud(t, frames >= 10 ? 180 : 150, 40, frames >= 10 ? 0.34 : 0.24, frames >= 10 ? 0.6 : 0.48);
      this.v.layered({ freq: frames >= 10 ? N(4) : N(1), at: t + 0.015, dur: 0.24, tm, gain: 0.34, sub: true });
      this.v.fmVoice({ carrierHz: frames >= 10 ? N(4) : N(1), modRatio: 2, modIndex: 180, at: t + 0.015, dur: 0.26, gain: 0.2 });
    } else {
      this.v.thud(t, 130, 58, 0.16, 0.34);
      this.v.layered({ freq: N(-4), toFreq: N(-7), at: t, dur: 0.14, tm, gain: 0.28 });
    }
  }

  /** Crisp FM crystalline shimmer when the cursor mutates into a new layer's form. */
  morph(layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    this.v.noiseBurst({ at: t, dur: 0.03, type: 'highpass', filterHz: 3200, gain: 0.2 });
    this.v.fmVoice({ carrierHz: N(1), toCarrierHz: N(5), modRatio: 3.5, modIndex: 220, at: t, dur: 0.14, gain: 0.22 * tm.gainScale });
  }

  /** The answer's tier, in time with its reaction on screen (src/render/reaction-fx.ts). */
  tier(tier: TierId, layer: LayerId) {
    this.v.stopReactions();
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);

    switch (tier) {
      case 'off-by-one': {
        // A half step slip down, on C major's own half step: F4 → E4.
        this.v.layered({ freq: N(-4), at: t, dur: 0.11, tm, gain: 0.34, click: true, pan: -0.25, track: true });
        this.v.layered({ freq: N(-5), at: t + 0.11, dur: 0.18, tm, gain: 0.3, sub: true, pan: 0.25, track: true });
        break;
      }
      case 'npe': {
        // Bit-crushed glitch crunch + downward void sweep + heavy sub-thud
        this.v.noiseBurst({ at: t, dur: 0.045, type: 'highpass', filterHz: 2800, gain: 0.34, crush: true, track: true });
        this.v.voice({ freq: N(1), toFreq: N(-21), at: t, dur: 0.28, wave: 'pulse25', filterHz: 2600, toFilterHz: 180, q: 3, gain: 0.38, crush: true, track: true });
        this.v.thud(t + 0.22, 130, 38, 0.24, 0.54, true);
        this.v.noiseBurst({ at: t + 0.22, dur: 0.12, type: 'bandpass', filterHz: 320, gain: 0.28, track: true });
        break;
      }
      case 'leak': {
        // 4 cascading echoes drifting across the stereo field (-0.7 → +0.7) with volume swells!
        const pans = [-0.7, -0.22, 0.26, 0.72];
        [0, 0.16, 0.34, 0.54].forEach((dt, i) => {
          // Drips down the scale from D5, each sagging 3% as it falls.
          const f = N(1 - i);
          const pan = pans[i]!;
          this.v.layered({
            freq: f,
            toFreq: f * 0.97,
            at: t + dt,
            dur: 0.22,
            tm,
            gain: 0.38 - i * 0.065,
            sub: i === 0,
            click: i === 0,
            pan,
            toPan: Math.min(0.9, pan + 0.18),
            swell: i > 0,
            track: true,
          });
          this.v.fmVoice({
            carrierHz: f * 2,
            modRatio: 1.5,
            modIndex: 140 - i * 25,
            at: t + dt,
            dur: 0.18,
            gain: 0.14 - i * 0.025,
            pan,
            swell: i > 0,
            track: true,
          });
        });
        break;
      }
      case 'race': {
        // Two competing FM + pulse voices hard-panned left (-0.75) and right (+0.75), surging in volume as they pass each other!
        // G4 C5 E5 D5, the second copy half a semitone sharp and 42 ms late.
        const motif = [N(-3), N(0), N(2), N(1)];
        motif.forEach((f, i) => {
          const atA = t + i * 0.095;
          const atB = atA + 0.042;
          const surgeA = i % 2 === 0 ? 0.36 : 0.22;
          const surgeB = i % 2 === 0 ? 0.22 : 0.36;
          this.v.fmVoice({ carrierHz: f, modRatio: 2.75, modIndex: 280, at: atA, dur: 0.12, gain: surgeA, pan: -0.75, toPan: 0.25, swell: true, track: true });
          this.v.fmVoice({ carrierHz: f, detune: 51, modRatio: 3.1, modIndex: 310, at: atB, dur: 0.12, gain: surgeB, pan: 0.75, toPan: -0.25, swell: true, track: true });
          this.v.voice({ freq: f, at: atA, dur: 0.1, wave: 'pulse25', filterHz: 3000, gain: surgeA * 0.75, pan: -0.65, track: true });
          this.v.voice({ freq: f, detune: 51, at: atB, dur: 0.1, wave: 'pulse12', filterHz: 2600, gain: surgeB * 0.75, pan: 0.65, track: true });
        });
        this.v.thud(t, 150, 70, 0.18, 0.36, true);
        break;
      }
      case 'heisenbug': {
        // Glassy FM shimmer cloud sweeping across the stereo field (-0.75 → +0.75) with matching volume swell peaking at TEASE_AT!
        const swellAt = t + TEASE_AT / 1000;
        this.v.fmVoice({ carrierHz: N(-2), toCarrierHz: N(2), modRatio: 2.41, modIndex: 260, at: t, dur: 0.62, gain: 0.3, swell: true, pan: -0.75, toPan: 0.75, track: true });
        this.v.fmVoice({ carrierHz: N(2), toCarrierHz: N(6), modRatio: 1.41, modIndex: 220, at: t + 0.08, dur: 0.64, gain: 0.24, swell: true, pan: 0.75, toPan: -0.75, track: true });
        this.v.noiseBurst({ at: swellAt, dur: 0.5, type: 'bandpass', filterHz: 2800, toFilterHz: 700, q: 3.5, gain: 0.26, attack: 0.12, pan: -0.6, toPan: 0.6, track: true });
        [N(4), N(6), N(8)].forEach((f, i) => {
          this.v.fmVoice({
            carrierHz: f,
            toCarrierHz: f * 0.94,
            modRatio: 2.0,
            modIndex: 180,
            at: swellAt + i * 0.04,
            dur: 0.58,
            gain: 0.2,
            swell: true,
            pan: (i - 1) * 0.65,
            toPan: -(i - 1) * 0.65,
            track: true,
          });
        });
        break;
      }
      case 'bitflip': {
        // Finale sting: identical crescendo buildup up to 2200ms, then massive 5-voice FM + pulse inversion chord!
        this.bitflipBuildup(t);
        const inv = t + CASCADE.invert[0] / 1000;
        this.v.thud(inv, 165, 40, 0.44, 0.6, true);
        this.v.noiseBurst({ at: inv, dur: 0.24, type: 'highpass', filterHz: 2400, gain: 0.3, crush: true, track: true });
        const chord = [N4(0), N4(7), N4(9), N4(11), N4(14)];
        chord.forEach((f, i) => {
          const pan = -0.6 + i * 0.3;
          this.v.voice({
            freq: f,
            at: inv + i * 0.015,
            dur: 0.9,
            wave: i === 0 ? 'triangle' : i % 2 === 0 ? 'pulse25' : 'pulse12',
            filterHz: 4800,
            toFilterHz: 1400,
            q: 1.5,
            detune: (i - 2) * 5,
            gain: i === 0 ? 0.34 : 0.22,
            pan,
            track: true,
          });
        });
        // Crystalline FM bell overtone crowning the Bit Flip inversion!
        this.v.fmVoice({ carrierHz: N4(14), modRatio: 3, modIndex: 320, at: inv + 0.02, dur: 0.85, gain: 0.24, track: true });
        break;
      }
      case 'womm': {
        // Identical Bit Flip crescendo buildup → hard-cut to dead silence right before the high note at WOMM.freeze (2200ms) →
        // heavy dry "Not Responding" thump on WOMM.gray (2850ms) → dry hourglass double-click on WOMM.hourglass (3450ms).
        this.bitflipBuildup(t);
        const grayAt = t + WOMM.gray / 1000;
        const hgAt = t + WOMM.hourglass / 1000;
        this.v.thud(grayAt, 115, 48, 0.26, 0.5, true);
        this.v.voice({ freq: N4(-6), toFreq: N4(-10), at: grayAt, dur: 0.24, wave: 'triangle', filterHz: 420, gain: 0.34, reverb: 0, track: true });
        this.v.noiseBurst({ at: hgAt, dur: 0.022, type: 'bandpass', filterHz: 2000, gain: 0.26, reverb: 0, track: true });
        this.v.voice({ freq: N4(4), at: hgAt, dur: 0.045, wave: 'square', filterHz: 1200, gain: 0.22, reverb: 0, track: true });
        this.v.voice({ freq: N4(2), at: hgAt + 0.06, dur: 0.05, wave: 'square', filterHz: 1000, gain: 0.18, reverb: 0, track: true });
        break;
      }
      default:
        unreachable(tier, 'sound: a tier');
    }
  }

  private bitflipBuildup(t: number) {
    this.v.noiseBurst({ at: t, dur: 0.025, type: 'highpass', filterHz: 2800, gain: 0.24, track: true });
    this.v.voice({ freq: N4(-7), toFreq: N4(-7) * 0.93, at: t, dur: 0.4, wave: 'pulse25', filterHz: 750, q: 2, gain: 0.32, crush: true, track: true });
    this.v.voice({ freq: N4(-14), at: t, dur: 0.42, wave: 'triangle', gain: 0.34, track: true });

    this.v.thud(t + 0.3, 150, 52, 0.22, 0.44, true);
    this.v.noiseBurst({ at: t + 0.3, dur: 0.18, type: 'bandpass', filterHz: 680, toFilterHz: 180, q: 2, gain: 0.34, crush: true, track: true });

    this.v.fmVoice({ carrierHz: N4(0), toCarrierHz: N4(3), modRatio: 2.5, modIndex: 200, at: t + 0.55, dur: 0.18, gain: 0.26, track: true });

    // Shared 18-step crescendo climbing right up to 2170ms (30ms shy of the high note / freeze fork): a smooth
    // exponential sweep from C4 to G5, every step higher than the last (owner kept this shape, 2026-12-06), so the
    // steps between its ends are deliberately not notes. Bit Flip's chord lands as the arrival; WOMM freezes on G.
    const endMs = WOMM.freeze - 30;
    const span = (endMs - 700) / 1000;
    this.v.noiseBurst({
      at: t + 0.7,
      dur: span,
      type: 'bandpass',
      filterHz: 500,
      toFilterHz: 4600,
      q: 2.4,
      gain: 0.38,
      attack: span * 0.75,
      crush: true,
      track: true,
    });
    const from = N4(0);
    const to = N4(11);
    const steps = 18;
    for (let i = 0; i < steps; i++) {
      const p = i / Math.max(1, steps - 1);
      const at = t + 0.7 + p * span;
      const freq = from * Math.pow(to / from, p);
      const dur = Math.min(0.11, endMs / 1000 - (at - t));
      if (dur <= 0.015) break;
      const pan = (i % 2 === 0 ? -1 : 1) * (0.2 + p * 0.5);
      this.v.voice({
        freq,
        at,
        dur,
        wave: 'pulse25',
        filterHz: 1800 + p * 3200,
        q: 1.8,
        gain: 0.22 + p * 0.16,
        pan,
        crush: p > 0.5,
        track: true,
        unkeyed: 'climb',
      });
      if (p > 0.45) {
        this.v.voice({
          freq: freq * 0.5,
          at,
          dur,
          wave: 'sawtooth',
          filterHz: 900 + p * 1200,
          detune: (i % 2 === 0 ? 1 : -1) * 18,
          gain: 0.2 + p * 0.14,
          pan: -pan,
          crush: true,
          track: true,
          unkeyed: 'climb',
        });
      }
    }
  }
}
