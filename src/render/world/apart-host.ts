import { unreachable } from '#src/core/enforce';
import type { StageAt } from '#src/audio/stage-music';
import type { Ask, Tell } from './apart';
import type { Pace, Room, RoomHooks } from './room';

/** A step of building may be this long while the player waits for the room and there is no picture yet that it could hold up, in ms. */
const HURRIED_STEP_MS = 300;
/**
 * And this long beside the game, in ms, with so many steps' work queued on the graphics chip at most. Measured with software graphics on a page at the title
 * (2026-12-28): 1.9 s lost to halts when nothing waits for the chip, 0.9 with four steps of 20 ms, 0.5 with two of 30, 0.4 with one of 12, which has the
 * fourth room stand 9 s later than building without any care does; two of 30 have it 3 s later.
 */
const STEADY_STEP_MS = 30;
const STEPS_QUEUED = 2;
/** How much later than without any care a room may stand for it, in ms: a chip that never catches up with the room in view must not keep the next from standing at all. */
const CARE_MS = 6000;
/** How often a held room looks whether it may go on, in ms. */
const HELD_LOOK_MS = 30;
/** How often a picture under way is looked after, in ms. */
const LOOK_MS = 2;

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

type Hosted = Pick<Room, 'ready' | 'warm' | 'failed' | 'lost' | 'pic' | 'picTop' | 'below' | 'way' | 'gone' | 'hole' | 'wake' | 'cost' | 'weighed' | 'seen' | 'want' | 'through' | 'waited' | 'framed' | 'stage' | 'open' | 'close' | 'draw' | 'collect' | 'shownAs' | 'spent' | 'prepareBelow' | 'sounds' | 'enter' | 'ahead' | 'point' | 'cheer' | 'drained'>;

