import { InvalidRecord, store, type Codec } from './storage';
import { DEFAULT_SEARCH_ENGINE, engineOf, type SearchEngineId } from './search';
import type { SoundMode, VolumeLevel } from './audio/sound';

export type MotionPref = 'system' | 'full' | 'reduced';

/** Player-facing preferences (present in production, unlike the debug-only settings). */
export interface Prefs {
  /** 'confirm': typos show the correction inline and wait for Enter. 'auto': accept the correction immediately. */
  autocorrect: 'confirm' | 'auto';
  /** Procedural chiptune audio: full (SFX + ambience), sfx (SFX only), or off (muted). */
  sound: SoundMode;
  /** Master SFX volume step (1 = 25%, 2 = 50%, 3 = 75%, 4 = 100%). */
  volume: VolumeLevel;
  /** Reduced motion preference (production-accessible). */
  motion: MotionPref;
  /** Where answer links on the end card search (src/search.ts). An unknown stored value reads as the default. */
  searchEngine: SearchEngineId;
  /** The prompt's book (hint and answer sources): 'misses' opens it after two misses or a tap; 'always' keeps it open. */
  sources: 'misses' | 'always';
}

export const DEFAULT_PREFS: Prefs = { autocorrect: 'confirm', sound: 'full', volume: 3, motion: 'system', searchEngine: DEFAULT_SEARCH_ENGINE, sources: 'misses' };

/** One of `allowed`, or the record is unreadable. */
function oneOf<T extends string>(field: string, v: unknown, allowed: readonly T[]): T {
  if (typeof v === 'string' && (allowed as readonly string[]).includes(v)) return v as T;
  throw new InvalidRecord(`${field} is ${JSON.stringify(v)}, not one of ${allowed.join(', ')}`);
}

/** Saved prefs, with the values older builds wrote read as their current names. */
export const PREFS_CODEC: Codec<Prefs> = {
  decode(json) {
    const o = json as Record<string, unknown>;
    const legacyVolume = { low: 1, medium: 3, high: 4 } as const;
    const vol = typeof o.volume === 'string' && o.volume in legacyVolume ? legacyVolume[o.volume as keyof typeof legacyVolume] : o.volume;
    if (vol !== 1 && vol !== 2 && vol !== 3 && vol !== 4) throw new InvalidRecord(`volume is ${JSON.stringify(o.volume)}`);
    return {
      autocorrect: oneOf('autocorrect', o.autocorrect, ['confirm', 'auto']),
      sound: o.sound === 'on' ? 'full' : oneOf('sound', o.sound, ['full', 'sfx', 'off']),
      volume: vol,
      motion: oneOf('motion', o.motion, ['system', 'full', 'reduced']),
      searchEngine: engineOf(o.searchEngine), // an engine dropped since falls back by design (search.ts)
      sources: oneOf('sources', o.sources, ['misses', 'always']),
    };
  },
};

export const prefs = store.live('prefs', PREFS_CODEC, DEFAULT_PREFS);
