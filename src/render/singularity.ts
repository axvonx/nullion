import { reducedMotion } from '#src/looks';
import { sound } from '#src/audio/sound';
import { toCss, uiZoom } from '#src/pixel/ui-scale';
import { ORBIT_PULL_MS, ORBIT_WAKE_MS, OrbitPull, orbitScoreBed, type OrbitStack } from './singularity-orbit';
import type { HoleSpot, HoleWake, OrbitWarp } from './black-hole';
import { Ending } from '#src/render/ending/ending';
import './singularity.css';
import { clamp } from '#src/math/scalar';
import { easeInOutCubic } from '#src/math/ease';

/**
 * Start rendering the finale's score bed in the background, so the finale never waits on it. Call it
 * when an Endless run starts. Returns the pending render, or null when the finale won't need it (reduced motion, or sound is off).
 */
export function prepareSingularityScore(): Promise<AudioBuffer> | null {
  if (reducedMotion()) return null;
  return sound.prepareSingularityScore(orbitScoreBed());
}

export interface SingularityOpts {
  /** Root `#app` element whose UI panels are pulled into the singularity. */
  root: HTMLElement;
  /** What the last screen says, painted on the hole's disc. */
  words: string;
  /** Called once the last screen shows through the white: its card comes up over it. */
  onShowCard: () => void;
  /** The real RHS stack, complete for the run (the pull pops its blocks off one by one). */
  stack?: OrbitStack;
  /** Hand the player's cursor to the finale (null gives it back): it goes into orbit first. */
  cursorWarp?: (warp: OrbitWarp | null) => void;
  /** Where the Landauer hole of the room in view is (CSS px): read every frame. */
  hole: () => HoleSpot;
  /** Wake the hole of a 3D room, which draws it itself (undefined gives it back). */
  wake?: (w: HoleWake | undefined) => void;
  /** Slide the world's view down (scene px; 0 restores): the hole is centred with it. */
  viewShift?: (px: number) => void;
}


const BLACKOUT_MS = 1050;
const EMERGE_MS = 1650;
/** The victory card shows this long after the blackout ends. */
const CARD_AFTER_BLACKOUT_MS = 880;
/** How long the intact screen takes to scroll the hole to the centre before the pull. */
const CENTRE_MS = 1600;

const REDUCED_PULL_MS = 700;
const REDUCED_BLACKOUT_MS = 350;
const REDUCED_EMERGE_MS = 550;

interface SavedStyle {
  el: HTMLElement;
  transform: string;
  baseTransform: string;
  transformOrigin: string;
  opacity: string;
  filter: string;
  transition: string;
  cx: number;
  cy: number;
}

/**
 * Endless's finale at the Landauer limit:
 * 1. The view slides until the hole is centred, then everything on screen goes into orbit round it and falls in
 *    (`singularity-orbit.ts`). Under reduced motion the panels only fade.
 * 2. A beat of plain black.
 * 3. White light out of the point where the hole was, which clears to the last screen (`ending/`), and its card.
 */
export class SingularityFinale {
  private bgCanvas: HTMLCanvasElement | null = null;
  private bgCtx: CanvasRenderingContext2D | null = null;
  private orbit: OrbitPull | null = null;
  /** The scroll that centres the hole before Act 1 (scene px to slide the view by). */
  private centring: { canvas: HTMLCanvasElement; from: number; shift: number } | null = null;
  /** The HUD cards in orbit (the bar's groups, any open panel), in card order. */
  private orbitCards: SavedStyle[] = [];
  private bgScale = 1;
  private raf = 0;
  private active = false;
  private startedAt = 0;
  private reduced = false;
  private blackoutPlayed = false;
  private explodePlayed = false;
  private cardShown = false;
  private asideNow = false;
  private lent = false;
  private root: HTMLElement | null = null;
  private savedStyles: SavedStyle[] = [];
  /** What is there once the black has passed. */
  private ending: Ending | null = null;
  private opts: SingularityOpts | null = null;
  private vw = 0;
  private vh = 0;
  private onResizeBound: () => void;

  constructor() {
    this.onResizeBound = () => this.resize();
  }

