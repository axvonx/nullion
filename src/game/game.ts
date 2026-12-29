import type { AnswerSet } from '#src/core/answers';
import { enforce } from '#src/core/enforce';
import { PROMPTS_PER_DAY, type StackMode } from '#src/core/layers';
import { rulesFor, type ModeRules } from '#src/core/modes';
import { drawPooled, poolFields } from '#src/core/pool-draw';
import { isNonCanonical, normalize, type CategoryEntry } from '#src/core/match';
import { TIER_IDS, isTierId, type TierId } from '#src/core/tiers';
import { text } from '#src/text';
import type { Question } from '#src/core/answers';
import { rng } from '#src/math/hash';
import { InvalidRecord, isObject, type RecordFault } from '#src/storage';

export const READ_MS = 3000;

export interface Round {
  question: Question;
  /** The first accepted answer: the only one that pushes frames (`pushed`: how many, by the mode's rules at the
   *  depth it landed; Endless scales them). */
  locked?: { entry: CategoryEntry; corrected: boolean; guess: string; pushed: number };
  /** Further accepted answers in unlimited mode (debug); logged, no frames. */
  extra: CategoryEntry[];
  rejected: string[];
  /** How the round ended without an accepted answer: the watchdog fired, or the player moved on. Never set together
   *  with `locked`; neither set: the round is still open. */
  miss?: 'timeout' | 'skip';
  /**
   * What was in the box when the watchdog fired: it is submitted (typo correction applied) before the round times
   * out. Live only, never saved: a restored round just shows the plain timeout.
   */
  buzzer?: { guess: string; accepted: boolean };
}

export type Phase =
  | { kind: 'ready' }
  | { kind: 'reading'; round: number; until: number }
  | { kind: 'answering'; round: number; until: number | null }
  /** The tier reveal is up; waits for the player to press "Unwind further" (advance()). No timer. */
  | { kind: 'between'; round: number }
  | { kind: 'done' };

export type SubmitResult =
  | { kind: 'accepted'; entry: CategoryEntry; corrected: boolean; pushed: number }
  /** Confirm mode: the guess is a typo of `entry`. Nothing is locked; the player re-submits the corrected name. */
  | { kind: 'suggestion'; entry: CategoryEntry; guess: string; corrected: boolean }
  | { kind: 'duplicate'; entry: CategoryEntry }
  /** `spelling`: one slip away from a rare answer, but too short to correct (core/match.ts SHORT_GUESS). */
  | { kind: 'rejected'; guess: string; spelling?: true }
  | { kind: 'ignored' };

/** A played answer as saved: its name and the tier it scored, so a bank edit never changes a score on reload. */
export interface SavedAnswer {
  name: string;
  tier: TierId;
}

/**
 * The persisted shape of a game (daily: src/game/daily-save.ts; Endless: src/game/endless-save.ts). `phase` is never
 * 'ready': nothing is saved before Start. Endless runs also carry their mode and prompt seed; their prompts are the
 * saved rounds' `q`, so a run survives the pool changing (a category approved or retired) and the next prompt
 * follows on from the seed.
 *
 * Version 2 (2026-12-05) saves each answer's tier. Version 1 saved names only and still loads.
 */
export interface GameSnapshot {
  v: 2;
  puzzle: number;
  mode?: StackMode;
  seed?: number;
  /** A pooled run the player fast-travelled from (2026-12-16; absent otherwise and on older saves). */
  jumped?: true;
  rounds: {
    q: string;
    locked?: SavedAnswer & { corrected: boolean; guess: string };
    extra: SavedAnswer[];
    rejected: string[];
    timedOut: boolean;
    missed?: boolean;
  }[];
  phase: Exclude<Phase, { kind: 'ready' }>;
}

/** A save that cannot be restored (corrupt, wrong shape, or from different questions). Expected input failure, not a bug. */
export class InvalidSaveError extends InvalidRecord {
  override name = 'InvalidSaveError';
}

