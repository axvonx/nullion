/**
 * Singularity pull, "orbit" look: everything on screen goes into orbit around the Landauer Limit's black hole.
 *
 * The hole is the room's own (`black-hole.ts`). When the player reaches it, it wakes: a 3D room is told how hot its disk
 * has become and how fast it turns, and lets its things fall in; over a still picture only the horizon brightens. Then,
 * in order, each lifting off and spiralling onto its own orbit:
 *   1. the player's cursor (the scene still draws it, at the pose given here);
 *   2. the HUD cards (the bar's groups, any open panel: the real elements, moved with transforms);
 *   3. the RHS stack, popped off the bottom: Landauer falls straight in, every other block (a clone flies; the stack's
 *      own strata rule unsquashes one older layer per pop) becomes a ring of its name in the stack's bitmap font.
 * Orbits turn at ω ∝ r^-1.5 on the disk's tilted plane and decay inside-out (cards, then the stack; the stack's frame
 * counter hides for the finale). The cursor, innermost, holds on longest and falls in last; then the hole swallows the
 * screen (Acts 2–4 take it from there).
 */
import { clamp01, lerp } from '#src/core/math';
import { ENDLESS_LAYERS, type LayerId } from '#src/core/layers';
import { LAYER_ART } from '#src/layers/index';
import type { LayerTheme } from '#src/ui/layer-stack';
import type { ScoreBed, ScoreCues } from '#src/audio/singularity-score';
import { HOLE, type HoleSpot, type HoleWake, type OrbitPose } from './black-hole';
import { GLYPH_H, GLYPH_W, SPACE_W, LETTERS, lineWidth } from './pixel-letters';

/**
 * Act 1 for this look: the hole wakes (ORBIT_WAKE_MS: the horizon brightens and throbs, the disk warms; it only starts
 * to spin near the end), then the main timeline (ORBIT_MAIN_MS) runs on u = main progress · U_END, so the gulp lands
 * right at the blackout.
 */
export const ORBIT_WAKE_MS = 2800;
export const ORBIT_MAIN_MS = 6300;
export const ORBIT_PULL_MS = ORBIT_WAKE_MS + ORBIT_MAIN_MS;
const U_END = 0.9;
/** The disk starts to spin up this far into the wake. */
const SPIN_FROM = 0.62;

export const ORBIT_PHASES = {
  /** The cursor leaves for its orbit. */
  cursorJoin: 0.015,
  /** The room's things follow; the score has a note every entityStagger (the stagger stops growing after 10). */
  entitiesJoin: 0.035,
  entityStagger: 0.006,
  /** The HUD cards follow, one every cardStagger. */
  cardsJoin: 0.06,
  cardStagger: 0.01,
  /** The stack's bottom block (Landauer) falls in. */
  landauerPop: 0.12,
  /** First and last of the other pops (deepest first, accelerating). */
  firstPop: 0.15,
  lastPop: 0.46,
  /** Ring decay window: the innermost decaying ring starts at swallowFrom, the outermost ends at swallowTo. */
  swallowFrom: 0.49,
  swallowTo: 0.83,
  /** The cursor, last of all, falls in. */
  cursorFallFrom: 0.8,
  cursorFallTo: 0.86,
  /** The hole grows over the whole screen. */
  gulpFrom: 0.85,
  gulpTo: 0.9,
} as const;
const SWALLOW_DUR = 0.12;
const FLY_DUR = 0.07;
/** How long the things of a 3D room take to fall in, one after the other. */
const THINGS_FALL = 0.36;
const JOIN_DUR = 0.08;
/** The RHS stack's rule: the deepest this-many blocks are full, the older ones squashed strata. */
const EXPANDED = 10;
/** Orbits from the hole out: the cursor's, a clear stretch where the room's own things circle, the cards', then one per stack layer but Landauer. */
const ENTITY_RINGS = 3;
const CARD_RINGS = 2;
/** Rings that decay before the stack's (the clear stretch and the cards); the cursor's never decays, it falls at the end. */
export const INNER_RINGS = ENTITY_RINGS + CARD_RINGS;

