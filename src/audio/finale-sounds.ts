import { playSingularityBloom, playSingularityScore, renderScoreBed, type ScoreBed, type ScoreCues } from './singularity-score';
import type { Voices } from './voices';

/** The sample rate the finale score's bed renders at (see prepareScore). */
const SCORE_BED_RATE = 22050;

/** Endless's finale: the black hole's pull, its score, the dark and the burst. */
export class FinaleSounds {
  /** The score's bed, rendered offline once per bed timeline (see singularity-score.ts). */
  private bed: { key: string; buffer: Promise<AudioBuffer> } | null = null;

  constructor(private readonly v: Voices) {}

  /**
   * Landauer Singularity Finale — Act 1:
   * Progressively distorting black-hole sequence with an escalating WaveShaper overdrive/wavefold bus,
   * accelerating LFO pitch & filter warble, opposing plunging/shrieking oscillators, bit-crushed glitch
   * fragments, and a filtered noise roar cutting cleanly into the blackout (no pop sound on edge release).
   */
  pull(durSec = 5.2) {
    this.v.stopReactions();
    const ctx = this.v.out.wake()?.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const stageAEnd = durSec * 0.34;
    const endAt = t + durSec;

    // Shared progressive distortion bus: escalating drive -> wavefold/overdrive shaper -> resonant LP -> master
    const drive = ctx.createGain();
    drive.gain.setValueAtTime(0.45, t);
    drive.gain.exponentialRampToValueAtTime(1.25, t + stageAEnd);
    drive.gain.exponentialRampToValueAtTime(5.2, endAt - 0.12);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(640, t);
    lp.frequency.exponentialRampToValueAtTime(2000, t + stageAEnd);
    lp.frequency.exponentialRampToValueAtTime(3200, endAt - 0.14);
    lp.frequency.exponentialRampToValueAtTime(120, endAt - 0.015);
    if (lp.Q) lp.Q.setValueAtTime(4.2, t);

    const busOut = ctx.createGain();
    busOut.gain.setValueAtTime(0.0001, t);
    busOut.gain.linearRampToValueAtTime(0.17, t + 0.25);
    busOut.gain.linearRampToValueAtTime(0.22, endAt - 0.1);
    busOut.gain.exponentialRampToValueAtTime(0.0001, endAt - 0.01);

    let chain: AudioNode = drive;
    if (typeof ctx.createWaveShaper === 'function') {
      const n = 512;
      const curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1;
        const folded = Math.tanh(x * 3.4) + 0.18 * Math.sin(x * Math.PI * 3.0);
        curve[i] = Math.max(-1, Math.min(1, folded));
      }
      const shaper = ctx.createWaveShaper();
      shaper.curve = curve;
      shaper.oversample = '2x';
      chain.connect(shaper);
      chain = shaper;
    }
    chain.connect(lp);
    lp.connect(busOut);
    this.v.routeOut(busOut, { at: t, dur: durSec, reverb: 0.4 });

    // Accelerating LFO warbling both oscillator pitch and resonant filter cutoff into audio-rate flutter
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(2.4, t);
    lfo.frequency.exponentialRampToValueAtTime(9.5, t + stageAEnd);
    lfo.frequency.exponentialRampToValueAtTime(34, endAt - 0.05);

    const lfoPitchGain = ctx.createGain();
    lfoPitchGain.gain.setValueAtTime(14, t);
    lfoPitchGain.gain.exponentialRampToValueAtTime(95, endAt - 0.08);
    lfo.connect(lfoPitchGain);

    const lfoFilterGain = ctx.createGain();
    lfoFilterGain.gain.setValueAtTime(160, t);
    lfoFilterGain.gain.exponentialRampToValueAtTime(1250, endAt - 0.12);
    lfo.connect(lfoFilterGain);
    lfoFilterGain.connect(lp.frequency);