export interface GameOptions {
  timer: boolean;
  unlimited: boolean;
  /**
   * Typo handling. 'confirm': show the correction first and wait for the player to submit it.
   * 'auto': accept the corrected answer straight away. Mutable so a preference change applies mid-game.
   */
  autocorrect: 'confirm' | 'auto';
  /** Stack mode: 'daily' (7 fixed prompts) or 'endless' (a descent on hearts). Defaults to 'daily'. */
  mode?: StackMode;
  /** Prompt-order seed for a pooled run (Endless): each run its own. Defaults to one derived from the puzzle. */
  seed?: number;
}

export class Game {
  readonly mode: StackMode;
  readonly rules: ModeRules;
  /** The prompt-order seed (pooled runs). */
  readonly seed: number;
  readonly rounds: Round[];
  phase: Phase = { kind: 'ready' };
  /** The player ended this run early from the menu (`abort`). Live only: an ended run's save is dropped. */
  aborted = false;
  /**
   * The player fast-travelled into the Nulland Void from this run (`jump`, docs/void.md): saved with the run, logged
   * with it when it ends, so depth achievements can leave it out.
   */
  jumped = false;
  /**
   * Bumped on every state change (including rejected guesses, which don't move the phase), so the host can
   * persist cheaply by comparing it. Times are in the caller's clock: pass wall-clock ms to make deadlines
   * survive reloads; this class never reads a clock itself.
   */
  rev = 0;

  /** Pooled runs: the cooldown list of prompt ids, oldest first (src/core/pool-draw.ts). */
  private recentQuestionIds: string[] = [];

  constructor(
    readonly set: AnswerSet,
    readonly puzzle: number,
    readonly opts: GameOptions,
  ) {
    this.mode = opts.mode ?? 'daily';
    this.rules = rulesFor(this.mode);
    this.seed = opts.seed ?? (Math.imul(puzzle | 0, 2654435761) ^ 0x517cc1b7) >>> 0;
    if (this.rules.promptSource === 'pool') {
      enforce(set.questions.length > 0, 'endless mode requires at least one question');
      for (const q of set.questions) poolFields(q);
      this.rounds = [];
      this.pushPooledRound();
    } else {
      // The day's prompts come pre-ordered from bank/schedule.md (an easy opener, then broad to deep): play them as given.
      enforce(
        set.questions.length === PROMPTS_PER_DAY,
        `a day needs exactly ${PROMPTS_PER_DAY} prompts, got ${set.questions.length}`,
      );
      this.rounds = set.questions.map((q) => this.makeRound(q));
    }
  }

  private makeRound(question: Question): Round {
    return { question, extra: [], rejected: [] };
  }

  private get poolCooldown(): number {
    return Math.min(this.set.questions.length - 1, Math.max(1, Math.floor(this.set.questions.length * 0.6)));
  }

  private remember(id: string) {
    this.recentQuestionIds.push(id);
    while (this.recentQuestionIds.length > this.poolCooldown) this.recentQuestionIds.shift();
  }

  /** The next round's prompt: each round draws from its own stream (the seed and the round number), at the depth
   *  the run has reached, so a restored run only needs its cooldown list rebuilt to draw on as it would have. */
  private drawPooledQuestion(depth = this.depth): Question {
    const pool = this.rules.pool;
    enforce(pool, `${this.mode} has no pool rules`);
    const rand = rng((this.seed ^ Math.imul(this.rounds.length + 1, 0x9e3779b1)) >>> 0);
    return drawPooled(this.set.questions, pool, depth, this.recentQuestionIds, rand);
  }

  private pushPooledRound() {
    const q = this.drawPooledQuestion();
    this.remember(q.id);
    this.rounds.push(this.makeRound(q));
  }

  /**
   * Pooled runs: every prompt the next round could ask, whatever becomes of this one. The draw is settled by the seed,
   * the round and the depth, and an answer of each tier leads to one depth, so they are few (usually one to three): the host has
   * their answers fetched while this round is played.
   */
  upNext(): Question[] {
    const p = this.phase;
    if (this.rules.promptSource !== 'pool' || p.kind === 'done') return [];
    if (p.kind === 'between') return this.endsAfterThisRound ? [] : [this.drawPooledQuestion()];
    const { depth } = this;
    const open = !this.rounds[this.rounds.length - 1]!.locked;
    const depths = new Set([depth, ...(open ? TIER_IDS.map((t) => depth + this.rules.framesFor(t, depth)) : [])]);
    return [...new Set([...depths].map((d) => this.drawPooledQuestion(d)))];
  }

