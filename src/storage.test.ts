import { describe, expect, it } from 'vitest';
import { InvalidRecord, openStore, type Codec } from './storage';
import { MemStorage } from '#src/test-support/mem-storage';

const NUM: Codec<number> = {
  decode(j) {
    if (typeof j !== 'number') throw new InvalidRecord('shape', `not a number: ${JSON.stringify(j)}`);
    return j;
  },
};

describe('storage: the one owner of saved data', () => {
  it('keys carry the build prefix: production nullion.*, debug nullion.debug.*', () => {
    const mem = new MemStorage();
    openStore(mem, false).record('stats', NUM).write(1);
    openStore(mem, true).record('stats', NUM).write(2);
    expect(mem.getItem('nullion.stats')).toBe('1');
    expect(mem.getItem('nullion.debug.stats')).toBe('2');
  });

  it('says whether anything of this build’s is saved: a new player has nothing', () => {
    const mem = new MemStorage();
    const [prod, debug] = [openStore(mem, false), openStore(mem, true)];
    mem.setItem('someone.else', '1');
    expect([prod.usage(), debug.usage()]).toEqual(['empty', 'empty']);
    debug.record('stats', NUM).write(2);
    expect([prod.usage(), debug.usage()]).toEqual(['empty', 'used']);
    prod.record('stats', NUM).write(1);
    expect(prod.usage()).toBe('used');
    expect(openStore(null, false).usage()).toBe('unavailable');
  });

  it('absent and unavailable storage read as none; writes say why they failed', () => {
    const s = openStore(null, false);
    expect(s.record('stats', NUM).read()).toEqual({ kind: 'none' });
    expect(s.record('stats', NUM).write(1)).toBe('unavailable');
    const mem = new MemStorage();
    mem.full = true;
    expect(openStore(mem, false).record('stats', NUM).write(1)).toBe('full');
  });

  it('an unreadable record is reported, quarantined in one slot, and the caller starts fresh', () => {
    const mem = new MemStorage();
    mem.setItem('nullion.stats', '"seven"');
    const s = openStore(mem, false);
    const seen: string[] = [];
    s.onProblem((p) => seen.push(p.reason));
    expect(s.record('stats', NUM).read()).toEqual({ kind: 'invalid', code: 'shape', reason: 'not a number: "seven"' });
    expect(mem.getItem('nullion.stats')).toBeNull();
    expect(mem.getItem('nullion.quarantine.stats')).toBe('"seven"');
    expect(s.problems()).toEqual([{ key: 'nullion.stats', code: 'shape', reason: 'not a number: "seven"', quarantine: 'nullion.quarantine.stats', callerReports: false }]);
    expect(seen).toHaveLength(1);
    mem.setItem('nullion.stats', '{');
    expect(s.record('stats', NUM).read()).toMatchObject({ kind: 'invalid', code: 'not-json' }); // the same path
    expect(mem.getItem('nullion.quarantine.stats')).toBe('{'); // one slot: the latest
  });

  it('a codec that throws anything but InvalidRecord is a bug and propagates', () => {
    const mem = new MemStorage();
    mem.setItem('nullion.stats', '1');
    const broken: Codec<number> = { decode: () => { throw new TypeError('codec bug'); } };
    expect(() => openStore(mem, false).record('stats', broken).read()).toThrow('codec bug');
    expect(mem.getItem('nullion.stats')).toBe('1'); // bad code never costs the player their data
  });

  it('a family lists and addresses one key per id', () => {
    const mem = new MemStorage();
    const s = openStore(mem, false);
    const days = s.family('daily.*', NUM);
    days.at('3').write(30);
    days.at('4').write(40);
    mem.setItem('nullion.debug.daily.5', '50'); // the other build's: not ours
    expect(days.ids().sort()).toEqual(['3', '4']);
    expect(days.at('4').read()).toEqual({ kind: 'ok', value: 40 });
  });

  it('a live record fills new fields from defaults, reports an unreadable one, and saves every set', () => {
    type P = { a: number; b: string };
    const codec: Codec<P> = {
      decode(j) {
        const o = j as P;
        if (typeof o.a !== 'number' || typeof o.b !== 'string') throw new InvalidRecord('shape', 'bad prefs');
        return o;
      },
    };
    const mem = new MemStorage();
    mem.setItem('nullion.prefs', JSON.stringify({ a: 5 })); // saved before `b` existed
    const s = openStore(mem, false);
    const live = s.live('prefs', codec, { a: 1, b: 'x' });
    expect(live.get()).toEqual({ a: 5, b: 'x' });
    let heard = 0;
    live.subscribe(() => heard++);
    live.set({ b: 'y' });
    expect(JSON.parse(mem.getItem('nullion.prefs')!)).toEqual({ a: 5, b: 'y' });
    expect(heard).toBe(1);

    mem.setItem('nullion.prefs', JSON.stringify({ a: 'five' }));
    const again = openStore(mem, false).live('prefs', codec, { a: 1, b: 'x' });
    expect(again.get()).toEqual({ a: 1, b: 'x' });
    expect(mem.getItem('nullion.quarantine.prefs')).toBe(JSON.stringify({ a: 'five' }));
    expect(openStore(mem, false).problems()).toEqual([]); // already moved aside: read once

  });
});