  get isActive(): boolean {
    return this.active;
  }

  /** The black has come: from here on nothing of the world shows. */
  get hidesWorld(): boolean {
    return this.active && this.blackoutPlayed && !this.asideNow;
  }

  /** Step aside for the world, back in another room of the run, or be the last screen again. */
  aside(on: boolean) {
    this.asideNow = on;
    this.ending?.show(!on);
  }
  get isAside(): boolean {
    return this.asideNow;
  }

  /** The last screen as it is now, to be drawn in a room of the house: it is drawn for that, and not again this frame. */
  picture(): HTMLCanvasElement | HTMLImageElement | null {
    this.lent = true;
    return this.ending?.picture(performance.now()) ?? null;
  }

  start(opts: SingularityOpts) {
    this.stop();
    this.active = true;
    this.opts = opts;
    this.root = opts.root;
    const sceneCanvas = this.root.querySelector<HTMLCanvasElement>('canvas.scene');
    // A page with no area has no picture of the world to pull in: it gets the still version too.
    const live = !reducedMotion() && sceneCanvas && sceneCanvas.width > 0 ? sceneCanvas : null;
    this.reduced = live === null;
    this.startedAt = performance.now();
    this.blackoutPlayed = false;
    this.explodePlayed = false;
    this.cardShown = this.asideNow = this.lent = false;

    this.root.classList.add('in-singularity');

    const bg = document.createElement('canvas');
    bg.className = 'sg-bg';
    bg.setAttribute('aria-hidden', 'true');
    this.root.append(bg);
    this.bgCanvas = bg;
    this.bgCtx = bg.getContext('2d');

    this.resize();
    window.addEventListener('resize', this.onResizeBound);

    // Every visible panel of the HUD: they fall in with the rest.
    this.capturePanels();
    // The whole intact screen first scrolls until the hole is centred; the pull starts after (see tick).
    if (live) this.centring = { canvas: live, from: this.startedAt, shift: this.centringShift(live) };

    this.ending = new Ending(this.reduced);
    this.ending.fetchAhead();

    if (this.reduced) sound.singularityPull(REDUCED_PULL_MS / 1000);

    const loop = (now: number) => {
      if (!this.active) return;
      this.tick(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    if (!this.active && !this.bgCanvas) return;
    this.active = this.asideNow = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    window.removeEventListener('resize', this.onResizeBound);
    this.restorePanels();
    if (this.centring) {
      this.centring = null;
      this.opts?.viewShift?.(0);
    }
    this.bgCanvas?.remove();
    this.bgCanvas = null;
    this.bgCtx = null;
    this.releaseAct1Resources();
    this.ending?.dispose();
    this.ending = null;
    this.root?.classList.remove('in-singularity');
    this.root = null;
    this.opts = null;
  }

  private resize() {
    if (!this.bgCanvas) return;
    const vw = Math.max(1, Math.round(toCss(window.innerWidth || 1024)));
    const vh = Math.max(1, Math.round(toCss(window.innerHeight || 768)));
    this.vw = vw;
    this.vh = vh;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    // The pull is drawn at 1x on phones (<=640px), a quarter of the pixels to fill.
    const bgScale = vw <= 640 ? 1 : Math.min(2, dpr * uiZoom());
    this.bgScale = bgScale;
    this.bgCanvas.width = Math.max(1, Math.round(vw * bgScale));
    this.bgCanvas.height = Math.max(1, Math.round(vh * bgScale));
    this.bgCanvas.style.width = `${vw}px`;
    this.bgCanvas.style.height = `${vh}px`;
    this.bgCtx?.setTransform(bgScale, 0, 0, bgScale, 0, 0);

    this.ending?.resize();
  }

  private originPoint(): { x: number; y: number } {
    if (!this.opts) throw new Error('singularity: originPoint before start');
    const o = this.opts.hole();
    return {
      x: clamp(o.x, this.vw * 0.15, this.vw * 0.85),
      y: clamp(o.y, this.vh * 0.15, this.vh * 0.85),
    };
  }

  private capturePanels() {
    if (this.savedStyles.length > 0) this.restorePanels(false);
    this.savedStyles = [];
    if (!this.root) return;
    const selectors = ['canvas.scene', '.bar', '.layer-stack', '.console', '.reveal', '.notice'];
    const els: HTMLElement[] = [];
    for (const sel of selectors) {
      const el = this.root.querySelector<HTMLElement>(sel);
      if (el && !el.hidden) els.push(el);
    }
    for (const el of els) this.saveStyle(el);
  }

  /** Note a panel's styles (restored by `restorePanels`) and its centre, and free its transform for Act 1. */
  private saveStyle(el: HTMLElement): SavedStyle {
    const r = el.getBoundingClientRect();
    const computed = window.getComputedStyle(el).transform;
    const baseTransform = computed && computed !== 'none' ? computed : '';
    const saved: SavedStyle = {
      el,
      transform: el.style.transform,
      baseTransform,
      transformOrigin: el.style.transformOrigin,
      opacity: el.style.opacity,
      filter: el.style.filter,
      transition: el.style.transition,
      cx: toCss(r.left + r.width / 2),
      cy: toCss(r.top + r.height / 2),
    };
    this.savedStyles.push(saved);
    el.style.transition = 'none';
    el.style.transformOrigin = 'center center';
    return saved;
  }

  /** Hide the console, or give it back its own opacity (it holds the prompt box until the card replaces it). */
  private consoleShown(on: boolean) {
    const saved = this.savedStyles.find((x) => x.el.classList.contains('console'));
    if (saved) saved.el.style.opacity = on ? saved.opacity : '0';
  }

  private restorePanels(keepHiddenExceptConsole = false) {
    for (const s of this.savedStyles) {
      s.el.style.transform = s.transform;
      s.el.style.transformOrigin = s.transformOrigin;
      s.el.style.filter = s.filter;
      s.el.style.transition = s.transition;
      if (keepHiddenExceptConsole && !s.el.classList.contains('console')) {
        s.el.style.opacity = '0';
      } else {
        s.el.style.opacity = s.opacity;
      }
    }
    if (!keepHiddenExceptConsole) this.savedStyles = [];
  }

  private tick(now: number) {
    const elapsed = now - this.startedAt;
    const pullMs = this.reduced ? REDUCED_PULL_MS : ORBIT_PULL_MS;
    const blackoutMs = this.reduced ? REDUCED_BLACKOUT_MS : BLACKOUT_MS;
    const emergeMs = this.reduced ? REDUCED_EMERGE_MS : EMERGE_MS;
    const showCardAt = pullMs + blackoutMs + (this.reduced ? 250 : CARD_AFTER_BLACKOUT_MS);

    const bg = this.bgCtx;
    if (!bg) return;
    bg.clearRect(0, 0, this.vw, this.vh);

    // Before Act 1: the intact screen scrolls (world and cursor together) until the hole is centred.
    if (this.centring) {
      const c = this.centring;
      const k = clamp((now - c.from) / CENTRE_MS, 0, 1);
      const ease = easeInOutCubic(k);
      this.opts?.viewShift?.(Math.round(c.shift * ease));
      if (k < 1) return;
      this.centring = null;
      this.orbit = this.startOrbit(c.canvas);
      this.startedAt = now;
      sound.singularityScore(orbitScoreBed(), this.orbit.scoreCues());
      return;
    }

    if (elapsed < pullMs) {
      this.renderPull(bg, elapsed / pullMs);
      return;
    }

    if (elapsed < pullMs + blackoutMs) {
      if (!this.blackoutPlayed) {
        this.blackoutPlayed = true;
        this.hideAllPulledPanels();
        this.releaseAct1Resources();
        // The score carries its own tail through the black beat.
        if (this.reduced) sound.singularityBlackout(blackoutMs / 1000);
        this.renderBlackout(bg);
        this.mountEndingSoon();
        return;
      }
      this.renderBlackout(bg);
      return;
    }

    if (!this.explodePlayed) {
      this.explodePlayed = true;
      this.restorePanels(true);
      // The console comes back only as the victory card: until then it would show the empty prompt box.
      this.consoleShown(false);
      if (this.reduced) sound.singularityExplode();
      else sound.singularityBloom();
    }

    if (!this.cardShown && elapsed >= showCardAt) {
      this.cardShown = true;
      this.opts?.onShowCard();
      this.restorePanels(); // the bar comes back with the card: how far it is in is the card's to say
    }

    const postMs = elapsed - (pullMs + blackoutMs);
    const emergeP = Math.min(1, postMs / emergeMs);

    if (!this.asideNow && !this.lent) this.ending?.draw(now);
    this.lent = false;
    if (emergeP < 1) this.renderWhiteEmergence(bg, emergeP);
  }

  /** Two frames on, so that the black is on the screen before the last screen is made under it (that holds the page a moment). */
  private mountEndingSoon() {
    const { root, opts, ending } = this;
    if (!root || !opts || !ending) throw new Error('singularity: blacked out before it started');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (this.ending === ending) ending.mount(root, opts.words); // else it was stopped meanwhile
    }));
  }

  /** How far (scene px) to slide the view so the world's hole sits in the middle of the scene canvas. */
  private centringShift(sceneCanvas: HTMLCanvasElement): number {
    if (!this.opts) throw new Error('singularity: centringShift before start');
    const { hole } = this.opts;
    const r = sceneCanvas.getBoundingClientRect();
    const top = toCss(r.top);
    const height = toCss(r.height);
    return (top + height / 2 - hole().y) / (height / sceneCanvas.height);
  }

  /** The real RHS stack unwinds into orbit around the point, over the live scene. */
  private startOrbit(sceneCanvas: HTMLCanvasElement): OrbitPull {
    if (!this.root || !this.opts) throw new Error('singularity: startOrbit before start');
    const { hole } = this.opts;
    const r = sceneCanvas.getBoundingClientRect();
    const scene = { left: toCss(r.left), top: toCss(r.top), width: toCss(r.width), height: toCss(r.height), sw: sceneCanvas.width, sh: sceneCanvas.height };
    const stack = this.opts?.stack;
    // The stack is an expected absence when it's switched off or hidden: the rings then fade in where they form. The
    // newest badge tells: a phone leaves the oldest out of a long stack.
    const shown = stack && stack.blocks.length > 0 && stack.blocks.at(-1)!.getBoundingClientRect().width > 0 ? stack : null;
    // The HUD cards: the bar's groups fly separately (the bar itself is just their frame), plus any open panel.
    const cardEls = [
      ...this.root.querySelectorAll<HTMLElement>('.bar > *'),
      ...['.reveal', '.notice'].map((q) => this.root!.querySelector<HTMLElement>(q)),
    ].filter((el): el is HTMLElement => !!el && !el.hidden && el.getBoundingClientRect().width > 0);
    const cards: { cx: number; cy: number; w: number; h: number }[] = [];
    this.orbitCards = cardEls.map((el) => {
      const saved = this.savedStyles.find((x) => x.el === el) ?? this.saveStyle(el);
      const r = el.getBoundingClientRect();
      cards.push({ cx: saved.cx, cy: saved.cy, w: toCss(r.width), h: toCss(r.height) });
      return saved;
    });
    const pull = new OrbitPull({
      cards,
      root: this.root,
      vw: this.vw,
      vh: this.vh,
      scene,
      hole,
      wake: (w) => this.opts?.wake?.(w),
      stack: shown,
      toCss,
    });
    this.opts?.cursorWarp?.(pull.cursorWarp);
    return pull;
  }

  private releaseAct1Resources() {
    if (this.orbit) {
      this.orbit.dispose();
      this.opts?.cursorWarp?.(null);
      this.opts?.wake?.(undefined);
      this.opts?.viewShift?.(0);
    }
    this.orbit = null;
    this.orbitCards = [];
  }

  private hideAllPulledPanels() {
    for (const s of this.savedStyles) {
      s.el.style.opacity = '0';
      s.el.style.transform = 'scale(0)';
    }
  }

  /** Act 1: everything falls into the hole; under reduced motion the panels fade out over black. */
  private renderPull(ctx: CanvasRenderingContext2D, p: number) {
    if (this.orbit) {
      this.renderOrbitPull(ctx, p, this.orbit);
      return;
    }
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, this.vw, this.vh);
    for (const s of this.savedStyles) if (s.el.tagName !== 'CANVAS') s.el.style.opacity = String(Math.max(0, 1 - p));
  }

  /**
   * Act 1 (see `singularity-orbit.ts`): drawn over the live scene. The other HUD panels fall in while the
   * orbits decay; the emptied stack (just its frame counter by then) goes last, at ret.
   */
  private renderOrbitPull(ctx: CanvasRenderingContext2D, p: number, orbit: OrbitPull) {
    orbit.render(ctx, p, this.bgScale);
    ctx.setTransform(this.bgScale, 0, 0, this.bgScale, 0, 0);
    // The prompt box has no place in the finale: it fades as the hole finishes waking (it comes back as the end card).
    const consoleEl = this.root?.querySelector<HTMLElement>('.console');
    const ms = p * ORBIT_PULL_MS;
    if (consoleEl) consoleEl.style.opacity = String(1 - clamp((ms - ORBIT_WAKE_MS * 0.55) / (ORBIT_WAKE_MS * 0.35), 0, 1));
    this.orbitCards.forEach((s, k) => {
      const q = orbit.cardPose(k, p);
      const warp = `translate(${q.dx.toFixed(1)}px, ${q.dy.toFixed(1)}px) rotate(${q.rotDeg.toFixed(1)}deg) scale(${q.scale.toFixed(3)})`;
      s.el.style.transform = s.baseTransform ? `${warp} ${s.baseTransform}` : warp;
      s.el.style.opacity = q.opacity.toFixed(3);
      s.el.style.filter = q.red > 0.02 ? `brightness(${(1 - 0.5 * q.red).toFixed(2)}) sepia(${(0.8 * q.red).toFixed(2)}) saturate(${(1 + 2 * q.red).toFixed(2)})` : '';
    });
  }

  /** Act 2: Pure pitch-black vacuum beat (no rendered circle). */
  private renderBlackout(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, this.vw, this.vh);
  }

  /**
   * Act 3: Pure white emergence straight out of the singularity point (no white circles or shockwave rings).
   * Blooms from a pinpoint glare at `(cx, cy)` into a full white screen, then smoothly dissolves into the last screen.
   */
  private renderWhiteEmergence(ctx: CanvasRenderingContext2D, p: number) {
    if (this.reduced) {
      ctx.fillStyle = `rgba(255, 255, 255, ${((1 - p) * 0.85).toFixed(3)})`;
      ctx.fillRect(0, 0, this.vw, this.vh);
      return;
    }
    const { x: cx, y: cy } = this.originPoint();
    const maxR = Math.hypot(Math.max(cx, this.vw - cx), Math.max(cy, this.vh - cy)) * 1.15;

    if (p < 0.28) {
      // Rapid emergence from the singularity point to a full white screen (pure radial light, no circles/strokes)
      const q = p / 0.28;
      const ease = Math.pow(q, 1.6);
      ctx.fillStyle = `rgba(0, 0, 0, ${(1 - ease).toFixed(3)})`;
      ctx.fillRect(0, 0, this.vw, this.vh);

      const spread = Math.max(8, ease * maxR * 1.35);
      const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, spread);
      bloom.addColorStop(0, 'rgba(255, 255, 255, 1)');
      bloom.addColorStop(0.55, `rgba(255, 255, 255, ${clamp(0.45 + ease * 0.55, 0, 1).toFixed(3)})`);
      bloom.addColorStop(1, `rgba(255, 255, 255, ${clamp(ease * 0.95, 0, 1).toFixed(3)})`);
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, this.vw, this.vh);
      return;
    }

    // Dissolve smoothly from pure white into the last screen
    const fade = 1 - Math.pow((p - 0.28) / 0.72, 1.35);
    ctx.fillStyle = `rgba(255, 255, 255, ${clamp(fade, 0, 1).toFixed(3)})`;
    ctx.fillRect(0, 0, this.vw, this.vh);
  }
}
