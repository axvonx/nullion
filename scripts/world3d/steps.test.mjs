import { afterEach, describe, expect, it, vi } from 'vitest';
import * as T3 from '../../design/fidelity/three/kit.js';
import { sceneInSteps, wayInSteps } from './steps.mjs';

/** A made-up scene as the workshop writes them: `world` builds once and calls a long function of its own. */
const filler = (log) => Array.from({ length: 30 }, (_, i) => `${log}.push('a statement long enough ${i}');`).join('\n  ');
const SCENE = `{
const LOG = [], made = new Map();
function world(P) {
  const key = JSON.stringify(P); if (made.has(key)) return made.get(key);
  ${filler('LOG')}
  const w = { P, walls: walls(3, { h: 2 }) };
  made.set(key, w);
  return w;
}
function walls(n, { h }) {
  const out = [];
  for (let i = 0; i < n; i++) { out.push(i * h); if (i === 1) continue; LOG.push('wall ' + i + ' of the ' + n + ' there are, which is a body long enough to stop in, all in all'); }
  ${filler('LOG')}
  return out;
}
globalThis.OUT = { world, walls, LOG };
}`;
const load = (code, T3) => {
  new Function('T3', code)(T3);
  const { OUT } = globalThis;
  delete globalThis.OUT;
  return OUT;
};
/** Build a picture with no time at all: every turn does one step. How many turns it took. */
const byTurns = (draw) => {
  let turns = 1;
  while (!T3.compile(draw, 'critters', 0)) do turns++; while (!T3.goOn(0));
  return turns;
};
afterEach(() => vi.restoreAllMocks());

describe('a scene packed in steps', () => {
  it('builds what it built before, in the same order, in many turns', () => {
    const plain = load(SCENE, T3), stepped = load(sceneInSteps('x.js', SCENE), T3);
    const want = plain.world({ shot: 1 });
    let got;
    expect(byTurns(() => { got = stepped.world({ shot: 1 }); })).toBeGreaterThan(60);
    expect(got).toEqual(want);
    expect(stepped.LOG).toEqual(plain.LOG);
    expect(stepped.world({ shot: 1 })).toBe(got);
  });
  it('builds all at once where nobody counts the time, and by its other functions’ own names', () => {
    const plain = load(SCENE, T3), stepped = load(sceneInSteps('x.js', SCENE), T3);
    expect(stepped.world({ shot: 2 })).toEqual(plain.world({ shot: 2 }));
    expect(stepped.walls(4, { h: 3 })).toEqual([0, 3, 6, 9]);
  });
  it('refuses a function it would change', () => {
    expect(() => sceneInSteps('x.js', SCENE.replace('const out = [];', 'const out = [...arguments];'))).toThrow('arguments');
  });
  it('makes a generator of every way down, and says so if there is none', () => {
    const code = wayInSteps('w.js', `{ const deep = (c) => { c.a = 1; c.b = 2; }; SP_ADD('room', {}, { one: { build(c, w) { c.a = 3; c.w = w; } }, two: { build: deep } }); }`);
    let ways;
    new Function('SP_ADD', code)((_room, _stuff, w) => (ways = w));
    for (const [k, want] of [['one', { a: 3, w: 7 }], ['two', { a: 1, b: 2 }]]) {
      const c = {}, steps = ways[k].build(c, 7);
      expect(ways[k].build.constructor.name).toBe('GeneratorFunction');
      expect(steps.next().done).toBe(false);
      T3.through(steps);
      expect(c).toEqual(want);
    }
    expect(() => wayInSteps('w.js', 'const x = 1;')).toThrow('no way down');
  });
});

describe('building in turns', () => {
  it('throws what went wrong in a step to whoever asked for the room', () => {
    const who = {}, draw = () => T3.inParts(who, ['p'], function* () { yield; throw new Error('a bad wall'); });
    expect(T3.compile(draw, 'critters', 0)).toBe(false);
    expect(T3.goOn(0)).toBe(true);
    expect(() => T3.compile(draw, 'critters', 0)).toThrow('a bad wall');
  });
  it('does not take one half-built thing for another', () => {
    const who = {}, ask = (p) => () => T3.inParts(who, [p], function* () { yield; yield; return p; });
    expect(T3.compile(ask('a'), 'critters', 0)).toBe(false);
    expect(() => T3.compile(ask('b'), 'critters', 0)).toThrow('half built');
    while (!T3.goOn(0));
    expect(T3.compile(ask('a'), 'critters', 0)).toBe(true);
  });
  it('stops when the time is up and not before', () => {
    let clock = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => clock);
    const done = [], draw = () => T3.inParts(done, ['p'], function* () { for (let i = 0; i < 10; i++) { done.push(i); clock += 1; yield; } });
    expect(T3.compile(draw, 'critters', 4)).toBe(false);
    expect(done).toHaveLength(4);
    expect(T3.goOn(100)).toBe(true);
    expect(done).toHaveLength(10);
  });
});
