// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApartRoom, type Ask, type Line, type Tell } from './apart';
import { host } from './apart-host';
import { PACKED } from './files';
import { poseKey, STILL, type Nudge, type RoomHooks } from './room';

const SIZE = { w: 8, h: 6 };
const source = { ...PACKED, fetch: async () => {} };
const down = (y: number): Nudge => ({ ...STILL, y });

/** The room in the worker, made up: a picture is begun when asked, and there once `finish` is called. */
class Pretend {
  ready = false;
  warm = false;
  failed: Error | undefined;
  lost = false;
  pic = document.createElement('canvas');
  picTop = 0;
  below: { pic: HTMLCanvasElement; top: number } | undefined;
  way: unknown;
  gone = 0;
  hole: undefined;
  wake: unknown;
  cost = 7;
  weighed = false;
  seen = [{ key: 'crit-threadbot', critter: true, x: 1, y: 2, w: 3, h: 4 }];
  want = {};
  through = false;
  waited = false;
  framed = 1;
  stage: undefined;
  shownAs = { pose: poseKey(STILL), way: false };
  log: string[] = [];
  under: { top: number; pose: string; way: boolean } | undefined;
  there = false;
  left = 3;
  cheers: (() => void)[] = [];
  end!: { ok(): void; no(e: Error): void };
  constructor(readonly hooks: Omit<RoomHooks, 'source' | 'page'>) {}
  open() {
    return new Promise<void>((ok, no) => (this.end = { ok, no }));
  }
  close() {
    this.log.push('close');
  }
  draw(_w: number, _h: number, n: Nudge, top: number) {
    this.log.push(`draw ${top}`);
    if (this.under) return;
    this.under = { top, pose: poseKey(n), way: this.way !== undefined };
    this.there = false;
  }
  collect() {
    if (this.under && this.there) {
      this.picTop = this.under.top;
      this.shownAs = { pose: this.under.pose, way: this.under.way };
      this.under = undefined;
      this.hooks.drawn!();
    }
    return this.under !== undefined;
  }
  async prepareBelow(_w: number, _h: number, top: number) {
    this.below = { pic: document.createElement('canvas'), top };
  }
  sounds(live: boolean) {
    this.log.push(`sounds ${live}`);
  }
  enter() {}
  ahead() {
    return --this.left > 0;
  }
  point(at?: { key: string; nth?: number }) {
    if (at) this.log.push(`point ${at.key} ${at.nth}`);
  }
  cheer(key: string, _what: unknown, _rarity: unknown, done?: () => void, nth?: number) {
    this.log.push(nth === undefined ? `cheer ${key}` : `cheer ${key} ${nth}`);
    this.cheers.push(done!);
  }
}

