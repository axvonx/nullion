import type { Output, Rig } from './output';

export type Timbre = {
  wave: OscillatorType | 'pulse25' | 'pulse12';
  filterHz: number;
  q: number;
  gainScale: number;
  reverbWet: number;
  short?: boolean;
};

export interface VoiceOpts {
  freq: number;
  toFreq?: number;
  at: number;
  dur: number;
  wave?: Timbre['wave'];
  gain?: number;
  attack?: number;
  swell?: boolean;
  filterHz?: number;
  toFilterHz?: number;
  q?: number;
  detune?: number;
  pan?: number;
  toPan?: number;
  crush?: boolean;
  reverb?: number;
  track?: boolean;
  /**
   * Why this voice is not on a note of C major, when it deliberately isn't: a `drum` (a thud's pitch drop) or the
   * Bit Flip / WOMM `climb` (a smooth sweep between notes). The key test (src/audio/sound-key.test.ts) checks every
   * other game sound starts on a note.
   */
  unkeyed?: 'drum' | 'climb';
}

export interface FmVoiceOpts {
  carrierHz: number;
  toCarrierHz?: number;
  modRatio: number;
  modIndex: number;
  /** Detune of the carrier in cents (the Race condition's sharp second copy). */
  detune?: number;
  at: number;
  dur: number;
  gain?: number;
  swell?: boolean;
  pan?: number;
  toPan?: number;
  crush?: boolean;
  reverb?: number;
  track?: boolean;
}

export interface NoiseBurstOpts {
  at: number;
  dur: number;
  filterHz: number;
  toFilterHz?: number;
  type?: BiquadFilterType;
  q?: number;
  gain?: number;
  attack?: number;
  pan?: number;
  toPan?: number;
  crush?: boolean;
  reverb?: number;
  track?: boolean;
}

/**
 * What a layer's sound recipes (src/layers/sound.ts) may play: the engine's voices, bound to the live audio
 * context. A recipe schedules at `t` (the context's current time) and never touches the context itself.
 */
export interface SoundKit {
  voice(opts: VoiceOpts): void;
  fmVoice(opts: FmVoiceOpts): void;
  noiseBurst(opts: NoiseBurstOpts): void;
  /** Punchy retro sub-thud at `at`. */
  thud(at: number, fromHz?: number, toHz?: number, dur?: number, gain?: number): void;
}

/** Something sounding that can be cut short. */
interface ActiveNode {
  stop: () => void;
}

/**
 * A gain node that starts at the envelopes' floor (0.0001). A gain holds 1 until its first automation event, and a
 * source started between two samples can put one sample out before that event: a full-level click, measured on about
 * 1 in 200 highpass noise bursts (2026-12-18, SFX lab round 11). One-shot voices build their envelopes on this.
 */
function silentGain(ctx: BaseAudioContext): GainNode {
  const g = ctx.createGain();
  g.gain.value = 0.0001;
  return g;
}

/** The synthesizer's voices, played on the output. `now()` first: it wakes the output, and null means that nothing may sound. */
export class Voices implements SoundKit {
  private tracked: ActiveNode[] = [];
  /** Voices go through the world's bus while true (`ringOut`). */
  private onBus = false;

  constructor(readonly out: Output) {}

  private get rig(): Rig {
    const { rig } = this.out;
    if (!rig) throw new Error('invariant violated: voices: played before asking `now()` whether anything may sound');
    return rig;
  }

  /** The audio clock, with the output awake; null when nothing may sound. */
  now(): number | null {
    return this.out.wake()?.ctx.currentTime ?? null;
  }
  /** The same, only if the output is already running. */
  nowIfRunning(): number | null {
    return this.out.running()?.ctx.currentTime ?? null;
  }

  /** `stopReactions` cuts this one short. */
  track(node: ActiveNode) {
    this.tracked.push(node);
  }

  /** Cancel any in-flight scheduled tier reaction tones (e.g. on early unwind or restart). */
  stopReactions() {
    for (const n of this.tracked) {
      try {
        n.stop();
      } catch {
        // Already stopped
      }
    }
    this.tracked.length = 0;
  }

  /** Route a voice's output gain through optional bitcrush, stereo panner (with pan sweep), and reverb send. */
  routeOut(
    src: AudioNode,
    opts: { at: number; dur: number; pan?: number; toPan?: number; crush?: boolean; reverb?: number },
  ) {
    const { rig } = this, { ctx } = rig;
    let node = src;
    if (opts.crush && typeof ctx.createWaveShaper === 'function') {
      const ws = ctx.createWaveShaper();
      ws.curve = rig.crushCurve;
      ws.oversample = 'none';
      node.connect(ws);
      node = ws;
    }
    if ((opts.pan !== undefined || opts.toPan !== undefined) && typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.setValueAtTime(opts.pan ?? 0, opts.at);
      if (opts.toPan !== undefined) {
        p.pan.linearRampToValueAtTime(opts.toPan, opts.at + opts.dur);
      }
      node.connect(p);
      node = p;
    }
    const bus = this.onBus ? rig.bus() : null;
    node.connect(bus ? bus.dry : rig.master);
    const rev = bus ? bus.wetSend : rig.reverbSend;
    if (rev && (opts.reverb ?? 1) > 0) {
      if (opts.reverb !== undefined && opts.reverb !== 1) {
        const send = ctx.createGain();
        send.gain.setValueAtTime(opts.reverb, opts.at);
        node.connect(send);
        send.connect(rev);
      } else {
        node.connect(rev);
      }
      if (bus) node.connect(bus.echoSend);
    }
  }

