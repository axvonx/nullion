/**
 * The door to the Nulland Void (docs/void.md, "Getting in"): the floating hole beside the prompt or the end card, and
 * what clicking it plays. It follows the finale's pull (singularity-orbit.ts) on the approved timings (round 5 (2)):
 *
 *   0–0.9 s    the hole flies to the centre, wakes (its horizon full) and spins up as it grows;
 *   0–2.3 s    the scene darkens behind it: a little as it wakes, then fully as the orbits fall in;
 *   0.35 s on  the HUD lifts onto orbits in the disk's tilted plane (ω ∝ r^-1.5) and decays inward, swallowed;
 *   2.2–2.9 s  the finale's gulp: a black disc grows from the hole over the whole screen (cubic);
 *   2.9–3.4 s  black;
 *   3.4–5.4 s  the landing fades in. Never through white: the screen only darkens on the way in.
 *
 * Reduced motion: no flight, no orbits, no spin-up; the screen fades to black and the landing fades in.
 *
 * The HUD panels are the real elements, moved with the individual `translate`/`rotate`/`scale` properties (they
 * compose with the game's own transform animations instead of fighting them); `restore()` gives them back.
 */
import './void-font.css';
import './void-door.css';
import { enforce } from '#src/core/enforce';
import { HOLE } from '#src/render/black-hole';
import { R_DOOR, R_REST, VoidHole, restState, type HoleState } from '#src/render/void-hole';

export const DOOR_MS = {
  fly: 900,
  joinFrom: 350,
  joinStagger: 70,
  swallowFrom: 1600,
  swallowStagger: 120,
  gulpFrom: 2200,
  gulpTo: 2900,
  landFrom: 3400,
  landTo: 5400,
} as const;
const REDUCED_MS = { dark: 700, landFrom: 900, landTo: 1900 } as const;

export interface VoidDoorHost {
  /** CSS px per game pixel. */
  px(): number;
  /** The box the hole floats beside: the prompt window or the end card. */
  anchor(): HTMLElement;
  /** The HUD that lifts into orbit when the door opens. */
  panels(): HTMLElement[];
  /** What darkens behind the orbits: the world, and the finale's columns behind a card. */
  backdrops(): HTMLElement[];
  reduced(): boolean;
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

interface Orbit {
  el: HTMLElement;
  r0: number;
  a0: number;
  home: { x: number; y: number };
  join: number;
  swallow: number;
  ang: number;
}

export class VoidDoor {
  private hole: VoidHole | null = null;
  private layer: HTMLDivElement | null = null;
  private label: HTMLDivElement | null = null;
  private hit: HTMLButtonElement | null = null;
  private raf = 0;
  private opening = false;
  private touched: { panels: HTMLElement[]; backdrops: HTMLElement[] } = { panels: [], backdrops: [] };

  constructor(private readonly host: VoidDoorHost) {}

  get shown(): boolean {
    return this.hole !== null;
  }

  /** Float the hole beside the anchor, with an optional label under it; clicking it calls `onOpen`. */
  show(labelText: string | null, onOpen: () => void) {
    enforce(!this.hole, 'VoidDoor.show while a hole is already shown');
    const px = this.host.px();
    const layer = document.createElement('div');
    layer.className = 'void-door';
    const hole = new VoidHole(px);
    layer.append(hole.shadow, hole.el);
    const hit = document.createElement('button');
    hit.type = 'button';
    hit.className = 'void-door-hit';
    hit.setAttribute('aria-label', labelText ?? 'Into the Void');
    hit.addEventListener('click', onOpen);
    layer.append(hit);
    if (labelText) {
      this.label = document.createElement('div');
      this.label.className = 'void-door-label';
      this.label.textContent = labelText;
      layer.append(this.label);
    }
    document.body.append(layer);
    this.layer = layer;
    this.hole = hole;
    this.hit = hit;
    const t0 = performance.now();
    let last = t0;
    const loop = (now: number) => {
      this.raf = requestAnimationFrame(loop);
      const t = (now - t0) / 1000;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (this.opening) return; // open() drives the hole from here
      const { x, y } = this.restPlace();
      const bob = Math.sin(t * 1.6);
      const st = restState(t);
      hole.draw(t, dt, st);
      hole.place(x, y + bob * 2 * px, 22 * px - bob * 2 * px);
      hole.shadow.style.opacity = String(0.75 - 0.25 * bob);
      this.placeHit(x, y, st.R);
    };
    this.raf = requestAnimationFrame(loop);
  }

