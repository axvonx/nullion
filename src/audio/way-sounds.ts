import { Recordings, makeReader } from './recordings';
import type { Voices } from './voices';
import { WAY_SOUNDS } from './ways';

/** The ways down between layers, as recordings. One without a recording takes the usual dive, crossing and landing sounds. */
export class WaySounds {
  private readonly recordings = new Recordings<string>();
  private readonly wanted: string[] = [];
  /** How many of them have been asked for. */
  private asked = 0;
  private fetching = false;

  constructor(private readonly v: Voices) {}

  /** The rooms are on: fetch the recordings of these (crossing ids, the first met first), one after another, once sound is on. */
  want(ids: readonly string[]) {
    this.wanted.push(...ids.filter((id) => WAY_SOUNDS[id] && !this.wanted.includes(id)));
    void this.fetch();
  }

  /** Fetch what is wanted and not yet asked for. */
  async fetch() {
    if (this.fetching || !this.v.out.on) return;
    const reader = makeReader();
    if (!reader) return;
    this.fetching = true;
    for (; this.asked < this.wanted.length; this.asked++) {
      const id = this.wanted[this.asked]!;
      await this.recordings.load(reader, id, WAY_SOUNDS[id]!.url, `for the way '${id}'`);
    }
    this.fetching = false;
  }

  /**
   * A way down's recording, lined up so that its middle falls `mid` seconds from now (every dive passes the middle at
   * full speed, whatever comes before and after). False when it isn't here or sound is off: the usual sounds play.
   */
  play(id: string, mid: number): boolean {
    const buffer = this.recordings.get(id);
    const rig = buffer && this.v.out.wake();
    if (!buffer || !rig) return false;
    const { ctx } = rig;
    const src = ctx.createBufferSource();
    const fade = ctx.createGain();
    src.buffer = buffer;
    src.connect(fade);
    fade.connect(rig.recordings());
    const lead = mid - WAY_SOUNDS[id]!.mid;
    src.start(ctx.currentTime + Math.max(0, lead), Math.max(0, -lead));
    this.v.track({
      stop: () => {
        const t = ctx.currentTime;
        fade.gain.setTargetAtTime(0, t, 0.03);
        src.stop(t + 0.2);
      },
    });
    return true;
  }
}
