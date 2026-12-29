// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Model } from '#src/render/models/files';
import size from '#src/render/models/look.json';
import type { ModelLook } from '#src/render/models/look';
import { DEFAULT_PREFS, prefs } from '#src/prefs';
import { Missing } from '#src/render/models/missing';
import castPlates from '#src/render/models/cast-plates.json';
import { listeningOnWindow } from '#src/test-support/window-listeners';
import { LivePlate } from './live';

const A = 'ant-libraries', B = 'angler-browser';
const moment = (key: keyof typeof castPlates) => castPlates[key][4]!;
const view = { yaw: 0.55, pitch: 0.32, half: 1, cx: 0, cy: 0.5, light: 1 };
const model = (key: keyof typeof castPlates, moves = true) => ({ object: {}, secs: moves ? 4 : 0, at: moment(key), view, ...(moves && { tick: () => undefined }) }) as unknown as Model;

/** A promise settled by hand. */
function later<T>() {
  let ok!: (v: T) => void, no!: (e: Error) => void;
  const promise = new Promise<T>((a, b) => ((ok = a), (no = b)));
  return { promise, ok, no };
}
/** Whatever was promised has been heard. */
const heard = () => new Promise((r) => setTimeout(r, 0));

let frames: Map<number, FrameRequestCallback>, clock: number;
/** Lets every frame asked for so far happen, `ms` after the last. */
function frame(ms = 16) {
  clock += ms;
  const now = [...frames.values()];
  frames.clear();
  for (const f of now) f(clock);
}
/** A look that notes what it is asked to draw. */
function fakeLook() {
  const drawn: { model: Model; yaw: number; pitch: number; seconds: number }[] = [];
  const look = { lost: false, dispose: vi.fn(), draw: (m: Model, yaw: number, pitch: number, seconds: number) => void drawn.push({ model: m, yaw, pitch, seconds }) };
  return { drawn, look, as: look as unknown as ModelLook };
}
/** A plate that shows `m` live, one frame in. */
async function live(m: Model, key = A) {
  const l = fakeLook(), plate = new LivePlate({ load: () => Promise.resolve(m), look: () => Promise.resolve(l.as) });
  plate.show(key, 'an ant');
  await heard();
  frame();
  return { plate, ...l };
}
const still = (p: LivePlate) => p.el.querySelector('img')!, canvas = (p: LivePlate) => p.el.querySelector('canvas')!;
const point = (p: LivePlate, type: string, x: number, at: number, y = 0, pointerType = 'mouse') => {
  const e = new PointerEvent(type, { clientX: x, clientY: y, pointerId: 1, pointerType, button: 0, bubbles: true });
  Object.defineProperty(e, 'timeStamp', { value: at });
  p.el.dispatchEvent(e);
};

