import { RARITY_INK } from '#src/palette';
import {
  BoxGeometry, ClampToEdgeWrapping, CylinderGeometry, Euler, ExtrudeGeometry, Group, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, type Object3D, PlaneGeometry, Quaternion, Shape, type Texture,
  Vector3,
} from 'three';
import type { LayerId } from '#src/core/layers';
import type { Rarity } from '#src/game/catalog';
import { loadModel, type Model, modelRoom } from '#src/render/models/files';
import { ModelLook } from '#src/render/models/look';
import { Missing } from '#src/render/models/missing';
import castPlates from '#src/render/models/cast-plates.json';
import { CARD, type Figure, FRONT, type Front, type Fronts, type Key, need, plainTexture, soul, STAGE, type Tab } from './front';
import { block, type Pen2D, sheet, texture, thing } from './kit';
import { badge, fitted, INK, inTwo, paper, type Picture, RED, run, SERIF, torn, TYPED } from './paper';
import { penWidth, write, writeLines } from './pen';
import { picture, type Stuff } from './stuff';
import { ownWear, reseed, scuff } from './wear';
import { hashString } from '#src/math/hash';
import { clamp01, lerp, softstep } from '#src/math/scalar';

/**
 * A drawer that comes out of the wall, turns to the player and unfolds: the creature alive in its layer's room, and its page on the sides
 * that folded out. With other layers to it, tabs stand in the drawer's back, which folds up on its hinge.
 */

interface Section {
  title: string;
  body: string;
  /** To an outside page, set under the body, or in place of it. */
  out?: { id: string; label: string; url: string };
  /** To other creatures. */
  links?: { id: string; label: string }[];
}

/** What is written on a page. It is made for the creature as it is in one layer. */
export interface Page {
  key: string;
  name: string;
  /** What is written under the name, or nothing. */
  also: string;
  /** What stands in the corner, or nothing. */
  corner: string;
  rarity: Rarity | null;
  /** Pencilled after the rarity, or nothing. */
  rate: string;
  lead: string[];
  sections: Section[];
  stamp: { date: string; during: string; wet: boolean } | null;
  tabs: Tab[];
  layer: LayerId;
  /** The picture of its room, of catalog/rooms. */
  room: string;
  figure: Figure;
}

/** The window, as the catalog stands in it: its size in inches where the wall is, how far away the eye is, and px to an inch. */
export interface View {
  phone: boolean;
  w: number;
  h: number;
  far: number;
  px: number;
  /** Device pixels to a px. */
  dense: number;
  /** px at the upper right that the catalog's × takes up, on a phone; elsewhere nothing reaches there. */
  corner: number;
}

export interface OpenedHooks {
  wake(): void;
  sound(name: string, o?: { gain?: number; pan?: number; rate?: number; wait?: number }): void;
  /** It has opened all the way. */
  landed(): void;
  /** It is back in the wall. */
  gone(): void;
  missing(e: unknown): void;
}

type Side = 'l' | 'r' | 'f';
interface Plan {
  W: number; D: number; H: number; l: number; r: number; b: number; f: number;
  /** How far each side folds out. */
  al: number; ar: number; af: number; ab: number;
  tilt: number; z: number; s: number; y: number; px: number;
  pages: Side[];
}

const v = (x: number, y: number, z: number) => new Vector3(x, y, z);
const TAB_HIGH = 2.2;
/** Drawing a creature may take so long, in ms; for each ms over, it stands still for REST, but never longer than LONGEST. */
const CHEAP = 12, REST = 8, LONGEST = 1000;

export class Opened {
  readonly group = new Group();
  /** 0 in the wall, 1 open. */
  t = 0;
  open = false;
  page: Page | null = null;
  front: Extract<Front, { kind: 'thing' | 'guide' }> | null = null;
  /** Changes whenever it looks another way, but for the creature. */
  version = 0;
  moves = false;
  still = false;
  private way = 0;
  private next: { front: NonNullable<Opened['front']>; page: Page; from: Vector3 } | null = null;
  private from = v(0, 0, 0);
  private plan: Plan | null = null;
  private readonly tray = new Group();
  private readonly floor: Mesh;
  private readonly side: Record<Side | 'b', { pivot: Group; board: Mesh }>;
  private readonly sheets: Record<Side, Mesh<PlaneGeometry, MeshStandardMaterial>>;
  private readonly face = new Group();
  private readonly label = new Group();
  private readonly cap = new Group();
  private readonly lining = thing(new PlaneGeometry(1, 1), new MeshStandardMaterial({ roughness: 0.95, envMapIntensity: 0.35 }), 0, 0, 0, false) as Mesh<PlaneGeometry, MeshStandardMaterial>;
  private readonly blob: Mesh;
  readonly dim: Mesh<PlaneGeometry, MeshBasicMaterial>;
  private readonly buttons: Record<'prev' | 'back' | 'next', Group>;
  private readonly links: { side: Side; id: string; x: number; y: number; w: number; h: number }[] = [];

  private readonly live: Pen2D = sheet(STAGE.w, STAGE.h);
  private readonly spare: Pen2D = sheet(STAGE.w, STAGE.h);
  private readonly liveOn: Texture;
  /** The creature: lit already, so drawn apart, over all that keeps still. */
  readonly creature: Mesh;
  private looks: ModelLook | null = null;
  private model: Model | null = null;
  private asked = 0;
  private yaw = 0;
  private spin = 0;
  private seconds = 0;
  private due = 0;
  private clock = 0;
  private dirty = false;

