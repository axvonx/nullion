import type { LayerId } from '#src/core/layers';
import { timbreFor } from './layer-sound';
import { makeBus } from './singularity-score';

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

interface WorldBus {
  dry: AudioNode;
  wetSend: GainNode;
  echoSend: GainNode;
}

/** All that is built on one audio context, from the voices' materials to the way out. What takes long or may never be needed is made when first asked for. */
export class Rig {
  readonly master: GainNode;
  readonly reverbSend: GainNode | null;
  readonly pulse25: PeriodicWave | null;
  readonly pulse12: PeriodicWave | null;
  readonly crushCurve = makeBitcrushCurve(4);
  private noiseBuf: AudioBuffer | null = null;
  private worldBus: WorldBus | null = null;
  private recorded: GainNode | null = null;

  /** `level`: the master volume; `wet`: how much of the reverb the player's layer has. */
  constructor(readonly ctx: BaseAudioContext, private level: number, private wet: number) {
    const master = ctx.createGain();
    master.gain.setValueAtTime(level, ctx.currentTime);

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
      reverbSend.gain.setValueAtTime(wet, ctx.currentTime);
      const conv = ctx.createConvolver();
      conv.buffer = makeImpulse(ctx, 0.42);
      reverbSend.connect(conv);
      conv.connect(out);
    }

    this.master = master;
    this.reverbSend = reverbSend;
    this.pulse25 = makePulseWave(ctx, 0.25);
    this.pulse12 = makePulseWave(ctx, 0.125);
  }

  /** A second of noise for the bursts, each value held for two samples. */
  noise(): AudioBuffer {
    const { ctx } = this;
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

  /** The finale's bus (lo-fi, echo, long reverb), for world sounds to ring out on. */
  bus(): WorldBus {
    if (this.worldBus) return this.worldBus;
    const { bus } = makeBus(this.ctx, this.master);
    const wetSend = this.ctx.createGain();
    wetSend.connect(bus.wet);
    const echoSend = this.ctx.createGain();
    echoSend.connect(bus.echo);
    this.worldBus = { dry: bus.dry, wetSend, echoSend };
    this.setReverb(this.wet);
    return this.worldBus;
  }

  /** What finished recordings play through: no compressor, and at the game's level for the default volume. */
  recordings(): GainNode {
    if (!this.recorded) {
      this.recorded = this.ctx.createGain();
      this.recorded.gain.setValueAtTime(this.level / VOLUME_GAIN[3], this.ctx.currentTime);
      this.recorded.connect(this.ctx.destination);
    }
    return this.recorded;
  }

  setLevel(level: number) {
    this.level = level;
    this.master.gain.setValueAtTime(level, this.ctx.currentTime);
    this.recorded?.gain.setValueAtTime(level / VOLUME_GAIN[3], this.ctx.currentTime);
  }

  setReverb(wet: number) {
    this.wet = wet;
    this.reverbSend?.gain.setValueAtTime(wet, this.ctx.currentTime);
    this.worldBus?.wetSend.gain.setValueAtTime(wet * 1.4, this.ctx.currentTime);
    this.worldBus?.echoSend.gain.setValueAtTime(wet > 0 ? 0.16 : 0, this.ctx.currentTime);
  }
}

/** The way out: the browser's audio context, and whether anything may sound on it now. */
export class Output {
  rig: Rig | null = null;
  /** Time stands still (WOMM's freeze, Ring −2): the world makes no sound. */
  frozen = false;
  private soundMode: SoundMode = 'full';
  private volume: VolumeLevel = 3;
  private layer: LayerId = 'application';
  /** The player has touched the page: before that nothing sounds. */
  private unlocked = false;
  /** The tab is hidden or the window unfocused: everything is silent (not configurable, owner 2026-11-28). */
  private backgrounded = false;