beforeEach(() => {
  frames = new Map();
  clock = 1000;
  let n = 0;
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => (frames.set(++n, f), n));
  vi.stubGlobal('cancelAnimationFrame', (id: number) => void frames.delete(id));
  HTMLCanvasElement.prototype.getContext = (() => ({})) as never; // happy-dom has no canvas
  vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(false); // a still comes when a test says so
  prefs.set({ ...DEFAULT_PREFS, motion: 'full' });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('a plate that comes alive', () => {
  it('shows the still first, then the model in its place', async () => {
    const m = model(A), got = later<Model>(), l = fakeLook();
    const plate = new LivePlate({ load: () => got.promise, look: () => Promise.resolve(l.as) });
    plate.show(A, 'an ant');
    await heard();
    expect(plate.state).toBe('still');
    expect(plate.el.getAttribute('aria-label')).toBe('an ant');
    expect(still(plate).src).toContain(`cast/${A}.webp`);
    expect([still(plate).hidden, canvas(plate).hidden]).toEqual([false, true]);
    expect(frames.size).toBe(0);

    got.ok(m);
    await heard();
    expect(plate.state).toBe('still'); // until it is drawn
    frame();
    expect(plate.state).toBe('live');
    expect([still(plate).hidden, canvas(plate).hidden]).toEqual([true, false]);
    expect(l.drawn).toEqual([{ model: m, yaw: view.yaw, pitch: view.pitch, seconds: moment(A) }]);
    frame(16);
    expect(l.drawn[1]!.seconds).toBeCloseTo(moment(A) + 0.016);
  });

  it('does not draw a model that arrives after another was asked for', async () => {
    const a = later<Model>(), got = later<Model>(), l = fakeLook(), b = model(B);
    const plate = new LivePlate({ load: (k) => (k === A ? a : got).promise, look: () => Promise.resolve(l.as) });
    plate.show(A, 'an ant');
    plate.show(B, 'an angler');
    a.ok(model(A));
    await heard();
    frame();
    expect(l.drawn).toEqual([]);
    expect(plate.state).toBe('still');
    got.ok(b);
    await heard();
    frame();
    expect(l.drawn.map((d) => d.model)).toEqual([b]);
  });

  it('does not draw after dispose', async () => {
    const got = later<Model>(), l = fakeLook();
    const plate = new LivePlate({ load: () => got.promise, look: () => Promise.resolve(l.as) });
    plate.show(A, 'an ant');
    await heard();
    plate.dispose();
    got.ok(model(A));
    await heard();
    expect(frames.size).toBe(0);
    expect(l.drawn).toEqual([]);
    expect(l.look.dispose).toHaveBeenCalledOnce();

    const playing = await live(model(A)); // and one that was moving stops
    expect(frames.size).toBe(1);
    playing.plate.dispose();
    expect(frames.size).toBe(0);
  });

  it.each(['the file', 'WebGL'])('keeps the still when %s fails, and says so once', async (what) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined), l = fakeLook(), no = () => Promise.reject(new Missing('file', `no ${what}`));
    const plate = new LivePlate(what === 'WebGL' ? { load: () => Promise.resolve(model(A)), look: no } : { load: no, look: () => Promise.resolve(l.as) });
    for (let n = 0; n < 2; n++) {
      plate.show(A, 'an ant');
      await heard();
      expect(frames.size).toBe(0);
      expect(plate.state).toBe('still');
      expect(still(plate).hidden).toBe(false);
    }
    expect(warn).toHaveBeenCalledOnce();
    expect(String(warn.mock.calls[0])).toContain(`no ${what}`);
  });

  it.each(['load', 'look'] as const)('does not take a fault in %s for a file that did not come', async (where) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined), thrown = vi.fn(), fault = new TypeError('a bug'), l = fakeLook();
    vi.stubGlobal('reportError', thrown); // what makes an error an uncaught one
    const plate = new LivePlate({ load: () => Promise.resolve(model(A)), look: () => Promise.resolve(l.as), [where]: () => Promise.reject(fault) });
    plate.show(A, 'an ant');
    await heard();
    expect(thrown.mock.calls).toEqual([[fault]]);
    expect(warn).not.toHaveBeenCalled();
    expect(plate.state).toBe('still');
  });

  it('does not take a bug in what draws them, as it starts, for a file that did not come', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined), thrown = vi.fn();
    vi.stubGlobal('reportError', thrown);
    vi.stubGlobal('fetch', () => Promise.resolve(new Response('', { status: 503 })));
    vi.doMock('#src/render/models/look', () => {
      throw new Error('a bug as it starts');
    });
    new LivePlate().show(A, 'an ant');
    await vi.waitFor(() => expect(thrown).toHaveBeenCalledOnce());
    vi.doUnmock('#src/render/models/look');
    expect(String((thrown.mock.calls[0]![0] as Error).cause)).toContain('a bug as it starts'); // vitest's own error is around it
    expect(warn.mock.calls.join()).not.toContain('what draws them');
  });

  it('hears of a fault even when a file is missing too', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined), thrown = vi.fn(), fault = new TypeError('a bug');
    vi.stubGlobal('reportError', thrown);
    new LivePlate({ load: () => Promise.reject(new Missing('file', 'no file')), look: () => Promise.reject(fault) }).show(A, 'an ant');
    await heard();
    expect(thrown.mock.calls).toEqual([[fault]]);
    expect(warn).toHaveBeenCalledOnce();
  });

  it('keeps the still, and says so, where there is no 2D canvas', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    HTMLCanvasElement.prototype.getContext = (() => null) as never;
    const { plate, drawn } = await live(model(A));
    expect(plate.state).toBe('still');
    expect(drawn).toEqual([]);
    expect(warn).toHaveBeenCalledOnce();
  });

  it('shows nothing more once it is disposed of', () => {
    const plate = new LivePlate({ load: () => new Promise(() => undefined), look: () => new Promise(() => undefined) });
    plate.dispose();
    expect(() => plate.show(A, 'an ant')).toThrow('disposed');
  });

  it("lays the still's part of the canvas exactly over the still, for every key", () => {
    const plate = new LivePlate({ load: () => new Promise(() => undefined), look: () => new Promise(() => undefined) }), at = (e: HTMLElement) => [parseFloat(e.style.left), parseFloat(e.style.top)] as const;
    plate.fit(300, 240);
    const off = Object.entries(castPlates).filter(([key, [w, h, x, y]]) => {
      plate.show(key, key);
      const [cx, cy] = at(canvas(plate)), [sx, sy] = at(still(plate));
      // ModelLook draws the 150 x 120 picture in the middle of the canvas, and the still was cut from that picture at x, y
      const px = cx + (size.canvas.w - size.picture.w) / 2 + x!, py = cy + (size.canvas.h - size.picture.h) / 2 + y!;
      return sx !== px || sy !== py || parseFloat(still(plate).style.width) !== w || parseFloat(still(plate).style.height) !== h || canvas(plate).parentElement !== still(plate).parentElement;
    });
    expect(off.map(([k]) => k)).toEqual([]);
    expect([canvas(plate).width, canvas(plate).height, canvas(plate).style.width]).toEqual([size.canvas.w, size.canvas.h, '']);
  });

  // Checked on a graphics chip (2026-12-26): the model was built before the still had been painted, up to 260 ms after the lift.
  it('has the still painted before the model is built and what draws it is made', async () => {
    const l = fakeLook(), did: string[] = [];
    const plate = new LivePlate({
      load: async (_, shown) => (await shown, did.push('built'), model(A)),
      look: async (shown) => (await shown, did.push('made'), l.as),
    });
    plate.show(A, 'an ant');
    still(plate).dispatchEvent(new Event('load'));
    await heard();
    expect(did).toEqual([]); // here, and not yet painted
    frame();
    expect(did).toEqual([]);
    await heard();
    await heard(); // after the frame
    expect(did.sort()).toEqual(['built', 'made']);
  });

  it('builds the model of a still that did not come, too', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const built = vi.fn(), plate = new LivePlate({ load: async (_, shown) => (await shown, built(), model(A)), look: () => Promise.resolve(fakeLook().as) });
    plate.show(A, 'an ant');
    still(plate).dispatchEvent(new Event('error'));
    await heard();
    frame();
    await heard();
    await heard();
    expect(built).toHaveBeenCalledOnce();
  });

  it('goes back to the still when the context is lost', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { plate, look, drawn } = await live(model(A));
    look.lost = true;
    frame();
    expect(plate.state).toBe('still');
    expect([still(plate).hidden, canvas(plate).hidden]).toEqual([false, true]);
    expect(drawn).toHaveLength(1);
    expect(frames.size).toBe(0);
    expect(warn).toHaveBeenCalledOnce();
  });

  // Bug (final review, 2026-12-26): a loss behind something motionless was noticed only by the next card, which stayed a still.
  it('comes alive again on the next card after a context was lost while nothing moved', async () => {
    const looks = [fakeLook(), fakeLook()], made = vi.fn(() => Promise.resolve(looks[made.mock.calls.length - 1]!.as));
    const plate = new LivePlate({ load: (k) => Promise.resolve(model(k as typeof A, false)), look: made });
    plate.show(A, 'an ant');
    await heard();
    frame();
    looks[0]!.look.lost = true;
    plate.show(B, 'an angler');
    await heard();
    frame();
    expect(plate.state).toBe('live');
    expect(looks[1]!.drawn).toHaveLength(1);
    expect(looks[0]!.look.dispose).toHaveBeenCalledOnce();
  });

  it('asks for no frames for a model whose tick can never move it', async () => {
    const { plate, drawn } = await live({ ...model(A), still: true });
    expect(plate.state).toBe('live');
    expect(frames.size).toBe(0);
    plate.turn(0.2);
    frame();
    expect(drawn).toHaveLength(2);
    expect(frames.size).toBe(0);
  });

  it('asks for no frames when nothing moves', async () => {
    const { plate, drawn } = await live(model(A, false));
    expect(plate.state).toBe('live');
    expect(frames.size).toBe(0);
    plate.turn(0.2);
    expect(frames.size).toBe(1);
    frame();
    expect(frames.size).toBe(0);
    expect(drawn).toHaveLength(2);
  });

  it('says how much room it needs before the model is here, and its box is that large', () => {
    vi.stubGlobal('devicePixelRatio', 2);
    const plate = new LivePlate({ load: () => new Promise(() => undefined), look: () => new Promise(() => undefined) });
    plate.fit(300, 240);
    plate.show(A, 'an ant');
    const { w, h } = plate.room, [sw, sh] = castPlates[A] as [number, number];
    expect(w).toBeGreaterThanOrEqual(sw);
    expect(h).toBeGreaterThanOrEqual(sh);
    const k = parseFloat(plate.el.style.width) / w;
    expect(k * 2).toBe(Math.floor(Math.min(300 / w, 240 / h) * 2)); // each pixel a whole number of the screen's
    expect(parseFloat(plate.el.style.height)).toBeCloseTo(h * k);
    const stage = canvas(plate).parentElement!.style; // reaches beyond by as much above as below
    expect(plate.room.tilted).toBeGreaterThan(h);
    expect(parseFloat(stage.top)).toBeCloseTo((-(plate.room.tilted - h) / 2) * k);
    expect([parseFloat(stage.width), parseFloat(stage.height)]).toEqual([w, plate.room.tilted]);
  });

  it("holds the still's moment under reduced motion, and still turns", async () => {
    prefs.set({ ...DEFAULT_PREFS, motion: 'reduced' });
    const { plate, drawn } = await live(model(A));
    expect(frames.size).toBe(0);
    plate.turn(0.5);
    frame(500);
    expect(frames.size).toBe(0);
    expect(drawn.map((d) => d.seconds)).toEqual([moment(A), moment(A)]);
    expect(drawn[1]!.yaw).toBeCloseTo(view.yaw - 0.5); // the eye goes left round it: it turns to the right
  });
});

