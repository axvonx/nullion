/**
 * Singularity pull, "orbit" look: the RHS stack unwinds into orbit around the Landauer point.
 *
 * Landauer pops first and lights the hole. Every other layer then pops off the bottom of the stack and flies out to
 * its own named ring, so the rings fill inside-out in pop order (deepest layer innermost). The squashed older layers
 * unsquash as the stack shortens. The orbits turn at ω ∝ r^-1.5 on a tilted disk, then decay inner-first while the
 * frame counter runs to 0; at 0 the hole does `ret` and swallows the screen (Acts 2–4 take it from there).
 *
 * Drawn in 2D at the scene's own pixel grid and upscaled without smoothing, like the rest of the world.
 */
import { ENDLESS_LAYERS } from '../core/layers';
import { LAYER_ART } from '../layers';

/** Act 1 length for this look; the timeline below runs on u = p · U_END so the gulp lands right at the blackout. */
export const ORBIT_PULL_MS = 6300;
const U_END = 0.9;

export const ORBIT_PHASES = {
  /** Landauer pops and the hole lights. */
  ignite: 0.05,
  /** First and last of the other pops (deepest first, accelerating). */
  firstPop: 0.08,
  lastPop: 0.42,
  /** Ring decay window: innermost ring starts at swallowFrom, outermost ends at swallowTo. */
  swallowFrom: 0.45,
  swallowTo: 0.83,
  /** The hole grows over the whole screen. */
  gulpFrom: 0.85,
  gulpTo: 0.9,
} as const;
const SWALLOW_DUR = 0.12;
const FLY_DUR = 0.07;
/** Matches the RHS stack: the deepest MAX_EXPANDED layers are full blocks, the rest squashed strata. */
const EXPANDED = 10;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** When layer `i` (0 = top of the stack) pops off. The bottom (Landauer) goes first; the rest accelerate. */
export function popAt(i: number, n: number): number {
  if (i === n - 1) return ORBIT_PHASES.ignite;
  const { firstPop, lastPop } = ORBIT_PHASES;
  return firstPop + (lastPop - firstPop) * (1 - Math.pow(i / (n - 2), 1.8));
}

/** When ring `j` (0 = innermost) starts its plunge. */
export function swallowAt(j: number, n: number): number {
  const { swallowFrom, swallowTo } = ORBIT_PHASES;
  return swallowFrom + (swallowTo - SWALLOW_DUR - swallowFrom) * (j / Math.max(1, n - 2));
}

/** Frames still on screen at timeline position u (counts down as rings are swallowed; 0 from `ret` on). */
export function framesLeft(u: number, n: number, total: number): number {
  if (u >= ORBIT_PHASES.swallowTo) return 0;
  let gone = 0;
  for (let j = 0; j < n - 1; j++) gone += smooth(swallowAt(j, n), swallowAt(j, n) + SWALLOW_DUR, u);
  return Math.round(total * (1 - gone / (n - 1)));
}

/** Map Act 1 progress p ∈ [0, 1] onto the orbit timeline. */
export const orbitU = (p: number) => clamp01(p) * U_END;

export interface OrbitGeom {
  /** Scene pixel grid. */
  sw: number;
  sh: number;
  /** The Landauer point in scene px. */
  hx: number;
  hy: number;
  /** The RHS stack's right edge and top, in scene px. */
  stackRight: number;
  stackTop: number;
  /** Frame count shown by the counter at the start. */
  frames: number;
}

interface Particle {
  f: number;
  a: number;
}

const FONT = '8px Silkscreen';
const K = 0.5; // disk tilt: vertical squash of every orbit
const ROW = 7.7; // full stack block pitch, scene px
const THIN = 2.2; // squashed stratum pitch
const COL_W = 84;

export class OrbitPull {
  readonly canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private layers: { name: string; color: string }[];
  private widths = new Map<string, number>();
  private disk: Particle[];
  private ringGap: number;

  constructor(
    private geom: OrbitGeom,
    private snap: HTMLCanvasElement,
  ) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = geom.sw;
    this.canvas.height = geom.sh;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('singularity orbit: no 2D context');
    this.ctx = ctx;
    this.layers = ENDLESS_LAYERS.map((l) => ({ name: l.name.toUpperCase(), color: LAYER_ART[l.id].stackTheme.accent }));
    for (const l of this.layers) {
      if (!/^#[0-9a-f]{6}$/i.test(l.color)) throw new Error(`singularity orbit: ${l.name} accent ${l.color} is not #rrggbb`);
    }
    let seed = 7;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    this.disk = Array.from({ length: 260 }, () => ({ f: Math.pow(rnd(), 1.6), a: rnd() * Math.PI * 2 }));
    // Fit the outermost orbit to the screen around the hole (it may run off the sides, not off the top/bottom).
    const n = this.layers.length;
    const rMax = Math.min(0.46 * geom.sw, (Math.min(geom.hy, geom.sh - geom.hy) - 6) / K);
    this.ringGap = Math.max(2.5, (rMax - 20) / (n - 2));
  }