const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** When layer `i` (0 = top of the stack) pops off. The bottom goes first; the rest accelerate. */
export function popAt(i: number, n: number): number {
  if (i === n - 1) return ORBIT_PHASES.landauerPop;
  const { firstPop, lastPop } = ORBIT_PHASES;
  return firstPop + (lastPop - firstPop) * (1 - Math.pow(i / (n - 2), 1.8));
}

/** When decaying ring `k` of `count` (0 = innermost decaying ring) starts its plunge. */
export function swallowAt(k: number, count: number): number {
  const { swallowFrom, swallowTo } = ORBIT_PHASES;
  return swallowFrom + (swallowTo - SWALLOW_DUR - swallowFrom) * (k / Math.max(1, count - 1));
}


export const entityJoinAt = (k: number) => ORBIT_PHASES.entitiesJoin + ORBIT_PHASES.entityStagger * Math.min(k, 10);
export const cardJoinAt = (k: number) => ORBIT_PHASES.cardsJoin + ORBIT_PHASES.cardStagger * k;

/** Map main-timeline progress ∈ [0, 1] onto the orbit timeline. */
export const orbitU = (p: number) => clamp01(p) * U_END;

/** Act 1 progress p (wake + main) → ms since Act 1 began, and the main timeline's u and seconds. */
/** The disk's extra spin speed (rad/s at the inner edge) at ms: eases in from SPIN_FROM, then grows with the pull. */
function spinSpeed(ms: number): number {
  const W = ORBIT_WAKE_MS;
  const u = orbitU(Math.max(0, ms - W) / ORBIT_MAIN_MS);
  return smooth(W * SPIN_FROM, W * 1.05, ms) * (0.9 + 9 * u * u);
}

/** The extra spin's angle by ms: the integral of spinSpeed, so the disk speeds up smoothly and never lurches. */
function spinUp(ms: number): number {
  const from = ORBIT_WAKE_MS * SPIN_FROM;
  if (ms <= from) return 0;
  const steps = Math.ceil((ms - from) / 10);
  const h = (ms - from) / steps;
  let acc = 0;
  for (let k = 0; k < steps; k++) acc += spinSpeed(from + (k + 0.5) * h);
  return (acc * h) / 1000;
}

function clockOf(p: number): { ms: number; u: number; t: number } {
  const ms = clamp01(p) * ORBIT_PULL_MS;
  const main = Math.max(0, ms - ORBIT_WAKE_MS);
  return { ms, u: orbitU(main / ORBIT_MAIN_MS), t: main / 1000 };
}

/** The real RHS stack, handed over by the HUD. */
export interface OrbitStack {
  /** Block elements, top to bottom, each with `data-layer`. */
  blocks: HTMLElement[];
  /** The stack's frame counter: it has no place in the finale and hides at the start. */
  counter: HTMLElement;
}

