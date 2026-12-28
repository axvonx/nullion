import {
  type BufferGeometry, CircleGeometry, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, type Object3D, PlaneGeometry, Shape, SphereGeometry, type Texture,
  TorusGeometry, Vector3,
} from 'three';
import type { ManualRarity } from '../../game/manual';
import { block, clamp, holder, type Pen2D, placed, sheet, texture, thing, weld } from './kit';
import { badge, BLUE, fitted, LABEL, paper, RED, SERIF, TYPED } from './paper';
import { write } from './pen';
import type { Stuff } from './stuff';
import { misprint, ownWear, scuff } from './wear';

/**
 * What stands round the wall: a beam with the line to type on, and the controls. On a wide window those have a panel at the right: a dial,
 * a latch, a switch and a drum. On a phone they stand in one row along the bottom, each over a plate that says what it is set to.
 */

/** The dial's stops, in degrees from the top. */
const STOPS = [-108, -36, 36, 108] as const;
const MOST = 125;
/** The drum: its radius and width, and the angle from one name to the next. */
const ROUND = 3.7, BROAD = 7.4, NOTCH = 0.42;
const IDLE = '#4a3a26', SLOT = '#1b0f06';
/** Layer of what is only felt, never drawn. */
export const FELT = 2;

export interface Name {
  no: string;
  name: string;
  rarity: ManualRarity | null;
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
  plain: boolean;
  /** Inches: the window at the wall, the eye's distance, and the wall's left edge and width. */
  w: number;
  h: number;
  far: number;
  left: number;
  wall: number;
  /** How high the row at the bottom is. */
  foot: number;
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
  private readonly spokes = new Group();
  private readonly slider: Mesh;
  private readonly lever: Mesh;
  private readonly ink: Record<'line' | 'dial' | 'latch' | 'turn' | 'drum', { g: Pen2D; t: Texture }>;
  private readonly lineOn: MeshStandardMaterial;
  private readonly rows: Record<'dial' | 'turn' | 'latch', { plate: Group; g: Pen2D; t: Texture }>;
  private readonly pads: Record<'turn' | 'latch', { group: Group; knob: Mesh }>;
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

  constructor(private readonly s: Stuff, private readonly click: () => void) {
    const inked = (w: number, h: number) => {
      const g = sheet(w, h);
      return { g, t: texture(g.canvas) };
    };
    this.ink = { line: inked(1400, 130), dial: inked(780, 780), latch: inked(780, 190), turn: inked(300, 780), drum: inked(740, 1200) };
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

    const plate = (part: Part) => {
      const { g, t } = inked(400, 130), W = 2.35, group = new Group();
      group.add(thing(holder(W, W * 0.325, 0.12), s.trim, 0, 0, 0.1), thing(new PlaneGeometry(W, W * 0.325), s.label(t), 0, 0, 0.12, false));
      mark(group, part);
      return { plate: group, g, t };
    };
    this.rows = { dial: plate('knob'), turn: plate('turn'), latch: plate('latch') };
    const pad = (part: Part, stops: number) => {
      const w = 2.2, h = 1.35, g = sheet(260, (260 * h) / w), mid = g.canvas.height / 2, group = new Group(), knob = thing(handle(0.5, 0.86), s.brass);
      g.fillStyle = LABEL;
      g.fillRect(0, 0, 260, g.canvas.height);
      scuff(g, 260, g.canvas.height, stops);
      g.fillStyle = SLOT;
      g.beginPath();
      g.roundRect(40, mid - 11, 180, 22, 11);
      g.fill();
      for (let i = 0; i < stops; i++) g.fillRect(46 + (i * 168) / (stops - 1) - 2, mid - 40, 4, 16);
      group.add(thing(holder(w, h, 0.12), s.trim, 0, 0, 0.1), thing(new PlaneGeometry(w, h), s.card(g.canvas), 0, 0, 0.12, false), knob);
      mark(group, part);
      return { group, knob };
    };
    this.pads = { turn: pad('turn', 2), latch: pad('latch', 3) };
  }

