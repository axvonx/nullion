import type { StackMode } from '#src/core/layers';
import { layersFor } from '#src/core/modes';
import { sound } from '#src/audio/sound';
import { loading } from '#src/loading/screen';
import type { Scene } from '#src/render/scene';
import { canStandApart, roomApart } from './apart';
import address from './apart-worker?worker&url';
import { crossingInto } from './crossings';
import { Dive, type DiveOptions } from './dive';
import { PACKED, type RoomSource } from './files';
import { musicFor, waiting, type MusicPick } from './music';

/** A long step of building a room waits for a pause in the typing, but not forever. */
const PAUSE_MS = 700;
const LONGEST_WAIT_MS = 6000;

/** Who plays the day's tune holds back until this long after the last key. */
const TYPING_MS = 2000;

/** Whether this browser draws 3D at all, and not by the processor alone. */
export function canDraw3d(): boolean {
  const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  g?.getExtension('WEBGL_lose_context')?.loseContext(); // only asked: give it back at once
  return g !== null;
}

export interface MountOptions {
  source?: RoomSource;
  onWindow?(win: Window): void;
  /** Every room in a frame on the game's own thread, as where a browser has no 3D graphics in workers (debug). */
  frames?: boolean;
  /** Stills only, whatever the machine can do. */
  stillOnly?: boolean;
  /** A prompt is up or under way (DiveOptions.playing). */
  playing?(): boolean;
  /** Another tune than the day's, and other rests between its phrases, in seconds (debug). */
  music?: MusicPick;
  rest?: number;
  /** The machine could not carry the rooms. */
  onSlow?(): void;
}

/** Each room in a worker of its own (docs/performance.md): nothing it does holds the game up. */
const apart: DiveOptions['apart'] = (id, day, framing, hooks) => roomApart(id, day, framing, hooks, address);

/** Put a stack's 3D world behind the game. `day` picks who is about (the puzzle's number). */
export function mountWorld(scene: Scene, mode: StackMode, day: number, o: MountOptions = {}): Dive {
  let typed = -Infinity;
  addEventListener('keydown', () => (typed = Date.now()), { capture: true, passive: true });
  addEventListener('input', () => (typed = Date.now()), { capture: true, passive: true }); // a phone's keyboard may send no keys
  const music = musicFor(day, mode, o.music, o.rest);
  const playing = () => o.playing?.() ?? true;
  const quiet = async () => {
    const since = Date.now();
    while (Date.now() - typed < PAUSE_MS && Date.now() - since < LONGEST_WAIT_MS) await new Promise((r) => setTimeout(r, 100));
  };
  const still = o.stillOnly || !canDraw3d();
  // rooms from elsewhere than the packed files, and pages someone wants to reach into, are frames
  const inWorkers = !still && !o.frames && !o.source && !o.onWindow && canStandApart();
  const dive = new Dive({
    mode,
    day,
    source: o.source ?? PACKED,
    ...(o.onWindow ? { onWindow: o.onWindow } : {}),
    ...(inWorkers ? { apart } : {}),
    quiet,
    loading: () => loading.underWay,
    shown: (W) => loading.heldAt(W),
    acts: { want: (keys) => sound.acts.want(keys), play: (key, at) => sound.acts.play(key, at), level: (gain) => sound.acts.setLevel(gain), hush: () => sound.acts.hush() },
    stage: {
      want: (key) => sound.music.want(key ? music?.tracks[key] : undefined),
      cue: (secs, key) => sound.music.cue(secs, key ? music?.tracks[key] : undefined),
      follow: (at, key) => sound.music.follow(at, key ? music?.tracks[key] : undefined),
      now: () => (music && !playing() ? waiting(music.told, performance.now() / 1000) : sound.music.now()),
    },
    music: music?.told,
    playing,
    typing: () => Date.now() - typed < TYPING_MS,
    goal: () => scene.goal,
    stillOnly: still,
    touch: window.matchMedia('(pointer: coarse)').matches,
    onGiveUp: (why, slow) => {
      console.warn(`world: still pictures from here on: ${why}`);
      if (slow) o.onSlow?.();
    },
  });
  scene.backdrop = dive;
  // a still picture takes the usual falls
  if (!still) sound.ways.want(layersFor(mode).flatMap((l) => crossingInto(l.id)?.id ?? []));
  return dive;
}
