// @vitest-environment happy-dom
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import rooms from '#src/render/world3d/rooms.json';
import { layersFor } from '#src/core/modes';
import { layoutWord } from '#src/ui/wordmark';
import { sceneGrid } from '#src/render/cursor-geom';
import type { Framing } from '#src/render/world3d/files';
import { cornerOf, DRAWN, drawnScale, leanOf, pictureFor } from '#src/render/world3d/picture';
import from from './drawn-from.json';
import { Drawing } from './drawing';
import { Letters } from './letters';
import { Progress, progress } from './progress';
import { LoadingScreen } from './screen';
import { skipText, timeLeft } from './words';

/** No canvas in happy-dom: a context that takes everything and hands out blank pictures. */
function context(this: HTMLCanvasElement) {
  const blank = (a: number, b: number, w = a, h = b) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h });
  return new Proxy({}, { get: (_, k) => (k === 'canvas' ? this : k === 'getImageData' || k === 'createImageData' ? blank : () => undefined), set: () => true });
}
beforeEach(() => void vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(context as never));
afterEach(() => vi.restoreAllMocks());

describe('the drawings', () => {
  it('are of the rooms as they look now (node scripts/loading/bake.mjs, after a room with a drawing got new stills)', () => {
    for (const [id, stills] of Object.entries(from)) {
      expect(rooms.stills[id as keyof typeof rooms.stills], id).toEqual(stills);
      for (const shape of ['wide', 'phone']) for (const k of ['map', 'clay', 'flat', 'light']) expect(existsSync(`public/loading/${id}-${shape}-${k}.webp`), `${id}-${shape}-${k}`).toBe(true);
    }
  });
});

it('there is a drawing of every room a saved run of Endless can stand in', () => {
  expect(layersFor('endless').map((l) => l.id).filter((id) => !(id in from))).toEqual([]);
});