export interface OrbitSetup {
  root: HTMLElement;
  /** CSS viewport size and the scene canvas's CSS rect + pixel grid. */
  vw: number;
  vh: number;
  scene: { left: number; top: number; width: number; height: number; sw: number; sh: number };
  /** Where the room's hole is this frame, in CSS px (read every frame: the finale and the room stay one hole). */
  hole: () => HoleSpot;
  /** Wake a 3D room's own hole: the room draws its disk, not the finale. */
  wake: (w: HoleWake) => void;
  /** Null when the stack is off or hidden: the rings then fade in where they form. */
  stack: OrbitStack | null;
  /** The HUD cards: their CSS-px centre and size at the start. */
  cards: { cx: number; cy: number; w: number; h: number }[];
  /** Convert a client rect coordinate to CSS px (UI zoom). */
  toCss: (px: number) => number;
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

/** Something in orbit (the cursor, a card): its ring, where it started (CSS px), and when it left. */
interface Body {
  ring: number;
  x0: number;
  y0: number;
  size: number;
  join: number;
  /** Its own angle around the hole at the start, so it spirals out from where it is. */
  a0: number;
}

const K = HOLE.tilt; // every orbit lies in the disk's tilted plane
const RED = '#ff4030';
const RED_STEPS = 5;
const ICON = '\u0000';

/** Seconds from the main pull's start for orbit progress u. */
const sec = (u: number) => (u / U_END) * (ORBIT_MAIN_MS / 1000);

/** The score's fixed timeline (the same every finale, so its bed is rendered once, ahead of time). */
export function orbitScoreBed(): ScoreBed {
  const P = ORBIT_PHASES;
  const wakeSec = ORBIT_WAKE_MS / 1000;
  return {
    wakeSec,
    hold: wakeSec + 1.5,
    fade: 1.6,
    pull: ORBIT_MAIN_MS / 1000,
    landauer: sec(P.landauerPop),
    lastPop: sec(P.lastPop),
    cursorFall: sec(P.cursorFallFrom),
    gulp: sec(P.gulpFrom),
  };
}

export class OrbitPull {
  private rings: Ring[];
  /** The horizon of a still picture's hole, at the scene's own pixels. */
  private coreCanvas: HTMLCanvasElement;
  private cctx: CanvasRenderingContext2D;
  private sprites = new Map<string, HTMLCanvasElement>();
  /** CSS px per scene px. */
  private px: number;
  private r0: number;
  private gap: number;
  private ringCount: number;
  private touched: { el: HTMLElement; display: string; strata: boolean }[] = [];
  private counterVisibility = '';
  /** The latest Act 1 progress, for the world's draw (which asks for poses between our frames). */
  private p = 0;
  private bodies = new Map<object, Body>();
  /** The hole this frame (CSS px). */
  private hole: HoleSpot;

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
    if (s.stack) {
      this.counterVisibility = s.stack.counter.style.visibility;
      s.stack.counter.style.visibility = 'hidden';
    }

    this.coreCanvas = document.createElement('canvas');
    this.coreCanvas.width = s.scene.sw;
    this.coreCanvas.height = s.scene.sh;
    const cctx = this.coreCanvas.getContext('2d');
    if (!cctx) throw new Error('singularity orbit: no 2D context');
    this.cctx = cctx;

    // Orbits fill the screen out from just past the shadow (the outer ones may run off the sides, not the top/bottom).
    this.px = s.scene.width / s.scene.sw;
    this.ringCount = 1 + INNER_RINGS + this.rings.length - 1;
    // Orbits are fitted to the hole in the middle of the screen (the finale centres it before it starts).
    this.hole = s.hole();
    this.r0 = this.hole.r * 1.45;
    const rMax = Math.min(0.62 * s.vw, (s.scene.height / 2 - 6) / K);
    this.gap = Math.max(4, (rMax - this.r0) / Math.max(1, this.ringCount - 1));
  }

  // ---------------------------------------------------------------------------------------------
  // Orbits

  /** Ring j's radius (CSS px) and decay at timeline u. Ring 0 (the cursor's) never decays: the cursor falls at the end. */
  private orbit(j: number, u: number, R: number) {
    const base = this.r0 + j * this.gap;
    if (j === 0) {
      const fall = smooth(ORBIT_PHASES.cursorFallFrom, ORBIT_PHASES.cursorFallTo, u);
      return { r: lerp(base, R * 0.9, fall * fall), dec: fall };
    }
    const count = this.ringCount - 1;
    const k = j - 1;
    const dec = smooth(swallowAt(k, count), swallowAt(k, count) + SWALLOW_DUR, u);
    return { r: lerp(base, R * 0.9, Math.pow(dec, 2.2)), dec };
  }

  /** Angular speed at radius r (CSS px): Keplerian, brisk enough to read as a whirlpool. */
  private omega(r: number): number {
    return 1.15 * Math.pow((this.hole.r * 3) / r, 1.5);
  }

  private holeR(): number {
    return this.hole.r;
  }

  private stackRing(i: number): number {
    return 1 + INNER_RINGS + (this.rings.length - 2 - i);
  }

