import { BackSide, BoxGeometry, type BufferGeometry, CylinderGeometry, ExtrudeGeometry, Group, type Material, type Mesh, MeshStandardMaterial, type Object3D, PlaneGeometry, Shape, ShapeGeometry } from 'three';
import { enforce } from '../../core/enforce';
import type { LayerId } from '../../core/layers';
import type { ManualRarity } from '../../game/manual';
import { attribute, block, chance, dice, holder, type Pen2D, placed, sheet, texture, thing, weld } from './kit';
import { badge, BLUE, fitted, garbled, INK, inTwo, mess, paper, type Picture, PIXEL, RARITY, RED, SERIF, torn, TYPED } from './paper';
import { write } from './pen';
import type { Stuff } from './stuff';
import { misprint, ownWear, reseed, scuff } from './wear';

/** The front of a drawer, and all that can be on one. */

/** A drawer's place on the wall, and its front. */
export const WIDE = 5.6, HIGH = 5.9, FRONT = [5.16, 5.46] as const;
export const CARD = [4.5, 3.55] as const;

/** One of the layers a creature lives in. */
export interface Tab {
  layer: LayerId;
  no: string;
  name: string;
  met: boolean;
}

/** How a creature looks in a layer: its still at once, and its model where a 3D room has one. */
export interface Figure {
  id: string;
  model: string | null;
  still(): Promise<Picture>;
}

export type Front =
  | { kind: 'title'; id: string; no: string; name: string; note: string; rarity: ManualRarity | null; sealed: boolean }
  /** The one on how to read it all. */
  | { kind: 'guide'; id: string; key: string; name: string; note: string }
  /** `lit`: the layer this drawer stands for. */
  | { kind: 'thing'; id: string; key: string; name: string; rarity: ManualRarity; figure: Figure; tabs: Tab[]; lit: LayerId; visitor: boolean; fresh: boolean }
  | { kind: 'locked'; id: string; key: string; tabs: Tab[]; lit: LayerId | null; visitor: boolean };

/** What a drawer's own marks are drawn by: which drawer it is, and not what became of it, or its wood would change when it is read. */
export const soul = (f: Front): string => ('key' in f ? `${f.key}|${'lit' in f ? (f.lit ?? '') : ''}` : f.id);

/** A card with a picture that can be torn. */
export interface Card {
  material: MeshStandardMaterial;
  tear(much: number, seed: number): void;
}

/** A key that opens a drawer; an Error's slabs can be pushed about. */
export interface Key {
  group: Group;
  shift: ((moment: number, much: number) => void) | null;
}

/** How torn an Error's card lies. */
const REST = 0.22;
/** A small creature is drawn larger, until its longer side is this long on its card, in px, or its own pixels are 14 of the card's. */
const LEAST = 260;
/** Cards kept drawn. Those on the wall are pictures by themselves, so few are needed. */
const KEPT = 48;

export class Fronts {
  private readonly plain = [0, 1, 2, 3, 4].map((i) => block(...FRONT, 0.7, 0.1, 'x', 70 + i));
  private readonly body = block(FRONT[0] - 0.4, FRONT[1] - 0.5, 4.4, 0.06, 'z', 90);
  private readonly rim: BufferGeometry;
  private readonly hole = new BoxGeometry(FRONT[0] + 0.06, FRONT[1] + 0.06, 5);
  private readonly dark = new MeshStandardMaterial({ color: '#0d0705', roughness: 1, envMapIntensity: 0, side: BackSide });
  readonly card_ = new PlaneGeometry(...CARD);
  readonly holder_ = holder(...CARD, 0.15);
  private readonly label = new PlaneGeometry(4.3, 2.5);
  private readonly labelHolder = holder(4.3, 2.5, 0.2);
  private readonly cap: BufferGeometry;
  private readonly mark = new PlaneGeometry(1.1, 0.88);
  private readonly slab = [0, 1, 2].map((i) => block(1.42, 0.37, 0.95, 0.07, 'x', 33 + i));
  private readonly messOn = new PlaneGeometry(1.95, 1.56);
  private readonly plate = new CylinderGeometry(0.5, 0.56, 0.12, 28).rotateX(Math.PI / 2);
  private readonly keyhole: BufferGeometry;
  private readonly flag: BufferGeometry;
  private readonly nub = new BoxGeometry(0.68, 0.84, 0.05);
  private readonly wax: BufferGeometry;
  private readonly strip = new PlaneGeometry(1.1, 5.4);
  private readonly messes: { g: Pen2D; m: MeshStandardMaterial }[];
  private readonly marks = new Map<string, MeshStandardMaterial>();
  private readonly nubs = new Map<string, MeshStandardMaterial>();
  private readonly cards = new Map<string, Card>();
  private band: MeshStandardMaterial | null = null;

