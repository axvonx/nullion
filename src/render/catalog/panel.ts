import {
  type BufferGeometry, CircleGeometry, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, type Object3D, PlaneGeometry, Shape, SphereGeometry, type Texture,
  Vector3,
} from 'three';
import type { Rarity } from '#src/game/catalog';
import { block, holder, type Pen2D, placed, sheet, texture, thing, weld } from './kit';
import { badge, BLUE, fitted, LABEL, paper, RED, SERIF } from './paper';
import { write } from './pen';
import type { Stuff } from './stuff';
import { misprint, ownWear, scuff } from './wear';
import { clamp } from '#src/math/scalar';

/**
 * What stands round the wall: a beam with the line to type on, and the controls. Those have a panel at the right: a dial,
 * a latch, a switch and a drum. A phone has plain buttons in their place (ui/catalog/bar.ts), and here only the beam.
 */

/** The dial's stops, in degrees from the top. */
const STOPS = [-108, -36, 36, 108] as const;
const MOST = 125;
/** The drum: its radius, the width of its names, and the angle from one name to the next. */
const ROUND = 3.7, BROAD = 5.7, NOTCH = 0.42;
/**
 * It sits in a housing, like the wheels of an odometer, with a scalloped ring at its right for the finger, like an Enigma's rotor:
 * half the height and width of the opening, the board round it, and how far out its front and the panel's are from the axle.
 * Of the drum only what the opening shows is there, and a little behind the board: it can be drawn alone and nothing else shows.
 */
const OPEN = 2.8, WIDE = 3.4, RIM = 0.55, FRONT = 3.9, PANEL = 2.32;
/** The finger's ring: its width, and its scallops to a name. */
const RING = 0.72, TEETH = 4;
const CARDS = 9;
const IDLE = '#4a3a26', SLOT = '#1b0f06';

export interface Name {
  name: string;
  rarity: Rarity | null;
  fresh: boolean;
}

/** What the controls are set to, and the words on them. */
export interface Setting {
  /** The dial: what it can point to, and what it does. */
  hows: readonly string[];
  how: number;
  /** Nothing is filed while something is searched for: no stop is marked. */
  searching: boolean;
  whiches: readonly string[];
  which: number;
  /** The switch: both ends of the order, each in one or two words. */
  ends: readonly [string, string];
  turned: boolean;
  fileBy: string;
  /** The drum has one more name past its last, blacked out, that cannot be chosen: somewhere the player cannot open yet. */
  blank: boolean;
  /** What stands on the line when nothing is typed there; empty while something is, or the cursor is in it. */
  invite: string;
}

export type Control = { at: 'knob' } | { at: 'dial'; to: number | null } | { at: 'latch'; to: number | null } | { at: 'turn' } | { at: 'line' } | { at: 'drum' };
type Part = Control['at'];

export interface Room {
  phone: boolean;
  /** Inches: the window at the wall, and the wall's left edge and width. */
  w: number;
  h: number;
  left: number;
  wall: number;
  /** The line to type on. */
  line: number;
  lineX: number;
}

export class Panel {
  readonly group = new Group();
  readonly drum = new Group();
  /** It looks another way than it did. */
  changed = true;
  still = false;
  private readonly beam = new Group();
  private readonly sill = new Group();
  private readonly con = new Group();
  private readonly dial = new Group();
  private readonly knob = new Group();
  private readonly latch = new Group();
  private readonly turn = new Group();
  private readonly ring = new Group();
  private readonly slider: Mesh;
  private readonly lever: Mesh;
  private readonly ink: Record<'line' | 'dial' | 'latch' | 'turn' | 'drum', { g: Pen2D; t: Texture }>;
  private readonly lineOn: MeshStandardMaterial;
  private readonly mine: BufferGeometry[] = [];
  private set_: Setting | null = null;
  private names: readonly Name[] = [];
  private phone = false;
  private line = 14;
  private angle: number = STOPS[0];
  private toAngle: number = STOPS[0];
  private held = false;
  private latchAt = 0;
  private turnAt = 0;
  private inked = NaN;
  /** The drum's cards without their names, as many as CARDS; then they come round again. */
  private readonly cards: HTMLCanvasElement;