  /**
   * Pose of a body on its orbit at u, in CSS px: it lifts off from (x0, y0) at `join`, spirals onto ring `ring` from its
   * own angle, and turns with it. `fit` is the scale it settles at. Hidden behind the shadow; fades as its orbit decays.
   */
  private bodyPose(b: Body, u: number, t: number, fit: number) {
    const { hole } = this;
    const R = this.holeR();
    const fly = smooth(b.join, b.join + JOIN_DUR, u);
    const { r, dec } = this.orbit(b.ring, u, R);
    const tJoin = (b.join / U_END) * (ORBIT_MAIN_MS / 1000);
    const a = b.a0 - (t - tJoin) * this.omega(r);
    const tx = hole.x + r * Math.cos(a);
    const ty = hole.y + r * Math.sin(a) * K;
    const tan = Math.atan2(Math.cos(a) * K, -Math.sin(a));
    const lift = Math.sin(fly * Math.PI) * -18 * this.px;
    const near = 1 - smooth(R, R * 1.6, r);
    const dop = 0.55 + 0.45 * -Math.cos(a);
    const behind = Math.sin(a) < 0 && behindShadow(tx - hole.x, ty - hole.y, R * 1.05) ? fly : 0;
    return {
      x: lerp(b.x0, tx, fly),
      y: lerp(b.y0, ty, fly) + lift,
      rot: wrap(tan) * fly,
      scale: lerp(1, fit * (1 + 0.5 * near), fly),
      alpha: lerp(1, 0.5 + 0.5 * dop, fly) * (1 - smooth(0.7, 1, dec)) * (1 - behind),
      red: Math.max(near, dec * 0.6) * fly,
    };
  }

  /** The scene's cursor, in orbit: called by the scene's draw with the cursor's resting centre (scene px). */
  readonly cursorWarp = (key: object, x: number, y: number): OrbitPose | null => {
    const b = this.body(key, 0, x, y, 12, ORBIT_PHASES.cursorJoin);
    const c = clockOf(this.p);
    const q = this.bodyPose(b, c.u, c.t, 1);
    return this.toScene(q);
  };

  /** Card k's pose (CSS transform relative to its start, opacity, redshift 0..1). */
  cardPose(k: number, p: number): { dx: number; dy: number; rotDeg: number; scale: number; opacity: number; red: number } {
    const card = this.s.cards[k];
    if (!card) throw new Error(`singularity orbit: no card ${k}`);
    const b = this.bodyCss(card, k);
    const fit = Math.min(0.5, (0.3 * 2 * Math.PI * this.r0) / Math.max(1, card.w), (this.gap * 1.6) / Math.max(1, card.h));
    const c = clockOf(p);
    const q = this.bodyPose(b, c.u, c.t, fit);
    return { dx: q.x - card.cx, dy: q.y - card.cy, rotDeg: (q.rot * 180) / Math.PI, scale: q.scale, opacity: q.alpha, red: q.red };
  }

  private cardBodies: Body[] = [];
  private bodyCss(card: { cx: number; cy: number; w: number; h: number }, k: number): Body {
    let b = this.cardBodies[k];
    if (!b) {
      const { hole } = this;
      b = {
        ring: 1 + ENTITY_RINGS + (k % CARD_RINGS),
        x0: card.cx,
        y0: card.cy,
        size: Math.max(card.w, card.h),
        join: cardJoinAt(k),
        a0: Math.atan2((card.cy - hole.y) / K, card.cx - hole.x),
      };
      this.cardBodies[k] = b;
    }
    return b;
  }

  /** A world body by key, created on first sight at its scene-px resting centre. */
  private body(key: object, ring: number, x: number, y: number, size: number, join: number): Body {
    let b = this.bodies.get(key);
    if (!b) {
      const { scene } = this.s;
      const { hole } = this;
      const cx = scene.left + x * this.px;
      const cy = scene.top + y * this.px;
      b = { ring, x0: cx, y0: cy, size, join, a0: Math.atan2((cy - hole.y) / K, cx - hole.x) };
      this.bodies.set(key, b);
    }
    return b;
  }


  /** A CSS-px pose to the scene's px. */
  private toScene(q: { x: number; y: number; rot: number; scale: number; alpha: number }): OrbitPose {
    const { scene } = this.s;
    return { x: (q.x - scene.left) / this.px, y: (q.y - scene.top) / this.px, rot: q.rot, scale: q.scale, alpha: q.alpha };
  }