describe('a room in a worker', () => {
  let ended: boolean;
  beforeEach(() => {
    ended = false;
    vi.useFakeTimers();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage() {} } as never);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  /** Both sides, with messages that take a turn to arrive and are copied on the way as a browser copies them. */
  async function pair(hooks: Partial<RoomHooks> = {}) {
    let far!: Pretend;
    const asks: Ask[] = [];
    let ask!: (m: Ask) => void;
    const line: Line = {
      onmessage: null,
      onerror: null,
      terminate: () => (ended = true),
      postMessage: (m) => {
        const copy = structuredClone(m);
        asks.push(copy);
        setTimeout(() => ask(copy), 0);
      },
    };
    ask = host({
      tell: (m: Tell) => {
        const { shown, pic, ...rest } = m as Extract<Tell, { is: 'shown' }> & { pic?: ImageBitmap };
        const copy = { ...structuredClone(rest), ...(pic ? { pic } : {}), ...(shown ? { shown: { ...structuredClone({ ...shown, pic: null }), pic: shown.pic } } : {}) } as unknown as Tell;
        setTimeout(() => line.onmessage!({ data: copy } as MessageEvent<Tell>), 0);
      },
      make: (_, h) => (far = new Pretend(h)) as never,
      lift: () => ({ width: SIZE.w, height: SIZE.h, close() {} }) as ImageBitmap,
      end: () => {},
    });
    const room = new ApartRoom('kernel', 1, 'phone', { source, quiet: async () => {}, ...hooks }, line);
    const opened = room.open(() => SIZE);
    opened.catch(() => {});
    await vi.advanceTimersByTimeAsync(1);
    const settle = () => vi.advanceTimersByTimeAsync(60);
    const stand = async () => {
      far.hooks.drawn!();
      far.ready = true;
      await settle();
      far.warm = true;
      far.end.ok();
      await settle();
    };
    const draw = (top: number, n: Nudge = STILL) => room.draw(SIZE.w, SIZE.h, n, top, performance.now(), false, true);
    return { room, far, asks, opened, settle, stand, draw };
  }

  it('is ready with its first picture, warm when all is built, and opened then', async () => {
    const { room, far, opened, settle } = await pair();
    expect([room.ready, room.warm]).toEqual([false, false]);
    far.hooks.drawn!();
    far.ready = true;
    await settle();
    expect([room.ready, room.warm, room.pic.width, room.seen[0]!.key]).toEqual([true, false, SIZE.w, 'crit-threadbot']);
    far.warm = true;
    far.end.ok();
    await settle();
    await opened;
    expect(room.warm).toBe(true);
  });

  it('labels a picture with the view it was begun for, not with one asked for since', async () => {
    const { room, far, stand, draw, settle } = await pair();
    await stand();
    draw(3, down(0.5));
    await settle();
    draw(9, down(0.9)); // the first is still under way
    await settle();
    far.there = true;
    await settle();
    expect([room.picTop, room.shows(3, down(0.5)), room.shows(9, down(0.9))]).toEqual([3, true, false]);
  });

  it('forgets old views while its worker is busy: only the newest is asked for once it answers', async () => {
    const { far, stand, draw, settle } = await pair();
    await stand();
    far.log = [];
    for (const top of [1, 2, 3, 4, 5]) draw(top);
    await settle();
    expect(far.log).toEqual(['draw 1', 'draw 5']);
  });

  it('knows one of a flock from the next', async () => {
    const { room, far, stand, settle } = await pair();
    await stand();
    far.log = [];
    for (const nth of [0, 0, 2]) room.point({ key: 'crit-uarch', nth, logged: true });
    room.cheer('crit-uarch', 'again', 'common', undefined, 2);
    await settle();
    expect(far.log).toEqual(['point crit-uarch 0', 'point crit-uarch 2', 'cheer crit-uarch 2']);
  });

  it('tells once that a moment is over', async () => {
    const { room, far, stand, settle } = await pair();
    await stand();
    const done = vi.fn();
    room.cheer('crit-threadbot', 'found', 'common', done);
    expect(room.cheering).toBe(true);
    room.cheer('crit-threadbot', 'hint', 'common'); // never over something the player asked for
    await settle();
    expect(far.log.filter((l) => l.startsWith('cheer'))).toHaveLength(1);
    far.cheers[0]!();
    await settle();
    expect([done.mock.calls.length, room.cheering]).toEqual([1, false]);
  });

  it('asks for a floor once however many frames want it, and shows it when it is there', async () => {
    const { room, asks, stand, settle } = await pair();
    await stand();
    for (let i = 0; i < 5; i++) room.drawBelow(SIZE.w, SIZE.h, 4, STILL);
    expect(asks.filter((a) => a.do === 'below')).toHaveLength(1);
    expect(room.belowFrom(SIZE.w, SIZE.h)).toBeUndefined();
    await settle();
    expect(room.belowFrom(SIZE.w, SIZE.h)).toBe(4);
  });

  it('is not told every frame that nobody listens', async () => {
    const { room, asks, stand } = await pair();
    await stand();
    for (let i = 0; i < 4; i++) room.sounds(false, false);
    expect(asks.filter((a) => a.do === 'sounds')).toHaveLength(0);
    room.sounds(true, false);
    room.sounds(true, false);
    room.sounds(false, false);
    room.sounds(false, false);
    expect(asks.flatMap((a) => (a.do === 'sounds' ? [a.live] : []))).toEqual([true, true, false]);
  });

  it('plays what its critters do on this side', async () => {
    const played: string[] = [];
    const { far, stand, settle } = await pair({ acts: { want: () => {}, play: (key) => void played.push(key), level: () => {}, hush: () => {} } });
    await stand();
    far.hooks.acts!.play('crit-threadbot', { wait: 0, from: 0, len: 1, pan: 0 });
    await settle();
    expect(played).toEqual(['crit-threadbot']);
  });

  it('makes all of what is ahead when asked, and leaves nothing for the next frame', async () => {
    const { room, far, stand, settle } = await pair();
    await stand();
    expect(room.ahead()).toBe(false);
    await settle();
    expect(far.left).toBe(0);
  });

  it('says why it could not be built', async () => {
    const { room, far, opened, settle } = await pair();
    far.end.no(new Error('a bad wall'));
    await settle();
    await expect(opened).rejects.toThrow('a bad wall');
    expect([room.failed?.message, room.lost]).toEqual(['a bad wall', false]);
  });

  it('says that its graphics were taken away', async () => {
    const { room, far, stand, draw, settle } = await pair();
    await stand();
    Object.assign(far, { lost: true, failed: new Error('gone') });
    draw(1);
    await settle();
    expect([room.lost, room.failed?.message]).toEqual([true, 'gone']);
  });

  it('ends its worker when closed, and nobody waits for it any more', async () => {
    const { room, far, opened } = await pair();
    const floor = room.prepareBelow(SIZE.w, SIZE.h, 4, STILL);
    room.close();
    await Promise.all([opened, floor]);
    await vi.advanceTimersByTimeAsync(5000);
    expect([far.log, ended]).toEqual([['close'], true]);
  });
});
