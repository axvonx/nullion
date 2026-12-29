import type { AnswerSet } from '#src/core/answers';
import { enforce } from '#src/core/enforce';
import type { StackMode } from '#src/core/layers';
import { rulesFor } from '#src/core/modes';
import type { Store } from '#src/storage';
import { text } from '#src/text';
import { canPersistDaily, clearDaily, loadDaily, saveDaily } from './daily-save';
import { canPersistRun, clearRun, hasRun, loadBest, loadRun, loadRuns, newRunSeed, savedRunSeed, saveRun } from './endless-save';
import { Game } from './game';
import { finishDaily, type StatsOutcome } from './stats';

/**
 * One game and its saved state: which saves it reads and writes, the load notices, flushing, and the Endless and
 * stats views the end card asks for. main.ts builds one per (re)start and wires it to the page; this holds no DOM.
 */
export interface SessionConfig {
  puzzle: number;
  mode: StackMode;
  timer: boolean;
  unlimited: boolean;
  autocorrect: Game['opts']['autocorrect'];
  /** A debug date ('' for today): a chosen date never touches the save. */
  date: string;
  /** Scroll-only mode or the ?depth deep link. */
  scroll: boolean;
  /** Outside answers are on (a debug setting). */
  outside: boolean;
  /** A debug restart: drop today's save (and the Endless run) first. */
  fresh: boolean;
}

export interface Notice {
  text: string;
  kind: 'info' | 'error';
}

export interface EndlessInfo {
  resume: boolean;
  best: { depth: number; isNew: boolean } | null;
}

export class Session {
  readonly game: Game;
  /** The day's save is read and written (a real daily game); also whether it counts toward stats. */
  readonly persisting: boolean;
  /** The Endless run save is read and written (a real Endless run), with its best and log. */
  readonly persistingRun: boolean;
  /** What to tell the player about the saves this game loaded (the last one wins), if anything. */
  readonly notice: Notice | undefined;
  private savedRev: number;
  private newBest = false;

  constructor(
    private store: Store,
    set: AnswerSet,
    cfg: SessionConfig,
    private clock: () => number,
    seedForNewRun: () => number = newRunSeed,
  ) {
    const { mode } = cfg;
    const pool = rulesFor(mode).promptSource === 'pool';
    this.persistingRun = canPersistRun({ mode, unlimited: cfg.unlimited, timer: cfg.timer, scroll: cfg.scroll, outside: cfg.outside });
    this.persisting = canPersistDaily({ mode, unlimited: cfg.unlimited, timer: cfg.timer, date: cfg.date, scroll: cfg.scroll, outside: cfg.outside });
    if (this.persistingRun && cfg.fresh) clearRun(store);
    this.game = new Game(set, cfg.puzzle, {
      timer: cfg.timer,
      unlimited: cfg.unlimited,
      autocorrect: cfg.autocorrect,
      mode,
      // Each Endless run draws its own prompt order; a saved run brings its seed back.
      ...(pool ? { seed: (this.persistingRun ? savedRunSeed(store) : null) ?? seedForNewRun() } : {}),
    });
    if (cfg.fresh) clearDaily(store, cfg.puzzle);
    let notice: Notice | undefined;
    if (this.persisting && !cfg.fresh) {
      const res = loadDaily(store, this.game);
      if (res.kind === 'invalid') notice = { text: text('notices.daily.invalid', { reason: res.reason }), kind: 'error' };
      else if (res.kind === 'resumed' && this.game.phase.kind !== 'done') notice = { text: text('notices.daily.resumed'), kind: 'info' };
    }
    if (this.persistingRun) {
      const res = loadRun(store, this.game);
      if (res.kind === 'invalid') notice = { text: text('notices.endless.invalid', { reason: res.reason }), kind: 'error' };
      else if (res.kind === 'resumed') notice = { text: text('notices.endless.resumed'), kind: 'info' };
      const best = loadBest(store);
      if (best.kind === 'invalid') notice = { text: text('notices.endless.invalid', { reason: best.reason }), kind: 'error' };
      const runs = loadRuns(store);
      if (runs.kind === 'invalid') notice = { text: text('notices.endless.invalid', { reason: runs.reason }), kind: 'error' };
    }
    this.notice = notice;
    this.savedRev = this.game.rev;
  }

  /** Write whatever changed since the last flush (cheap when nothing did: called every frame). */
  flush(): void {
    if (this.game.rev === this.savedRev) return;
    if (this.persisting) saveDaily(this.store, this.game);
    if (this.persistingRun && saveRun(this.store, this.game, this.clock())) this.newBest = true;
    this.savedRev = this.game.rev;
  }

  /** The end card's Endless offer: a run to resume, and the best (new if this run just set it), with this game as it stands now. */
  endless(): EndlessInfo {
    this.flush();
    const best = loadBest(this.store);
    return { resume: hasRun(this.store), best: best.kind === 'best' ? { depth: best.best.depth, isNew: this.newBest } : null };
  }

  /** Record a finished real daily game in the stats and return them. Only a game that counts (`persisting`) asks. */
  finish(): StatsOutcome {
    enforce(this.persisting, `finish() on a ${this.game.mode} game that doesn't count toward stats`);
    return finishDaily(this.store, this.game);
  }
}
