import { describe, expect, it } from 'vitest';
import { bankTestSet } from '#src/test-support/bank-set';
import { ANSWER_MS, ENDLESS_HEARTS, ENDLESS_HEART_REFILL_FRAMES, rulesFor } from '#src/core/modes';
import { Game, InvalidSaveError, READ_MS, hasAnswer } from './game';
import type { AnswerSet } from '#src/core/answers';
import { canPersistDaily, loadDaily, saveDaily } from './daily-save';
import { browserBackend, openStore, type RecordFault, type SaveStorage } from '#src/storage';
import { MemStorage } from '#src/test-support/mem-storage';

const set = await bankTestSet();

function bitflipFor(g: Game, round: number) {
  return set.entries(g.rounds[round]!.question.id).find((e) => e.tier === 'bitflip')!.name;
}

describe('game loop', () => {
  it("plays the day's prompts in the schedule's order (easy opener first, broad to deep), never reshuffled", () => {
    for (const puzzle of [1, 5, 10]) {
      const g = new Game(set, puzzle, { timer: true, unlimited: false, autocorrect: 'confirm' });
      expect(g.rounds.map((r) => r.question.id)).toEqual(set.questions.map((q) => q.id));
    }
  });

  it('a perfect day reaches depth 91', () => {
    const g = new Game(set, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    let now = 0;
    g.start(now);
    for (let i = 0; i < 7; i++) {
      now += READ_MS;
      g.tick(now);
      expect(g.submit(bitflipFor(g, i), now).kind).toBe('accepted');
      g.advance(now); // "Unwind further"
    }
    expect(g.phase.kind).toBe('done');
    expect(g.depth).toBe(91);
  });

  it('only a pooled run ends early: the day cannot be aborted, nor a run that has not started or has ended', () => {
    const day = new Game(set, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    day.start(0);
    expect(() => day.abort()).toThrow(/only pooled runs/);
    const run = new Game(set, 1, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 5 });
    expect(() => run.abort()).toThrow(/from ready/);
    run.start(0);
    run.abort();
    expect(run.phase.kind).toBe('done');
    expect(run.aborted).toBe(true);
    expect(run.rounds).toHaveLength(0);
    expect(() => run.abort()).toThrow(/from done/);
  });

  it('the watchdog times a round out with no frames', () => {
    const g = new Game(set, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    g.start(0);
    g.tick(READ_MS);
    g.tick(READ_MS + ANSWER_MS);
    expect(g.rounds[0]!.miss).toBe('timeout');
    expect(g.depth).toBe(0);
  });

  describe('the watchdog submits what is in the box', () => {
    /** A timed game parked in the answering phase of the "lock" round (Bit Flip: "fissile lock"). */
    function atLock(draft: string) {
      const g = new Game(set, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
      const target = g.rounds.findIndex((r) => r.question.id === 'lock');
      expect(target).toBeGreaterThanOrEqual(0);
      let now = 0;
      g.start(now);
      for (let i = 0; i < target; i++) {
        now += READ_MS;
        g.tick(now);
        g.advance(now);
        g.advance(now);
      }
      now += READ_MS;
      g.tick(now);
      g.draft = () => draft;
      g.tick(now + ANSWER_MS);
      return { g, r: g.rounds[target]! };
    }

    it('an accepted draft locks the round instead of timing out', () => {
      const { g, r } = atLock('  fissile lock ');
      expect(r.locked).toMatchObject({ corrected: false, guess: 'fissile lock' });
      expect(r.locked!.entry.name).toBe('fissile lock');
      expect(r.miss).toBeUndefined();
      expect(r.buzzer).toEqual({ guess: 'fissile lock', accepted: true });
      expect(g.depth).toBe(8); // Heisenbug since the Bit Flip review (2026-12-05)
    });

    it('a typo is corrected even in confirm mode (there is no time left to confirm)', () => {
      const { r } = atLock('fisile lock');
      expect(r.locked).toMatchObject({ corrected: true, guess: 'fisile lock' });
      expect(r.miss).toBeUndefined();
    });

    it('a miss is logged as a rejected guess and the round times out', () => {
      const { g, r } = atLock('not a lock at all');
      expect(r.locked).toBeUndefined();
      expect(r.miss).toBe('timeout');
      expect(r.rejected).toEqual(['not a lock at all']);
      expect(r.buzzer).toEqual({ guess: 'not a lock at all', accepted: false });
      expect(g.depth).toBe(0);
    });

    it('an empty box just times out', () => {
      const { r } = atLock('   ');
      expect(r.miss).toBe('timeout');
      expect(r.rejected).toEqual([]);
      expect(r.buzzer).toBeUndefined();
    });
  });

  it('rejected guesses are recorded and retries are unlimited', () => {
    const g = new Game(set, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    g.start(0);
    g.tick(READ_MS);
    expect(g.submit('definitely not an answer', READ_MS).kind).toBe('rejected');
    expect(g.submit('also not', READ_MS).kind).toBe('rejected');
    expect(g.rounds[0]!.rejected).toEqual(['definitely not an answer', 'also not']);
    expect(g.phase.kind).toBe('answering');
  });

  it('unlimited mode keeps the round open but only the first answer pushes frames', () => {
    const g = new Game(set, 1, { timer: false, unlimited: true, autocorrect: 'confirm' });
    g.start(0);
    g.tick(READ_MS);
    const entries = set.entries(g.rounds[0]!.question.id);
    const a = g.submit(entries[0]!.name, READ_MS);
    const b = g.submit(entries[1]!.name, READ_MS);
    expect(a).toMatchObject({ kind: 'accepted' });
    expect(b).toMatchObject({ kind: 'accepted', pushed: 0 });
    expect(g.phase.kind).toBe('answering');
  });

  it('the reveal waits for the player: no timer advances the between phase', () => {
    const g = new Game(set, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
    g.start(0);
    g.tick(READ_MS);
    g.submit(bitflipFor(g, 0), READ_MS);
    expect(g.phase.kind).toBe('between');
    g.tick(READ_MS + 10 * 60_000);
    expect(g.phase.kind).toBe('between');
    g.advance(READ_MS + 10 * 60_000);
    expect(g.phase).toMatchObject({ kind: 'reading', round: 1 });
  });

  describe('canonical names', () => {
    // "rwlock" is an alias of the lock answer "read-write lock".
    function atLockRound(mode: 'confirm' | 'auto') {
      const g = new Game(set, 1, { timer: true, unlimited: false, autocorrect: mode });
      const target = g.rounds.findIndex((r) => r.question.id === 'lock');
      let now = 0;
      g.start(now);
      for (let i = 0; i < target; i++) {
        now += READ_MS;
        g.tick(now);
        g.advance(now);
        g.advance(now);
      }
      now += READ_MS;
      g.tick(now);
      return { g, now, r: g.rounds[target]! };
    }

    for (const mode of ['confirm', 'auto'] as const) {
      it(`an alias is shown as a suggestion, not submitted, then the canonical name submits (${mode})`, () => {
        const { g, now, r } = atLockRound(mode);
        const res = g.submit('rwlock', now);
        expect(res).toMatchObject({ kind: 'suggestion', guess: 'rwlock' });
        expect(res.kind === 'suggestion' && res.entry.name).toBe('read-write lock');
        expect(r.locked).toBeUndefined();
        expect(g.phase.kind).toBe('answering');
        expect(g.submit('read-write lock', now)).toMatchObject({ kind: 'accepted', corrected: false });
        expect(r.locked!.entry.name).toBe('read-write lock');
      });
    }

    it('only the canonical name as written (case-insensitive, trailing spaces aside) submits at once', () => {
      const { g, now, r } = atLockRound('confirm');
      expect(g.submit(' read-write lock', now).kind).toBe('suggestion');
      expect(g.submit('READ-WRITE LOCK  ', now).kind).toBe('accepted');
      expect(r.locked!.entry.name).toBe('read-write lock');
    });

    it('the name spelled another way ("Read Write Lock") is corrected to it and asks, even on auto', () => {
      const { g, now, r } = atLockRound('auto');
      const res = g.submit('Read Write Lock', now);
      expect(res.kind === 'suggestion' && res.entry.name).toBe('read-write lock');
      expect(r.locked).toBeFalsy();
    });

    it('a pending alias at timeout still scores', () => {
      const { g, now, r } = atLockRound('confirm');
      g.draft = () => 'rwlock';
      g.tick(now + ANSWER_MS);
      expect(r.miss).toBeUndefined();
      expect(r.locked!.entry.name).toBe('read-write lock');
    });
  });

  describe('autocorrect', () => {
    // "Fissile lock" is the lock Bit Flip; a one-letter typo is within the typo budget.
    const lockRound = (g: Game) => g.rounds.findIndex((r) => r.question.id === 'lock');

    function atLockRound(mode: 'confirm' | 'auto') {
      const g = new Game(set, 1, { timer: false, unlimited: false, autocorrect: mode });
      const target = lockRound(g);
      expect(target).toBeGreaterThanOrEqual(0);
      let now = 0;
      g.start(now);
      for (let i = 0; i < target; i++) {
        now += READ_MS;
        g.tick(now);
        g.advance(now); // skip the round
        g.advance(now); // past its reveal
      }
      now += READ_MS;
      g.tick(now);
      expect(g.current()!.question.id).toBe('lock');
      return { g, now };
    }

    it('confirm mode suggests a two-typo correction without locking or logging a rejection', () => {
      const { g, now } = atLockRound('confirm');
      // Two typos from "fissile lock" (and far from the real bank's "file lock", one typo from "fisle lock").
      const res = g.submit('fisile lok', now);
      expect(res).toMatchObject({ kind: 'suggestion', guess: 'fisile lok' });
      expect(res.kind === 'suggestion' && res.entry.name).toBe('fissile lock');
      expect(g.phase.kind).toBe('answering');
      expect(g.current()!.locked).toBeUndefined();
      expect(g.current()!.rejected).toEqual([]);
      // Submitting the suggested name is an exact match.
      expect(g.submit('fissile lock', now)).toMatchObject({ kind: 'accepted', corrected: false });
    });

    // Owner, 2026-11-28: anything but the canonical name asks, a one-typo fix on a long name included, in either mode.
    for (const mode of ['confirm', 'auto'] as const) {
      it(`${mode}: even one typo on a long name is shown corrected and waits for Enter`, () => {
        const { g, now } = atLockRound(mode);
        const res = g.submit('fisile lock', now);
        expect(res.kind === 'suggestion' && res.entry.name).toBe('fissile lock');
        expect(g.phase.kind).toBe('answering');
        expect(g.submit('fissile lock', now)).toMatchObject({ kind: 'accepted' });
        expect(g.phase.kind).toBe('between');
      });
    }
  });

  describe('endless mode (hearts)', () => {
    it('continues past 7 rounds with anti-repeat prompts and ends when the hearts run out', () => {
      const g = new Game(set, 42, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless' });
      expect(g.mode).toBe('endless');
      expect(g.hearts).toBe(ENDLESS_HEARTS);
      let now = 0;
      g.start(now);

      // Play 10 successful rounds (more than a daily's 7!) without repeating back-to-back
      let prevId = '';
      for (let i = 0; i < 10; i++) {
        now += READ_MS;
        g.tick(now);
        const qid = g.current()!.question.id;
        expect(qid).not.toBe(prevId);
        prevId = qid;
        expect(g.submit(bitflipFor(g, i), now).kind).toBe('accepted');
        g.advance(now);
        expect(g.phase).toMatchObject({ kind: 'reading', round: i + 1 });
      }
      // Each Bit Flip pushed the Endless curve's frames at the depth it landed.
      let d = 0;
      for (let i = 0; i < 10; i++) d += rulesFor('endless').framesFor('bitflip', d);
      expect(g.depth).toBe(d);
      expect(g.hearts).toBe(ENDLESS_HEARTS);

      // Now let the watchdog take every heart
      for (let s = 1; s <= ENDLESS_HEARTS; s++) {
        now += READ_MS;
        g.tick(now);
        now += g.answerMs;
        g.tick(now);
        expect(g.hearts).toBe(ENDLESS_HEARTS - s);
        g.advance(now);
      }
      expect(g.phase.kind).toBe('done');
    });

    /** An Endless run parked at reading round 0, plus helpers to time out or answer a round at a given tier. */
    function run(seed = 7) {
      const g = new Game(set, 42, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed });
      let now = 0;
      g.start(now);
      const timeout = () => {
        now += READ_MS;
        g.tick(now);
        now += g.answerMs;
        g.tick(now);
        g.advance(now);
      };
      const answer = (tier: 'bitflip' | 'off-by-one') => {
        now += READ_MS;
        g.tick(now);
        const name = set.entries(g.current()!.question.id).find((e) => e.tier === tier)!.name;
        expect(g.submit(name, now).kind).toBe('accepted');
        g.advance(now);
      };
      return { g, timeout, answer };
    }

    it('the game ends after a round only when the hearts are gone (a run adds rounds one at a time)', () => {
      const g = new Game(set, 42, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 3 });
      let now = 0;
      g.start(now);
      const toReveal = (answer: boolean) => {
        now += READ_MS;
        g.tick(now);
        if (answer) g.submit(set.entries(g.current()!.question.id)[0]!.name, now);
        else {
          now += g.answerMs;
          g.tick(now);
        }
        expect(g.phase.kind).toBe('between');
      };
      toReveal(true);
      // On the reveal of the only round so far: the last in the list, but the run goes on.
      expect(g.rounds.length).toBe(1);
      expect(g.endsAfterThisRound).toBe(false);
      g.advance(now);
      toReveal(false);
      g.advance(now);
      toReveal(false);
      expect(g.endsAfterThisRound).toBe(false);
      g.advance(now);
      toReveal(false);
      expect(g.hearts).toBe(0);
      expect(g.endsAfterThisRound).toBe(true);
      // Daily: the seventh round's reveal ends the day.
      const d = new Game(set, 1, { timer: true, unlimited: false, autocorrect: 'confirm' });
      d.start(0);
      for (let i = 0; i < 7; i++) {
        const t = (i + 1) * 100000;
        d.tick(t); // reading, answering and the timeout replay: on this round's reveal
        expect(d.phase).toMatchObject({ kind: 'between', round: i });
        expect(d.endsAfterThisRound).toBe(i === 6);
        d.advance(t);
      }
    });

    it('a Bit Flip gives a heart back, never above the maximum', () => {
      const { g, timeout, answer } = run();
      timeout();
      timeout();
      expect(g.hearts).toBe(1);
      // A Bit Flip at the top also crosses a refill line (13 x 38 frames > ENDLESS_HEART_REFILL_FRAMES): count both.
      const refills = Math.floor(rulesFor('endless').framesFor('bitflip', g.depth) / ENDLESS_HEART_REFILL_FRAMES);
      answer('bitflip');
      expect(g.hearts).toBe(Math.min(ENDLESS_HEARTS, 1 + 1 + refills));
      expect(refills).toBe(1);
      answer('bitflip');
      answer('bitflip');
      expect(g.hearts).toBe(ENDLESS_HEARTS);
    });

    it('every ENDLESS_HEART_REFILL_FRAMES (300) frames earned gives a heart back', () => {
      const { g, timeout, answer } = run();
      timeout();
      expect(g.hearts).toBe(2);
      // Off-by-one answers until the next one would cross the refill line: still 2; that one gives the heart back.
      const f = (d: number) => rulesFor('endless').framesFor('off-by-one', d);
      while (g.depth + f(g.depth) < ENDLESS_HEART_REFILL_FRAMES) answer('off-by-one');
      expect(g.hearts).toBe(2);
      answer('off-by-one');
      expect(g.depth).toBeGreaterThanOrEqual(ENDLESS_HEART_REFILL_FRAMES);
      expect(g.hearts).toBe(3);
    });

    it('a run saves and restores: same prompts, depth, hearts and phase; the next prompt follows on', () => {
      const { g, timeout, answer } = run(99);
      answer('bitflip');
      timeout();
      answer('off-by-one');
      const snap = JSON.parse(JSON.stringify(g.snapshot()));
      expect(snap).toMatchObject({ mode: 'endless', seed: 99 });
      const back = new Game(set, 42, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 99 });
      back.restore(snap);
      expect(back.rounds.map((r) => r.question.id)).toEqual(g.rounds.map((r) => r.question.id));
      expect([back.depth, back.hearts, back.phase]).toEqual([g.depth, g.hearts, g.phase]);
      g.advance(0);
      back.advance(0);
      expect(back.current()!.question.id).toBe(g.current()!.question.id);
    });

    it('a run save with another seed, or prompts that are not its draw, is refused', () => {
      const { g, answer } = run(5);
      answer('off-by-one');
      const snap = JSON.parse(JSON.stringify(g.snapshot()));
      const other = new Game(set, 42, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 6 });
      expect(() => other.restore(snap)).toThrow(InvalidSaveError);
      snap.rounds[1].q = 'not-a-prompt';
      const same = new Game(set, 42, { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless', seed: 5 });
      expect(() => same.restore(snap)).toThrow(/round 1 asks/);
    });

    it('gives every mode the same watchdog at every depth', () => {
      for (const mode of ['daily', 'endless'] as const)
        for (const depth of [0, 700, 1500, 2200, 9999]) expect(rulesFor(mode).answerMs(depth)).toBe(ANSWER_MS);
    });
  });
});


/** The save functions take a Store; tests keep a plain MemStorage to look inside (debug keys: vitest is a debug build). */
const S = (m: SaveStorage | null) => openStore(m, true);
const dailyKey = (puzzle: number) => `nullion.debug.daily.${puzzle}`;

const OPTS = { timer: true, unlimited: false, autocorrect: 'confirm' } as const;
const fresh = (puzzle = 1) => new Game(set, puzzle, { ...OPTS });

/** Simulate closing the page: only what is in storage survives into a brand new Game. */
function reload(store: SaveStorage, puzzle = 1) {
  const g = fresh(puzzle);
  const res = loadDaily(S(store), g);
  return { g, res };
}

describe('daily save and resume', () => {
  it('save then reload gives identical state', () => {
    const store = new MemStorage();
    const g = fresh();
    g.start(1000);
    g.tick(1000 + READ_MS);
    g.submit('definitely not an answer', 1000 + READ_MS + 50);
    g.submit(bitflipFor(g, 0), 1000 + READ_MS + 100);
    g.advance(1000 + READ_MS + 200);
    g.tick(1000 + 2 * READ_MS + 200);
    g.advance(1000 + 2 * READ_MS + 300); // round 1 skipped
    saveDaily(S(store), g);
    const { g: g2, res } = reload(store);
    expect(res.kind).toBe('resumed');
    expect(g2.snapshot()).toEqual(g.snapshot());
    expect(g2.depth).toBe(g.depth);
    expect(g2.phase).toEqual(g.phase);
    expect(g2.rounds.map((r) => [r.locked?.entry.name, r.rejected, r.miss])).toEqual(
      g.rounds.map((r) => [r.locked?.entry.name, r.rejected, r.miss]),
    );
  });

  it('a deadline that passed while away becomes a timeout, even across the reading phase', () => {
    const store = new MemStorage();
    const g = fresh();
    g.start(0);
    g.tick(READ_MS);
    saveDaily(S(store), g);
    const { g: g2 } = reload(store);
    expect(g2.phase).toMatchObject({ kind: 'answering', until: READ_MS + ANSWER_MS });
    expect(g2.tick(READ_MS + ANSWER_MS + 60_000)).toBe(true);
    expect(g2.rounds[0]!.miss).toBe('timeout');
    expect(g2.phase).toEqual({ kind: 'between', round: 0 });
    // Closed during reading and reopened long after both the reading and the answer window.
    const store2 = new MemStorage();
    const h = fresh();
    h.start(0);
    saveDaily(S(store2), h);
    const { g: h2 } = reload(store2);
    h2.tick(READ_MS + ANSWER_MS + 1);
    expect(h2.rounds[0]!.miss).toBe('timeout');
    expect(h2.depth).toBe(0);
  });

  it('reload during reading keeps the original deadline and the countdown does not reset', () => {
    const store = new MemStorage();
    const g = fresh();
    g.start(5000);
    saveDaily(S(store), g);
    const { g: g2 } = reload(store);
    expect(g2.phase).toEqual({ kind: 'reading', round: 0, until: 5000 + READ_MS });
    g2.tick(5000 + 2000); // reopened 2s later: still reading, same deadline
    expect(g2.phase).toEqual({ kind: 'reading', round: 0, until: 5000 + READ_MS });
    g2.tick(5000 + READ_MS + 1);
    // The answer window runs from the end of reading, not from whenever the page woke up.
    expect(g2.phase).toMatchObject({ kind: 'answering', until: 5000 + READ_MS + ANSWER_MS });
  });

  it('a hidden tab gets no extra time: a late tick lands where an on-time one would', () => {
    const a = fresh();
    const b = fresh();
    a.start(0);
    b.start(0);
    a.tick(READ_MS);
    a.tick(READ_MS + ANSWER_MS);
    b.tick(READ_MS + ANSWER_MS + 30_000);
    expect(b.snapshot()).toEqual(a.snapshot());
  });

  it('a finished day restores to the done phase', () => {
    const store = new MemStorage();
    const g = fresh();
    let now = 0;
    g.start(now);
    for (let i = 0; i < 7; i++) {
      now += READ_MS;
      g.tick(now);
      g.submit(bitflipFor(g, i), now);
      g.advance(now);
    }
    saveDaily(S(store), g);
    const { g: g2, res } = reload(store);
    expect(res.kind).toBe('resumed');
    expect(g2.phase.kind).toBe('done');
    expect(g2.depth).toBe(91);
  });

  it('day rollover starts fresh and drops the old save', () => {
    const store = new MemStorage();
    const g = fresh(1);
    g.start(0);
    saveDaily(S(store), g);
    const { g: next, res } = reload(store, 2);
    expect(res.kind).toBe('none');
    expect(next.phase.kind).toBe('ready');
    saveDaily(S(store), (() => { const n = fresh(2); n.start(0); return n; })());
    expect(store.getItem(dailyKey(1))).toBeNull();
    expect(store.getItem(dailyKey(2))).not.toBeNull();
  });

  it("a tab still on yesterday's day keeps today's save (only earlier days are dropped)", () => {
    const store = new MemStorage();
    const today = fresh(2);
    today.start(0);
    saveDaily(S(store), today); // another tab, after midnight
    const yesterday = fresh(1);
    yesterday.start(0);
    saveDaily(S(store), yesterday); // the old tab answers
    expect(store.getItem(dailyKey(2))).not.toBeNull();
  });

  it('nothing is saved before Start', () => {
    const store = new MemStorage();
    saveDaily(S(store), fresh());
    expect(store.length).toBe(0);
  });

  describe('invalid saves are reported, never silently reset', () => {
    const good = () => {
      const g = fresh();
      g.start(0);
      g.tick(READ_MS);
      return JSON.parse(JSON.stringify(g.snapshot())) as Record<string, any>;
    };
    const cases: [string, RecordFault, (s: Record<string, any>) => unknown][] = [
      ['wrong version', 'version', (s) => ({ ...s, v: 3 })],
      ['other puzzle', 'other-game', (s) => ({ ...s, puzzle: 99 })],
      ['missing rounds', 'contradiction', (s) => ({ ...s, rounds: s.rounds.slice(1) })],
      ['swapped question', 'contradiction', (s) => ({ ...s, rounds: [{ ...s.rounds[1], q: 'nope' }, ...s.rounds.slice(1)] })],
      ['unknown answer (version 1 kept names only)', 'gone', (s) => { s.v = 1; s.rounds[0].locked = { name: 'zzz', corrected: false, guess: 'zzz' }; return s; }],
      ['answer without a tier', 'shape', (s) => { s.rounds[0].locked = { name: 'zzz', corrected: false, guess: 'zzz' }; return s; }],
      ['bad deadline', 'shape', (s) => ({ ...s, phase: { kind: 'answering', round: 0, until: 'soon' } })],
      ['round out of range', 'contradiction', (s) => ({ ...s, phase: { kind: 'between', round: 40 } })],
      ['unknown phase', 'value', (s) => ({ ...s, phase: { kind: 'ready' } })],
      ['earlier round has no outcome', 'contradiction', (s) => ({ ...s, phase: { kind: 'reading', round: 3, until: 1 } })],
      ['answered and timed out at once', 'contradiction', (s) => {
        const e = set.entries(s.rounds[0].q)[0]!;
        s.rounds[0].locked = { name: e.name, tier: e.tier, corrected: false, guess: e.name };
        s.rounds[0].timedOut = true;
        s.rounds[0].missed = true;
        return { ...s, phase: { kind: 'between', round: 0 } };
      }],
      ['array', 'shape', () => []],
      ['null', 'shape', () => null],
    ];
    for (const [name, code, mut] of cases) {
      it(name, () => {
        const store = new MemStorage();
        store.setItem(dailyKey(1), JSON.stringify(mut(good())));
        const g = fresh();
        const res = loadDaily(S(store), g);
        expect(res).toMatchObject({ kind: 'invalid', code });
        expect(g.phase.kind).toBe('ready'); // untouched, fresh
        expect(store.getItem(dailyKey(1))).toBeNull(); // the bad save is quarantined so it reports once
        expect(store.getItem('nullion.debug.quarantine.daily.1')).not.toBeNull();
      });
    }
    it('unparseable JSON', () => {
      const store = new MemStorage();
      store.setItem(dailyKey(1), '{not json');
      const res = loadDaily(S(store), fresh());
      expect(res).toMatchObject({ kind: 'invalid', code: 'not-json' });
    });
    it('restore throws InvalidSaveError directly', () => {
      expect(() => fresh().restore({ v: 1 })).toThrow(InvalidSaveError);
    });
  });

  it('unavailable storage means no persistence, not a crash', () => {
    const g = fresh();
    g.start(0);
    expect(loadDaily(S(null), fresh())).toEqual({ kind: 'none' });
    expect(() => saveDaily(S(null), g)).not.toThrow();
    const throwing: SaveStorage = {
      length: 0,
      key: () => null,
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('quota'); },
      removeItem: () => { throw new Error('blocked'); },
    };
    expect(loadDaily(S(throwing), fresh())).toEqual({ kind: 'none' });
    expect(() => saveDaily(S(throwing), g)).not.toThrow();
    expect(browserBackend() === null || typeof browserBackend() === 'object').toBe(true);
  });

  it('Endless and debug modes do not touch the save', () => {
    const base = { mode: 'daily', unlimited: false, timer: true, date: '', scroll: false, outside: false } as const;
    expect(canPersistDaily(base)).toBe(true);
    expect(canPersistDaily({ ...base, mode: 'endless' })).toBe(false);
    expect(canPersistDaily({ ...base, unlimited: true })).toBe(false);
    expect(canPersistDaily({ ...base, timer: false })).toBe(false);
    expect(canPersistDaily({ ...base, outside: true })).toBe(false);
    expect(canPersistDaily({ ...base, date: '2026-12-01' })).toBe(false);
    expect(canPersistDaily({ ...base, scroll: true })).toBe(false);
    // And the daily save refuses an Endless game (a run has its own save, src/game/endless-save.ts).
    const e = new Game(set, 1, { ...OPTS, mode: 'endless' });
    e.start(0);
    const store = new MemStorage();
    expect(() => saveDaily(S(store), e)).toThrow();
    expect(store.length).toBe(0);
  });

  it('rev changes on every state change, including rejected guesses', () => {
    const g = fresh();
    const r0 = g.rev;
    g.start(0);
    expect(g.rev).toBeGreaterThan(r0);
    g.tick(READ_MS);
    const r1 = g.rev;
    g.submit('definitely not an answer', READ_MS);
    expect(g.rev).toBeGreaterThan(r1);
    const r2 = g.rev;
    g.tick(READ_MS + 1);
    expect(g.rev).toBe(r2);
  });
});

describe('saves survive bank edits (B4)', () => {
  type Entries = ReturnType<typeof set.entries>;
  /** The bank with question `qid`'s entries edited (and, with `rejectAll`, nothing accepted for it any more). */
  const edited = (qid: string, fn: (es: Entries) => Entries, rejectAll = false): AnswerSet => ({
    ...set,
    entries: (q) => (q === qid ? fn(set.entries(q)) : set.entries(q)),
    check: (q, guess) => (q === qid && rejectAll ? { kind: 'rejected', normalized: guess } : set.check(q, guess)),
  });
  /** Today's game with round 0 locked on its Bit Flip and round 1 answered with an extra-free accept. */
  function played() {
    const g = fresh();
    g.start(0);
    g.tick(READ_MS);
    g.submit(bitflipFor(g, 0), READ_MS + 10);
    g.advance(READ_MS + 20);
    const mem = new MemStorage();
    saveDaily(S(mem), g);
    return { g, mem, qid: g.rounds[0]!.question.id, name: g.rounds[0]!.locked!.entry.name };
  }
  const reopen = (mem: MemStorage, bank: AnswerSet) => {
    const g = new Game(bank, 1, { ...OPTS });
    return { g, res: loadDaily(S(mem), g) };
  };

  it('a renamed answer (old name kept as an alias or differing only in case) resumes onto the new entry', () => {
    const { g, mem, qid, name } = played();
    const renamed = edited(qid, (es) => es.map((e) => (e.name === name ? { ...e, name: `${name} (renamed)` } : e)));
    const { g: back, res } = reopen(mem, renamed);
    expect(res.kind).toBe('resumed');
    expect(back.rounds[0]!.locked!.entry.name).toBe(`${name} (renamed)`);
    expect(back.depth).toBe(g.depth);
  });

  it('an answer the bank no longer has keeps its name and the frames it scored', () => {
    const { g, mem, qid, name } = played();
    const { g: back, res } = reopen(mem, edited(qid, (es) => es.filter((e) => e.name !== name), true));
    expect(res.kind).toBe('resumed');
    expect(back.rounds[0]!.locked!.entry).toMatchObject({ name, tier: 'bitflip' });
    expect(back.depth).toBe(g.depth);
  });

  it('a re-tiered answer keeps the tier it scored, and still counts as a duplicate', () => {
    const { g, mem, qid, name } = played();
    const { g: back } = reopen(mem, edited(qid, (es) => es.map((e) => (e.name === name ? { ...e, tier: 'off-by-one' } : e))));
    expect(back.rounds[0]!.locked!.entry.tier).toBe('bitflip');
    expect(back.depth).toBe(g.depth);
    expect(hasAnswer(back.rounds[0]!, set.entries(qid).find((e) => e.name === name)!)).toBe(true);
  });

  it('a version 1 save (names only) still loads', () => {
    const { g, mem } = played();
    const snap = JSON.parse(mem.getItem(dailyKey(1))!) as Record<string, any>;
    const v1 = {
      ...snap,
      v: 1,
      rounds: snap.rounds.map((r: any) => ({ ...r, extra: r.extra.map((e: any) => e.name), ...(r.locked ? { locked: { name: r.locked.name, corrected: r.locked.corrected, guess: r.locked.guess } } : {}) })),
    };
    mem.setItem(dailyKey(1), JSON.stringify(v1));
    const { g: back, res } = reopen(mem, set);
    expect(res.kind).toBe('resumed');
    expect(back.depth).toBe(g.depth);
  });

  describe('Endless', () => {
    const E = { ...OPTS, mode: 'endless' } as const;
    function run() {
      const g = new Game(set, 3, { ...E, seed: 99 });
      let now = 0;
      g.start(now);
      for (let i = 0; i < 3; i++) {
        now += READ_MS;
        g.tick(now);
        g.submit(bitflipFor(g, i), now + 10);
        g.advance(now + 20);
        now += 20;
      }
      return g;
    }
    it('an unchanged pool resumes into the same bag: the next prompts are the ones the run would have drawn', () => {
      const g = run();
      const back = new Game(set, 3, { ...E, seed: 99 });
      back.restore(JSON.parse(JSON.stringify(g.snapshot())));
      const next = (x: Game) => {
        for (let i = 0; i < 4; i++) {
          const r = x.rounds.length - 1;
          x.tick(1e9 + i * 1e6);
          x.submit(bitflipFor(x, r), 1e9 + i * 1e6 + 1);
          x.advance(1e9 + i * 1e6 + 2);
        }
        return x.rounds.map((r) => r.question.id);
      };
      expect(next(back)).toEqual(next(g));
    });
    it('a run survives the pool changing (a category approved or retired) as long as its own prompts remain', () => {
      const g = run();
      const asked = new Set(g.rounds.map((r) => r.question.id));
      const smaller: AnswerSet = { ...set, questions: set.questions.filter((q) => asked.has(q.id) || q !== set.questions.find((x) => !asked.has(x.id))) };
      expect(smaller.questions.length).toBe(set.questions.length - 1);
      const back = new Game(smaller, 3, { ...E, seed: 99 });
      back.restore(JSON.parse(JSON.stringify(g.snapshot())));
      expect(back.rounds.map((r) => r.question.id)).toEqual(g.rounds.map((r) => r.question.id));
      expect(back.depth).toBe(g.depth);
      // A prompt it asked being retired is the one change it can't survive: reported, not guessed.
      const gone = g.rounds[1]!.question.id;
      const without = new Game({ ...set, questions: set.questions.filter((q) => q.id !== gone) }, 3, { ...E, seed: 99 });
      expect(() => without.restore(JSON.parse(JSON.stringify(g.snapshot())))).toThrow(InvalidSaveError);
    });
  });
});
