import { playSingularityBloom, playSingularityScore, renderScoreBed, type ScoreBed, type ScoreCues } from './singularity-score';
import { enforce } from '../core/enforce';
import { ALL_LAYER_IDS, type LayerId } from '../core/layers';
import { C_PENTATONIC, hzOf, nearestInKey, sfxHz, type NoteName } from './tonal';
import { LAYER_ART } from '../layers';
import type { TierId } from '../core/tiers';
import { CASCADE, TEASE_AT, WOMM } from '../render/reaction-fx';
import type { TitleGlitchKind } from '../ui/title-logo';

/** The sample rate the finale score's bed renders at (see prepareSingularityScore). */
const SCORE_BED_RATE = 22050;

/** Scale degree `d` of C major from C5, the home note of every game sound effect (docs/sound.md, "Tonal map"). */
const N = (d: number) => sfxHz(d);
/** The same an octave down, home C4: the climb, the chords and the title. */
const N4 = (d: number) => sfxHz(d, -1);

/**
 * Rich, layered procedural Web Audio API sound engine for Nullion.
 *
 * Features:
 * - Procedural stereo ConvolverNode reverb whose wet mix adapts to the current layer
 * - 2-operator FM synthesis (glassy, metallic, bell-like textures) + WaveShaperNode bitcrushing
 * - Custom NES/C64 pulse-width periodic waves (25%, 12.5%), detuned unison, sub-bass thuds, LFSR noise
 * - Subtle crossfading layer hardware ambience bed (dead silence in Ring −2 and during WOMM freeze)
 * - StereoPannerNode + synchronized volume swells for Race condition, Memory leak, and Heisenbug
 * - Quiet title-screen glitch micro-foley
 * - OfflineAudioContext WAV export helper
 */

export type VolumeLevel = 1 | 2 | 3 | 4;
export type LegacyVolumeLevel = 'low' | 'medium' | 'high';
export type SoundMode = 'full' | 'sfx' | 'off';

export function normalizeVolume(level: unknown): VolumeLevel {
  if (level === 1 || level === 2 || level === 3 || level === 4) return level;
  if (level === 'low') return 1;
  if (level === 'medium') return 3;
  if (level === 'high') return 4;
  return 3;
}

const VOLUME_GAIN: Record<VolumeLevel, number> = { 1: 0.25, 2: 0.5, 3: 0.72, 4: 0.96 };

export type Timbre = {
  wave: OscillatorType | 'pulse25' | 'pulse12';
  filterHz: number;
  q: number;
  gainScale: number;
  reverbWet: number;
  short?: boolean;
};

/** The layer's synth timbre and space depth (`LAYER_ART[layer].sound`). */
const timbreFor = (layer: LayerId): Timbre => LAYER_ART[layer].sound.timbre;

/** Time stops in some layers (SMM): no ambience, no critter or event sounds. */
const isSilent = (layer: LayerId): boolean => LAYER_ART[layer].frozenTime === true;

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
 * What a layer's sound recipes (src/layers/<layer>.ts) may play: the engine's voices, bound to the live audio
 * context. A recipe schedules at `t` (the context's current time) and never touches the context itself.
 */
export interface SoundKit {
  voice(opts: VoiceOpts): void;
  fmVoice(opts: FmVoiceOpts): void;
  noiseBurst(opts: NoiseBurstOpts): void;
  /** Punchy retro sub-thud at `at`. */
  thud(at: number, fromHz?: number, toHz?: number, dur?: number, gain?: number): void;
}

/** One layer sound recipe: `t` is the audio clock now, `pan` the call's stereo position. */
export type SoundRecipe = (k: SoundKit, t: number, pan: number) => void;

/** One voice of a layer's room-tone bed, pitched off the layer's `root` (docs/sound.md, "Tonal map"). */
export interface Drone {
  /** Semitones above the layer's root; root plus interval must be a note of the layer's key. */
  interval: number;
  /** Fine detune in cents, for a deliberate beating pair (Ring −1's twin). */
  cents?: number;
  wave: OscillatorType;
  filterHz: number;
  gain: number;
}

/**
 * How every bed moves (docs/sound.md, "Background noise"): no voice is a steady tone. Each drone swells slowly
 * (its own period, `breathMinSec` plus up to `breathSpreadSec`, down to `1 - breathDepth` of its gain and back),
 * with a twin `twinCents` sharp at `twinGain` for a slow chorus; and the whole bed thins to `thinLevel` once you have
 * been on one layer for `thinAfterSec` (time constant `thinTau`), so it is room tone you notice by its absence.
 * A new layer starts a fresh bed at full level.
 */
export const BED = {
  breathMinSec: 19,
  breathSpreadSec: 10,
  breathDepth: 0.4,
  twinCents: 6,
  twinGain: 0.45,
  thinAfterSec: 75,
  thinLevel: 0.3,
  thinTau: 8,
} as const;

/** Everything the sound engine knows about a layer; the engine holds no per-layer tables of its own. */
export interface SoundProfile {
  timbre: Timbre;
  /** The layer's home note: Daily and Endless fall down C minor, True Endless sits in C major (src/audio/tonal.ts). */
  root: NoteName;
  /** Level of the looping room-tone bed. */
  ambienceLevel: number;
  /** Oscillators of the bed (none: no bed). */
  drones: readonly Drone[];
  /** The short blip when a critter despawns. */
  critterExit: { freq: number; crush: boolean };
  /** A critter's call; none: this layer's critters are silent. */
  critterCall?: SoundRecipe;
  /** Event-driven micro-foley; none: this layer has none. */
  artifact?: SoundRecipe;
  /** The sound of one of the setpiece's visible events (`setpiece.event`); none: the setpiece is silent. */
  setpiece?: SoundRecipe;
  /** The boundary-crossing sound; none: the engine's default layered blip. */
  cross?: (k: SoundKit, t: number) => void;
}

interface ActiveNode {
  stop: () => void;
}

/** Build a band-limited pulse wave of duty cycle `duty` (e.g. 0.25 or 0.125). */
function makePulseWave(ctx: BaseAudioContext, duty: number): PeriodicWave | null {
  if (typeof ctx.createPeriodicWave !== 'function') return null;
  const harmonics = 24;
  const real = new Float32Array(harmonics);
  const imag = new Float32Array(harmonics);
  for (let n = 1; n < harmonics; n++) {
    imag[n] = (2 / (n * Math.PI)) * Math.sin(n * Math.PI * duty);
  }
  return ctx.createPeriodicWave(real, imag);
}

/** Build a stepped WaveShaper quantization curve for authentic retro bitcrushing. */
function makeBitcrushCurve(bits: number): Float32Array<ArrayBuffer> {
  const n = 256;
  const curve = new Float32Array(new ArrayBuffer(n * 4));
  const steps = Math.pow(2, bits);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = Math.round(x * steps) / steps;
  }
  return curve;
}