  /** `changed`: a card got its picture. */
  constructor(readonly s: Stuff, private readonly changed: () => void) {
    const [w, h] = FRONT;
    this.rim = weld([placed(block(WIDE, HIGH - h, 1.3, 0.06, 'x', 20), 0, HIGH / 2, -0.55), placed(block(WIDE - w, HIGH, 1.24, 0.06, 'y', 21), WIDE / 2, 0, -0.55), placed(block(WIDE - w, HIGH, 1.24, 0.06, 'y', 22), -WIDE / 2, 0, -0.55)]);
    this.cap = block(1.5, 1.16, 0.95, 0.12, 'x', 31);
    const p = attribute(this.cap, 'position');
    for (let i = 0; i < p.count; i++)
      if (p.getZ(i) > 0) {
        p.setX(i, p.getX(i) * 0.84);
        p.setY(i, p.getY(i) * 0.82 + 0.03);
      }
    this.cap.computeVertexNormals();
    const k = new Shape();
    k.absarc(0, 0.1, 0.13, -0.9, 4.04);
    k.lineTo(-0.14, -0.28);
    k.lineTo(0.14, -0.28);
    this.keyhole = new ShapeGeometry(k);
    const f = new Shape();
    f.moveTo(-0.34, 0);
    f.lineTo(-0.2, 0.2);
    f.lineTo(0.2, 0.2);
    f.lineTo(0.34, 0);
    f.lineTo(0.34, -1);
    f.lineTo(-0.34, -1);
    this.flag = new ExtrudeGeometry(f, { depth: 0.04, bevelEnabled: false });
    const roll = dice(12), blob = new Shape();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2, r = 0.72 + roll() * 0.2;
      if (i) blob.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      else blob.moveTo(r, 0);
    }
    this.wax = new ExtrudeGeometry(blob, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2 });
    this.messes = [1, 2, 3, 4].map((n) => {
      const g = sheet(160, 128);
      mess(g, 160, 128, n);
      return { g, m: s.card(g.canvas, { pixels: true, clear: true }) };
    });
  }

  drawer(): Drawer {
    return new Drawer(this, { rim: this.rim, front: this.plain[0]!, holder: this.holder_, label: this.labelHolder, plate: this.plate, cap: this.cap, body: this.body, hole: this.hole, dark: this.dark });
  }
  frontShape(): BufferGeometry {
    return ownWear(this.plain[0]!);
  }

  /** Other scraps on every Error's key; back as they were with null. */
  scramble(n: number | null): void {
    this.messes.forEach(({ g, m }, i) => {
      mess(g, 160, 128, n === null ? i + 1 : n * 5 + i);
      m.map!.needsUpdate = true;
    });
  }

  /** Enamel in the rarity's colour with its letter; an Error's is three slabs that do not line up. */
  key(id: string, rarity: ManualRarity | null, shape: BufferGeometry = ownWear(this.cap)): Key {
    const group = new Group(), n = Math.floor(chance(`${id}key`) * 900);
    if (rarity !== 'error') {
      group.add(thing(reseed(shape, n + 1), rarity ? this.s.keys[rarity] : this.s.trim), thing(this.mark, this.letter(rarity ? RARITY[rarity].letter : '?'), 0, 0.02, 0.495, false));
      return { group, shift: null };
    }
    const slabs = this.slab.map((g, i) => thing(ownWear(g, n + i + 1), this.s.slabs[(i + n) % 3]!, 0, (1 - i) * 0.39, 0)), scraps = thing(this.messOn, this.messes[n % 4]!.m, 0, 0, 0.6, false);
    group.add(...slabs, scraps);
    const shift = (moment: number, much: number) => {
      slabs.forEach((q, i) => {
        q.position.x = (chance(`${n}s${i}${moment}`) - 0.5) * 0.62 * much;
        q.position.z = (chance(`${n}z${i}${moment}`) - 0.5) * 0.3 * much;
      });
      scraps.position.x = (chance(`${n}f${moment}`) - 0.5) * 0.3 * much;
    };
    shift(0, 1);
    return { group, shift };
  }

  private letter(ch: string): Material {
    let m = this.marks.get(ch);
    if (!m) {
      const g = sheet(160, 128);
      g.textAlign = 'center';
      g.font = `150px ${PIXEL}`;
      const box = g.measureText(ch), y = 62 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2;
      for (const [c, off] of [['rgba(20,10,0,.55)', 5], ['#fff6dc', 0]] as const) {
        g.fillStyle = c;
        g.fillText(ch, 80, y + off);
      }
      this.marks.set(ch, (m = this.s.card(g.canvas, { pixels: true, clear: true })));
    }
    return m;
  }

  private kept(id: string, draw: () => Card): Card {
    const had = this.cards.get(id), card = had ?? draw();
    this.cards.delete(id);
    this.cards.set(id, card);
    if (this.cards.size > KEPT) {
      const [old, gone] = this.cards.entries().next().value!;
      this.cards.delete(old);
      gone.material.map!.dispose();
      gone.material.dispose();
    }
    return card;
  }

  /** The card in a drawer's holder: picture and name. */
  card(f: Extract<Front, { kind: 'thing' | 'guide' }>, look: Figure | null = f.kind === 'thing' ? f.figure : null): Card {
    return this.kept(`${f.key}|${look?.id ?? ''}`, () => {
      const W = 630, H = 497, g = sheet(W, H), blank = sheet(W, H), seed = 1 + Math.floor(chance(f.key) * 900), material = this.s.card(g.canvas);
      paper(blank, W, H, { base: '#f8f1dd', age: 0.45, seed });
      scuff(blank, W, H, seed);
      if (f.kind === 'guide') {
        blank.fillStyle = BLUE;
        inTwo(blank, f.note, 320, 80).forEach((l, i) => write(blank, l, W / 2, 190 + i * 110, 110, { centre: true, max: 560, seed: 4 + i }));
      }
      const lines = inTwo(g, f.name, 590, 62), foot = lines.length * 58 + 14, px = Math.min(...lines.map((l) => fitted(g, l, 590, 62)));
      let img: Picture | null = null;
      const tear = (much: number, n: number) => {
        const roll = dice(n);
        g.drawImage(blank.canvas, 0, 0);
        if (img) {
          const k = Math.min(14, Math.max(3, LEAST / Math.max(img.width, img.height)), 560 / img.width, (H - foot - 24) / img.height), w = img.width * k, h = img.height * k;
          torn(g, img, W / 2 - w / 2, (H - foot) / 2 - h / 2 + 6, w, h, much, n);
        }
        g.textAlign = 'center';
        g.fillStyle = INK;
        g.font = `700 ${px}px ${SERIF}`;
        const wild = much > 0.3;
        lines.forEach((l, i) => g.fillText(wild ? garbled(l, much, roll) : l, W / 2 + (wild && roll() < 0.3 ? (roll() - 0.5) * 26 : 0), H - 24 - (lines.length - 1 - i) * 56));
        misprint(g, 20, H - foot - 6, 590, foot, px, seed);
        material.map!.needsUpdate = true;
      };
      const calm = f.kind === 'thing' && f.rarity === 'error' ? REST : 0;
      tear(calm, seed);
      void look?.still().then((i) => {
        img = i;
        tear(calm, seed);
        this.changed();
      }, () => undefined); // it did not load, which was reported: the card keeps its name
      return { material, tear };
    });
  }
  /** Puts an Error's card back as it lies. */
  calm(f: Extract<Front, { kind: 'thing' }>, card: Card): void {
    card.tear(REST, 1 + Math.floor(chance(f.key) * 900));
  }

  /** The label that begins a section. */
  title(f: Extract<Front, { kind: 'title' }>): Card {
    return this.kept(`title|${f.id}`, () => {
      const g = sheet(688, 400), seed = Math.floor(chance(f.name) * 900);
      paper(g, 688, 400, { base: '#f6edd3', age: 0.6, seed: seed + 1 });
      scuff(g, 688, 400, seed);
      g.textAlign = 'center';
      if (f.rarity) badge(g, f.rarity, 344, 62, 72);
      if (f.no) {
        g.fillStyle = RED;
        g.font = `700 60px ${TYPED}`;
        g.fillText(f.no, 344, 70);
      }
      const lines = inTwo(g, f.name, 640, 100), two = lines.length > 1, px = Math.min(...lines.map((l) => fitted(g, l, 640, two ? 86 : 100)));
      g.fillStyle = INK;
      g.font = `700 ${px}px ${SERIF}`;
      lines.forEach((l, i) => g.fillText(l, 344, (two ? 168 : 208) + i * px * 0.98));
      misprint(g, 24, 70, 640, 220, px, seed, '#f6edd3');
      g.fillStyle = BLUE;
      write(g, f.note, 344, 350, 92, { centre: true, max: 600, seed: seed + 2 });
      return { material: this.s.card(g.canvas), tear: () => undefined };
    });
  }

  /** An index tab on a card, for a layer it lives in: its number, or a question mark. The one this drawer stands for is lit. */
  private tab(t: Tab, lit: boolean): Material {
    const id = `${t.no}|${lit}|${t.met}`;
    let m = this.nubs.get(id);
    if (!m) {
      const g = sheet(136, 168);
      g.fillStyle = lit ? '#fff1b8' : t.met ? '#b08f5c' : '#77592f';
      g.fillRect(0, 0, 136, 168);
      g.fillStyle = 'rgba(70,40,10,.35)';
      g.fillRect(0, 0, 5, 168);
      g.fillRect(131, 0, 5, 168);
      g.textAlign = 'center';
      g.font = `700 ${(lit ? 84 : 72) * (t.no.length > 2 ? 0.8 : 1)}px ${TYPED}`;
      g.fillStyle = lit ? '#b8220f' : t.met ? '#3d2610' : '#2a1a08';
      g.fillText(t.met ? t.no : '?', 68, 66);
      m = this.s.card(g.canvas);
      if (lit) {
        m.emissive.set('#ffa726');
        m.emissiveMap = m.map;
        m.emissiveIntensity = 0.75;
      }
      this.nubs.set(id, m);
    }
    return m;
  }

  /** What is on the front `f`, in a drawer whose own shapes these are. */
  dress(d: Drawer, f: Front | null, i: number): void {
    const { s } = this, id = f ? soul(f) : `none${i}`, seed = Math.floor(chance(id) * 97), off = (k: string) => chance(id + k) - 0.5, { bits } = d;
    const pick = <T>(list: readonly T[]): T => list[seed % list.length]!;
    d.card = d.key = null;
    d.skew = f ? [off('a'), off('b'), off('c')] : [0, 0, 0];
    if (!f) {
      d.front.material = pick(s.shut);
      return;
    }
    if (f.kind === 'title') {
      d.front.material = s.rose;
      bits.add(thing(this.label, this.title(f).material, 0, 0.25, 0.4, false), thing(d.shapes.label, s.trim, 0, 0.25, 0.36));
      if (f.sealed) {
        const wax = thing(this.wax, s.lacquer, 0.02, -1.86, 0.5), ring = thing(this.plate, s.lacquer, 0.02, -1.86, 0.68);
        ring.scale.set(0.9, 0.9, 0.5);
        bits.add(thing(this.strip, this.tape(), 0, 0, 0.37, false), wax, ring);
      }
      return;
    }
    const tabs = 'tabs' in f && f.tabs.length > 1 ? f.tabs : [], step = Math.min(0.72, 4.1 / Math.max(1, tabs.length - 1));
    if (f.kind === 'locked') {
      d.front.material = pick(f.visitor ? s.redShut : s.shut);
      const x = off('x') * 0.22, y = off('y') * 0.22, plate = thing(d.shapes.plate, s.old, x, y, 0.38), hole = thing(this.keyhole, s.black, x, y, 0.45, false);
      plate.rotation.z = chance(id) * 6;
      hole.rotation.z = off('z') * 0.3;
      bits.add(plate, hole);
    } else {
      d.front.material = pick(f.kind === 'thing' && f.visitor ? s.red : s.fronts);
      const y = tabs.length ? 0.55 : 0.68;
      d.card = this.card(f);
      const card = thing(this.card_, d.card.material, 0, y, 0.38, false);
      card.rotation.z = d.skew[2] * 0.035;
      d.key = this.key(f.key, f.kind === 'thing' ? f.rarity : null, d.shapes.cap);
      d.key.group.position.set(0, -2, 0.72);
      bits.add(card, thing(d.shapes.holder, s.trim, 0, y, 0.35), d.key.group);
      if (f.kind === 'thing' && f.fresh) {
        const flag = thing(this.flag, s.lacquer, 1.75, -1.4, 0.44);
        flag.rotation.z = 0.09 + d.skew[0] * 0.3;
        bits.add(flag);
      }
    }
    tabs.forEach((t, n) => {
      const lit = 'lit' in f && t.layer === f.lit, o = thing(this.nub, this.tab(t, lit), 1.9 - (tabs.length - 1 - n) * step, lit ? 2.8 : 2.64, lit ? 0.38 : 0.36 - n * 0.002);
      o.rotation.z = off(String(n)) * 0.05;
      bits.add(o);
    });
  }

  /** The paper strip under the wax of a sealed drawer. */
  private tape(): Material {
    if (!this.band) {
      const g = sheet(110, 540);
      paper(g, 110, 540, { base: '#e6d6b0', age: 0.8, seed: 8 });
      scuff(g, 110, 540, 8);
      this.band = this.s.card(g.canvas);
    }
    return this.band;
  }
}

