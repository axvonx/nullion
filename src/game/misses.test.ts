import { describe, expect, it } from 'vitest';
import { openStore } from '../storage';
import { MemStorage } from '../test-support/mem-storage';
import { MAX_MISSES, clearMisses, loadMisses, missesMarkdown, recordMiss } from './misses';

describe('missed-guesses log', () => {
  it('keeps each guess once per prompt, counting repeats (normalized), and copies as Markdown', () => {
    const mem = new MemStorage();
    const s = openStore(mem, true);
    recordMiss(s, { q: 'database', prompt: 'Name a database', guess: 'ScyllaDB', at: 1 });
    recordMiss(s, { q: 'database', prompt: 'Name a database', guess: ' scylladb ', at: 2 });
    recordMiss(s, { q: 'database', prompt: 'Name a database', guess: 'Riak', at: 3 });
    recordMiss(s, { q: 'lock', prompt: 'Name a type of lock', guess: 'ScyllaDB', at: 4 });
    recordMiss(s, { q: 'lock', prompt: 'Name a type of lock', guess: '   ', at: 5 });
    const l = loadMisses(s);
    expect(l.kind === 'ok' && l.misses.map((m) => [m.q, m.guess, m.n])).toEqual([
      ['database', 'ScyllaDB', 2],
      ['database', 'Riak', 1],
      ['lock', 'ScyllaDB', 1],
    ]);
    const md = missesMarkdown(l.kind === 'ok' ? l.misses : [], new Date('2026-11-27T12:00:00Z'));
    expect(md.split('\n')).toEqual([
      '# nullion missed guesses (copied 2026-11-27)',
      '',
      '## database · Name a database',
      '- ScyllaDB · ×2',
      '- Riak · ×1',
      '',
      '## lock · Name a type of lock',
      '- ScyllaDB · ×1',
      '',
    ]);
    clearMisses(s);
    expect(loadMisses(s)).toEqual({ kind: 'ok', misses: [] });
  });

  it('drops the oldest past the cap, and reports (and quarantines) a log it cannot read', () => {
    const mem = new MemStorage();
    const s = openStore(mem, true);
    // A full log (written directly: recording 5,000 one by one rewrites the log each time), then three more.
    const full = Array.from({ length: MAX_MISSES }, (_, i) => ({ q: 'q', prompt: 'p', guess: `g${i}`, n: 1, at: i }));
    mem.setItem('nullion.debug.misses', JSON.stringify(full));
    for (let i = MAX_MISSES; i < MAX_MISSES + 3; i++) recordMiss(s, { q: 'q', prompt: 'p', guess: `g${i}`, at: i });
    const l = loadMisses(s);
    expect(l.kind === 'ok' && [l.misses.length, l.misses[0]!.guess]).toEqual([MAX_MISSES, 'g3']);
    mem.setItem('nullion.debug.misses', '{nope');
    expect(loadMisses(s).kind).toBe('invalid');
    expect(mem.getItem('nullion.debug.quarantine.misses')).toBe('{nope');
    expect(loadMisses(s)).toEqual({ kind: 'ok', misses: [] });
  });
});