  constructor(private readonly s: Stuff, private readonly click: () => void) {
    const inked = (w: number, h: number) => {
      const g = sheet(w, h);
      return { g, t: texture(g.canvas) };
    };
    this.ink = { line: inked(1400, 130), dial: inked(780, 780), latch: inked(780, 190), turn: inked(300, 780), drum: inked(590, 1200) };
    const cards = sheet(590, (CARDS * 1200 * NOTCH) / Math.PI), { width: cw, height: ch } = cards.canvas;
    this.blank(cards, 3);
    cards.fillStyle = 'rgba(70,40,10,.55)';
    for (let i = 0; i <= CARDS; i++) cards.fillRect(0, (i * ch) / CARDS - 2, cw, 4);
    this.cards = cards.canvas;
    this.lineOn = new MeshStandardMaterial({ map: this.ink.line.t, roughness: 0.93, envMapIntensity: 0.5 });
    const face = (of: 'dial' | 'latch' | 'turn', g: BufferGeometry, z: number, part: Part) => {
      const m = thing(g, s.label(this.ink[of].t), 0, 0, z, false);
      m.userData.part = part;
      return m;
    };
    this.group.add(this.beam, this.sill, this.con);

    // the dial that files everything another way
    const back = thing(new CylinderGeometry(3.95, 4.05, 0.3, 72).rotateX(Math.PI / 2), s.trim, 0, 0, 0.1), edge = new Shape(), N = 180;
    back.userData.part = 'dial';
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2, r = 1.62 + 0.09 * Math.cos(a * 30);
      if (i) edge.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      else edge.moveTo(r, 0);
    }
    this.knob.add(
      thing(new ExtrudeGeometry(edge, { depth: 0.85, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 3 }), s.knurl, 0, 0, 0.4),
      thing(new CylinderGeometry(1.22, 1.3, 0.2, 48).rotateX(Math.PI / 2), s.trim, 0, 0, 1.42),
      thing(block(0.17, 1.25, 0.14, 0.05), s.lacquer, 0, 1.02, 1.47),
      thing(new ConeGeometry(0.22, 0.5, 4).rotateY(Math.PI / 4), s.brass, 0, 1.92, 0.5),
    );
    this.knob.scale.set(0.84, 0.84, 1);
    mark(this.knob, 'knob');
    this.dial.add(back, face('dial', new CircleGeometry(3.8, 72), 0.27, 'dial'), this.knob);

