import type { StackMode } from '../../core/layers';
import { layersFor } from '../../core/modes';
import { sound } from '../../audio/sound';
import { loading } from '../../loading/screen';
import type { Scene } from '../scene';
import { crossingInto } from './crossings';
import { Dive, type DiveOptions } from './dive';
import { PACKED, type RoomSource } from './files';

/** A long step of building a room waits for a pause in the typing, but not forever. */
const PAUSE_MS = 700;
const LONGEST_WAIT_MS = 6000;

/** Whether this browser draws 3D at all, and not by the processor alone. */
export function canDraw3d(): boolean {
  const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  g?.getExtension('WEBGL_lose_context')?.loseContext(); // only asked: give it back at once
  return g !== null;
}

export interface MountOptions {
  source?: RoomSource;
  onWindow?(win: Window): void;
  apart?: DiveOptions['apart'];
  /** Stills only, whatever the machine can do. */
  stillOnly?: boolean;
  /** The machine could not carry the rooms. */
  onSlow?(): void;
}

/** Put a stack's 3D world behind the game. `day` picks who is about (the puzzle's number). */
export function mountWorld(scene: Scene, mode: StackMode, day: number, o: MountOptions = {}): Dive {
  let typed = -Infinity;
  addEventListener('keydown', () => (typed = Date.now()), { capture: true, passive: true });
  const quiet = async () => {
    const since = Date.now();
    while (Date.now() - typed < PAUSE_MS && Date.now() - since < LONGEST_WAIT_MS) await new Promise((r) => setTimeout(r, 100));
  };
  const still = o.stillOnly || !canDraw3d();
  const dive = new Dive({
    mode,
    day,
    source: o.source ?? PACKED,
    ...(o.onWindow ? { onWindow: o.onWindow } : {}),
    ...(o.apart ? { apart: o.apart } : {}),
    quiet,
    loading: () => loading.underWay,
    acts: { want: (keys) => sound.wantActs(keys), play: (key, at) => sound.playAct(key, at), level: (gain) => sound.levelActs(gain), hush: () => sound.hushActs() },
    stage: { want: () => sound.wantStage(), cue: (secs) => sound.cueStage(secs), follow: (at) => sound.followStage(at), now: () => sound.stageNow() },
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
  if (!still) sound.wantWays(layersFor(mode).flatMap((l) => crossingInto(l.id)?.id ?? []));
  return dive;
}