interface Shapes {
  rim: BufferGeometry;
  front: BufferGeometry;
  holder: BufferGeometry;
  label: BufferGeometry;
  plate: BufferGeometry;
  cap: BufferGeometry;
}

/** One drawer in its frame. What is on it changes; its shapes stay, each with a wear of its own. */
export class Drawer {
  readonly group = new Group();
  /** What moves when it is pulled. */
  readonly slide = new Group();
  readonly bits = new Group();
  /** What its shadow falls on beside it, where it is given that. */
  shade: Object3D | null = null;
  readonly shapes: Shapes;
  readonly front: Mesh;
  card: Card | null = null;
  key: Key | null = null;
  skew: [number, number, number] = [0, 0, 0];
  private id: string | null = null;

  constructor(private readonly fronts: Fronts, shared: Shapes & { body: BufferGeometry; hole: BufferGeometry; dark: Material }) {
    const { s } = fronts;
    this.shapes = { rim: ownWear(shared.rim), front: ownWear(shared.front), holder: ownWear(shared.holder), label: ownWear(shared.label), plate: ownWear(shared.plate), cap: ownWear(shared.cap) };
    this.front = thing(this.shapes.front, s.fronts[0]!);
    this.slide.add(this.front, thing(shared.body, s.inside, 0, 0, -2.4), this.bits);
    this.group.add(thing(this.shapes.rim, s.rim), thing(shared.hole, shared.dark, 0, 0, -2.7, false), this.slide);
  }