    // the latch: everything, only what is found, only what is new
    const handle = (w: number, h: number) => weld([placed(block(w, h, 0.5, 0.14), 0, 0, 0.35), placed(new SphereGeometry(0.29, 20, 12), 0, 0, 0.72)]);
    this.slider = thing(handle(0.62, 0.9), s.brass);
    this.latch.add(thing(holder(7.8, 1.9, 0.14), s.trim, 0, 0, 0.1), face('latch', new PlaneGeometry(7.8, 1.9), 0.12, 'latch'), this.slider);
    // the switch that turns the order round, whatever the dial says
    this.lever = thing(handle(1, 0.5), s.brass);
    this.turn.add(thing(holder(2.4, 6.24, 0.14), s.trim, 0, 0, 0.1), face('turn', new PlaneGeometry(2.4, 6.24), 0.12, 'turn'), this.lever);
    mark(this.turn, 'turn');
    this.buildDrum();
  }

  private buildDrum(): void {
    const { s, drum, ring } = this, names = new PlaneGeometry(BROAD, 1, 1, 40), p = names.attributes.position!, uv = names.attributes.uv!, x = (RING + 0.12) / 2;
    for (let i = 0; i < p.count; i++) {
      const a = p.getY(i) * 2.16;
      p.setXYZ(i, p.getX(i) - x, Math.sin(a) * ROUND, Math.cos(a) * ROUND);
      uv.setY(i, 0.5 + a / Math.PI);
    }
    names.computeVertexNormals();

    // a piece of the ring with as many scallops as show: turned by less than one it looks like all of it turning
    const edge = new Shape(), END = 0.86, N = 120, tooth = (Math.PI * 2 * TEETH) / NOTCH;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * 2 * END - END, r = 4.02 + 0.07 * Math.cos(a * tooth);
      if (i) edge.lineTo(-Math.cos(a) * r, Math.sin(a) * r);
      else edge.moveTo(-Math.cos(a) * r, Math.sin(a) * r);
    }
    for (const a of [END, 0.5, 0, -0.5, -END]) edge.lineTo(-Math.cos(a) * 3, Math.sin(a) * 3);
    ring.add(thing(placed(new ExtrudeGeometry(edge, { depth: RING - 0.16, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 2 }), 0, 0, 0, 0, Math.PI / 2), s.knurl, WIDE - RING - 0.06));

    const deep = FRONT - PANEL + 0.4, z = FRONT - deep / 2, board = (w: number, h: number, bx: number, by: number, along: 'x' | 'y', seed: number) => {
      drum.add(thing(ownWear(block(w, h, deep, 0.1, along, seed, 12), seed), s.frame, bx, by, z));
    };
    for (const side of [-1, 1]) {
      board(2 * (WIDE + RIM), RIM, 0, side * (OPEN + RIM / 2), 'x', 60 + side);
      board(RIM, 2 * OPEN + 0.1, side * (WIDE + RIM / 2), 0, 'y', 64 + side);
    }
    const mark_ = (side: number) => placed(new ConeGeometry(0.24, 0.42, 4).rotateY(Math.PI / 4), side * (WIDE + 0.02), 0, FRONT + 0.1, 0, 0, (side * Math.PI) / 2);
    drum.add(
      thing(new PlaneGeometry(2 * WIDE, 2 * OPEN), new MeshStandardMaterial({ color: SLOT, roughness: 1, envMapIntensity: 0.2 }), 0, 0, PANEL + 0.04, false),
      thing(names, s.label(this.ink.drum.t), 0, 0, 0, false),
      ring,
      thing(holder(2 * WIDE, 2 * OPEN, 0.2), s.trim, 0, 0, FRONT),
      thing(weld([mark_(-1), mark_(1)]), s.lacquer),
    );
    // shadows are cast anew while it turns, without the rest of the panel: it must look the same without any on it
    drum.traverse((o) => (o.receiveShadow = false));
    mark(drum, 'drum');
  }

  // ---- where it all stands

  build(v: Room): void {
    const { s, beam, sill, con } = this, FRAME = 12;
    this.phone = v.phone;
    this.line = v.line;
    for (const g of this.mine.splice(0)) g.dispose();
    for (const g of [beam, sill, con]) g.clear();
    let nth = 0;
    const own = (g: BufferGeometry, m: Stuff['frame'] | MeshStandardMaterial, x: number, y: number, z: number, casts = true) => {
      const o = g.getAttribute('dims') ? ownWear(g, 31 + 17 * ++nth) : g;
      this.mine.push(o);
      return thing(o, m, x, y, z, casts);
    }, full = v.w + 4, top = v.h / 2;
    const line = own(new PlaneGeometry(v.line, 1.3), this.lineOn, v.lineX, 0.02, 2.36, false);
    line.userData.part = 'line';
    beam.add(own(block(full, 4.6, 2.4, 0.16, 'x', 50, FRAME), s.frame, 0, 1.2, 1.1), own(block(full, 0.35, 3, 0.14, 'x', 51, FRAME), s.frame, 0, -1.05, 1.2), line, own(holder(v.line, 1.3, 0.16), s.trim, v.lineX, 0.02, 2.34));
    beam.position.set(0, top - 2.35, 0);
    sill.add(own(block(3, v.h + 6, 2.2, 0.16, 'y', 57, FRAME), s.frame, v.left - 1.52, 0, 0.4));
    sill.visible = !v.phone;
    if (!v.phone) {
      const right = v.left + v.wall, room = v.w / 2 - right;
      con.add(own(block(room + 1, v.h + 2, 2.4, 0.2, 'y', 54, FRAME), s.frame, 0.5, 0, 0.5));
      con.position.set(right + room / 2 + 0.1, 0, 0);
      const up = top - 4, k = Math.max(0.15, Math.min(1, (v.h - 5.4) / 19.6)), put = (o: Object3D, x: number, y: number, z: number, scale: number) => {
        o.position.set(x * k, up - y * k, z);
        o.scale.setScalar(k * scale);
        con.add(o);
      };
      put(this.dial, 0, 4.1, 1.75, 1);
      put(this.latch, 0, 9.7, 1.75, 1);
      put(this.turn, -4.05, 15.2, 1.75, 0.82);
      put(this.drum, 1.02, 15.2, 1.7 - PANEL * 0.76 * k, 0.76);
      sill.add(own(block(full, 2, 2.6, 0.16, 'x', 55, FRAME), s.frame, 0, 0.1 - top, 0.9));
    }
    this.inkAll();
    this.changed = true;
  }

  /** What a control takes up, as two corners in the world: for a finger, a cursor or a screen reader. */
  corners(part: 'line' | 'dial' | 'latch' | 'turn' | 'drum'): [Vector3, Vector3] {
    const of = (o: Object3D, w: number, h: number, z = 0) => [new Vector3(-w / 2, h / 2, z), new Vector3(w / 2, -h / 2, z)].map((p) => o.localToWorld(p)) as [Vector3, Vector3];
    this.group.updateMatrixWorld(true);
    if (part === 'line') return of(this.beam.children[2]!, this.line, 1.3);
    if (part === 'drum') return of(this.drum, 2 * WIDE, 2 * OPEN, FRONT);
    return part === 'dial' ? of(this.dial, 7.6, 7.6) : part === 'latch' ? of(this.latch, 7.8, 1.9) : of(this.turn, 2.4, 6.24);
  }
  /** The middle of the dial. */
  get hub(): Vector3 {
    return this.dial.getWorldPosition(new Vector3());
  }

  /** What part of it was hit, `uv` from its lower left. */
  part(o: Object3D, uv: { x: number; y: number } | undefined): Control | null {
    const part = o.userData.part as Part | undefined;
    if (!part) return null;
    if (part === 'latch') return { at: 'latch', to: !uv ? null : clamp(Math.floor(uv.x * 3), 0, 2) };
    if (part !== 'dial') return { at: part };
    if (!uv) return { at: 'dial', to: null };
    const x = uv.x - 0.5, y = uv.y - 0.5;
    return { at: 'dial', to: y > 0.05 ? (x < 0 ? 1 : 2) : y > -0.36 ? (x < 0 ? 0 : 3) : null };
  }

  // ---- what it is set to

  set(to: Setting, names: readonly Name[]): void {
    this.set_ = to;
    this.names = names;
    this.toAngle = STOPS[to.how]!;
    this.inked = NaN;
    this.inkAll();
  }
  invite(words: string): void {
    if (!this.set_ || this.set_.invite === words) return;
    this.set_ = { ...this.set_, invite: words };
    this.inkLine();
  }

  /** The hand turns the knob by so many degrees. */
  twist(by: number): void {
    this.held = true;
    this.angle = clamp(this.angle + by, -MOST, MOST);
  }
  /** Let go: the stop it is nearest to. */
  drop(): number {
    this.held = false;
    return STOPS.reduce((best, a, i) => (Math.abs(a - this.angle) < Math.abs(STOPS[best]! - this.angle) ? i : best), 0);
  }

  /** `pos`: where the drum is. `spinning`: it is drawn by itself, for it turns. True while anything moves. */
  step(dt: number, pos: number): boolean {
    if (this.phone) return false; // nothing of it is there
    const to = (now: number, goal: number, near: number) => {
      const next = now + (goal - now) * (this.still ? 1 : Math.min(1, dt * 16));
      return Math.abs(goal - next) < near ? goal : next;
    };
    const was = [this.angle, this.latchAt, this.turnAt], { set_ } = this;
    if (!this.held) this.angle = to(this.angle, this.toAngle, 0.1);
    if (Math.round(was[0]! / 12) !== Math.round(this.angle / 12)) this.click();
    this.latchAt = to(this.latchAt, set_?.which ?? 0, 0.01);
    this.turnAt = to(this.turnAt, set_?.turned ? 1 : 0, 0.01);
    const moved = was[0] !== this.angle || was[1] !== this.latchAt || was[2] !== this.turnAt;
    this.changed ||= moved;
    this.knob.rotation.z = (-this.angle * Math.PI) / 180;
    this.slider.position.set(-2.6 + this.latchAt * 2.6, -0.47, 0.1);
    this.lever.position.set(0, 0.62 - this.turnAt * 1.24, 0.1);
    const tooth = NOTCH / TEETH, turned = pos * NOTCH;
    this.ring.rotation.x = Math.round(turned / tooth) * tooth - turned;
    this.inkDrum(pos);
    return moved;
  }

  /** Only the drum, or all but nothing: for a frame in which it alone turns. */
  alone(drum: boolean): void {
    this.beam.visible = !drum;
    this.sill.visible = !drum && !this.phone;
    for (const o of this.con.children) o.visible = !drum || o === this.drum;
  }

  /** px from one name to the next along the drum, which is `high` px on the screen. */
  static pitch(high: number): number {
    return Panel.radius(high) * NOTCH;
  }
  /** How long a drum is that is `high` px on the screen, as game/drum.ts reckons. */
  static radius(high: number): number {
    return (high * ROUND) / (2 * OPEN);
  }

  // ---- ink

  private inkAll(): void {
    if (!this.set_) return;
    this.inkLine();
    this.inkDial();
    this.inkLatch();
    this.inkTurn();
    this.changed = true;
  }

  private blank(g: Pen2D, seed: number): void {
    g.fillStyle = LABEL;
    g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    scuff(g, g.canvas.width, g.canvas.height, seed);
  }

  private inkLine(): void {
    const { g, t } = this.ink.line, words = this.set_!.invite;
    paper(g, 1400, 130, { base: '#f7efd8', age: 0.5, seed: 9 });
    scuff(g, 1400, 130, 4);
    if (words) {
      g.save();
      g.scale(((1400 / 130) * 1.3) / this.line, 1);
      g.fillStyle = BLUE;
      write(g, words, 34, 84, 74, { seed: 3 });
      g.restore();
    }
    t.needsUpdate = true;
    this.changed = true;
  }

  private inkDial(): void {
    const { g, t } = this.ink.dial, { hows, how, searching, fileBy } = this.set_!;
    this.blank(g, 1);
    g.save();
    g.translate(390, 390);
    g.strokeStyle = 'rgba(70,40,10,.6)';
    for (let a = -132; a <= 132; a += 12) {
      const q = ((a - 90) * Math.PI) / 180, big = (STOPS as readonly number[]).includes(a);
      g.lineWidth = big ? 7 : 3;
      g.beginPath();
      g.moveTo(Math.cos(q) * 212, Math.sin(q) * 212);
      g.lineTo(Math.cos(q) * (big ? 240 : 226), Math.sin(q) * (big ? 240 : 226));
      g.stroke();
    }
    {
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      hows.forEach((words, i) => {
        const a = STOPS[i]!, q = ((a - 90) * Math.PI) / 180, on = i === how && !searching, side = Math.abs(a) > 90;
        g.font = `700 ${on ? 74 : 66}px ${SERIF}`;
        g.fillStyle = on ? RED : IDLE;
        g.fillText(words, Math.cos(q) * (side ? 262 : 318), side ? 180 : Math.sin(q) * 322);
      });
      g.textBaseline = 'alphabetic';
      misprint(g, { x: -360, y: -230, w: 720, h: 500 }, 70, 5, LABEL);
      g.fillStyle = BLUE;
      write(g, fileBy, 0, 312, 74, { centre: true, seed: 4 });
    }
    g.restore();
    t.needsUpdate = true;
  }

  private inkLatch(): void {
    const { g, t } = this.ink.latch, { whiches, which } = this.set_!;
    this.blank(g, 2);
    g.fillStyle = SLOT;
    g.beginPath();
    g.roundRect(80, 128, 620, 26, 13);
    g.fill();
    g.textAlign = 'center';
    whiches.forEach((words, i) => {
      g.fillStyle = i === which ? RED : IDLE;
      fitted(g, words, 250, i === which ? 68 : 60);
      g.fillText(words, 130 + i * 260, 76);
    });
    t.needsUpdate = true;
  }

  private inkTurn(): void {
    const { g, t } = this.ink.turn, { ends, turned } = this.set_!;
    this.blank(g, 5);
    g.fillStyle = SLOT;
    g.beginPath();
    g.roundRect(135, 272, 30, 236, 15);
    g.fill();
    g.textAlign = 'center';
    ends.forEach((words, i) => {
      const on = Number(turned) === i, gap = words.indexOf(' '), y = i ? 612 : 106;
      g.fillStyle = on ? RED : IDLE;
      const first = gap < 0 ? words : words.slice(0, gap);
      fitted(g, first, 268, on ? 86 : 78);
      g.fillText(first, 150, y);
      if (gap < 0) return;
      fitted(g, words.slice(gap + 1), 268, on ? 66 : 60);
      g.fillText(words.slice(gap + 1), 150, y + 74);
    });
    t.needsUpdate = true;
  }

  /** The names round the drum, as it is turned; drawn anew only when it turned. */
  private inkDrum(pos: number): void {
    if (this.inked === pos) return;
    this.inked = pos;
    const { g, t } = this.ink.drum, W = 590, H = 1200, per = (H * NOTCH) / Math.PI, { names, cards } = this, long = CARDS * per;
    // the cards go round with their names: their wear, and the lines between them
    for (let y = H / 2 - ((((pos + 4.5) % CARDS) + CARDS) % CARDS) * per - long; y < H; y += long) g.drawImage(cards, 0, y, W, long);
    g.textAlign = 'left';
    for (let i = Math.floor(pos - 4); i <= pos + 4; i++) {
      const y = H / 2 + (i - pos) * per, d = names[i];
      if (!d) {
        if (i !== names.length || !this.set_?.blank) continue;
        g.fillStyle = '#0a0806';
        g.fillRect(0, y - per / 2 + 3, W, per - 6);
        continue;
      }
      g.textBaseline = 'middle';
      if (d.rarity) badge(g, d.rarity, 82, y, 66);
      const x = d.rarity ? 150 : 60;
      g.fillStyle = '#1c130a';
      fitted(g, d.name, W - x - 70, 78);
      g.fillText(d.name, x, y + 4);
      if (!d.fresh) continue;
      g.fillStyle = '#c9281f';
      g.beginPath();
      g.arc(W - 38, y, 13, 0, 7);
      g.fill();
    }
    // light falls on what faces out; it curves away into the dark of the housing. This stays where it is
    const shade = g.createLinearGradient(0, 0, 0, H), rim = 0.86 / Math.PI;
    for (const [at, dark] of [[0.5 - rim, 0.86], [0.5 - rim * 0.72, 0.5], [0.5 - rim * 0.3, 0.12], [0.5, 0], [0.5 + rim * 0.3, 0.12], [0.5 + rim * 0.72, 0.5], [0.5 + rim, 0.9]] as const) shade.addColorStop(at, `rgba(26,14,5,${dark})`);
    g.fillStyle = shade;
    g.fillRect(0, 0, W, H);
    g.textBaseline = 'alphabetic';
    t.needsUpdate = true;
  }
}

/** All of it answers as one part. */
function mark(g: Object3D, part: Part): void {
  g.traverse((o) => (o.userData.part = part));
}