  /** The player has moved on, and the next prompt's answers are not here yet: `tick` goes on once they are. */
  awaiting = false;

  get depth(): number {
    return this.rounds.reduce((d, r) => d + (r.locked ? r.locked.pushed : 0), 0);
  }

  /**
   * Hearts left (modes with hearts; 0 otherwise), replayed from the rounds so a restored run agrees: start full;
   * a round that ended without an answer (timeout or skip) costs one; a Bit Flip restores one; every
   * `refillFrames` frames earned restores one; never above the maximum.
   */
  get hearts(): number {
    const h = this.rules.hearts;
    if (!h) return 0;
    let hearts = h.max;
    let earned = 0;
    for (const r of this.rounds) {
      if (r.locked) {
        if (r.locked.entry.tier === 'bitflip') hearts = Math.min(h.max, hearts + 1);
        const before = Math.floor(earned / h.refillFrames);
        earned += r.locked.pushed;
        hearts = Math.min(h.max, hearts + Math.floor(earned / h.refillFrames) - before);
      } else if (r.miss) {
        hearts -= 1;
        if (hearts <= 0) return 0;
      }
    }
    return hearts;
  }

  /**
   * The game ends when the player moves on from this round's reveal: Daily's last prompt, or (a mode with hearts)
   * no hearts left, or the bottom reached (Endless's finale plays in place of that reveal). A pooled run adds its next round only after the reveal, so "is this the last round in the list"
   * is always true there and must never stand in for this.
   */
  get endsAfterThisRound(): boolean {
    const p = this.phase;
    if (p.kind !== 'between') return false;
    if (this.rules.promptSource === 'day') return p.round + 1 >= this.rounds.length;
    const bottom = this.rules.singularityDepth;
    return (this.rules.hearts !== null && this.hearts <= 0) || (bottom !== null && this.depth >= bottom);
  }

  /** Rounds that ended with an accepted answer. */
  get answered(): number {
    return this.rounds.filter((r) => r.locked).length;
  }

  /**
   * End a pooled run now (the menu's Abort run, Restart run and Back to today's stack; Daily has no early end). The
   * round on screen, if nobody answered it yet, is dropped rather than counted as a miss: the player left it, the
   * watchdog didn't take it. The run ends with the hearts it had.
   */
  abort(): void {
    enforce(this.rules.promptSource === 'pool', `abort() on a ${this.mode} game: only pooled runs end early`);
    const p = this.phase;
    enforce(p.kind !== 'ready' && p.kind !== 'done', `abort() from ${p.kind}`);
    if (p.kind === 'reading' || p.kind === 'answering') {
      enforce(p.round === this.rounds.length - 1, `abort(): round ${p.round} on screen is not the run's last`);
      const r = this.rounds[p.round]!;
      if (!r.locked && !r.miss) this.rounds.pop();
    }
    this.phase = { kind: 'done' };
    this.awaiting = false;
    this.aborted = true;
    this.rev++;
  }

  /**
   * Mark this pooled run as jumped: the player took the fast-travel hole into the Void. The run itself carries on
   * (saved, resumable); a second jump changes nothing.
   */
  jump(): void {
    enforce(this.rules.promptSource === 'pool', `jump() on a ${this.mode} game: only pooled runs fast-travel`);
    const p = this.phase;
    enforce(p.kind !== 'ready' && p.kind !== 'done', `jump() from ${p.kind}`);
    if (this.jumped) return;
    this.jumped = true;
    this.rev++;
  }

  /** Lock a round's answer, pushing the mode's frames for it at the current depth. */
  private lock(r: Round, entry: CategoryEntry, corrected: boolean, guess: string): number {
    enforce(!r.miss, `lock(): round already ended as a ${r.miss}`);
    const pushed = this.rules.framesFor(entry.tier, this.depth);
    r.locked = { entry, corrected, guess, pushed };
    return pushed;
  }