describe('a drawing lies on the finished room', () => {
  const SCREENS: Record<string, [w: number, h: number, dpr: number]> = {
    'a phone': [412, 915, 2.625],
    'a phone with its browser around the page': [390, 664, 3],
    'a small phone': [360, 560, 3],
    'a long phone': [384, 940, 2.8],
    'an upright tablet': [820, 1106, 2],
    'a tablet hardly higher than wide': [900, 1000, 2],
    'a tablet on its side': [1180, 820, 2],
    'a laptop': [1440, 900, 2],
    'a wide monitor': [3440, 1440, 1],
  };
  const at = ([w, h, dpr]: [number, number, number], held = 0) => {
    const { W, H } = sceneGrid(w, h, dpr);
    return { W, H, pic: pictureFor(W, H, held) };
  };
  /** A drawing with one thing in it, 5 x 5 with (`X`, `Y`) in its middle, as `map` pictures hold it. */
  const one = (framing: Framing, X: number, Y: number) => {
    const { w, h } = DRAWN[framing];
    const data = new Uint8ClampedArray(w * h * 4);
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) data[((Math.floor(Y) + y) * w + Math.floor(X) + x) * 4] = 7;
    vi.spyOn(Image.prototype, 'decode' as never).mockReturnValue(new Promise(() => undefined) as never);
    const d = new Drawing('application', framing);
    Object.assign(d as object, { map: { width: w, height: h, data }, there: true });
    return d;
  };
  type Things = { things: { id: number; px: number[]; left: number; top: number; wide: number; high: number }[]; across: { at: number }[]; down: { at: number }[] };

  it.each(Object.entries(SCREENS))('on %s, whole and where the room\'s camera has it', (_, screen) => {
    const { W, H, pic } = at(screen);
    const { cx, cy } = DRAWN[pic.framing];
    for (const id of ['application', 'userspace'] as const) for (const [dx, dy] of [[0, 0], [-60, -40], [50, 70]] as const) {
      const corner = cornerOf(pic, W, H, leanOf(id));
      const d = one(pic.framing, cx + dx, cy + dy);
      expect(d.fit(pic, W, H, corner)).toBe(true);
      const { things, across, down } = d as unknown as Things;
      expect([across, down].flatMap((l) => l.filter((s) => s.at < 0)), 'nothing of the screen is left out').toEqual([]);
      // the camera: the middle of the shot in the middle of the view, everything else at one scale both ways
      const k = pic.framing === 'phone' ? Math.min(pic.w / 195, pic.view / 312) : pic.w / 480;
      const t = things.find((q) => q.id === 7)!;
      expect(Math.abs(t.left + t.wide / 2 - (corner.x + pic.w / 2 + dx * k))).toBeLessThan(1.5);
      expect(Math.abs(t.top + t.high / 2 - (corner.y + pic.view / 2 + dy * k))).toBeLessThan(1.5);
      expect(Math.abs(t.wide - t.high), 'not stretched').toBeLessThanOrEqual(1);
      expect(d.fit(pic, W, H, corner), 'made once for a screen').toBe(false);
    }
  });

  it('by the numbers the upright shot is framed with (phone.js)', () => {
    const shot = readFileSync(`public/world/${readdirSync('public/world').find((f) => /^phone\..*\.js$/.test(f))}`, 'utf8');
    expect(shot).toContain('REF={w:195,h:312}');
    expect(shot).toContain('k=Math.min(w/REF.w,hf/REF.h)');
    expect(drawnScale({ framing: 'phone', w: 195, h: 500, view: 156 })).toBe(0.5);
  });

  it('and on the still picture where a machine only gets those', () => {
    // StillRoom.paint: as wide as the screen, the approved view's middle in the middle of the view
    for (const [w, h, dpr] of [SCREENS['a phone with its browser around the page']!, SCREENS['an upright tablet']!]) {
      const { W, H, pic } = at([w, h, dpr]);
      const d = one('phone', DRAWN.phone.cx - 60, DRAWN.phone.cy - 40);
      expect(d.fit(pic, W, H, { x: 0, y: 0 }, true)).toBe(true);
      const t = (d as unknown as Things).things.find((q) => q.id === 7)!;
      expect(Math.abs(t.left + t.wide / 2 - (pic.w / 2 - (60 * pic.w) / 195))).toBeLessThan(1.5);
      expect(Math.abs(t.top + t.high / 2 - (pic.view / 2 - (40 * pic.w) / 195))).toBeLessThan(1.5);
    }
  });

  it('from pictures as large as they are said to be', () => {
    for (const id of Object.keys(from)) for (const shape of ['wide', 'phone'] as const) {
      const b = readFileSync(`public/loading/${id}-${shape}-map.webp`); // lossless: 14 bits each, less one, after the signature
      expect(b.subarray(12, 16).toString(), id).toBe('VP8L');
      const bits = b.readUInt32LE(21);
      expect({ w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 }, `${id}-${shape}`).toEqual({ w: DRAWN[shape].w, h: DRAWN[shape].h });
    }
  });

  it('and keeps what is drawn when the page changes its size', () => {
    const { W, H, pic } = at(SCREENS['a phone']!);
    const d = one('phone', 192, 182);
    d.fit(pic, W, H, cornerOf(pic, W, H, 0));
    const done = () => (d as unknown as { things: { id: number; done: number[] }[] }).things.find((t) => t.id === 7)!.done[0];
    for (let i = 0; i < 100; i++) d.advance([1, 0, 0, 0], 100, false);
    expect(done()).toBe(1);
    const less = at([412, 700, 2.625], pic.h);
    expect(less.pic).toEqual(pic); // the page got lower: the picture stays, its bottom is cut
    expect(d.fit(less.pic, less.W, less.H, cornerOf(less.pic, less.W, less.H, 0))).toBe(true);
    expect(done()).toBe(1);
    const side = at([915, 412, 2.625]);
    expect(d.fit(side.pic, side.W, side.H, cornerOf(side.pic, side.W, side.H, 0)), 'the other shape has drawings of its own').toBe(false);
  });
});

