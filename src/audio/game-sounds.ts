import { unreachable } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import { LAYER_ART } from '#src/layers/index';
import type { TitleGlitchKind } from '#src/render/title-glitches';
import { playIntroBeat, type IntroBeat } from './intro-sounds';
import { arrivalNotes, timbreFor } from './layer-sound';
import { C_PENTATONIC, N, N4, nearestInKey } from './tonal';
import type { SoundKit, Voices } from './voices';

/** Semitones each note of the arrival flourish falls from the layer's own pitch: down C major pentatonic. */
const ARRIVAL_FALL = [0, 2, 4, 7, 9, 12];

/** The buttons, the clock, the title and the layers: what sounds whatever the answer was. */
export class GameSounds {
  constructor(private readonly v: Voices) {}

  /** Crisp chiptune keycap click for Debugger Chrome `.ui-key` & Card Catalog buttons. */
  click() {
    const t = this.v.now();
    if (t === null) return;
    this.v.noiseBurst({ at: t, dur: 0.014, type: 'highpass', filterHz: 3200, gain: 0.14, reverb: 0 });
    this.v.voice({ freq: 740, toFreq: 480, at: t, dur: 0.028, wave: 'triangle', filterHz: 2400, gain: 0.15, reverb: 0 });
  }

  /** Pitched detent tick for Settings status switches (0..2) and 4-bar volume steps (0..3). */
  switchTo(stop: number) {
    const t = this.v.now();
    if (t === null) return;
    const freqs = [N(0), N(2), N(4), N(7)];
    const freq = freqs[Math.max(0, Math.min(freqs.length - 1, Math.round(stop)))]!;
    this.v.noiseBurst({ at: t, dur: 0.011, type: 'bandpass', filterHz: 2800, gain: 0.13, reverb: 0 });
    this.v.voice({ freq, toFreq: freq * 1.06, at: t, dur: 0.032, wave: 'pulse25', filterHz: 2600, gain: 0.14, reverb: 0 });
  }

  /** The title's glitches: quiet, and only when sound is already awake. */
  titleGlitch(kind: TitleGlitchKind) {
    const t = this.v.nowIfRunning();
    if (t === null) return;
    const pan = (Math.random() - 0.5) * 0.9;
    switch (kind) {
      case 'mirror-flip':
        this.v.fmVoice({ carrierHz: N(0), toCarrierHz: N(3), modRatio: 2, modIndex: 130, at: t, dur: 0.14, gain: 0.09, pan: -0.65, toPan: 0.65, swell: true });
        this.v.fmVoice({ carrierHz: N(3), toCarrierHz: N(0), modRatio: 2, modIndex: 130, at: t + 0.04, dur: 0.14, gain: 0.08, pan: 0.65, toPan: -0.65, swell: true });
        break;
      case 'bitflip':
        this.v.voice({ freq: N(6), toFreq: N(9), at: t, dur: 0.035, wave: 'square', gain: 0.08, pan, crush: true });
        break;
      case 'mini-ghosts':
      case 'stack-echo':
        this.v.fmVoice({ carrierHz: N(3), modRatio: 2.5, modIndex: 140, at: t, dur: 0.09, gain: 0.09, pan, toPan: -pan });
        break;
      case 'heisenbug':
        this.v.noiseBurst({ at: t, dur: 0.05, type: 'bandpass', filterHz: 2600, toFilterHz: 900, gain: 0.09, pan, crush: true });
        break;
      case 'npe':
        this.v.thud(t, 120, 48, 0.08, 0.14);
        break;
      case 'hex-corrupt':
      case 'palette-drop':
      case 'null-zero':
      case 'binary-flash':
        this.v.voice({ freq: N(0), toFreq: N(-3), at: t, dur: 0.045, wave: 'pulse12', gain: 0.07, pan, crush: true });
        break;
      case 'cursor-blink':
      case 'bit-shift':
      case 'underline-link':
        this.v.voice({ freq: N(4), toFreq: N(5), at: t, dur: 0.025, wave: 'triangle', gain: 0.06, pan });
        break;
      case 'race':
      case 'pixel-rain':
      case 'scan-dropout':
        this.v.noiseBurst({ at: t, dur: 0.02, type: 'highpass', filterHz: 3200, gain: 0.06, pan });
        break;
      default:
        unreachable(kind, 'sound: a title glitch');
    }
  }