/** The worker's side of a room (apart.ts): runs the room, does what it is asked, and sends what it has drawn. */
export function host(o: {
  tell(m: Tell, over?: Transferable[]): void;
  make(ask: Extract<Ask, { do: 'open' }>, hooks: Omit<RoomHooks, 'source' | 'page'>): Hosted;
  /** A canvas's picture, to be sent; the canvas is empty after it. */
  lift(c: HTMLCanvasElement): ImageBitmap;
  /** The worker has nothing left to do. */
  end(): void;
}): (ask: Ask) => void {
  const { tell } = o;
  let room: Hosted | undefined;
  let size = { w: 0, h: 0 };
  let song: number | undefined;
  let chasing = false;
  let making = false;
  let pace: Pace = 'steady';
  /** The last steps, each resolving when its work is off the graphics chip. */
  const queued: Promise<unknown>[] = [];
  let care = CARE_MS;
  /** Floors a fall wants now: they are made at once whatever the pace. */
  let wanted = 0;
  let stage: string | undefined;
  let said = { ready: false, failed: false };

  /** Say what has changed about the room. */
  const news = () => {
    if (!room) return;
    if (room.ready && !said.ready) tell({ is: 'ready' });
    if (room.failed && !said.failed) tell({ is: 'failed', why: room.failed.message, lost: room.lost });
    said = { ready: room.ready, failed: room.failed !== undefined };
    const at = room.stage;
    const now = JSON.stringify(at);
    if (now !== stage) tell({ is: 'stage', at });
    stage = now;
  };
  /**
   * Between two steps of building. The worker holds up nobody's thread, but every room and the page itself draw through one graphics process, and what is
   * queued there keeps the page's own frames waiting: half a second at a time, with the page idle (docs/performance.md, 2026-12-28).
   */
  const rest = async () => {
    while (pace === 'hold' && room && !wanted) await wait(HELD_LOOK_MS);
    if (pace === 'hurry' || wanted || !room || care <= 0) return;
    queued.push(room.drained());
    if (queued.length <= STEPS_QUEUED) return;
    const since = performance.now();
    await queued.shift();
    care -= performance.now() - since;
  };
  const drawn = () => {
    const r = room!;
    const pic = o.lift(r.pic);
    tell({ is: 'shown', shown: { pic, top: r.picTop, ...r.shownAs, gone: r.gone, hole: r.hole, seen: r.seen, spent: r.spent } }, [pic]);
  };
  const floor = (n: number | undefined) => {
    const b = room!.below;
    const pic = b && o.lift(b.pic);
    tell({ is: 'below', n, pic, top: b?.top ?? 0 }, pic ? [pic] : []);
    room!.below = undefined; // its canvas is empty now
  };
  /** See to the picture under way until it is taken: here nobody comes by every frame. */
  const chase = () => {
    if (chasing) return;
    chasing = true;
    const go = () => {
      chasing = room !== undefined && !room.failed && room.collect(size.w, size.h);
      news();
      if (chasing) setTimeout(go, LOOK_MS);
    };
    setTimeout(go, LOOK_MS);
  };

  return (ask) => {
    if (ask.do === 'open') {
      ({ size, pace } = ask);
      const r = (room = o.make(ask, {
        quiet: rest,
        turn: () => (pace === 'hurry' && !room?.ready ? HURRIED_STEP_MS : STEADY_STEP_MS),
        drawn,
        ...(ask.heard
          ? {
              acts: {
                want: (keys) => tell({ is: 'acts', what: 'want', keys }),
                play: (key, at) => tell({ is: 'acts', what: 'play', key, at }),
                level: (gain) => tell({ is: 'acts', what: 'level', gain }),
                hush: () => tell({ is: 'acts', what: 'hush' }),
              },
            }
          : {}),
        ...(ask.staged ? { stage: { want: (key?: string) => tell({ is: 'stage-wanted', key }), cue() {}, follow(_: StageAt | null) {}, now: () => song }, music: ask.music } : {}),
      }));
      r.framed = ask.framed;
      const watch = setInterval(news, 50);
      r.open(() => size)
        .then(() => {
          news();
          if (r.warm) tell({ is: 'warm' });
          tell({ is: 'opened' });
        })
        .catch((e: unknown) => tell({ is: 'failed', why: e instanceof Error ? e.message : String(e), lost: r.lost }))
        .finally(() => clearInterval(watch));
      return;
    }
    if (ask.do === 'pace') {
      pace = ask.pace;
      return;
    }
    if (ask.do === 'close') {
      room?.close();
      room = undefined;
      return o.end();
    }
    const r = room;
    if (!r) throw new Error(`world: a room was asked to ${ask.do} before it was opened`);
    switch (ask.do) {
      case 'size':
        size = ask.size;
        return;
      case 'look': {
        const { w, h, n, top, now, hold, moving, way } = ask.look;
        const { wake, want, through, waited, framed } = ask.look;
        size = { w, h };
        song = ask.look.song;
        Object.assign(r, { wake, want, through, waited, framed });
        r.way = way;
        r.draw(w, h, n, top, now, hold, moving);
        r.way = undefined;
        chase();
        tell({ is: 'looked', cost: r.cost, weighed: r.weighed });
        return news();
      }
      case 'sounds':
        return r.sounds(ask.live, ask.reduced);
      case 'point':
        return r.point(ask.at);
      case 'cheer':
        return r.cheer(ask.key, ask.what, ask.rarity, () => tell({ is: 'cheered', n: ask.n }), ask.nth);
      case 'enter':
        return r.enter();
      case 'below': {
        const { n, top, pose: at } = ask;
        const now = n === undefined ? 1 : 0;
        wanted += now;
        void r.prepareBelow(ask.size.w, ask.size.h, top, at).then(() => {
          wanted -= now;
          if (room) floor(n);
        });
        chase();
        return;
      }
      case 'ahead': {
        if (making) return;
        making = true;
        const more = () => {
          making = room !== undefined && !room.failed && room.ahead();
          if (making) setTimeout(more, 0);
        };
        return more();
      }
      default:
        return unreachable(ask, 'world: what a room is asked');
    }
  };
}
