import { describe, expect, it } from 'vitest';
import type { LayerId } from '#src/core/layers';
import { DiveSounds } from './dive-sounds';
import type { PassageCrossing } from './backdrop';

/** Four rooms down: each change begins, is half over and ends (ms). */
const at = (into: LayerId, id: string | undefined, begins: number, ends: number): PassageCrossing => ({ into, id, begins, mid: (begins + ends) / 2, ends });
const FOUR = [at('runtime', 'ledge', 100, 2200), at('libraries', 'stair', 2400, 4500), at('userspace', 'floors', 4700, 7100), at('kernel', 'shaft', 7300, 10300)];
const DIVE = { frames: 13, tier: 'bitflip', from: 'application', dur: 10400 } as const;

function play(crossings: readonly PassageCrossing[], o: { recorded?: (id: string) => boolean; frames?: readonly number[]; since?: number } = {}) {
  let now = o.since ?? 0;
  const log: string[] = [];
  const voice = {
    ways: {
      play: (id: string, mid: number) => {
        if (o.recorded && !o.recorded(id)) return false;
        log.push(`${id} at ${Math.round(now)}, middle at ${Math.round(now + mid * 1000)}`);
        return true;
      },
    },
    answer: { dive: (_f: number, _t: string, layer: LayerId, ms: number) => void log.push(`plunge from ${layer} at ${Math.round(now)} for ${Math.round(ms)}`) },
  };
  const s = new DiveSounds(voice, crossings, DIVE, now);
  for (now of o.frames ?? Array.from({ length: 1040 }, (_, i) => i * 10)) s.tick(now);
  return { log, heard: [...s.heard] };
}

describe('the sounds of a dive', () => {
  it('has every way down it passes heard, its middle on the middle of its pictures, each only as its turn comes', () => {
    const { log, heard } = play(FOUR);
    expect(log).toEqual(['ledge at 0, middle at 1150', 'stair at 1900, middle at 3450', 'floors at 4200, middle at 5900', 'shaft at 6800, middle at 8800']);
    expect(heard).toEqual(['runtime', 'libraries', 'userspace', 'kernel']);
  });
  it('plunges once more for each way that has no recording', () => {
    const { log, heard } = play(FOUR, { recorded: (id) => id !== 'stair' });
    expect(log).toContain('plunge from runtime at 2400 for 2100');
    expect(log).toHaveLength(4);
    expect(heard).toEqual(['runtime', 'userspace', 'kernel']);
  });
  it('has one plunge for usual falls in a row, up to the first way down', () => {
    const falls = FOUR.map((c, k) => (k < 2 ? { ...c, id: undefined } : c));
    expect(play(falls).log).toEqual(['plunge from application at 0 for 4700', 'floors at 4200, middle at 5900', 'shaft at 6800, middle at 8800']);
    expect(play(FOUR.map((c) => ({ ...c, id: undefined }))).log).toEqual(['plunge from application at 0 for 10400']);
    expect(play([]).log).toEqual(['plunge from application at 0 for 10400']);
  });
  it('plunges into a usual fall after a way down', () => {
    expect(play([FOUR[0]!, { ...FOUR[1]!, id: undefined }]).log).toEqual(['ledge at 0, middle at 1150', 'plunge from runtime at 2400 for 2100']);
  });
  it('one way alone sounds as it always did: the plunge only where a fall comes before it, or it has no recording', () => {
    expect(play([FOUR[0]!]).log).toEqual(['ledge at 0, middle at 1150']);
    expect(play([at('runtime', 'ledge', 400, 2400)]).log).toEqual(['ledge at 0, middle at 1400', 'plunge from application at 0 for 400']);
    expect(play([FOUR[0]!], { recorded: () => false }).log).toEqual(['plunge from application at 0 for 10400']);
  });
  it('leaves out what was passed while the page was hidden, and joins the way it comes back to', () => {
    expect(play(FOUR, { frames: [10, 20, 5000, 5010, 7000] }).log).toEqual(['ledge at 0, middle at 1150', 'floors at 5000, middle at 5900', 'shaft at 7000, middle at 8800']);
    expect(play(FOUR, { frames: [10, 99999] }).log).toHaveLength(1);
  });
});