  /** One sound of the first-run intro (src/audio/intro-sounds.ts); `i` counts repeats of it. */
  intro(beat: IntroBeat, i: number) {
    const ctx = this.v.out.wake()?.ctx;
    if (!ctx) return;
    const play = () => playIntroBeat(this.v, ctx.currentTime, beat, i);
    if (!('resume' in ctx) || ctx.state !== 'suspended') return play();
    // The intro runs unattended, and on a stopped clock its sounds would pile up and all play at the first key: late is never.
    const asked = performance.now();
    void (ctx as AudioContext).resume().then(() => {
      if (performance.now() - asked < 150) play();
    });
  }

  /** Title "Unwind the stack" dive: layered descending plunge + FM shimmer + air rush. */
  diveStart() {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor('application');
    this.v.noiseBurst({ at: t, dur: 0.3, type: 'bandpass', filterHz: 2000, toFilterHz: 280, q: 1.6, gain: 0.26 });
    [N4(7), N4(4), N4(0)].forEach((f, i) => {
      this.v.layered({ freq: f, at: t + i * 0.055, dur: 0.18, tm, gain: 0.34, sub: i === 2, click: true });
    });
    this.v.fmVoice({ carrierHz: N4(7), toCarrierHz: N4(0), modRatio: 2, modIndex: 180, at: t, dur: 0.24, gain: 0.18 });
  }

  /** Pre-answer 3s → 2s → 1s countdown tick: tactile mechanical key-tick + soft pitched body. */
  countdownTick(secs: number, layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    const freq = N(secs === 1 ? 0 : secs === 2 ? -1 : -3); // G4 · B4 · C5, climbing home
    this.v.noiseBurst({ at: t, dur: 0.016, type: 'highpass', filterHz: 2600, gain: 0.16 });
    this.v.voice({
      freq,
      at: t,
      dur: tm.short ? 0.03 : 0.065,
      wave: tm.wave,
      filterHz: tm.filterHz * 0.7,
      gain: 0.22 * tm.gainScale,
    });
  }

  /** Input unlocked for answering: bright layered two-note open chime with FM bell sparkle. */
  roundOpen(layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    const d = tm.short ? 0.04 : 0.12;
    this.v.layered({ freq: N(0), at: t, dur: d, tm, gain: 0.28, click: true });
    this.v.layered({ freq: N(4), at: t + 0.055, dur: d * 1.6, tm, gain: 0.32, sub: true });
    this.v.fmVoice({ carrierHz: N(4), modRatio: 3, modIndex: 160, at: t + 0.055, dur: 0.16, gain: 0.16 });
  }

  /** Watchdog low-time warning tick (5s..1s). */
  lowTimeTick(layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    this.v.noiseBurst({ at: t, dur: 0.018, type: 'bandpass', filterHz: 2200, gain: 0.22 });
    this.v.voice({ freq: N(-9), toFreq: N(-10), at: t, dur: 0.055, wave: 'pulse25', filterHz: tm.filterHz * 0.7, gain: 0.24 });
  }

  /** Rejected guess: bit-crushed fault buzz + mechanical bonk. */
  reject(layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    this.v.thud(t, 140, 68, 0.12, 0.34);
    this.v.voice({ freq: N(-11), toFreq: N(-16), at: t, dur: 0.14, wave: 'sawtooth', filterHz: 1100, toFilterHz: 320, q: 2.5, gain: 0.32 * tm.gainScale, crush: true });
  }

  /** Typo suggestion ("Corrected to ..."): crisp polite upward double-chirp. */
  suggest(layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    this.v.layered({ freq: N(-1), at: t, dur: 0.07, tm, gain: 0.24, click: true });
    this.v.layered({ freq: N(2), at: t + 0.055, dur: 0.1, tm, gain: 0.28 });
  }

  /** Watchdog timeout bark: heavy bit-crushed two-tone fault alarm + sub-drop. */
  bark() {
    const t = this.v.now();
    if (t === null) return;
    this.v.thud(t, 180, 60, 0.24, 0.46);
    this.v.voice({ freq: N(-8), at: t, dur: 0.14, wave: 'sawtooth', filterHz: 1400, toFilterHz: 500, q: 2, gain: 0.36, crush: true });
    this.v.voice({ freq: N(-12), toFreq: N(-18), at: t + 0.14, dur: 0.34, wave: 'sawtooth', filterHz: 1100, toFilterHz: 260, q: 2.5, gain: 0.4, crush: true });
    this.v.noiseBurst({ at: t + 0.14, dur: 0.12, type: 'bandpass', filterHz: 600, gain: 0.26 });
  }