    // Opposing tidal oscillators: plunging sub-bass + detuned bass tear vs. upward-tearing saw/square harmonics
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(96, t);
    subOsc.frequency.exponentialRampToValueAtTime(42, t + stageAEnd);
    subOsc.frequency.exponentialRampToValueAtTime(22, endAt - 0.03);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.68, t);
    subOsc.connect(subGain);
    subGain.connect(drive);

    const lowOsc = ctx.createOscillator();
    lowOsc.type = 'sawtooth';
    lowOsc.frequency.setValueAtTime(110, t);
    lowOsc.frequency.exponentialRampToValueAtTime(58, t + stageAEnd);
    lowOsc.frequency.exponentialRampToValueAtTime(31, endAt - 0.03);
    lfoPitchGain.connect(lowOsc.frequency);
    const lowGain = ctx.createGain();
    lowGain.gain.setValueAtTime(0.36, t);
    lowOsc.connect(lowGain);
    lowGain.connect(drive);

    const highOsc = ctx.createOscillator();
    highOsc.type = 'sawtooth';
    highOsc.frequency.setValueAtTime(165, t);
    highOsc.frequency.exponentialRampToValueAtTime(420, t + stageAEnd);
    highOsc.frequency.exponentialRampToValueAtTime(1280, endAt - 0.04);
    lfoPitchGain.connect(highOsc.frequency);
    const highGain = ctx.createGain();
    highGain.gain.setValueAtTime(0.06, t);
    highGain.gain.linearRampToValueAtTime(0.36, endAt - 0.15);
    highOsc.connect(highGain);
    highGain.connect(drive);

    const squareOsc = ctx.createOscillator();
    squareOsc.type = 'square';
    squareOsc.frequency.setValueAtTime(220, t);
    squareOsc.frequency.exponentialRampToValueAtTime(520, endAt - 0.05);
    lfoPitchGain.connect(squareOsc.frequency);
    const squareGain = ctx.createGain();
    squareGain.gain.setValueAtTime(0.0001, t);
    squareGain.gain.linearRampToValueAtTime(0.04, t + stageAEnd);
    squareGain.gain.linearRampToValueAtTime(0.28, endAt - 0.12);
    squareOsc.connect(squareGain);
    squareGain.connect(drive);

    const oscs = [lfo, subOsc, lowOsc, highOsc, squareOsc];
    for (const o of oscs) {
      o.start(t);
      o.stop(endAt + 0.02);
    }
    this.v.track({
      stop: () => {
        const now = ctx.currentTime;
        busOut.gain.cancelScheduledValues(now);
        busOut.gain.setValueAtTime(0.0001, now);
        for (const o of oscs) {
          try {
            o.stop(now + 0.005);
          } catch {
            // already stopped
          }
        }
      },
    });

    // 24 bit-crushed, pitch-bent FM glitch fragments collapsing inward from stereo extremes toward center
    const fragments = 24;
    for (let i = 0; i < fragments; i++) {
      const p = i / (fragments - 1);
      const at = t + 0.14 + (1 - Math.pow(1 - p, 2.15)) * (durSec * 0.8);
      const baseHz = 240 * Math.pow(3.6, p) * (i % 3 === 0 ? 0.68 : 1.0);
      const bendHz = i % 2 === 0 ? baseHz * (0.42 - p * 0.18) : baseHz * (1.35 + p * 0.45);
      const pan = Math.sin(i * 1.9) * (0.85 * (1 - p * 0.88));
      this.v.fmVoice({
        carrierHz: baseHz,
        toCarrierHz: Math.max(40, bendHz),
        modRatio: 1.7 + p * 2.4,
        modIndex: 120 + p * 380,
        at,
        dur: Math.max(0.03, 0.16 * (1 - p * 0.72)),
        gain: 0.06 + p * 0.1,
        pan,
        toPan: pan * 0.2,
        crush: true,
        reverb: 0.45,
        track: true,
      });
    }

    // Filtered noise roar rising through Stage B and cutting abruptly into blackout silence
    const bStart = t + stageAEnd;
    const noiseDur = Math.max(0.4, durSec * 0.63);
    this.v.noiseBurst({
      at: bStart,
      dur: noiseDur,
      type: 'bandpass',
      filterHz: 260,
      toFilterHz: 3800,
      q: 3.2,
      gain: 0.15,
      attack: noiseDur * 0.86,
      crush: true,
      track: true,
    });
  }

  /**
   * The orbit finale's score (src/audio/singularity-score.ts) from the hole waking (now) through the gulp: the
   * pre-rendered bed plus the per-run cues, live. `cues` are times from the main pull's start, `bed.wakeSec` from now.
   */
  score(bed: ScoreBed, cues: ScoreCues) {
    this.v.stopReactions();
    const rig = this.v.out.wake();
    if (!rig) return;
    const rendered = this.prepareScore(bed);
    if (!rendered) return;
    const wake = rig.ctx.currentTime + 0.02;
    this.v.track(playSingularityScore(rig.ctx, rig.master, rendered, cues, wake, wake + bed.wakeSec));
  }

  /**
   * Start rendering the finale score's bed in the background (a few seconds of audio-thread work), so it is ready
   * when the finale plays. Call it well ahead (an Endless run starting); repeat calls with the same bed are free.
   * Returns the pending buffer, or null where there is no Web Audio or sound is off.
   */
  prepareScore(bed: ScoreBed): Promise<AudioBuffer> | null {
    if (!this.v.out.on || typeof OfflineAudioContext === 'undefined') return null;
    const key = JSON.stringify(bed);
    if (this.bed?.key !== key) {
      // 22.05 kHz: the score's lo-fi stage already cuts above 12.5 kHz, and it renders ~7x faster than at 44.1/48 kHz
      // (about 0.7 s against 5-8 s on a laptop); playback resamples.
      const buffer = renderScoreBed(bed, SCORE_BED_RATE);
      buffer.catch((err: unknown) => {
        // A failed render is a bug: surface it rather than play a silent finale.
        console.error('singularity score: the bed failed to render', err);
        throw err;
      });
      this.bed = { key, buffer };
    }
    return this.bed.buffer;
  }

  /** The orbit finale's pop-out: the grand C major bloom, now. */
  bloom() {
    const rig = this.v.out.wake();
    if (!rig) return;
    this.v.track(playSingularityBloom(rig.ctx, rig.master, rig.ctx.currentTime + 0.01));
  }

  /** Landauer Singularity Finale — Act 2: Intentional near-silent vacuum hold with a faint sub-throb & pre-explosion ping. */
  blackout(durSec = 1.05) {
    const t = this.v.now();
    if (t === null) return;
    this.v.voice({ freq: 42, toFreq: 34, at: t, dur: durSec, wave: 'sine', gain: 0.14, attack: 0.08, reverb: 0.2, track: true });
    this.v.voice({
      freq: 1760,
      toFreq: 1320,
      at: t + durSec * 0.62,
      dur: 0.18,
      wave: 'sine',
      gain: 0.13,
      reverb: 0.75,
      track: true,
    });
    // Tiny rising pre-detonation inhale right before Act 3 explosion
    this.v.noiseBurst({
      at: t + durSec * 0.78,
      dur: durSec * 0.22,
      type: 'bandpass',
      filterHz: 400,
      toFilterHz: 3200,
      q: 2.2,
      gain: 0.2,
      attack: durSec * 0.2,
      track: true,
    });
  }

  /** Landauer Singularity Finale — Act 3: Outward distortion explosion + triumphant warm harmonic pad. */
  explode() {
    const t = this.v.now();
    if (t === null) return;
    // Layered sub-drop boom
    this.v.thud(t, 140, 26, 0.65, 0.72, true);
    this.v.voice({ freq: 82.41, toFreq: 32.7, at: t, dur: 0.9, wave: 'triangle', filterHz: 420, gain: 0.44, track: true });
    // Crisp bit-crushed outward shockwave burst
    this.v.noiseBurst({ at: t, dur: 0.42, type: 'bandpass', filterHz: 4200, toFilterHz: 260, q: 1.4, gain: 0.44, crush: true, track: true });
    this.v.noiseBurst({ at: t, dur: 0.16, type: 'highpass', filterHz: 2600, gain: 0.34, track: true });
    // Radiant stereo FM shimmer arpeggio fanning outward
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      const pan = -0.75 + (i / (notes.length - 1)) * 1.5;
      this.v.fmVoice({
        carrierHz: f,
        toCarrierHz: f * 1.005,
        modRatio: 2,
        modIndex: 220,
        at: t + 0.03 + i * 0.045,
        dur: 1.8 - i * 0.1,
        gain: 0.18,
        swell: true,
        pan,
        reverb: 0.85,
        track: true,
      });
    });
    // Warm resolving triumph chord pad
    [130.81, 261.63, 329.63, 392.0, 493.88].forEach((f, i) => {
      this.v.voice({
        freq: f,
        at: t + 0.12,
        dur: 2.6,
        wave: i === 0 ? 'triangle' : 'pulse25',
        filterHz: 2600,
        toFilterHz: 850,
        q: 1.2,
        detune: (i - 2) * 6,
        gain: i === 0 ? 0.24 : 0.13,
        attack: 0.22,
        pan: (i - 2) * 0.3,
        reverb: 0.75,
        track: true,
      });
    });
  }

  private lastBounceAt = 0;
  /** Soft, rate-limited pixel clink when foreground finale props bounce off each other or the card perimeter. */
  bounce(pan = 0, intensity = 0.6) {
    const t = this.v.nowIfRunning();
    if (t === null) return;
    const nowMs = performance.now();
    if (nowMs - this.lastBounceAt < 95) return;
    this.lastBounceAt = nowMs;
    const p = Math.max(-0.85, Math.min(0.85, pan));
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const freq = scale[Math.floor(Math.random() * scale.length)]!;
    this.v.voice({
      freq,
      toFreq: freq * 1.08,
      at: t,
      dur: 0.055,
      wave: 'triangle',
      filterHz: 2600,
      gain: Math.min(0.11, 0.04 + intensity * 0.06),
      pan: p,
      reverb: 0.5,
    });
  }
}
