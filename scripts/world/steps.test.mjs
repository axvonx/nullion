import { readFileSync } from 'node:fs';
import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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

/** A room that stands is drawn at moving times while its floor and its way down are still built at the one time they were asked for (room.ts, open). */
describe('a picture on the screen between two turns of building', () => {
  /** The air of Libraries as its source has it (scenes/libraries/a2.js): the one thing in steps that asks for a moment, not a name. */
  const airOf = () => {
    const text = readFileSync(new URL('../../design/fidelity/scenes/libraries/a2.js', import.meta.url), 'utf8');
    const from = text.indexOf('const NX = 22'), to = text.indexOf('// Motes on the effects layer');
    expect(from > 0 && to > from).toBe(true);
    const { hash2 } = T3, cl = (v) => Math.max(0, Math.min(1, v));
    const vnoise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; return (hash2(i, j) * (1 - u) + hash2(i + 1, j) * u) * (1 - v) + (hash2(i, j + 1) * (1 - u) + hash2(i + 1, j + 1) * u) * v; };
    return new Function('hash2', 'vnoise', 'clamp01', `${text.slice(from, to).replace('WARM = 40', 'WARM = 4')}\nreturn { airAt, airTo, Air };`)(hash2, vnoise, cl);
  };
  const state = (a) => ({ n: a.n, mx: [...a.mx], my: [...a.my], vx: [...a.vx], T: [...a.T] });

  it.each([['workshop', false], ['game', true]])('is drawn whole at its own moment, and leaves what is half built to go on (%s)', (_where, game) => {
    vi.stubGlobal('SP_GAME', game);
    const plain = airOf(), room = airOf(), dust = {};
    const at = (t) => state(T3.inParts(dust, [t], () => room.airTo(t)));
    const build = (t) => { let got; const draw = () => { got = at(t); }; return { draw, got: () => got }; };
    const b = build(3);
    expect(T3.compile(b.draw, 'critters', 0)).toBe(false);
    let t = 3, live = 0, whole = false;
    for (let n = 0; n < 600 && !whole; n++) { // a turn of building, a picture, a turn
      if (n % 8 === 0) { t += 0.3; expect(at(t)).toEqual(state(plain.airAt(t))); live++; }
      if (T3.goOn(0)) whole = T3.compile(b.draw, 'critters', Infinity);
    }
    expect(whole).toBe(true);
    expect(live).toBeGreaterThan(5);
    expect(b.got()).toEqual(state(airOf().airAt(3)));
    expect(at(t + 1)).toEqual(state(plain.airAt(t + 1)));
    vi.unstubAllGlobals();
  });
  describe('the dust of Libraries, in the game', () => {
    beforeEach(() => vi.stubGlobal('SP_GAME', true));
    afterEach(() => vi.unstubAllGlobals());
    /** The air, and how many steps `f` made it take. */
    const counted = () => {
      const air = airOf(), { step } = air.Air.prototype; let n = 0;
      air.Air.prototype.step = function () { n++; step.call(this); };
      return { ...air, cost: (f) => { const was = n; f(); return n - was; } };
    };
    const SECOND = 12;

    it('does not catch up on the time nobody saw', () => {
      const a = counted();
      a.airAt(3);
      for (const t of [63, 64, 400, 4000]) expect(a.cost(() => a.airAt(t)), `at ${t} s`).toBeLessThanOrEqual(SECOND);
    });
    it('goes on from the air it had, at its usual pace', () => {
      const a = airOf(), whole = airOf(), { n } = a.airAt(3);
      expect(state(a.airAt(63))).toEqual(state(whole.airAt(3 + 1))); // a second on, not sixty
      for (let k = 1; k <= 40; k++) expect(state(a.airAt(63 + k / 8))).toEqual(state(whole.airAt(4 + k / 8)));
      expect(a.airAt(68).n).toBe(n + 6 * SECOND);
    });
    it('leaves out nothing while somebody watches, however seldom it is drawn', () => {
      const a = airOf(), whole = airOf();
      for (const t of [3, 3.04, 3.2, 3.7, 4.7, 5.7]) expect(a.airAt(t).n).toBe(whole.airAt(t).n);
      expect(a.airAt(5.7).n - a.airAt(3).n).toBe(Math.round(2.7 * SECOND));
    });
    it('has the same picture for the same moment, gap or no gap', () => {
      const a = counted(), had = [3, 4, 63, 64, 200, 201].map((t) => [t, state(a.airAt(t))]);
      for (const [t, s] of [...had].reverse()) expect(state(a.airAt(t)), `at ${t} s`).toEqual(s);
      expect(a.cost(() => a.airAt(0))).toBeLessThanOrEqual(120); // a look back starts from a snapshot
      expect(a.cost(() => a.airAt(201.5))).toBeLessThanOrEqual(SECOND); // and leaves the newest air where it was
      expect(a.airAt(30).n).toBe(a.airAt(63).n); // in the gap it stands still
    });
    it('is not pulled back by one that was half built when the pictures went on', () => {
      const a = counted(), half = a.airTo(3);
      half.next();
      a.airAt(3.5);
      const { n } = a.airAt(60);
      T3.through(half);
      expect(a.cost(() => expect(a.airAt(60.5).n).toBe(n + 6))).toBeLessThanOrEqual(SECOND);
    });
  });
  it('has every step of the dust in the workshop, which jumps about in time', () => {
    const a = airOf();
    a.airAt(0);
    expect(state(a.airAt(20))).toEqual(state(airOf().airAt(20)));
  });
  it('takes over what is half built if it is the same thing', () => {
    const who = {}; let built = 0;
    const ask = () => T3.inParts(who, ['way'], function* () { built++; yield; yield; return 'way'; });
    expect(T3.compile(ask, 'critters', 0)).toBe(false);
    expect(ask()).toBe('way');
    expect(T3.goOn(0)).toBe(true);
    expect(built).toBe(1);
  });
});

describe('a painted texture', () => {
  const painted = (how) => {
    const g = { createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} };
    vi.stubGlobal('document', { createElement: () => ({ width: 0, height: 0, getContext: () => g }) });
    vi.stubGlobal('SP_GAME', true);
    let wall = new Array(16).fill(0.5);
    const points = new WeakRef(wall), t = ((w) => T3.canvasTex(4, (x, y) => w[y * 4 + x]))(wall);
    wall = null;
    expect(typeof Object.getOwnPropertyDescriptor(t.source, 'data').get).toBe('function'); // only asked for
    how(t);
    return { t, points };
  };
  afterEach(() => vi.unstubAllGlobals());
  for (const [name, how] of [['in turns', () => { while (T3.paintSome(0)); }], ['at once, for whoever wears it first', (t) => t.source.data]]) {
    it(`lets go of its painter once it is painted ${name}`, async () => {
      const { t, points } = painted(how);
      expect(Object.getOwnPropertyDescriptor(t.source, 'data').value).toBe(t.image);
      expect(t.image.width).toBe(4);
      setFlagsFromString('--expose-gc');
      await new Promise((r) => setTimeout(r, 0)); // a WeakRef holds until the task is over
      runInNewContext('gc')();
      expect(points.deref()).toBeUndefined();
      expect(t.image).toBeTruthy();
    });
  }
});
