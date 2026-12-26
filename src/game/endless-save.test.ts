import { describe, expect, it } from 'vitest';
import { bankTestSet } from '../test-support/bank-set';
import { Game, READ_MS } from './game';
import { openStore } from '../storage';
import { MemStorage } from '../test-support/mem-storage';
import { growingAnswerSet, type AnswerSet } from '../core/answers';
import { layerAt } from '../core/modes';
import { fetchQuestion } from '../data/bank';
import { TEST_QUESTIONS } from '../test-support/bank-set';
import { canPersistRun, hasRun, loadBest, loadRun, loadRuns, saveRun, savedRunPlan, savedRunSeed } from './endless-save';

const set = await bankTestSet();
const OPTS = { timer: true, unlimited: false, autocorrect: 'confirm', mode: 'endless' } as const;

function play(seed: number) {
  const g = new Game(set, 3, { ...OPTS, seed });
  let now = 0;
  g.start(now);
  return {
    g,
    answer() {
      now += READ_MS;
      g.tick(now);
      expect(g.submit(set.entries(g.current()!.question.id)[0]!.name, now).kind).toBe('accepted');
      g.advance(now);
    },
    timeout() {
      now += READ_MS;
      g.tick(now);
      now += g.answerMs;
      g.tick(now);
      g.advance(now);
    },
  };
}