  /** The Landauer point in scene px. */
  get hole(): { x: number; y: number } {
    return { x: this.geom.hx, y: this.geom.hy };
  }

  private w(ch: string): number {
    let v = this.widths.get(ch);
    if (v === undefined) {
      v = this.ctx.measureText(ch).width;
      this.widths.set(ch, v);
    }
    return v;
  }

  private glyph(ch: string, x: number, y: number, rot: number, sx: number, sy: number, color: string, alpha: number) {
    if (alpha <= 0.01) return;
    const c = this.ctx;
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.scale(sx, sy);
    c.fillStyle = color;
    c.fillText(ch, 0, 0);
    c.restore();
  }

  private drawDisk(R: number, phase: number, alpha: number, half: 'back' | 'front') {
    if (alpha <= 0) return;
    const c = this.ctx;
    const { hx, hy } = this.geom;
    for (const p of this.disk) {
      const rr = R * (1.35 + 2.6 * p.f);
      const a = p.a + phase * Math.pow((R * 1.35) / rr, 1.5);
      if (Math.sin(a) < 0 !== (half === 'back')) continue;
      const dop = 0.55 + 0.45 * -Math.cos(a);
      const heat = 1 - p.f;
      c.globalAlpha = alpha * dop * (0.35 + 0.65 * heat);
      c.fillStyle = heat > 0.7 ? '#fff1c8' : heat > 0.4 ? '#ffb060' : heat > 0.2 ? '#ff7a4c' : '#a05ad0';
      for (let j = 0; j < 3; j++) {
        const aj = a - j * 0.06;
        c.fillRect(Math.round(hx + rr * Math.cos(aj)), Math.round(hy + rr * Math.sin(aj) * K), 1, 1);
      }
    }
    c.globalAlpha = 1;
  }