  private buildDrum(): void {
    const { s, drum, spokes } = this, g = new PlaneGeometry(BROAD, 1, 1, 50), p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const a = p.getY(i) * Math.PI;
      p.setXYZ(i, p.getX(i), Math.sin(a) * ROUND, Math.cos(a) * ROUND);
    }
    g.computeVertexNormals();
    const rims: BufferGeometry[] = [], spoke = new CylinderGeometry(0.11, 0.14, 0.5, 8).rotateZ(Math.PI / 2), studs: BufferGeometry[] = [];
    for (const x of [-BROAD / 2, BROAD / 2]) {
      rims.push(placed(new TorusGeometry(ROUND + 0.05, 0.16, 10, 64), x, 0, 0, 0, Math.PI / 2));
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        studs.push(placed(spoke.clone(), x + Math.sign(x) * 0.1, Math.sin(a) * (ROUND + 0.13), Math.cos(a) * (ROUND + 0.13)));
      }
    }
    spokes.add(thing(weld(studs), s.old));
    const y = NOTCH * ROUND * 0.52, frame: BufferGeometry[] = [];
    for (const q of [-y, y]) frame.push(placed(block(BROAD + 1, 0.12, 0.14, 0.05), 0, q, ROUND + 0.14));
    for (const x of [-BROAD / 2 - 0.45, BROAD / 2 + 0.45]) frame.push(placed(block(0.14, y * 2 + 0.12, 0.4, 0.05), x, 0, ROUND));
    drum.add(thing(g, s.label(this.ink.drum.t), 0, 0, 0, false), thing(weld(rims), s.brass), spokes, thing(weld(frame), s.lacquer));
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
    if (v.plain) this.con.clear();
    else if (v.phone) this.buildRow(v, own);
    else {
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
      put(this.drum, 0.95, 15.2, 0.5 - 0.6 * k, 0.76);
      sill.add(own(block(full, 2, 2.6, 0.16, 'x', 55, FRAME), s.frame, 0, 0.1 - top, 0.9));
    }
    this.inkAll();
    this.changed = true;
  }

  /** The row stands well in front of the wall, so what is set in inches is moved to where the eye sees it. */
  private buildRow(v: Room, own: (g: BufferGeometry, m: Stuff['frame'], x: number, y: number, z: number) => Mesh): void {
    const { con } = this, edge = v.w / 2, cy = -v.h / 2 + v.foot / 2;
    con.position.set(0, cy, 0);
    con.add(own(block(v.w + 4, v.foot + 1, 2.4, 0.2, 'x', 53, 12), this.s.frame, 0, 0, 0.6));
    const near = (y: number, z: number) => {
      const f = (v.far - z) / v.far;
      return [f, (y + cy) * f - cy] as const;
    };
    const put = (o: Object3D, x: number, y: number, k = 1, z = 1.8) => {
      const [f, to] = near(y, z);
      o.position.set(x * f, to, z);
      o.scale.setScalar(k);
      con.add(o);
    };
    // a finger has the whole column of a control, not only what is seen of it
    const zone = (part: Part, x: number, w: number) => {
      const [f, to] = near(-0.2, 1.9), m = new Mesh(new PlaneGeometry(w, 3.6));
      m.position.set(x * f, to, 1.82);
      m.userData.part = part;
      m.layers.set(FELT);
      this.mine.push(m.geometry);
      con.add(m);
    };
    put(this.dial, -edge + 1.6, 0.6, 0.3);
    put(this.rows.dial.plate, -edge + 1.6, -1.2);
    put(this.pads.turn.group, -edge + 4.2, 0.6);
    put(this.rows.turn.plate, -edge + 4.2, -1.2);
    put(this.drum, 1.5, -0.1, 0.43, 0.5);
    put(this.pads.latch.group, edge - 1.45, 0.6);
    put(this.rows.latch.plate, edge - 1.45, -1.2);
    zone('knob', -edge + 1.5, 3);
    zone('turn', -edge + 4.35, 2.7);
    zone('latch', edge - 1.5, 3);
  }

  /** What a control takes up, as two corners in the world: for a finger, a cursor or a screen reader. */
  corners(part: 'line' | 'dial' | 'latch' | 'turn' | 'drum'): [Vector3, Vector3] {
    const of = (o: Object3D, w: number, h: number, z = 0) => [new Vector3(-w / 2, h / 2, z), new Vector3(w / 2, -h / 2, z)].map((p) => o.localToWorld(p)) as [Vector3, Vector3];
    this.group.updateMatrixWorld(true);
    if (part === 'line') return of(this.beam.children[2]!, this.line, 1.3);
    if (part === 'drum') return of(this.drum, BROAD, 2 * ROUND * 0.93, ROUND);
    const felt = this.con.children.find((o) => o.layers.isEnabled(FELT) && o.userData.part === (part === 'dial' ? 'knob' : part));
    if (felt) return of(felt, part === 'turn' ? 2.7 : 3, 3.6);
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
    if (part === 'latch') return { at: 'latch', to: this.phone || !uv ? null : clamp(Math.floor(uv.x * 3), 0, 2) };
    if (part !== 'dial') return { at: part };
    if (this.phone || !uv) return { at: 'dial', to: null };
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
    this.pads.turn.knob.position.x = -0.68 + this.turnAt * 1.36;
    this.pads.latch.knob.position.x = -0.7 + this.latchAt * 0.7;
    this.spokes.rotation.x = -pos * NOTCH;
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
    return (high / (2 * 0.93)) * NOTCH;
  }
  /** How long a drum is that is `high` px on the screen, as game/drum.ts reckons. */
  static radius(high: number): number {
    return high / (2 * 0.93);
  }

  // ---- ink

  private inkAll(): void {
    if (!this.set_) return;
    this.inkLine();
    this.inkDial();
    this.inkLatch();
    this.inkTurn();
    const { hows, how, ends, turned, whiches, which } = this.set_;
    for (const [k, words] of [['dial', hows[how]!], ['turn', ends[turned ? 1 : 0]], ['latch', whiches[which]!]] as const) {
      const { g, t } = this.rows[k];
      this.blank(g, 7);
      g.fillStyle = RED;
      g.textAlign = 'center';
      fitted(g, words, 376, 84);
      g.fillText(words, 200, 94);
      t.needsUpdate = true;
    }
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
    if (!this.phone) {
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      hows.forEach((words, i) => {
        const a = STOPS[i]!, q = ((a - 90) * Math.PI) / 180, on = i === how && !searching, side = Math.abs(a) > 90;
        g.font = `700 ${on ? 74 : 66}px ${SERIF}`;
        g.fillStyle = on ? RED : IDLE;
        g.fillText(words, Math.cos(q) * (side ? 262 : 318), side ? 180 : Math.sin(q) * 322);
      });
      g.textBaseline = 'alphabetic';
      misprint(g, -360, -230, 720, 500, 70, 5, LABEL);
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
    const { g, t } = this.ink.drum, W = 740, H = 1200, per = (H * NOTCH) / Math.PI, { names } = this, at = clamp(Math.round(pos), 0, names.length - 1);
    this.blank(g, 3);
    g.textAlign = 'left';
    for (let i = Math.floor(pos - 5); i <= pos + 5; i++) {
      const y = H / 2 + (i - pos) * per, d = names[i], on = i === at;
      if (on && d) {
        g.fillStyle = '#fffaf0';
        g.fillRect(0, y - per / 2, W, per);
      }
      g.fillStyle = 'rgba(70,40,10,.5)';
      g.fillRect(0, y - per / 2 - 2, W, 4);
      if (!d) {
        if (i !== names.length || !this.set_?.blank) continue;
        g.fillStyle = '#0a0806';
        g.fillRect(0, y - per / 2 + 2, W, per - 4);
        continue;
      }
      g.textBaseline = 'middle';
      if (d.rarity) badge(g, d.rarity, 82, y, 66);
      if (d.no) {
        g.fillStyle = RED;
        g.font = `700 52px ${TYPED}`;
        g.fillText(d.no, 44, y + 2);
      }
      const x = d.no || d.rarity ? 150 : 50;
      g.fillStyle = on ? '#1c130a' : IDLE;
      fitted(g, d.name, W - x - 70, 78);
      g.fillText(d.name, x, y + 4);
      if (!d.fresh) continue;
      g.fillStyle = '#c9281f';
      g.beginPath();
      g.arc(W - 38, y, 13, 0, 7);
      g.fill();
    }
    g.textBaseline = 'alphabetic';
    t.needsUpdate = true;
  }
}

/** All of it answers as one part. */
function mark(g: Object3D, part: Part): void {
  g.traverse((o) => (o.userData.part = part));
}

