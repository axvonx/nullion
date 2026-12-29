import { arrivalNotes } from '#src/audio/layer-sound';
import { sound } from '#src/audio/sound';
import { enforce } from '#src/core/enforce';
import type { Layer, LayerId, StackMode } from '#src/core/layers';
import { layerAt, layerIndexAt, layersFor } from '#src/core/modes';
import type { TierId } from '#src/core/tiers';
import { LAYER_ART } from '#src/layers/index';
import { look, reducedMotion } from '#src/looks';
import { hashInt } from '#src/math/hash';
import { SPRITES } from '#src/pixel/sprites';
import { toCss } from '#src/pixel/ui-scale';
import { FONT } from './art-common';
import type { Backdrop } from './backdrop';
import type { HoleSpot, HoleWake, OrbitWarp } from './black-hole';
import { CatalogMarks, type MarkedStage } from './catalog-marks';
import { CrossingFx } from './crossing-fx';
import { CURSOR_FRAC, MARK_RX, MARK_RY, coveredHeight, cursorSinkRows, markCenter, markExtentX, markExtentY, pixelScale, sceneGrid, type CursorForm } from './cursor-geom';
import { CursorPaint, formFor, type CursorFrame, type CursorReaction } from './cursor-paint';
import { Descent, type Dive, type DiveStop } from './descent';
import { drawNullionBanner } from './nullion-banner';
import { snapColor } from './palettes';
import { ReactionBoxes } from './reaction-boxes';
import { LANDING_GRACE_MS, NO_REACTION, REACTION_MS, reactionAlive, reactionFrame, roomReaction, type ReactionFrame, type RoomReaction } from './reaction-fx';
import { ReactionPaint } from './reaction-paint';
import { RevealBuffer, type VignetteOptions } from './reveal-buffer';
import { SoundCues } from './sound-cues';
import { get2d, type Surface } from './surface';
import { tintPicture } from './tint';
import { TitleGlitches, type TitleGlitchEvent } from './title-glitches';
import { worldY } from './world-y';

/** The ground where there is no room to show: before the world is mounted, and for the frame in which it changes stacks. */
const GROUND = '#07070b';
/** Heisenbug's tint comes and goes in this many seconds, as the panels' does (ui/chrome/tier-screen.css). */
const TINT_S = 0.26;

interface Reaction {
  tier: TierId;
  start: number;
}

/**
 * The screen mirrors the cursor's tier reaction. The scene does the canvas side (black-out, leaked copies,
 * racing props, the frozen clock); the HUD reads this each frame and does the rest (grey, invert, racing panels).
 */
export interface ScreenFx {
  /** 0..~2.6: entities jiggle out of sync (Race condition, Heisenbug, WOMM buildup). Always 0 under reduced motion. */
  jiggle: number;
  /** World clock & floating panels lock dead still in place. */
  freeze: boolean;
  /** Works on my machine: the world washes into grayscale. */
  hang: boolean;
  /** Bit Flip (and Heisenbug's tease): inverted colours; under reduced motion a slow, non-flashing tint instead. */
  flip: 'none' | 'invert' | 'tint';
}

/** One frame's shared facts, handed to the draw phases. */
interface Frame {
  now: number;
  dt: number;
  reduced: boolean;
  W: number;
  H: number;
  ctx: CanvasRenderingContext2D;
  surf: Surface;
  stack: readonly Layer[];
  layerIdx: number;
  layer: Layer;
  /** The dive in progress, if any. */
  dv: Dive | undefined;
  /** The world clock is stopped (Ring -2, Works on my machine). */
  worldFrozen: boolean;
  /** The tier whose reaction is acting. */
  act: TierId | undefined;
}

export class Scene {
  /** Log a clicked collectible in the Card Catalog and say what was new. Set by main.ts: the scene draws the
   *  sighting (its toast and snapshot) but never writes game state itself. */
  collect: ((entryId: string, layer: LayerId) => { isNewEntry: boolean; isNewLayer: boolean }) | undefined;
  private ctx: CanvasRenderingContext2D;
  private scratch: HTMLCanvasElement;
  private scratchCtx: CanvasRenderingContext2D;
  /** Cached 1×2 scanline patterns (normal & subtle 1-bit) so scanlines draw in 1 fillRect instead of H/2 calls. */
  private scanlinePat: CanvasPattern | null = null;
  private scanlineOneBitPat: CanvasPattern | null = null;

  /** Scene size in scene pixels; follows the viewport. */
  private W = 0;
  private H = 0;
  private cursorY = 0;
  /** Extra scene rows the cursor has sunk down alongside a 3D room's floor drop. */
  private cursorSink = 0;

  /** Current cursor resting row in scene pixels (`cursorY` plus any 3D in-layer sink). */
  private get cursorAtY(): number {
    return this.cursorY + this.cursorSink;
  }

