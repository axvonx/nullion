import { ACT_SOUNDS } from './acts';
import type { Output, Rig } from './output';
import { makeReader, onPhone, PHONE_ACTS, Recordings } from './recordings';

/** What critters and props do, as recordings: details of the world, so they follow the world's switch. One without a recording stays silent. */
export class ActSounds {
  private readonly recordings = new Recordings<string>();
  private readonly wanted = new Set<string>();
  private fetching = false;
  /** What sounds now. */
  private readonly on = new Set<{ src: AudioBufferSourceNode; fade: GainNode }>();
  private level: GainNode | null = null;
  private gain = 1;

  constructor(private readonly out: Output) {}

  private audible(): Rig | null {
    return this.out.worldOn ? this.out.running() : null;
  }

  /** Fetch the recordings of what these critters and props do. */
  want(keys: readonly string[]) {
    for (const key of keys) if (ACT_SOUNDS[key]) this.wanted.add(key);
    void this.fetch();
  }

  /** Fetch what is wanted, once the world may sound. */
  async fetch() {
    if (this.fetching || !this.out.worldOn) return;
    const reader = makeReader();
    if (!reader) return;
    this.fetching = true;
    for (const key of this.wanted) {
      this.wanted.delete(key);
      if (!this.recordings.get(key)) await this.recordings.load(reader, key, ACT_SOUNDS[key]!.url, `for what '${key}' does`);
    }
    this.fetching = false;
  }

  /** A stretch of what a critter or prop does, `wait` seconds from now. A detail of the world: it follows the ambience switch. */
  play(key: string, { wait, from, len, pan }: { wait: number; from: number; len: number; pan: number }) {
    const buffer = this.recordings.get(key);
    const rig = this.out.frozen ? null : this.audible();
    if (!buffer || !rig) return;
    const { ctx } = rig;
    const src = ctx.createBufferSource();
    const fade = ctx.createGain();
    const side = ctx.createStereoPanner();
    src.buffer = buffer;
    side.pan.value = pan;
    const at = ctx.currentTime + Math.max(0, wait);
    const off = from + Math.max(0, -wait);
    const loud = onPhone() ? PHONE_ACTS : 1;
    fade.gain.setValueAtTime(loud, at);
    fade.gain.setValueAtTime(loud, at + len);
    fade.gain.linearRampToValueAtTime(0, at + len + 0.25);
    src.connect(fade).connect(side).connect(this.actsOut(rig));
    src.start(at, off);
    src.stop(at + len + 0.3);
    const one = { src, fade };
    this.on.add(one);
    src.onended = () => this.on.delete(one);
  }

  /** What critters and props play through: they step back together when several sound at once. */
  private actsOut(rig: Rig): GainNode {
    if (!this.level) {
      this.level = rig.ctx.createGain();
      this.level.gain.value = this.gain;
      this.level.connect(rig.recordings());
    }
    return this.level;
  }

  /** How loud each of those sounding now is (src/render/world/acts.ts, `stepBack`). */
  setLevel(gain: number) {
    this.gain = gain;
    if (this.level) this.level.gain.setTargetAtTime(gain, this.level.context.currentTime, 0.05);
  }

  /** Those sounding now fade: something bigger begins, or the player leaves. */
  hush() {
    for (const { src, fade } of this.on) {
      const t = src.context.currentTime;
      fade.gain.cancelScheduledValues(t);
      fade.gain.setTargetAtTime(0, t, 0.05);
      src.stop(t + 0.3);
    }
    this.on.clear();
  }
}
