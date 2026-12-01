/**
 * Singularity pull, "orbit" look: the real RHS stack unwinds into orbit around the Landauer point.
 *
 * The live scene keeps running under the hole. The HUD's cards (the bar's groups, any open panel) leave first: each
 * flies onto one of the innermost orbits, so they are also the first swallowed. The stack's bottom block (Landauer) pops first, flies into the point and
 * lights it. Every other block then pops off the bottom of the real stack (a clone of the block flies; the stack's own
 * strata rule unsquashes one older layer per pop) and settles into its own ring, written in the stack's 5×7 bitmap font
 * with its 9×9 icon at the same pixel size as on the stack. Rings fill inside-out in pop order and turn at ω ∝ r^-1.5
 * on a tilted disk. They decay inner-first while the stack's real frame counter runs to 0; then the hole swallows the
 * screen (Acts 2–4 take it from there).
 */
import { ENDLESS_LAYERS, type LayerId } from '../core/layers';
import { LAYER_ART } from '../layers';
import type { LayerTheme } from '../ui/layer-stack';
import { GLYPH_H, GLYPH_W, SPACE_W, WATERMARK_GLYPHS, lineWidth } from './v4/watermark';

/** Act 1 length for this look; the timeline below runs on u = p · U_END so the gulp lands right at the blackout. */
export const ORBIT_PULL_MS = 6300;
const U_END = 0.9;

export const ORBIT_PHASES = {
  /** The HUD cards leave for their orbits, one every cardStagger. */
  cardsJoin: 0.005,
  cardStagger: 0.02,
  /** The bottom block (Landauer) pops and the hole lights. */
  ignite: 0.09,
  /** First and last of the other pops (deepest first, accelerating). */
  firstPop: 0.12,
  lastPop: 0.44,
  /** Ring decay window: innermost ring starts at swallowFrom, outermost ends at swallowTo. */
  swallowFrom: 0.47,
  swallowTo: 0.83,
  /** The hole grows over the whole screen. */
  gulpFrom: 0.85,
  gulpTo: 0.9,
} as const;
const SWALLOW_DUR = 0.12;
const FLY_DUR = 0.07;
const CARD_FLY = 0.08;
/** The RHS stack's rule: the deepest this-many blocks are full, the older ones squashed strata. */
const EXPANDED = 10;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** When layer `i` (0 = top of the stack) pops off. The bottom goes first; the rest accelerate. */
export function popAt(i: number, n: number): number {
  if (i === n - 1) return ORBIT_PHASES.ignite;
  const { firstPop, lastPop } = ORBIT_PHASES;
  return firstPop + (lastPop - firstPop) * (1 - Math.pow(i / (n - 2), 1.8));
}

/** When ring `j` of `rings` (0 = innermost) starts its plunge. */
export function swallowAt(j: number, rings: number): number {
  const { swallowFrom, swallowTo } = ORBIT_PHASES;
  return swallowFrom + (swallowTo - SWALLOW_DUR - swallowFrom) * (j / Math.max(1, rings - 1));
}

/**
 * Frames still on screen at timeline position u for a stack of n layers whose rings sit outside `inner` card rings:
 * counts down as the stack's rings are swallowed, 0 from swallowTo on.
 */
export function framesLeft(u: number, n: number, total: number, inner = 0): number {
  if (u >= ORBIT_PHASES.swallowTo) return 0;
  const rings = inner + n - 1;
  let gone = 0;
  for (let j = inner; j < rings; j++) gone += smooth(swallowAt(j, rings), swallowAt(j, rings) + SWALLOW_DUR, u);
  return Math.round(total * (1 - gone / (n - 1)));
}

/** When HUD card k leaves for its orbit. */
export const cardJoinAt = (k: number) => ORBIT_PHASES.cardsJoin + ORBIT_PHASES.cardStagger * k;

/** Map Act 1 progress p ∈ [0, 1] onto the orbit timeline. */
export const orbitU = (p: number) => clamp01(p) * U_END;

/** The real RHS stack, handed over by the HUD. */
export interface OrbitStack {
  /** Block elements, top to bottom, each with `data-layer`. */
  blocks: HTMLElement[];
  /** Show `n` on the stack's frame counter. */
  setFrames(n: number): void;
}

