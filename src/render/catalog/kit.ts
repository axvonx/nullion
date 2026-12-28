import {
  type BufferAttribute, BoxGeometry, BufferGeometry, Euler, ExtrudeGeometry, Float32BufferAttribute, LinearFilter, type Material, Matrix4, Mesh, MirroredRepeatWrapping,
  NearestFilter, Path, Quaternion, Shape, SphereGeometry, SRGBColorSpace, Texture, Vector3,
} from 'three';
import { enforce } from '../../core/enforce';

/** The shapes and small sums the card catalog is made of. Lengths are inches. Reached only by import(): it brings three.js. */

export const clamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));
export const ease = (k: number): number => {
  const c = clamp(k);
  return c * c * (3 - 2 * c);
};
export const mix = (a: number, b: number, k: number): number => a + (b - a) * k;

/** The same row of numbers, 0 to 1, for the same seed. */
export type Dice = () => number;
export function dice(seed: number): Dice {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** 0 to 1, always the same for a string. */
export function chance(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  // stirred once more, or strings that differ only at their end come out alike
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export type Pen2D = CanvasRenderingContext2D;
export function sheet(w: number, h: number, read = false): Pen2D {
  const g = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) }).getContext('2d', { willReadFrequently: read });
  enforce(g, 'catalog: no 2D canvas');
  return g;
}

export function texture(source: TexImageSource, o: { colour?: boolean; repeat?: boolean; pixels?: boolean } = {}): Texture {
  const t = new Texture(source as HTMLCanvasElement);
  if (o.colour !== false) t.colorSpace = SRGBColorSpace;
  if (o.repeat) t.wrapS = t.wrapT = MirroredRepeatWrapping;
  if (o.pixels) t.magFilter = NearestFilter;
  else t.magFilter = LinearFilter;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

export const attribute = (g: BufferGeometry, name: string): BufferAttribute => g.getAttribute(name) as BufferAttribute;

/**
 * A box with soft edges. Its grain runs along one axis at true scale, from its own part of the plank. `dims` carries its size to the wear
 * shader (wear.ts), which chips edges and has to know where they are.
 */
export function block(w: number, h: number, d: number, r = 0.08, grain: 'x' | 'y' | 'z' = 'x', seed = 1, tile = 9): BufferGeometry {
  const n = 5, g: BufferGeometry = new BoxGeometry(1, 1, 1, n, n, n).toNonIndexed(), p = attribute(g, 'position'), normal = attribute(g, 'normal'), uv = attribute(g, 'uv');
  const roll = dice(seed), ou = roll(), ov = roll(), inner = [w / 2 - r, h / 2 - r, d / 2 - r], at = new Vector3(), out = new Vector3();
  const spread = (c: number) => (Math.abs(c) > 0.29 ? 1 : 0.4);
  for (let i = 0; i < p.count; i++) {
    at.fromBufferAttribute(p, i);
    const side = at.toArray().map(Math.sign);
    out.fromArray(at.toArray().map((c) => (Math.abs(Math.abs(c) - 0.5) < 1e-5 ? Math.sign(c) : 0)));
    out.normalize();
    p.setXYZ(
      i,
      inner[0]! * side[0]! * (Math.abs(at.x) > 0.05 ? spread(at.x) : 0) + out.x * r,
      inner[1]! * side[1]! * spread(at.y) + out.y * r,
      inner[2]! * side[2]! * spread(at.z) + out.z * r,
    );
    normal.setXYZ(i, out.x, out.y, out.z);
  }
  const along = 'xyz'.indexOf(grain);
  for (let i = 0; i < p.count; i += 3) {
    const lean = [0, 0, 0];
    for (let k = 0; k < 3; k++) {
      lean[0]! += Math.abs(normal.getX(i + k));
      lean[1]! += Math.abs(normal.getY(i + k));
      lean[2]! += Math.abs(normal.getZ(i + k));
    }
    const face = lean.indexOf(Math.max(...lean)), flat = [0, 1, 2].filter((k) => k !== face), with_ = flat.includes(along) ? along : flat[0]!, over = flat.find((k) => k !== with_)!;
    for (let k = 0; k < 3; k++) uv.setXY(i + k, p.getComponent(i + k, over) / tile + ou, p.getComponent(i + k, with_) / tile + ov);
  }
  const dims = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) dims.set([w / 2, h / 2, d / 2, ((seed * 0.137) % 7) + 0.1], i * 4);
  g.setAttribute('dims', new Float32BufferAttribute(dims, 4));
  return g;
}

/** Several shapes as one, which is drawn in one go. */
export function weld(parts: BufferGeometry[]): BufferGeometry {
  const g = new BufferGeometry(), flat = parts.map((x) => (x.index ? x.toNonIndexed() : x));
  for (const [name, size] of [['position', 3], ['normal', 3], ['uv', 2]] as const) {
    const all = new Float32Array(flat.reduce((n, x) => n + attribute(x, name).array.length, 0));
    let at = 0;
    for (const x of flat) {
      all.set(attribute(x, name).array, at);
      at += attribute(x, name).array.length;
    }
    g.setAttribute(name, new Float32BufferAttribute(all, size));
  }
  return g;
}

export function placed(g: BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): BufferGeometry {
  return g.applyMatrix4(new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), new Vector3(1, 1, 1)));
}

export function thing(g: BufferGeometry, m: Material, x = 0, y = 0, z = 0, casts = true): Mesh {
  const o = new Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = casts;
  o.receiveShadow = true;
  return o;
}

/** The brass frame round a label, and its four screws. */
export function holder(w: number, h: number, b = 0.17): BufferGeometry {
  const s = new Shape(), r = 0.1, W = w / 2 + b, H = h / 2 + b;
  s.moveTo(-W + r, -H);
  s.lineTo(W - r, -H);
  s.quadraticCurveTo(W, -H, W, -H + r);
  s.lineTo(W, H - r);
  s.quadraticCurveTo(W, H, W - r, H);
  s.lineTo(-W + r, H);
  s.quadraticCurveTo(-W, H, -W, H - r);
  s.lineTo(-W, -H + r);
  s.quadraticCurveTo(-W, -H, -W + r, -H);
  const hole = new Path();
  hole.moveTo(-w / 2, -h / 2);
  hole.lineTo(-w / 2, h / 2);
  hole.lineTo(w / 2, h / 2);
  hole.lineTo(w / 2, -h / 2);
  hole.lineTo(-w / 2, -h / 2);
  s.holes.push(hole);
  const parts: BufferGeometry[] = [new ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.045, bevelSegments: 3 })];
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    const screw = new SphereGeometry(0.075, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);
    screw.scale(1, 0.6, 1);
    parts.push(placed(screw, x * (w / 2 + b / 2), y * (h / 2 + b / 2), 0.09, Math.PI / 2));
  }
  return weld(parts);
}
