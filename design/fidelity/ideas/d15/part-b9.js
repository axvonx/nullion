// Copied from the critter's own code (see list.json); decorated in sketches.js.
// Set b9: transistors, silicon lattice, band gap, Landauer limit. Designed in screen terms: every model's root is turned to the
// camera, so x is right on screen, y up, z toward the viewer.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, arrow, show, pop } from '../lib/signs.js';

// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const tint = (o, a, b, k) => o.material.color.set(a).lerp(new THREE.Color(b), min(1, max(0, k)));
const free = (o) => { o.userData.detached = true; return o; };
const hide = (o, s) => o.scale.setScalar(max(0.001, s));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-3, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const poly = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; };
const slab = (p, c, depth, z = 0) => add(p, new THREE.BufferGeometry(), c, 0, 0, z);
const reshape = (o, depth, outline, ...holes) => { const s = poly(outline); for (const h of holes) s.holes.push(poly(h)); o.geometry.dispose(); o.geometry = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); o.geometry.translate(0, 0, -depth / 2); };
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.66); return { e, q, look(a, b) { q.position.set(a * r * 0.5, b * r * 0.5, r * 0.68); } }; };

function pane() {
  const { G, R } = stage();
  const FR = '#e98a2e', FR2 = '#9c531a', WIRE = '#cdd6e4', ZAP = '#d58cff', FIRE = '#fff07a', CRACK = '#ffffff';
  const B = grp(R);
  for (const x of [-0.3, 0.3]) for (const z of [-0.2, 0.2]) rod(B, FR, [x, -0.38, z], [x, 0.38, z], 0.05);
  bx(B, FR, 0.74, 0.11, 0.54, 0, -0.41, 0); bx(B, FR, 0.74, 0.11, 0.54, 0, 0.41, 0);
  rod(B, FR2, [0, 0.46, 0], [0, 0.66, 0], 0.3, 0.07); torus(B, FR2, 0.1, 0.03, 0, 0.74, 0);
  const stilts = [-1, 1].map((k) => ({ k, a: link(R, FR2, 0.045), f: ball(R, FR2, 0.085, 0, 0.05, 0, 1.3, 0.6, 1) }));
  const fl = grp(B, 0, -0.14, 0); const flame = own(ball(fl, FIRE, 0.22, 0, 0, 0, 1, 1.1, 0.8)); const tip = own(ball(fl, FIRE, 0.13, 0, 0.21, 0, 0.8, 1.4, 0.8));
  rod(B, FR2, [0, -0.36, 0], [0, -0.26, 0], 0.09);
  const eyes = [-1, 1].map((k) => eye(fl, k * 0.085, 0.03, 0.16, 0.07));
  const glint = [bx(B, '#bfe8ff', 0.035, 0.3, 0.02, -0.19, 0.13, 0.23), bx(B, '#bfe8ff', 0.025, 0.14, 0.02, -0.11, 0.2, 0.23)]; glint.forEach((g) => (g.rotation.z = -0.6));
  const crack = free(grp(B, 0.02, 0.02, 0.27));
  for (const br of [[[0, 0], [0.13, 0.13], [0.1, 0.24], [0.27, 0.36]], [[0, 0], [-0.14, 0.06], [-0.17, 0.2], [-0.29, 0.33]], [[0, 0], [-0.1, -0.14], [-0.27, -0.2], [-0.29, -0.34]], [[0, 0], [0.16, -0.08], [0.17, -0.24], [0.29, -0.32]]]) for (let i = 0; i < 3; i++) rod(crack, CRACK, [...br[i], 0], [...br[i + 1], 0], 0.022);
  // the tail: beads and rods along a curve from the back of the lantern, over the floor, up to a high curl
  const N = 26, beads = [...Array(N)].map(() => ball(R, WIRE, 0.055, 0, 0, 0)), segs = [...Array(N - 1)].map(() => link(R, WIRE, 0.045));
  const spike = grp(R); const sp = link(spike, '#ffd84a', 0.05); const spt = rod(spike, '#ffd84a', [0, -0.12, 0], [0, 0.04, 0], 0.01, 0.09);
  const rings = [0, 1].map(() => { const t = torus(R, ZAP, 0.2, 0.025, 0, 0.03, 0.05); t.rotation.x = Math.PI / 2; return free(t); });
  const sparks = [...Array(5)].map(() => { const s = free(grp(R)); ball(s, ZAP, 0.075, 0, 0, 0); for (const a of [0, 1, 2]) { const r = rod(s, '#ffffff', [-0.15, 0, 0], [0.15, 0, 0], 0.014); r.rotation.z = a * 1.05; } return s; });
  const down = arrow(face(R, -0.08, 0.64, 0.3), '#6fdc6a', 0.85); down.rotation.z = -Math.PI / 2;
  return { G, tick(u) {
    show(down, pop(0.6, 0.95, u, 0.05)); down.position.y = -0.08 * Math.abs(sin(u * TAU * 12));
    const second = S(0.5, 0.56, u), round = (u % 0.5) * 2;
    const br = sin(u * TAU * 7);
    const hit = bump(u, 0.33, 0.42), broken = env(u, 0.335, 0.37, 0.46, 0.53), plant = env(u, 0.55, 0.62, 0.9, 0.97);
    const load = S(0.1, 0.33, u) * (1 - S(0.33, 0.37, u));
    const bxp = 0.55, by = 0.72 + 0.02 * br - 0.07 * load - 0.1 * broken + 0.06 * hit;
    B.position.set(bxp, by, 0); B.rotation.z = 0.05 * sin(u * TAU * 3) + 0.1 * load + 0.12 * hit * sin(u * TAU * 40) - 0.08 * broken;
    const tail = (t) => {
      const a = [bxp - 0.34, by - 0.36, -0.02];
      const pts = [a, [0.0, 0.07, 0.15], [-0.5, 0.07, -0.05], [-1.12, 0.09, 0.05], [-1.18, 0.8, 0], [-0.82, 1.32 + 0.05 * sin(u * TAU * 4), 0], [-0.55, 1.02, 0]];
      const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); return c.getPoint(t).toArray();
    };
    const P = beads.map((_, i) => { const p = tail(i / (N - 1)); p[1] = max(0.055, p[1]); return p; });
    P.forEach((p, i) => beads[i].position.set(...p)); segs.forEach((s, i) => place(s, P[i], P[i + 1]));
    // sparks fall onto the far curl and run down the wire toward the lantern (or down the spike)
    sparks.forEach((s, i) => {
      const t0 = 0.05 + i * 0.045, t = round, fall = S(t0, t0 + 0.14, t), run = S(t0 + 0.14, t0 + 0.42, t);
      const from = [-0.95 + 0.2 * i, 2.0, 0.1], land = tail(0.8 - 0.04 * i);
      let p;
      if (run <= 0) p = from.map((v, k) => L(v, land[k], fall * fall));
      else { const goal = second > 0.5 ? 0.12 : 0.0, q = tail(L(0.8 - 0.04 * i, goal, run)); p = [q[0], max(0.07, q[1]) + 0.04, q[2] + 0.06]; if (second > 0.5) { const d = S(0.82, 1, run); p = p.map((v, k) => L(v, [0.0, 0.03, 0.15][k], d)); } }
      s.position.set(...p); s.rotation.z = u * TAU * 8 + i; hide(s, S(t0, t0 + 0.03, t) * (1 - S(t0 + 0.38, t0 + 0.43, t)));
    });
    const s = plant, foot = [0.0, L(0.3, 0.0, s), 0.15];
    place(sp, [L(0.45, 0.0, s), L(by - 0.45, 0.18, s), 0.15], foot); spt.position.set(foot[0], foot[1] + 0.02, foot[2]); hide(spt, plant); sp.scale.x = sp.scale.z = max(0.001, S(0, 0.2, plant));
    rings.forEach((r, i) => { const k = ((u - 0.66) * 7 - i * 0.5); const on = k > 0 ? k % 1 : 0, live = 1 - S(0.86, 0.94, u); r.position.set(0, 0.03, 0.15); hide(r, live * S(0, 0.15, on) * (1 - S(0.8, 1, on)) * (0.4 + 2 * on)); });
    stilts.forEach((l) => { const tx = bxp + l.k * 0.24 + 0.04 * l.k * load; place(l.a, [bxp + l.k * 0.22, by - 0.44, 0.02], [tx, 0.07, 0.08]); l.f.position.set(tx, 0.052, 0.08); });
    hide(crack, broken); glint.forEach((g) => hide(g, 1 - broken));
    const fs = (1 + 0.05 * sin(u * TAU * 17)) * (1 - 0.45 * broken); fl.scale.set(fs, fs * (1 + 0.06 * br + 0.25 * load), fs); fl.position.y = -0.14 - 0.08 * broken;
    tint(flame, FIRE, ZAP, max(load * 0.5, hit)); tint(tip, FIRE, ZAP, max(load * 0.5, hit));
    const lid = blink(u, 9, 0.05, 0.53, 0.96) * (1 - 0.5 * broken);
    const watch = max(env(u, 0.09, 0.14, 0.34, 0.37), env(u, 0.56, 0.62, 0.86, 0.9)), relief = env(u, 0.84, 0.9, 0.95, 0.99);
    eyes.forEach((e) => { e.e.scale.set(1 + 0.25 * load, (1 + 0.25 * load) * lid * (1 - 0.7 * relief), 1); e.look(-watch, watch * L(0.4, -0.7, second) - broken * 0.6); });
  } };
}
function top4() {
  const { G, R } = stage();
  const GL = '#b7f7d0', ACID = '#2fd46a', ACID2 = '#168a46', ROD = '#e6e9f5', SI = '#8b86b8', SI2 = '#b9b4e0', CUT = '#45ff86';
  const TOP = 0.62, SL = 1.414;                              // block's top; rise per unit across (54.7 degrees)
  const rock = add(R, new THREE.BufferGeometry(), SI), rim = add(R, new THREE.BufferGeometry(), CUT);
  const T = grp(R), Spin = grp(T);
  const H = 0.78, HW = H / SL, r4 = HW * Math.SQRT2;
  const cone = (a, b, h, c, y) => { const o = add(Spin, new THREE.CylinderGeometry(a * Math.SQRT2, b * Math.SQRT2 + 0.001, h, 4, 1), c, 0, y, 0); o.rotation.y = Math.PI / 4; return o; };
  cone(HW * 0.6, 0, H * 0.6, ACID, H * 0.3); cone(HW, HW * 0.6, H * 0.4, GL, H * 0.8);
  for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) rod(Spin, ACID2, [0, 0, 0], [a * HW, H, b * HW], 0.022);
  for (const k of [-1, 1]) { rod(Spin, ACID2, [-HW, H, k * HW], [HW, H, k * HW], 0.035); rod(Spin, ACID2, [k * HW, H, -HW], [k * HW, H, HW], 0.035); }
  const neck = rod(T, ROD, [0, H, 0], [0, H + 0.34, 0], 0.055);
  const E = grp(T, 0, H + 0.45, 0); ball(E, ACID, 0.19, 0, 0, 0); const q = ball(E, INK, 0.085, 0, 0, 0.17); ball(E, PALE, 0.03, -0.04, 0.05, 0.245);
  const lid = bx(E, ACID2, 0.3, 0.05, 0.05, 0, 0.14, 0.14);
  const slosh = bx(Spin, ACID2, HW * 1.5, 0.07, HW * 1.5, 0, H * 0.82, 0); slosh.scale.set(0.99, 1, 0.99);
  const fizz = [...Array(7)].map((_, i) => free(ball(R, i % 2 ? CUT : PALE, 0.055, 0, 0, 0)));
  const marks = [0, 1].map(() => { const g = free(grp(R, 0, 0, 0.34)), t = torus(g, '#ffe14a', 0.3, 0.06); t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.3, 0.06, 8, 20, 1.231); t.rotation.z = 0.955; return g; });
  const same = free(grp(R, -0.04, 0.24, 0.34)); for (const y of [-0.1, 0.1]) bx(same, '#ffe14a', 0.4, 0.11, 0.06, 0, y, 0);
  return { G, tick(u) {
    // two holes: a narrow one on the left, then, leaning hard to drill it askew, a wider one on the right: same slopes
    const d1 = 0.34 * S(0.2, 0.33, u), d2 = 0.5 * S(0.63, 0.77, u), heal = S(0.93, 0.99, u);
    const a = -0.6, b = 0.55, D1 = d1 * (1 - heal), D2 = d2 * (1 - heal);
    const notch = (c, d) => (d > 0.002 ? [[c - d / SL, TOP], [c, TOP - d], [c + d / SL, TOP]] : [[c - 0.002, TOP], [c, TOP - 0.001], [c + 0.002, TOP]]);
    reshape(rock, 0.56, [[-1.25, 0], [1.25, 0], [1.25, TOP], ...notch(b, D2).reverse(), ...notch(a, D1).reverse(), [-1.25, TOP]]);
    const lip = [...notch(a, D1), ...notch(b, D2)]; reshape(rim, 0.04, [[-1.25, TOP], ...lip, [1.25, TOP], [1.25, TOP - 0.05], ...lip.map(([x, y]) => [x, y - 0.05]).reverse(), [-1.25, TOP - 0.05]]); rim.position.z = 0.29;
    hide(marks[0], env(u, 0.37, 0.41, 0.93, 0.96) * (1 + 0.3 * bump(u, 0.82, 0.88))); marks[0].position.set(a, TOP - D1, 0.34);
    hide(marks[1], env(u, 0.79, 0.83, 0.93, 0.96) * (1 + 0.3 * bump(u, 0.82, 0.88))); marks[1].position.set(b, TOP - D2, 0.34);
    hide(same, env(u, 0.83, 0.86, 0.93, 0.96) * (1 + 0.3 * bump(u, 0.83, 0.88)));
    const br = sin(u * TAU * 6), over = 0.82 + 0.04 * br;
    // position: hover, sight, plunge, lift, peer, lean over to the other side, sight tilted, plunge, lift, sag
    const x = L(L(a, b, S(0.45, 0.55, u)), a, S(0.86, 0.98, u));
    const p1 = env(u, 0.2, 0.33, 0.36, 0.43), p2 = env(u, 0.63, 0.77, 0.8, 0.86);
    const wind = bump(u, 0.13, 0.21) + bump(u, 0.56, 0.64);
    const y = over + 0.2 * wind + 0.14 * bump(u, 0.45, 0.55) - (over - (TOP - 0.34)) * p1 - (over - (TOP - 0.5)) * p2;
    const tiltAim = env(u, 0.05, 0.1, 0.13, 0.2) * -0.35 + env(u, 0.5, 0.55, 0.59, 0.64) * 0.62;
    const sag = env(u, 0.82, 0.86, 0.9, 0.96);
    T.position.set(x, y, 0.02 + 0.3 * (p1 + p2)); T.rotation.z = tiltAim + 0.04 * sin(u * TAU * 3) * (1 - p1 - p2) - 0.12 * sag;
    T.position.z = 0.02;
    // spins in the air, always a whole number of turns so its faces are square to the hole when it goes in
    const spin = 4 * S(0.02, 0.2, u) + 2 * S(0.33, 0.45, u) + 5 * S(0.45, 0.63, u) + 3 * S(0.77, 0.9, u) + 2 * S(0.9, 1, u);
    Spin.rotation.y = spin * TAU / 2;
    slosh.rotation.z = 0.12 * sin(u * TAU * 7);
    const peer = env(u, 0.39, 0.43, 0.47, 0.5) + sag;
    q.position.set(0.09 * sin(u * TAU * 2) * (1 - peer), -0.11 * peer - 0.08 * (wind > 0.1 ? 0.7 : 0), 0.17 - 0.02 * peer);
    E.scale.setScalar(1 + 0.12 * peer - 0.12 * sag); E.rotation.z = -T.rotation.z * 0.5;
    lid.position.y = 0.14 - 0.14 * (1 - blink(u, 8, 0.1, 0.52)) - 0.06 * sag; lid.rotation.z = 0.35 * (env(u, 0.55, 0.6, 0.76, 0.8));
    const eat = env(u, 0.22, 0.25, 0.33, 0.37) + env(u, 0.65, 0.68, 0.77, 0.81), at = u < 0.5 ? a : b;
    fizz.forEach((f, i) => { const t = (u * 16 + i / 7) % 1; f.position.set(at + (i - 3) * 0.13 * (0.4 + t), TOP + 0.45 * sin(Math.PI * t * 0.8), 0.36); hide(f, eat * S(0, 0.2, t) * (1 - S(0.6, 1, t))); });
  } };
}
export { pane, top4 };
