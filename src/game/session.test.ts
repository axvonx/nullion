import { describe, expect, it } from 'vitest';
import { openStore } from '#src/storage';
import { bankTestSet } from '#src/test-support/bank-set';
import { MemStorage } from '#src/test-support/mem-storage';
import { READ_MS, type Game } from './game';
import { Session, type SessionConfig } from './session';

const set = await bankTestSet();
const DAY: SessionConfig = { puzzle: 1, mode: 'daily', timer: true, unlimited: false, autocorrect: 'confirm', date: '', scroll: false, outside: false, fresh: false };
const ENDLESS: SessionConfig = { ...DAY, puzzle: 3, mode: 'endless' };

function answer(g: Game, now: number) {
  g.tick(now);
  const r = g.current()!;
  g.submit(set.entries(r.question.id).find((e) => e.tier === 'bitflip')!.name, now + 1);
  g.advance(now + 2);
}

describe('Session', () => {
  it('a real day resumes after a reload and says so; nothing is written before it changes', () => {
    const mem = new MemStorage();
    const store = openStore(mem, true);
    const a = new Session(store, set, DAY, () => 0);
    expect(a.persisting && !a.persistingRun).toBe(true);
    expect(a.notice).toBeUndefined();
    a.flush();
    expect(mem.length).toBe(0);
    a.game.start(0);
    answer(a.game, READ_MS);
    a.flush();
    const b = new Session(store, set, DAY, () => 0);
    expect(b.game.depth).toBe(a.game.depth);
    expect(b.notice).toMatchObject({ kind: 'info' });
  });

  it('a debug restart (fresh) drops the save; debug modes never read or write it', () => {
    const mem = new MemStorage();
    const store = openStore(mem, true);
    const a = new Session(store, set, DAY, () => 0);
    a.game.start(0);
    a.flush();
    expect(new Session(store, set, { ...DAY, fresh: true }, () => 0).game.phase.kind).toBe('ready');
    expect(mem.length).toBe(0);
    for (const debug of [{ unlimited: true }, { timer: false }, { date: '2026-01-01' }, { scroll: true }, { outside: true }]) {
      const d = new Session(store, set, { ...DAY, ...debug }, () => 0);
      expect(d.persisting).toBe(false);
      d.game.start(0);
      d.flush();
      expect(mem.length, JSON.stringify(debug)).toBe(0);
      expect(() => d.finish()).toThrow(); // a game that doesn't count never reaches the stats
    }
  });

  it('an unreadable save is reported as an error notice', () => {
    const mem = new MemStorage();
    mem.setItem('nullion.debug.daily.1', '{nope');
    expect(new Session(openStore(mem, true), set, DAY, () => 0).notice).toMatchObject({ kind: 'error' });
  });

  it('an Endless run keeps its seed across a reload, and a finished run sets a new best', () => {
    const store = openStore(new MemStorage(), true);
    const a = new Session(store, set, ENDLESS, () => 5, () => 1234);
    expect(a.persistingRun && !a.persisting).toBe(true);
    expect(a.game.seed).toBe(1234);
    a.game.start(0);
    answer(a.game, READ_MS);
    a.flush();
    const b = new Session(store, set, ENDLESS, () => 5, () => 999);
    expect(b.game.seed).toBe(1234);
    expect(b.notice).toMatchObject({ kind: 'info' });
    expect(b.endless()).toEqual({ resume: true, best: null });
    let now = 10 * READ_MS;
    for (let guard = 0; b.game.phase.kind !== 'done'; guard++) {
      expect(guard).toBeLessThan(100);
      now += 1e6;
      b.game.tick(now); // let every round time out
      if (b.game.phase.kind === 'between') b.game.advance(now);
    }
    b.flush();
    expect(b.endless()).toEqual({ resume: false, best: { depth: b.game.depth, isNew: true } });
  });

  it('a run that reaches the bottom ends there: the next one is new, and its depth is the best', () => {
    const store = openStore(new MemStorage(), true);
    const a = new Session(store, set, ENDLESS, () => 5, () => 1234);
    const bottom = a.game.rules.singularityDepth!;
    a.game.start(0);
    let now = 0;
    for (let guard = 0; a.game.depth < bottom; guard++) {
      expect(guard).toBeLessThan(200);
      expect(a.game.phase.kind).not.toBe('done');
      if (a.game.phase.kind === 'between') a.game.advance(now);
      now += READ_MS;
      a.game.tick(now);
      const es = set.entries(a.game.current()!.question.id);
      expect(a.game.submit(es.find((e) => e.tier === 'bitflip')!.name, now).kind).toBe('accepted');
    }
    // a reload while the finale plays is still this run, at the bottom, about to end
    a.flush();
    const b = new Session(store, set, ENDLESS, () => 5, () => 999);
    expect(b.game.seed).toBe(1234);
    expect(b.game.endsAfterThisRound).toBe(true);
    expect(b.game.upNext()).toEqual([]);
    b.game.advance(now);
    expect(b.game.phase.kind).toBe('done');
    // the card asks before the next frame has flushed the save
    expect(b.endless()).toEqual({ resume: false, best: { depth: b.game.depth, isNew: true } });
    const next = new Session(store, set, ENDLESS, () => 5, () => 999);
    expect(next.game.seed).toBe(999);
    expect(next.game.phase.kind).toBe('ready');
    expect(next.game.depth).toBe(0);
  });

  it('only a finished real day reaches the stats', () => {
    const store = openStore(new MemStorage(), true);
    const s = new Session(store, set, DAY, () => 0);
    s.game.start(0);
    let now = 0;
    for (let guard = 0; s.game.phase.kind !== 'done'; guard++) {
      expect(guard).toBeLessThan(100);
      now += 1e6;
      s.game.tick(now);
      if (s.game.phase.kind === 'between') s.game.advance(now);
    }
    const st = s.finish();
    expect(st.kind === 'ok' && st.stats.played).toBe(1);
  });
});

describe('main.ts wiring (B5)', () => {
  it('attaches the save triggers only after the first game exists', async () => {
    const { readFileSync } = await import('node:fs');
    const main = readFileSync('src/main.ts', 'utf8');
    const firstGame = main.search(/^  await startDay\(/m);
    expect(firstGame).toBeGreaterThan(0);
    // Hiding the tab while the bank loaded used to flush a game that didn't exist yet (crash page).
    for (const trigger of ["addEventListener('pagehide', flushSave)", "if (document.visibilityState === 'hidden') flushSave();"]) {
      const at = main.indexOf(trigger);
      expect(at, trigger).toBeGreaterThan(firstGame);
    }
  });
});