export interface OrbitSetup {
  root: HTMLElement;
  /** CSS viewport size and the scene canvas's CSS rect + pixel grid (for the pixel-art disk). */
  vw: number;
  vh: number;
  scene: { left: number; top: number; width: number; height: number; sw: number; sh: number };
  /** The Landauer point in CSS px. */
  hole: { x: number; y: number };
  /** Frames at the start (the counter runs from here to 0). */
  frames: number;
  /** Null when the stack is off or hidden: the rings then fade in where they form. */
  stack: OrbitStack | null;
  /** The HUD cards that join the orbit first: their CSS-px centre and size at the start. */
  cards: { cx: number; cy: number; w: number; h: number }[];
  /** Convert a client rect coordinate to CSS px (UI zoom). */
  toCss: (px: number) => number;
  onPop: (id: LayerId) => void;
}

interface Ring {
  id: LayerId;
  theme: LayerTheme;
  name: string;
  /** Label pixel scale: 2 for short names, 1 for long ones, like the stack. */
  scale: number;
  el: HTMLElement | null;
  flyer: HTMLElement | null;
  /** Flyer start: its rect's left-middle in CSS px, and its height. */
  from: { x: number; y: number; h: number } | null;
  popped: boolean;
}

const K = 0.5; // disk tilt: vertical squash of every orbit
const RED = '#ff4030';
const RED_STEPS = 5;
const ICON = '\u0000';

export class OrbitPull {
  private rings: Ring[];
  private disk: { f: number; a: number }[];
  private diskCanvas: HTMLCanvasElement;
  private dctx: CanvasRenderingContext2D;
  private sprites = new Map<string, HTMLCanvasElement>();
  private r0: number;
  private gap: number;
  private touched: { el: HTMLElement; display: string; strata: boolean }[] = [];
  private lastFrames = -1;
  /** Card rings (innermost) and all rings. */
  private m: number;
  private ringCount: number;

