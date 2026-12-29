import type { Output } from './output';
import { onPhone } from './recordings';
import { StageMusic, type StageAt } from './stage-music';
import type { Track } from './tracks';

/** The music made in the world: the Audio Driver's stage and critters' tunes (docs/sound.md, "Music from the stage"). It follows the world's switch. */
export class WorldMusic {
  private readonly stage = new StageMusic();
  private readonly tunes = new Map<string, StageMusic>();
  private readonly wanted = new Set<StageMusic>();
  private playing = this.stage;

  constructor(private readonly out: Output) {}

  /** What `track` plays on: a critter's tune, or without one the Audio Driver's stage. */
  private of(track: Track | undefined): StageMusic {
    if (!track) return this.stage;
    const key = `${track.id} ${track.secs}`; // the same tune with other rests is another recording
    let s = this.tunes.get(key);
    if (!s) this.tunes.set(key, (s = new StageMusic(track)));
    return s;
  }

  /** The world has this music in it: fetch it, once the world may sound. */
  want(track?: Track) {
    const s = this.of(track);
    // one world has one music: the last world's tune is let go, as each takes 23 MB
    for (const [key, old] of this.tunes) {
      if (old === s) continue;
      old.stop();
      this.wanted.delete(old);
      this.tunes.delete(key);
    }
    this.wanted.add(s);
    if (this.out.worldOn) void s.want();
  }

  fetch() {
    if (this.out.worldOn) for (const s of this.wanted) void s.want();
  }

  cue(secs: number, track?: Track) {
    this.of(track).cue(secs);
  }

  /** Every frame: where the stage is, or null when it isn't in this world. */
  follow(at: StageAt | null, track?: Track) {
    const rig = this.out.worldOn ? this.out.running() : null;
    const s = at ? this.of(track) : this.playing;
    if (s !== this.playing) this.playing.stop();
    this.playing = s;
    s.follow(rig?.ctx ?? null, rig?.recordings(), at, this.out.frozen, onPhone());
  }

  now(): number | undefined {
    return this.playing.now();
  }

  stop() {
    this.playing.stop();
  }
}
