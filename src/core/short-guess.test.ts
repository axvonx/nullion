import { describe, expect, it } from 'vitest';
import type { TierId } from './tiers';
import { CategoryIndex, normalize } from './match';

const entry = (tier: TierId, name: string, ...aliases: string[]) => ({ name, tier, keys: [name, ...aliases].map(normalize), forms: [name, ...aliases] });

describe('a short guess is never corrected into a rare answer (owner, 2026-12-27)', () => {
  const index = new CategoryIndex([entry('heisenbug', 'Ardour'), entry('race', 'ETC2'), entry('leak', 'Mixer'), entry('bitflip', 'Hyperion')]);

  it('turns the guess away and says it is a matter of spelling', () => {
    for (const g of ['ardur', 'etc2'.replace('tc', 'ct')]) expect(index.check(g)).toMatchObject({ kind: 'rejected', spelling: true });
  });

  it('still takes the exact name, a common answer, and a longer guess', () => {
    expect(index.check('ardour')).toMatchObject({ kind: 'accepted', corrected: false });
    expect(index.check('mixr')).toMatchObject({ kind: 'rejected' });
    expect(index.check('mixxer')).toMatchObject({ kind: 'accepted', corrected: true, entry: { name: 'Mixer' } });
    expect(index.check('hyperin')).toMatchObject({ kind: 'accepted', corrected: true, entry: { name: 'Hyperion' } });
  });

  it('says nothing about spelling when no answer is near', () => {
    expect(index.check('zzzzz')).toEqual({ kind: 'rejected', normalized: 'zzzzz' });
  });
});