  /**
   * Play `fn`'s voices on the finale's bus (lo-fi, a 0.26 s console echo, a 2.6 s reverb), so a world sound rings
   * out in the room for a moment after it happens (owner, 2026-12-06, SFX lab V1). The sends follow the layer's own
   * reverb, so a dry layer stays dry.
   */
  ringOut(fn: () => void) {
    const prev = this.onBus;
    this.onBus = true;
    try {
      fn();
    } finally {
      this.onBus = prev;
    }
  }

  private applyWave(osc: OscillatorNode, wave: Timbre['wave']) {
    const { pulse25, pulse12 } = this.rig;
    if (wave === 'pulse25' && pulse25 && typeof osc.setPeriodicWave === 'function') {
      osc.setPeriodicWave(pulse25);
    } else if (wave === 'pulse12' && pulse12 && typeof osc.setPeriodicWave === 'function') {
      osc.setPeriodicWave(pulse12);
    } else {
      osc.type = wave === 'pulse25' || wave === 'pulse12' ? 'square' : wave;
    }
  }

  voice(
    opts: VoiceOpts,
  ) {
    const { ctx } = this.rig;
    const osc = ctx.createOscillator();
    const g = silentGain(ctx);
    this.applyWave(osc, opts.wave ?? 'pulse25');
    osc.frequency.setValueAtTime(opts.freq, opts.at);
    if (opts.toFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, opts.toFreq), opts.at + opts.dur);
    }
    if (opts.detune && osc.detune) {
      osc.detune.setValueAtTime(opts.detune, opts.at);
    }

    const peak = opts.gain ?? 0.34;
    if (opts.swell) {
      // Volume swell peaking in the middle (pairs with spatial pan sweeps).
      g.gain.setValueAtTime(0.0001, opts.at);
      g.gain.linearRampToValueAtTime(peak, opts.at + opts.dur * 0.45);
      g.gain.exponentialRampToValueAtTime(0.0001, opts.at + opts.dur);
    } else {
      const atk = opts.attack ?? Math.min(0.012, opts.dur * 0.18);
      g.gain.setValueAtTime(0.0001, opts.at);
      g.gain.linearRampToValueAtTime(peak, opts.at + atk);
      g.gain.exponentialRampToValueAtTime(0.0001, opts.at + opts.dur);
    }

    if (opts.filterHz) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(opts.filterHz, opts.at);
      if (opts.toFilterHz !== undefined) {
        f.frequency.exponentialRampToValueAtTime(Math.max(60, opts.toFilterHz), opts.at + opts.dur);
      }
      if (opts.q && f.Q) f.Q.setValueAtTime(opts.q, opts.at);
      osc.connect(f);
      f.connect(g);
    } else {
      osc.connect(g);
    }
    this.routeOut(g, opts);
    osc.start(opts.at);
    osc.stop(opts.at + opts.dur + 0.02);
    if (opts.track) {
      this.track({
        stop: () => {
          g.gain.cancelScheduledValues(ctx.currentTime);
          g.gain.setValueAtTime(0.0001, ctx.currentTime);
          osc.stop(ctx.currentTime + 0.005);
        },
      });
    }
  }

  /** 2-operator FM synth voice for metallic, glassy, bell-like, and sci-fi non-beepy textures. */
  fmVoice(
    opts: FmVoiceOpts,
  ) {
    const { ctx } = this.rig;
    const car = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    modGain.gain.value = opts.modIndex;
    const outGain = silentGain(ctx);

    car.type = 'sine';
    mod.type = 'sine';
    car.frequency.setValueAtTime(opts.carrierHz, opts.at);
    if (opts.detune && car.detune) car.detune.setValueAtTime(opts.detune, opts.at);
    if (opts.toCarrierHz !== undefined) {
      car.frequency.exponentialRampToValueAtTime(Math.max(30, opts.toCarrierHz), opts.at + opts.dur);
    }
    mod.frequency.setValueAtTime(opts.carrierHz * opts.modRatio, opts.at);
    modGain.gain.setValueAtTime(opts.modIndex, opts.at);
    modGain.gain.exponentialRampToValueAtTime(Math.max(4, opts.modIndex * 0.15), opts.at + opts.dur);

    const peak = opts.gain ?? 0.3;
    if (opts.swell) {
      outGain.gain.setValueAtTime(0.0001, opts.at);
      outGain.gain.linearRampToValueAtTime(peak, opts.at + opts.dur * 0.45);
      outGain.gain.exponentialRampToValueAtTime(0.0001, opts.at + opts.dur);
    } else {
      outGain.gain.setValueAtTime(0.0001, opts.at);
      outGain.gain.linearRampToValueAtTime(peak, opts.at + Math.min(0.015, opts.dur * 0.2));
      outGain.gain.exponentialRampToValueAtTime(0.0001, opts.at + opts.dur);
    }

    mod.connect(modGain);
    modGain.connect(car.frequency);
    car.connect(outGain);
    this.routeOut(outGain, opts);

    mod.start(opts.at);
    car.start(opts.at);
    mod.stop(opts.at + opts.dur + 0.02);
    car.stop(opts.at + opts.dur + 0.02);
    if (opts.track) {
      this.track({
        stop: () => {
          outGain.gain.cancelScheduledValues(ctx.currentTime);
          outGain.gain.setValueAtTime(0.0001, ctx.currentTime);
          mod.stop(ctx.currentTime + 0.005);
          car.stop(ctx.currentTime + 0.005);
        },
      });
    }
  }

  /** Layered synth note: detuned unison pair + optional sub-octave body + filter sweep + pan. */
  layered(
    opts: {
      freq: number;
      toFreq?: number;
      at: number;
      dur: number;
      tm: Timbre;
      gain?: number;
      sub?: boolean;
      click?: boolean;
      pan?: number;
      toPan?: number;
      swell?: boolean;
      crush?: boolean;
      track?: boolean;
    },
  ) {
    const g = (opts.gain ?? 0.36) * opts.tm.gainScale;
    this.voice({
      freq: opts.freq,
      toFreq: opts.toFreq,
      at: opts.at,
      dur: opts.dur,
      wave: opts.tm.wave,
      gain: g * 0.62,
      filterHz: opts.tm.filterHz,
      toFilterHz: Math.max(240, opts.tm.filterHz * 0.32),
      q: opts.tm.q,
      detune: -7,
      pan: opts.pan,
      toPan: opts.toPan,
      swell: opts.swell,
      crush: opts.crush,
      track: opts.track,
    });
    this.voice({
      freq: opts.freq,
      toFreq: opts.toFreq,
      at: opts.at,
      dur: opts.dur,
      wave: opts.tm.wave,
      gain: g * 0.54,
      filterHz: opts.tm.filterHz * 1.15,
      toFilterHz: Math.max(280, opts.tm.filterHz * 0.38),
      q: opts.tm.q,
      detune: 8,
      pan: opts.pan,
      toPan: opts.toPan,
      swell: opts.swell,
      crush: opts.crush,
      track: opts.track,
    });
    if (opts.sub) {
      this.voice({
        freq: opts.freq * 0.5,
        toFreq: opts.toFreq ? opts.toFreq * 0.5 : undefined,
        at: opts.at,
        dur: opts.dur * 1.05,
        wave: 'triangle',
        gain: g * 0.55,
        filterHz: 900,
        pan: opts.pan,
        toPan: opts.toPan,
        track: opts.track,
      });
    }
    if (opts.click) {
      this.noiseBurst({ at: opts.at, dur: 0.018, filterHz: 3400, gain: g * 0.35, pan: opts.pan, track: opts.track });
    }
  }

  noiseBurst(
    opts: NoiseBurstOpts,
  ) {
    const { ctx } = this.rig;
    const src = ctx.createBufferSource();
    src.buffer = this.rig.noise();
    const f = ctx.createBiquadFilter();
    f.type = opts.type ?? 'bandpass';
    f.frequency.setValueAtTime(opts.filterHz, opts.at);
    if (opts.toFilterHz !== undefined) {
      f.frequency.exponentialRampToValueAtTime(Math.max(40, opts.toFilterHz), opts.at + opts.dur);
    }
    if (opts.q && f.Q) f.Q.setValueAtTime(opts.q, opts.at);
    const g = silentGain(ctx);
    const peak = opts.gain ?? 0.28;
    const atk = opts.attack ?? 0.004;
    g.gain.setValueAtTime(0.0001, opts.at);
    g.gain.linearRampToValueAtTime(peak, opts.at + Math.min(atk, opts.dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, opts.at + opts.dur);
    src.connect(f);
    f.connect(g);
    this.routeOut(g, opts);
    src.start(opts.at);
    src.stop(opts.at + opts.dur + 0.02);
    if (opts.track) {
      this.track({
        stop: () => {
          g.gain.cancelScheduledValues(ctx.currentTime);
          g.gain.setValueAtTime(0.0001, ctx.currentTime);
          src.stop(ctx.currentTime + 0.005);
        },
      });
    }
  }

  /** Punchy retro sub-thud (sine pitch drop + filtered body click). */
  thud(at: number, fromHz = 150, toHz = 44, dur = 0.22, gain = 0.48, track = false) {
    this.voice({ freq: fromHz, toFreq: toHz, at, dur, wave: 'sine', gain, attack: 0.004, reverb: 0.3, track, unkeyed: 'drum' });
    this.noiseBurst({ at, dur: 0.035, type: 'lowpass', filterHz: 480, gain: gain * 0.45, track });
  }
}
