import { enforce } from '#src/core/enforce';
import type { LayerId } from '#src/core/layers';
import made from '#src/audio/ways/ways.json';

/**
 * The recorded sounds of the ways down, all of the daily's and some of Endless's (docs/sound.md, "The ways down"): one finished recording each, made to
 * that way's pictures (src/render/world3d/crossings.ts). Written by the workshop; `seconds` is the length of crossing a
 * recording was made for, so a change of a crossing's length fails `ways.test.ts` until its sound is made again.
 */
export interface WaySound {
  /** The recording's address. */
  url: string;
  /** Where in the recording the way is half over, in seconds: what it is lined up by. */
  mid: number;
  /** How long the crossing it was made for takes. */
  seconds: number;
  /** The room it comes down into. */
  to: LayerId;
}

const files = import.meta.glob<string>('./ways/*.flac', { query: '?url&no-inline', import: 'default', eager: true });

/** By the crossing's id. */
export const WAY_SOUNDS: Readonly<Record<string, WaySound>> = Object.fromEntries(
  Object.entries(made).map(([id, w]) => {
    const url = files[`./ways/${id}.flac`];
    enforce(url, `sound: the way '${id}' is listed without its recording`);
    return [id, { mid: w.mid, seconds: w.seconds, to: w.to as LayerId, url }];
  }),
);
