import made from './stage/audio-driver.json';
import url from './stage/audio-driver.m4a?url&no-inline';

/**
 * Music that comes from one place in the world: the Audio Driver's stage in Drivers (docs/sound.md, "Music from the
 * stage"). Its two speakers are two sources round the player's head (HRTF panning), so on headphones it comes up from
 * below as a dive nears the room, stands where the stage stands, and goes away overhead.
 */

/** The loop in the recording, which has a little of the loop's own end before it and of its start after it. */
export const LOOP = { from: made.from, secs: made.secs };
/** Where in the loop the drop is, in seconds: a dive into the room lands on it. */
export const DROP = made.drop;

/** Where the stage is for the player, every frame. */
export interface StageAt {
  /** -1 the picture's left edge, 1 its right. */
  x: number;
  /** -1 straight below, 0 level, 1 straight overhead. */
  up: number;
  /** How much of it gets here: 0 nothing, 1 the player is in the room. */
  near: number;
  /** How far the sound is let out: 0 behind the prompt, 1 as if one stood before it. */
  open: number;
}

/** Levels against the recording: before the prompt, and let out (docs/sound.md, "How loud"). */
export const STAGE = { quiet: 0.045, full: 0.12, behindHz: 520, behindHzPhone: 1500, openHz: 15000, floorHz: 170, front: 22, close: 9 } as const;

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const mixHz = (a: number, b: number, k: number) => a * Math.pow(b / a, k);

/** What the speakers do for a stage at `at`: gain, how bright it is, how much of the hall it brings, and where each speaker stands (unit vectors, y up, -z ahead). */
export function stageMix(at: StageAt, phone = false) {
  const near = clamp(at.near);
  const open = clamp(at.open);
  const gain = mix(STAGE.quiet, STAGE.full, open) * near * near;
  // through a floor only the kick is left; in the room the prompt still comes first
  const room = mixHz(phone ? STAGE.behindHzPhone : STAGE.behindHz, STAGE.openHz, open);
  const hz = mixHz(STAGE.floorHz, room, near * near);
  const up = clamp(at.up, -1, 1) * 80 * (Math.PI / 180);
  const apart = mix(STAGE.close, STAGE.front, near * open);
  const [left, right] = ([-1, 1] as const).map((s) => {
    const a = (clamp(at.x, -1, 1) * 70 + s * apart) * (Math.PI / 180);
    return { x: Math.sin(a) * Math.cos(up), y: Math.sin(up), z: -Math.cos(a) * Math.cos(up) };
  }) as [Point, Point];
  return { gain, hz, hall: gain * mix(0.5, 0.12, near), left, right };
}
interface Point { x: number; y: number; z: number }

/** The track, once it is here, playing round and round while anything of it can be heard. */
export class StageMusic {
  private buffer: AudioBuffer | undefined;
  private asked = false;
  private on: { ctx: BaseAudioContext; src: AudioBufferSourceNode; began: number; gain: GainNode; hall: GainNode; low: BiquadFilterNode[]; pan: PannerNode[]; duck: GainNode } | undefined;
  private gone = 0;
  private cued: number | undefined;

  /** Fetch it (only on a day the stage is there). */
  async want() {
    if (this.asked || typeof OfflineAudioContext === 'undefined') return;
    this.asked = true;
    try {
      const got = await fetch(url);
      if (!got.ok) throw new Error(`${got.status}`);
      this.buffer = await new OfflineAudioContext(2, 1, 44100).decodeAudioData(await got.arrayBuffer());
    } catch (e) {
      this.asked = false; // offline: the stage plays without a sound, and is asked for again the next time
      console.warn(`sound: no track for the Audio Driver: ${String(e)}`);
    }
  }

  /** A dive will come into its room in `secs`: unless it is heard already, it begins so that its drop falls there. */
  cue(secs: number) {
    if (this.on && this.gone) this.stop(); // its last of a moment ago is only fading
    if (!this.on) this.cued = performance.now() / 1000 + secs;
  }

