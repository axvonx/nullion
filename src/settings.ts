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
  /** Which 3D rooms run in workers of their own (docs/performance.md): an experiment, one room so far. */
  worker: 'off' | 'kernel';
}

export const DEFAULT_SETTINGS: Settings = { mode: 'play', date: '', timer: true, unlimited: false, answerSet: 'bank', outsideTier: 'off', worker: 'off' };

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
      [undefined, 'off', 'kernel'].includes(o.worker); // settings saved before 2026-12-27 don't have it
    if (!ok) throw new InvalidRecord('debug settings are not the expected shape');
    return { mode: o.mode, date: o.date, timer: o.timer, unlimited: o.unlimited, answerSet: o.answerSet, outsideTier: o.outsideTier, worker: o.worker ?? 'off' };
  },
};

/** Debug builds save these as `nullion.debug.settings` (before 2026-12-05: the unprefixed `nullion.settings`, which
 *  production ignored and still never reads). */
export const settings = DEBUG ? store.live('settings', SETTINGS_CODEC, DEFAULT_SETTINGS) : fixedLive('settings', DEFAULT_SETTINGS);
