import {
  type DirectionalLight, FramebufferTexture, Group, Mesh, MeshBasicMaterial, type Object3D, OrthographicCamera, Path, PerspectiveCamera, Raycaster, Scene, ShadowMaterial, Shape, ShapeGeometry, Vector2, Vector3,
  type WebGLRenderer, type WebGLRenderTarget,
} from 'three';
import { Baker, overPixels, Quad } from './bake';
import { type Card, Drawer, FRONT, type Front, Fronts, HIGH, soul, WIDE } from './front';
import { HEAVES, STILL, stuck, STUCK_SECS } from '#src/game/stuck';
import { type OpenedHooks, Opened, type Page, type View } from './opened';
import { type Control, type Name, Panel, type Setting } from './panel';
import { type Grain, lit, renderer, stuff } from './stuff';
import { hashString } from '#src/math/hash';
import { clamp, clamp01, lerp } from '#src/math/scalar';

/**
 * The card catalog as it is drawn: a wall of drawers that scrolls between a beam and its controls, and the drawer that is open. It is told
 * what each drawer is, and says what a finger is on; what any of it means is its owner's.
 *
 * A drawer that lies still is a picture taken once (bake.ts), and so are the controls and an opened page. It asks for frames only while
 * something moves.
 */

export type Hit = { at: 'drawer'; i: number } | Control | { at: 'go'; go: 'prev' | 'back' | 'next' } | { at: 'tab'; tab: NonNullable<Page['layer']> } | { at: 'link'; id: string } | { at: 'creature' | 'page' | 'away' | 'nothing' };

export interface WallHooks {
  sound(name: string, o?: { gain?: number; pan?: number; rate?: number; wait?: number; gap?: number }): void;
  /** An Error flinches. */
  glitch(small: boolean): void;
  /** The drawer that was open is back in the wall, or has opened all the way. */
  shut(): void;
  landed(): void;
  /** The wall was scrolled or turned: where its controls stand may have changed. */
  moved(): void;
  /** The drum, once a frame: its place, and whether it turns. */
  drum(dtMs: number): { pos: number; moving: boolean };
  missing(e: unknown): void;
}

/** One place on the wall and the picture in it. */
interface Place {
  quad: Quad;
  drawer: Drawer | null;
  i: number;
  front: Front | null;
  out: number;
  jx: number;
  jz: number;
  /** An Error in a fit. */
  fit: boolean;
}
interface Tile {
  picture: WebGLRenderTarget;
  col: number;
  card: Card | null;
  version: number;
  used: number;
}
/** All the columns roll like a fruit machine's, to where everything lies when it is filed anew. */
interface Roll {
  was: readonly (Front | null)[];
  from: number;
  t: number;
  long: number;
  secs: number;
  ticks: number[];
  landed: boolean[];
}

/** A sheet with a hole for one drawer in it, wide enough to cover those beside it. Under it, where the frame is the next one's, the hole ends with its front. */
function ringed(): ShapeGeometry {
  const box = <T extends Path>(p: T, x: number, low: number, y: number): T => {
    p.moveTo(-x, low).lineTo(x, low).lineTo(x, y).lineTo(-x, y).closePath();
    return p;
  }, s = box(new Shape(), WIDE * 1.5, HIGH * -1.5, HIGH * 1.5);
  s.holes.push(box(new Path(), WIDE / 2, FRONT[1] / -2, HIGH / 2));
  return new ShapeGeometry(s);
}

/** Inches: the beam over the drawers, the sill under them, and the margin beside them. */
const BEAM = 4.1, SILL = 1.1;
/** How far a drawer stands out that is under the pointer, and that was searched for. */
const REACHED = 1.15, ANSWER = 0.35;
/** For drawing drawers anew, in ms a frame: while it moves, and when it stands still. */
const BUSY = 4, IDLE = 9;
const DENSEST = 2;

export class Wall {
  readonly opened: Opened;
  readonly panel: Panel;
  cols = 5;
  phone = false;
  private corner = 0;
  /** In rows: where it is, and where it is going. */
  at = 0;
  goal = 0;
  /** The drawers under the pointer and the cursor keys; -1 for none. */
  over = -1;
  picked = -1;
  /** How many frames were drawn, and how many drawers. */
  frames = 0;
  baked = 0;