  /** Take the hole away and release its WebGL context (before the finale, and whenever it leaves the screen). */
  hide() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.hole?.destroy();
    this.hole = null;
    this.layer?.remove();
    this.layer = null;
    this.label = null;
    this.hit = null;
    this.opening = false;
  }

  /**
   * Play the door into `landing` (an element the caller made, appended over everything at opacity 0). Resolves when
   * the landing has fully faded in; the hole is gone by then and the HUD is still transformed (`restore()` gives it
   * back).
   */
  open(landing: HTMLElement): Promise<void> {
    const hole = this.hole;
    enforce(hole !== null && this.layer !== null, 'VoidDoor.open with no hole shown');
    enforce(!this.opening, 'VoidDoor.open twice');
    this.opening = true;
    this.hit?.remove();
    this.label?.remove();
    landing.style.opacity = '0';
    document.body.append(landing);
    const reduced = this.host.reduced();
    const px = this.host.px();
    const W = innerWidth;
    const H = innerHeight;
    const C = { x: W / 2, y: H / 2 };
    const from = this.restPlace();
    const backdrops = this.host.backdrops();
    const panels = reduced ? [] : this.host.panels();
    this.touched = { panels, backdrops };
    const orbits: Orbit[] = panels.map((el, k) => {
      const r = el.getBoundingClientRect();
      const dx = r.x + r.width / 2 - C.x;
      const dy = (r.y + r.height / 2 - C.y) / HOLE.tilt;
      return {
        el,
        r0: Math.hypot(dx, dy),
        a0: Math.atan2(dy, dx),
        home: { x: r.x + r.width / 2, y: r.y + r.height / 2 },
        join: (DOOR_MS.joinFrom + DOOR_MS.joinStagger * k) / 1000,
        swallow: (DOOR_MS.swallowFrom + DOOR_MS.swallowStagger * k) / 1000,
        ang: 0,
      };
    });
    const gulp = document.createElement('div');
    gulp.className = 'void-door-gulp';
    this.layer.append(gulp);
    const start = performance.now();
    let last = 0;
    return new Promise((resolve) => {
      const step = (now: number) => {
        const t = (now - start) / 1000;
        const dt = t - last;
        last = t;
        if (reduced) {
          gulp.style.inset = '0';
          gulp.style.borderRadius = '0';
          gulp.style.opacity = String(smooth(0, REDUCED_MS.dark / 1000, t));
          if (t > REDUCED_MS.dark / 1000 && this.hole) this.hole.destroy(), (this.hole = null);
          landing.style.opacity = String(smooth(REDUCED_MS.landFrom / 1000, REDUCED_MS.landTo / 1000, t));
          if (t >= REDUCED_MS.landTo / 1000) return this.finishOpen(resolve);
          this.raf = requestAnimationFrame(step);
          return;
        }
        // The hole: flies to the centre, grows, wakes and spins up; its rim's glow dies before the gulp.
        const fly = smooth(0, DOOR_MS.fly / 1000, t);
        const cx = from.x + (C.x - from.x) * fly;
        const cy = from.y + (C.y - from.y) * fly;
        const rest = restState(t);
        const st: HoleState = {
          R: Math.round(R_REST + (R_DOOR - R_REST) * smooth(0.1, 1.2, t)),
          spin: HOLE.idleSpin * (2.2 + 14 * smooth(0.2, 2.2, t)),
          horizon: Math.min(1, rest.horizon + smooth(0, 0.8, t)),
          glow: rest.glow * (1 - smooth(1.6, 2.5, t)),
        };
        if (this.hole) {
          this.hole.draw(t, Math.max(0, dt), st);
          this.hole.place(cx, cy, null);
        }
        // The scene darkens behind the orbits (the finale's curve).
        const dark = Math.min(1, 0.3 * smooth(0, 0.9, t) + 0.7 * smooth(1.0, 2.3, t));
        for (const b of backdrops) b.style.filter = `brightness(${1 - dark})`;
        // The HUD: each panel lifts onto an orbit in the disk's plane and decays inward; one near the centre (the end
        // card) first lifts out onto a wide orbit.
        const Rcss = st.R * px;
        for (const o of orbits) {
          if (t < o.join) continue;
          const lift = smooth(o.join, o.join + 0.35, t);
          const decay = smooth(o.join + 0.2, o.swallow, t);
          const rOut = o.r0 + (Math.max(o.r0, 280) - o.r0) * lift;
          const r = rOut + (Rcss * 1.05 - rOut) * decay * decay;
          o.ang += Math.max(0, dt) * lift * 2.6 * Math.pow(Math.max(r, Rcss) / 300, -1.5);
          const a = o.a0 + o.ang;
          const x = C.x + Math.cos(a) * r;
          const y = C.y + Math.sin(a) * r * HOLE.tilt;
          o.el.style.translate = `${x - o.home.x}px ${y - o.home.y}px`;
          o.el.style.rotate = `${Math.max(-0.45, Math.min(0.45, (a - o.a0) * 0.15)) * lift}rad`;
          o.el.style.scale = String((1 - 0.85 * decay) * (1 + 0.12 * Math.sin(a) * lift));
          o.el.style.opacity = String(1 - smooth(o.swallow - 0.15, o.swallow, t));
          o.el.style.filter = `brightness(${1 - 0.5 * decay})`;
        }
        // The gulp.
        if (t > DOOR_MS.gulpFrom / 1000) {
          const g = Rcss + Math.hypot(W, H) * Math.pow(smooth(DOOR_MS.gulpFrom / 1000, DOOR_MS.gulpTo / 1000, t), 3);
          Object.assign(gulp.style, { left: `${cx - g}px`, top: `${cy - g}px`, width: `${2 * g}px`, height: `${2 * g}px` });
        }
        if (t > DOOR_MS.gulpTo / 1000 + 0.1 && this.hole) {
          this.hole.destroy();
          this.hole = null;
        }
        landing.style.opacity = String(smooth(DOOR_MS.landFrom / 1000, DOOR_MS.landTo / 1000, t));
        if (t >= DOOR_MS.landTo / 1000) return this.finishOpen(resolve);
        this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
    });
  }

  /** Give back what the door changed: the panels' place and the backdrops' light. */
  restore() {
    for (const el of this.touched.panels) {
      for (const p of ['translate', 'rotate', 'scale', 'opacity', 'filter'] as const) el.style.removeProperty(p);
    }
    for (const b of this.touched.backdrops) b.style.removeProperty('filter');
    this.touched = { panels: [], backdrops: [] };
  }

  private finishOpen(resolve: () => void) {
    this.hide();
    resolve();
  }

  /** Where the hole floats: beside the prompt window, or just off the end card's right edge, kept on screen. */
  private restPlace(): { x: number; y: number } {
    const a = this.host.anchor().getBoundingClientRect();
    // The pocket reaches about 4.5 R across and 3 R down, the shadow 22 game pixels below: keep both on screen.
    const px = this.host.px();
    const side = R_REST * 4.6 * px;
    const below = (22 + 8) * px;
    const y = a.top + Math.min(a.height * 0.45, 150);
    return { x: Math.min(a.right + 120, innerWidth - side), y: Math.min(Math.max(y, side), innerHeight - below) };
  }

  private placeHit(x: number, y: number, R: number) {
    const px = this.host.px();
    const hr = R * 3.4 * px;
    if (this.hit) Object.assign(this.hit.style, { left: `${x - hr}px`, top: `${y - hr * 0.6}px`, width: `${2 * hr}px`, height: `${1.2 * hr}px` });
    if (this.label) Object.assign(this.label.style, { left: `${x}px`, top: `${y + R * 2.4 * px}px` });
  }
}