  /** Active per-prompt watchdog duration in ms. */
  get answerMs(): number {
    return this.rules.answerMs(this.depth);
  }

  current(): Round | undefined {
    const p = this.phase;
    return p.kind === 'reading' || p.kind === 'answering' || p.kind === 'between' ? this.rounds[p.round] : undefined;
  }

  start(now: number) {
    enforce(this.phase.kind === 'ready', `start() from ${this.phase.kind}`);
    this.phase = { kind: 'reading', round: 0, until: now + READ_MS };
    this.rev++;
  }

  /**
   * Advance timed phases. Returns true if the phase changed. Deadlines chain from the previous deadline, not from
   * `now`, so being away (hidden tab, closed page) never grants extra time: a tick long after the fact replays
   * reading, answering and the timeout in one call.
   */
  /**
   * What the player has typed but not submitted (the HUD's input). When the watchdog fires it is submitted first,
   * with typo correction applied whatever the preference, and the round times out only if that misses.
   */
  draft: () => string = () => '';

  tick(now: number): boolean {
    let changed = false;
    for (;;) {
      const p = this.phase;
      if (p.kind === 'reading' && now >= p.until) {
        this.phase = { kind: 'answering', round: p.round, until: this.opts.timer ? p.until + this.answerMs : null };
      } else if (p.kind === 'answering' && p.until !== null && now >= p.until) {
        const r = this.rounds[p.round]!;
        if (!r.locked) this.buzzer(r);
        if (!r.locked) r.miss = 'timeout';
        this.toBetween(p.round, now);
      } else if (p.kind === 'between' && this.awaiting) {
        this.next(p.round, now);
        if (this.awaiting) break;
      } else break;
      changed = true;
      this.rev++;
    }
    return changed;
  }

  /** Move on: "Unwind further" after a reveal, debug "Next", or Enter on an empty box. */
  advance(now: number) {
    const p = this.phase;
    this.rev++;
    if (p.kind === 'reading') this.phase = { kind: 'answering', round: p.round, until: this.opts.timer ? now + this.answerMs : null };
    else if (p.kind === 'answering') {
      const r = this.rounds[p.round]!;
      if (!r.locked) r.miss = 'skip';
      this.toBetween(p.round, now);
    } else if (p.kind === 'between') this.next(p.round, now);
  }

  submit(guess: string, now: number): SubmitResult {
    const p = this.phase;
    if (p.kind !== 'answering') return { kind: 'ignored' };
    const r = this.rounds[p.round]!;
    const trimmed = guess.trim();
    if (!trimmed) return { kind: 'ignored' };
    this.rev++;
    const res = this.set.check(r.question.id, trimmed);
    if (res.kind === 'rejected') {
      r.rejected.push(trimmed);
      return { kind: 'rejected', guess: trimmed, ...(res.spelling ? { spelling: true as const } : {}) };
    }
    if (hasAnswer(r, res.entry)) return { kind: 'duplicate', entry: res.entry };
    // Anything but the canonical name as written (case-insensitive; aliases, other spellings, leading spaces, or typos)
    // is shown corrected and waits for Enter, whatever the preference.
    if (isNonCanonical(guess, res)) return { kind: 'suggestion', entry: res.entry, guess: trimmed, corrected: res.corrected };
    if (!r.locked) {
      const pushed = this.lock(r, res.entry, res.corrected, trimmed);
      if (!this.opts.unlimited) this.toBetween(p.round, now);
      return { kind: 'accepted', entry: res.entry, corrected: res.corrected, pushed };
    }
    r.extra.push(res.entry);
    return { kind: 'accepted', entry: res.entry, corrected: res.corrected, pushed: 0 };
  }

