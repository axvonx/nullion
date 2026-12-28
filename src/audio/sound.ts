import { makeBus, playSingularityBloom, playSingularityScore, renderScoreBed, type ScoreBed, type ScoreCues } from './singularity-score';
import { enforce } from '../core/enforce';
import { StageMusic, type StageAt } from './stage-music';
import type { Track } from './tracks';
import { playIntroBeat, type IntroBeat } from './intro-sounds';
import type { LayerId } from '../core/layers';
import { C_MAJOR, C_PENTATONIC, hzOf, nearestInKey, sfxHz, type NoteName } from './tonal';
import { LAYER_ART } from '../layers';
import type { TierId } from '../core/tiers';
import { ACT_SOUNDS } from './acts';
import type { ManualRarity } from '../game/manual';
import { DRAWER_SOUNDS, drawerUrl, RARITY_TUNE, type DrawerPlay, type DrawerSound } from './drawers';
import { WAY_SOUNDS } from './ways';
import { CASCADE, TEASE_AT, WOMM } from '../render/reaction-fx';
import type { TitleGlitchKind } from '../ui/title-logo';

/** The sample rate the finale score's bed renders at (see prepareSingularityScore). */
const SCORE_BED_RATE = 22050;

/** Scale degree `d` of C major from C5, the home note of every game sound effect (docs/sound.md, "Tonal map"). */
const N = (d: number) => sfxHz(d);
/** The same an octave down, home C4: the climb, the chords and the title. */
const N4 = (d: number) => sfxHz(d, -1);

/**
 * A beat of the reveal's tier-name effect that makes a sound (`playNameBeat`). `i` of `n` is the beat's place in a
 * run of them (a letter of the name, a checkmark, a drop), for panning and pitch.
 */
export interface NameBeat {
  beat: 'cell' | 'tip' | 'check' | 'sag' | 'deref' | 'stamp' | 'drop-back' | 'drip' | 'jitter' | 'clash' | 'ghost' | 'comet' | 'strike';
  i: number;
  n: number;
}
/** Degrees of C, E, G, C, E: the C major chord tones the reveal's runs of notes walk (as heard in SFX lab round 8). */
const CHORD_DEGREES = [0, 2, 4, 7, 9] as const;

/**
 * Rich, layered procedural Web Audio API sound engine for Nullion.
 *
 * Features:
 * - Procedural stereo ConvolverNode reverb whose wet mix adapts to the current layer
 * - 2-operator FM synthesis (glassy, metallic, bell-like textures) + WaveShaperNode bitcrushing
 * - Custom NES/C64 pulse-width periodic waves (25%, 12.5%), detuned unison, sub-bass thuds, LFSR noise
 * - A hum from one humming thing on screen (no layer bed; silent in Ring −2 and during the WOMM freeze)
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

/** A phone's speaker loses what critters and props do beside an answer, so they are somewhat louder there (owner, 2026-12-25; +9 dB, to be heard on the owner's phone). */
const PHONE_ACTS = 2.8;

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