  private tabs: { mesh: Mesh<PlaneGeometry, MeshStandardMaterial>; tab: Tab; x: number; on: boolean }[] = [];
  private readonly rack = new Group();
  private readonly rail: Mesh;
  private readonly hinge: Mesh;
  private readonly saddle = new Group();
  private readonly screws: Mesh[];
  private aim = 0;
  private aimed = 0;
  private hop = 9;
  private shake: { layer: LayerId; t: number } | null = null;
  private readonly shape: Record<'front' | 'holder', ReturnType<typeof ownWear>>;

  constructor(private readonly fronts: Fronts, private readonly s: Stuff, private readonly o: OpenedHooks, words: { back: string }) {
    const unit = new BoxGeometry(1, 1, 1), wood = s.inside.clone();
    s.wear.on(wood, { chip: '#e3b478' });
    wood.map = s.oakGrain.map.clone();
    wood.normalMap = s.oakGrain.normalMap.clone();
    wood.map.repeat.set(0.8, 0.8);
    wood.normalMap.repeat.set(0.8, 0.8);
    wood.roughnessMap = null;
    wood.roughness = 0.6;
    const { group, tray } = this, leaf = (side: Vector3, up: Vector3) => {
      const m = thing(new PlaneGeometry(1, 1), new MeshStandardMaterial({ roughness: 0.93, envMapIntensity: 0.45 }), 0, 0, 0, false) as Mesh<PlaneGeometry, MeshStandardMaterial>;
      m.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(side, up, side.clone().cross(up)));
      m.visible = false;
      return m;
    };
    group.visible = false;
    group.add(tray);
    this.floor = thing(unit, wood);
    tray.add(this.floor, this.lining);
    const fold = () => {
      const pivot = new Group(), board = thing(unit, wood);
      pivot.add(board);
      tray.add(pivot);
      return { pivot, board };
    };
    this.side = { l: fold(), r: fold(), f: fold(), b: fold() };
    this.sheets = { l: leaf(v(0, -1, 0), v(0, 0, -1)), r: leaf(v(0, 1, 0), v(0, 0, -1)), f: leaf(v(1, 0, 0), v(0, -1, 0)) };
    for (const k of ['l', 'r', 'f'] as const) this.side[k].pivot.add(this.sheets[k]);
    this.side.f.pivot.add(this.face);
    this.shape = { front: fronts.frontShape(), holder: ownWear(fronts.holder_) };