  /**
   * Outside answers (debug prototype, src/game/outside-check.ts): the host found `title` on Wikipedia for `guess`,
   * which the bank rejected. If the bank knows the title (the guess was a missing alias), that entry counts at its
   * own tier; otherwise a made-up entry at `tier`, with a note saying it is unverified. Only while that round is
   * still open and unanswered (the lookup is asynchronous; the player may have moved on): otherwise ignored.
   */
  acceptOutside(round: number, guess: string, title: string, tier: TierId, now: number): SubmitResult {
    const p = this.phase;
    if (p.kind !== 'answering' || p.round !== round) return { kind: 'ignored' };
    const r = this.rounds[round]!;
    if (r.locked) return { kind: 'ignored' };
    const known = this.set.check(r.question.id, title);
    const entry: CategoryEntry =
      known.kind === 'accepted' && !known.corrected
        ? known.entry
        : // A redirect can land on a broader article (Sorenson Spark → Sorenson Media): then the player's word is the name.
          { name: normalize(title) === normalize(guess) ? title : guess.trim(), tier, keys: [normalize(title), normalize(guess)], note: text('reveal.outside-note') };
    const i = r.rejected.lastIndexOf(guess.trim());
    if (i >= 0) r.rejected.splice(i, 1);
    this.rev++;
    const pushed = this.lock(r, entry, false, guess.trim());
    if (!this.opts.unlimited) this.toBetween(round, now);
    return { kind: 'accepted', entry, corrected: false, pushed };
  }

  /** The watchdog fired with text in the box: try it once, correction applied. A miss is logged as a rejected guess. */
  private buzzer(r: Round) {
    const guess = this.draft().trim();
    if (!guess) return;
    const res = this.set.check(r.question.id, guess);
    if (res.kind === 'accepted') {
      this.lock(r, res.entry, res.corrected, guess);
      r.buzzer = { guess, accepted: true };
    } else {
      r.rejected.push(guess);
      r.buzzer = { guess, accepted: false };
    }
  }

  private toBetween(round: number, _now: number) {
    this.phase = { kind: 'between', round };
  }

  private next(round: number, now: number) {
    if (this.rules.promptSource === 'pool') {
      if (this.endsAfterThisRound) {
        this.phase = { kind: 'done' };
        return;
      }
      this.awaiting = !this.set.has(this.drawPooledQuestion().id);
      if (this.awaiting) return;
      this.pushPooledRound();
      this.phase = { kind: 'reading', round: round + 1, until: now + READ_MS };
      return;
    }
    this.phase =
      round + 1 < this.rounds.length ? { kind: 'reading', round: round + 1, until: now + READ_MS } : { kind: 'done' };
  }

  /** The daily game's persistable state. Daily only: Endless is never saved. */
  /** A pooled run (Endless) is saved and restored like a day: its own save, keyed by mode and seed. */
  /** Names this game's run: the day's puzzle for a day's prompts, the seed for a pooled run. Keys a run's drafts and
   *  quip state. */
  get runId(): string {
    return `${this.mode}:${this.rules.promptSource === 'day' ? this.puzzle : this.seed}`;
  }

  private get savable(): boolean {
    return this.rules.persistsDaily || this.rules.promptSource === 'pool';
  }

  snapshot(): GameSnapshot {
    enforce(this.savable, `a ${this.mode} game cannot be saved`);
    const p = this.phase;
    enforce(p.kind !== 'ready', 'a game that has not started has nothing to save');
    return {
      v: 2,
      puzzle: this.puzzle,
      ...(this.rules.promptSource === 'pool' ? { mode: this.mode, seed: this.seed } : {}),
      ...(this.jumped ? { jumped: true as const } : {}),
      rounds: this.rounds.map((r) => ({
        q: r.question.id,
        ...(r.locked ? { locked: { name: r.locked.entry.name, tier: r.locked.entry.tier, corrected: r.locked.corrected, guess: r.locked.guess } } : {}),
        extra: r.extra.map((e) => ({ name: e.name, tier: e.tier })),
        rejected: [...r.rejected],
        // The save keeps its two flags (a timeout is both): miss would be a save-format change.
        timedOut: r.miss === 'timeout',
        ...(r.miss ? { missed: true } : {}),
      })),
      phase: { ...p },
    };
  }

