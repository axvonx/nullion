// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Registry, type Entry } from './registry';

function fixture() {
  const state = { timer: true, rain: 'off', tier: '' };
  const ran: string[][] = [];
  const entries: Entry[] = [
    { id: 'run.timer', group: 'Run', label: 'Watchdog timer', kind: 'toggle', default: true, get: () => state.timer, set: (v) => (state.timer = v), restarts: true },
    { id: 'looks.rain', group: 'Looks', label: 'Rain (kernel and below)', kind: 'select', options: { off: 'Off', hex: 'Hexdump' }, default: 'off', get: () => state.rain, set: (v) => (state.rain = v) },
    {
      id: 'events.dive',
      group: 'Events',
      label: 'Dive and reveal',
      kind: 'action',
      keywords: 'tier sink',
      args: [{ label: 'tier', options: { npe: 'Null pointer', bitflip: 'Bit Flip' } }],
      run: (a) => ran.push([...a]),
    },
    { id: 'world.layer', group: 'World', label: 'Jump to layer', kind: 'action', keywords: 'kernel ring', run: () => ran.push([]) },
    { id: 'data.rejected', group: 'Data', label: 'Rejected guesses', kind: 'readout', text: () => 'none' },
  ];
  return { state, ran, reg: new Registry().add(...entries) };
}

describe('debug registry', () => {
  beforeEach(() => localStorage.clear());

  it('throws on a duplicate id or a default that is not an option', () => {
    const { reg } = fixture();
    expect(() => reg.add({ id: 'run.timer', group: 'Run', label: 'Again', kind: 'readout', text: () => '' })).toThrow(/duplicate id 'run.timer'/);
    expect(() =>
      new Registry().add({ id: 'x', group: 'Looks', label: 'X', kind: 'select', options: { a: 'A' }, default: 'b', get: () => 'a', set: () => {} }),
    ).toThrow(/default 'b' is not an option/);
  });

  it('searches labels first, then keywords, ids and option labels', () => {
    const { reg } = fixture();
    expect(reg.search('kernel').map((e) => e.id)).toEqual(['looks.rain', 'world.layer']);
    expect(reg.search('hexdump').map((e) => e.id)).toEqual(['looks.rain']);
    expect(reg.search('bit flip').map((e) => e.id)).toEqual(['events.dive']);
    expect(reg.search('dive tier').map((e) => e.id)).toEqual(['events.dive']);
    expect(reg.search('  ')).toEqual([]);
    expect(reg.search('nothing-like-this')).toEqual([]);
  });

  it('diffs valued controls against their defaults and reverts them', () => {
    const { reg, state } = fixture();
    expect(reg.diffs()).toEqual([]);
    state.timer = false;
    state.rain = 'hex';
    expect(reg.diffs().map((d) => [d.entry.id, d.value])).toEqual([
      ['run.timer', 'off'],
      ['looks.rain', 'Hexdump'],
    ]);
    reg.revert('looks.rain');
    expect(state.rain).toBe('off');
    expect(reg.diffs().map((d) => d.entry.id)).toEqual(['run.timer']);
    expect(() => reg.revert('data.rejected')).toThrow(/no value to revert/);
  });

  it('pins persist, default pins apply once, and stale pins are dropped with a warning', () => {
    const { reg } = fixture();
    reg.seal(['events.dive']);
    expect(reg.pins().map((e) => e.id)).toEqual(['events.dive']);
    reg.togglePin('run.timer');
    expect(() => reg.togglePin('data.rejected')).toThrow(/can't be pinned/);

    const again = fixture().reg.seal(['events.dive']);
    expect(again.pins().map((e) => e.id)).toEqual(['events.dive', 'run.timer']);

    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const smaller = new Registry().add(fixture().reg.get('run.timer')).seal();
    expect(smaller.pins().map((e) => e.id)).toEqual(['run.timer']);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('events.dive'));
    warn.mockRestore();
  });

  it('runs actions with explicit args, remembers them, and rejects bad ones loudly', () => {
    const { reg, ran } = fixture();
    reg.seal();
    reg.run('events.dive');
    expect(ran.at(-1)).toEqual(['npe']);
    reg.run('events.dive', ['bitflip']);
    expect(ran.at(-1)).toEqual(['bitflip']);
    reg.run('events.dive'); // a pin repeats the last choice
    expect(ran.at(-1)).toEqual(['bitflip']);
    expect(() => reg.run('events.dive', ['heisenbug'])).toThrow(/no option 'heisenbug'/);
    expect(() => reg.run('events.dive', [])).toThrow(/takes 1 args/);
    expect(() => reg.run('run.timer')).toThrow(/not an action/);
  });

  it('notifies subscribers on change', () => {
    const { reg } = fixture();
    reg.seal();
    let n = 0;
    reg.subscribe(() => n++);
    reg.run('world.layer');
    reg.togglePin('world.layer');
    expect(n).toBe(2);
  });
});