describe('endless run save', () => {
  it('only a real Endless run persists', () => {
    const base = { mode: 'endless', unlimited: false, timer: true, scroll: false, outside: false } as const;
    expect(canPersistRun(base)).toBe(true);
    expect(canPersistRun({ ...base, mode: 'daily' })).toBe(false);
    expect(canPersistRun({ ...base, mode: 'true-endless' })).toBe(false);
    expect(canPersistRun({ ...base, unlimited: true })).toBe(false);
    expect(canPersistRun({ ...base, outside: true })).toBe(false);
  });

  it('a run in progress resumes with its seed; a finished run is dropped and its depth becomes the best', () => {
    const mem = new MemStorage();
    const store = openStore(mem, true);
    const p = play(1234);
    p.answer();
    p.answer();
    expect(saveRun(store, p.g, 1)).toBeNull();
    expect(hasRun(store)).toBe(true);
    expect(savedRunSeed(store)).toBe(1234);
    const back = new Game(set, 3, { ...OPTS, seed: savedRunSeed(store)! });
    expect(loadRun(store, back)).toEqual({ kind: 'resumed' });
    expect(back.depth).toBe(p.g.depth);

    p.timeout();
    p.timeout();
    p.timeout();
    expect(p.g.phase.kind).toBe('done');
    const best = saveRun(store, p.g, 99);
    expect(best).toMatchObject({ depth: p.g.depth, rounds: 2, at: 99 });
    expect(hasRun(store)).toBe(false);
    expect(loadBest(store)).toEqual({ kind: 'best', best });

    // A shallower run doesn't replace it.
    const q = play(5);
    q.timeout();
    q.timeout();
    q.timeout();
    expect(saveRun(store, q.g, 100)).toBeNull();
    expect(loadBest(store)).toEqual({ kind: 'best', best });
  });

  it('an unusable run or best is quarantined and reported, never silently reset', () => {
    const mem = new MemStorage();
    const store = openStore(mem, true);
    mem.setItem('nullion.debug.endless.run', '{"v":1,"puzzle":3,"mode":"endless","seed":7,"rounds":"x","phase":{"kind":"done"}}');
    mem.setItem('nullion.endless.run', '{"v":1,"puzzle":3,"mode":"endless","seed":7,"rounds":"x","phase":{"kind":"done"}}');
    const g = new Game(set, 3, { ...OPTS, seed: 7 });
    expect(loadRun(store, g).kind).toBe('invalid');
    expect(hasRun(store)).toBe(false);
    mem.setItem('nullion.debug.endless.best', 'nope');
    mem.setItem('nullion.endless.best', 'nope');
    expect(loadBest(store).kind).toBe('invalid');
    expect(loadBest(store).kind).toBe('none');
  });

  it('every finished run is logged once, as played, whether or not it is the best', () => {
    const mem = new MemStorage();
    const store = openStore(mem, true);
    expect(loadRuns(store)).toEqual({ kind: 'none' });
    const p = play(1234);
    p.answer();
    p.answer();
    saveRun(store, p.g, 1);
    expect(loadRuns(store)).toEqual({ kind: 'none' }); // a run in progress is not history
    p.timeout();
    p.timeout();
    p.timeout();
    saveRun(store, p.g, 99);
    saveRun(store, p.g, 120); // a second flush of the same finished run
    const first = loadRuns(store);
    if (first.kind !== 'runs') throw new Error(`expected a run log, got ${first.kind}`);
    expect(first.runs).toHaveLength(1);
    const r = first.runs[0]!;
    expect(r).toMatchObject({ at: 99, s: 1234, d: p.g.depth, m: 3, h: 0 });
    expect(Object.values(r.t).reduce((a, b) => a + b, 0)).toBe(2);
    for (const round of p.g.rounds) if (round.locked) expect(r.t[round.locked.entry.tier]).toBeGreaterThan(0);

    // A shallower run is no best, and is still logged, after the first.
    const q = play(5);
    q.timeout();
    q.timeout();
    q.timeout();
    expect(saveRun(store, q.g, 200)).toBeNull();
    const both = loadRuns(store);
    if (both.kind !== 'runs') throw new Error(`expected a run log, got ${both.kind}`);
    expect(both.runs.map((x) => [x.s, x.d, x.m])).toEqual([
      [1234, p.g.depth, 3],
      [5, 0, 3],
    ]);
  });

  it('an unreadable run log is quarantined by a finishing run, which starts a fresh one; the app reports it', () => {
    for (const bad of ['nope', '{"v":2,"runs":[]}', '{"v":1,"runs":[{"at":1,"s":1,"d":-4,"t":{},"m":0,"h":0}]}', '{"v":1,"runs":[{"at":1,"s":1,"d":4,"t":{"nonsense":1},"m":0,"h":0}]}']) {
      const mem = new MemStorage();
      const store = openStore(mem, true);
      mem.setItem('nullion.debug.endless.runs', bad);
      const q = play(5);
      q.timeout();
      q.timeout();
      q.timeout();
      saveRun(store, q.g, 200);
      expect(mem.getItem('nullion.debug.quarantine.endless.runs')).toBe(bad);
      expect(store.problems().map((x) => x.callerReports)).toEqual([false]); // main.ts's notice tells the player
      const runs = loadRuns(store);
      expect(runs.kind === 'runs' && runs.runs.map((r) => r.s)).toEqual([5]);
    }
  });

  it('an aborted run is recorded, marked aborted, and the unanswered round on screen is dropped, not missed', () => {
    const store = openStore(new MemStorage(), true);
    const p = play(77);
    p.answer();
    p.timeout();
    p.g.tick(p.g.phase.kind === 'reading' ? p.g.phase.until : 0); // into the third round's answering phase
    expect(p.g.rounds).toHaveLength(3);
    p.g.abort();
    expect(p.g.phase.kind).toBe('done');
    expect(p.g.rounds).toHaveLength(2);
    expect(saveRun(store, p.g, 5)).not.toBeNull();
    expect(hasRun(store)).toBe(false);
    const runs = loadRuns(store);
    expect(runs.kind).toBe('runs');
    const last = runs.kind === 'runs' ? runs.runs.at(-1)! : null;
    expect(last).toMatchObject({ a: true, m: 1, d: p.g.depth });
    expect(loadBest(store)).toMatchObject({ kind: 'best', best: { depth: p.g.depth } });
  });

  it('an aborted run with nothing answered leaves no record and no best', () => {
    const store = openStore(new MemStorage(), true);
    const p = play(78);
    p.timeout();
    expect(saveRun(store, p.g, 1)).toBeNull();
    expect(hasRun(store)).toBe(true);
    p.g.abort();
    expect(saveRun(store, p.g, 2)).toBeNull();
    expect(hasRun(store)).toBe(false);
    expect(loadRuns(store)).toEqual({ kind: 'none' });
    expect(loadBest(store)).toEqual({ kind: 'none' });
  });

  it('a run that ran out of hearts is not marked aborted', () => {
    const store = openStore(new MemStorage(), true);
    const p = play(79);
    p.answer();
    p.timeout();
    p.timeout();
    p.timeout();
    saveRun(store, p.g, 3);
    const runs = loadRuns(store);
    expect(runs.kind === 'runs' && 'a' in runs.runs.at(-1)!).toBe(false);
  });

  it('a log record with a malformed aborted mark is unreadable', () => {
    const mem = new MemStorage();
    mem.setItem('nullion.debug.endless.runs', JSON.stringify({ v: 1, runs: [{ at: 1, s: 1, d: 0, t: {}, m: 0, h: 3, a: 1 }] }));
    expect(loadRuns(openStore(mem, true)).kind).toBe('invalid');
  });

  it('a jumped run keeps its mark through a save and a resume, and is logged jumped when it ends', () => {
    const mem = new MemStorage();
    const store = openStore(mem, true);
    const p = play(77);
    p.answer();
    p.g.jump();
    const rev = p.g.rev;
    p.g.jump(); // a second jump changes nothing
    expect(p.g.rev).toBe(rev);
    saveRun(store, p.g, 1);
    const back = new Game(set, 3, { ...OPTS, seed: 77 });
    expect(loadRun(store, back)).toEqual({ kind: 'resumed' });
    expect(back.jumped).toBe(true);
    p.timeout();
    p.timeout();
    p.timeout();
    saveRun(store, p.g, 9);
    const runs = loadRuns(store);
    if (runs.kind !== 'runs') throw new Error(`expected a run log, got ${runs.kind}`);
    expect(runs.runs[0]).toMatchObject({ s: 77, j: true });
  });

  it('a save from before the jumped mark resumes unjumped; a malformed mark is unreadable', () => {
    const mem = new MemStorage();
    const store = openStore(mem, true);
    const p = play(78);
    p.answer();
    saveRun(store, p.g, 1);
    const raw = mem.getItem('nullion.debug.endless.run');
    if (raw === null) throw new Error('no saved run');
    expect(JSON.parse(raw)).not.toHaveProperty('jumped');
    const back = new Game(set, 3, { ...OPTS, seed: 78 });
    expect(loadRun(store, back)).toEqual({ kind: 'resumed' });
    expect(back.jumped).toBe(false);

    mem.setItem('nullion.debug.endless.run', JSON.stringify({ ...JSON.parse(raw), jumped: false }));
    expect(loadRun(store, new Game(set, 3, { ...OPTS, seed: 78 })).kind).toBe('invalid');
    mem.setItem('nullion.debug.endless.runs', JSON.stringify({ v: 1, runs: [{ at: 1, s: 1, d: 0, t: {}, m: 0, h: 3, j: 1 }] }));
    expect(loadRuns(openStore(mem, true)).kind).toBe('invalid');
  });

  it('a saved run says what it needs before it is loaded: what it asked, and the room it stands in', () => {
    const store = openStore(new MemStorage(), true);
    expect(savedRunPlan(store)).toBeNull();
    const p = play(1234);
    for (let i = 0; i < 5; i++) (i === 2 ? p.timeout : p.answer)();
    saveRun(store, p.g, 1);
    const plan = savedRunPlan(store)!;
    expect(plan.asked).toEqual(p.g.rounds.map((r) => r.question.id));
    expect(plan.depth).toBe(p.g.depth);
    expect(layerAt(plan.depth, 'endless').id).not.toBe('internet');
  });

  it('a save that is not a run has no plan, and is left for loadRun to report', () => {
    for (const bad of ['{"rounds":"x"}', '{"rounds":[null]}', '[]', '{"rounds":[{"q":4}]}']) {
      const mem = new MemStorage();
      const store = openStore(mem, true);
      mem.setItem('nullion.debug.endless.run', bad);
      expect(savedRunPlan(store), bad).toBeNull();
      expect(hasRun(store), bad).toBe(true);
    }
  });
});