// Checked on a graphics chip (2026-12-26): two creatures took 45 ms a picture and brought the game down to 20 frames a second.
describe('a model that is dear to draw', () => {
  /** Live, each step of its motion taking `ms`, `first` the first time; `dear` counts the steps. */
  async function costing(ms: number, first = ms) {
    let now = 0, posed: number | null = null;
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    const l = fakeLook(), draw = l.look.draw;
    l.look.draw = (m, yaw, pitch, seconds) => {
      if (seconds !== posed) now += posed === null ? first : ms;
      posed = seconds;
      draw(m, yaw, pitch, seconds);
    };
    const m = model(A), plate = new LivePlate({ load: () => Promise.resolve(m), look: () => Promise.resolve(l.as) });
    plate.show(A, 'an ant');
    await heard();
    frame();
    return { plate, ...l, moments: () => new Set(l.drawn.map((d) => d.seconds)).size };
  }
  const run = (n: number) => { for (let i = 0; i < n; i++) frame(); };

  it('moves less often the dearer it is, and as fast as ever', async () => {
    const seen: number[] = [];
    for (const ms of [20, 45, 150]) {
      const { drawn, moments, plate } = await costing(ms);
      run(250); // 4 s
      seen.push(moments());
      expect(moments() * ms, `${ms} ms`).toBeLessThan(4000 / 4); // a quarter of the time at most
      expect(moments(), `${ms} ms`).toBeGreaterThan(2); // and it does move
      expect(drawn).toHaveLength(moments()); // nothing is drawn twice over
      expect(drawn.at(-1)!.seconds).toBeGreaterThan(moment(A) + 2.5); // it is where its time is, not where its pictures are
      plate.dispose();
    }
    expect([...seen].sort((a, b) => b - a)).toEqual(seen);
  });

  it('is drawn every frame when it is an ordinary one, whatever its first picture took', async () => {
    const { moments } = await costing(11, 140);
    run(60);
    expect(moments()).toBe(61);
  });

  it('is not held back by one picture that took long', async () => {
    const { drawn, look, moments } = await costing(4), draw = look.draw;
    run(10);
    look.draw = (m, yaw, pitch, seconds) => {
      draw(m, yaw, pitch, seconds); // as dear as before, and then something else had the machine
      vi.mocked(performance.now).mockReturnValueOnce(1e6);
      look.draw = draw;
    };
    const before = moments();
    run(20);
    expect(moments()).toBe(before + 20);
    expect(drawn.length).toBe(moments());
  });

  it('never stands still for much over a second, however busy the machine is', async () => {
    const { moments } = await costing(600);
    run(4); // two steps that long, one after the other: it rests from here on
    const before = moments();
    run(105); // 1.7 s: the step itself, and a second
    expect(moments()).toBeGreaterThan(before);
  });

  it('does not hold its first picture against it', async () => {
    const { moments } = await costing(20, 140);
    run(1); // its first step: with no other to go by, it is not dear yet
    const before = moments();
    run(1);
    expect(moments()).toBe(before + 1);
  });

  it('still turns every frame, at the moment it stands at', async () => {
    const { plate, drawn, moments } = await costing(45);
    run(3);
    const pictures = drawn.length, steps = moments();
    for (let n = 0; n < 12; n++) {
      plate.turn(0.05);
      frame();
    }
    expect(drawn.length - pictures).toBe(12);
    expect(moments() - steps).toBeLessThanOrEqual(1);
  });
});

