import { describe, expect, it } from 'vitest';
import type { TierId } from './tiers';
import { CategoryIndex, normalize } from './match';

const entry = (tier: TierId, name: string) => ({ name, tier, keys: [normalize(name)], forms: [name] });

describe('lead words put in front of an answer (owner, 2026-12-27: CONFIG_BPF, java.lang.Error)', () => {
  const index = new CategoryIndex([entry('leak', 'BPF'), entry('npe', 'configfs'), entry('leak', 'fs')], undefined, [], [], ['config']);
  const name = (g: string) => {
    const r = index.check(g);
    return r.kind === 'accepted' ? r.entry.name : null;
  };

  it('takes the exact rest, with any separator', () => {
    expect([name('CONFIG_BPF'), name('config bpf'), name('bpf')]).toEqual(['BPF', 'BPF', 'BPF']);
  });

  it('never splits a word, and never corrects what is left', () => {
    expect([name('configfs'), name('configxyzzy'), name('CONFIG_BPX'), name('CONFIG_')]).toEqual(['configfs', null, null, null]);
  });
});