  /**
   * Load a saved state into a game that has not started. Validates everything before changing anything and throws
   * InvalidSaveError (never a silent reset) if the data is not a state this game could have produced.
   */
  restore(raw: unknown): void {
    enforce(this.phase.kind === 'ready', `restore() from ${this.phase.kind}`);
    enforce(this.savable, `a ${this.mode} game cannot be restored`);
    const pool = this.rules.promptSource === 'pool';
    const bad = (code: RecordFault, why: string): never => {
      throw new InvalidSaveError(code, why);
    };
    const isStrs = (x: unknown): x is string[] => Array.isArray(x) && x.every((v) => typeof v === 'string');
    if (!isObject(raw)) return bad('shape', 'not an object');
    if (raw.v !== 1 && raw.v !== 2) return bad('version', `unknown version ${String(raw.v)}`);
    const v1 = raw.v === 1;
    if (raw.puzzle !== this.puzzle) return bad('other-game', `save is for puzzle ${String(raw.puzzle)}, not ${this.puzzle}`);
    if ('jumped' in raw && (raw.jumped !== true || !pool)) return bad('shape', `jumped must be true on a pooled run, got ${JSON.stringify(raw.jumped)}`);
    let expected: Question[];
    if (pool) {
      if (raw.mode !== this.mode) return bad('other-game', `save is a ${String(raw.mode)} run, not ${this.mode}`);
      if (raw.seed !== this.seed) return bad('other-game', `save has seed ${String(raw.seed)}, this run ${this.seed}`);
      if (!Array.isArray(raw.rounds) || raw.rounds.length < 1 || raw.rounds.length > 100_000) return bad('contradiction', 'wrong number of rounds');
      // The run's prompts are what it saved (the pool may have changed since); each must still be askable.
      const byId = new Map(this.set.questions.map((q) => [q.id, q]));
      expected = raw.rounds.map((sr: unknown, i: number) => {
        const id = isObject(sr) ? sr.q : undefined;
        return (typeof id === 'string' ? byId.get(id) : undefined) ?? bad('gone', `round ${i} asks '${String(id)}', which is no longer in the pool`);
      });
    } else {
      expected = this.rounds.map((r) => r.question);
      if (!Array.isArray(raw.rounds) || raw.rounds.length !== this.rounds.length) return bad('contradiction', 'wrong number of rounds');
    }
    const rounds: Round[] = [];
    let depth = 0;
    raw.rounds.forEach((sr: unknown, i: number) => {
      const mine = { question: expected[i]! };
      if (!isObject(sr)) return bad('shape', `round ${i} is not an object`);
      if (sr.q !== mine.question.id) return bad('contradiction', `round ${i} asks '${String(sr.q)}', the day's prompt is '${mine.question.id}'`);
      const qid = mine.question.id;
      const answer = (x: unknown, guess?: string): CategoryEntry => {
        if (v1) {
          if (typeof x !== 'string') return bad('shape', `round ${i}: an answer is not a name`);
          return findAnswer(this.set, qid, x, guess) ?? bad('gone', `round ${i}: unknown answer ${JSON.stringify(x)}`);
        }
        if (!isObject(x) || typeof x.name !== 'string' || !isTierId(x.tier))
          return bad('shape', `round ${i}: malformed answer ${JSON.stringify(x)}`);
        return savedAnswer(this.set, qid, { name: x.name, tier: x.tier }, guess);
      };
      if (!Array.isArray(sr.extra) || !isStrs(sr.rejected)) return bad('shape', `round ${i}: extra/rejected must be lists`);
      if (typeof sr.timedOut !== 'boolean') return bad('shape', `round ${i}: timedOut must be a boolean`);
      if (sr.missed !== undefined && typeof sr.missed !== 'boolean') return bad('shape', `round ${i}: missed must be a boolean`);
      const round: Round = { question: mine.question, extra: sr.extra.map((x) => answer(x)), rejected: [...sr.rejected] };
      // A timeout was saved as both flags (or, before `missed`, timedOut alone); a skip as missed alone.
      if (sr.timedOut) round.miss = 'timeout';
      else if (sr.missed) round.miss = 'skip';
      if (round.miss && sr.locked !== undefined) return bad('contradiction', `round ${i}: both answered and ${round.miss === 'timeout' ? 'timed out' : 'skipped'}`);
      if (sr.locked !== undefined) {
        const l = sr.locked;
        if (!isObject(l) || typeof l.corrected !== 'boolean' || typeof l.guess !== 'string') return bad('shape', `round ${i}: malformed locked answer`);
        const entry = answer(v1 ? l.name : l, l.guess);
        const pushed = this.rules.framesFor(entry.tier, depth);
        depth += pushed;
        round.locked = { entry, corrected: l.corrected, guess: l.guess, pushed };
      }
      rounds.push(round);
    });
    const sp = raw.phase;
    if (!isObject(sp)) return bad('shape', 'phase is not an object');
    let phase: Phase;
    const idx = (): number =>
      typeof sp.round === 'number' && Number.isInteger(sp.round) && sp.round >= 0 && sp.round < rounds.length
        ? sp.round
        : bad('contradiction', `phase round ${String(sp.round)} out of range`);
    if (sp.kind === 'reading') {
      if (typeof sp.until !== 'number' || !Number.isFinite(sp.until)) return bad('shape', 'reading deadline is not a number');
      phase = { kind: 'reading', round: idx(), until: sp.until };
    } else if (sp.kind === 'answering') {
      if (typeof sp.until !== 'number' || !Number.isFinite(sp.until)) return bad('shape', 'answer deadline is not a number');
      phase = { kind: 'answering', round: idx(), until: sp.until };
    } else if (sp.kind === 'between') phase = { kind: 'between', round: idx() };
    else if (sp.kind === 'done') phase = { kind: 'done' };
    else return bad('value', `unknown phase ${JSON.stringify(sp.kind)}`);
    // Rounds before the current one are over: each has an answer or was missed.
    const upTo = phase.kind === 'done' ? rounds.length : phase.round;
    for (let i = 0; i < upTo; i++) if (!rounds[i]!.locked && !rounds[i]!.miss) return bad('contradiction', `round ${i} is over but has no outcome`);
    if (phase.kind === 'between' && !rounds[phase.round]!.locked && !rounds[phase.round]!.miss)
      return bad('contradiction', 'round is over but has no outcome');

    // Rebuild the cooldown list from the saved prompts, so the next prompt follows on as it would have.
    if (pool) {
      this.recentQuestionIds = [];
      for (const r of rounds) this.remember(r.question.id);
    }
    this.rounds.splice(0, this.rounds.length, ...rounds);
    this.phase = phase;
    this.jumped = raw.jumped === true;
    this.rev++;
  }
}

