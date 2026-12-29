import { DEBUG } from './keys';
import { InvalidRecord, fixedLive, store, type Codec } from './storage';

/** Debug-build play settings. In the production build these stay at their defaults. */
export interface Settings {
  /** 'play' = the real game. 'scroll' = no answers; scroll/arrow keys move through the stack. */
  mode: 'play' | 'scroll';
  /** YYYY-MM-DD override, or '' for today. */
  date: string;
  timer: boolean;
  /** Keep answering after the first accepted answer; only the first one pushes frames. */
  unlimited: boolean;
  answerSet: string;
  /** Outside answers (prototype): a guess the bank rejects is looked up on Wikipedia and, if it checks out, scores
   *  this tier. 'off' in production. Days played with it on are never saved. */
  outsideTier: 'off' | 'off-by-one' | 'race' | 'heisenbug';
  /** Where the 3D rooms are built and drawn (docs/performance.md): frames are what a browser without 3D graphics in workers gets. */
  rooms: 'workers' | 'frames';
  /** Who plays the day's tune, and which (src/render/world/music.ts, MUSIC_PICKS). */
  music: string;
  /** Seconds between its phrases. */
  musicRest: number;
}

export const DEFAULT_SETTINGS: Settings = { mode: 'play', date: '', timer: true, unlimited: false, answerSet: 'bank', outsideTier: 'off', rooms: 'workers', music: 'day', musicRest: 20 };

const SETTINGS_CODEC: Codec<Settings> = {
  decode(json) {
    const o = json as Settings;
    const ok =
      (o.mode === 'play' || o.mode === 'scroll') &&
      typeof o.date === 'string' &&
      typeof o.timer === 'boolean' &&
      typeof o.unlimited === 'boolean' &&
      typeof o.answerSet === 'string' && // a set that no longer exists is reset loudly by main.ts
      ['off', 'off-by-one', 'race', 'heisenbug'].includes(o.outsideTier) &&
      [undefined, 'workers', 'frames'].includes(o.rooms) &&
      ['undefined', 'string'].includes(typeof o.music) &&
      ['undefined', 'number'].includes(typeof o.musicRest); // settings saved before 2026-12-27 don't have it
    if (!ok) throw new InvalidRecord('shape', 'debug settings are not the expected shape');
    return { mode: o.mode, date: o.date, timer: o.timer, unlimited: o.unlimited, answerSet: o.answerSet, outsideTier: o.outsideTier, rooms: o.rooms ?? 'workers', music: o.music ?? 'day', musicRest: o.musicRest ?? 20 };
  },
};

/** Debug builds save these as `nullion.debug.settings` (before 2026-12-05: the unprefixed `nullion.settings`, which
 *  production ignored and still never reads). */
export const settings = DEBUG ? store.live('settings', SETTINGS_CODEC, DEFAULT_SETTINGS) : fixedLive('settings', DEFAULT_SETTINGS);