/** One of a layer's bed voices (what its humming things play), pitched off the layer's `root` (docs/sound.md). */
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
 * How a hum sounds (docs/sound.md, "Background noise"): there is no layer bed; a layer's bed voices come out of one
 * humming thing on screen (`EntityDef.hum`, the Kernel's furnace first), panned to it, at `level` times the layer's
 * `ambienceLevel` and the thing's own pulse, fading and dulling (lowpass from `openHz` down to `openHz * dullAt`) as it
 * nears the screen's edge. Each voice has a twin `twinCents` sharp at `twinGain` for a slow chorus.
 */
export const HUM = {
  level: 1.6,
  openHz: 6000,
  dullAt: 0.15,
  twinCents: 6,
  twinGain: 0.45,
} as const;

/** Where the humming thing is: its layer, stereo position, its own visible pulse (0..1) and how far it is from the
 * screen's centre (0 centred, 1 at the edge). */
export interface HumAt {
  layer: LayerId;
  pan: number;
  level: number;
  distance: number;
}

/** Semitones each note of the arrival flourish falls from the layer's own pitch: down C major pentatonic. */
const ARRIVAL_FALL = [0, 2, 4, 7, 9, 12];

/** One note of a layer's arrival flourish: when (seconds after landing) and which of the layer's own sounds. */
export interface ArrivalNote {
  at: number;
  kind: 'critter' | 'foley' | 'setpiece' | 'cross';
}

/**
 * The arrival flourish's six notes for `layer`: its own sounds in turn (critter call, foley, setpiece, crossing,
 * those it has), each a little sooner after the last. None for a silent layer or one with no sounds of its own.
 */
export function arrivalNotes(layer: LayerId): ArrivalNote[] {
  if (isSilent(layer)) return [];
  const s = LAYER_ART[layer].sound;
  const kinds = (
    [
      ['critter', s.critterCall],
      ['foley', s.artifact],
      ['setpiece', s.setpiece],
      ['cross', s.cross],
    ] as const
  )
    .filter(([, r]) => r)
    .map(([k]) => k);
  if (!kinds.length) return [];
  return Array.from({ length: 6 }, (_, i) => ({ at: 0.42 * i * (1 - i * 0.04), kind: kinds[i % kinds.length]! }));
}

/** Everything the sound engine knows about a layer; the engine holds no per-layer tables of its own. */
export interface SoundProfile {
  timbre: Timbre;
  /** The layer's home note: Daily and Endless fall down C minor, True Endless sits in C major (src/audio/tonal.ts). */
  root: NoteName;
  /** Level of the layer's hum, when something on it hums (`setHum`). */
  ambienceLevel: number;
  /** The layer's bed voices: what a humming thing on this layer plays (`EntityDef.hum`); none: silent. */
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

interface HumBed {
  layer: LayerId;
  /** Follows the thing: its pulse and distance (`setHum`). */
  level: GainNode;
  /** Ducking under sound effects and freezing. */
  duck: GainNode;
  lp: BiquadFilterNode;
  pan: StereoPannerNode | null;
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

export class SoundEngine {
  private ctx: BaseAudioContext | null = null;
  private master: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private pulse25: PeriodicWave | null = null;
  private pulse12: PeriodicWave | null = null;
  private crushCurve: Float32Array<ArrayBuffer> | null = null;
  private reactionNodes: ActiveNode[] = [];
  private hum: HumBed | null = null;
  /** The finale's bus, for world sounds to ring out on (`ringOut`); built per context on first use. */
  private worldBus: { dry: AudioNode; wetSend: GainNode; echoSend: GainNode } | null = null;
  /** Voices route through `worldBus` while true (`ringOut`). */
  private onBus = false;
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
  /** The ways down as recordings, by id, once they are here (`wantWays`). */
  private readonly ways = new Map<string, AudioBuffer>();
  private waysWanted: string[] = [];
  /** How many of them have been asked for. */
  private waysAsked = 0;
  private waysFetching = false;
  /** What critters and props do, by key, once it is here (`wantActs`), and what sounds now. */
  private readonly acts = new Map<string, AudioBuffer>();
  private readonly actsWanted = new Set<string>();
  private actsFetching = false;
  private readonly actsOn = new Set<{ src: AudioBufferSourceNode; fade: GainNode }>();
  private actsLevel: GainNode | null = null;
  private actsGain = 1;
  /** What the recordings play through: they are finished sounds, so no compressor. */
  private recorded: GainNode | null = null;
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

  /**
   * Build the engine asleep while the game loads, for the first touch to wake. A page's first AudioContext makes the
   * page wait for the browser to start its audio process (about 0.1 s on an M4; docs/performance.md), and the long
   * reverb takes a frame too: both used to fall in the middle of the title and the first dive. Nothing sounds before
   * the touch (`ensureCtx`), even where the browser would allow it.
   */
  prepare() {
    if (!this.enabled || this.ctx) return;
    const ctx = this.makeCtx();
    if (!ctx) return;
    void ctx.suspend();
    this.worldBusFor(ctx);
    this.noise(ctx);
  }

  /** Wake the AudioContext on a user gesture (and create it, if sound was off while the game loaded). */
  unlock() {
    this.unlocked = true;
    if (!this.enabled || this.backgrounded) return;
    const ctx = this.ensureCtx();
    if (ctx && 'state' in ctx && (ctx as AudioContext).state === 'suspended') {
      void (ctx as AudioContext).resume();
    }
  }

  /** Set sound mode: 'full' (SFX + ambience), 'sfx' (SFX only, quiet between prompts), or 'off' (muted). */
  setMode(mode: SoundMode) {
    this.mode = mode;
    this.enabled = mode !== 'off';
    this.ambienceEnabled = mode === 'full';
    if (!this.enabled) this.stopReactions();
    if (!this.ambienceEnabled) {
      this.stopHum();
      this.hushActs();
      this.staged.stop();
    }
    if (this.enabled && this.ambienceEnabled) for (const s of this.stageWanted) void s.want();
    this.applyMasterGain();
    void this.fetchWays();
    void this.fetchActs();
  }

  setEnabled(on: boolean) {
    this.setMode(on ? (this.mode === 'off' ? 'full' : this.mode) : 'off');
  }

  /** Duck the hum by ~7 dB while a sound effect, reaction or crossing plays. */
  private duckAmbience(durSec: number) {
    if (!this.hum || !this.ctx || this.ambienceFrozen) return;
    const now = this.ctx.currentTime;
    const end = now + durSec;
    if (end > this.duckUntil) this.duckUntil = end;
    this.hum.duck.gain.cancelScheduledValues(now);
    this.hum.duck.gain.setTargetAtTime(0.45, now, 0.025);
    clearTimeout(this.duckTimer);
    if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
      const ms = Math.max(80, Math.round((this.duckUntil - now) * 1000));
      this.duckTimer = window.setTimeout(() => {
        if (!this.hum || !this.ctx || this.ambienceFrozen) return;
        this.hum.duck.gain.setTargetAtTime(1, this.ctx.currentTime, 0.22);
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
    if (ctx) this.ringOut(() => this.playAmbienceArtifact(ctx, layer));
    return true;
  }

  /** The layer's setpiece event sound (`sound.setpiece`), under the same rate limit; returns whether it was due. */
  playSetpieceEvent(layer: LayerId): boolean {
    const recipe = LAYER_ART[layer].sound.setpiece;
    enforce(recipe, `sound: layer ${layer} has a setpiece event but no sound.setpiece`);
    if (!this.worldEventDue(layer)) return false;
    const ctx = this.worldCtx();
    if (ctx) this.ringOut(() => recipe(this.kit(ctx), ctx.currentTime, (Math.random() - 0.5) * 0.8));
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
    this.ringOut(() => this.voice(ctx, {
      freq: exit.freq,
      toFreq: 160,
      at: t,
      dur: 0.12,
      wave: tm.wave,
      filterHz: tm.filterHz * 0.6,
      gain: 0.16 * tm.gainScale,
      pan: p,
      crush: exit.crush,
    }));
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
    this.ringOut(() => call(this.pentatonicKit(ctx), ctx.currentTime, Math.max(-0.85, Math.min(0.85, pan))));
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
    if (this.recorded && this.ctx) this.recorded.gain.setValueAtTime(this.recordedGain(), this.ctx.currentTime);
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

  /** The player's layer: sets the reverb depth for the layer's sounds. */
  setLayer(layer: LayerId) {
    if (layer === this.currentLayer) return;
    this.currentLayer = layer;
    this.updateReverbForLayer(layer);
  }

  /** Silence the hum during frozen states (WOMM freeze / Ring −2). */
  setAmbienceFrozen(frozen: boolean) {
    if (frozen === this.ambienceFrozen) return;
    this.ambienceFrozen = frozen;
    if (this.hum && this.ctx) {
      const now = this.ctx.currentTime;
      this.hum.duck.gain.cancelScheduledValues(now);
      this.hum.duck.gain.setTargetAtTime(frozen ? 0.0001 : 1, now, 0.04);
    }
  }

  /**
   * The hum of the humming thing nearest the screen's centre, or null when nothing on screen hums (docs/sound.md,
   * "Background noise"). Called every frame by the scene: the hum follows the thing's pulse and position.
   */
  setHum(at: HumAt | null) {
    if (!at || !this.ambienceEnabled || !this.enabled || isSilent(at.layer) || !LAYER_ART[at.layer].sound.drones.length) {
      this.stopHum();
      return;
    }
    const ctx = this.ctx;
    // Never on an OfflineAudioContext (WAV export), and not before the page has been touched.
    if (!ctx || !this.master || !('state' in ctx) || (ctx as AudioContext).state !== 'running') return;
    if (this.hum?.layer !== at.layer) {
      this.stopHum();
      this.hum = this.buildHum(ctx, this.master, at.layer);
    }
    const h = this.hum;
    const now = ctx.currentTime;
    const d = Math.max(0, Math.min(1, at.distance));
    const level = LAYER_ART[at.layer].sound.ambienceLevel * HUM.level * Math.max(0, Math.min(1, at.level)) * (1 - d) ** 2;
    h.level.gain.setTargetAtTime(Math.max(0.0001, level), now, 0.05);
    h.lp.frequency.setTargetAtTime(HUM.openHz * Math.pow(HUM.dullAt, d), now, 0.15);
    h.pan?.pan.setTargetAtTime(Math.max(-0.85, Math.min(0.85, at.pan)), now, 0.1);
  }

  /** The layer's bed voices, each note moved to the nearest note of C major (the game's key), with a chorus twin. */
  private buildHum(ctx: BaseAudioContext, out: AudioNode, layer: LayerId): HumBed {
    const now = ctx.currentTime;
    const duck = ctx.createGain();
    duck.gain.setValueAtTime(this.ambienceFrozen ? 0.0001 : 1, now);
    duck.connect(out);
    const level = ctx.createGain();
    level.gain.setValueAtTime(0.0001, now);
    level.connect(duck);
    let into: AudioNode = level;
    let pan: StereoPannerNode | null = null;
    if (typeof ctx.createStereoPanner === 'function') {
      pan = ctx.createStereoPanner();
      pan.connect(level);
      into = pan;
    }
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(HUM.openHz, now);
    lp.connect(into);
    const oscs: OscillatorNode[] = [];
    const { root, drones } = LAYER_ART[layer].sound;
    for (const d of drones) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(d.filterHz, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(d.gain, now);
      f.connect(g);
      g.connect(lp);
      const hz = nearestInKey(hzOf(root, d.interval), C_MAJOR);
      for (const [cents, gain] of [[d.cents ?? 0, 1], [(d.cents ?? 0) + HUM.twinCents, HUM.twinGain]] as const) {
        const o = ctx.createOscillator();
        o.type = d.wave;
        o.frequency.setValueAtTime(hz, now);
        o.detune.setValueAtTime(cents, now);
        const og = ctx.createGain();
        og.gain.setValueAtTime(gain, now);
        o.connect(og);
        og.connect(f);
        o.start(now);
        oscs.push(o);
      }
    }
    return {
      layer,
      level,
      duck,
      lp,
      pan,
      stop: () => {
        const t = ctx.currentTime;
        level.gain.cancelScheduledValues(t);
        level.gain.setTargetAtTime(0.0001, t, 0.12);
        for (const o of oscs) o.stop(t + 0.6);
      },
    };
  }

  private stopHum() {
    if (!this.hum) return;
    this.hum.stop();
    this.hum = null;
  }

  /** Subtle, unmistakably in-game chiptune micro-artifacts triggered by visible on-screen events. */
  private playAmbienceArtifact(ctx: BaseAudioContext, layer: LayerId) {
    const t = ctx.currentTime;
    const pan = (Math.random() - 0.5) * 1.1;
    LAYER_ART[layer].sound.artifact?.(this.kit(ctx), t, pan);
  }

  private updateReverbForLayer(layer: LayerId) {
    if (!this.ctx) return;
    const wet = timbreFor(layer).reverbWet;
    this.reverbSend?.gain.setValueAtTime(wet, this.ctx.currentTime);
    this.worldBus?.wetSend.gain.setValueAtTime(wet * 1.4, this.ctx.currentTime);
    this.worldBus?.echoSend.gain.setValueAtTime(wet > 0 ? 0.16 : 0, this.ctx.currentTime);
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
    this.worldBus = null;
    this.recorded = null;
    this.noiseBuf = null;
    this.pulse25 = makePulseWave(ctx, 0.25);
    this.pulse12 = makePulseWave(ctx, 0.125);
    this.crushCurve = makeBitcrushCurve(4);
  }

  private ensureCtx(): BaseAudioContext | null {
    if (!this.enabled || this.backgrounded) return null;
    // Before any gesture nothing plays: on a context still asleep (`prepare`) sounds would pile up and burst out at the first touch.
    const ua =
      typeof navigator !== 'undefined'
        ? (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation
        : undefined;
    if (!this.unlocked && ua && !ua.hasBeenActive) return null;
    if (this.ctx) {
      if (this.unlocked && 'state' in this.ctx && (this.ctx as AudioContext).state === 'suspended') {
        void (this.ctx as AudioContext).resume();
      }
      return this.ctx;
    }
    return this.makeCtx();
  }

  /** The live context, new; null in a browser without Web Audio. */
  private makeCtx(): AudioContext | null {
    const Ctor =
      typeof window !== 'undefined'
        ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)
        : undefined;
    if (!Ctor) return null;
    const ctx = new Ctor();
    this.attachContext(ctx);
    return ctx;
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
    const bus = this.onBus ? this.worldBusFor(ctx) : null;
    node.connect(bus ? bus.dry : this.master!);
    const rev = bus ? bus.wetSend : this.reverbSend;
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
  private ringOut(fn: () => void) {
    const prev = this.onBus;
    this.onBus = true;
    try {
      fn();
    } finally {
      this.onBus = prev;
    }
  }

  private worldBusFor(ctx: BaseAudioContext) {
    if (this.worldBus) return this.worldBus;
    const { bus } = makeBus(ctx, this.master!);
    const wetSend = ctx.createGain();
    wetSend.connect(bus.wet);
    const echoSend = ctx.createGain();
    echoSend.connect(bus.echo);
    this.worldBus = { dry: bus.dry, wetSend, echoSend };
    this.updateReverbForLayer(this.currentLayer);
    return this.worldBus;
  }

  private voice(
    ctx: BaseAudioContext,
    opts: VoiceOpts,
  ) {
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
    const g = silentGain(ctx);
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

  /** Crisp chiptune keycap click for Debugger Chrome `.ui-key` & Field Manual buttons. */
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

  /**
   * The reveal's foley: one beat of its tier name's effect. src/ui/tier-name-fx.ts calls this when the beat happens,
   * so sound and picture can't drift. Light and dry, under the tier reaction; only Bit Flip's comet whooshes (owner,
   * 2026-12-06, SFX lab round 8: "full but no whooshing except for bit flip").
   */
  playNameBeat(b: NameBeat) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    // Left to right across the name.
    const across = b.n > 1 ? -0.6 + (1.2 * b.i) / (b.n - 1) : 0;
    const tick = (at: number, gain: number, pan: number) =>
      this.noiseBurst(ctx, { at, dur: 0.018, type: 'highpass', filterHz: 4200, gain, pan, track: true });
    const blip = (freq: number, at: number, dur: number, gain: number, pan = 0) =>
      this.voice(ctx, { freq, at, dur, wave: 'square', filterHz: 4000, gain, pan, track: true });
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
        this.voice(ctx, { freq: N(CHORD_DEGREES[b.i % 5]!), at: t, dur: 0.12, wave: 'triangle', gain: 0.08, pan: -0.5 + (b.i % 5) * 0.25, track: true });
        break;
      case 'sag':
        // WOMM: deflates as it greys, G5 down to G4.
        this.voice(ctx, { freq: N(4), toFreq: N(-3), at: t, dur: 0.9, wave: 'triangle', filterHz: 2200, toFilterHz: 500, gain: 0.09, track: true });
        break;
      case 'deref':
        // Null pointer: a letter dereferences to 0.
        blip(N(7), t, 0.025, 0.035, across);
        break;
      case 'stamp':
        // Null pointer: SIGSEGV slams in, a crushed C4 and a thud.
        this.voice(ctx, { freq: N(-7), at: t, dur: 0.16, wave: 'pulse25', filterHz: 1800, gain: 0.12, crush: true, track: true });
        this.thud(ctx, t, 120, 40, 0.2, 0.3, true);
        break;
      case 'drop-back':
        // Null pointer: the letters land back, a little clatter.
        for (let i = 0; i < 5; i++) tick(t + i * 0.022, 0.05, (i % 2 ? 1 : -1) * 0.4);
        break;
      case 'drip': {
        // Memory leak: a drop plips into the puddle (rising, like water).
        const f = N(CHORD_DEGREES[(b.i * 3) % 5]! + (b.i % 2 ? 0 : 7));
        this.voice(ctx, { freq: f, toFreq: f * 1.5, at: t, dur: 0.06, wave: 'sine', gain: 0.065, pan: Math.sin(b.i * 1.7) * 0.5, track: true });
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
        this.voice(ctx, { freq: N(4), at: t + 0.042, dur: 0.09, wave: 'square', filterHz: 3200, gain: 0.08, pan: 0.5, detune: 8, track: true });
        this.noiseBurst(ctx, { at: t, dur: 0.12, type: 'highpass', filterHz: 3000, gain: 0.05, track: true });
        break;
      case 'ghost':
        // Heisenbug: a faint high note on a ghost's step; some never play (look, and it's gone).
        if (Math.random() < 0.4) break;
        this.voice(ctx, { freq: N(CHORD_DEGREES[Math.floor(Math.random() * 5)]! + 7), at: t, dur: 0.08, wave: 'sine', gain: 0.04, pan: Math.random() * 1.6 - 0.8, track: true });
        break;
      case 'comet':
        // Bit Flip: the comet's whoosh as it flies in.
        this.noiseBurst(ctx, { at: t, dur: 0.6, type: 'bandpass', filterHz: 900, toFilterHz: 6000, q: 2, gain: 0.07, attack: 0.4, pan: -0.6, toPan: 0, track: true });
        break;
      case 'strike':
        // Bit Flip: a bright crushed C6 + G6 as it strikes and inverts, then its ten 0s (C6) and 1s (C7).
        this.voice(ctx, { freq: N(7), at: t, dur: 0.22, wave: 'square', filterHz: 5000, gain: 0.09, crush: true, track: true });
        this.voice(ctx, { freq: N(11), at: t, dur: 0.22, wave: 'square', filterHz: 5000, gain: 0.06, crush: true, track: true });
        for (let i = 0; i < 10; i++) blip(N(i % 2 ? 14 : 7), t + 0.02 + i * 0.045, 0.035, 0.035, Math.cos((i / 10) * Math.PI * 2) * 0.7);
        break;
    }
  }

  /** One sound of the first-run intro (src/audio/intro-sounds.ts); `i` counts repeats of it. */
  playIntro(beat: IntroBeat, i: number) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const play = () => playIntroBeat(this.kit(ctx), ctx.currentTime, beat, i);
    if (!('resume' in ctx) || ctx.state !== 'suspended') return play();
    // The intro runs unattended, and on a stopped clock its sounds would pile up and all play at the first key: late is never.
    const asked = performance.now();
    void (ctx as AudioContext).resume().then(() => {
      if (performance.now() - asked < 150) play();
    });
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

  /**
   * Arriving in a new layer (a dive lands there): its own sounds as a 2–4 s flourish falling down C major
   * pentatonic, widening across the stereo field and ringing out on the finale's bus (owner, 2026-12-06, SFX lab R2).
   * The notes are `arrivalNotes(layer)`; the scene shows them as sound cues from the cursor.
   */
  playArrival(layer: LayerId) {
    const notes = arrivalNotes(layer);
    if (!notes.length) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.duckAmbience(3);
    const t0 = ctx.currentTime + 0.05;
    const s = LAYER_ART[layer].sound;
    notes.forEach((n, i) => {
      const ratio = Math.pow(2, -ARRIVAL_FALL[i % ARRIVAL_FALL.length]! / 12);
      const pan = (i % 2 ? 1 : -1) * Math.min(0.85, 0.15 + i * 0.14);
      const k = this.flourishKit(ctx, ratio, 0.85 - i * 0.11);
      const at = t0 + n.at;
      this.ringOut(() => {
        if (n.kind === 'critter') s.critterCall!(k, at, pan);
        else if (n.kind === 'foley') s.artifact!(k, at, pan);
        else if (n.kind === 'setpiece') s.setpiece!(k, at, pan);
        else s.cross!(k, at);
      });
    });
  }

  /** The kit with every pitch scaled by `ratio` then put on C major pentatonic, every gain by `gain`; all tracked. */
  private flourishKit(ctx: BaseAudioContext, ratio: number, gain: number): SoundKit {
    const pitch = (hz: number | undefined) => (hz === undefined ? undefined : nearestInKey(hz * ratio, C_PENTATONIC));
    return {
      voice: (o) => this.voice(ctx, { ...o, freq: pitch(o.freq)!, toFreq: pitch(o.toFreq), gain: (o.gain ?? 0.34) * gain, track: true }),
      fmVoice: (o) => this.fmVoice(ctx, { ...o, carrierHz: pitch(o.carrierHz)!, toCarrierHz: pitch(o.toCarrierHz), gain: (o.gain ?? 0.3) * gain, track: true }),
      noiseBurst: (o) => this.noiseBurst(ctx, { ...o, filterHz: o.filterHz * ratio, toFilterHz: o.toFilterHz && o.toFilterHz * ratio, gain: (o.gain ?? 0.28) * gain, track: true }),
      thud: (at, fromHz = 150, toHz = 44, dur, g = 0.48) => this.thud(ctx, at, fromHz * ratio, toHz * ratio, dur, g * gain, true),
    };
  }

  /** The rooms are on: fetch the recordings of these ways down (crossing ids, the first met first), one after another, once sound is on. */
  wantWays(ids: readonly string[]) {
    this.waysWanted.push(...ids.filter((id) => WAY_SOUNDS[id] && !this.waysWanted.includes(id)));
    void this.fetchWays();
  }

  private async fetchWays() {
    if (this.waysFetching || !this.enabled || typeof OfflineAudioContext === 'undefined') return;
    this.waysFetching = true;
    const reader = new OfflineAudioContext(2, 1, 44100); // reads them without waiting for the first tap
    for (; this.waysAsked < this.waysWanted.length; this.waysAsked++) {
      const id = this.waysWanted[this.waysAsked]!;
      try {
        const got = await fetch(WAY_SOUNDS[id]!.url);
        if (!got.ok) throw new Error(`${got.status}`);
        this.ways.set(id, await reader.decodeAudioData(await got.arrayBuffer()));
      } catch (e) {
        // offline, or a browser that can't read it: that way down keeps the usual dive, crossing and landing sounds
        console.warn(`sound: no recording for the way '${id}': ${String(e)}`);
      }
    }
    this.waysFetching = false;
  }

  // -------------------------------------------------------------------------------------------
  // The card catalog (drawers.ts). It belongs to the player's hand, not the world: it follows the sound effects switch.

  private readonly drawers = new Map<DrawerSound, AudioBuffer>();
  private drawersAsked = false;
  private drawersOut: AudioNode | null = null;
  private readonly drawersLast = new Map<DrawerSound, number>();

  /** The catalog is opening: fetch its recordings. */
  async wantDrawers() {
    if (this.drawersAsked || !this.enabled || typeof OfflineAudioContext === 'undefined') return;
    this.drawersAsked = true;
    const reader = new OfflineAudioContext(2, 1, 44100);
    await Promise.all(
      (Object.keys(DRAWER_SOUNDS) as DrawerSound[]).map(async (name) => {
        try {
          const got = await fetch(drawerUrl(name));
          if (!got.ok) throw new Error(`${got.status}`);
          this.drawers.set(name, await reader.decodeAudioData(await got.arrayBuffer()));
        } catch (e) {
          this.drawersAsked = false; // offline: silent now, and asked for again when it is next opened
          console.warn(`sound: no recording of the drawers' '${name}': ${String(e)}`);
        }
      }),
    );
  }

  /** Everything of theirs ends in one soft limiter, so that a wall landing all at once is no louder than one drawer. */
  private drawersBus(ctx: BaseAudioContext): AudioNode {
    if (!this.drawersOut) {
      const level = ctx.createGain(), limit = ctx.createDynamicsCompressor();
      level.gain.value = window.matchMedia?.('(pointer: coarse)').matches ? PHONE_ACTS : 1;
      limit.threshold.value = -16;
      limit.ratio.value = 8;
      limit.attack.value = 0.002;
      limit.release.value = 0.12;
      level.connect(limit).connect(this.recordedOut(ctx));
      this.drawersOut = level;
    }
    return this.drawersOut;
  }

  playDrawer(name: DrawerSound, { gain = 1, rate = 1, pan = 0, wait = 0, from = 0, dur, gap = 0.018, steps }: DrawerPlay = {}) {
    const ctx = this.ensureCtx(), buffer = this.drawers.get(name);
    if (!ctx || !buffer || ctx.currentTime - (this.drawersLast.get(name) ?? -1) < gap) return;
    this.drawersLast.set(name, ctx.currentTime);
    const src = ctx.createBufferSource(), level = ctx.createGain(), side = ctx.createStereoPanner(), about = (by: number) => 1 + (Math.random() * 2 - 1) * by;
    src.buffer = buffer;
    src.playbackRate.value = rate * about(0.05);
    level.gain.value = DRAWER_SOUNDS[name] * gain * about(0.12);
    side.pan.value = Math.max(-0.7, Math.min(0.7, pan));
    if (steps) {
      const crush = ctx.createWaveShaper(), curve = new Float32Array(1025);
      for (let i = 0; i < curve.length; i++) curve[i] = Math.round((i / 512 - 1) * steps) / steps;
      crush.curve = curve;
      src.connect(crush).connect(level);
    } else src.connect(level);
    level.connect(side).connect(this.drawersBus(ctx));
    src.start(ctx.currentTime + wait, from, dur);
  }

  /** A drawer has opened on something of this rarity. */
  playRarity(rarity: ManualRarity) {
    const ctx = this.ensureCtx(), tune = RARITY_TUNE[rarity];
    if (!ctx) return;
    tune.forEach((d, i) => {
      const at = ctx.currentTime + i * 0.085, dur = i === tune.length - 1 ? 1.3 : 0.7;
      this.voice(ctx, { freq: sfxHz(d), at, dur, wave: 'sine', gain: 0.075 * (1 - i * 0.07), attack: 0.003 });
      this.voice(ctx, { freq: sfxHz(d, 1), at, dur: dur * 0.25, wave: 'sine', gain: 0.016, attack: 0.003 });
    });
  }

  /** An Error's drawer: the same slide, stuck and crushed, with notes that landed in the wrong place. `small`: it only flinches. */
  playDrawerError(small = false) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (!small)
      for (let i = 0; i < 6; i++) this.playDrawer(i % 3 === 2 ? 'wood' : 'open', { wait: i * 0.055, from: i % 3 === 2 ? 0 : 0.26, dur: 0.05, steps: 5, gain: 0.8, rate: [1, 1, 1.5, 0.75, 1, 2][i]!, pan: i % 2 ? 0.4 : -0.4, gap: 0 });
    [7, 1, 9, 4].slice(0, small ? 2 : 4).forEach((d, i) => {
      const hz = sfxHz(d + (small ? Math.floor(Math.random() * 5) : 0));
      this.voice(ctx, { freq: hz, at: ctx.currentTime + i * 0.047, dur: 0.05, wave: 'square', gain: small ? 0.011 : 0.027, attack: 0.003, pan: i % 2 ? 0.5 : -0.5 });
    });
  }

  /** Fetch the recordings of what these critters and props do; those without one stay silent. */
  wantActs(keys: readonly string[]) {
    for (const key of keys) if (ACT_SOUNDS[key]) this.actsWanted.add(key);
    void this.fetchActs();
  }

  private async fetchActs() {
    if (this.actsFetching || !this.enabled || !this.ambienceEnabled || typeof OfflineAudioContext === 'undefined') return;
    this.actsFetching = true;
    const reader = new OfflineAudioContext(2, 1, 44100);
    for (const key of this.actsWanted) {
      this.actsWanted.delete(key);
      if (this.acts.has(key)) continue;
      try {
        const got = await fetch(ACT_SOUNDS[key]!.url);
        if (!got.ok) throw new Error(`${got.status}`);
        this.acts.set(key, await reader.decodeAudioData(await got.arrayBuffer()));
      } catch (e) {
        console.warn(`sound: no recording for what '${key}' does: ${String(e)}`); // offline: it acts without a sound, its mark still shows
      }
    }
    this.actsFetching = false;
  }

  /** A stretch of what a critter or prop does, `wait` seconds from now. A detail of the world: it follows the ambience switch. */
  playAct(key: string, { wait, from, len, pan }: { wait: number; from: number; len: number; pan: number }) {
    const buffer = this.acts.get(key);
    const ctx = this.ambienceFrozen ? null : this.worldCtx();
    if (!buffer || !ctx) return;
    const src = ctx.createBufferSource();
    const fade = ctx.createGain();
    const side = ctx.createStereoPanner();
    src.buffer = buffer;
    side.pan.value = pan;
    const at = ctx.currentTime + Math.max(0, wait);
    const off = from + Math.max(0, -wait);
    const loud = window.matchMedia?.('(pointer: coarse)').matches ? PHONE_ACTS : 1;
    fade.gain.setValueAtTime(loud, at);
    fade.gain.setValueAtTime(loud, at + len);
    fade.gain.linearRampToValueAtTime(0, at + len + 0.25);
    src.connect(fade).connect(side).connect(this.actsOut(ctx));
    src.start(at, off);
    src.stop(at + len + 0.3);
    const one = { src, fade };
    this.actsOn.add(one);
    src.onended = () => this.actsOn.delete(one);
  }

  /** What critters and props play through: they step back together when several sound at once. */
  private actsOut(ctx: BaseAudioContext): GainNode {
    if (!this.actsLevel) {
      this.actsLevel = ctx.createGain();
      this.actsLevel.gain.value = this.actsGain;
      this.actsLevel.connect(this.recordedOut(ctx));
    }
    return this.actsLevel;
  }

  /** How loud each of those sounding now is (src/render/world3d/acts.ts, `stepBack`). */
  levelActs(gain: number) {
    this.actsGain = gain;
    if (this.actsLevel) this.actsLevel.gain.setTargetAtTime(gain, this.actsLevel.context.currentTime, 0.05);
  }

  /** The Audio Driver's music (docs/sound.md, "Music from the stage"): it follows the ambience switch, like all the world's sounds. */
  private readonly stage = new StageMusic();
  private readonly tunes = new Map<string, StageMusic>();
  private readonly stageWanted = new Set<StageMusic>();
  /** What `track` plays on: a critter's tune, or without one the Audio Driver's stage. */
  private stageOf(track: Track | undefined): StageMusic {
    if (!track) return this.stage;
    const key = `${track.id} ${track.secs}`; // the same tune with other rests is another recording
    let s = this.tunes.get(key);
    if (!s) this.tunes.set(key, (s = new StageMusic(track)));
    return s;
  }
  private staged = this.stage;
  wantStage(track?: Track) {
    const s = this.stageOf(track);
    // one world has one music: the last world's tune is let go, as each takes 23 MB
    for (const [key, old] of this.tunes) {
      if (old === s) continue;
      old.stop();
      this.stageWanted.delete(old);
      this.tunes.delete(key);
    }
    this.stageWanted.add(s);
    if (this.enabled && this.ambienceEnabled) void s.want();
  }
  cueStage(secs: number, track?: Track) {
    this.stageOf(track).cue(secs);
  }
  /** Every frame: where the stage is, or null when it isn't in this world. */
  followStage(at: StageAt | null, track?: Track) {
    const ctx = this.worldCtx();
    const s = at ? this.stageOf(track) : this.staged;
    if (s !== this.staged) this.staged.stop();
    this.staged = s;
    s.follow(ctx, ctx ? this.recordedOut(ctx) : undefined, at, this.ambienceFrozen, window.matchMedia?.('(pointer: coarse)').matches ?? false);
  }
  stageNow(): number | undefined {
    return this.staged.now();
  }

  /** Those sounding now fade: something bigger begins, or the player leaves. */
  hushActs() {
    for (const { src, fade } of this.actsOn) {
      const t = src.context.currentTime;
      fade.gain.cancelScheduledValues(t);
      fade.gain.setTargetAtTime(0, t, 0.05);
      src.stop(t + 0.3);
    }
    this.actsOn.clear();
  }

  /** What finished recordings play through. */
  private recordedOut(ctx: BaseAudioContext): GainNode {
    if (!this.recorded) {
      this.recorded = ctx.createGain();
      this.recorded.gain.setValueAtTime(this.recordedGain(), ctx.currentTime);
      this.recorded.connect(ctx.destination);
    }
    return this.recorded;
  }

  /** The recordings are finished at the game's level for the default volume. */
  private recordedGain(): number {
    return this.enabled ? VOLUME_GAIN[this.volume] / VOLUME_GAIN[3] : 0;
  }

  /**
   * A way down's recording, lined up so that its middle falls `mid` seconds from now (every dive passes the middle at
   * full speed, whatever comes before and after). False when it isn't here or sound is off: the usual sounds play.
   */
  playWay(id: string, mid: number): boolean {
    const buffer = this.ways.get(id);
    const ctx = buffer && this.ensureCtx();
    if (!buffer || !ctx) return false;
    const src = ctx.createBufferSource();
    const fade = ctx.createGain();
    src.buffer = buffer;
    src.connect(fade);
    fade.connect(this.recordedOut(ctx));
    const lead = mid - WAY_SOUNDS[id]!.mid;
    src.start(ctx.currentTime + Math.max(0, lead), Math.max(0, -lead));
    this.duckAmbience(lead + buffer.duration);
    this.reactionNodes.push({
      stop: () => {
        const t = ctx.currentTime;
        fade.gain.setTargetAtTime(0, t, 0.03);
        src.stop(t + 0.2);
      },
    });
    return true;
  }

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