/** Is `e` already played in this round (locked or extra)? By name: a restored answer may be a copy (savedAnswer). */
export function hasAnswer(r: Round, e: CategoryEntry): boolean {
  return [r.locked?.entry, ...r.extra].some((x) => x !== undefined && (x === e || x.name === e.name));
}

/** The bank's entry for a saved name: as written, else one answering to it (a rename that kept the old name as an
 *  alias, or a casing change), else what the player's guess matches now. Undefined when none does. */
function findAnswer(set: AnswerSet, qid: string, name: string, guess?: string): CategoryEntry | undefined {
  const entries = set.entries(qid);
  const key = normalize(name);
  const hit = entries.find((e) => e.name === name) ?? entries.find((e) => e.keys.includes(key));
  if (hit) return hit;
  if (guess === undefined) return undefined;
  const c = set.check(qid, guess);
  return c.kind === 'accepted' ? c.entry : undefined;
}

/** A saved answer, restored with the tier it scored: the bank's entry when it still has it at that tier, a copy at
 *  the saved tier when the tier changed, and a stand-in when the bank no longer has it at all. */
function savedAnswer(set: AnswerSet, qid: string, saved: SavedAnswer, guess?: string): CategoryEntry {
  const e = findAnswer(set, qid, saved.name, guess);
  if (e && e.tier === saved.tier) return e;
  if (e) return { ...e, tier: saved.tier };
  return { name: saved.name, tier: saved.tier, keys: [normalize(saved.name)] };
}