/** Owner, 2026-12-26: if one creature's drawing fails, the game carries on with its flat picture. One that failed is not tried again: each case has a key of its own. */
describe('a creature whose drawing fails', () => {
  const fault = new TypeError('a bug in the drawing');
  /** A plate as the shipped game has it, with a fault in one place for one key only. */
  function shipped(where: 'load' | 'build' | 'draw', bad: string, strict = false) {
    const looks: ReturnType<typeof fakeLook>[] = [], load = vi.fn(async (k: string, shown: Promise<void>) => {
      if (k === bad && where === 'load') throw fault;
      void shown;
      if (k === bad && where === 'build') throw fault;
      return { ...model(k as typeof A), key: k } as Model;
    });
    const look = () => {
      const l = fakeLook(), draw = l.look.draw;
      looks.push(l);
      l.look.draw = (m, ...rest) => {
        if (where === 'draw' && (m as Model & { key: string }).key === bad) throw fault;
        draw(m, ...rest);
      };
      return Promise.resolve(l.as);
    };
    return { plate: new LivePlate({ load, look }, strict), load, looks };
  }
  const uncaught = () => {
    const thrown = vi.fn();
    vi.stubGlobal('reportError', thrown);
    return thrown;
  };

  it.each([['load', 'blobfish-runtime'], ['build', 'blobfish-linker'], ['draw', 'golem-firmware']] as const)('keeps its still when it fails to %s, tells the log, and is not tried again; the others come alive', async (where, bad) => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined), thrown = uncaught(), { plate, load } = shipped(where, bad), good = 'leshy-runtime';
    for (let n = 0; n < 2; n++) {
      plate.show(bad, 'it');
      await heard();
      expect(() => frame()).not.toThrow();
      expect(plate.state).toBe('still');
      expect([still(plate).hidden, canvas(plate).hidden]).toEqual([false, true]);
      expect(frames.size).toBe(0);
    }
    expect(error.mock.calls).toEqual([[fault]]);
    expect(load.mock.calls.filter(([k]) => k === bad)).toHaveLength(1);
    expect(thrown).not.toHaveBeenCalled();

    plate.show(good, 'another');
    await heard();
    frame();
    expect(plate.state).toBe('live');
    plate.dispose();
    const { plate: next, load: again } = shipped(where, bad); // the catalog closed and opened again
    next.show(bad, 'it');
    await heard();
    expect(again).not.toHaveBeenCalled();
    next.dispose();
  });

  it('goes back to the still when it fails in the middle of its motion', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined), { plate, looks } = shipped('draw', 'nobody');
    plate.show('dormouse-kernel', 'it');
    await heard();
    frame();
    expect(plate.state).toBe('live');
    looks[0]!.look.draw = () => {
      throw fault;
    };
    expect(() => frame()).not.toThrow();
    expect([plate.state, still(plate).hidden, canvas(plate).hidden, frames.size]).toEqual(['still', false, true, 0]);
    await heard();
    expect(looks[0]!.look.dispose).toHaveBeenCalledOnce(); // whatever state it was left in
    expect(error.mock.calls).toEqual([[fault]]);
  });

  it('blames no creature for a context that was taken in the middle of a drawing', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined), { plate, looks, load } = shipped('draw', 'nobody', true);
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    plate.show('tortoise-firmware', 'it');
    await heard();
    frame();
    looks[0]!.look.draw = () => {
      looks[0]!.look.lost = true;
      throw fault;
    };
    expect(() => frame()).not.toThrow();
    expect([plate.state, error.mock.calls]).toEqual(['still', []]);
    plate.show('tortoise-firmware', 'it');
    await heard();
    frame();
    expect([plate.state, load.mock.calls.length]).toEqual(['live', 2]);
  });

  it('fails loudly in tests and in the debug build', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined), thrown = uncaught();
    for (const where of ['load', 'build'] as const) shipped(where, 'heisenbug-runtime', true).plate.show('heisenbug-runtime', 'it');
    await heard();
    expect(thrown.mock.calls).toEqual([[fault], [fault]]);
    const { plate } = shipped('draw', 'heisenbug-runtime', true);
    plate.show('heisenbug-runtime', 'it');
    await heard();
    expect(() => frame()).toThrow(fault);
    expect(error).not.toHaveBeenCalled();
  });
});

