import type { AnswerSounds } from '#src/audio/answer-sounds';
import type { WaySounds } from '#src/audio/way-sounds';
import type { LayerId } from '#src/core/layers';
import type { TierId } from '#src/core/tiers';
import type { PassageCrossing } from './backdrop';

/** What plays them (src/audio/sound.ts). */
export interface DiveVoice {
  ways: Pick<WaySounds, 'play'>;
  answer: Pick<AnswerSounds, 'dive'>;
}

/** A way down that begins later than this (ms) has a fall of its own before it. */
const FALL_BEFORE_MS = 350;
/**
 * A recording begins a little before its pictures (0.39 s). It is handed over this long before them, and no sooner: the
 * sound's clock stops while the page is hidden and the dive's doesn't, so a whole dive's worth would come late, all together.
 */
const WAY_AHEAD_MS = 500;

interface Cue {
  readonly at: number;
  readonly crossing: PassageCrossing;
  play(sinceStart: number): void;
}

/**
 * The sounds of one dive between its reaction and its landing (docs/sound.md, "The ways down"). A way down with a recording
 * has its own setting off, landing and note. The usual plunge is heard in a fall before the first one, and again where a fall
 * or a way without a recording follows another way.
 */
export class DiveSounds {
  /** The layers it comes down into by a way that is heard as a recording: no crossing, morph or landing sound there. */
  readonly heard = new Set<LayerId>();
  private readonly cues: Cue[];

  /** At the moment the cursor sets off, `sinceStart` ms after it was due to. `dur`: the whole dive's length in ms. */
  constructor(private readonly voice: DiveVoice, crossings: readonly PassageCrossing[], dive: { frames: number; tier: TierId; from: LayerId; dur: number }, sinceStart: number) {
    const { frames, tier, from, dur } = dive;
    const [first] = crossings;
    if (first) this.way(first, sinceStart);
    const nextWay = crossings.find((c) => c.id !== undefined && (c !== first || this.heard.has(c.into)));
    if (!first || !this.heard.has(first.into) || first.begins > FALL_BEFORE_MS) voice.answer.dive(frames, tier, from, nextWay?.begins ?? dur);
    this.cues = crossings
      .slice(1)
      .flatMap((c, k): Cue[] => {
        const before = crossings[k]!;
        const plunge: Cue = { at: c.begins, crossing: c, play: () => void (this.heard.has(c.into) || voice.answer.dive(frames, tier, before.into, c.ends - c.begins)) };
        if (c.id !== undefined) return [{ at: c.begins - WAY_AHEAD_MS, crossing: c, play: (t) => this.way(c, t) }, plunge];
        return before.id === undefined ? [] : [plunge]; // a fall that goes on from a usual one is still the same plunge
      })
      .sort((a, b) => a.at - b.at);
  }

  /** Play what is due by now; nothing for a room that was passed while the page was hidden. */
  tick(sinceStart: number) {
    while (this.cues.length && this.cues[0]!.at <= sinceStart) {
      const cue = this.cues.shift()!;
      if (cue.crossing.ends > sinceStart) cue.play(sinceStart);
    }
  }

  private way(c: PassageCrossing, sinceStart: number) {
    if (c.id !== undefined && this.voice.ways.play(c.id, (c.mid - sinceStart) / 1000)) this.heard.add(c.into);
  }
}