  private readonly gl: WebGLRenderer;
  private readonly fronts: Fronts;
  private readonly baker: Baker;
  private readonly lamp: DirectionalLight;
  private readonly scene = new Scene();
  private readonly eye = new PerspectiveCamera(28, 1, 1, 300);
  /** The eye that looks at an opened drawer, and moves a little with the pointer. */
  private readonly near = this.eye.clone();
  private readonly lean = { x: 0, y: 0, toX: 0, toY: 0 };
  private readonly flat = new Scene();
  private readonly flatEye = new OrthographicCamera(0, 1, 1, 0, -1, 1);
  private readonly loose = new Group();
  private readonly studio = new Group();
  private readonly top = new Group();
  private readonly sitter: Drawer;
  private readonly around = ringed();
  private readonly unseen = new MeshBasicMaterial({ colorWrite: false });
  private readonly shadow = new ShadowMaterial({ opacity: 0.5 });
  private readonly spare: Drawer[] = [];
  private readonly places: Place[] = [];
  private readonly laid = new Group();
  private readonly tiles = new Map<string, Tile>();
  private readonly deckOn = new Quad(900);
  private readonly pageOn = new Quad(1000);
  private deck: WebGLRenderTarget | null = null;
  private pagePicture: FramebufferTexture | null = null;
  private pageVersion = -1;
  private drumDrawn = NaN;
  private uses = 0;
  private alive = 0;

  private list: readonly (Front | null)[] = [];
  private answers = false;
  private roll: Roll | null = null;
  /** The drawers that were tried and will not open: since when, how much they give, and how far out they stood. */
  private readonly tries = new Map<number, { since: number; much: number; from: number }>();

  private cssW = 0;
  private cssH = 0;
  private v = { w: 1, h: 1, far: 60, left: 0, rows: 3, first: 0, W: 1, H: 1, mid: 0, px: 1, up: 0, down: 0, columns: [] as { x: number; w: number }[], line: 1, lineX: 0 };

  private raf = 0;
  private last = 0;
  private awake = 0;
  private still = false;
  private held = false;
  private fits = 0;
  private fitLeft = 0;
  private fitTimer = 0;
  private rowTold = 0;
  private gone = false;

  constructor(private readonly canvas: HTMLCanvasElement, grain: Grain, private readonly o: WallHooks, words: { back: string }) {
    this.gl = renderer(canvas);
    const { scene, flat } = this, s = stuff(grain);
    this.lamp = lit(scene, this.gl);
    this.baker = new Baker(this.gl);
    this.fronts = new Fronts(s, () => this.wake());
    this.panel = new Panel(s, () => o.sound('detent', { gain: 0.6, rate: 1.25, pan: 0.5, gap: 0.03 }));
    const hooks: OpenedHooks = { wake: () => this.wake(), sound: o.sound, landed: o.landed, gone: () => o.shut(), missing: o.missing };
    this.opened = new Opened(this.fronts, s, hooks, words);
    this.sitter = this.fronts.drawer();
    this.studio.add(this.sitter.group);
    this.top.add(...this.opened.objects);
    scene.add(this.loose, this.studio, this.panel.group, this.top);
    flat.add(this.laid, this.deckOn.mesh, this.pageOn.mesh);
    this.fitTimer = window.setTimeout(() => this.misbehave(), 1200);
  }

