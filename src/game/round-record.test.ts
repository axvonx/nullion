import { describe, expect, it } from 'vitest';
import { bankTestSet } from '#src/test-support/bank-set';
import { MemStorage } from '#src/test-support/mem-storage';
import { openStore } from '#src/storage';
import { loadRuns, saveRun } from './endless-save';
import { Game, READ_MS } from './game';
import { finishDaily, readStats } from './stats';

const set = await bankTestSet();
const OPTS = { timer: true, unlimited: false, autocorrect: 'confirm' } as const;
const NOT_AN_ANSWER = 'zzqxjvkw';
const STATS = 'nullion.debug.stats';
const RUNS = 'nullion.debug.endless.runs';

/** Plays rounds: a wrong guess then the bank's first answer, or a wrong guess then a skip. */
function player(g: Game) {
  let now = 0;
  g.start(now);
  return (answer: boolean) => {
    now += READ_MS;
    g.tick(now);
    expect(g.submit(NOT_AN_ANSWER, now).kind).toBe('rejected');
    if (answer) expect(g.submit(set.entries(g.current()!.question.id)[0]!.name, now).kind).toBe('accepted');
    else g.advance(now);
    g.advance(now);
  };
}

/** What the record must say, read off the game itself. */
const expected = (g: Game) =>
  g.rounds.map((r) => ({ q: r.question.id, ...(r.locked ? { n: r.locked.entry.name, t: r.locked.entry.tier } : {}), x: [NOT_AN_ANSWER] }));

function finishedDay(): Game {
  const g = new Game(set, 10, OPTS);
  const round = player(g);
  for (let i = 0; i < 7; i++) round(i !== 2);
  expect(g.phase.kind).toBe('done');
  return g;
}

function finishedRun(): Game {
  const g = new Game(set, 3, { ...OPTS, mode: 'endless', seed: 1234 });
  const round = player(g);
  round(true);
  round(true);
  for (let i = 0; i < 3; i++) round(false);
  expect(g.phase.kind).toBe('done');
  return g;
}

describe('each round of a finished game is kept', () => {
  it('a day keeps its prompts, answers and rejected guesses', () => {
    const store = openStore(new MemStorage(), true);
    const g = finishedDay();
    finishDaily(store, g);
    const r = readStats(store, 10);
    expect(r.kind === 'ok' && r.days['10']!.r).toEqual(expected(g));
  });

  it('an Endless run keeps them too', () => {
    const store = openStore(new MemStorage(), true);
    const g = finishedRun();
    saveRun(store, g, 99);
    const r = loadRuns(store);
    expect(r.kind === 'runs' && r.runs[0]!.r).toEqual(expected(g));
  });

  it('records from before rounds were kept still load, beside new ones', () => {
    const mem = new MemStorage();
    const store = openStore(mem, true);
    mem.setItem(STATS, JSON.stringify({ v: 1, days: { 9: { d: 7, t: Array(7).fill('off-by-one') } } }));
    mem.setItem(RUNS, JSON.stringify({ v: 1, runs: [{ at: 1, s: 1, d: 38, t: { npe: 1 }, m: 3, h: 0 }] }));
    const out = finishDaily(store, finishedDay());
    expect(out.kind === 'ok' && out.reset).toBeUndefined();
    expect(out.kind === 'ok' && out.stats.played).toBe(2);
    saveRun(store, finishedRun(), 99);
    const runs = loadRuns(store);
    expect(runs.kind === 'runs' && runs.runs.map((x) => x.r?.length)).toEqual([undefined, 5]);
    expect(store.problems()).toEqual([]);
  });

  type Raw = Record<string, unknown>;
  const DAMAGE: [string, (r: Raw[]) => unknown][] = [
    ['not a list', () => 'x'],
    ['a round missing', (r) => r.slice(1)],
    ['no prompt', (r) => [{ ...r[0], q: undefined }, ...r.slice(1)]],
    ['another tier than the record says', (r) => [{ ...r[0], t: r[0]!.t === 'npe' ? 'leak' : 'npe' }, ...r.slice(1)]],
    ['a tier without an answer', (r) => [{ ...r[0], n: undefined }, ...r.slice(1)]],
    ['guesses that are not words', (r) => [{ ...r[0], x: [4] }, ...r.slice(1)]],
  ];
  for (const [name, damage] of DAMAGE) {
    it(`damaged rounds are reported: ${name}`, () => {
      const mem = new MemStorage();
      const store = openStore(mem, true);
      finishDaily(store, finishedDay());
      saveRun(store, finishedRun(), 99);
      const s = JSON.parse(mem.getItem(STATS)!) as { days: Record<string, Raw> };
      s.days['10']!.r = damage(s.days['10']!.r as Raw[]);
      mem.setItem(STATS, JSON.stringify(s));
      const l = JSON.parse(mem.getItem(RUNS)!) as { runs: Raw[] };
      l.runs[0]!.r = damage(l.runs[0]!.r as Raw[]);
      mem.setItem(RUNS, JSON.stringify(l));
      expect(readStats(store, 10).kind).toBe('invalid');
      expect(loadRuns(store).kind).toBe('invalid');
    });
  }
});