  /** Where in the loop what is heard now is, in seconds; undefined while it does not play. */
  now(): number | undefined {
    const { on } = this;
    if (!on) return undefined;
    const late = (on.ctx as AudioContext).outputLatency || 0;
    return (((on.ctx.currentTime - late - on.began) % LOOP.secs) + LOOP.secs) % LOOP.secs;
  }

  /** Follow the stage; `out` is what it plays into, undefined when nothing may be heard. */
  follow(ctx: BaseAudioContext | null, out: AudioNode | undefined, at: StageAt | null, held: boolean, phone: boolean) {
    if (!ctx || !out || !this.buffer || !at || at.near <= 0.001) {
      if (!this.on) return;
      const t = this.on.ctx.currentTime;
      if (!this.gone) this.gone = t;
      this.on.gain.gain.setTargetAtTime(0, t, 0.12);
      this.on.hall.gain.setTargetAtTime(0, t, 0.2);
      if (!at || t - this.gone > 1.5) this.stop();
      return;
    }
    this.gone = 0;
    const m = stageMix(at, phone);
    const fresh = !this.on;
    const on = (this.on ??= this.build(ctx, out, this.buffer));
    const t = ctx.currentTime;
    const go = (p: AudioParam, v: number, secs: number) => (fresh ? p.setValueAtTime(v, t) : p.setTargetAtTime(v, t, secs));
    on.gain.gain.setTargetAtTime(m.gain, t, 0.09);
    on.hall.gain.setTargetAtTime(m.hall, t, 0.12);
    on.duck.gain.setTargetAtTime(held ? 0 : 1, t, 0.03);
    for (const f of on.low) go(f.frequency, m.hz, 0.09);
    [m.left, m.right].forEach((p, i) => {
      go(on.pan[i]!.positionX, p.x, 0.05);
      go(on.pan[i]!.positionY, p.y, 0.05);
      go(on.pan[i]!.positionZ, p.z, 0.05);
    });
  }

  stop() {
    if (!this.on) return;
    const { ctx, src, duck } = this.on;
    duck.gain.setTargetAtTime(0, ctx.currentTime, 0.04);
    src.stop(ctx.currentTime + 0.3);
    src.onended = () => duck.disconnect();
    this.on = undefined;
    this.gone = 0;
  }

  private build(ctx: BaseAudioContext, out: AudioNode, buffer: AudioBuffer) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.loopStart = LOOP.from;
    src.loopEnd = LOOP.from + LOOP.secs;
    const duck = ctx.createGain();
    duck.connect(out);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.connect(duck);
    // the hall it stands in: heard more the further away it is
    const hall = ctx.createGain();
    hall.gain.setValueAtTime(0, ctx.currentTime);
    const echo = ctx.createConvolver();
    echo.buffer = hallOf(ctx);
    hall.connect(echo).connect(duck);
    const split = ctx.createChannelSplitter(2);
    src.connect(split);
    const low: BiquadFilterNode[] = [];
    const pan = [0, 1].map((side) => {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.Q.value = 0.3;
      low.push(f);
      const p = ctx.createPanner();
      p.panningModel = 'HRTF';
      p.rolloffFactor = 0; // how far away it is, is worked out above
      split.connect(f, side);
      f.connect(p).connect(gain);
      f.connect(hall);
      return p;
    });
    const t = ctx.currentTime;
    const left = this.cued === undefined ? undefined : this.cued - performance.now() / 1000;
    this.cued = undefined;
    const from = left !== undefined && left > 0 ? (((DROP - left) % LOOP.secs) + LOOP.secs) % LOOP.secs : 0;
    src.start(t, LOOP.from + from);
    return { ctx, src, began: t - from, gain, hall, low, pan, duck };
  }
}

/** A short dark hall of stone and iron. */
function hallOf(ctx: BaseAudioContext): AudioBuffer {
  const n = Math.round(ctx.sampleRate * 0.9);
  const b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    let low = 0;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      low += ((Math.random() * 2 - 1) - low) * 0.25;
      d[i] = low * Math.exp((-5.5 * i) / n);
      sum += d[i]! ** 2;
    }
    const k = 1 / Math.sqrt(sum);
    for (let i = 0; i < n; i++) d[i]! *= k;
  }
  return b;
}
