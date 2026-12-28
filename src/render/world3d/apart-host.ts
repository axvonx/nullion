import type { StageAt } from '../../audio/stage-music';
import type { Ask, Tell } from './apart';
import type { Room, RoomHooks } from './room';

/** A step of building may be this long while there is no picture yet that it could hold up, in ms. */
const UNSEEN_STEP_MS = 300;
/** How often a picture under way is looked after, in ms. */
const LOOK_MS = 2;

type Hosted = Pick<Room, 'ready' | 'warm' | 'failed' | 'lost' | 'pic' | 'picTop' | 'below' | 'way' | 'gone' | 'hole' | 'wake' | 'cost' | 'weighed' | 'seen' | 'want' | 'through' | 'waited' | 'framed' | 'stage' | 'open' | 'close' | 'draw' | 'collect' | 'shownAs' | 'prepareBelow' | 'sounds' | 'enter' | 'ahead' | 'point' | 'cheer'>;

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
  const drawn = () => {
    const r = room!;
    const pic = o.lift(r.pic);
    tell({ is: 'shown', shown: { pic, top: r.picTop, ...r.shownAs, gone: r.gone, hole: r.hole, seen: r.seen } }, [pic]);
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
      size = ask.size;
      const r = (room = o.make(ask, {
        quiet: async () => {}, // nobody feels what is done here
        turn: () => (room?.ready ? undefined : UNSEEN_STEP_MS),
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
        void r.prepareBelow(ask.size.w, ask.size.h, top, at).then(() => room && floor(n));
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
    }
  };
}