  dress(f: Front | null, i: number): void {
    const id = f?.id ?? `none${i}`;
    reseed(this.shapes.rim, 1 + chance(`rim${i}`) * 900);
    if (id === this.id) return;
    this.id = id;
    this.bits.clear();
    const n = 1 + chance(f ? soul(f) : id) * 900;
    reseed(this.shapes.front, n);
    reseed(this.shapes.holder, n + 3);
    reseed(this.shapes.label, n + 5);
    reseed(this.shapes.plate, n + 7);
    this.fronts.dress(this, f, i);
  }

  /** Pulled out so far; `jx`, `jz`: pushed about, as an Error's is. `turn`: wrenched round in its frame. */
  pose(out: number, jx = 0, jz = 0, turn = 0): void {
    this.slide.rotation.y = turn;
    this.slide.rotation.z = this.skew[0] * 0.022 + jx * 0.06 - turn * 0.3;
    this.slide.position.set(this.skew[1] * 0.07 + jx, 0, out + this.skew[2] * 0.3 + jz);
  }
}

/** The stage a still was cut from: a model's picture, about whose middle it stands. */
export const STAGE = { w: 246, h: 200 } as const;
export const plainTexture = (g: Pen2D) => texture(g.canvas, { pixels: true });
export function need<T>(v: T | undefined | null, what: string): T {
  enforce(v != null, `catalog: ${what}`);
  return v as T;
}
