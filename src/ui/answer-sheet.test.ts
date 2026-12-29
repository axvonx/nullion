import { describe, expect, it } from 'vitest';
import type { CategoryEntry } from '#src/core/match';
import type { TierId } from '#src/core/tiers';
import { SHEET_COLUMN, SHEET_SHOWN, SHEET_TIER_ORDER, answerSheet, openingTier, promptSubject, questionQuery, searchSheet, tierAnswers, tierCounts } from './answer-sheet';

const mk = (tier: TierId, n: number): CategoryEntry[] => Array.from({ length: n }, (_, i) => ({ name: `${tier}-${i}`, tier, keys: [`${tier}-${i}`] }));
const ENTRIES = [...mk('off-by-one', 30), ...mk('womm', 3), ...mk('npe', 12), ...mk('bitflip', 1), ...mk('race', 9)];

describe('answer sheet', () => {
  it('groups by the entries own tier, deepest first, skipping empty tiers', () => {
    expect(answerSheet(ENTRIES, 5, 'q').map((g) => g.tier)).toEqual(['bitflip', 'race', 'npe', 'off-by-one', 'womm']);
    expect(SHEET_TIER_ORDER.at(-1)).toBe('womm');
  });

  it('shows at most 8 per tier and keeps the whole tier for "+N more"', () => {
    for (const g of answerSheet(ENTRIES, 5, 'q')) {
      expect(g.shown.length).toBe(Math.min(SHEET_SHOWN, g.total));
      expect(g.all.length).toBe(g.total);
    }
  });

  it('is deterministic per puzzle and question, and varies between them', () => {
    const names = (p: number, q: string) => answerSheet(ENTRIES, p, q).flatMap((g) => g.shown.map((e) => e.name));
    expect(names(5, 'q')).toEqual(names(5, 'q'));
    expect(names(5, 'q')).not.toEqual(names(6, 'q'));
    expect(names(5, 'q')).not.toEqual(names(5, 'r'));
    // Independent of the order the set lists its entries in.
    expect(answerSheet([...ENTRIES].reverse(), 5, 'q').flatMap((g) => g.shown.map((e) => e.name))).toEqual(names(5, 'q'));
  });

  it('always includes the players own answer in its group', () => {
    const own = 'off-by-one-29';
    for (let p = 1; p < 20; p++) {
      const g = answerSheet(ENTRIES, p, 'q', own).find((x) => x.tier === 'off-by-one')!;
      expect(g.shown.map((e) => e.name)).toContain(own);
      expect(g.shown.length).toBe(SHEET_SHOWN);
    }
  });
});

describe('tier-column sheet', () => {
  const E = (name: string, tier: TierId, aliases: string[] = []): CategoryEntry => ({
    name,
    tier,
    keys: [name, ...aliases].map((s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')),
    forms: [name, ...aliases],
  });
  const TREES = [E('Red–black tree', 'npe', ['rbtree']), E('B-tree', 'off-by-one'), E('Treap', 'race'), E('Trie', 'leak', ['radix tree']), E('Fenwick tree', 'heisenbug'), E('Heap', 'off-by-one')];

  it('runs shallow at the top to the rarest at the bottom', () => {
    expect(SHEET_COLUMN[0]).toBe('off-by-one');
    expect(SHEET_COLUMN.at(-1)).toBe('bitflip');
  });

  it('counts every tier, empty ones as 0, and lists a tier alphabetically', () => {
    const n = tierCounts(TREES);
    expect(n.get('off-by-one')).toBe(2);
    expect(n.get('bitflip')).toBe(0);
    expect([...n.keys()]).toEqual([...SHEET_COLUMN]);
    expect(tierAnswers(TREES, 'off-by-one').map((e) => e.name)).toEqual(['B-tree', 'Heap']);
  });

  it('opens on the players own tier, or the deepest tier with answers', () => {
    expect(openingTier(TREES, 'race')).toBe('race');
    expect(openingTier(TREES, 'bitflip')).toBe('heisenbug');
    expect(openingTier(TREES)).toBe('heisenbug');
    expect(openingTier([])).toBeUndefined();
  });

  it('searches every tier, deepest first, normalized like answers, and finds entries by alias', () => {
    expect(searchSheet(TREES, '  ')).toEqual([]);
    expect(searchSheet(TREES, 'TREE').map((h) => h.entry.name)).toEqual(['Fenwick tree', 'Trie', 'Red–black tree', 'B-tree']);
    expect(searchSheet(TREES, 'red black').map((h) => h.entry.name)).toEqual(['Red–black tree']);
    expect(searchSheet(TREES, 'rbt')).toEqual([{ entry: TREES[0], via: 'rbtree' }]);
    expect(searchSheet(TREES, 'radix')).toEqual([{ entry: TREES[3], via: 'radix tree' }]);
  });

  it('within a tier, names that start with the query come first', () => {
    const two = [E('Splay tree', 'race'), E('Treap', 'race')];
    expect(searchSheet(two, 'tre').map((h) => h.entry.name)).toEqual(['Treap', 'Splay tree']);
  });
});

describe('reference links', () => {
  it('reduces a prompt to its subject', () => {
    expect(promptSubject('Name a type of lock')).toBe('lock');
    expect(promptSubject('Name an ODE solver')).toBe('ODE solver');
    expect(promptSubject('Name a programming language')).toBe('programming language');
    expect(promptSubject('Name a kind of bug.')).toBe('bug');
    expect(promptSubject('Name a famous piece of malware (like WannaCry or Stuxnet)')).toBe('famous piece of malware');
    expect(promptSubject('Pick any sorting algorithm')).toBe('Pick any sorting algorithm');
  });

  it('a one-word subject asks for its computing sense; a longer one is specific enough already', () => {
    expect(questionQuery('Name a type of lock')).toBe('lock (computer science)');
    expect(questionQuery('Name a map projection')).toBe('map projection');
  });
});
