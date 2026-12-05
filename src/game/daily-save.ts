import { enforce } from '../core/enforce';
import type { StackMode } from '../core/layers';
import { rulesFor } from '../core/modes';
import { ANY, InvalidRecord, type Codec, type SaveStorage, type Store } from '../storage';
import { Game, InvalidSaveError } from './game';

export type { SaveStorage };

/**
 * Only the real daily game persists. Endless and every debug mode (unlimited, a chosen date, no timer, scroll-only,
 * outside answers, whose made-up entries a reload could not find again)
 * neither read nor write the save, so they can never clobber or be polluted by a real day.
 */
export function canPersistDaily(o: { mode: StackMode; unlimited: boolean; timer: boolean; date: string; scroll: boolean; outside: boolean }): boolean {
  return rulesFor(o.mode).persistsDaily && !o.unlimited && o.timer && o.date === '' && !o.scroll && !o.outside;
}

export type DailyLoad =
  | { kind: 'none' }
  | { kind: 'resumed' }
  /** A save existed but was unusable. It has been quarantined (src/storage.ts); the caller must tell the player. */
  | { kind: 'invalid'; reason: string };

/** Today's save is read by restoring it into the game: Game.restore is its validator. */
function restoring(game: Game): Codec<true> {
  return {
    decode(json) {
      try {
        game.restore(json);
      } catch (e) {
        if (e instanceof InvalidSaveError) throw new InvalidRecord(e.message);
        throw e; // a real bug in restore(), not a bad save
      }
      return true;
    },
    encode: () => game.snapshot(),
  };
}

const days = (store: Store, game: Game) => store.family('daily.*', restoring(game), { callerReports: true });

/** Restore today's saved game into `game` (which must not have started). Unavailable storage is "no save". */
export function loadDaily(store: Store, game: Game): DailyLoad {
  const r = days(store, game).at(String(game.puzzle)).read();
  return r.kind === 'ok' ? { kind: 'resumed' } : r;
}

/** Write today's state and drop saves from earlier days. A full or blocked store just means no persistence. */
export function saveDaily(store: Store, game: Game): void {
  enforce(game.rules.persistsDaily, 'saveDaily on a non-daily game');
  if (game.phase.kind === 'ready') return;
  const fam = days(store, game);
  fam.at(String(game.puzzle)).write(true);
  // Only earlier days are stale. A tab still playing yesterday's day after midnight must not delete the save of
  // today's day, being played in another tab.
  for (const id of fam.ids()) if (Number(id) < game.puzzle) fam.at(id).remove();
}

/** Remove today's saved game from storage (used by the debug menu's "Restart day"). */
export function clearDaily(store: Store, puzzle: number): void {
  store.family('daily.*', ANY).at(String(puzzle)).remove();
}

/** Browser storage, or null when it is unavailable (private mode, blocked site data). */
export function browserStorage(): SaveStorage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}