  constructor(private s: OrbitSetup) {
    const fromStack = s.stack?.blocks ?? [];
    const ids = fromStack.length > 0 ? fromStack.map((el) => el.dataset.layer as LayerId) : ENDLESS_LAYERS.map((l) => l.id);
    this.rings = ids.map((id, i) => {
      const layer = ENDLESS_LAYERS.find((l) => l.id === id);
      if (!layer) throw new Error(`singularity orbit: stack block ${id} is not an Endless layer`);
      const name = layer.name.toUpperCase();
      return {
        id,
        theme: LAYER_ART[id].stackTheme,
        name,
        scale: lineWidth(name) <= 78 ? 2 : 1,
        el: fromStack[i] ?? null,
        flyer: null,
        from: null,
        popped: false,
      };
    });
    for (const r of this.rings) {
      if (!/^#[0-9a-f]{6}$/i.test(r.theme.accent)) throw new Error(`singularity orbit: ${r.id} accent ${r.theme.accent} is not #rrggbb`);
    }
    for (const el of fromStack) this.touched.push({ el, display: el.style.display, strata: el.classList.contains('is-strata') });

    let seed = 7;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    this.disk = Array.from({ length: 260 }, () => ({ f: Math.pow(rnd(), 1.6), a: rnd() * Math.PI * 2 }));
    this.diskCanvas = document.createElement('canvas');
    this.diskCanvas.width = s.scene.sw;
    this.diskCanvas.height = s.scene.sh;
    const dctx = this.diskCanvas.getContext('2d');
    if (!dctx) throw new Error('singularity orbit: no 2D context');
    this.dctx = dctx;

    // Orbits fit the screen around the hole (the outer ones may run off the sides, never off the top or bottom).
    const px = s.scene.width / s.scene.sw;
    this.m = s.cards.length;
    this.ringCount = this.m + this.rings.length - 1;
    this.r0 = 22 * px;
    const rMax = Math.min(0.46 * s.vw, (Math.min(s.hole.y, s.vh - s.hole.y) - 16) / K);
    this.gap = Math.max(4, (rMax - this.r0) / Math.max(1, this.ringCount - 1));
  }

  /** Pixel sprite of one glyph (or the ring's icon) in the ring's colours, reddened by `t` (quantized, cached). */
  private sprite(ch: string, ring: Ring, t: number): HTMLCanvasElement {
    const step = Math.round(clamp01(t) * RED_STEPS);
    const key = `${ring.id}|${ch}|${step}`;
    const hit = this.sprites.get(key);
    if (hit) return hit;
    const c = document.createElement('canvas');
    const cx = c.getContext('2d');
    if (!cx) throw new Error('singularity orbit: no 2D context');
    const red = step / RED_STEPS;
    if (ch === ICON) {
      c.width = 9;
      c.height = 9;
      const pal: Record<string, string> = { '#': ring.theme.accent, '+': ring.theme.hi, '.': 'rgba(235,230,214,0.35)' };
      ring.theme.icon.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
          const col = pal[row[x]!];
          if (!col) continue;
          cx.fillStyle = /^#[0-9a-f]{6}$/i.test(col) ? mix(col, RED, red) : col;
          cx.fillRect(x, y, 1, 1);
        }
      });
    } else {
      const rows = WATERMARK_GLYPHS[ch];
      if (!rows) throw new Error(`singularity orbit: no bitmap glyph for ${JSON.stringify(ch)}`);
      c.width = GLYPH_W;
      c.height = GLYPH_H;
      cx.fillStyle = mix(ring.theme.accent, RED, red);
      for (let y = 0; y < GLYPH_H; y++) for (let x = 0; x < GLYPH_W; x++) if (rows[y]![x] === '1') cx.fillRect(x, y, 1, 1);
    }
    this.sprites.set(key, c);
    return c;
  }

  /** Ring j's radius and decay at timeline u (j = 0 innermost). */
  private orbit(j: number, u: number, R: number) {
    const dec = smooth(swallowAt(j, this.ringCount), swallowAt(j, this.ringCount) + SWALLOW_DUR, u);
    const r = lerp(this.r0 + j * this.gap, R * 0.9, Math.pow(dec, 2.2));
    return { r, dec };
  }

  /** Where ring i's text begins: it turns at ω ∝ r^-1.5. */
  private ringStartAngle(i: number, r: number, t: number): number {
    const px = this.s.scene.width / this.s.scene.sw;
    const om = 0.77 * Math.pow((40 * px) / r, 1.5);
    return i * 0.7 - t * om;
  }

  private pop(i: number) {
    const ring = this.rings[i]!;
    ring.popped = true;
    this.s.onPop(ring.id);
    const el = ring.el;
    if (!el || !el.isConnected) return;
    const r = el.getBoundingClientRect();
    const toCss = this.s.toCss;
    if (r.width > 0) {
      const flyer = el.cloneNode(true) as HTMLElement;
      flyer.classList.remove('is-tip-auto', 'is-tip-pinned', 'ls-enter', 'ls-bump', 'ls-bump-soft', 'ls-crunch');
      flyer.classList.add('sg-pop-flyer');
      flyer.removeAttribute('tabindex');
      flyer.setAttribute('aria-hidden', 'true');
      Object.assign(flyer.style, {
        left: `${toCss(r.left)}px`,
        top: `${toCss(r.top)}px`,
        width: `${toCss(r.width)}px`,
        height: `${toCss(r.height)}px`,
      });
      this.s.root.append(flyer);
      ring.flyer = flyer;
      ring.from = { x: toCss(r.left), y: toCss(r.top + r.height / 2), h: toCss(r.height) };
    }
    el.style.display = 'none';
    // The stack's own rule: only the deepest EXPANDED remaining blocks are full.
    const left = this.rings.filter((rg) => !rg.popped && rg.el);
    const squash = left.length - EXPANDED;
    left.forEach((rg, k) => rg.el!.classList.toggle('is-strata', k < squash));
  }

  /** Draw Act 1 at progress p onto the CSS-px background context `ctx` (drawn at `bgScale` device px per CSS px). */
  render(ctx: CanvasRenderingContext2D, p: number, bgScale: number) {
    const u = orbitU(p);
    const t = (p * ORBIT_PULL_MS) / 1000;
    const { vw, vh, hole, scene } = this.s;
    const n = this.rings.length;
    const px = scene.width / scene.sw;

    for (let i = n - 1; i >= 0; i--) if (!this.rings[i]!.popped && u >= popAt(i, n)) this.pop(i);
    const frames = framesLeft(u, n, this.s.frames, this.m);
    if (frames !== this.lastFrames) {
      this.lastFrames = frames;
      this.s.stack?.setFrames(frames);
    }

    // The live scene dims under the hole, then goes dark as the orbits fall in.
    ctx.setTransform(bgScale, 0, 0, bgScale, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = `rgba(0,0,0,${(0.55 * smooth(0, 0.14, u) + 0.45 * smooth(0.45, 0.85, u)).toFixed(3)})`;
    ctx.fillRect(0, 0, vw, vh);

    const lit = smooth(ORBIT_PHASES.ignite, ORBIT_PHASES.ignite + 0.07, u);
    const Rs = 5 + 5 * lit; // scene px
    const R = Rs * px; // CSS px
    const phase = t * (1.4 + 4 * u * u);
    const hs = { x: (hole.x - scene.left) / px, y: (hole.y - scene.top) / px };

    const blitDisk = (part: 'back' | 'core' | 'front') => {
      const d = this.dctx;
      d.clearRect(0, 0, scene.sw, scene.sh);
      if (part === 'core') {
        if (lit <= 0) return;
        d.fillStyle = '#000';
        d.beginPath();
        d.arc(hs.x, hs.y, Rs, 0, Math.PI * 2);
        d.fill();
        d.globalAlpha = lit;
        d.strokeStyle = '#9ce0ff';
        d.lineWidth = 1;
        d.beginPath();
        d.arc(hs.x, hs.y, Rs + 0.5, 0, Math.PI * 2);
        d.stroke();
        d.globalAlpha = 1;
      } else {
        this.drawDisk(hs.x, hs.y, Rs, phase, lit, part);
      }
      ctx.setTransform(bgScale, 0, 0, bgScale, 0, 0);
      ctx.drawImage(this.diskCanvas, scene.left, scene.top, scene.width, scene.height);
    };

    blitDisk('back');
    this.drawRings(ctx, 'back', u, t, R, bgScale);
    blitDisk('core');
    this.drawRings(ctx, 'front', u, t, R, bgScale);
    blitDisk('front');
    ctx.setTransform(bgScale, 0, 0, bgScale, 0, 0);
    this.moveFlyers(u, t, R);

    const { gulpFrom, gulpTo } = ORBIT_PHASES;
    if (u > gulpFrom) {
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(hole.x, hole.y, R + Math.hypot(vw, vh) * Math.pow(smooth(gulpFrom, gulpTo, u), 3), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawDisk(hx: number, hy: number, R: number, phase: number, alpha: number, half: 'back' | 'front') {
    if (alpha <= 0) return;
    const c = this.dctx;
    for (const p of this.disk) {
      const rr = R * (1.35 + 2.6 * p.f);
      const a = p.a + phase * Math.pow((R * 1.35) / rr, 1.5);
      if (Math.sin(a) < 0 !== (half === 'back')) continue;
      const dop = 0.55 + 0.45 * -Math.cos(a); // the side coming toward us is brighter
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

  /** Ring text: the icon, then the name in the stack's bitmap font, one sprite per glyph along the orbit. */
  private drawRings(ctx: CanvasRenderingContext2D, pass: 'back' | 'front', u: number, t: number, R: number, bs: number) {
    const n = this.rings.length;
    const { hole } = this.s;
    for (let i = 0; i < n - 1; i++) {
      const ring = this.rings[i]!;
      if (!ring.popped) continue;
      const p0 = popAt(i, n);
      // The ring text takes over from the flying block as it lands (or fades in when there is no stack).
      const arrive = smooth(p0 + FLY_DUR * 0.75, p0 + FLY_DUR, u);
      if (arrive <= 0) continue;
      const { r, dec } = this.orbit(this.m + n - 2 - i, u, R);
      if (r < R * 1.05) continue;
      const alphaBase = arrive * (1 - smooth(0.85, 1, dec));
      if (alphaBase <= 0.01) continue;
      const near = 1 - smooth(R, R * 5, r);
      const red = Math.max(near, dec * 0.6);
      // A 2× label that would overlap itself on a short orbit drops to 1×.
      const sc = lineWidth(ring.name) * ring.scale > 2 * Math.PI * r * 0.75 ? 1 : ring.scale;
      let a = this.ringStartAngle(i, r, t);
      const items: [string, number][] = [[ICON, 12], ...[...ring.name].map((ch): [string, number] => [ch, ch === ' ' ? SPACE_W : GLYPH_W + 1])];
      for (const [ch, adv] of items) {
        const w = adv * sc;
        const am = a + w / 2 / r;
        a += w / r;
        if (ch === ' ') continue;
        if (Math.sin(am) < 0 !== (pass === 'back')) continue;
        const x = hole.x + r * Math.cos(am);
        const y = hole.y + r * Math.sin(am) * K;
        const rot = Math.atan2(Math.cos(am) * K, -Math.sin(am));
        const dop = 0.55 + 0.45 * -Math.cos(am);
        const spr = this.sprite(ch, ring, red);
        const sx = sc * (1 + 1.4 * near);
        const sy = sc * (1 - 0.4 * near);
        const cs = Math.cos(rot);
        const sn = Math.sin(rot);
        ctx.globalAlpha = alphaBase * (0.4 + 0.6 * dop);
        ctx.setTransform(bs * cs * sx, bs * sn * sx, -bs * sn * sy, bs * cs * sy, bs * x, bs * y);
        ctx.drawImage(spr, -spr.width / 2, -spr.height / 2);
      }
    }
    ctx.globalAlpha = 1;
  }

  /** Popped blocks fly from the stack to where their ring text begins, turning onto the orbit, then hand over. */
  private moveFlyers(u: number, t: number, R: number) {
    const n = this.rings.length;
    const { hole } = this.s;
    this.rings.forEach((ring, i) => {
      const f = ring.flyer;
      if (!f || !ring.from) return;
      const p0 = popAt(i, n);
      const fly = smooth(p0, p0 + FLY_DUR, u);
      if (fly >= 1) {
        f.remove();
        ring.flyer = null;
        return;
      }
      let tx: number;
      let ty: number;
      let rot = 0;
      let endScale: number;
      if (i === n - 1) {
        // Landauer falls straight into the point.
        tx = hole.x;
        ty = hole.y;
        endScale = 0.05;
      } else {
        const { r } = this.orbit(this.m + n - 2 - i, u, R);
        const a = this.ringStartAngle(i, r, t);
        tx = hole.x + r * Math.cos(a);
        ty = hole.y + r * Math.sin(a) * K;
        rot = Math.atan2(Math.cos(a) * K, -Math.sin(a));
        endScale = (GLYPH_H * ring.scale + 4) / Math.max(1, ring.from.h);
      }
      const arc = Math.sin(fly * Math.PI) * -60; // lift off the stack before curving into orbit
      const dx = (tx - ring.from.x) * fly;
      const dy = (ty - ring.from.y) * fly + arc;
      const sc = lerp(1, endScale, fly);
      f.style.transformOrigin = '0 50%';
      f.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${((rot * fly * 180) / Math.PI).toFixed(1)}deg) scale(${sc.toFixed(3)})`;
      f.style.opacity = String(1 - smooth(0.8, 1, fly));
    });
  }

  /**
   * Where HUD card k sits at Act 1 progress p, as a CSS transform relative to its starting centre, plus its opacity
   * and redshift (0..1). It flies out to its orbit (innermost rings), turns with it, and plunges first.
   */
  cardPose(k: number, p: number): { dx: number; dy: number; rotDeg: number; scale: number; opacity: number; red: number } {
    const card = this.s.cards[k];
    if (!card) throw new Error(`singularity orbit: no card ${k}`);
    const u = orbitU(p);
    const t = (p * ORBIT_PULL_MS) / 1000;
    const { hole, scene } = this.s;
    const px = scene.width / scene.sw;
    const R = (5 + 5 * smooth(ORBIT_PHASES.ignite, ORBIT_PHASES.ignite + 0.07, u)) * px;
    const j0 = cardJoinAt(k);
    const fly = smooth(j0, j0 + CARD_FLY, u);
    const { r, dec } = this.orbit(k, u, R);
    const om = 0.77 * Math.pow((40 * px) / r, 1.5);
    const a = 1.1 + (k * 2 * Math.PI) / Math.max(1, this.m) - t * om;
    const tx = hole.x + r * Math.cos(a);
    const ty = hole.y + r * Math.sin(a) * K;
    const tan = Math.atan2(Math.cos(a) * K, -Math.sin(a));
    // Shrink to a fraction of the orbit so a card reads as a card in orbit, not a wall across it.
    const fit = Math.min(0.5, (0.3 * 2 * Math.PI * r * 0.75) / Math.max(1, card.w), (this.gap * 1.6) / Math.max(1, card.h));
    const arc = Math.sin(fly * Math.PI) * -40;
    const near = 1 - smooth(R, R * 5, r);
    const dop = 0.55 + 0.45 * -Math.cos(a);
    // Behind the hole the disk hides it (the DOM sits above the canvas, so fade it out there).
    const behind = Math.sin(a) < 0 && Math.abs(tx - hole.x) < R * 1.6 ? 1 - near * 0.5 : 0;
    return {
      dx: (tx - card.cx) * fly,
      dy: (ty - card.cy) * fly + arc,
      rotDeg: ((tan * fly) * 180) / Math.PI,
      scale: lerp(1, fit * (1 + 0.6 * near), fly),
      opacity: lerp(1, 0.45 + 0.55 * dop, fly) * (1 - smooth(0.7, 1, dec)) * (1 - behind * fly),
      red: Math.max(near, dec * 0.6) * fly,
    };
  }

  /** Remove the flyers and put the real stack back as it was. */
  dispose() {
    for (const r of this.rings) r.flyer?.remove();
    for (const { el, display, strata } of this.touched) {
      el.style.display = display;
      el.classList.toggle('is-strata', strata);
    }
    this.s.stack?.setFrames(this.s.frames);
    this.diskCanvas.width = 0;
    this.diskCanvas.height = 0;
  }
}

function mix(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a);
  const B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i]!, t))).join(',')})`;
}