/** Build a tiny stereo procedural impulse response for subtle room/chamber reverb. */
function makeImpulse(ctx: BaseAudioContext, seconds = 0.42): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const decay = Math.pow(1 - i / len, 2.6);
      const raw = (Math.random() * 2 - 1) * decay;
      lp = lp * 0.65 + raw * 0.35;
      d[i] = lp;
    }
  }
  return buf;
}

/** Encode a mono/stereo AudioBuffer to a 16-bit PCM WAV Blob (for exporting to `sounds/`). */
export function encodeWav(buf: AudioBuffer): Blob {
  const ch = buf.numberOfChannels;
  const len = buf.length;
  const rate = buf.sampleRate;
  const dataBytes = len * ch * 2;
  const ab = new ArrayBuffer(44 + dataBytes);
  const v = new DataView(ab);
  const str = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i));
  };
  str(0, 'RIFF');
  v.setUint32(4, 36 + dataBytes, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, ch, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * ch * 2, true);
  v.setUint16(32, ch * 2, true);
  v.setUint16(34, 16, true);
  str(36, 'data');
  v.setUint32(40, dataBytes, true);
  let off = 44;
  for (let i = 0; i < len; i++) {
    for (let c = 0; c < ch; c++) {
      const s = Math.max(-1, Math.min(1, buf.getChannelData(c)[i] ?? 0));
      v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      off += 2;
    }
  }
  return new Blob([ab], { type: 'audio/wav' });
}

interface AmbienceBed {
  layer: LayerId;
  gain: GainNode;
  stop: () => void;
}

export class SoundEngine {
  private ctx: BaseAudioContext | null = null;
  private master: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private pulse25: PeriodicWave | null = null;
  private pulse12: PeriodicWave | null = null;
  private crushCurve: Float32Array<ArrayBuffer> | null = null;
  private reactionNodes: ActiveNode[] = [];
  private ambience: AmbienceBed | null = null;
  private currentLayer: LayerId = 'application';
  private ambienceFrozen = false;
  private ambienceEnabled = true;
  private duckUntil = 0;
  private duckTimer = 0;
  private lastEventAt = 0;
  private unlocked = false;
  /** The tab is hidden or the window unfocused: everything is silent (not configurable, owner 2026-11-28). */
  private backgrounded = false;
  private volume: VolumeLevel = 3;
  mode: SoundMode = 'full';
  enabled = true;

  /**
   * Silence everything while the page is in the background (tab hidden or window unfocused), so a tab left open
   * never makes a mystery noise: the AudioContext is suspended, which stops every sound at once (ambience, drones,
   * reactions), and nothing new plays (ensureCtx returns null) until the page is back. Fixed behaviour, no setting.
   */
  setBackground(background: boolean) {
    if (background === this.backgrounded) return;
    this.backgrounded = background;
    const ctx = this.ctx as AudioContext | null;
    if (!ctx || !('state' in ctx)) return;
    if (background) {
      if (ctx.state === 'running') void ctx.suspend();
    } else if (this.unlocked && this.enabled && ctx.state === 'suspended') {
      void ctx.resume();
    }
  }

  /** Lazily create and unlock the AudioContext on a user gesture. */
  unlock() {
    this.unlocked = true;
    if (!this.enabled || this.backgrounded) return;
    const ctx = this.ensureCtx();
    if (ctx && 'state' in ctx && (ctx as AudioContext).state === 'suspended') {
      void (ctx as AudioContext).resume();
    }
    this.syncAmbience();
  }

  /** Set sound mode: 'full' (SFX + ambience), 'sfx' (SFX only, quiet between prompts), or 'off' (muted). */
  setMode(mode: SoundMode) {
    this.mode = mode;
    this.enabled = mode !== 'off';
    this.ambienceEnabled = mode === 'full';
    if (!this.enabled) {
      this.stopReactions();
      this.stopAmbience();
    } else if (!this.ambienceEnabled) {
      this.stopAmbience();
    } else {
      this.syncAmbience();
    }
    this.applyMasterGain();
  }

  setEnabled(on: boolean) {
    this.setMode(on ? (this.mode === 'off' ? 'full' : this.mode) : 'off');
  }