describe('turning it by hand', () => {
  const turned = (drawn: { yaw: number }[]) => view.yaw - drawn.at(-1)!.yaw;

  it('turns one radian for 100 pixels, then runs on for half a second', async () => {
    const { plate, drawn } = await live(model(A, false));
    point(plate, 'pointerdown', 0, 0);
    for (let n = 1; n <= 10; n++) point(plate, 'pointermove', n * 10, n * 16);
    frame();
    expect(turned(drawn)).toBeCloseTo(1);
    point(plate, 'pointerup', 100, 160);
    for (let n = 0; n < 40; n++) frame();
    expect(turned(drawn)).toBeCloseTo(1 + (6.25 * 0.5) / 2); // from 6.25 radians a second evenly down to none
    expect(frames.size).toBe(0);
  });

  it('stays where it is let go of when the finger had stopped, and under reduced motion', async () => {
    for (const [motion, wait] of [['full', 200], ['reduced', 0]] as const) {
      prefs.set({ ...DEFAULT_PREFS, motion });
      const { plate, drawn } = await live(model(A, false));
      point(plate, 'pointerdown', 0, 0);
      point(plate, 'pointermove', 50, 40);
      point(plate, 'pointerup', 50, 40 + wait);
      for (let n = 0; n < 5; n++) frame();
      expect(turned(drawn), motion).toBeCloseTo(0.5);
    }
  });

  it('tilts under a mouse, up to where it may, and not under a finger', async () => {
    const { plate, drawn } = await live(model(A, false));
    const drag = (type: string, y: number) => {
      point(plate, 'pointerdown', 0, 0, 0, type);
      point(plate, 'pointermove', 10, 10, y, type);
      point(plate, 'pointerup', 10, 500, y, type); // it had stopped: no running on
      frame();
      return drawn.at(-1)!.pitch;
    };
    expect(drag('mouse', 30)).toBeCloseTo(view.pitch + 0.3); // down: more from above
    expect(drag('touch', 30)).toBeCloseTo(view.pitch + 0.3);
    expect(drag('mouse', 900)).toBe(size.tilt.to);
    expect(drag('mouse', -20)).toBeCloseTo(size.tilt.to - 0.2); // it had not gone further than it showed
    expect(drag('mouse', -900)).toBe(size.tilt.from);
    expect(turned(drawn)).toBeCloseTo(0.5);
  });

  it('runs on both ways, stops at the end of its tilt, and faces the front in both', async () => {
    const { plate, drawn } = await live(model(A, false));
    point(plate, 'pointerdown', 0, 0, 0);
    for (let n = 1; n <= 10; n++) point(plate, 'pointermove', n * 5, n * 10, n * 5);
    point(plate, 'pointerup', 50, 100, 50);
    for (let n = 0; n < 40; n++) frame();
    expect(turned(drawn)).toBeCloseTo(0.5 + (5 * 0.5) / 2);
    expect(drawn.at(-1)!.pitch).toBe(size.tilt.to);
    plate.face();
    for (let n = 0; n < 40; n++) frame();
    expect(turned(drawn)).toBeCloseTo(0);
    expect(drawn.at(-1)!.pitch).toBeCloseTo(view.pitch);
    expect(frames.size).toBe(0);
  });

  // Bug (review, 2026-12-25): a press whose end the plate never heard held on, and the next one was measured from its start.
  it('lets go of a press that ends elsewhere, and of a stale one for a new one', async () => {
    const { plate, drawn } = await live(model(A, false));
    document.body.append(plate.el);
    point(plate, 'pointerdown', 2, 0);
    document.body.dispatchEvent(new PointerEvent('pointerup', { clientX: 500, pointerId: 1, pointerType: 'mouse', isPrimary: true, bubbles: true }));
    point(plate, 'pointermove', 150, 100); // only passing over
    expect(frames.size).toBe(0);
    point(plate, 'pointerdown', 2, 200); // its end is never heard at all
    point(plate, 'pointerdown', 150, 900);
    point(plate, 'pointermove', 160, 910);
    point(plate, 'pointerup', 160, 1500);
    frame();
    expect(turned(drawn)).toBeCloseTo(0.1);
    plate.el.remove();
  });

  it('leaves nothing listening for the end of a press once it is disposed of', async () => {
    const still = listeningOnWindow('pointerup', 'pointercancel'), { plate } = await live(model(A, false));
    point(plate, 'pointerdown', 0, 0);
    expect(still.size).toBe(2);
    plate.dispose();
    expect([...still]).toEqual([]);
  });

  it('lets go when the pointer is taken from it', async () => {
    const { plate, drawn } = await live(model(A, false));
    point(plate, 'pointerdown', 0, 0);
    point(plate, 'lostpointercapture', 0, 10);
    point(plate, 'pointermove', 50, 20);
    frame();
    expect(drawn).toHaveLength(1);
    point(plate, 'pointerdown', 0, 30); // and can be taken hold of again
    point(plate, 'pointermove', 50, 40);
    frame();
    expect(turned(drawn)).toBeCloseTo(0.5);
  });

  it('faces the front again on a double tap, the short way round', async () => {
    const { plate, drawn } = await live(model(A, false));
    plate.turn(Math.PI * 2 - 0.4);
    for (const at of [1000, 1200]) {
      point(plate, 'pointerdown', 5, at);
      point(plate, 'pointerup', 5, at + 40);
    }
    frame();
    frame();
    expect(turned(drawn)).toBeGreaterThan(-0.41);
    expect(turned(drawn)).toBeLessThan(0);
    for (let n = 0; n < 40; n++) frame();
    expect(turned(drawn)).toBeCloseTo(0);
    expect(frames.size).toBe(0);
  });

  it('turns and tilts 15 degrees on the arrow keys, and leaves them alone while it is a still', async () => {
    const { plate, drawn } = await live(model(A, false));
    const press = (key: string) => plate.el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    expect(press('ArrowRight')).toBe(false); // taken: the page does not turn too
    frame();
    expect(turned(drawn)).toBeCloseTo(Math.PI / 12);
    press('ArrowLeft');
    press('ArrowLeft');
    frame();
    expect(turned(drawn)).toBeCloseTo(-Math.PI / 12);
    expect(press('ArrowDown')).toBe(false);
    frame();
    expect(drawn.at(-1)!.pitch).toBeCloseTo(view.pitch + Math.PI / 12);
    press('ArrowUp');
    press('ArrowUp');
    frame();
    expect(drawn.at(-1)!.pitch).toBeCloseTo(view.pitch - Math.PI / 12);
    plate.show(null, '');
    expect(press('ArrowRight')).toBe(true);
    expect(plate.el.hidden).toBe(true);
  });
});