describe('a run whose answers come as it goes', () => {
  const growing = (): AnswerSet => growingAnswerSet('bank', 'Answer bank', TEST_QUESTIONS, fetchQuestion);
  const TIERS_PLAYED = ['off-by-one', 'bitflip', 'npe', undefined, 'race', 'leak', 'bitflip', undefined, 'heisenbug'] as const;

  it('asks the same questions as one with every answer there, and has named each beforehand', async () => {
    for (const seed of [1, 22, 333]) {
      const some = growing();
      const [all, few] = [set, some].map((s) => new Game(s, 3, { ...OPTS, seed })) as [Game, Game];
      await some.prepare([few.rounds[0]!.question.id]);
      all.start(0);
      few.start(0);
      let now = 0;
      for (const tier of TIERS_PLAYED) {
        const named = few.upNext().map((q) => q.id);
        await some.prepare(named);
        const q = few.current()!.question.id;
        expect(q).toBe(all.current()!.question.id);
        const pick = tier && set.entries(q).find((e) => e.tier === tier)?.name;
        now += READ_MS;
        for (const g of [all, few]) {
          g.tick(now);
          if (pick) g.submit(pick, now);
          else g.advance(now);
          g.advance(now);
          expect(g.awaiting).toBe(false);
        }
        expect(named).toContain(few.current()!.question.id);
      }
      expect(few.depth).toBe(all.depth);
    }
  });

  it('waits on the reveal when the next answers are late, with no time running, and goes on when they are there', async () => {
    const some = growing();
    const g = new Game(some, 3, { ...OPTS, seed: 5 });
    await some.prepare([g.rounds[0]!.question.id]);
    g.start(0);
    g.tick(READ_MS);
    g.advance(READ_MS); // skipped: a miss
    const next = g.upNext()[0]!.id;
    expect(some.has(next)).toBe(false);
    g.advance(READ_MS);
    const late = READ_MS + 90_000;
    g.tick(late);
    expect([g.awaiting, g.phase, g.hearts]).toEqual([true, { kind: 'between', round: 0 }, 2]);
    // saved and loaded while it waits: still on that reveal
    const store = openStore(new MemStorage(), true);
    saveRun(store, g, 1);
    const back = new Game(some, 3, { ...OPTS, seed: 5 });
    expect(loadRun(store, back)).toEqual({ kind: 'resumed' });
    expect(back.phase).toEqual({ kind: 'between', round: 0 });

    await some.prepare([next]);
    expect(g.tick(late)).toBe(true);
    expect(g.awaiting).toBe(false);
    expect(g.phase).toEqual({ kind: 'reading', round: 1, until: late + READ_MS });
    expect(g.current()!.question.id).toBe(next);
  });

  it('judges guesses as the whole set does', async () => {
    const some = growing();
    expect(() => some.check('lock', 'spinlock')).toThrow(/not prepared/);
    await some.prepare(['lock']);
    for (const guess of ['spinlock', 'spin lock', 'spinlok', 'banana', 'fissile lock']) expect(some.check('lock', guess), guess).toEqual(set.check('lock', guess));
    await expect(some.prepare(['no-such-question'])).rejects.toThrow(/unknown question/);
  });

  it('tries again after a fetch that failed, and fetches a question once however often it is asked for', async () => {
    let calls = 0;
    const flaky = growingAnswerSet('t', 't', TEST_QUESTIONS, (q) => (++calls === 1 ? Promise.reject(new Error('gone')) : fetchQuestion(q)));
    await expect(flaky.prepare(['lock'])).rejects.toThrow('gone');
    expect(flaky.has('lock')).toBe(false);
    await Promise.all([flaky.prepare(['lock']), flaky.prepare(['lock', 'lock'])]);
    await flaky.prepare(['lock']);
    expect(flaky.has('lock')).toBe(true);
    expect(calls).toBe(2);
  });
});