  dispose(): void {
    this.gone = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.fitTimer);
    this.opened.dispose();
    this.baker.dispose();
    this.gl.dispose();
    this.gl.forceContextLoss(); // a browser has only so many
  }

  /** Reduced motion: all of it is where it is going at once. */
  set calm(on: boolean) {
    this.still = this.opened.still = this.panel.still = on;
  }

  // ---- what stands in it

  get view(): View {
    return { phone: this.phone, w: this.v.w, h: this.v.h, far: this.v.far, px: this.cssW / this.v.w, dense: this.gl.getPixelRatio(), corner: this.corner };
  }
  get rows(): number {
    return Math.ceil(this.list.length / this.cols);
  }
  /** Rows in sight. */
  get high(): number {
    return this.v.rows;
  }
  get most(): number {
    return Math.max(0, this.rows - this.v.rows + 0.15);
  }
  get rowPx(): number {
    return (this.cssH / this.v.h) * HIGH;
  }
  get rolling(): boolean {
    return this.roll !== null;
  }

  /** Other drawers. `row`: where they are looked at. `roll`: they come in turning. `answers`: they were searched for. */
  file(list: readonly (Front | null)[], { row = 0, roll = false, answers = false } = {}): void {
    const was = this.list, from = this.at;
    this.list = list;
    this.answers = answers;
    this.picked = this.over = -1;
    this.tries.clear();
    this.goal = this.at = clamp(row, 0, this.most);
    this.roll = roll && !this.still && was.length ? { was, from, t: 0, long: answers ? 5 : 9, secs: answers ? 0.55 : 0.95, ticks: [], landed: [] } : null;
    this.wake();
  }
  /** The same drawers in the same places, though something on them may be another. */
  refresh(list: readonly (Front | null)[]): void {
    this.list = list;
    this.wake();
  }
  set(to: Setting, names: readonly Name[]): void {
    this.panel.set(to, names);
    this.wake();
  }

  scrollTo(row: number, now = false): void {
    this.goal = clamp(row, 0, this.most);
    if (now) this.at = this.goal;
    this.wake();
  }
  /** Scrolls only as far as it must for a drawer to be seen. */
  reveal(i: number): void {
    const r = Math.floor(i / this.cols);
    if (r < this.goal) this.scrollTo(r);
    else if (r > this.goal + this.v.rows - 1) this.scrollTo(r - this.v.rows + 1);
  }

  /** A drawer that will not open was tried, one that gives by `much` of its way. False while it still shakes from the last time. */
  strain(i: number, much = 1): boolean {
    if (this.tries.has(i)) return false;
    this.tries.set(i, { since: performance.now(), much, from: this.places.find((p) => p.i === i)?.out ?? 0 });
    this.wake();
    return true;
  }

  // ---- a drawer that opens

  private spot(i: number): Vector3 {
    return new Vector3(this.v.left + ((i % this.cols) + 0.5) * WIDE, this.v.first - (Math.floor(i / this.cols) + 0.5 - this.at) * HIGH, 0.2);
  }
  /** The drawer that is out, or -1. */
  out = -1;
  /** Takes drawer `i` out, a little (`t`), to be pulled on or opened. */
  take(i: number, front: Extract<Front, { kind: 'thing' | 'guide' }>, page: Page, t = 0): void {
    this.out = i;
    this.tries.clear();
    this.lean.x = this.lean.y = 0;
    this.opened.take(front, page, this.spot(i), t, this.view);
  }
  /** The one that is open shuts halfway, and is another. */
  change(i: number, front: Extract<Front, { kind: 'thing' | 'guide' }>, page: Page): void {
    const r = Math.floor(i / this.cols);
    if (i >= 0 && (r < this.goal || r > this.goal + this.v.rows - 1)) this.scrollTo(r - 1, true);
    this.out = i;
    this.opened.change(front, page, i >= 0 ? this.spot(i) : new Vector3(0, 0, 0.2));
  }

  // ---- the hand

  /** The pointer, -1 to 1 each way: what is open leans a little to it. */
  point(x: number, y: number): void {
    this.lean.toX = x * 1.1;
    this.lean.toY = -y * 0.8;
    if (this.opened.group.visible) this.wake();
  }
  /** A hand is on the creature. */
  hold(on: boolean): void {
    this.held = on;
    if (on) this.opened.grab();
    this.wake();
  }

  /** What is there, `x` and `y` from 0 to 1 across the picture. */
  hit(x: number, y: number): Hit {
    const nx = x * 2 - 1, ny = 1 - y * 2, open = this.opened.group.visible, ray = new Raycaster();
    ray.layers.enableAll();
    ray.setFromCamera(new Vector2(nx, ny), open ? this.near : this.eye);
    const all = open ? this.top : this.panel.group;
    all.updateMatrixWorld(true);
    for (const h of ray.intersectObject(all, true)) {
      if (!shows(h.object, all)) continue;
      if (!open) {
        const c = this.panel.part(h.object, h.uv);
        return c ?? { at: 'nothing' };
      }
      const p = this.opened.part(h.object, h.uv);
      if (!p) continue;
      if (p.go) return { at: 'go', go: p.go as 'prev' | 'back' | 'next' };
      if (p.tab) return { at: 'tab', tab: p.tab };
      if (p.link) return { at: 'link', id: p.link };
      return { at: p.creature ? 'creature' : p.page ? 'page' : 'away' };
    }
    if (open) return { at: 'away' };
    const { W, H, px, left, first } = this.v, wx = (nx * W) / 2 / px, wy = (ny * H) / 2 / px, c = Math.floor((wx - left) / WIDE), r = Math.floor((first - wy) / HIGH + this.at);
    const i = r * this.cols + c;
    return c >= 0 && c < this.cols && r >= 0 && wy < first && i < this.list.length ? { at: 'drawer', i } : { at: 'nothing' };
  }

  /** A point of the scene in px from the upper left of the picture, as it is laid out. */
  private onScreen(p: Vector3): [number, number] {
    const q = p.clone().project(this.opened.group.visible ? this.near : this.eye);
    return [((q.x + 1) / 2) * this.cssW, ((1 - q.y) / 2) * this.cssH];
  }
  /** Where a control stands. */
  rect(part: 'line' | 'dial' | 'latch' | 'turn' | 'drum'): { x: number; y: number; w: number; h: number } {
    const [a, b] = this.panel.corners(part).map((p) => {
      const q = p.project(this.eye);
      return [((q.x + 1) / 2) * this.cssW, ((1 - q.y) / 2) * this.cssH] as const;
    }) as [readonly [number, number], readonly [number, number]];
    return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] };
  }
  get hub(): [number, number] {
    this.panel.group.updateMatrixWorld(true);
    return this.onScreen(this.panel.hub);
  }
  drawerAt(i: number): [number, number] {
    return this.onScreen(this.spot(i));
  }
  openedAt(what: 'prev' | 'back' | 'next' | 'creature'): [number, number] {
    return this.onScreen(what === 'creature' ? this.opened.creatureAt() : this.opened.buttonAt(what));
  }
  tabAt(layer: Page['layer']): [number, number] | null {
    const p = this.opened.tabAt(layer);
    return p && this.onScreen(p);
  }
  linkAt(id: string): [number, number] | null {
    const p = this.opened.linkAt(id);
    return p && this.onScreen(p);
  }

  // ---- its size

  /** `w` x `h` CSS px, `dense` screen pixels to each, and the px a phone's own buttons take: at the upper right, and along the bottom. */
  size(w: number, h: number, dense: number, { corner, bar }: { corner: number; bar: number }): void {
    if (!w || !h) return;
    const { v, gl, eye, lamp } = this, first = Math.floor(this.goal) * this.cols, density = Math.min(DENSEST, dense);
    this.cssW = w;
    this.cssH = h;
    const phone = (this.phone = w < 620), cols = (this.cols = phone ? 2 : clamp(Math.round((w * 0.76) / 190), 3, 7)), wall = cols * WIDE;
    v.w = phone ? wall + 1.3 : wall + 13;
    v.h = (v.w * h) / w;
    this.corner = phone ? corner : 0;
    const foot = phone ? (bar * v.w) / w : 0, free = phone ? (corner * v.w) / w : 0;
    v.left = phone ? -wall / 2 : -v.w / 2 + 1.5;
    v.line = (phone ? v.w - 1.5 : wall - 1.2) - free;
    v.lineX = (phone ? 0 : v.left + wall / 2) - free / 2;
    v.first = v.h / 2 - BEAM;
    v.rows = (v.h - BEAM - (phone ? foot : SILL)) / HIGH;
    gl.setPixelRatio(density);
    gl.setSize(w, h, false);
    v.far = v.h / 2 / Math.tan((eye.fov * Math.PI) / 360);
    eye.aspect = w / h;
    eye.position.set(0, 0, v.far);
    eye.lookAt(0, 0, 0);
    eye.updateProjectionMatrix();
    eye.updateMatrixWorld();
    this.near.copy(eye);
    const r = Math.max(v.w, v.h) * 0.62, fine = phone ? 1024 : 2048;
    Object.assign(lamp.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 120 });
    lamp.shadow.camera.updateProjectionMatrix();
    lamp.shadow.mapSize.set(fine, fine);
    lamp.shadow.map?.dispose();
    lamp.shadow.map = null;

    // where each column's pictures lie, in pixels of the screen
    v.W = this.canvas.width;
    v.H = this.canvas.height;
    v.mid = Math.round(v.H / 2);
    v.px = v.H / 2 / ((v.far - 0.35) * Math.tan((eye.fov * Math.PI) / 360));
    v.up = Math.ceil((HIGH / 2 + 0.42) * v.px);
    v.down = Math.ceil((HIGH / 2 + 0.12) * v.px);
    v.columns = Array.from({ length: cols }, (_, c) => {
      const x = v.W / 2 + (v.left + (c + 0.5) * WIDE) * v.px, from = Math.floor(x - (WIDE / 2 + 0.12) * v.px);
      return { x: from, w: Math.ceil(x + (WIDE / 2 + 0.12) * v.px) - from };
    });
    overPixels(this.flatEye, v.W, v.H);
    for (const t of this.tiles.values()) t.picture.dispose();
    this.tiles.clear();
    for (const p of this.places) p.i = -2;
    this.pageVersion = -1;
    this.roll = null;
    this.panel.build({ phone, w: v.w, h: v.h, left: v.left, wall, line: v.line, lineX: v.lineX });
    for (let c = 0; c < cols; c++) {
      this.shoot(`any|${c}`, null, 7 + c, c);
      this.shoot(`hole|${c}`, null, 7 + c, c, true);
    }
    this.goal = this.at = clamp(Math.floor(first / cols), 0, this.most);
    if (this.opened.group.visible) this.opened.refit(this.view);
    this.o.moved();
    this.wake();
  }

  // ---- frames

  wake(secs = 0.7): void {
    this.awake = Math.max(this.awake, secs);
    if (this.raf || this.gone) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame((t) => this.beat(t));
  }
  private beat(now: number): void {
    // a busy machine can hand over a frame stamped before it was asked for, so time is never let run backwards
    const dt = clamp((now - this.last) / 1000, 0, 0.045);
    this.last = now;
    this.awake -= dt;
    // `raf` stays set while a frame is drawn, or a wake() in it would begin a second loop
    const busy = this.cssW > 0 && this.frame(dt);
    this.raf = !this.gone && (busy || this.awake > 0) ? requestAnimationFrame((t) => this.beat(t)) : 0;
  }

  private frame(dt: number): boolean {
    let busy = false;
    const { roll, tries, panel, opened, lean } = this;
    if (roll) {
      roll.t += dt;
      if (roll.t > roll.secs + this.cols * 0.07) this.roll = null;
      busy = true;
    }
    if (this.at !== this.goal) {
      this.at += (this.goal - this.at) * (this.still ? 1 : Math.min(1, dt * 11));
      if (Math.abs(this.goal - this.at) < 0.001) this.at = this.goal;
      const row = Math.round(this.at);
      if (row !== this.rowTold && !this.roll) this.o.sound('tick', { gain: 0.55, rate: 0.6, pan: -0.2, gap: 0.05 });
      this.rowTold = row;
      busy = true;
    }
    const drum = this.o.drum(dt * 1000);
    busy = panel.step(dt, drum.pos) || drum.moving || busy;
    busy = this.lay(dt) || tries.size > 0 || busy;
    for (const [i, { since }] of tries) if (this.last - since >= (this.still ? STILL.secs : STUCK_SECS) * 1000) tries.delete(i); // it was laid shut
    busy = opened.step(dt, this.view, this.held) || busy;

    const open = opened.group.visible, x = this.still ? 0 : lean.toX, y = this.still ? 0 : lean.toY, leans = open && Math.abs(x - lean.x) + Math.abs(y - lean.y) > 0.01;
    if (leans) {
      lean.x += (x - lean.x) * 0.1;
      lean.y += (y - lean.y) * 0.1;
      opened.version++;
      busy = true;
    }
    this.near.position.set(lean.x, lean.y, this.v.far);
    this.near.lookAt(0, 0, 0);
    this.near.updateMatrixWorld();
    this.paint(drum, opened.t === 1 && !opened.moves && !leans);
    this.frames++;
    return busy;
  }

  private only(...groups: Object3D[]): void {
    for (const g of [this.loose, this.studio, this.panel.group, this.top]) g.visible = groups.includes(g);
  }

  private paint(drum: { pos: number; moving: boolean }, rests: boolean): void {
    const { gl, scene, flat, flatEye, laid, deckOn, pageOn, panel, opened, near, eye, v, baker } = this, shadows = () => (gl.shadowMap.needsUpdate = true);
    gl.setRenderTarget(null);
    if (rests && this.pageVersion === opened.version && this.pagePicture) {
      // nothing moves but the creature: it is drawn over a picture of all the rest
      laid.visible = false;
      deckOn.hide();
      pageOn.show(this.pagePicture, 0, 0, v.W, v.H);
      gl.clear();
      gl.render(flat, flatEye);
      pageOn.hide();
      this.creature();
      return;
    }
    // while the drum turns it is drawn over the picture of the rest, and once it stands it is in it
    if (panel.changed || !this.deck || (!drum.moving && this.drumDrawn !== drum.pos)) {
      panel.changed = false;
      this.drumDrawn = drum.pos;
      if (!this.deck || this.deck.width !== v.W || this.deck.height !== v.H) {
        this.deck?.dispose();
        this.deck = baker.target(v.W, v.H);
      }
      this.only(panel.group);
      shadows();
      baker.shot('deck', this.deck, scene, eye, { w: v.W, h: v.H }, 0, 0);
    }
    gl.setRenderTarget(null);
    gl.clear();
    laid.visible = true;
    deckOn.hide();
    gl.render(flat, flatEye);
    if (this.alive) {
      this.only(this.loose);
      shadows();
      gl.render(scene, eye);
    }
    laid.visible = false;
    deckOn.show(this.deck!.texture, 0, 0, v.W, v.H);
    gl.render(flat, flatEye);
    if (this.drumDrawn !== drum.pos) {
      gl.clearDepth();
      this.only(panel.group);
      panel.alone(true);
      gl.render(scene, eye);
      panel.alone(false);
    }
    if (opened.group.visible) {
      gl.clearDepth();
      this.only(this.top);
      shadows();
      near.layers.set(0);
      gl.render(scene, near);
      if (rests) {
        if (!this.pagePicture || this.pagePicture.image.width !== v.W || this.pagePicture.image.height !== v.H) {
          this.pagePicture?.dispose();
          this.pagePicture = new FramebufferTexture(v.W, v.H);
        }
        gl.copyFramebufferToTexture(this.pagePicture);
        this.pageVersion = opened.version;
      }
      this.creature();
    }
    this.only(this.loose, panel.group, this.top);
  }
  private creature(): void {
    this.only(this.top);
    this.near.layers.set(1);
    this.gl.render(this.scene, this.near);
  }

  // ---- the wall itself

  /** How far a drawer stands out by itself. */
  private rest(f: Front | null): number {
    return this.answers && !this.roll && f?.kind === 'thing' ? ANSWER : 0;
  }

  /** Takes the picture of one drawer, where its column stands, halfway up the wall. */
  private shoot(key: string, f: Front | null, i: number, col: number, hole = false): Tile {
    const { v, sitter, studio } = this, { x, w } = v.columns[col]!;
    let t = this.tiles.get(key);
    if (!t) this.tiles.set(key, (t = { picture: this.baker.target(w, v.up + v.down), col, card: null, version: 0, used: 0 }));
    sitter.dress(f, i);
    sitter.pose(this.rest(f));
    sitter.slide.visible = !hole;
    sitter.group.position.set(v.left + (col + 0.5) * WIDE, 0, 0);
    this.only(studio);
    this.gl.shadowMap.needsUpdate = true;
    this.baker.shot('tile', t.picture, this.scene, this.eye, { w: v.W, h: v.H }, x, v.mid - v.up);
    t.card = sitter.card;
    t.version = sitter.card?.material.map?.version ?? 0;
    t.used = ++this.uses;
    this.baked++;
    return t;
  }
  /** Whether its card has not been drawn on since. A card that was let go of cannot have been. */
  private good(t: Tile | undefined): t is Tile {
    return !!t && (!t.card || t.card.material.map!.version === t.version);
  }
  private forgetOld(): void {
    const most = this.places.length * 3 + 12;
    if (this.tiles.size <= most) return;
    const old = [...this.tiles].filter(([k]) => !k.startsWith('any|') && !k.startsWith('hole|')).sort((a, b) => a[1].used - b[1].used);
    for (const [k, t] of old.slice(0, this.tiles.size - most)) {
      t.picture.dispose();
      this.tiles.delete(k);
    }
  }

  /** A drawer with the wall around it, unseen, which hides what of its frame and its hole lies behind the drawers beside it: those are only pictures. */
  private walled(): Drawer {
    const d = this.fronts.drawer(), around = new Mesh(this.around, this.unseen);
    around.position.z = 0.09; // just behind the face of its frame
    around.renderOrder = -1;
    d.shade = new Mesh(this.around, this.shadow);
    d.shade.receiveShadow = true;
    d.shade.position.z = 0.1;
    d.group.add(around, d.shade);
    return d;
  }
  private raise(p: Place): Drawer {
    if (!p.drawer) {
      p.drawer = this.spare.pop() ?? this.walled();
      this.loose.add(p.drawer.group);
    }
    p.drawer.dress(p.front, p.i);
    return p.drawer;
  }
  private lower(p: Place): void {
    if (!p.drawer) return;
    this.loose.remove(p.drawer.group);
    this.spare.push(p.drawer);
    p.drawer = null;
  }

  private stand(n: number): void {
    const { places, laid } = this;
    while (places.length < n) {
      const quad = new Quad(places.length);
      laid.add(quad.mesh);
      places.push({ quad, drawer: null, i: -2, front: null, out: 0, jx: 0, jz: 0, fit: false });
    }
    while (places.length > n) {
      const p = places.pop()!;
      this.lower(p);
      p.quad.dispose();
    }
  }

  /** Lays the pictures out, and takes those that are wanted. True while anything moves or is missing. */
  private lay(dt: number): boolean {
    const { v, cols, places, list, tiles, tries, opened, still } = this, roll = this.roll, high = Math.ceil(v.rows) + 2, began = performance.now();
    const wants: { near: number; key: string; f: Front | null; i: number; col: number; hole: boolean }[] = [], keyOf = (f: Front | null, i: number, c: number) => `${f?.id ?? 'plain'}|${i}|${c}|${this.rest(f)}`;
    this.stand(high * cols);
    this.alive = 0;
    let busy = false, k = 0;
    for (let c = 0; c < cols; c++) {
      const long = roll ? Math.ceil(v.rows) + 1 + roll.long + c * 2 : 0, u = roll ? this.rolled(roll, c, long) : 0, base = roll ? u : this.at, first = Math.floor(base);
      const own = roll ? [...tiles.values()].filter((t) => t.col === c) : [], part = roll ? lerp(roll.from % 1, this.at % 1, clamp01(u / long)) : 0;
      for (let j = 0; j < high; j++) {
        const r = first + j, p = places[k++]!;
        let i = r * cols + c, from = list, any = false;
        if (roll) {
          if (r < Math.ceil(v.rows) + 1) {
            i = (Math.floor(roll.from) + r) * cols + c;
            from = roll.was;
            any = true;
          } else if (r >= long) i = (Math.floor(this.at) + r - long) * cols + c;
          else {
            i = Math.floor(hashString(`${c},${r}`) * 1e4);
            any = true;
          }
        }
        const f = from[i] ?? null, y = v.first - (r + 0.5 - base - part) * HIGH;
        if (p.i !== i || p.front !== f) {
          if (p.i !== i || !p.front || !f || soul(p.front) !== soul(f)) {
            p.out = roll ? 0 : this.rest(f);
            p.jx = p.jz = 0;
            p.fit = false;
          }
          p.i = i;
          p.front = f;
          this.lower(p);
        }
        const gone = opened.group.visible && this.out === i && !roll, tried = roll ? undefined : tries.get(i), opens = f?.kind === 'thing' || f?.kind === 'guide';
        const want = !roll && opens && (this.over === i || this.picked === i) ? REACHED : !roll && this.picked === i ? ANSWER : this.rest(f);
        let shake = 0, tilt = 0;
        p.out += (want - p.out) * (still ? 1 : Math.min(1, dt * 13));
        if (Math.abs(want - p.out) > 0.005) busy = true;
        else p.out = want;
        if (tried) {
          const t = (this.last - tried.since) / 1000, pose = stuck(t, still), { much } = tried;
          p.out = pose.out * much + tried.from * clamp01(1 - t / HEAVES[0].at);
          tilt = pose.turn * much;
          shake = pose.x * much;
        }
        if (!roll && !gone && (p.out !== this.rest(f) || p.fit || tried)) {
          const d = this.raise(p), x = v.left + (c + 0.5) * WIDE;
          this.alive++;
          d.group.position.set(x, y, 0);
          d.shade!.visible = tried !== undefined;
          d.pose(p.out, p.jx + shake, p.jz, tilt);
          p.quad.hide();
          continue;
        }
        this.lower(p);
        const key = gone ? `hole|${c}` : keyOf(f, i, c);
        let t = tiles.get(key);
        if (!any && !this.good(t)) wants.push({ near: Math.abs(y) + (t ? 40 : 0), key, f, i, col: c, hole: gone });
        t ??= any && own.length ? own[Math.floor(hashString(`${c}/${r}`) * own.length)] : tiles.get(`any|${c}`);
        if (!t) {
          p.quad.hide();
          continue;
        }
        t.used = ++this.uses;
        const { x, w } = v.columns[c]!;
        p.quad.mesh.renderOrder = r - first;
        p.quad.show(t.picture.texture, x, v.H - (v.mid - Math.round(y * v.px)) - v.down, w, v.up + v.down);
      }
    }
    // while the columns roll, what they will stop at is made ready
    if (roll)
      for (let j = 0; j < high; j++)
        for (let c = 0; c < cols; c++) {
          const i = (Math.floor(this.at) + j) * cols + c, f = list[i] ?? null, key = keyOf(f, i, c);
          if (!this.good(tiles.get(key))) wants.push({ near: j, key, f, i, col: c, hole: false });
        }
    wants.sort((a, b) => a.near - b.near);
    const most = roll || Math.abs(this.goal - this.at) > 0.01 ? BUSY : IDLE;
    for (const [n, w] of wants.entries()) {
      if (n && performance.now() - began > most) break;
      this.shoot(w.key, w.f, w.i, w.col, w.hole);
    }
    this.forgetOld();
    return busy || wants.length > 0;
  }

  /** How many rows a column has rolled, with its ticks and its landing. */
  private rolled(roll: Roll, c: number, long: number): number {
    const q = clamp01((roll.t - c * 0.07) / roll.secs), e = q < 0.5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2, u = long * e, row = Math.floor(u), pan = (c / Math.max(1, this.cols - 1) - 0.5) * 1.1;
    if (row !== roll.ticks[c]) {
      if (roll.ticks[c] !== undefined && q < 0.97) this.o.sound('tick', { gain: 0.5 + 0.5 * (1 - Math.abs(q * 2 - 1)), pan, rate: 0.75 + c * 0.04, gap: 0.026 });
      roll.ticks[c] = row;
    }
    if (q >= 0.93 && !roll.landed[c]) {
      roll.landed[c] = true;
      this.o.sound(c % 2 ? 'wood' : 'wood2', { gain: 0.8, pan, rate: 0.82 + ((c * 0.37) % 0.3), gap: 0 });
    }
    return u;
  }

  // ---- Errors misbehave: a short burst, then a rest; only while one is in sight, and never under reduced motion

  private misbehave(): void {
    if (this.gone) return;
    const wait = (ms: number) => (this.fitTimer = window.setTimeout(() => this.misbehave(), ms));
    const busy = document.hidden || this.still || this.roll || (this.opened.group.visible && this.opened.t > 0.4);
    const all = this.places.filter((p) => p.front?.kind === 'thing' && p.front.rarity === 'error' && (p.fit || (!busy && Math.abs(p.i / this.cols - this.at - this.v.rows / 2) < this.v.rows / 2 + 0.6)));
    if (!all.length) {
      this.fitLeft = 0;
      wait(500);
      return;
    }
    const n = ++this.fits;
    if (busy) this.fitLeft = 0;
    else if (!this.fitLeft) {
      this.fitLeft = 5 + Math.floor(hashString(`l${n}`) * 5);
      if (all.some((p) => p.i === this.over)) this.o.glitch(true);
    } else this.fitLeft--;
    all.forEach((p, i) => {
      const f = p.front as Extract<Front, { kind: 'thing' }>;
      if (!this.fitLeft) {
        p.jx = p.jz = 0;
        p.fit = false;
        const { card, key } = p.drawer ?? {};
        if (!card) return;
        this.fronts.calm(f, card);
        key?.shift?.(0, 1);
        // it lies as it did in its picture
        for (const t of this.tiles.values()) if (t.card === card) t.version = card.material.map!.version;
        return;
      }
      if (all.length > 2 && (n + i) % 2) return;
      p.fit = true;
      const d = this.raise(p);
      d.card?.tear(0.35 + 0.65 * hashString(`f${n}${i}`), n * 13 + i);
      p.jx = hashString(`x${n}${i}`) < 0.45 ? (hashString(`y${n}${i}`) - 0.5) * 0.34 : 0;
      p.jz = hashString(`z${n}${i}`) < 0.4 ? 0.5 : 0;
      d.key?.shift?.(n, 1.5);
    });
    this.fronts.scramble(this.fitLeft ? n : null);
    this.wake(0);
    wait(this.fitLeft ? 85 : 900 + hashString(`r${n}`) * 2100);
  }
}

function shows(o: Object3D, upTo: Object3D): boolean {
  for (let q: Object3D | null = o; q && q !== upTo; q = q.parent) if (!q.visible) return false;
  return true;
}

export type { Front, Page };
