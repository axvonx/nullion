// @vitest-environment happy-dom
import { existsSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import rooms from '../render/world3d/rooms.json';
import { layersFor } from '../core/modes';
import { layoutWord } from '../ui/wordmark';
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
    (s as unknown as { drawing: Drawing }).drawing.canvas.width = 480;
    (s as unknown as { lettered: boolean }).lettered = true;
    vi.spyOn(progress, 'left').mockReturnValue(left);
    vi.spyOn(progress, 'tick').mockReturnValue(left);
    vi.spyOn(progress, 'through').mockReturnValue(0.5);
    return s;
  };
  beforeEach(() => {
    frames = [];
    now = 1000;
    pictures = { advance: () => true, paint: () => undefined, finished: false, broken: false };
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