  /** "Unwind further" button press: tactile mechanical relay switch + downward blip. */
  unwind(layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    this.v.noiseBurst({ at: t, dur: 0.02, type: 'highpass', filterHz: 3000, gain: 0.26 });
    this.v.layered({ freq: N(2), toFreq: N(-3), at: t, dur: 0.08, tm, gain: 0.28 });
  }

  /** End-of-day backtrace reveal: warm resolved FM + chiptune chord. */
  endOfDay() {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor('application');
    this.v.thud(t, 130, 65, 0.38, 0.36);
    [N4(7), N4(9), N4(11), N4(14)].forEach((f, i) => {
      const pan = -0.45 + i * 0.3;
      this.v.layered({ freq: f, at: t + i * 0.08, dur: 0.45, tm, gain: 0.28, sub: i === 0, pan });
      this.v.fmVoice({ carrierHz: f, modRatio: 2, modIndex: 110, at: t + i * 0.08, dur: 0.42, gain: 0.14, pan });
    });
  }

  /** Subtle tactile crunch/thud when a new layer block slams into the RHS application stack. */
  stackCrunch(layer: LayerId) {
    const t = this.v.now();
    if (t === null) return;
    const tm = timbreFor(layer);
    this.v.thud(t, 145, 54, 0.09, 0.24);
    this.v.noiseBurst({ at: t, dur: 0.032, type: 'bandpass', filterHz: 1800, toFilterHz: 480, q: 1.8, gain: 0.14, crush: true, reverb: tm.reverbWet * 0.4 });
  }

  /** Falling through the edge of a layer. */
  crossing(layer: LayerId) {
    this.v.out.setLayer(layer);
    const t = this.v.now();
    if (t === null) return;
    const cross = LAYER_ART[layer].sound.cross;
    if (cross) cross(this.v, t);
    else this.v.layered({ freq: N(-3), toFreq: N(-1), at: t, dur: 0.12, tm: timbreFor(layer), gain: 0.24, click: true });
  }

  /**
   * Arriving in a new layer (a dive lands there): its own sounds as a 2–4 s flourish falling down C major
   * pentatonic, widening across the stereo field and ringing out on the finale's bus (owner, 2026-12-06, SFX lab R2).
   * The notes are `arrivalNotes(layer)`; the scene shows them as sound cues from the cursor.
   */
  arrival(layer: LayerId) {
    const notes = arrivalNotes(layer);
    if (!notes.length) return;
    const now = this.v.now();
    if (now === null) return;
    const t0 = now + 0.05;
    const s = LAYER_ART[layer].sound;
    notes.forEach((n, i) => {
      const ratio = Math.pow(2, -ARRIVAL_FALL[i % ARRIVAL_FALL.length]! / 12);
      const pan = (i % 2 ? 1 : -1) * Math.min(0.85, 0.15 + i * 0.14);
      const k = this.flourishKit(ratio, 0.85 - i * 0.11);
      const at = t0 + n.at;
      this.v.ringOut(() => {
        if (n.kind === 'critter') s.critterCall!(k, at, pan);
        else if (n.kind === 'foley') s.artifact!(k, at, pan);
        else if (n.kind === 'setpiece') s.setpiece!(k, at, pan);
        else s.cross!(k, at);
      });
    });
  }

  /** The kit with every pitch scaled by `ratio` then put on C major pentatonic, every gain by `gain`; all tracked. */
  private flourishKit(ratio: number, gain: number): SoundKit {
    const pitch = (hz: number | undefined) => (hz === undefined ? undefined : nearestInKey(hz * ratio, C_PENTATONIC));
    return {
      voice: (o) => this.v.voice({ ...o, freq: pitch(o.freq)!, toFreq: pitch(o.toFreq), gain: (o.gain ?? 0.34) * gain, track: true }),
      fmVoice: (o) => this.v.fmVoice({ ...o, carrierHz: pitch(o.carrierHz)!, toCarrierHz: pitch(o.toCarrierHz), gain: (o.gain ?? 0.3) * gain, track: true }),
      noiseBurst: (o) => this.v.noiseBurst({ ...o, filterHz: o.filterHz * ratio, toFilterHz: o.toFilterHz && o.toFilterHz * ratio, gain: (o.gain ?? 0.28) * gain, track: true }),
      thud: (at, fromHz = 150, toHz = 44, dur, g = 0.48) => this.v.thud(at, fromHz * ratio, toHz * ratio, dur, g * gain, true),
    };
  }
}