    const soft = sheet(128, 128), q = soft.createRadialGradient(64, 64, 4, 64, 64, 64);
    q.addColorStop(0, 'rgba(0,0,0,.62)');
    q.addColorStop(0.6, 'rgba(0,0,0,.28)');
    q.addColorStop(1, 'rgba(0,0,0,0)');
    soft.fillStyle = q;
    soft.fillRect(0, 0, 128, 128);
    this.blob = thing(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: texture(soft.canvas), transparent: true, depthWrite: false }), 0, 0, 0, false);
    tray.add(this.blob);
    this.dim = new Mesh(new PlaneGeometry(400, 400), new MeshBasicMaterial({ color: '#0b0502', transparent: true, opacity: 0, depthWrite: false }));
    this.dim.visible = false;
    this.dim.position.z = 5.2;
    this.liveOn = plainTexture(this.live);
    this.creature = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: this.liveOn, alphaTest: 0.5, toneMapped: false }));
    this.creature.visible = false;
    this.creature.layers.set(1);
    tray.add(this.creature);

    this.rail = thing(new BoxGeometry(1, 0.17, 0.34), s.brass);
    this.hinge = thing(new CylinderGeometry(0.17, 0.17, 1, 14).rotateZ(Math.PI / 2), s.old);
    const arrow = new Shape();
    arrow.moveTo(-0.36, 0);
    arrow.lineTo(0.36, 0);
    arrow.lineTo(0, 0.5);
    this.saddle.add(thing(block(1.15, 0.42, 0.56, 0.08), s.trim), thing(new ExtrudeGeometry(arrow, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1 }), s.lacquer, 0, -0.12, 0.29));
    this.screws = [-1, 1].map(() => thing(new CylinderGeometry(0.15, 0.17, 0.1, 12).rotateX(Math.PI / 2), s.brass));
    this.rack.visible = false;
    this.side.b.pivot.add(this.rack, this.hinge, ...this.screws);
    this.buttons = { prev: this.plate('‹', 'prev', 1.5), back: this.plate(words.back, 'back', 5.4), next: this.plate('›', 'next', 1.5) };
  }

  /** All it puts in the scene. */
  get objects(): Object3D[] {
    return [this.group, this.dim, ...Object.values(this.buttons)];
  }

  /** Brass to press. */
  private plate(words: string, go: string, w: number): Group {
    const group = new Group(), W = Math.round(w * 128), g = sheet(W, 192), shine = g.createLinearGradient(0, 0, W, 192), long = words.length > 1;
    shine.addColorStop(0, '#fdeec4');
    shine.addColorStop(1, '#d9b160');
    g.fillStyle = shine;
    g.fillRect(0, 0, W, 192);
    g.fillStyle = '#2b1905';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (long) fitted(g, words, W - 40, 88);
    else g.font = `700 150px ${SERIF}`;
    g.fillText(words, W / 2, long ? 100 : 86);
    group.add(thing(block(w + 0.16, 1.66, 0.24, 0.08), this.s.trim), thing(new PlaneGeometry(w, 1.5), new MeshStandardMaterial({ map: texture(g.canvas), metalness: 0.3, roughness: 0.42 }), 0, 0, 0.14, false));
    group.traverse((q) => (q.userData.go = go));
    group.visible = false;
    return group;
  }

  // ---- what it does

  /** Takes a drawer out of the wall at `from`, `t` of the way. */
  take(front: NonNullable<Opened['front']>, page: Page, from: Vector3, t: number, view: View): void {
    this.from = from;
    this.t = t;
    this.fill(front, page, view);
    this.group.visible = true;
    this.pose(view);
    this.o.wake();
  }
  pull(t: number, view: View): void {
    this.t = t;
    this.version++;
    this.pose(view);
    this.o.wake();
  }
  unfold(): void {
    this.open = true;
    this.way = 1;
    if (this.still) this.t = 0.999;
    this.o.wake();
  }
  shut(): void {
    this.open = false;
    this.next = null;
    this.way = -1;
    if (this.still) this.t = 0.001;
    this.o.wake();
  }
  /** Half shut, it becomes another, and opens again. */
  change(front: NonNullable<Opened['front']>, page: Page, from: Vector3): void {
    this.next = { front, page, from };
    this.way = -1;
    if (this.still) this.t = 0.62;
    this.o.wake();
  }
  get changing(): boolean {
    return this.next !== null;
  }
  /** The same creature on another page: in another layer, or with more to tell. */
  turnTo(page: Page, view: View): void {
    if (page.layer !== this.page?.layer) this.hop = 0;
    this.page = page;
    this.settle(view, false);
    this.pose(view);
    this.o.wake();
  }
  rattle(layer: LayerId): void {
    this.shake = { layer, t: 0 };
    this.o.wake();
  }
  grab(): void {
    this.spin = 0;
  }
  turn(by: number): void {
    this.yaw += by;
    this.spin = by;
    this.o.wake();
  }
  /** The window changed. */
  refit(view: View): void {
    if (!this.front || !this.page) return;
    this.fill(this.front, this.page, view);
    this.pose(view);
  }

  /** Where a tab stands, for a finger or a focus ring. */
  tabAt(layer: LayerId): Vector3 | null {
    return this.tabs.find((q) => q.tab.layer === layer)?.mesh.localToWorld(v(0, 0.55 / TAB_HIGH, 0)) ?? null;
  }
  buttonAt(which: 'prev' | 'back' | 'next'): Vector3 {
    return this.buttons[which].getWorldPosition(v(0, 0, 0));
  }
  creatureAt(): Vector3 {
    return this.creature.getWorldPosition(v(0, 0, 0));
  }
  linkAt(id: string): Vector3 | null {
    const l = this.links.find((x) => x.id === id);
    return l ? this.sheets[l.side].localToWorld(v(l.x + l.w / 2 - 0.5, 0.5 - l.y - l.h / 2, 0)) : null;
  }

  /** What was hit on it: `uv` from the lower left of the part. */
  part(of: Object3D, uv: { x: number; y: number } | undefined): { go?: string; tab?: LayerId; link?: string; creature?: true; page?: true } | null {
    if (of === this.creature) {
      const model = this.page?.figure.model, room = model ? modelRoom(model) : { w: 150, h: 120 };
      return uv && Math.abs(uv.x - 0.5) * STAGE.w < room.w / 2 && Math.abs(uv.y - 0.5) * STAGE.h < room.h / 2 ? { creature: true } : null;
    }
    if (of.userData.go) return { go: of.userData.go as string };
    if (of.userData.tab) return { tab: of.userData.tab as LayerId };
    for (const k of ['l', 'r', 'f'] as const) {
      if (of !== this.sheets[k] || !uv) continue;
      const y = 1 - uv.y, slack = 0.012, link = this.links.find((l) => l.side === k && uv.x > l.x - slack && uv.x < l.x + l.w + slack && y > l.y - slack && y < l.y + l.h + slack);
      return link ? { link: link.id } : { page: true };
    }
    for (let q: Object3D | null = of; q; q = q.parent) if (q === this.group) return { page: true };
    return {};
  }

  // ---- how it looks

  private planned(view: View): Plan {
    const { phone } = view, tabbed = (this.page?.tabs.length ?? 0) > 1, z = 9, near = (view.far - z) / view.far, w = view.w * near, h = view.h * near;
    const ridge = tabbed ? 2.75 : 0, foot = phone ? 2.6 : 3.6;
    const f = phone
      ? { W: 10, D: 7, H: 5.6, l: 0.9, r: 0.9, b: 0.9, f: 12.2, al: 0.12, ar: 0.12, af: Math.PI / 2, ab: 0, tilt: 1.2, tw: 11, th: 19.4, up: 6.2, pages: ['f'] as Side[] }
      : { W: 8.2, D: 10.6, H: 7.4, l: 8, r: 8, b: 1, f: 1, al: 1.5, ar: 1.5, af: 0.25, ab: 0, tilt: 1.13, tw: 25.6, th: 11.6, up: 0, pages: ['l', 'r'] as Side[] };
    const s = Math.min((w * (phone ? 0.98 : 0.93)) / f.tw, (h - foot * near - 0.6) / (f.th + ridge));
    if (tabbed) Object.assign(f, { b: 1.25, ab: -f.tilt });
    return { ...f, z, s, y: (foot * near) / 2 + f.up * s - (ridge * s) / 2, px: ((view.px * view.far) / (view.far - z)) * s };
  }

  private fill(front: NonNullable<Opened['front']>, page: Page, view: View): void {
    const { face, label, cap, s, fronts } = this, n = 1 + hashString(soul(front)) * 900, wood = front.kind === 'thing' && front.visitor ? s.red : s.fronts;
    this.front = front;
    this.page = page;
    for (const g of [face, label, cap]) g.clear();
    const key: Key = fronts.key(front.key, front.kind === 'thing' ? front.rarity : null);
    key.group.position.z = 0.72;
    label.add(thing(fronts.card_, fronts.card(front).material, 0, 0.68, 0.38, false), thing(reseed(this.shape.holder, n + 3), s.trim, 0, 0.68, 0.35));
    cap.add(key.group);
    face.add(thing(reseed(this.shape.front, n), wood[Math.floor(hashString(soul(front)) * 97) % wood.length]!), label, cap);
    this.settle(view, true);
  }

  /** All that depends on the layer: its room, its words, the creature as it looks there. */
  private settle(view: View, anew: boolean): void {
    const page = need(this.page, 'an open drawer without a page');
    this.version++;
    const f = (this.plan = this.planned(view));
    this.dressTabs(page, f, view);
    if (anew) this.aimed = this.aim;
    for (const m of Object.values(this.sheets)) {
      m.visible = false;
      m.material.map?.dispose();
      m.material.map = null;
    }
    const [w, h] = f.pages[0] === 'f' ? [f.W, f.f] : [f.l, f.D];
    this.print(page, f, view, w - 0.5, h - 0.5).forEach((g, i) => {
      const m = this.sheets[f.pages[i]!];
      m.material.map = texture(g.canvas);
      m.material.needsUpdate = true;
      m.visible = true;
    });
    this.furnish(page, f);
    const { figure } = page, my = ++this.asked;
    if (anew) this.yaw = this.spin = 0;
    this.model = null;
    this.live.clearRect(0, 0, STAGE.w, STAGE.h);
    this.liveOn.needsUpdate = true;
    figure.still().then((img) => {
      if (my !== this.asked || this.model) return;
      this.still_(figure, img);
      this.o.wake();
    }, () => undefined); // reported where it is fetched
    if (figure.model) this.enliven(figure.model, my);
  }

  private still_(figure: Figure, img: Picture): void {
    const plate = figure.model ? (castPlates as unknown as Record<string, readonly number[]>)[figure.model] : undefined, g = this.live;
    g.imageSmoothingEnabled = false;
    if (plate) g.drawImage(img, 48 + plate[2]!, 40 + plate[3]!);
    else {
      const k = Math.max(1, Math.floor(Math.min(110 / img.width, 100 / img.height)));
      g.drawImage(img, Math.round((STAGE.w - img.width * k) / 2), Math.round((STAGE.h - img.height * k) / 2), img.width * k, img.height * k);
    }
    this.liveOn.needsUpdate = true;
  }

  private enliven(key: string, my: number): void {
    // built only once the drawer has unfolded: it can take a tenth of a second, in which nothing is painted
    loadModel(key, this.landed()).then((m) => {
      if (my !== this.asked) return;
      this.looks ??= new ModelLook();
      this.model = m;
      this.seconds = m.at;
      this.due = 0;
      this.dirty = true;
      this.o.wake();
    }).catch((e: unknown) => {
      if (e instanceof Missing) console.warn(e.message); // the still stays
      else this.o.missing(e);
    });
  }
  private waiting: (() => void)[] = [];
  private landed(): Promise<void> {
    return this.t === 1 ? Promise.resolve() : new Promise((done) => this.waiting.push(done));
  }

  private furnish(page: Page, f: Plan): void {
    const { lining } = this;
    picture(`catalog/rooms/${page.room}.webp`).then((img) => {
      if (this.page?.room !== page.room) return;
      const t = texture(img), wide = f.W / f.D;
      t.wrapS = t.wrapT = ClampToEdgeWrapping;
      if (wide > 1) {
        t.repeat.set(1, 1 / wide);
        t.offset.set(0, (1 - 1 / wide) * 0.55);
      } else {
        t.repeat.set(wide, 1);
        t.offset.set((1 - wide) / 2, 0);
      }
      lining.material.map?.dispose();
      lining.material.map = t;
      lining.material.needsUpdate = true;
      this.version++;
      this.o.wake();
    }, (e: unknown) => {
      console.warn(String(e));
      if (this.page?.room !== page.room) return;
      lining.material.map?.dispose(); // it stands in an empty drawer, not in the last one's room
      lining.material.map = null;
      lining.material.needsUpdate = true;
      this.version++;
      this.o.wake();
    });
  }

  /** One tab for each layer it lives in, the chosen one standing taller; those not met yet show only a question mark. */
  private dressTabs(page: Page, f: Plan, view: View): void {
    for (const { mesh } of this.tabs) {
      mesh.geometry.dispose();
      mesh.material.map!.dispose();
      mesh.material.dispose();
    }
    this.rack.clear();
    this.tabs = [];
    const n = page.tabs.length;
    if (n < 2) return;
    const beside = Math.max(0, (view.corner - (view.w * view.px) / 2) / f.px + f.W / 2), all = f.W - 0.3 - beside, even = all / n, named = even >= 2.5, small = named ? even : Math.min(1.02, all / (n + 2)), wide = named ? even : all - small * (n - 1);
    let x = -f.W / 2 + 0.15;
    page.tabs.forEach((tab, i) => {
      const on = tab.layer === page.layer, w = on ? wide : small, g = sheet(w * 100, 220), W = g.canvas.width;
      g.beginPath();
      for (const [px, py] of [[4, 220], [4, 26], [22, 4], [W - 22, 4], [W - 4, 26], [W - 4, 220]] as const) g.lineTo(px, py);
      g.closePath();
      g.clip();
      paper(g, W, 220, { base: on ? '#fff3c4' : tab.met ? '#dcc598' : '#a08660', age: 0.4, seed: i + 1 });
      scuff(g, W, 220, i + hashString(page.key) * 90);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = tab.met ? RED : '#4a3a26';
      if (!tab.met) {
        g.font = `700 44px ${TYPED}`;
        g.fillText('?', W / 2, 66);
      } else if (named || on) {
        const px = fitted(g, tab.name, W - 34, 50, 22), one = px >= 34 || !tab.name.includes(' '), lines = one ? [tab.name] : inTwo(g, tab.name, 1, 40), size = one ? px : Math.min(...lines.map((l) => fitted(g, l, W - 34, 40, 22)));
        g.fillStyle = on ? INK : '#4a3a26';
        g.font = `700 ${size}px ${SERIF}`;
        lines.forEach((l, k) => g.fillText(l, W / 2, (one ? 66 : 46) + k * size * 0.95));
      }
      const m = this.s.card(g.canvas);
      m.alphaTest = 0.5;
      if (on) {
        m.emissive.set('#ffa726');
        m.emissiveMap = m.map;
        m.emissiveIntensity = 0.3;
      }
      const mesh = new Mesh(new PlaneGeometry(w - 0.07, TAB_HIGH), m);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.userData.tab = tab.layer;
      mesh.rotation.z = (hashString(`${page.key}${tab.layer}tab`) - 0.5) * 0.012;
      this.rack.add(mesh);
      this.tabs.push({ mesh, tab, x: x + w / 2, on });
      if (on) this.aim = x + w / 2;
      x += w;
    });
    this.rail.scale.x = f.W + 0.3;
    this.rack.add(this.rail, this.saddle);
  }

  /** The words, over as many sheets as there are; smaller when there are too many of them. */
  private print(page: Page, f: Plan, view: View, w: number, h: number, less = 1): Pen2D[] {
    const { phone } = view, D = Math.min(130, f.px * view.dense * 1.15), U = (less * D * (phone ? 17 : 20)) / f.px, two = f.pages.length > 1, links: Opened['links'] = [];
    const sheets = f.pages.map((_, i) => {
      const g = sheet(w * D, h * D);
      paper(g, g.canvas.width, g.canvas.height, { base: '#f4f0e4', age: 0.3, seed: 5 + i });
      scuff(g, g.canvas.width, g.canvas.height, Math.floor(hashString(page.key) * 90) + i, 0.8);
      return g;
    });
    const W = sheets[0]!.canvas.width, H = sheets[0]!.canvas.height, x = U * 1.6, wide = W - x * 2, ink = '#26241f';
    let at = 0, g = sheets[0]!, y = x + U;
    const ends: number[] = [];

    g.font = `700 ${U * 0.95}px ${TYPED}`;
    g.textAlign = 'right';
    g.fillStyle = '#6b665b';
    g.fillText(page.corner, x + wide, y, wide);
    g.textAlign = 'left';
    y += U * 2.3;
    g.fillStyle = ink;
    const longest = page.name.split(' ').reduce((a, b) => (a.length > b.length ? a : b)), big = Math.min(U * 2.3, fitted(g, longest, wide, Math.round(U * 2.3), 8));
    g.font = `700 ${big}px ${SERIF}`;
    y = run(g, page.name, x, y, wide, big * 1.02) + U * 0.35;
    if (page.also) {
      g.font = `italic ${U * 1.08}px ${SERIF}`;
      g.fillStyle = '#5a554a';
      y = run(g, page.also, x, y - U * 0.55, wide, U * 1.3) + U * 0.85;
      g.fillStyle = ink;
    }
    if (page.rarity) {
      const word = page.rarity, seed = Math.floor(hashString(`${page.key}h`) * 5), size = U * 1.75, from = U * 2.3, long = from + penWidth(g, word, size, seed);
      g.fillStyle = RARITY_INK[word].pale;
      g.beginPath();
      for (const [px, py] of [[-0.3 * U, -1.15 * U], [long + 0.6 * U, -1.3 * U], [long + 0.5 * U, 0.45 * U], [-0.2 * U, 0.6 * U]] as const) g.lineTo(x + px, y + py);
      g.fill();
      badge(g, word, x + U * 0.95, y - U * 0.36, U * 1.42);
      if (word === 'error')
        for (const [c, dx, dy] of [['rgba(25,200,215,.9)', -0.18, 0.05], ['rgba(255,47,125,.9)', 0.2, -0.06]] as const) {
          g.fillStyle = c;
          write(g, word, x + from + dx * U, y + dy * U, size, { seed });
        }
      g.fillStyle = 'rgb(38,52,108)';
      write(g, word, x + from, y, size, { seed });
      if (page.rate) write(g, page.rate, x + long + U * 1.3, y, U * 1.3, { seed: 2, max: wide - long - U * 1.3 });
      y += U * 2.2;
    } else y += U * 0.8;
    const say = (title: string, body: string) => {
      g.fillStyle = ink;
      if (title) {
        g.font = `700 ${U}px ${SERIF}`;
        g.fillText(title, x, y);
        y += U * 1.4;
      }
      if (!body) return;
      g.font = `${U * 1.08}px ${SERIF}`;
      y = run(g, body, x, y, wide, U * 1.42) + U * 0.75;
    };
    // Underlined, with an arrow after it that says it leads out of the game; each line of it can be pressed, a finger's width high.
    const lead = ({ id, label }: NonNullable<Section['out']>) => {
      const px = U * 1.08, leading = U * 1.42, lines: string[] = [], arrow = U * 1.1;
      g.font = `${px}px ${SERIF}`;
      for (const word of label.split(' ')) {
        const last = lines.at(-1);
        // room for the arrow on every line, for any may be the last
        if (last !== undefined && g.measureText(`${last} ${word}`).width <= wide - arrow) lines[lines.length - 1] = `${last} ${word}`;
        else lines.push(word);
      }
      g.fillStyle = g.strokeStyle = '#2c3a70';
      g.lineWidth = Math.max(1, U * 0.07);
      lines.forEach((l, i) => {
        const lw = g.measureText(l).width, end = i === lines.length - 1;
        g.fillText(l, x, y);
        g.beginPath();
        g.moveTo(x, y + U * 0.2);
        g.lineTo(x + lw, y + U * 0.2);
        if (end) {
          const a = x + lw + U * 0.35, s = U * 0.55; // drawn, for no font of the page has it
          g.moveTo(a, y);
          g.lineTo(a + s, y - s);
          g.moveTo(a + s * 0.3, y - s);
          g.lineTo(a + s, y - s);
          g.lineTo(a + s, y - s * 0.3);
        }
        g.stroke();
        const top = y - U * (i ? 1.05 : 1.35), bottom = y + U * (end ? 0.75 : 0.37);
        links.push({ side: f.pages[at]!, id, x: x / W, y: top / H, w: (lw + (end ? arrow : 0)) / W, h: (bottom - top) / H });
        y += leading;
      });
      y += U * 0.75;
    };
    for (const l of page.lead) say('', l);
    if (two) {
      ends.push(y);
      g = sheets[(at = 1)]!;
      y = x + U;
    }
    for (const q of page.sections) {
      say(q.title, q.body);
      if (q.out) {
        if (q.body) y -= U * 0.45;
        lead(q.out);
      }
      if (!q.links) continue;
      let lx = x;
      const px = U * 1.05, tall = U * 2;
      g.font = `700 ${px}px ${TYPED}`;
      for (const { id, label } of q.links) {
        const lw = Math.min(wide, g.measureText(label).width + U * 1.1);
        if (lx > x && lx + lw > x + wide) {
          lx = x;
          y += tall + U * 0.35;
        }
        // a slip of card one can press
        g.fillStyle = '#e4d3a6';
        g.fillRect(lx, y - U * 0.9, lw, tall);
        g.strokeStyle = 'rgba(96,60,24,.5)';
        g.lineWidth = U * 0.08;
        g.strokeRect(lx, y - U * 0.9, lw, tall);
        g.fillStyle = '#2c3a70';
        g.fillText(label, lx + U * 0.55, y + U * 0.45, lw - U * 1.1);
        links.push({ side: f.pages[at]!, id, x: lx / W, y: (y - U * 0.9) / H, w: lw / W, h: tall / H });
        lx += lw + U * 0.5;
      }
      y += tall + U * 0.5;
    }
    const { stamp } = page;
    if (stamp) {
      if (stamp.during) {
        g.fillStyle = 'rgb(38,52,108)';
        y += U * 0.3;
        y += writeLines(g, stamp.during, x, y, U * 1.35, wide, U * 1.6, 3) * U * 1.6;
      }
      y += U * 1.5;
      if (y + U * 1.5 < H) {
        g.save();
        g.translate(x + wide - U * 5.6, y);
        g.rotate(-0.08 + (hashString(`${page.key}${page.layer}s`) - 0.5) * 0.05);
        g.globalAlpha = stamp.wet ? 0.95 : 0.72;
        g.strokeStyle = g.fillStyle = stamp.wet ? '#c0271d' : '#b8352c';
        g.lineWidth = U * 0.14;
        g.strokeRect(-U * 5, -U * 1.25, U * 10, U * 2.4);
        g.font = `700 ${U * 1.15}px ${TYPED}`;
        g.textAlign = 'center';
        g.fillText(stamp.date, 0, U * 0.35, U * 9.4);
        g.restore();
      }
      y += U * 1.5;
    }
    ends.push(y);
    if (Math.max(...ends) > H - U * 0.8 && less > 0.55) return this.print(page, f, view, w, h, less * 0.94);
    this.links.length = 0;
    this.links.push(...links);
    return sheets;
  }

  /** Puts every part where it is at `t`. */
  private pose(view: View): void {
    const f = this.plan!, { t, group, tray, side, face } = this, [FW, FH] = FRONT;
    const out = softstep(t / 0.36), go = softstep((t - 0.26) / 0.5), un = softstep((t - 0.42) / 0.58), m = (a: number, b: number) => lerp(a, b, un);
    const W = m(FW - 0.3, f.W), D = m(4.4, f.D), h = { l: m(FH - 0.4, f.l), r: m(FH - 0.4, f.r), b: m(FH - 0.4, f.b), f: m(FH, f.f) }, th = 0.22;
    group.position.set(lerp(this.from.x, 0, go), lerp(this.from.y, f.y, go), lerp(this.from.z + out * 5.4, f.z, go));
    group.rotation.x = f.tilt * go;
    group.scale.setScalar(lerp(1, f.s, go));
    tray.position.set(0, lerp(-FH / 2, 0, go), lerp(-D / 2, 0, go));
    this.floor.scale.set(W, th, D);
    this.floor.position.set(0, th / 2, 0);
    side.l.pivot.position.set(-W / 2, 0, 0);
    side.r.pivot.position.set(W / 2, 0, 0);
    side.b.pivot.position.set(0, 0, -D / 2);
    side.f.pivot.position.set(0, 0, D / 2);
    side.l.pivot.rotation.z = m(0, f.al);
    side.r.pivot.rotation.z = -m(0, f.ar);
    side.f.pivot.rotation.x = m(0, f.af);
    side.b.pivot.rotation.x = m(0, f.ab);
    const stand = (b: Mesh, sx: number, sy: number, sz: number, x: number, z: number) => {
      b.scale.set(sx, sy, sz);
      b.position.set(x, sy / 2, z);
    };
    stand(side.l.board, th, h.l, D, -th / 2, 0);
    stand(side.r.board, th, h.r, D, th / 2, 0);
    stand(side.b.board, W + 2 * th, h.b, th, 0, -th / 2);
    stand(side.f.board, W + 2 * th, h.f, th, 0, th / 2);
    face.scale.set((W + 2 * th) / FW, h.f / FH, 1);
    face.position.set(0, h.f / 2, th + 0.3);
    const low = f.f < 2, k = low ? m(1, 0.72) : 1; // a front that folds small keeps only its key
    this.label.scale.y = low ? Math.max(0.001, 1 - un) : 1;
    this.cap.scale.set(k / face.scale.x, k / face.scale.y, k);
    this.cap.position.y = low ? m(-2, 0) : -2;
    for (const q of ['l', 'r'] as const) {
      this.sheets[q].scale.set(Math.max(0.01, h[q] - 0.5), D - 0.5, 1);
      this.sheets[q].position.set(q === 'l' ? 0.03 : -0.03, h[q] / 2, 0);
    }
    this.sheets.f.scale.set(W - 0.5, Math.max(0.01, h.f - 0.5), 1);
    this.sheets.f.position.set(0, h.f / 2, -0.03);
    this.lining.rotation.x = -Math.PI / 2;
    this.lining.scale.set(W - 0.3, D - 0.3, 1);
    this.lining.position.set(0, th + 0.02, 0);

    const { creature, blob } = this, model = this.page!.figure.model, room = model ? modelRoom(model).w : 120;
    const tall = lerp(3.8, Math.min(f.H, ((view.phone ? 0.8 : 0.86) * f.W * 120) / room), un);
    creature.visible = t > 0.02;
    creature.scale.set((tall * STAGE.w) / 120, (tall * STAGE.h) / 120, 1);
    creature.quaternion.copy(new Quaternion().setFromEuler(new Euler(group.rotation.x, 0, 0)).invert());
    creature.position.set(0, th + lerp(tall * 0.52, 2.4, un) + (this.hop < 0.32 ? Math.sin((this.hop / 0.32) * Math.PI) * 0.9 : 0), lerp(0, 0.4, un));
    blob.rotation.x = -Math.PI / 2;
    blob.position.set(0.5 * un, th + 0.05, 0.9 * un);
    blob.scale.set(tall * 1.15, tall * 0.95, 1);

    this.dim.visible = go > 0;
    this.dim.material.opacity = 0.62 * go;
    const z = f.z + 8 * f.s, near = (view.far - z) / view.far, size = near * (view.phone ? 0.86 : 0.95) * lerp(0.6, 1, softstep((t - 0.9) / 0.1));
    for (const [b, x] of [[this.buttons.prev, -4.3], [this.buttons.back, 0], [this.buttons.next, 4.3]] as const) {
      b.visible = t > 0.9;
      b.position.set(x * size, (-view.h / 2 + 1.35) * near, z);
      b.scale.setScalar(size);
    }
    this.placeTabs(t, h.b, W, un);
    group.updateMatrixWorld(true);
  }

  private placeTabs(t: number, high: number, W: number, un: number): void {
    const any = this.tabs.length > 0, up = softstep((t - 0.72) / 0.28);
    this.rack.visible = any && t > 0.5;
    this.hinge.visible = any && un > 0.05;
    this.hinge.scale.x = W + 0.3;
    this.hinge.position.set(0, 0.05, 0.06);
    this.screws.forEach((q, i) => {
      q.visible = this.hinge.visible;
      q.position.set((i ? 1 : -1) * (W / 2 - 0.45), high * 0.5, 0.04);
    });
    this.rack.position.set(0, high, 0);
    for (const { mesh, tab, x, on } of this.tabs) mesh.position.set(x + (this.shake?.layer === tab.layer ? Math.sin(this.shake.t * 60) * 0.09 : 0), lerp(-1.15, on ? 0.84 : 0.5, up), on ? -0.27 : -0.31);
    this.rail.position.set(0, 0, -0.1);
    this.saddle.position.set(this.aimed, 0, -0.1);
  }

  // ---- time

  /** `held`: a hand is on the creature. True while anything still moves. */
  step(dt: number, view: View, held: boolean): boolean {
    this.moves = false;
    if (!this.group.visible) return false;
    let busy = false;
    if (this.way) busy = this.unfolding(dt, view);
    if (!this.group.visible) return true;
    const aiming = this.tabs.length > 0 && Math.abs(this.aim - this.aimed) > 0.004;
    if (aiming || this.hop < 0.32 || this.shake) {
      this.aimed = aiming ? this.aimed + (this.aim - this.aimed) * (this.still ? 1 : Math.min(1, dt * 14)) : this.aim;
      this.hop = this.still ? 9 : this.hop + dt;
      if (this.shake && (this.shake.t += dt) > 0.35) this.shake = null;
      this.pose(view);
      this.moves = busy = true;
    }
    if (this.moves) this.version++;
    return this.act(dt, held) || busy;
  }

  private unfolding(dt: number, view: View): boolean {
    const was = this.t, up = this.way > 0, { o } = this;
    const passed = (at: number, f: () => void) => {
      if (was < at !== this.t < at) f();
    };
    this.t = clamp01(this.t + (this.way * dt) / (up ? (this.next === null && was >= 0.62 ? 0.95 : 1.15) : this.next ? 0.5 : 0.8));
    this.moves = true;
    if (this.next && !up && this.t <= 0.62) {
      const { front, page, from } = this.next;
      this.next = null;
      this.from = from;
      this.t = 0.62;
      this.way = 1;
      this.fill(front, page, view);
    }
    passed(0.5, () => o.sound('wing', { gain: up ? 1 : 0.8, pan: -0.35 }));
    passed(0.88, () => o.sound('wing2', { gain: up ? 1 : 0.7, pan: 0.35 }));
    if (!up && !this.next) passed(0.6, () => o.sound('shut', { pan: this.from.x / view.w }));
    if (this.t === 1) {
      this.way = 0;
      for (const done of this.waiting.splice(0)) done();
      o.landed();
    } else if (this.t === 0 && this.way < 0) {
      this.way = 0;
      this.leave();
      o.gone();
      return true;
    }
    this.pose(view);
    return true;
  }

  private leave(): void {
    this.group.visible = this.creature.visible = this.dim.visible = false;
    for (const b of Object.values(this.buttons)) b.visible = false;
    this.asked++;
    this.waiting = [];
    this.model = null;
    this.page = this.front = null;
  }

  /** The creature goes on with what it does, and turns. */
  private act(dt: number, held: boolean): boolean {
    this.clock += dt * 1000;
    const turning = held || Math.abs(this.spin) > 0.0005;
    if (!held) {
      this.yaw += this.spin;
      this.spin *= 0.93;
    }
    const { model: m, live } = this;
    if (!m || !this.looks) return turning;
    const goes = !this.still && !!m.tick && !m.still, error = this.page!.rarity === 'error' && !this.still;
    if (goes || error) this.seconds += dt;
    if (!(turning || this.dirty || ((goes || error) && this.clock >= this.due))) return goes || error;
    const began = performance.now();
    if (this.looks.lost) {
      this.looks.dispose();
      this.looks = null;
      try {
        this.looks = new ModelLook();
      } catch (e) {
        if (!(e instanceof Missing)) throw e;
        console.warn(e.message);
        this.model = null; // the browser took its WebGL away: it stays as last drawn
        return turning;
      }
    }
    this.dirty = false;
    this.looks.draw(m, m.view.yaw - this.yaw, m.view.pitch, this.seconds, live);
    if (error) {
      const n = Math.floor(this.seconds * 11), much = hashString(`b${Math.floor(n / 9)}`) < 0.45 && n % 9 < 6 ? 0.35 + 0.65 * hashString(`a${n}`) : 0;
      if (much) {
        this.spare.clearRect(0, 0, STAGE.w, STAGE.h);
        this.spare.drawImage(live.canvas, 0, 0);
        live.clearRect(0, 0, STAGE.w, STAGE.h);
        torn(live, this.spare.canvas, { x: 0, y: 0, w: STAGE.w, h: STAGE.h }, { much, seed: n, live: true });
      }
    }
    this.liveOn.needsUpdate = true;
    const took = performance.now() - began;
    this.due = this.clock + (took > CHEAP ? Math.min(LONGEST, (took - CHEAP) * REST) : 0);
    return goes || error || turning;
  }

  dispose(): void {
    this.asked++;
    this.looks?.dispose();
    this.looks = null;
  }
}

export const CARD_SIZE = CARD;