  /** Draw the frame for Act 1 progress p into `canvas` (scene px). */
  render(p: number) {
    const u = orbitU(p);
    const c = this.ctx;
    const { sw, sh, hx, hy, stackRight, stackTop } = this.geom;
    const L = this.layers;
    const n = L.length;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.imageSmoothingEnabled = false;
    c.font = FONT;
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#000';
    c.fillRect(0, 0, sw, sh);
    // The live Landauer screen dims behind the hole, then goes as the orbits fall in.
    const bgA = (1 - 0.65 * smooth(0, 0.12, u)) * (1 - smooth(0.5, 0.85, u));
    if (bgA > 0) {
      c.globalAlpha = bgA;
      c.drawImage(this.snap, 0, 0);
      c.globalAlpha = 1;
    }

    const lit = smooth(ORBIT_PHASES.ignite, ORBIT_PHASES.ignite + 0.07, u);
    const R = 5 + 5 * lit;
    const t = u * 7; // seconds-ish for the spin, matching the preview's 7 s loop
    const phase = t * (1.4 + 4 * u * u);

    // Stack column: popped blocks collapse out; squashed strata unsquash as the stack shortens.
    let popped = 0;
    for (let i = 0; i < n; i++) if (u > popAt(i, n)) popped++;
    const unsquash = clamp01(popped / Math.max(1, n - EXPANDED));
    const blockY: number[] = [];
    const blockH: number[] = [];
    let y = stackTop;
    for (let i = 0; i < n; i++) {
      const full = i >= n - EXPANDED;
      const h = (full ? ROW : lerp(THIN, ROW, unsquash)) * (1 - smooth(popAt(i, n), popAt(i, n) + 0.03, u));
      blockY[i] = y + h;
      blockH[i] = h;
      y += h;
    }
    const colX = stackRight - COL_W;

    const rings = (pass: 'back' | 'front') => {
      for (let i = 0; i < n - 1; i++) {
        const p0 = popAt(i, n);
        if (u < p0) continue;
        const j = n - 2 - i; // 0 = innermost
        const fly = smooth(p0, p0 + FLY_DUR, u);
        const dec = smooth(swallowAt(j, n), swallowAt(j, n) + SWALLOW_DUR, u);
        const r = lerp(20 + j * this.ringGap, R * 0.9, Math.pow(dec, 2.2));
        if (r < R * 1.05) continue;
        const om = 2.2 * Math.pow(40 / r, 1.5);
        const a0 = i * 0.7 - t * om * 0.35;
        let a = a0;
        let off = 0;
        const layer = L[i]!;
        const near = 1 - smooth(R, R * 5, r);
        for (const ch of layer.name + ' ') {
          const w = this.w(ch);
          a += w / r;
          const settled = fly > 0.98;
          const back = Math.sin(a) < 0;
          // In flight, everything draws in front; once in orbit, the far half goes behind the hole.
          if (settled ? (pass === 'back') !== back : pass === 'back') {
            off += w;
            continue;
          }
          const tx = hx + r * Math.cos(a);
          const ty = hy + r * Math.sin(a) * K;
          const sx = colX + 2 + off * 0.62;
          const sy = blockY[i]!;
          off += w;
          const arc = Math.sin(fly * Math.PI) * -26; // lift off the stack before curving into orbit
          const dop = 0.55 + 0.45 * -Math.cos(a);
          const rot = Math.atan2(Math.cos(a) * K, -Math.sin(a)) * fly;
          this.glyph(
            ch,
            lerp(sx, tx, fly),
            lerp(sy, ty, fly) + arc,
            rot,
            lerp(0.62, 1, fly) * (1 + 1.4 * near),
            1 - 0.4 * near,
            mix(layer.color, '#ff4030', Math.max(near, dec * 0.6)),
            lerp(1, 0.35 + 0.65 * dop, fly) * (1 - smooth(0.85, 1, dec)),
          );
        }
      }
    };

    this.drawDisk(R, phase, lit, 'back');
    rings('back');
    if (lit > 0) {
      c.fillStyle = '#000';
      c.beginPath();
      c.arc(hx, hy, R, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = lit;
      c.strokeStyle = '#9ce0ff';
      c.lineWidth = 1;
      c.beginPath();
      c.arc(hx, hy, R + 0.5, 0, Math.PI * 2);
      c.stroke();
      c.globalAlpha = 1;
    }
    rings('front');
    this.drawDisk(R, phase, lit, 'front');

    // Blocks still on the stack.
    for (let i = 0; i < n; i++) {
      if (u > popAt(i, n) || blockH[i]! < 0.5) continue;
      const by = blockY[i]!;
      const h = blockH[i]!;
      c.globalAlpha = h < 4 ? 0.9 : 0.22;
      c.fillStyle = L[i]!.color;
      c.fillRect(colX, by - h + 1, COL_W, Math.max(1, h - 1));
      c.globalAlpha = 1;
      if (h > 5) {
        c.save();
        c.beginPath();
        c.rect(colX, by - h, COL_W, h);
        c.clip();
        this.glyph(L[i]!.name, colX + 2, by, 0, 0.62, 1, L[i]!.color, 1);
        c.restore();
      }
    }

    // Counter and pop trace (top-left, under the bar).
    const frames = framesLeft(u, n, this.geom.frames);
    this.glyph(`${frames} STACK FRAMES`, 8, 26, 0, 1, 1, '#ebe6d6', smooth(0, 0.05, u));
    const trace = L.map((l, i) => [popAt(i, n), l.name] as const)
      .filter(([at]) => u > at)
      .sort((x, y2) => x[0] - y2[0])
      .map(([, name]) => `pop ${name.toLowerCase().slice(0, 18)}`);
    if (u >= ORBIT_PHASES.swallowTo) trace.push('ret');
    if (trace.length > 0) {
      const lines = trace.slice(-5);
      c.fillStyle = 'rgba(16,14,22,0.9)';
      c.fillRect(6, 31, 112, 46);
      c.strokeStyle = '#34303f';
      c.strokeRect(6.5, 31.5, 111, 45);
      lines.forEach((line, ix) => this.glyph(line, 10, 40 + ix * 7.5, 0, 0.62, 1, line === 'ret' ? '#7ee0a1' : '#8b8598', 1));
    }

    // ret: the hole swallows the screen.
    const { gulpFrom, gulpTo } = ORBIT_PHASES;
    if (u > gulpFrom) {
      const gr = R + Math.hypot(sw, sh) * Math.pow(smooth(gulpFrom, gulpTo, u), 3);
      c.fillStyle = '#000';
      c.beginPath();
      c.arc(hx, hy, gr, 0, Math.PI * 2);
      c.fill();
    }
  }

  dispose() {
    this.canvas.width = 0;
    this.canvas.height = 0;
  }
}

function mix(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a);
  const B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i]!, t))).join(',')})`;
}