  /** Automatically duck the ambience bed by ~10 dB while an active SFX/reaction/crossing plays. */
  private duckAmbience(durSec: number) {
    if (!this.ambience || !this.ctx || this.ambienceFrozen || isSilent(this.currentLayer)) return;
    const now = this.ctx.currentTime;
    const end = now + durSec;
    if (end > this.duckUntil) this.duckUntil = end;
    const base = this.ambienceLevel(this.currentLayer);
    this.ambience.gain.gain.cancelScheduledValues(now);
    this.ambience.gain.gain.setTargetAtTime(base * 0.45, now, 0.025);
    clearTimeout(this.duckTimer);
    if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
      const ms = Math.max(80, Math.round((this.duckUntil - now) * 1000));
      this.duckTimer = window.setTimeout(() => {
        if (!this.ambience || !this.ctx || this.ambienceFrozen || isSilent(this.currentLayer)) return;
        this.ambience.gain.gain.setTargetAtTime(this.ambienceLevel(this.currentLayer), this.ctx.currentTime, 0.22);
      }, ms);
    }
  }

  /**
   * Event-driven micro-foley for a visible on-screen event (rate-limited so it stays sparse). Returns whether the
   * event is due: true even when sound is off, so the sound cues (src/render/sound-cues.ts) keep the same pace muted.
   */
  playAmbientEvent(layer: LayerId): boolean {
    if (!LAYER_ART[layer].sound.artifact || !this.worldEventDue(layer)) return false;
    const ctx = this.worldCtx();
    if (ctx) this.playAmbienceArtifact(ctx, layer);
    return true;
  }

  /** The layer's setpiece event sound (`sound.setpiece`), under the same rate limit; returns whether it was due. */
  playSetpieceEvent(layer: LayerId): boolean {
    const recipe = LAYER_ART[layer].sound.setpiece;
    enforce(recipe, `sound: layer ${layer} has a setpiece event but no sound.setpiece`);
    if (!this.worldEventDue(layer)) return false;
    const ctx = this.worldCtx();
    if (ctx) recipe(this.kit(ctx), ctx.currentTime, (Math.random() - 0.5) * 0.8);
    return true;
  }

  /**
   * Whether a rate-limited world sound is due now (one every 1.8 s at most). Counted whether or not sound is on, so
   * muting changes what you hear, never what the world shows.
   */
  private worldEventDue(layer: LayerId): boolean {
    if (this.ambienceFrozen || isSilent(layer)) return false;
    const nowMs = performance.now();
    if (nowMs - this.lastEventAt < 1800) return false;
    this.lastEventAt = nowMs;
    return true;
  }

  /** The audio context when world sounds are audible now, else null. */
  private worldCtx(): BaseAudioContext | null {
    if (!this.ambienceEnabled || !this.enabled) return null;
    if (!this.ctx || !('state' in this.ctx) || (this.ctx as AudioContext).state !== 'running') return null;
    return this.ctx;
  }

  /**
   * Subtle exit micro-sound when a critter reaches the end of its lifespan (e.g. "GC'd!", "paged out!"). Returns
   * whether the exit makes a sound on this layer, heard or not (the sound cue follows it).
   */
  playCritterExit(layer: LayerId, pan: number): boolean {
    if (this.ambienceFrozen || isSilent(layer)) return false;
    const ctx = this.worldCtx();
    if (!ctx) return true;
    const t = ctx.currentTime;
    const p = Math.max(-0.85, Math.min(0.85, pan));
    const tm = timbreFor(layer);
    const exit = LAYER_ART[layer].sound.critterExit;
    // Short descending dissolve blip
    this.voice(ctx, {
      freq: exit.freq,
      toFreq: 160,
      at: t,
      dur: 0.12,
      wave: tm.wave,
      filterHz: tm.filterHz * 0.6,
      gain: 0.16 * tm.gainScale,
      pan: p,
      crush: exit.crush,
    });
    return true;
  }

  /**
   * A critter's call (the layer's `sound.critterCall`), stereo-panned to the critter's x position on screen and tuned
   * to C major pentatonic (`pentatonicKit`). Returns whether the call makes a sound on this layer, heard or not.
   */
  playCritter(layer: LayerId, pan: number): boolean {
    const call = LAYER_ART[layer].sound.critterCall;
    if (!call || this.ambienceFrozen || isSilent(layer)) return false;
    const ctx = this.worldCtx();
    if (!ctx) return true;
    call(this.pentatonicKit(ctx), ctx.currentTime, Math.max(-0.85, Math.min(0.85, pan)));
    return true;
  }

  /**
   * The kit with every pitch it is given moved to the nearest note of C major pentatonic (C D E G A), glide ends too:
   * critter calls keep their own random spread but always land in the game's key (owner, 2026-12-06, SFX lab E5).
   */
  private pentatonicKit(ctx: BaseAudioContext): SoundKit {
    const snap = (hz: number | undefined) => (hz === undefined ? undefined : nearestInKey(hz, C_PENTATONIC));
    return {
      ...this.kit(ctx),
      voice: (o) => this.voice(ctx, { ...o, freq: snap(o.freq)!, toFreq: snap(o.toFreq) }),
      fmVoice: (o) => this.fmVoice(ctx, { ...o, carrierHz: snap(o.carrierHz)!, toCarrierHz: snap(o.toCarrierHz) }),
    };
  }

  /** The engine's voices bound to `ctx`, for a layer's sound recipes. */
  private kit(ctx: BaseAudioContext): SoundKit {
    return {
      voice: (opts) => this.voice(ctx, opts),
      fmVoice: (opts) => this.fmVoice(ctx, opts),
      noiseBurst: (opts) => this.noiseBurst(ctx, opts),
      thud: (at, fromHz, toHz, dur, gain) => this.thud(ctx, at, fromHz, toHz, dur, gain),
    };
  }

  setVolume(level: VolumeLevel | LegacyVolumeLevel) {
    this.volume = normalizeVolume(level);
    this.applyMasterGain();
  }

  private applyMasterGain() {
    if (this.master && this.ctx) {
      this.master.gain.setValueAtTime(this.enabled ? VOLUME_GAIN[this.volume] : 0, this.ctx.currentTime);
    }
  }

  /** Cancel any in-flight scheduled tier reaction tones (e.g. on early unwind or restart). */
  stopReactions() {
    for (const n of this.reactionNodes) {
      try {
        n.stop();
      } catch {
        // Already stopped
      }
    }
    this.reactionNodes.length = 0;
  }

  /** Update the subtle hardware ambience bed & reverb depth for the current layer. */
  setLayer(layer: LayerId) {
    if (layer === this.currentLayer && this.ambience) return;
    this.currentLayer = layer;
    this.updateReverbForLayer(layer);
    this.syncAmbience();
  }

  /** Silence the ambience bed during frozen states (WOMM freeze / Ring −2). */
  setAmbienceFrozen(frozen: boolean) {
    if (frozen === this.ambienceFrozen) return;
    this.ambienceFrozen = frozen;
    if (this.ambience && this.ctx) {
      const now = this.ctx.currentTime;
      const target = frozen || isSilent(this.currentLayer) ? 0.0001 : this.ambienceLevel(this.currentLayer);
      this.ambience.gain.gain.cancelScheduledValues(now);
      this.ambience.gain.gain.setTargetAtTime(target, now, 0.04);
    }
  }

  private ambienceLevel(layer: LayerId): number {
    return LAYER_ART[layer].sound.ambienceLevel;
  }

  private stopAmbience() {
    if (!this.ambience) return;
    try {
      this.ambience.stop();
    } catch {
      // Ignore already-stopped nodes
    }
    this.ambience = null;
  }

  private syncAmbience() {
    if (!this.enabled || !this.ambienceEnabled || !this.ctx || !this.master) return;
    // Don't start looping ambience on an OfflineAudioContext (used for WAV export).
    if (!('state' in this.ctx) || (this.ctx as AudioContext).state !== 'running') return;
    const layer = this.currentLayer;
    if (this.ambience?.layer === layer) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const prev = this.ambience;
    if (prev) {
      prev.gain.gain.cancelScheduledValues(now);
      prev.gain.gain.setTargetAtTime(0.0001, now, 0.12);
      const toStop = prev;
      setTimeout(() => {
        try {
          toStop.stop();
        } catch {
          // ignore
        }
      }, 450);
      this.ambience = null;
    }

    if (isSilent(layer)) return; // Ring −2 is dead silent.

    const bedGain = ctx.createGain();
    const target = this.ambienceFrozen ? 0.0001 : this.ambienceLevel(layer);
    bedGain.gain.setValueAtTime(0.0001, now);
    bedGain.gain.setTargetAtTime(target, now, 0.25);
    bedGain.connect(this.master);

    // Idle thinning: full for BED.thinAfterSec on this layer, then down to BED.thinLevel. Kept apart from bedGain,
    // which ducking and freezing drive.
    const thin = ctx.createGain();
    thin.gain.setValueAtTime(1, now);
    thin.gain.setTargetAtTime(BED.thinLevel, now + BED.thinAfterSec, BED.thinTau);
    thin.connect(bedGain);

    const stops: (() => void)[] = [];
    const { root, drones } = LAYER_ART[layer].sound;
    const layerIx = ALL_LAYER_IDS.indexOf(layer);
    drones.forEach((d, i) => {
      const freq = hzOf(root, d.interval);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(d.filterHz, now);
      // Breathing: the voice's gain sits at the middle of its range and a slow sine LFO swings it.
      const g = ctx.createGain();
      g.gain.setValueAtTime(d.gain * (1 - BED.breathDepth / 2), now);
      const period = BED.breathMinSec + ((i * 7 + layerIx * 3) % (BED.breathSpreadSec + 1));
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(1 / period, now);
      const lfoAmt = ctx.createGain();
      lfoAmt.gain.setValueAtTime((d.gain * BED.breathDepth) / 2, now);
      lfo.connect(lfoAmt);
      lfoAmt.connect(g.gain);
      // The voice and its slightly sharp twin (a slow chorus, never a dead-still sine).
      const osc = ctx.createOscillator();
      osc.type = d.wave;
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(d.cents ?? 0, now);
      const twin = ctx.createOscillator();
      twin.type = d.wave;
      twin.frequency.setValueAtTime(freq, now);
      twin.detune.setValueAtTime((d.cents ?? 0) + BED.twinCents, now);
      const twinG = ctx.createGain();
      twinG.gain.setValueAtTime(BED.twinGain, now);
      osc.connect(f);
      twin.connect(twinG);
      twinG.connect(f);
      f.connect(g);
      g.connect(thin);
      for (const o of [osc, twin, lfo]) {
        o.start(now);
        stops.push(() => o.stop());
      }
    });

    this.ambience = {
      layer,
      gain: bedGain,
      stop: () => {
        for (const s of stops) s();
      },
    };
  }

  /** Subtle, unmistakably in-game chiptune micro-artifacts triggered by visible on-screen events. */
  private playAmbienceArtifact(ctx: BaseAudioContext, layer: LayerId) {
    const t = ctx.currentTime;
    const pan = (Math.random() - 0.5) * 1.1;
    LAYER_ART[layer].sound.artifact?.(this.kit(ctx), t, pan);
  }

  private updateReverbForLayer(layer: LayerId) {
    if (!this.reverbSend || !this.ctx) return;
    this.reverbSend.gain.setValueAtTime(timbreFor(layer).reverbWet, this.ctx.currentTime);
  }

  /** Attach an existing BaseAudioContext (used by offline WAV export). */
  private attachContext(ctx: BaseAudioContext) {
    const master = ctx.createGain();
    master.gain.setValueAtTime(this.enabled ? VOLUME_GAIN[this.volume] : 0, ctx.currentTime);

    let out: AudioNode = master;
    if (typeof ctx.createDynamicsCompressor === 'function') {
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-14, ctx.currentTime);
      comp.knee.setValueAtTime(12, ctx.currentTime);
      comp.ratio.setValueAtTime(4, ctx.currentTime);
      comp.attack.setValueAtTime(0.004, ctx.currentTime);
      comp.release.setValueAtTime(0.12, ctx.currentTime);
      master.connect(comp);
      out = comp;
    }
    out.connect(ctx.destination);

    // Parallel procedural stereo reverb send
    let reverbSend: GainNode | null = null;
    if (typeof ctx.createConvolver === 'function') {
      reverbSend = ctx.createGain();
      reverbSend.gain.setValueAtTime(timbreFor(this.currentLayer).reverbWet, ctx.currentTime);
      const conv = ctx.createConvolver();
      conv.buffer = makeImpulse(ctx, 0.42);
      reverbSend.connect(conv);
      conv.connect(out);
    }

    this.ctx = ctx;
    this.master = master;
    this.reverbSend = reverbSend;
    this.noiseBuf = null;
    this.pulse25 = makePulseWave(ctx, 0.25);
    this.pulse12 = makePulseWave(ctx, 0.125);
    this.crushCurve = makeBitcrushCurve(4);
  }

  private ensureCtx(): BaseAudioContext | null {
    if (!this.enabled || this.backgrounded) return null;
    if (this.ctx) {
      if (this.unlocked && 'state' in this.ctx && (this.ctx as AudioContext).state === 'suspended') {
        void (this.ctx as AudioContext).resume();
      }
      return this.ctx;
    }
    // In browsers with User Activation API, skip creating an AudioContext before any gesture to avoid autoplay warnings.
    const ua =
      typeof navigator !== 'undefined'
        ? (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation
        : undefined;
    if (!this.unlocked && ua && !ua.hasBeenActive) return null;
    const Ctor =
      typeof window !== 'undefined'
        ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)
        : undefined;
    if (!Ctor) return null;
    this.attachContext(new Ctor());
    return this.ctx;
  }

  private noise(ctx: BaseAudioContext): AudioBuffer {
    if (this.noiseBuf) return this.noiseBuf;
    const len = Math.floor(ctx.sampleRate * 1.0);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let hold = 0;
    for (let i = 0; i < len; i++) {
      if (i % 2 === 0) hold = Math.random() * 2 - 1;
      data[i] = hold;
    }
    this.noiseBuf = buf;
    return buf;
  }

  private applyWave(osc: OscillatorNode, wave: Timbre['wave']) {
    if (wave === 'pulse25' && this.pulse25 && typeof osc.setPeriodicWave === 'function') {
      osc.setPeriodicWave(this.pulse25);
    } else if (wave === 'pulse12' && this.pulse12 && typeof osc.setPeriodicWave === 'function') {
      osc.setPeriodicWave(this.pulse12);
    } else {
      osc.type = wave === 'pulse25' || wave === 'pulse12' ? 'square' : wave;
    }
  }

  /** Route a voice's output gain through optional bitcrush, stereo panner (with pan sweep), and reverb send. */
  private routeOut(
    ctx: BaseAudioContext,
    src: AudioNode,
    opts: { at: number; dur: number; pan?: number; toPan?: number; crush?: boolean; reverb?: number },
  ) {
    let node = src;
    if (opts.crush && this.crushCurve && typeof ctx.createWaveShaper === 'function') {
      const ws = ctx.createWaveShaper();
      ws.curve = this.crushCurve;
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
    node.connect(this.master!);
    if (this.reverbSend && (opts.reverb ?? 1) > 0) {
      if (opts.reverb !== undefined && opts.reverb !== 1) {
        const send = ctx.createGain();
        send.gain.setValueAtTime(opts.reverb, opts.at);
        node.connect(send);
        send.connect(this.reverbSend);
      } else {
        node.connect(this.reverbSend);
      }
    }
  }

  private voice(
    ctx: BaseAudioContext,
    opts: VoiceOpts,
  ) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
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
    this.routeOut(ctx, g, opts);
    osc.start(opts.at);
    osc.stop(opts.at + opts.dur + 0.02);
    if (opts.track) {
      this.reactionNodes.push({
        stop: () => {
          g.gain.cancelScheduledValues(ctx.currentTime);
          g.gain.setValueAtTime(0.0001, ctx.currentTime);
          osc.stop(ctx.currentTime + 0.005);
        },
      });
    }
  }

  /** 2-operator FM synth voice for metallic, glassy, bell-like, and sci-fi non-beepy textures. */
  private fmVoice(
    ctx: BaseAudioContext,
    opts: FmVoiceOpts,
  ) {
    const car = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const outGain = ctx.createGain();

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
    this.routeOut(ctx, outGain, opts);

    mod.start(opts.at);
    car.start(opts.at);
    mod.stop(opts.at + opts.dur + 0.02);
    car.stop(opts.at + opts.dur + 0.02);
    if (opts.track) {
      this.reactionNodes.push({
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
  private layered(
    ctx: BaseAudioContext,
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
    this.voice(ctx, {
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
    this.voice(ctx, {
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
      this.voice(ctx, {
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
      this.noiseBurst(ctx, { at: opts.at, dur: 0.018, filterHz: 3400, gain: g * 0.35, pan: opts.pan, track: opts.track });
    }
  }

  private noiseBurst(
    ctx: BaseAudioContext,
    opts: NoiseBurstOpts,
  ) {
    const src = ctx.createBufferSource();
    src.buffer = this.noise(ctx);
    const f = ctx.createBiquadFilter();
    f.type = opts.type ?? 'bandpass';
    f.frequency.setValueAtTime(opts.filterHz, opts.at);
    if (opts.toFilterHz !== undefined) {
      f.frequency.exponentialRampToValueAtTime(Math.max(40, opts.toFilterHz), opts.at + opts.dur);
    }
    if (opts.q && f.Q) f.Q.setValueAtTime(opts.q, opts.at);
    const g = ctx.createGain();
    const peak = opts.gain ?? 0.28;
    const atk = opts.attack ?? 0.004;
    g.gain.setValueAtTime(0.0001, opts.at);
    g.gain.linearRampToValueAtTime(peak, opts.at + Math.min(atk, opts.dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, opts.at + opts.dur);
    src.connect(f);
    f.connect(g);
    this.routeOut(ctx, g, opts);
    src.start(opts.at);
    src.stop(opts.at + opts.dur + 0.02);
    if (opts.track) {
      this.reactionNodes.push({
        stop: () => {
          g.gain.cancelScheduledValues(ctx.currentTime);
          g.gain.setValueAtTime(0.0001, ctx.currentTime);
          src.stop(ctx.currentTime + 0.005);
        },
      });
    }
  }

  /** Punchy retro sub-thud (sine pitch drop + filtered body click). */
  private thud(ctx: BaseAudioContext, at: number, fromHz = 150, toHz = 44, dur = 0.22, gain = 0.48, track = false) {
    this.voice(ctx, { freq: fromHz, toFreq: toHz, at, dur, wave: 'sine', gain, attack: 0.004, reverb: 0.3, track, unkeyed: 'drum' });
    this.noiseBurst(ctx, { at, dur: 0.035, type: 'lowpass', filterHz: 480, gain: gain * 0.45, track });
  }

  // -------------------------------------------------------------------------------------------
  // Title-screen glitch micro-foley (quiet, only when audio is already unlocked)

  playTitleGlitch(kind: TitleGlitchKind) {
    if (!this.enabled || !this.ctx || !('state' in this.ctx) || (this.ctx as AudioContext).state !== 'running') return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const pan = (Math.random() - 0.5) * 0.9;
    switch (kind) {
      case 'mirror-flip':
        this.fmVoice(ctx, { carrierHz: N(0), toCarrierHz: N(3), modRatio: 2, modIndex: 130, at: t, dur: 0.14, gain: 0.09, pan: -0.65, toPan: 0.65, swell: true });
        this.fmVoice(ctx, { carrierHz: N(3), toCarrierHz: N(0), modRatio: 2, modIndex: 130, at: t + 0.04, dur: 0.14, gain: 0.08, pan: 0.65, toPan: -0.65, swell: true });
        break;
      case 'bitflip':
        this.voice(ctx, { freq: N(6), toFreq: N(9), at: t, dur: 0.035, wave: 'square', gain: 0.08, pan, crush: true });
        break;
      case 'mini-ghosts':
      case 'stack-echo':
        this.fmVoice(ctx, { carrierHz: N(3), modRatio: 2.5, modIndex: 140, at: t, dur: 0.09, gain: 0.09, pan, toPan: -pan });
        break;
      case 'heisenbug':
        this.noiseBurst(ctx, { at: t, dur: 0.05, type: 'bandpass', filterHz: 2600, toFilterHz: 900, gain: 0.09, pan, crush: true });
        break;
      case 'npe':
        this.thud(ctx, t, 120, 48, 0.08, 0.14);
        break;
      case 'hex-corrupt':
      case 'palette-drop':
      case 'null-zero':
      case 'binary-flash':
        this.voice(ctx, { freq: N(0), toFreq: N(-3), at: t, dur: 0.045, wave: 'pulse12', gain: 0.07, pan, crush: true });
        break;
      case 'cursor-blink':
      case 'bit-shift':
      case 'underline-link':
        this.voice(ctx, { freq: N(4), toFreq: N(5), at: t, dur: 0.025, wave: 'triangle', gain: 0.06, pan });
        break;
      default:
        this.noiseBurst(ctx, { at: t, dur: 0.02, type: 'highpass', filterHz: 3200, gain: 0.06, pan });
        break;
    }
  }

  // -------------------------------------------------------------------------------------------
  // UI & Gameplay micro-SFX

  /** Crisp chiptune keycap click for Debugger Chrome `.ui-key` & binder buttons. */
  uiClick() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    this.noiseBurst(ctx, { at: t, dur: 0.014, type: 'highpass', filterHz: 3200, gain: 0.14, reverb: 0 });
    this.voice(ctx, { freq: 740, toFreq: 480, at: t, dur: 0.028, wave: 'triangle', filterHz: 2400, gain: 0.15, reverb: 0 });
  }

  /** Pitched detent tick for Settings status switches (0..2) and 4-bar volume steps (0..3). */
  uiSwitch(stop: number) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const freqs = [N(0), N(2), N(4), N(7)];
    const freq = freqs[Math.max(0, Math.min(freqs.length - 1, Math.round(stop)))]!;
    this.noiseBurst(ctx, { at: t, dur: 0.011, type: 'bandpass', filterHz: 2800, gain: 0.13, reverb: 0 });
    this.voice(ctx, { freq, toFreq: freq * 1.06, at: t, dur: 0.032, wave: 'pulse25', filterHz: 2600, gain: 0.14, reverb: 0 });
  }

  /** Title "Unwind the stack" dive: layered descending plunge + FM shimmer + air rush. */
  diveStart() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const tm = timbreFor('application');
    this.noiseBurst(ctx, { at: t, dur: 0.3, type: 'bandpass', filterHz: 2000, toFilterHz: 280, q: 1.6, gain: 0.26 });
    [N4(7), N4(4), N4(0)].forEach((f, i) => {
      this.layered(ctx, { freq: f, at: t + i * 0.055, dur: 0.18, tm, gain: 0.34, sub: i === 2, click: true });
    });
    this.fmVoice(ctx, { carrierHz: N4(7), toCarrierHz: N4(0), modRatio: 2, modIndex: 180, at: t, dur: 0.24, gain: 0.18 });
  }

  /** Pre-answer 3s → 2s → 1s countdown tick: tactile mechanical key-tick + soft pitched body. */
  countdownTick(secs: number, layer: LayerId) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tm = timbreFor(layer);
    const t = ctx.currentTime;
    const freq = N(secs === 1 ? 0 : secs === 2 ? -1 : -3); // G4 · B4 · C5, climbing home
    this.noiseBurst(ctx, { at: t, dur: 0.016, type: 'highpass', filterHz: 2600, gain: 0.16 });
    this.voice(ctx, {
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
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tm = timbreFor(layer);
    const t = ctx.currentTime;
    const d = tm.short ? 0.04 : 0.12;
    this.layered(ctx, { freq: N(0), at: t, dur: d, tm, gain: 0.28, click: true });
    this.layered(ctx, { freq: N(4), at: t + 0.055, dur: d * 1.6, tm, gain: 0.32, sub: true });
    this.fmVoice(ctx, { carrierHz: N(4), modRatio: 3, modIndex: 160, at: t + 0.055, dur: 0.16, gain: 0.16 });
  }

  /** Watchdog low-time warning tick (5s..1s). */
  lowTimeTick(layer: LayerId) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tm = timbreFor(layer);
    const t = ctx.currentTime;
    this.noiseBurst(ctx, { at: t, dur: 0.018, type: 'bandpass', filterHz: 2200, gain: 0.22 });
    this.voice(ctx, { freq: N(-9), toFreq: N(-10), at: t, dur: 0.055, wave: 'pulse25', filterHz: tm.filterHz * 0.7, gain: 0.24 });
  }

  /** Rejected guess: bit-crushed fault buzz + mechanical bonk. */
  reject(layer: LayerId) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tm = timbreFor(layer);
    const t = ctx.currentTime;
    this.thud(ctx, t, 140, 68, 0.12, 0.34);
    this.voice(ctx, { freq: N(-11), toFreq: N(-16), at: t, dur: 0.14, wave: 'sawtooth', filterHz: 1100, toFilterHz: 320, q: 2.5, gain: 0.32 * tm.gainScale, crush: true });
  }

  /** Typo suggestion ("Corrected to ..."): crisp polite upward double-chirp. */
  suggest(layer: LayerId) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tm = timbreFor(layer);
    const t = ctx.currentTime;
    this.layered(ctx, { freq: N(-1), at: t, dur: 0.07, tm, gain: 0.24, click: true });
    this.layered(ctx, { freq: N(2), at: t + 0.055, dur: 0.1, tm, gain: 0.28 });
  }

  /** Watchdog timeout bark: heavy bit-crushed two-tone fault alarm + sub-drop. */
  bark() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    this.thud(ctx, t, 180, 60, 0.24, 0.46);
    this.voice(ctx, { freq: N(-8), at: t, dur: 0.14, wave: 'sawtooth', filterHz: 1400, toFilterHz: 500, q: 2, gain: 0.36, crush: true });
    this.voice(ctx, { freq: N(-12), toFreq: N(-18), at: t + 0.14, dur: 0.34, wave: 'sawtooth', filterHz: 1100, toFilterHz: 260, q: 2.5, gain: 0.4, crush: true });
    this.noiseBurst(ctx, { at: t + 0.14, dur: 0.12, type: 'bandpass', filterHz: 600, gain: 0.26 });
  }

  /** "Unwind further" button press: tactile mechanical relay switch + downward blip. */
  unwind(layer: LayerId) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tm = timbreFor(layer);
    const t = ctx.currentTime;
    this.noiseBurst(ctx, { at: t, dur: 0.02, type: 'highpass', filterHz: 3000, gain: 0.26 });
    this.layered(ctx, { freq: N(2), toFreq: N(-3), at: t, dur: 0.08, tm, gain: 0.28 });
  }

  /** End-of-day backtrace reveal: warm resolved FM + chiptune chord. */
  endOfDay() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const tm = timbreFor('application');
    this.thud(ctx, t, 130, 65, 0.38, 0.36);
    [N4(7), N4(9), N4(11), N4(14)].forEach((f, i) => {
      const pan = -0.45 + i * 0.3;
      this.layered(ctx, { freq: f, at: t + i * 0.08, dur: 0.45, tm, gain: 0.28, sub: i === 0, pan });
      this.fmVoice(ctx, { carrierHz: f, modRatio: 2, modIndex: 110, at: t + i * 0.08, dur: 0.42, gain: 0.14, pan });
    });
  }

  // -------------------------------------------------------------------------------------------
  // Motion-synced Dive & Cursor Morph SFX

  /** Plays right when a dive actually starts moving (synced with cursor plunge & speedlines). */
  playDive(frames: number, tier: TierId, layer: LayerId, durMs: number) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const dur = Math.min(1.4, Math.max(0.22, durMs / 1000));
    if (tier === 'womm' || frames <= 1) {
      this.voice(ctx, { freq: N(-9), toFreq: N(-12), at: t, dur: Math.min(0.28, dur), wave: 'triangle', filterHz: 1100, gain: 0.24 });
      return;
    }
    const big = frames >= 5;
    this.noiseBurst(ctx, {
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
    this.voice(ctx, {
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

  /** Crisp FM crystalline shimmer when the cursor mutates into a new layer's form. */
  playMorph(layer: LayerId) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tm = timbreFor(layer);
    const t = ctx.currentTime;
    this.noiseBurst(ctx, { at: t, dur: 0.03, type: 'highpass', filterHz: 3200, gain: 0.2 });
    this.fmVoice(ctx, { carrierHz: N(1), toCarrierHz: N(5), modRatio: 3.5, modIndex: 220, at: t, dur: 0.14, gain: 0.22 * tm.gainScale });
  }

  // -------------------------------------------------------------------------------------------
  // Tier Reactions (locked to reaction-fx.ts timelines)

  playTier(tier: TierId, layer: LayerId) {
    this.stopReactions();
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.duckAmbience(tier === 'womm' ? 3.8 : tier === 'bitflip' ? 2.4 : 1.0);
    const tm = timbreFor(layer);
    const t = ctx.currentTime;

    switch (tier) {
      case 'off-by-one': {
        // A half step slip down, on C major's own half step: F4 → E4.
        this.layered(ctx, { freq: N(-4), at: t, dur: 0.11, tm, gain: 0.34, click: true, pan: -0.25, track: true });
        this.layered(ctx, { freq: N(-5), at: t + 0.11, dur: 0.18, tm, gain: 0.3, sub: true, pan: 0.25, track: true });
        break;
      }
      case 'npe': {
        // Bit-crushed glitch crunch + downward void sweep + heavy sub-thud
        this.noiseBurst(ctx, { at: t, dur: 0.045, type: 'highpass', filterHz: 2800, gain: 0.34, crush: true, track: true });
        this.voice(ctx, { freq: N(1), toFreq: N(-21), at: t, dur: 0.28, wave: 'pulse25', filterHz: 2600, toFilterHz: 180, q: 3, gain: 0.38, crush: true, track: true });
        this.thud(ctx, t + 0.22, 130, 38, 0.24, 0.54, true);
        this.noiseBurst(ctx, { at: t + 0.22, dur: 0.12, type: 'bandpass', filterHz: 320, gain: 0.28, track: true });
        break;
      }
      case 'leak': {
        // 4 cascading echoes drifting across the stereo field (-0.7 → +0.7) with volume swells!
        const pans = [-0.7, -0.22, 0.26, 0.72];
        [0, 0.16, 0.34, 0.54].forEach((dt, i) => {
          // Drips down the scale from D5, each sagging 3% as it falls.
          const f = N(1 - i);
          const pan = pans[i]!;
          this.layered(ctx, {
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
          this.fmVoice(ctx, {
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
          this.fmVoice(ctx, { carrierHz: f, modRatio: 2.75, modIndex: 280, at: atA, dur: 0.12, gain: surgeA, pan: -0.75, toPan: 0.25, swell: true, track: true });
          this.fmVoice(ctx, { carrierHz: f, detune: 51, modRatio: 3.1, modIndex: 310, at: atB, dur: 0.12, gain: surgeB, pan: 0.75, toPan: -0.25, swell: true, track: true });
          this.voice(ctx, { freq: f, at: atA, dur: 0.1, wave: 'pulse25', filterHz: 3000, gain: surgeA * 0.75, pan: -0.65, track: true });
          this.voice(ctx, { freq: f, detune: 51, at: atB, dur: 0.1, wave: 'pulse12', filterHz: 2600, gain: surgeB * 0.75, pan: 0.65, track: true });
        });
        this.thud(ctx, t, 150, 70, 0.18, 0.36, true);
        break;
      }
      case 'heisenbug': {
        // Glassy FM shimmer cloud sweeping across the stereo field (-0.75 → +0.75) with matching volume swell peaking at TEASE_AT!
        const swellAt = t + TEASE_AT / 1000;
        this.fmVoice(ctx, { carrierHz: N(-2), toCarrierHz: N(2), modRatio: 2.41, modIndex: 260, at: t, dur: 0.62, gain: 0.3, swell: true, pan: -0.75, toPan: 0.75, track: true });
        this.fmVoice(ctx, { carrierHz: N(2), toCarrierHz: N(6), modRatio: 1.41, modIndex: 220, at: t + 0.08, dur: 0.64, gain: 0.24, swell: true, pan: 0.75, toPan: -0.75, track: true });
        this.noiseBurst(ctx, { at: swellAt, dur: 0.5, type: 'bandpass', filterHz: 2800, toFilterHz: 700, q: 3.5, gain: 0.26, attack: 0.12, pan: -0.6, toPan: 0.6, track: true });
        [N(4), N(6), N(8)].forEach((f, i) => {
          this.fmVoice(ctx, {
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
        this.playBitflipBuildup(ctx, t);
        const inv = t + CASCADE.invert[0] / 1000;
        this.thud(ctx, inv, 165, 40, 0.44, 0.6, true);
        this.noiseBurst(ctx, { at: inv, dur: 0.24, type: 'highpass', filterHz: 2400, gain: 0.3, crush: true, track: true });
        const chord = [N4(0), N4(7), N4(9), N4(11), N4(14)];
        chord.forEach((f, i) => {
          const pan = -0.6 + i * 0.3;
          this.voice(ctx, {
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
        this.fmVoice(ctx, { carrierHz: N4(14), modRatio: 3, modIndex: 320, at: inv + 0.02, dur: 0.85, gain: 0.24, track: true });
        break;
      }
      case 'womm': {
        // Identical Bit Flip crescendo buildup → hard-cut to dead silence right before the high note at WOMM.freeze (2200ms) →
        // heavy dry "Not Responding" thump on WOMM.gray (2850ms) → dry hourglass double-click on WOMM.hourglass (3450ms).
        this.playBitflipBuildup(ctx, t);
        const grayAt = t + WOMM.gray / 1000;
        const hgAt = t + WOMM.hourglass / 1000;
        this.thud(ctx, grayAt, 115, 48, 0.26, 0.5, true);
        this.voice(ctx, { freq: N4(-6), toFreq: N4(-10), at: grayAt, dur: 0.24, wave: 'triangle', filterHz: 420, gain: 0.34, reverb: 0, track: true });
        this.noiseBurst(ctx, { at: hgAt, dur: 0.022, type: 'bandpass', filterHz: 2000, gain: 0.26, reverb: 0, track: true });
        this.voice(ctx, { freq: N4(4), at: hgAt, dur: 0.045, wave: 'square', filterHz: 1200, gain: 0.22, reverb: 0, track: true });
        this.voice(ctx, { freq: N4(2), at: hgAt + 0.06, dur: 0.05, wave: 'square', filterHz: 1000, gain: 0.18, reverb: 0, track: true });
        break;
      }
    }
  }

  private playBitflipBuildup(ctx: BaseAudioContext, t: number) {
    this.noiseBurst(ctx, { at: t, dur: 0.025, type: 'highpass', filterHz: 2800, gain: 0.24, track: true });
    this.voice(ctx, { freq: N4(-7), toFreq: N4(-7) * 0.93, at: t, dur: 0.4, wave: 'pulse25', filterHz: 750, q: 2, gain: 0.32, crush: true, track: true });
    this.voice(ctx, { freq: N4(-14), at: t, dur: 0.42, wave: 'triangle', gain: 0.34, track: true });

    this.thud(ctx, t + 0.3, 150, 52, 0.22, 0.44, true);
    this.noiseBurst(ctx, { at: t + 0.3, dur: 0.18, type: 'bandpass', filterHz: 680, toFilterHz: 180, q: 2, gain: 0.34, crush: true, track: true });

    this.fmVoice(ctx, { carrierHz: N4(0), toCarrierHz: N4(3), modRatio: 2.5, modIndex: 200, at: t + 0.55, dur: 0.18, gain: 0.26, track: true });

    // Shared 18-step crescendo climbing right up to 2170ms (30ms shy of the high note / freeze fork): a smooth
    // exponential sweep from C4 to G5, every step higher than the last (owner kept this shape, 2026-12-06), so the
    // steps between its ends are deliberately not notes. Bit Flip's chord lands as the arrival; WOMM freezes on G.
    const endMs = WOMM.freeze - 30;
    const span = (endMs - 700) / 1000;
    this.noiseBurst(ctx, {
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
      this.voice(ctx, {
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
        this.voice(ctx, {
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

  /** Landing sound after a dive: tiny anticlimactic plink for +1 / WOMM, heavy sub-boom + FM chime for big dives. */
  playLand(frames: number, tier: TierId, layer: LayerId) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tm = timbreFor(layer);
    const t = ctx.currentTime;
    if (tier === 'womm' || frames <= 1) {
      this.layered(ctx, { freq: N(-9), toFreq: N(-11), at: t, dur: 0.1, tm, gain: 0.26, click: true });
    } else if (frames >= 5) {
      this.thud(ctx, t, frames >= 10 ? 180 : 150, 40, frames >= 10 ? 0.34 : 0.24, frames >= 10 ? 0.6 : 0.48);
      this.layered(ctx, { freq: frames >= 10 ? N(4) : N(1), at: t + 0.015, dur: 0.24, tm, gain: 0.34, sub: true });
      this.fmVoice(ctx, { carrierHz: frames >= 10 ? N(4) : N(1), modRatio: 2, modIndex: 180, at: t + 0.015, dur: 0.26, gain: 0.2 });
    } else {
      this.thud(ctx, t, 130, 58, 0.16, 0.34);
      this.layered(ctx, { freq: N(-4), toFreq: N(-7), at: t, dur: 0.14, tm, gain: 0.28 });
    }
  }

  /** Subtle tactile crunch/thud when a new layer block slams into the RHS application stack. */
  stackCrunch(layer: LayerId) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const tm = timbreFor(layer);
    this.thud(ctx, t, 145, 54, 0.09, 0.24);
    this.noiseBurst(ctx, { at: t, dur: 0.032, type: 'bandpass', filterHz: 1800, toFilterHz: 480, q: 1.8, gain: 0.14, crush: true, reverb: tm.reverbWet * 0.4 });
  }

  // -------------------------------------------------------------------------------------------
  // Layer Boundary Crossings

  playLayerCross(layer: LayerId) {
    this.setLayer(layer);
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.duckAmbience(0.45);
    const t = ctx.currentTime;
    const cross = LAYER_ART[layer].sound.cross;
    if (cross) cross(this.kit(ctx), t);
    else this.layered(ctx, { freq: N(-3), toFreq: N(-1), at: t, dur: 0.12, tm: timbreFor(layer), gain: 0.24, click: true });
  }

  /**
   * Landauer Singularity Finale — Act 1:
   * Progressively distorting black-hole sequence with an escalating WaveShaper overdrive/wavefold bus,
   * accelerating LFO pitch & filter warble, opposing plunging/shrieking oscillators, bit-crushed glitch
   * fragments, and a filtered noise roar cutting cleanly into the blackout (no pop sound on edge release).
   */
  singularityPull(durSec = 5.2) {
    this.stopReactions();
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.duckAmbience(durSec + 5.0);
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
    this.routeOut(ctx, busOut, { at: t, dur: durSec, reverb: 0.4 });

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
    this.reactionNodes.push({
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
      this.fmVoice(ctx, {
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
    this.noiseBurst(ctx, {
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
  singularityScore(bed: ScoreBed, cues: ScoreCues) {
    this.stopReactions();
    const ctx = this.ensureCtx();
    if (!ctx || !this.master) return;
    const rendered = this.prepareSingularityScore(bed);
    if (!rendered) return;
    this.duckAmbience(bed.wakeSec + bed.pull + 5.0);
    const wake = ctx.currentTime + 0.02;
    this.reactionNodes.push(playSingularityScore(ctx, this.master, rendered, cues, wake, wake + bed.wakeSec));
  }

  /** The finale score's bed, rendered offline once per bed timeline (see singularity-score.ts). */
  private scoreBed: { key: string; buffer: Promise<AudioBuffer> } | null = null;

  /**
   * Start rendering the finale score's bed in the background (a few seconds of audio-thread work), so it is ready
   * when the finale plays. Call it well ahead (an Endless run starting); repeat calls with the same bed are free.
   * Returns the pending buffer, or null where there is no Web Audio or sound is off.
   */
  prepareSingularityScore(bed: ScoreBed): Promise<AudioBuffer> | null {
    if (!this.enabled || typeof OfflineAudioContext === 'undefined') return null;
    const key = JSON.stringify(bed);
    if (this.scoreBed?.key !== key) {
      // 22.05 kHz: the score's lo-fi stage already cuts above 12.5 kHz, and it renders ~7x faster than at 44.1/48 kHz
      // (about 0.7 s against 5-8 s on a laptop); playback resamples.
      const buffer = renderScoreBed(bed, SCORE_BED_RATE);
      buffer.catch((err: unknown) => {
        // A failed render is a bug: surface it rather than play a silent finale.
        console.error('singularity score: the bed failed to render', err);
        throw err;
      });
      this.scoreBed = { key, buffer };
    }
    return this.scoreBed.buffer;
  }

  /** The orbit finale's pop-out: the grand C major bloom, now. */
  singularityBloom() {
    const ctx = this.ensureCtx();
    if (!ctx || !this.master) return;
    this.reactionNodes.push(playSingularityBloom(ctx, this.master, ctx.currentTime + 0.01));
  }

  /** Landauer Singularity Finale — Act 2: Intentional near-silent vacuum hold with a faint sub-throb & pre-explosion ping. */
  singularityBlackout(durSec = 1.05) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    this.voice(ctx, { freq: 42, toFreq: 34, at: t, dur: durSec, wave: 'sine', gain: 0.14, attack: 0.08, reverb: 0.2, track: true });
    this.voice(ctx, {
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
    this.noiseBurst(ctx, {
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
  singularityExplode() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    // Layered sub-drop boom
    this.thud(ctx, t, 140, 26, 0.65, 0.72, true);
    this.voice(ctx, { freq: 82.41, toFreq: 32.7, at: t, dur: 0.9, wave: 'triangle', filterHz: 420, gain: 0.44, track: true });
    // Crisp bit-crushed outward shockwave burst
    this.noiseBurst(ctx, { at: t, dur: 0.42, type: 'bandpass', filterHz: 4200, toFilterHz: 260, q: 1.4, gain: 0.44, crush: true, track: true });
    this.noiseBurst(ctx, { at: t, dur: 0.16, type: 'highpass', filterHz: 2600, gain: 0.34, track: true });
    // Radiant stereo FM shimmer arpeggio fanning outward
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      const pan = -0.75 + (i / (notes.length - 1)) * 1.5;
      this.fmVoice(ctx, {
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
      this.voice(ctx, {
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
  singularityBounce(pan = 0, intensity = 0.6) {
    if (!this.enabled || !this.ctx || !('state' in this.ctx) || (this.ctx as AudioContext).state !== 'running') return;
    const nowMs = performance.now();
    if (nowMs - this.lastBounceAt < 95) return;
    this.lastBounceAt = nowMs;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const p = Math.max(-0.85, Math.min(0.85, pan));
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const freq = scale[Math.floor(Math.random() * scale.length)]!;
    this.voice(ctx, {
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

  /**
   * Render any procedural sound offline to a 16-bit WAV Blob (for dumping into `sounds/` to inspect/edit in a DAW).
   */
  async exportWav(play: (engine: SoundEngine) => void, durationSec = 2.5, sampleRate = 44100): Promise<Blob | null> {
    const Offline =
      typeof window !== 'undefined'
        ? (window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext)
        : undefined;
    if (!Offline) return null;
    const off = new Offline(2, Math.ceil(durationSec * sampleRate), sampleRate);
    const temp = new SoundEngine();
    temp.setVolume(this.volume);
    temp.attachContext(off);
    play(temp);
    const rendered = await off.startRendering();
    return encodeWav(rendered);
  }
}

export const sound = new SoundEngine();