  /** 'full' (effects and the world), 'sfx' (effects only, quiet between prompts), or 'off'. */
  get mode(): SoundMode {
    return this.soundMode;
  }
  set mode(mode: SoundMode) {
    this.soundMode = mode;
    this.applyLevel();
  }
  get on(): boolean {
    return this.mode !== 'off';
  }
  /** The world's own sounds are wanted: critters, props and their music. */
  get worldOn(): boolean {
    return this.mode === 'full';
  }

  setVolume(level: VolumeLevel | LegacyVolumeLevel) {
    this.volume = normalizeVolume(level);
    this.applyLevel();
  }
  private get level(): number {
    return this.on ? VOLUME_GAIN[this.volume] : 0;
  }
  private applyLevel() {
    this.rig?.setLevel(this.level);
  }

  /** The player's layer: sets the reverb depth for the layer's sounds. */
  setLayer(layer: LayerId) {
    if (layer === this.layer) return;
    this.layer = layer;
    this.rig?.setReverb(timbreFor(layer).reverbWet);
  }

  /**
   * Silence everything while the page is in the background (tab hidden or window unfocused), so a tab left open
   * never makes a mystery noise: the AudioContext is suspended, which stops every sound at once, and nothing new plays (`wake` returns null) until the page is back. Fixed behaviour, no setting.
   */
  setBackground(background: boolean) {
    if (background === this.backgrounded) return;
    this.backgrounded = background;
    const ctx = this.live();
    if (!ctx) return;
    if (background) {
      if (ctx.state === 'running') void ctx.suspend();
    } else if (this.unlocked && this.on && ctx.state === 'suspended') {
      void ctx.resume();
    }
  }

  /**
   * Build the engine asleep while the game loads, for the first touch to wake. A page's first AudioContext makes the
   * page wait for the browser to start its audio process (about 0.1 s on an M4; docs/performance.md), and the long
   * reverb takes a frame too: both used to fall in the middle of the title and the first dive. Nothing sounds before
   * the touch (`wake`), even where the browser would allow it.
   */
  prepare() {
    if (!this.on || this.rig) return;
    const rig = this.make();
    if (!rig) return;
    void (rig.ctx as AudioContext).suspend();
    rig.bus();
    rig.noise();
  }

  /** Wake the AudioContext on a user gesture (and create it, if sound was off while the game loaded). */
  unlock() {
    this.unlocked = true;
    this.wake();
  }

  /** What to play a sound on now, awake (made, if need be); null when nothing may sound. */
  wake(): Rig | null {
    if (!this.on || this.backgrounded) return null;
    // Before any gesture nothing plays: on a context still asleep (`prepare`) sounds would pile up and burst out at the first touch.
    const ua =
      typeof navigator !== 'undefined'
        ? (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation
        : undefined;
    if (!this.unlocked && ua && !ua.hasBeenActive) return null;
    if (!this.rig) return this.make();
    const ctx = this.live();
    if (this.unlocked && ctx?.state === 'suspended') void ctx.resume();
    return this.rig;
  }

  /** The same, only if it is already running: for what isn't worth waking it for. */
  running(): Rig | null {
    return this.on && this.live()?.state === 'running' ? this.rig : null;
  }

  /** The browser's own context, which can be suspended; not the one a WAV is rendered in. */
  private live(): AudioContext | null {
    return this.rig && 'state' in this.rig.ctx ? (this.rig.ctx as AudioContext) : null;
  }

  /** Play on this context from now on. */
  attach(ctx: BaseAudioContext): Rig {
    return (this.rig = new Rig(ctx, this.level, timbreFor(this.layer).reverbWet));
  }

  /** On a new live context; null in a browser without Web Audio. */
  private make(): Rig | null {
    const Ctor =
      typeof window !== 'undefined'
        ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)
        : undefined;
    return Ctor ? this.attach(new Ctor()) : null;
  }

  /** A volume to begin another output with (a WAV's). */
  likeThis(): Output {
    const o = new Output();
    o.setVolume(this.volume);
    return o;
  }
}