describe('the time left', () => {
  it('is said in signs the name\'s font has, at every length', () => {
    for (let ms = 0; ms < 200_000; ms += 250) expect(() => layoutWord(timeLeft(ms))).not.toThrow();
    expect(timeLeft(undefined)).toBe('');
    expect([200, 1400, 3100, 34_000, 90_000].map(timeLeft)).toEqual(['About 1 second', 'About 1 second', 'About 3 seconds', 'About 35 seconds', 'Over a minute']);
  });
  it('is not guessed before the load has shown its pace, then follows it down to nothing', () => {
    let now = 0;
    const p = new Progress(() => now);
    p.begin('application', 500_000);
    expect(p.tick(16)).toBeUndefined();
    let before = Infinity;
    const said: number[] = [];
    for (; now < 3000; now += 50) {
      p.part('game', Math.min(1, now / 1000));
      if (now >= 1000) p.part('words', Math.min(1, (now - 1000) / 1000));
      const left = p.tick(50);
      if (left !== undefined) said.push(left);
    }
    expect(said.length).toBeGreaterThan(20);
    for (const v of said) {
      expect(v).toBeLessThan(before * 1.6 + 1501); // it owns up to being far out, and never creeps up
      before = v;
    }
    let share = 0;
    for (let i = 0; i < 100; i++) {
      now += 50;
      p.tick(50);
      expect(p.through()).toBeGreaterThanOrEqual(share);
      share = p.through();
    }
    expect(share).toBeLessThanOrEqual(1);
  });
});

describe("the name's letters", () => {
  const run = (share: (t: number) => number, ms: number, still = false) => {
    const l = new Letters();
    l.size(75, 60);
    let t = 1000;
    for (; t < 1000 + ms; t += 16) l.draw(t, share(t - 1000), 7, 30, still);
    return l;
  };
  it('are never all down before everything is loaded, however long that takes', () => {
    expect(run(() => 0.9999, 20_000).landed).toBe(false);
  });
  it('are all down soon after it is, with or without the ones before', () => {
    expect(run(() => 1, 1500).landed).toBe(true);
    expect(run((t) => Math.min(1, t / 4000), 5000).landed).toBe(true);
    expect(run(() => 1, 900, true).landed).toBe(true);
  });
});