  /**
   * The score's cue times (src/audio/singularity-score.ts), in seconds from the main pull's start, read off this very
   * timeline so the music lands on what the screen does.
   */
  scoreCues(): ScoreCues {
    const n = this.rings.length;
    const count = INNER_RINGS + n - 1;
    const P = ORBIT_PHASES;
    return {
      joins: [
        { t: sec(P.cursorJoin), kind: 'cursor' as const, k: 0, pan: 0 },
        ...Array.from({ length: 10 }, (_, k) => ({ t: sec(entityJoinAt(k)), kind: 'entity' as const, k: k + 1, pan: Math.sin(k * 2.3) * 0.8 })),
        ...this.s.cards.map((_, k) => ({ t: sec(cardJoinAt(k)), kind: 'card' as const, k: k + 11, pan: [-0.8, 0, 0.8][k % 3]! })),
      ],
      pops: Array.from({ length: n - 1 }, (_, j) => ({ t: sec(popAt(n - 2 - j, n)), j, pan: 0.75 })),
      swallows: Array.from({ length: count }, (_, k) => ({ t: sec(swallowAt(k, count) + 0.06), k, pan: Math.sin(k * 1.7) * 0.6 })),
    };
  }

  // ---------------------------------------------------------------------------------------------
  // The stack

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
      const rows = LETTERS[ch];
      if (!rows) throw new Error(`singularity orbit: no bitmap glyph for ${JSON.stringify(ch)}`);
      c.width = GLYPH_W;
      c.height = GLYPH_H;
      cx.fillStyle = mix(ring.theme.accent, RED, red);
      for (let y = 0; y < GLYPH_H; y++) for (let x = 0; x < GLYPH_W; x++) if (rows[y]![x] === '1') cx.fillRect(x, y, 1, 1);
    }
    this.sprites.set(key, c);
    return c;
  }

  /** Where stack ring i's text begins. */
  private ringStartAngle(i: number, r: number, t: number): number {
    return i * 0.7 - t * this.omega(r);
  }

  private pop(i: number) {
    const ring = this.rings[i]!;
    ring.popped = true;
    const el = ring.el;
    if (!el || !el.isConnected) return;
    const r = el.getBoundingClientRect();
    const toCss = this.s.toCss;
    if (r.width > 0) {
      const flyer = el.cloneNode(true) as HTMLElement;
      flyer.classList.remove('is-tip-auto', 'is-tip-pinned', 'ls-enter', 'ls-bump', 'ls-bump-soft', 'ls-crunch');
      // Its picture is folded by a rule of the stack's, which the clone leaves: the badge flies alone.
      flyer.querySelector('.ls-pic')?.remove();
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
    el.classList.add('is-plucked'); // the phone's rule counts the badges that are left
    // The stack's own rule: only the deepest EXPANDED remaining blocks are full.
    const left = this.rings.filter((rg) => !rg.popped && rg.el);
    const squash = left.length - EXPANDED;
    left.forEach((rg, k) => rg.el!.classList.toggle('is-strata', k < squash));
  }

  // ---------------------------------------------------------------------------------------------
  // Drawing

  /** Draw Act 1 at progress p onto the CSS-px background context `ctx` (drawn at `bgScale` device px per CSS px). */
  render(ctx: CanvasRenderingContext2D, p: number, bgScale: number) {
    this.p = p;
    const { ms, u, t } = clockOf(p);
    const W = ORBIT_WAKE_MS;
    const { vw, vh, scene } = this.s;
    // Follow the room's hole (it draws first), so the two are one object.
    this.hole = this.s.hole();
    const { hole } = this;
    const n = this.rings.length;
    const px = this.px;

    for (let i = n - 1; i >= 0; i--) if (!this.rings[i]!.popped && u >= popAt(i, n)) this.pop(i);

    // The scene goes darker as the orbits fall in, only enough for the names to read: its hole is part of it, and stays hot.
    ctx.setTransform(bgScale, 0, 0, bgScale, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = `rgba(0,0,0,${(0.4 * smooth(0.45, 0.85, u)).toFixed(3)})`;
    ctx.fillRect(0, 0, vw, vh);

    // The wake: the horizon brightens slowly with an uneasy throb that settles as it finishes; a room's disk warms behind it.
    const throb = 0.62 + 0.38 * Math.pow(Math.sin((ms / 1000) * Math.PI * 0.75), 2);
    const horizon = smooth(0, W * 0.9, ms) * lerp(throb, 1, smooth(W * 0.75, W, ms));
    const lit = smooth(W * 0.25, W * 1.05, ms);
    const R = this.holeR();
    if (hole.by === 'room') this.s.wake({ spin: spinUp(ms), heat: Math.max(lit, horizon * 0.5), fall: clamp01((u - ORBIT_PHASES.entitiesJoin) / THINGS_FALL) });
    this.drawRings(ctx, 'back', u, t, R, bgScale);
    // (A scene with no size on the page is hidden: there is no hole to draw over.)
    if (hole.by === 'still' && px !== 0) {
      this.cctx.clearRect(0, 0, scene.sw, scene.sh);
      this.drawCore((hole.x - scene.left) / px, (hole.y - scene.top) / px, R / px, horizon);
      ctx.setTransform(bgScale, 0, 0, bgScale, 0, 0);
      ctx.drawImage(this.coreCanvas, scene.left, scene.top, scene.width, scene.height);
    }
    this.drawRings(ctx, 'front', u, t, R, bgScale);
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

  /**
   * The horizon brightening, over a still picture's hole (a 3D room lights its own). The shadow itself is the picture's
   * (under this canvas), so the cursor stays visible over it; what passes behind the hole is clipped out instead (see
   * `behindShadow`).
   */
  private drawCore(hx: number, hy: number, R: number, lit: number) {
    const d = this.cctx;
    if (lit <= 0) return;
    d.globalAlpha = lit;
    d.fillStyle = '#fff0c8';
    const ring = R + 1;
    const steps = Math.ceil(ring * 6.5);
    for (let k = 0; k < steps; k++) {
      const a = (k * Math.PI * 2) / steps;
      d.fillRect(Math.round(hx + Math.cos(a) * ring), Math.round(hy + Math.sin(a) * ring), 1, 1);
    }
    d.globalAlpha = 1;
  }

  /** Ring text: the icon, then the name in the stack's bitmap font, one sprite per glyph along the orbit. */
  private drawRings(ctx: CanvasRenderingContext2D, pass: 'back' | 'front', u: number, t: number, R: number, bs: number) {
    const n = this.rings.length;
    const { hole } = this;
    for (let i = 0; i < n - 1; i++) {
      const ring = this.rings[i]!;
      if (!ring.popped) continue;
      const p0 = popAt(i, n);
      // The ring text takes over from the flying block as it lands (or fades in when there is no stack).
      const arrive = smooth(p0 + FLY_DUR * 0.75, p0 + FLY_DUR, u);
      if (arrive <= 0) continue;
      const { r, dec } = this.orbit(this.stackRing(i), u, R);
      if (r < R * 1.05) continue;
      const alphaBase = arrive * (1 - smooth(0.85, 1, dec));
      if (alphaBase <= 0.01) continue;
      const near = 1 - smooth(R, R * 1.6, r);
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
        if (pass === 'back' && behindShadow(x - hole.x, y - hole.y, R)) continue;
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
    const { hole } = this;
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
        const { r } = this.orbit(this.stackRing(i), u, R);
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

  /** Remove the flyers and put the real stack back as it was. */
  dispose() {
    for (const r of this.rings) r.flyer?.remove();
    for (const { el, display, strata } of this.touched) {
      el.style.display = display;
      el.classList.toggle('is-strata', strata);
      el.classList.remove('is-plucked');
    }
    if (this.s.stack) this.s.stack.counter.style.visibility = this.counterVisibility;
    this.coreCanvas.width = 0;
    this.coreCanvas.height = 0;
  }
}

/** Is a point (offset from the hole's centre) inside the shadow's disc, where whatever is behind the hole is hidden? */
function behindShadow(dx: number, dy: number, R: number): boolean {
  return dx * dx + dy * dy < R * R;
}

/** Wrap an angle into (-π, π] so a turn eases the short way round. */
function wrap(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

function mix(a: string, b: string, t: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a);
  const B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i]!, t))).join(',')})`;
}