  /** The world behind everything (src/render/world/mount.ts); undefined until it is mounted. */
  backdrop: Backdrop | undefined;
  /** The backdrop drew this frame's world (else the plain ground stands in for it). */
  private backdropOn = false;
  /** The backdrop, if this frame shows its world. */
  private get world(): Backdrop | undefined {
    return this.backdropOn ? this.backdrop : undefined;
  }
  /** What the room should be acting out now. */
  private roomReaction: RoomReaction | undefined;

  private readonly descent: Descent;
  private readonly cursor = new CursorPaint();
  private readonly crossing: CrossingFx;
  private readonly reveal: RevealBuffer;
  private readonly marks: CatalogMarks;
  /** The reactions that act on props and the screen: page faults, jiggle, leaked copies. */
  private readonly paint = new ReactionPaint();
  /** The title wordmark's glitches reflected into the live sky. */
  private readonly titleGlitches = new TitleGlitches();
  /** Where each world sound came from (docs/sound.md, "Seeing sound"). */
  private readonly soundCues = new SoundCues();
  /** Where the things in view stand, for the reactions that act on them. */
  private readonly boxes = new ReactionBoxes();

  readonly fx: ScreenFx = { jiggle: 0, freeze: false, hang: false, flip: 'none' };
  /** While the tier reveal is open the reaction holds or loops instead of ending (see setHold). */
  private held = false;
  /** This frame's reaction timeline (see reaction-fx.ts). */
  private rf: ReactionFrame = NO_REACTION;
  private reaction: Reaction | undefined;
  /** When the last dive carrying a reaction landed (reactionAlive's grace for the reveal to hold it). */
  private reactionLandedAt = -Infinity;
  /** The layer the last frame was in, by its place in the stack. */
  private lastLayer = 0;
  private artTime = 0;
  private timeScale = 1;
  private lastNow = 0;
  private lastDrawAt = -Infinity;
  private cursorLead = 0;
  private cursorHidden = false;
  /** Set while the Endless finale has the cursor in orbit (see setCursorWarp). */
  private cursorWarp: OrbitWarp | null = null;
  /** Scene px the view is slid down by (the Endless finale centring the hole); 0 otherwise. */
  private viewShift = 0;
  /** The new layer the last dive landed in, until its arrival plays (`arrive`). */
  private pendingArrival: LayerId | null = null;
  private stackMode: StackMode = 'daily';
  /** The player's real mouse, in scene px (mouse pointers only; touch never nudges), for the cursor's lean. */
  private realPointer: { x: number; y: number } | undefined;
  /** Live screen-to-scene target for flying prop snapshots (wired by Hud to the top-left Book icon). */
  snapTarget: (() => { x: number; y: number } | null) | undefined;
  /** Fired once when a first-sighting prop snapshot finishes flying into the Card Catalog book. */
  onSnapLanded: ((entryId: string) => void) | undefined;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = get2d(canvas);
    this.scratch = document.createElement('canvas');
    this.scratchCtx = get2d(this.scratch);
    this.crossing = new CrossingFx();
    this.reveal = new RevealBuffer();
    this.descent = new Descent(this.shaft());
    this.marks = new CatalogMarks(this.marked());
    // Its own compositor layer: it is painted anew every frame.
    this.canvas.style.willChange = 'transform';
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.bindPointer();
  }

  /** The scene as the descent sees it. */
  private shaft(): ConstructorParameters<typeof Descent>[0] {
    const scene = this;
    return {
      get mode() { return scene.stackMode; },
      get world() { return scene.world; },
      landed: (d, now) => this.landed(d, now),
    };
  }

  /** The scene as the Card Catalog's marks see it. */
  private marked(): MarkedStage {
    const scene = this;
    return {
      canvas: this.canvas,
      get W() { return scene.W; },
      get H() { return scene.H; },
      get world() { return scene.world; },
      get covered() { return scene.reveal.on; },
      get away() { return scene.descent.dive !== undefined || scene.cursorWarp !== null || scene.viewShift !== 0; },
      get banner() { return scene.rf.banner !== null; },
      collect: (id, layer) => {
        enforce(this.collect, 'Scene.collect is not wired (main.ts sets it to the Card Catalog)');
        return this.collect(id, layer);
      },
      snapTarget: () => this.snapTarget?.() ?? null,
      snapLanded: (id) => this.onSnapLanded?.(id),
    };
  }

  private bindPointer() {
    const toScene = (ev: PointerEvent): { x: number; y: number } | undefined => {
      if (this.W <= 0 || this.H <= 0) return undefined;
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return undefined;
      return {
        x: ((ev.clientX - rect.left) / rect.width) * this.W,
        y: ((ev.clientY - rect.top) / rect.height) * this.H,
      };
    };
    // The cursor leans slightly toward the real mouse wherever it is on the page (panels over the canvas included).
    window.addEventListener('pointermove', (ev) => {
      this.realPointer = ev.pointerType === 'mouse' ? toScene(ev) : undefined;
    });
    document.documentElement.addEventListener('pointerleave', () => {
      this.realPointer = undefined;
    });
    this.canvas.addEventListener('pointermove', (ev) => {
      const pt = toScene(ev);
      this.marks.hover = pt;
      this.canvas.style.cursor = pt && this.marks.specimenAt(pt) ? 'pointer' : '';
    });
    this.canvas.addEventListener('pointerleave', () => {
      this.marks.hover = undefined;
      this.canvas.style.cursor = '';
    });
    this.canvas.addEventListener('pointerdown', (ev) => {
      const pt = ev.button === 0 ? toScene(ev) : undefined;
      // Don't steal focus from the answer input while logging a background specimen!
      if (pt && this.marks.click(pt)) ev.preventDefault();
    });
  }

  /**
   * Back in the world after a reveal (its "Unwind further"): if the last dive landed in a new layer, play that
   * layer's arrival flourish, heard and seen as cues from the cursor (docs/sound.md). At landing the reveal covers
   * the world and the tier reaction has the sound, so it waits for this.
   */
  arrive() {
    const id = this.pendingArrival;
    this.pendingArrival = null;
    if (!id) return;
    sound.game.arrival(id);
    this.soundCues.addArrival(arrivalNotes(id), this.W / 2, this.cursorAtY, performance.now());
  }

  private started = false;
  /** Full-bleed: internal resolution is the viewport at an integer pixel scale, so pixels stay square and crisp. */
  private resize() {
    const vw = window.innerWidth;
    const vh = coveredHeight();
    // A hidden or not-yet-laid-out frame has no area: an expected state. Draw nothing until a resize gives it some.
    if (vw <= 0 || vh <= 0) {
      this.W = 0;
      this.H = 0;
      return;
    }
    const { scale, W: nextW, H: nextH } = sceneGrid(vw, vh, window.devicePixelRatio);
    // Never wipe the canvas buffers when the integer scene dimensions didn't actually change (common on mobile
    // keyboard/URL-bar resize events, which otherwise flash the canvas solid black until the next rAF).
    if (nextW === this.W && nextH === this.H) return;
    this.W = nextW;
    this.H = nextH;
    this.cursorY = Math.round((nextH - 1) * CURSOR_FRAC);
    for (const c of [this.canvas, this.scratch]) {
      c.width = this.W;
      c.height = this.H;
    }
    this.crossing.resize();
    this.reveal.resize();
    this.scanlinePat = null;
    this.scanlineOneBitPat = null;
    // Exact integer scale; the overshoot (under one scene pixel) hangs off the right and bottom edges.
    // The page is zoomed on big screens (ui-scale.ts): the canvas's CSS size is its screen size over that zoom.
    this.canvas.style.width = `${toCss(this.W * scale)}px`;
    this.canvas.style.height = `${toCss(this.H * scale)}px`;
    this.paint.resize(this.W, this.H);
    // Repaint synchronously right after buffer reallocation so mobile browsers never composite a cleared black canvas.
    if (this.started) this.frame(performance.now());
  }

  /** Switch between the 10-layer Daily stack and the 29-layer Endless stack. */
  setStackMode(mode: StackMode) {
    if (this.stackMode === mode) return;
    this.stackMode = mode;
    this.lastLayer = 0;
    this.cursor.forgetForm();
  }

  get mode(): StackMode {
    return this.stackMode;
  }



  /**
   * The tier reveal's dim: a soft radial vignette over the middle of the screen, under the cursor. It eases in and
   * out over VIGNETTE_MS; under reduced motion it is a static dim that simply appears and goes.
   */
  setVignette(on: boolean, opts?: VignetteOptions) {
    this.reveal.set(on, this.canvas.getBoundingClientRect().left, opts);
  }

  /** Update Dottybase's single moving & morphing shadow blob (center X, half-extents, and overall alpha). */
  setVignetteBlob(blobAlpha: number, blobCx: number, blobHalfW: number, blobHalfH: number) {
    this.reveal.setBlob(blobAlpha, blobCx, blobHalfW, blobHalfH);
  }

  /**
   * Hand the cursor to the Endless finale: each frame `warp` gets the cursor's resting centre and says where to draw
   * it (the cursor itself still draws as usual: blink, brackets, glyph). Null gives it back.
   */
  setCursorWarp(warp: OrbitWarp | null) {
    this.cursorWarp = warp;
  }

  /**
   * Slide the whole view (world and cursor together) down by `px` scene px: the Endless finale centres the hole on
   * screen with it. 0 puts it back.
   */
  setViewShift(px: number) {
    this.viewShift = px;
  }

  /** Where the Landauer hole of the room in view is, in CSS px of the (zoomed) page. Throws if it never has. */
  landauerHoleCss(): HoleSpot {
    const at = this.backdropOn ? this.backdrop!.hole() : undefined;
    if (!at) throw new Error('scene: there is no Landauer hole in view');
    const rect = this.canvas.getBoundingClientRect();
    return { x: toCss(rect.left + (at.x / this.W) * rect.width), y: toCss(rect.top + (at.y / this.H) * rect.height), r: toCss((at.r / this.W) * rect.width), by: at.by };
  }

  /** The finale wakes the hole of the room, which draws it itself (undefined: gives it back). */
  wakeHole(w: HoleWake | undefined) {
    this.backdrop?.wake(w);
  }

  /** Temporarily hide the scrolling virtual cursor (e.g. while Dottybase takes center stage). */
  setCursorHidden(hidden: boolean) {
    this.cursorHidden = hidden;
  }

  /** Scale background simulation delta-time (e.g. 0.12 for bullet-time during table-check). */
  setTimeScale(scale: number) {
    this.timeScale = Math.max(0, scale);
  }

  /**
   * Hold the current tier reaction while the reveal is open: after its first play-through each reaction loops or
   * holds calmly (off-by-one toggles a cell, the hang and black-out hold, leaks keep accumulating up to a cap,
   * jiggle continues gently, Bit Flip holds its inversion). Releasing lets it end: leaked copies fade out.
   * Nothing strobes: inversions are entered once and held.
   */
  setHold(on: boolean) {
    if (on === this.held) return;
    this.held = on;
    if (on) return;
    const now = performance.now();
    this.paint.release(now);
    this.descent.loosen();
    const r = this.reaction;
    if (r && now - r.start > REACTION_MS[r.tier]) this.reaction = undefined;
    this.reactionLandedAt = -Infinity;
  }


  /**
   * What the player's cursor looks like right now, for the HUD's player icon to copy: its form, when its last morph
   * started (same clock as requestAnimationFrame; -Infinity if none, and never set under reduced motion) and the bit
   * glyph's current value. Undefined until the first frame has drawn the cursor.
   */
  cursorLook(): { form: CursorForm; morphStart: number; bit: 0 | 1 } | undefined {
    return this.cursor.shape(this.artTime, reducedMotion());
  }


  /** The cursor form shown in a layer (the look can pin one form everywhere). */
  formFor(layerId: LayerId): CursorForm {
    return formFor(layerId);
  }

  /** The cursor's brackets exactly as last drawn (at rest before that), in CSS pixels of the (zoomed) page: for lining things up with them. */
  bracketsCss(): { top: number; bottom: number; left: number; right: number } {
    const scale = pixelScale(window.innerWidth, window.innerHeight, window.devicePixelRatio);
    const form = formFor(this.layerId);
    const m = this.cursor.mark ?? { ...markCenter(SPRITES[form], Math.round(this.W / 2), Math.round(this.cursorAtY)), rx: MARK_RX, ry: MARK_RY };
    const left = this.canvas.getBoundingClientRect().left;
    return { top: toCss((m.cy - m.ry) * scale), bottom: toCss((m.cy + m.ry) * scale), left: toCss(left + (m.cx - m.rx) * scale), right: toCss(left + (m.cx + m.rx) * scale) };
  }

  /** The room the cursor's bracket mark may take at rest, every form, edge and lean included, in CSS pixels of the (zoomed) page: the HUD frames it with the reveal's text. */
  markCss(): { top: number; bottom: number; left: number; right: number } {
    const scale = pixelScale(window.innerWidth, window.innerHeight, window.devicePixelRatio);
    const form = formFor(this.layerId);
    const m = markExtentY(form, this.cursorAtY);
    const x = markExtentX(form, Math.round(this.W / 2));
    const left = this.canvas.getBoundingClientRect().left;
    return { top: toCss(m.top * scale), bottom: toCss(m.bottom * scale), left: toCss(left + x.left * scale), right: toCss(left + x.right * scale) };
  }



  get displayDepth() {
    return this.descent.depth;
  }
  /** The layer the cursor is in. */
  private get layerId(): LayerId {
    return layerAt(this.descent.depth, this.stackMode).id;
  }

  /** The depth the cursor is on its way to. */
  get goal() {
    return this.descent.target;
  }


  /** Glide to a depth (scroll mode, debug). Cancels any dive or sequence in progress. */
  setTarget(depth: number, immediate = false) {
    this.descent.setTarget(depth, immediate);
  }

  /** Stand at a depth at once, with no dive, crossing or sound of going there (the house of a finished run, src/ui/house). */
  visit(depth: number) {
    this.setTarget(depth, true);
    this.lastLayer = layerIndexAt(depth, this.stackMode);
    sound.out.setLayer(layerAt(depth, this.stackMode).id);
    this.crossing.stop();
    this.marks.hover = undefined;
    this.backdrop?.park();
  }

  /**
   * Back at the top of the stack at once and at rest: no dive, reaction, crossing or pending arrival, and no sound of
   * going there (the first-run intro, once its fall is hidden).
   */
  returnToTop() {
    this.setTarget(0, true);
    this.lastLayer = 0;
    sound.out.setLayer(layersFor(this.stackMode)[0]!.id);
    this.cursor.forgetForm();
    this.reaction = undefined;
    this.reactionLandedAt = -Infinity;
    this.paint.release(performance.now());
    this.pendingArrival = null;
    this.cursor.settle();
    this.crossing.stop();
    this.cursorSink = 0;
  }

  /** How far the world has slid up from the top of the stack, in scene px. */
  get sunk(): number {
    return worldY(this.descent.cam, this.stackMode) - worldY(0, this.stackMode);
  }

  /** Start a tier reaction now. `leakNow: false` defers the leak's screen copies to the landing (mid-dive they'd smear). */
  react(tier: TierId, leakNow = true) {
    const now = performance.now();
    this.reaction = { tier, start: now };
    sound.answer.tier(tier, this.layerId);
    const seed = Math.floor(now);
    this.paint.start(tier, leakNow, seed, this.W, this.cursorAtY);
  }

  /**
   * Reflect a title-screen wordmark glitch into the live background sky: mini "nullion" ghosts,
   * drifting pixels, hex tags, localized palette drops, tears, voids, and prop shudders.
   */
  triggerTitleGlitch(ev: TitleGlitchEvent, keepOut: readonly { left: number; top: number; right: number; bottom: number }[] = []) {
    // The ghosts keep off the cursor's bracket and the given screen areas (the HUD's start card), in scene px.
    const scale = pixelScale(window.innerWidth, window.innerHeight, window.devicePixelRatio);
    const c = this.canvas.getBoundingClientRect();
    const form = formFor(this.layerId);
    const mx = markExtentX(form, Math.round(this.W / 2));
    const my = markExtentY(form, this.cursorY);
    const boxes = [
      { x: mx.left, y: my.top, w: mx.right - mx.left, h: my.bottom - my.top },
      ...keepOut.map((r) => {
        const x = Math.floor((r.left - c.left) / scale);
        const y = Math.floor((r.top - c.top) / scale);
        return { x, y, w: Math.ceil((r.right - c.left) / scale) - x, h: Math.ceil((r.bottom - c.top) / scale) - y };
      }),
    ];
    if (this.titleGlitches.trigger(ev, this.W, this.H, this.cursorY, boxes)) this.cursor.rock(0.35);
  }

  /** Clear any active title-screen background artifacts (called when diving into round 1 or entering scroll mode). */
  clearTitleGlitches() {
    this.titleGlitches.clear();
  }

  /** Tactile cursor feedback on a rejected guess: fault-red flash and quick horizontal nudge. */
  rejectNudge() {
    this.cursor.reject();
  }

  /** Watchdog low-time cue on the cursor's corner brackets (tighten + shift to fault-red). */
  setLowTime(on: boolean) {
    this.cursor.lowTime = on;
  }













  /**
   * Title-screen plunge: when the player presses "Unwind the stack", the cursor dips into Application with a
   * brief sway and a few rising bubbles, then settles back to depth 0. No-op under reduced motion.
   */
  introDive() {
    this.clearTitleGlitches();
    if (reducedMotion()) return;
    this.descent.dip();
    this.cursor.dip(this.W, this.cursorY);
  }

  /**
   * An accepted answer. Each tier plays its most notable part first, where the cursor is (diveLeadMs), then the
   * cursor sinks to `to` (eased, small overshoot) with the reaction still going, and on landing it holds while
   * the reveal is up (see setHold). Works on my machine hangs first, sinks un-hung, then hangs again on landing.
   * A "+N frames" pops off the cursor as it lands.
   */
  diveTo(to: number, tier: TierId, frames: number, react = true, onLand?: () => void) {
    if (react) this.react(tier);
    this.descent.diveTo(to, frames, { react: react ? tier : undefined, pop: { text: `+${frames} frame${frames === 1 ? '' : 's'}`, tier }, onLand });
  }

  /**
   * The end-of-day replay: from the top, a fast dive through each stop, each popping its label as the cursor
   * passes. `done` runs after the last stop lands (or at once on skip).
   */
  playSequence(stops: DiveStop[], done: () => void) {
    this.descent.playSequence(stops, done);
  }

  /** True while a dive (or a replay sequence) is still moving the cursor. */
  get diving() {
    return this.descent.diving;
  }

  /** Milliseconds until the dive under way lands (0: none is). Known for sure once the cursor has set off, unless it has a room to wait for (Infinity). */
  get diveLeft(): number {
    return this.descent.left;
  }

  get sequencePlaying() {
    return this.descent.sequencePlaying;
  }

  /** Jump to the end of a running sequence. */
  skipSequence() {
    this.descent.skipSequence();
  }

  private landed(d: Dive, now: number) {
    const frames = d.to - d.from;
    if (!reducedMotion()) this.cursor.landed(frames, now);
    const to = layerAt(d.to, this.stackMode).id;
    if (d.react && !d.sounds?.heard.has(to)) sound.answer.land(Math.round(frames), d.react, to);
    // Landing in a new layer: its arrival flourish waits until the player unwinds back to the world (`arrive`).
    this.pendingArrival = d.react && to !== layerAt(d.from, this.stackMode).id ? to : null;
    if (d.react === 'leak') this.paint.leakAtLanding();
    if (d.react) this.reactionLandedAt = now;
    d.onLand?.();
    if (d.pop) this.cursor.pop(d.pop, now);
  }

  /** Mark the scene as running when driven externally from main.ts's unified rAF loop. */
  markStarted() {
    this.started = true;
  }

  /** Advance and draw one scene frame, paced to 60 Hz on >60 Hz displays (e.g. 120 Hz phones) to halve software canvas CPU/upload load. */
  tick(now: number) {
    if (now - this.lastDrawAt < 14.5) return;
    this.lastDrawAt = now;
    this.frame(now);
  }

  start() {
    this.started = true;
    const loop = (now: number) => {
      requestAnimationFrame(loop);
      this.tick(now);
    };
    requestAnimationFrame(loop);
  }

  private frame(now: number) {
    const { W, H } = this;
    if (W === 0) return;
    const dt = Math.min(0.1, this.lastNow ? (now - this.lastNow) / 1000 : 0) * this.timeScale;
    this.lastNow = now;
    const reduced = reducedMotion();

    const dv = this.descent.move(now, dt, reduced);
    const stack = layersFor(this.stackMode);
    const layerIdx = layerIndexAt(this.descent.depth, this.stackMode);
    const layer = stack[layerIdx]!;
    const f0 = { now, dt, reduced, W, H, stack, layerIdx, layer, dv };
    this.enterLayer(f0);
    const { act, worldFrozen } = this.stepReaction(now, dt, reduced, layer);
    // Where the cursor sits relative to its resting row: below it while the camera catches up.
    this.cursorLead = Math.max(-50, Math.min(70, Math.round(worldY(this.descent.depth, this.stackMode) - worldY(this.descent.cam, this.stackMode))));
    const ctx = this.ctx;
    resetCtx(ctx);
    const surf: Surface = { canvas: this.canvas, ctx, scratch: this.scratch, scratchCtx: this.scratchCtx, W, H };
    const f: Frame = { ...f0, ctx, surf, worldFrozen, act };
    this.drawWorld(f);
    this.drawEffects(f);
    this.drawCursorPass(f);
    this.postProcess(f);
  }


  /** Crossing a boundary plays its effect and its sound. */
  private enterLayer(f: Pick<Frame, 'now' | 'reduced' | 'stack' | 'layerIdx' | 'layer'>) {
    const { now, reduced, stack, layerIdx, layer } = f;
    if (layerIdx !== this.lastLayer) {
      // tearing at syscall, a mirror shimmer at VM exit, a freeze-frame at SMI, the drop into 1-bit at ME (a tinted frame is tinted once more as it is shown)
      if (!reduced && look('tearing') === 'on') this.crossing.begin(stack[Math.max(layerIdx, this.lastLayer)]!, now, this.tint > 0 ? this.scratch : this.canvas);
      this.lastLayer = layerIdx;
      if (this.descent.heard(layer.id)) sound.out.setLayer(layer.id);
      else sound.game.crossing(layer.id);
    }
  }

  /** The screen's half of the tier reaction: its timeline, and the world clock's freeze. */
  private stepReaction(now: number, dt: number, reduced: boolean, layer: Layer): { act: TierId | undefined; worldFrozen: boolean } {
    const frozen = LAYER_ART[layer.id].frozenTime === true && look('freeze') === 'on';
    // The screen's half of the tier reaction.
    const rx = this.reaction;
    const rel = rx ? now - rx.start : Infinity;
    // Just landed and waiting for the reveal counts as held, so the screen doesn't drop its loop for a frame.
    const sustained = this.held || this.descent.dive?.react !== undefined || now - this.reactionLandedAt <= LANDING_GRACE_MS;
    const act = rx && reactionAlive(rel, rx.tier, sustained, Infinity) ? rx.tier : undefined;
    // The reaction's timeline (pure, tested in reaction-fx.test.ts): hang, jiggle, inversion or tint, black-out.
    const rf = act ? reactionFrame(act, rel, sustained, reduced) : NO_REACTION;
    this.rf = rf;
    this.fx.freeze = rf.freeze;
    this.fx.hang = rf.hang;
    this.fx.jiggle = rf.jiggle;
    this.fx.flip = rf.flip;
    this.paint.advance(act, rel);
    this.roomReaction = reduced ? undefined : roomReaction(act, rel);
    // Works on my machine and Ring −2 freeze the entire world clock (props, cursor blink/brackets/sway, bubbles, ambience).
    const worldFrozen = frozen || this.fx.freeze || this.fx.hang;
    sound.out.frozen = worldFrozen;
    if (!worldFrozen) this.artTime += dt;
    return { act, worldFrozen };
  }

  /** The world, or the plain ground where there is none yet. */
  private drawWorld(f: Frame) {
    const { dt, reduced, W, H, ctx } = f, { dive } = this.descent;
    this.backdropOn = this.backdrop?.draw(ctx, { W, H, depth: this.descent.depth, dt, frozen: this.fx.freeze || this.fx.hang, reduced, mode: this.stackMode, react: this.roomReaction, busy: this.diving || (this.reaction !== undefined && !this.reveal.on), waiting: dive?.phase.is === 'waiting', covered: this.reveal.on, shift: this.viewShift, dive: dive?.way && { way: dive.way, p: Math.min(1, (f.now - dive.start) / dive.dur) } }) ?? false;
    this.cursorSink = this.backdropOn ? cursorSinkRows(Math.max(0, H - 1), this.backdrop!.sink?.() ?? 0) : 0;
    this.boxes.set(this.backdropOn ? this.backdrop!.things() : []);
    if (this.backdropOn) return;
    ctx.fillStyle = GROUND;
    ctx.fillRect(0, 0, W, H);
  }

  /** Sound cues, speedlines, the tier reaction in the world, and the title glitches. */
  private drawEffects(f: Frame) {
    const { now, dt, reduced, surf, layer, dv, worldFrozen, act } = f;
    this.soundCues.draw(this.ctx, reduced, performance.now());

    // Speedlines on big dives (>= 5 frames: Race, Heisenbug, Bit Flip).
    if (dv && dv.phase.is !== 'lead' && dv.to - dv.from >= 5 && !reduced && !worldFrozen) {
      this.drawSpeedlines(now, dv, layer.id);
    }

    // The screen mirrors the tier reaction in the world (the HUD adds grey, invert and racing panels from this.fx).
    // It sits under the vignette and the cursor: the mascot's own reaction always plays in front.
    this.paint.draw(surf, this.boxes, {
      now,
      act,
      reduced,
      held: this.held,
      jiggle: this.fx.jiggle,
      reactionStart: this.reaction?.start,
      pages: this.rf.pages,
      settled: !this.backdropOn || this.backdrop!.arrived,
      real: this.backdropOn && this.backdrop!.acts(this.roomReaction),
    });

    // Title-screen background reflections: mini "nullion" ghosts, localized palette drops, tears, voids, drips.
    this.titleGlitches.draw(surf, this.boxes, now, dt, reduced);
  }

  /** The cursor: sway, the reveal buffer, bubbles, the cursor itself and its frame pops. */
  private drawCursorPass(f: Frame) {
    const { now, dt, reduced, W, H, ctx, layer, dv, worldFrozen } = f;
    const at: CursorFrame = { now, dt, artTime: this.artTime, frozen: worldFrozen, reduced, W, layerId: layer.id, y: this.cursorAtY, lead: this.cursorLead, shift: this.viewShift, heard: this.descent.heard(layer.id) };
    // It sways only once a dive is actually moving (never during the lead or while frozen).
    const leading = dv !== undefined && now < dv.start;
    const speed = leading ? 0 : Math.abs(this.descent.target - this.descent.depth);
    this.cursor.step(at, speed, this.realPointer);
    // The reveal's vignette dims the middle beneath the cursor pass, so the cursor and its reaction play in front of it.
    const coarse = this.reveal.draw(ctx, now, { W, H, cursorY: this.cursorAtY, world: this.world, reduced });
    if (this.cursorHidden) return;
    if (this.cursorWarp) {
      // The finale has it: the cursor alone, posed where the finale says (no bubbles or pops).
      const cx = W / 2;
      const cy = this.cursorAtY + this.viewShift;
      const pose = this.cursorWarp(this, cx, cy, 0, 0);
      if (pose && pose.alpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = pose.alpha;
        ctx.translate(pose.x, pose.y);
        ctx.rotate(pose.rot);
        ctx.scale(pose.scale, pose.scale);
        ctx.translate(-cx, -cy);
        this.cursor.draw(ctx, at, this.acting(now, reduced), coarse);
        ctx.restore();
      }
      return;
    }
    this.cursor.drawBubbles(ctx, at, speed);
    this.cursor.draw(ctx, at, this.acting(now, reduced), coarse);
    // no floating +N frames while the reveal is open (they would collide with .rv-name)
    if (!this.reveal.on) this.cursor.drawPops(ctx, at);
  }

  /** What the cursor is acting out; a reaction that has ended is let go of here. */
  private acting(now: number, reduced: boolean): CursorReaction {
    const r = this.reaction;
    const el = r ? now - r.start : Infinity;
    const sustained = this.held || this.descent.dive?.react !== undefined;
    const alive = r !== undefined && reactionAlive(el, r.tier, sustained, now - this.reactionLandedAt);
    if (!alive) this.reaction = undefined;
    return { active: alive ? r.tier : undefined, el, look: this.rf.cursor, revealed: this.reveal.level(now, reduced) };
  }

  /** How far Heisenbug's tint is in, 0..1. */
  private tint = 0;

  /** Everything over the finished picture: banner, catalog overlay, scanlines, tearing, crossing effects. */
  private postProcess(f: Frame) {
    const { now, reduced, W, H, ctx, surf, layer } = f;
    // "ONE IN A / NULLION" dramatic buildup (Bit Flip climax & Works on my machine fake-out).
    if (this.rf.banner) drawNullionBanner(surf, now, this.rf.banner, reduced);

    // Card Catalog marks, pills and catch toasts.
    this.marks.draw(ctx, now, reduced);

    // Scanlines (softened in 1-bit Ring −3 so crisp white verticals don't zebra-stripe).
    const isOneBit = LAYER_ART[layer.id].palette === 'onebit';
    if (look('scanlines') === 'always') {
      const pat = this.getScanlinePattern(isOneBit);
      if (pat) {
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, W, H);
      } else {
        ctx.fillStyle = isOneBit ? 'rgba(0,0,0,0.08)' : 'rgba(0,0,0,0.3)';
        for (let y = 1; y < H; y += 2) ctx.fillRect(0, y, W, 1);
      }
    }

    this.crossing.draw(surf, now, { reduced, cursorY: this.cursorAtY, entering: this.world?.entering ?? false });

    // Heisenbug's tint, over everything the canvas shows (the panels get theirs from the HUD).
    const by = f.dt / TINT_S;
    this.tint = this.fx.flip === 'tint' ? (reduced ? 1 : Math.min(1, this.tint + by)) : Math.max(0, this.tint - by);
    if (this.tint > 0) {
      this.scratchCtx.drawImage(this.canvas, 0, 0);
      tintPicture(ctx, W, H, this.tint);
    }
  }


  /** Vertical 1px pixel speed-streaks rushing upward along the outer margins during big dives (>= 5 frames). */
  private drawSpeedlines(now: number, dv: Dive, layerId: LayerId) {
    const p = Math.min(1, (now - dv.start) / dv.dur);
    const env = Math.sin(p * Math.PI);
    if (env <= 0.05) return;
    const ctx = this.ctx;
    const { W, H } = this;
    const perLayer = look('palette') === 'per-layer';
    const pal = LAYER_ART[layerId].palette;
    const ink = perLayer ? snapColor('#ffffff', pal) : '#ffffff';
    const count = dv.to - dv.from >= 10 ? 14 : 10;
    const margin = Math.max(12, Math.round(W * 0.22));
    ctx.save();
    ctx.fillStyle = ink;
    for (let i = 0; i < count; i++) {
      const left = i % 2 === 0;
      const sx = left
        ? Math.round(4 + hashInt(i * 31 + 3) * (margin - 8))
        : Math.round(W - margin + 4 + hashInt(i * 31 + 3) * (margin - 8));
      const len = Math.round((8 + hashInt(i * 17 + 7) * 18) * env);
      const speed = 160 + hashInt(i * 23 + 11) * 180;
      const sy = Math.round((((hashInt(i * 41) * H - (now / 1000) * speed) % (H + len)) + (H + len)) % (H + len) - len);
      ctx.globalAlpha = (0.28 + hashInt(i * 13) * 0.35) * env;
      ctx.fillRect(sx, sy, 1, len);
    }
    ctx.restore();
  }


  private getScanlinePattern(oneBit: boolean): CanvasPattern | null {
    if (oneBit) {
      if (!this.scanlineOneBitPat) this.scanlineOneBitPat = makeScanlinePattern(this.ctx, 'rgba(0,0,0,0.08)');
      return this.scanlineOneBitPat;
    }
    if (!this.scanlinePat) this.scanlinePat = makeScanlinePattern(this.ctx, 'rgba(0,0,0,0.3)');
    return this.scanlinePat;
  }




}

function makeScanlinePattern(ctx: CanvasRenderingContext2D, color: string): CanvasPattern | null {
  const tile = document.createElement('canvas');
  tile.width = 1;
  tile.height = 2;
  const tctx = tile.getContext('2d', { willReadFrequently: true });
  if (!tctx) return null;
  tctx.fillStyle = color;
  tctx.fillRect(0, 1, 1, 1);
  return ctx.createPattern(tile, 'repeat');
}

function resetCtx(ctx: CanvasRenderingContext2D) {
  ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  ctx.font = FONT;
  ctx.textBaseline = 'alphabetic';
}