describe('the screen', () => {
  let frames: FrameRequestCallback[];
  let now: number;
  let pictures: Partial<Drawing>;
  const step = (ms: number) => {
    for (let t = 0; t < ms; t += 16) {
      now += 16;
      for (const f of frames.splice(0)) f(now);
    }
  };
  const el = () => document.querySelector('.loading');
  /** A screen with `left` ms to go whose drawing is as `pictures` says. */
  const open = (left: number) => {
    const s = new LoadingScreen();
    s.start('application', 1, 'title');
    Object.assign((s as unknown as { drawing: Drawing }).drawing, pictures);
    (s as unknown as { drawing: Drawing }).drawing.there = true;
    (s as unknown as { lettered: boolean }).lettered = true;
    vi.spyOn(progress, 'left').mockReturnValue(left);
    vi.spyOn(progress, 'tick').mockReturnValue(left);
    vi.spyOn(progress, 'through').mockReturnValue(0.5);
    return s;
  };
  beforeEach(() => {
    frames = [];
    now = 1000;
    pictures = { advance: () => true, paint: () => undefined, fit: () => false, finished: false, broken: false };
    document.querySelectorAll('.loading, .ld-late').forEach((e) => e.remove());
    vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => frames.push(f));
    vi.stubGlobal('cancelAnimationFrame', () => void (frames.length = 0));
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    Object.defineProperty(document, 'fonts', { configurable: true, value: { load: async () => [] } });
    vi.spyOn(Image.prototype, 'decode' as never).mockReturnValue(new Promise(() => undefined) as never);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('does not come up for a short load, and lets the player through', () => {
    const s = open(600);
    step(500);
    expect(el()).toBeNull();
    const leave = vi.fn();
    s.ready({ stands: () => false, leave });
    expect(leave).toHaveBeenCalledWith(undefined, false);
    expect(s.room).toBe('');
  });

  it('comes up for a long one, can be skipped once the game runs, and hands over the unfinished drawing', () => {
    const s = open(5000);
    step(500);
    const b = el()!.querySelector('button')!;
    expect(b.textContent).toBe(skipText());
    b.click(); // nothing runs yet: nowhere to go
    expect(el()).not.toBeNull();
    const leave = vi.fn();
    s.ready({ stands: () => false, leave });
    expect(el()!.classList.contains('can-skip')).toBe(true);
    b.click();
    expect(leave).toHaveBeenCalledTimes(1);
    expect(leave.mock.calls[0]![0]).toBeInstanceOf(Drawing);
    step(3000);
    expect(document.querySelector('.ld-late'), 'the last letters have landed').toBeNull();
    expect(document.documentElement.classList.contains('ld-hurry')).toBe(false);
  });

  it.each(['Enter', ' ', 'Escape'])('is skipped by the key %j, which goes no further', (key) => {
    const s = open(5000);
    step(500);
    const leave = vi.fn();
    const behind = vi.fn();
    document.body.addEventListener('keydown', behind);
    s.ready({ stands: () => false, leave });
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    expect(leave).toHaveBeenCalledTimes(1);
    expect(behind).not.toHaveBeenCalled();
    document.body.removeEventListener('keydown', behind);
  });

  it("lets a player whose round is running straight in, the drawing going on in the room", () => {
    const s = open(5000);
    step(500);
    const leave = vi.fn();
    s.ready({ stands: () => false, leave }, true);
    expect(leave.mock.calls).toEqual([[expect.any(Drawing), true]]);
  });

  it('leaves by itself when the room stands and the drawing and the name are done', () => {
    const s = open(5000);
    step(500);
    let stands = false;
    const leave = vi.fn();
    s.ready({ stands: () => stands, leave });
    step(3000);
    expect(leave).not.toHaveBeenCalled();
    stands = true;
    Object.assign((s as unknown as { drawing: Drawing }).drawing, { finished: true });
    step(3000);
    expect(leave).toHaveBeenCalledWith(undefined, true);
  });

  it('takes the other drawing when the page is turned, and says how high the upright one stands', () => {
    const page = (w: number, h: number) => {
      vi.stubGlobal('innerWidth', w);
      vi.stubGlobal('innerHeight', h);
    };
    page(412, 780);
    const s = open(5000);
    const drawing = () => (s as unknown as { drawing: Drawing }).drawing;
    step(500);
    expect(drawing().framing).toBe('phone');
    const { W, H } = sceneGrid(412, 780, devicePixelRatio);
    const high = pictureFor(W, H, 0).h;
    expect(s.heldAt(W)).toBe(high);
    page(412, 600); // lower at the same width: held
    step(50);
    expect(s.heldAt(W)).toBe(high);
    expect(s.heldAt(W + 1)).toBe(0);
    page(780, 412);
    step(50);
    expect(drawing().framing).toBe('wide');
    expect(s.heldAt(sceneGrid(780, 412, devicePixelRatio).W)).toBe(0);
    s.drop();
  });

  it('never keeps the player when its pictures do not come', () => {
    // shown already: until the room stands; not shown yet: not at all
    pictures.broken = true;
    const early = vi.fn();
    const s = open(5000);
    step(500);
    expect(el()).toBeNull();
    s.ready({ stands: () => false, leave: early });
    step(100);
    expect(early).toHaveBeenCalledTimes(1);

    pictures.broken = false;
    const late = vi.fn();
    const t = open(5000);
    step(500);
    Object.assign((t as unknown as { drawing: Drawing }).drawing, { broken: true });
    t.ready({ stands: () => true, leave: late });
    step(3000);
    expect(late).toHaveBeenCalledTimes(1);
  });
});
