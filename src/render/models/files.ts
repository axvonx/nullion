import type { Object3D } from 'three';
import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import castPlates from './cast-plates.json';
import { arrives, brings, Missing } from './missing';
import manifest from './models.json';

/**
 * The models of the 3D rooms' critters and props, packed one file a layer (scripts/world3d/models.mjs writes them and
 * models.json; public/models/). three.js comes with the first of them, and not before: nothing here may import it but by import().
 */

/** A still's camera, from which its model is first seen (models.mjs says what each number is). */
export interface View {
  yaw: number;
  pitch: number;
  half: number;
  cx: number;
  cy: number;
  light: number;
  keep?: number;
}

export interface Model {
  object: Object3D;
  /** Put it at a moment of its motion: any number of seconds, in any order. Without one it stands still. */
  tick?(seconds: number): void;
  /** Work over the finished 150 x 120 picture of that moment: glitches, words that do not turn with it. */
  post?(picture: HTMLCanvasElement, seconds: number): HTMLCanvasElement;
  /** How long its motion takes to come round; 0 when it has none to speak of. */
  secs: number;
  /** The moment of its still. */
  at: number;
  view: View;
  /** How small it is drawn from its sides, and tilted, where it would not fit otherwise (scripts/world3d/reach.mjs). */
  fit?: readonly [side: number, tilt: number];
  /** Its tick can never move it: it doesn't look at the time (scripts/world3d/reach.mjs). */
  still?: boolean;
}

interface Packed {
  layer: LayerId;
  secs: number;
  view: View;
  /** The room it takes, in pixels about the middle of its picture (scripts/world3d/reach.mjs). */
  room: readonly [w: number, h: number, tilted: number];
  fit?: Model['fit'];
  still?: true;
}
const MODELS = manifest.models as unknown as Readonly<Record<string, Packed>>;
const PACKS = manifest.packs as Readonly<Partial<Record<LayerId, string>>>;
const MOMENTS = castPlates as unknown as Readonly<Record<string, readonly number[]>>;

export const hasModel = (key: string): boolean => Object.hasOwn(MODELS, key);

/** In pixels of a picture, about its middle: w x h is what a thing takes to turn all the way round, `tilted` its height when a mouse tilts it too. */
export interface Room {
  w: number;
  h: number;
  tilted: number;
}
/** The room a model takes over all of its motion. Known before it is loaded. */
export function modelRoom(key: string): Room {
  const m = MODELS[key];
  enforce(m, `models: no model of ${key}`);
  const [w, h, tilted] = m.room;
  return { w, h, tilted };
}

type Made = Pick<Model, 'object' | 'tick' | 'post'>;
type Pack = Readonly<Record<string, () => Made>>;

const files = new Map<string, Promise<unknown>>();
async function text(name: string): Promise<string> {
  const r = await fetch(`${import.meta.env.BASE_URL}models/${name}`);
  if (!r.ok) throw new Missing(`models: ${name}: ${r.status}`);
  return r.text();
}
/**
 * What a file hands over. It is fetched and then run from memory, as the rooms are: a browser may remember a failed import(url) for good,
 * and this one has to be asked for again next time.
 */
function run<T>(name: string): Promise<T> {
  const had = files.get(name);
  if (had) return had as Promise<T>;
  const p = (async () => {
    const url = URL.createObjectURL(new Blob([await arrives(text(name), name)], { type: 'text/javascript' }));
    try {
      return ((await import(/* @vite-ignore */ url)) as { default: T }).default;
    } finally {
      URL.revokeObjectURL(url);
    }
  })();
  files.set(name, p);
  p.catch(() => files.delete(name));
  return p;
}

let env: Promise<unknown> | null = null;
/** What every pack is handed: the code they share, given three.js. */
function shared(): Promise<unknown> {
  if (!env) {
    env = Promise.all([brings(import('three'), 'three.js'), run<(three: unknown) => unknown>(manifest.shared)]).then(([three, make]) => make(three));
    env.catch(() => (env = null));
  }
  return env;
}

/**
 * A new model of a cast member, built no sooner than `after`: that can take a tenth of a second, in which nothing is painted. Its files are asked
 * for at once. Rejects with Missing when one did not arrive; it is asked for again next time.
 */
export async function loadModel(key: string, after: Promise<void> = Promise.resolve()): Promise<Model> {
  const m = MODELS[key], at = MOMENTS[key]?.[4];
  enforce(m, `models: no model of ${key}`);
  enforce(at !== undefined, `models: ${key} has no still`);
  const file = PACKS[m.layer];
  enforce(file, `models: no pack for ${m.layer}`);
  const [all, pack] = await Promise.all([shared(), run<(env: unknown) => Pack>(file), after]);
  const make = pack(all)[key];
  enforce(make, `models: ${key} is not in the pack of ${m.layer}`);
  return { ...make(), secs: m.secs, at, view: m.view, fit: m.fit, still: m.still };
}
