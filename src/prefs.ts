import { InvalidRecord, store, type Codec } from './storage';
import { DEFAULT_SEARCH_ENGINE, engineOf, type SearchEngineId } from './search';
import { MANUAL_RARITY_IDS, type ManualRarity } from '#src/data/manual-format';
import type { SoundMode, VolumeLevel } from '#src/audio/sound';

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
  /** The rarities whose finds open the Card Catalog at its page, commonest first. None: it never opens by itself. */
  catalogOpens: readonly ManualRarity[];
}

export const DEFAULT_PREFS: Prefs = { autocorrect: 'confirm', sound: 'full', volume: 3, motion: 'system', searchEngine: DEFAULT_SEARCH_ENGINE, catalogOpens: ['legendary', 'mythic', 'error'] };

/** One of `allowed`, or the record is unreadable. */
function oneOf<T extends string>(field: string, v: unknown, allowed: readonly T[]): T {
  if (typeof v === 'string' && (allowed as readonly string[]).includes(v)) return v as T;
  throw new InvalidRecord(`${field} is ${JSON.stringify(v)}, not one of ${allowed.join(', ')}`);
}

/** Any number of the rarities, in their own order. */
function raritiesOf(field: string, v: unknown): ManualRarity[] {
  if (!Array.isArray(v)) throw new InvalidRecord(`${field} is ${JSON.stringify(v)}, not a list`);
  const picked = new Set(v.map((r) => oneOf(field, r, MANUAL_RARITY_IDS)));
  return MANUAL_RARITY_IDS.filter((r) => picked.has(r));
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
      catalogOpens: raritiesOf('catalogOpens', o.catalogOpens),
    };
  },
};

export const prefs = store.live('prefs', PREFS_CODEC, DEFAULT_PREFS);
