import { enforce } from '#src/core/enforce';
import made from '#src/audio/acts/acts.json';

/**
 * The recorded sounds of what critters and props do in the daily's 3D rooms (docs/sound.md, "What critters and props
 * do"): one finished recording an act, on that act's own clock. Written by the workshop.
 */
export interface ActSound {
  /** The recording's address. */
  url: string;
  /** What comes out of it when it sounds: a note, a spark, a burst (docs/sound.md, "Seeing sound"). */
  kind: 'critter' | 'foley' | 'setpiece';
  /** The stretches that can be heard on their own, and when each mark comes out, in seconds of the act. */
  parts: readonly (readonly [number, number])[];
  cues: readonly number[];
  /** A prop on the room's clock: it acts every so many seconds, first at that one. A critter says so itself. */
  every?: readonly [number, number];
  /** How many of a critter's rounds the recording covers. */
  rounds?: number;
}

const files = import.meta.glob<string>('./acts/*.flac', { query: '?url&no-inline', import: 'default', eager: true });

/** By the key of who acts (src/render/world3d/cast.json). */
export const ACT_SOUNDS: Readonly<Record<string, ActSound>> = Object.fromEntries(
  Object.entries(made as unknown as Record<string, Omit<ActSound, 'url'>>).map(([key, a]) => {
    const url = files[`./acts/${key}.flac`];
    enforce(url, `sound: the act '${key}' is listed without its recording`);
    enforce(a.parts.length > 0 && a.parts.every(([from, to]) => to > from), `sound: the act '${key}' has a stretch without a length`);
    return [key, { ...a, url }];
  }),
);
