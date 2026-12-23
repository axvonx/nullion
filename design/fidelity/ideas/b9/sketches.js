// Set b9: transistors, silicon lattice, band gap, Landauer limit. Designed in screen terms: every model's root is turned to the
// camera, so x is right on screen, y up, z toward the viewer.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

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

// ---- transistors: a corked jug that loses its charge sideways through its own walls, faster than it can plug the places
function jug() {
  const { G, R } = stage();
  const SK = '#e0894a', SK2 = '#a2542a', CORK = '#d8b98a', CORK2 = '#8d6a44', GLASS = '#1d2458', Q = '#4fc3ff', Q2 = '#e4f8ff', BRASS = '#cfd6e6', MITT = '#fff0d0';
  const glow = (o) => { own(o); o.material.emissive.set('#2f7fb0'); return o; };
  rod(R, SK2, [0, 0, 0], [0, 0.13, 0], 0.54, 0.46);                                 // flat on its base: nothing under it
  const B = grp(R, 0, 0.1, 0);
  ball(B, SK, 0.66, 0, 0.58, 0, 1, 0.98, 0.8);
  rod(B, SK, [0, 1.14, 0], [0, 1.38, 0], 0.22, 0.18); torus(B, SK2, 0.2, 0.05, 0, 1.38, 0).rotation.x = Math.PI / 2;
  // the glass belly: a porthole with the charge in it
  rod(B, GLASS, [0, 0.45, 0.3], [0, 0.45, 0.54], 0.42, 0.42); torus(B, BRASS, 0.43, 0.06, 0, 0.45, 0.54); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(B, '#6b7388', 0.028, 0.43 * cos(a), 0.45 + 0.43 * sin(a), 0.6); }
  const glint = bx(B, '#8fa4e8', 0.035, 0.24, 0.01, -0.22, 0.66, 0.66); glint.rotation.z = -0.7;
  const cells = []; for (let r = 0; r < 5; r++) { const y = -0.27 + r * 0.14, w = Math.sqrt(max(0, 0.37 * 0.37 - y * y)), n = Math.max(1, Math.floor(w * 2 / 0.155)); for (let i = 0; i < n; i++) cells.push([(i - (n - 1) / 2) * 0.155 + (r % 2 ? 0.02 : -0.02), 0.45 + y, (i * 7 + r * 3) % 11]); }
  const inside = cells.map(([x, y], i) => free(glow(ball(B, (i % 3) ? Q : Q2, 0.072, x, y, 0.575))));   // loose charge, not parts
  const order = cells.map((c, i) => i).sort((a, b) => cells[b][1] - cells[a][1] || cells[a][2] - cells[b][2]);   // the top ones go first
  const eyes = [-1, 1].map((k) => eye(B, k * 0.15, 1.05, 0.43, 0.115));
  const brows = [-1, 1].map((k) => bx(B, INK, 0.2, 0.045, 0.04, k * 0.19, 1.2, 0.47));
  const cork = grp(B); rod(cork, CORK, [0, -0.14, 0], [0, 0.14, 0], 0.15, 0.2); rod(cork, CORK2, [0, 0.14, 0], [0, 0.19, 0], 0.2, 0.2);
  const arms = [-1, 1].map((k) => ({ k, a: link(B, SK2, 0.065), b: link(B, SK2, 0.065), el: ball(B, SK2, 0.075, 0, 0, 0), sh: ball(B, SK2, 0.09, k * 0.6, 0.55, 0), fist: ball(B, MITT, 0.15, 0, 0, 0) }));
  // the places it leaks from: high on each shoulder, then lower down each side
  const SPOT = { A: [-0.6, 0.79, 0.28], B: [0.6, 0.79, 0.28], C: [-0.62, 0.32, 0.26], D: [0.62, 0.32, 0.26] };
  const OUT = [['A', 0.12], ['A', 0.19], ['B', 0.27], ['B', 0.32], ['B', 0.37], ['C', 0.43], ['D', 0.47], ['C', 0.52], ['D', 0.56], ['C', 0.6], ['D', 0.635], ['C', 0.665], ['D', 0.69], ['C', 0.715], ['D', 0.74], ['A', 0.775], ['B', 0.795], ['A', 0.815], ['B', 0.835]];
  const holes = Object.values(SPOT).map(([x, y, z]) => { const g = free(grp(B, x * 0.95, y, z + 0.02)); for (const a of [0.3, 1.5, 2.6]) { const r = rod(g, '#3a1d10', [-0.11 * cos(a), -0.11 * sin(a), 0], [0.11 * cos(a), 0.11 * sin(a), 0], 0.022, 0.006); } return g; });
  const loose = OUT.map((_, i) => { const o = free(glow(ball(R, i % 2 ? Q : Q2, 0.092, 0, 0, 0))); return o; });
  const pops = OUT.map(() => { const g = free(grp(R)); for (const a of [-0.7, 0, 0.7]) rod(g, '#ffffff', [0.13 * cos(a), 0.13 * sin(a), 0], [0.26 * cos(a), 0.26 * sin(a), 0], 0.022, 0.008); return g; });
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const ram = env(u, 0.015, 0.045, 0.065, 0.095), proud = env(u, 0.07, 0.09, 0.11, 0.13);
    const handA = S(0.19, 0.235, u) * (1 - S(0.755, 0.8, u)), handB = S(0.355, 0.4, u) * (1 - S(0.755, 0.8, u));
    const sag = env(u, 0.79, 0.85, 0.91, 0.96), panic = env(u, 0.42, 0.48, 0.74, 0.79);
    B.position.y = 0.1 - 0.035 * ram - 0.03 * sag; B.scale.set(1 + 0.05 * ram + 0.03 * sag, 1 - 0.05 * ram - 0.04 * sag + 0.012 * br, 1);
    B.rotation.z = 0.02 * sin(u * TAU * 2) + 0.035 * panic * sin(u * TAU * 22);
    const cy = 1.56 - 0.17 * S(0.04, 0.065, u) + 0.17 * S(0.93, 0.99, u); cork.position.y = cy;
    arms.forEach((m) => {
      const mine = m.k < 0 ? handA : handB, at = SPOT[m.k < 0 ? 'A' : 'B'];
      const up = env(u, 0, 0.035, 0.085, 0.13);
      const rest = [m.k * 0.93, 0.22 + 0.025 * br - 0.08 * sag, 0.26], top = [m.k * 0.14, cy + 0.27 - 0.05 * ram, 0.04], on = [at[0] * 1.03, at[1], at[2] + 0.08];
      let h = rest.map((v, i) => L(v, top[i], up)); h = h.map((v, i) => L(v, on[i], mine));
      h[0] += m.k * 0.22 * sin(Math.PI * mine); h[1] += 0.12 * sin(Math.PI * mine);
      const el = [m.k * L(L(1.02, 0.72, up), 1.04, mine), L(L(0.55, 1.45, up), 0.62, mine), 0.08];
      place(m.a, [m.k * 0.6, 0.55, 0], el); place(m.b, el, h); m.el.position.set(...el); m.fist.position.set(...h);
    });
    // eyes follow the newest bead to get out
    let lx = 0, ly = 0, latest = -1; OUT.forEach(([k, t]) => { if (u >= t && t > latest) latest = t; });
    OUT.forEach(([k, t]) => { const w = env(u, t - 0.005, t + 0.02, t + 0.05, t + 0.08); lx += w * Math.sign(SPOT[k][0]); ly += w * (SPOT[k][1] > 0.8 ? 0.2 : -0.6); });
    const down = sag;
    eyes.forEach((e) => { e.e.scale.set(1 + 0.12 * panic, (1 + 0.12 * panic) * blink(u, 9, 0.1, 0.9) * (1 - 0.35 * sag), 1); e.look(max(-1, min(1, lx)) * (1 - down), max(-1, min(1, ly)) * (1 - down) - down); });
    brows.forEach((b, i) => { const k = i ? 1 : -1; const worry = max(panic, sag, env(u, 0.14, 0.17, 0.75, 0.8) * 0.7); b.rotation.z = -k * 0.38 * worry + k * 0.12 * proud; b.position.y = 1.21 + 0.04 * worry; });
    holes.forEach((h, i) => { const key = 'ABCD'[i]; const first = OUT.find((o) => o[0] === key)[1]; hide(h, S(first - 0.02, first, u) * (1 - S(0.9, 0.95, u))); });
    loose.forEach((o, i) => {
      const [k, t] = OUT[i], at = SPOT[k], side = Math.sign(at[0]), d = (u - t) / 0.15;
      const go = min(1, max(0, d)), fly = min(1, go / 0.55), roll = max(0, (go - 0.55) / 0.45);
      const x = at[0] + side * (0.46 * fly + 0.3 * roll) + side * 0.06 * S(0, 0.08, go);
      const y = fly < 1 ? L(at[1] + 0.1, 0.09, fly * fly) + 0.2 * sin(Math.PI * fly) : 0.09 + 0.1 * Math.abs(sin(Math.PI * roll * 2)) * (1 - roll);
      o.position.set(x, y, at[2] + 0.12 + 0.12 * (i % 3) * fly);
      hide(o, S(0, 0.1, d) * (1 - S(0.8, 1, d)));
      const p = pops[i]; p.position.set(at[0] * 1.04, at[1] + 0.1, at[2] + 0.1); p.rotation.y = side < 0 ? Math.PI : 0; hide(p, env(d, 0, 0.08, 0.14, 0.34) * 1.1);
    });
    // every bead that gets out is one fewer inside; new charge comes in as the loop closes
    order.forEach((c, n) => { const gone = n < OUT.length ? S(OUT[n][1] - 0.02, OUT[n][1] + 0.015, u) : 0, back = S(0.9 + 0.003 * (OUT.length - n), 0.94 + 0.003 * (OUT.length - n), u); const o = inside[c]; hide(o, 1 - gone * (1 - back)); o.position.x = cells[c][0] + 0.008 * sin(u * TAU * 11 + c); o.position.y = cells[c][1] + 0.008 * sin(u * TAU * 9 + c * 2.1); });
  } };
}
sketch('cm-leak-cmos', jug, 1.32, 1.0, 0, 9);

// ---- transistors: a little lantern whose long wire tail soaks up sparks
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
  return { G, tick(u) {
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
sketch('cm-antenna-cmos', pane, 1.25, 0.95, 0, 9);

// ---- transistors: a walking tower block that cannot keep all its windows lit
function block() {
  const { G, R } = stage();
  const WALL = '#8fa3c8', TRIM = '#d8deee', HOT = '#ff4b3e', DARK = '#242a44', LIT = '#ffe45c';
  const legs = [-1, 1].map((k) => { const g = grp(R, k * 0.3, 0, 0); const a = link(R, '#b4603c', 0.13); const foot = bx(g, '#7c3f28', 0.36, 0.11, 0.4, 0.03 * k, 0.055, 0.04); return { k, g, a }; });
  const B = grp(R);
  const wall = own(bx(B, WALL, 1.14, 1.2, 0.56, 0, 0.6, 0));
  bx(B, TRIM, 1.24, 0.1, 0.66, 0, 1.23, 0); bx(B, TRIM, 1.2, 0.09, 0.62, 0, 0.02, 0);
  const flap = grp(B, -0.5, 1.29, 0); bx(flap, TRIM, 0.44, 0.06, 0.4, 0.22, 0.02, 0);
  rod(B, TRIM, [0.36, 1.26, 0], [0.36, 1.82, 0], 0.085, 0.085); ball(B, TRIM, 0.085, 0.36, 1.82, 0); ball(B, HOT, 0.14, 0.36, 1.36, 0.02);
  const merc = bx(B, HOT, 0.075, 1, 0.04, 0.36, 1.45, 0.09);
  const W = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = (c - 1) * 0.35, y = 0.94 - r * 0.35; bx(B, TRIM, 0.3, 0.3, 0.04, x, y, 0.28);
    const glass = own(bx(B, DARK, 0.25, 0.25, 0.04, x, y, 0.295));
    const open = grp(B, x, y, 0.33); ball(open, PALE, 0.092, 0, 0, -0.02, 1, 1, 0.5); const q = ball(open, INK, 0.048, 0, 0, 0.03, 1, 1, 0.6);
    const lash = bx(B, TRIM, 0.19, 0.03, 0.02, x, y - 0.02, 0.32);
    W.push({ glass, open, q, lash });
  }
  const steam = [0, 1, 2, 3, 4, 5].map((i) => free(ball(R, '#f2f4ff', 0.13, 0, 0, 0)));
  // window index, when it opens, when it shuts
  const PLAN = { 0: [0.08, 0.66], 5: [0.19, 0.96], 7: [0.3, 0.98], 2: [0.44, 0.94] };
  return { G, tick(u) {
    const heat = S(0.44, 0.56, u) * (1 - S(0.67, 0.8, u)), walk = env(u, 0.82, 0.86, 0.96, 1), br = sin(u * TAU * 6);
    const shake = heat * sin(u * TAU * 70), sigh = bump(u, 0.72, 0.84);
    const hop = [0, 1].map((i) => walk * max(0, sin(u * TAU * 12 + i * Math.PI)));
    const y = 0.33 + 0.012 * br - 0.05 * sigh + 0.05 * heat + 0.03 * (hop[0] + hop[1]);
    B.position.set(0.03 * shake, y, 0); B.rotation.z = 0.02 * shake + 0.05 * sin(u * TAU * 12) * walk + 0.015 * sin(u * TAU * 2);
    B.scale.set(1 + 0.07 * heat + 0.04 * sigh, 1 + 0.015 * br - 0.06 * sigh, 1 + 0.05 * heat);
    legs.forEach((l, i) => { l.g.position.y = 0.16 * hop[i]; place(l.a, [l.k * 0.3, y + 0.02, 0], [l.k * 0.3, 0.09 + 0.16 * hop[i], 0]); });
    tint(wall, WALL, HOT, heat);
    const lv = 0.15 + 0.1 * S(0.08, 0.14, u) + 0.1 * S(0.19, 0.25, u) + 0.1 * S(0.3, 0.36, u) + 0.33 * S(0.44, 0.54, u) - 0.48 * S(0.68, 0.82, u) - 0.15 * S(0.95, 0.99, u);
    const h = 0.04 + 0.44 * min(0.8, lv) / 0.8; merc.scale.y = h; merc.position.y = 1.36 + h / 2;
    flap.rotation.z = heat * (0.5 + 0.4 * sin(u * TAU * 40)) + 0.25 * bump(u, 0.37, 0.43);
    const glance = env(u, 0.36, 0.4, 0.43, 0.45), worry = env(u, 0.55, 0.59, 0.64, 0.68);
    W.forEach((w, i) => {
      const p = PLAN[i], on = p ? S(p[0], p[0] + 0.04, u) * (1 - S(p[1], p[1] + 0.035, u)) : 0;
      tint(w.glass, DARK, LIT, on); w.open.scale.set(max(0.001, S(0, 0.5, on)), max(0.001, on * blink(u, 9, 0.16, 0.4, 0.89)), 1); hide(w.lash, 1 - on);
      w.q.position.x = 0.035 * (glance + 0.6 * sin(u * TAU * 3) * (1 - glance)) - (i === 0 ? 0 : 0.03 * worry); w.q.position.y = 0.038 * glance - (i !== 0 ? 0 : 0.035 * worry);
    });
    steam.forEach((s, i) => { const t = (u * 14 + i / 6) % 1; s.position.set((i % 2 ? -0.28 : -0.02) - 0.12 * t * (i % 3), y + 1.33 + 0.55 * t, 0.05); hide(s, heat * S(0, 0.2, t) * (1 - S(0.7, 1, t)) * (0.7 + t)); });
  } };
}
sketch('cm-darkblock-cmos', block, 1.4, 1.12, 0, 9);

// ---- silicon lattice: a deliberately lumpy stencil whose print comes out square
function stencil() {
  const { G, R } = stage();
  const GOLD = '#f2b53a', GOLD2 = '#b3761c', BOARD = '#171230', EDGE = '#6b5aa8', LIGHT = '#fff6a8';
  const board = grp(R, 0.88, 0.92, 0.0); bx(board, BOARD, 0.9, 0.9, 0.08, 0, 0, -0.06); for (const [w, h, x, y] of [[0.98, 0.07, 0, 0.46], [0.98, 0.07, 0, -0.46], [0.07, 0.98, 0.46, 0], [0.07, 0.98, -0.46, 0]]) bx(board, EDGE, w, h, 0.14, x, y, -0.04);
  rod(board, EDGE, [0, -0.46, -0.06], [0, -0.92, -0.06], 0.05); bx(board, EDGE, 0.5, 0.07, 0.3, 0, -0.885, -0.06);
  const want = grp(board, 0, 0, 0.0); for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { bx(want, '#8f80d0', 0.14, 0.025, 0.02, x * 0.24, y * 0.3, 0); bx(want, '#8f80d0', 0.025, 0.14, 0.02, x * 0.3, y * 0.24, 0); }
  const print = own(add(board, new THREE.BufferGeometry(), LIGHT, 0, 0, 0.0));
  const F = grp(R, -0.24, 0.98, 0.05);
  const body = add(F, new THREE.BufferGeometry(), GOLD);
  const ears = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => ({ x, y, g: ball(F, GOLD, 0.14, 0, 0, 0), h: ball(F, GOLD2, 0.06, 0, 0, 0.1) }));
  const legs = [-1, 1].map((k) => ({ k, a: link(R, GOLD2, 0.055), f: ball(R, GOLD2, 0.11, -0.24 + k * 0.46, 0.06, 0.1, 1.4, 0.55, 1.1) }));
  const st = [0, 1, 2].map(() => link(R, GOLD2, 0.04)), knee = [ball(R, GOLD2, 0.055, 0, 0, 0), ball(R, GOLD2, 0.055, 0, 0, 0)];
  const lamp = grp(R); rod(lamp, '#cfd4e6', [-0.16, 0, 0], [0.1, 0, 0], 0.1, 0.19); const lens = ball(lamp, LIGHT, 0.14, 0.1, 0, 0, 0.45, 1, 1); ball(lamp, INK, 0.065, 0.165, 0, 0, 0.5, 1, 1);
  const rays = [link(R, LIGHT, 0.016), link(R, LIGHT, 0.016)]; rays.forEach(free);
  const out = [link(R, LIGHT, 0.013), link(R, LIGHT, 0.013)]; out.forEach(free);
  return { G, tick(u) {
    const k = S(0.5, 0.57, u) * (1 - S(0.9, 0.97, u));            // corrections grown
    const wob = bump(u, 0.55, 0.63), sad = env(u, 0.2, 0.27, 0.37, 0.43), think = env(u, 0.36, 0.42, 0.48, 0.52), joy = env(u, 0.62, 0.67, 0.85, 0.9);
    const br = sin(u * TAU * 4), jig = joy * Math.abs(sin(u * TAU * 16));
    const fy = 0.98 + 0.015 * br - 0.07 * sad + 0.08 * jig + 0.06 * bump(u, 0.48, 0.54) - 0.08 * bump(u, 0.45, 0.5);
    F.position.set(-0.24, fy, 0.05); F.rotation.z = -0.1 * sad + 0.07 * joy * sin(u * TAU * 8) + 0.03 * sin(u * TAU * 2); F.scale.setScalar(1 + 0.07 * sin(Math.PI * wob));
    // the hole: a plain square, then little square serifs pushed into every corner
    const h = 0.19, e = 0.01 + 0.15 * k, t = 0.012 + 0.095 * k;
    const hole = [[-h, -h - 0], [-h, -h - e + 0.01], [-h + t, -h - e + 0.01], [-h + t, -h], [h - t, -h], [h - t, -h - e], [h, -h - e], [h, -h], [h + e, -h], [h + e, -h + t], [h, -h + t], [h, h - t], [h + e, h - t], [h + e, h], [h, h], [h, h + e], [h - t, h + e], [h - t, h], [-h + t, h], [-h + t, h + e], [-h, h + e], [-h, h], [-h - e, h], [-h - e, h - t], [-h, h - t], [-h, -h + t], [-h - e, -h + t], [-h - e, -h]];
    const bite = [[-0.44, -0.44], [0.44, -0.44], [0.44, -0.12], [0.33, 0.0], [0.44, 0.12], [0.44, 0.44], [-0.44, 0.44]];
    reshape(body, 0.16, bite, hole);
    ears.forEach((a, i) => { const r = 0.44 + 0.02 * sin(u * TAU * 3 + i); a.g.position.set(a.x * r, a.y * r, 0); a.h.position.set(a.x * r, a.y * r, 0.11); a.g.scale.setScalar(1 + 0.25 * sin(Math.PI * wob)); });
    // the print: round blob to sharp square
    const n = 64, pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, c = cos(a), s = sin(a), sq = 0.3 / max(Math.abs(c), Math.abs(s)), rd = 0.25 + 0.035 * sin(a * 3 + u * TAU * 5) + 0.02 * sin(a * 5 - u * TAU * 3); const r = L(rd, sq, k); pts.push([c * r, s * r]); }
    reshape(print, 0.03, pts);
    legs.forEach((l) => { VB.set(l.k * 0.43, -0.43, 0).applyEuler(F.rotation).multiplyScalar(F.scale.x).add(F.position); place(l.a, VB.toArray(), [-0.24 + l.k * 0.46, 0.08, 0.1]); });
    // lamp on a jointed stalk behind: peeks through the hole, then leans round to see the print
    const peek = env(u, 0.12, 0.2, 0.3, 0.36) * 0 + env(u, 0.22, 0.29, 0.39, 0.45) + env(u, 0.66, 0.72, 0.84, 0.9);
    const lx = L(-1.06, -0.55, peek), ly = L(1.36, 1.78, peek) + 0.03 * br - 0.1 * sad + 0.07 * jig, lz = -0.3;
    lamp.position.set(lx, ly, lz);
    const tx = L(-0.24, 0.88, peek), ty = L(fy, 0.92, peek);
    lamp.rotation.z = Math.atan2(ty - ly, tx - lx) + 0.25 * bump(u, 0.42, 0.47) - 0.25 * bump(u, 0.45, 0.52); lamp.rotation.y = -0.2 * (1 - peek);
    const root = [-0.62, fy - 0.24, -0.06], k1 = [-1.12, fy - 0.02, -0.2], k2 = [-1.22, ly - 0.14, -0.28], end = [lx - 0.13 * cos(lamp.rotation.z), ly - 0.13 * sin(lamp.rotation.z), lz];
    place(st[0], root, k1); place(st[1], k1, k2); place(st[2], k2, end); knee[0].position.set(...k1); knee[1].position.set(...k2);
    const src = [lx + 0.15 * cos(lamp.rotation.z), ly + 0.15 * sin(lamp.rotation.z), lz + 0.04], on = 1 - peek;
    rays.forEach((r, i) => { place(r, src, [-0.3, fy + (i ? 0.14 : -0.14), 0.05]); r.scale.x = r.scale.z = max(0.001, on); });
    out.forEach((r, i) => { place(r, [-0.14, fy + (i ? 0.14 : -0.14), 0.1], [0.88 - 0.3, 0.92 + (i ? 0.3 : -0.3) * L(0.8, 1, k), 0.06]); r.scale.x = r.scale.z = max(0.001, on); });
  } };
}
sketch('li-opc-litho', stencil, 1.2, 1.0, 0, 9);

// ---- silicon lattice: a silver tin drop that is flattened, burst into violet light and caught by two dish mirrors
function drop() {
  const { G, R } = stage();
  const SIL = '#dce6f2', TIN = '#8a97ad', VIO = '#c05cff', VIO2 = '#f1d4ff', MIR = '#7ff0ff', BACK = '#8f7ae0';
  const dishes = [-1, 1].map((k) => {
    const g = grp(R, k * 0.88, 0.95, -0.05); const d = free(grp(g));
    const cup = add(d, new THREE.SphereGeometry(0.62, 20, 12, 0, TAU, 0, 0.78), BACK, 0, 0.62, 0); cup.rotation.x = Math.PI;
    const inner = add(d, new THREE.SphereGeometry(0.585, 20, 12, 0, TAU, 0, 0.74), MIR, 0, 0.6, 0); inner.rotation.x = Math.PI;
    const leg = [link(R, BACK, 0.05), link(R, BACK, 0.05)], foot = [ball(R, BACK, 0.09, 0, 0.05, 0.22, 1.3, 0.6, 1), ball(R, BACK, 0.09, 0, 0.05, -0.22, 1.3, 0.6, 1)];
    return { k, g, d, leg, foot };
  });
  const D = grp(R); const skin = own(ball(D, SIL, 0.36, 0, 0, 0));
  const shine = ball(D, '#ffffff', 0.075, -0.17, 0.19, 0.28);
  const eyes = [-1, 1].map((k) => eye(D, k * 0.13, 0.02, 0.33, 0.092));
  const hat = grp(R); rod(hat, TIN, [0, 0, 0], [0, 0.07, 0], 0.22, 0.22); rod(hat, TIN, [0, 0.07, 0], [0, 0.27, 0], 0.13, 0.08); rod(hat, '#5d6880', [0, 0.27, 0], [0, 0.34, 0], 0.1, 0.1);
  const gun = grp(R, -0.55, 0, 0.45); bx(gun, TIN, 0.34, 0.18, 0.22, 0, 0.09, 0); const nozzle = grp(gun, 0.05, 0.22, 0); rod(nozzle, '#5d6880', [-0.14, 0, 0], [0.18, 0, 0], 0.08, 0.06);
  const beam = free(link(R, '#ff5a4a', 0.04));
  const star = free(grp(R)); const core = ball(star, VIO2, 0.24, 0, 0, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, l = i % 2 ? 0.42 : 0.62; rod(star, VIO, [cos(a) * 0.15, sin(a) * 0.15, 0], [cos(a) * l, sin(a) * l, 0], 0.085, 0.004); }
  const beams = [-1, 1].map(() => [free(link(R, VIO, 0.05)), free(link(R, VIO, 0.07))]);
  const plate = bx(R, BACK, 0.66, 0.1, 0.4, 0.1, 0.05, 0.05); const mark = own(bx(R, BACK, 0.4, 0.03, 0.26, 0.1, 0.11, 0.05)); const glow = free(ball(R, VIO2, 0.2, 0.1, 0.13, 0.05, 1.5, 0.4, 1));
  return { G, tick(u) {
    const born = S(0.02, 0.18, u), fall = S(0.22, 0.34, u), flat = S(0.455, 0.49, u) * (1 - S(0.6, 0.63, u)), burst = S(0.6, 0.66, u), gone = S(0.6, 0.64, u), fade = S(0.78, 0.88, u);
    const br = sin(u * TAU * 8), y = L(1.46, 1.0, fall * fall) + 0.02 * br - 0.05 * bump(u, 0.34, 0.4);
    const stretch = sin(Math.PI * fall) * 0.2 - 0.18 * bump(u, 0.33, 0.39) + 0.05 * br;
    const sz = born * (1 - gone);
    D.position.set(0, y, 0); D.scale.set(max(0.001, sz * (1 - stretch * 0.5) * (1 + 0.75 * flat)), max(0.001, sz * (1 + stretch) * (1 - 0.72 * flat)), max(0.001, sz * (1 - 0.3 * flat)));
    D.rotation.z = 0.08 * sin(u * TAU * 3) - 0.2 * flat;
    tint(skin, SIL, VIO2, S(0.54, 0.6, u));
    hide(shine, 1 - flat); shine.position.x = -0.17 + 0.06 * sin(u * TAU * 2);
    const wary = env(u, 0.36, 0.4, 0.44, 0.46), lid = blink(u, 8, 0.1, 0.28);
    eyes.forEach((e) => { e.e.scale.set(1 + 0.3 * flat, max(0.05, lid * (1 + 0.3 * wary + 0.3 * flat)), 1); e.look(-wary, -wary * 0.9 - 0.3 * flat); });
    // the hat rides the drop, is thrown up by the burst, and drops onto the next one
    const fly = S(0.6, 0.72, u), back = S(0.93, 1, u), top = y + 0.33 * D.scale.y;
    const topNew = 1.46 + 0.02 * br + 0.33 * born;
    let hx = 0.55 * sin(Math.PI * fly * 0.5), hy = L(top, 1.82, sin(Math.PI * fly * 0.5));
    if (u > 0.6) { hx = L(0.55, 0.55, 1) * sin(Math.PI * fly * 0.5) * (1 - S(0.86, 0.98, u)); hy = L(top, 1.72 + 0.03 * br, sin(Math.PI * fly * 0.5)); hy = L(hy, 1.46 + 0.02 * br + 0.01, S(0.86, 0.98, u)); }
    if (u < 0.2) hy = L(1.47, topNew - 0.01, born);
    hat.position.set(hx, hy, 0); hat.rotation.z = -fly * (1 - S(0.86, 0.98, u)) * 0.7 + 0.1 * flat; free(hat);
    // the gun: a light tap, then the big one
    const tap = env(u, 0.44, 0.455, 0.47, 0.49), big = env(u, 0.57, 0.59, 0.62, 0.65);
    nozzle.rotation.z = Math.atan2(1.0 - 0.22, 0.55) ; nozzle.position.set(0.05 - 0.06 * (tap + 2 * big), 0.22, 0);
    const w = max(0.001, tap * 0.7 + big * 2.2); place(beam, [-0.42, 0.42, 0.43], [-0.03, 0.97, 0.12]); beam.scale.x = beam.scale.z = w;
    const s = burst * (1 - fade); star.position.set(0, 1.0, 0); hide(star, s * (1 + 0.1 * sin(u * TAU * 30))); star.rotation.z = u * TAU * 2;
    const refl = env(u, 0.66, 0.71, 0.8, 0.86), lean = max(env(u, 0.18, 0.3, 0.4, 0.5) * 0.4, env(u, 0.62, 0.69, 0.82, 0.9));
    dishes.forEach((q, i) => {
      const gx = q.k * L(0.9, 0.86, lean), gy = 0.95 + 0.03 * sin(u * TAU * 2 + i * 2) + L(0.45, 0, max(S(0.2, 0.34, u) * (1 - S(0.9, 0.99, u)), 0));
      q.g.position.set(gx, gy - 0.1 * lean, -0.05);
      q.d.rotation.z = q.k * (Math.PI / 2) + q.k * (0.45 * lean - 0.25 * S(0.2, 0.34, u) * 0 ) + q.k * 0.05 * sin(u * TAU * 4);
      const hip = [gx - q.k * 0.05, gy - 0.1 * lean - 0.3, -0.05];
      [0.22, -0.22].forEach((z, j) => { const fx = q.k * (1.0 + 0.04 * j); place(q.leg[j], hip, [fx, 0.07, z]); q.foot[j].position.set(fx, 0.052, z); });
      place(beams[i][0], [0, 1.0, 0.1], [q.k * 0.78, gy - 0.1, 0.12]); beams[i][0].scale.x = beams[i][0].scale.z = max(0.001, refl);
      place(beams[i][1], [q.k * 0.78, gy - 0.1, 0.12], [0.1, 0.14, 0.1]); beams[i][1].scale.x = beams[i][1].scale.z = max(0.001, env(u, 0.69, 0.74, 0.8, 0.86));
    });
    const made = env(u, 0.73, 0.77, 0.95, 0.99); tint(mark, BACK, VIO2, made); hide(glow, env(u, 0.72, 0.76, 0.8, 0.88));
  } };
}
sketch('li-droplet-litho', drop, 1.2, 0.98, 0, 8);

// ---- silicon lattice: an upside-down glass pyramid that can only ever leave one shape of hole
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
  return { G, tick(u) {
    // two holes: a narrow one on the left, then, leaning hard to drill it askew, a wider one on the right: same slopes
    const d1 = 0.34 * S(0.2, 0.33, u), d2 = 0.5 * S(0.63, 0.77, u), heal = S(0.9, 0.98, u);
    const a = -0.6, b = 0.55, D1 = d1 * (1 - heal), D2 = d2 * (1 - heal);
    const notch = (c, d) => (d > 0.002 ? [[c - d / SL, TOP], [c, TOP - d], [c + d / SL, TOP]] : [[c - 0.002, TOP], [c, TOP - 0.001], [c + 0.002, TOP]]);
    reshape(rock, 0.56, [[-1.25, 0], [1.25, 0], [1.25, TOP], ...notch(b, D2).reverse(), ...notch(a, D1).reverse(), [-1.25, TOP]]);
    const lip = [...notch(a, D1), ...notch(b, D2)]; reshape(rim, 0.04, [[-1.25, TOP], ...lip, [1.25, TOP], [1.25, TOP - 0.05], ...lip.map(([x, y]) => [x, y - 0.05]).reverse(), [-1.25, TOP - 0.05]]); rim.position.z = 0.29;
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
sketch('li-etcher-litho', top4, 1.42, 1.14, 0, 8);

// ---- band gap: a lantern that can only fall straight, so it misses the ledge set to one side
function lantern() {
  const { G, R } = stage();
  const FR = '#f2c14e', FR2 = '#a8741f', ROCK = '#3c6ea8', ROCK2 = '#8fd0ff', FIRE = '#fff6b0', WAVE = '#7ff0ff', HEAT = '#ff8a4a';
  const high = grp(R); bx(high, ROCK, 0.62, 0.16, 0.5, -1.02, 1.12, 0); bx(high, ROCK2, 0.64, 0.05, 0.52, -1.02, 1.22, 0); bx(high, ROCK, 0.16, 1.1, 0.3, -1.24, 0.55, 0);
  bx(R, ROCK, 0.76, 0.16, 0.52, 0.72, 0.28, 0); bx(R, ROCK2, 0.78, 0.05, 0.54, 0.72, 0.38, 0); bx(R, ROCK, 0.16, 0.22, 0.3, 0.9, 0.11, 0);
  const B = grp(R);
  for (const x of [-0.24, 0.24]) for (const z of [-0.18, 0.18]) rod(B, FR, [x, 0.06, z], [x, 0.56, z], 0.04);
  bx(B, FR, 0.62, 0.1, 0.48, 0, 0.05, 0); bx(B, FR, 0.62, 0.09, 0.48, 0, 0.57, 0); rod(B, FR2, [0, 0.6, 0], [0, 0.76, 0], 0.26, 0.05);
  const vane = grp(B, 0, 0.76, 0); rod(vane, FR2, [0, 0, 0], [0, 0.14, 0], 0.03); const bl = [-1, 1].map((k) => { const g = grp(vane, 0, 0.14, 0); ball(g, FR, 0.17, k * 0.17, 0, 0, 1, 0.3, 0.6); return g; });
  const fl = grp(B, 0, 0.27, 0); const flame = own(ball(fl, FIRE, 0.19, 0, 0, 0, 1, 1.05, 0.9)); const tip = own(ball(fl, FIRE, 0.1, 0, 0.19, 0, 0.8, 1.4, 0.8));
  const eyes = [-1, 1].map((k) => eye(fl, k * 0.075, 0.02, 0.15, 0.062));
  const rays = free(grp(B, 0, 0.3, -0.25)); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; rod(rays, FIRE, [cos(a) * 0.45, sin(a) * 0.45, 0], [cos(a) * (i % 2 ? 0.66 : 0.82), sin(a) * (i % 2 ? 0.66 : 0.82), 0], 0.035, 0.012); }
  const heat = [0, 1, 2].map((i) => { const g = free(grp(R)); tube(g, HEAT, [[0, -0.2, 0], [0.09, -0.07, 0], [-0.09, 0.07, 0], [0, 0.2, 0]], 0.028); return g; });
  const wave = free(grp(R)); const wb = [...Array(11)].map((_, i) => ball(wave, WAVE, 0.12 - 0.003 * i, 0, 0, 0));
  return { G, tick(u) {
    // first go: hop off the ledge, fall straight, miss. float back up. second go: a ripple shoves it mid-fall.
    const br = sin(u * TAU * 7);
    const step1 = S(0.07, 0.13, u), fall1 = S(0.13, 0.23, u), rise = S(0.33, 0.47, u), step2 = S(0.5, 0.56, u), fall2 = S(0.56, 0.62, u), shove = S(0.62, 0.71, u), home = S(0.88, 0.99, u);
    const home0 = [-0.98, 1.245], edge = -0.42;
    let x = L(home0[0], edge, step1), y = home0[1] + 0.12 * sin(Math.PI * step1);
    y = L(y, 0.02, fall1 * fall1);
    if (u > 0.3) { x = L(edge, home0[0], rise); y = L(0.02, home0[1], rise) + 0.22 * sin(Math.PI * rise); }
    if (u > 0.49) { x = L(home0[0], edge, step2); y = home0[1] + 0.12 * sin(Math.PI * step2); y = L(y, 0.86, fall2 * fall2); }
    if (u > 0.62) { x = L(edge, 0.7, shove); y = L(0.86, 0.405, shove * shove) + 0.2 * sin(Math.PI * shove); }
    if (u > 0.85) { x = L(0.7, home0[0], home); y = L(0.405, home0[1], home) + 0.45 * sin(Math.PI * home); }
    const land = bump(u, 0.225, 0.275) + bump(u, 0.705, 0.76);
    B.position.set(x, y + 0.01 * br, 0); B.scale.set(1 + 0.12 * land, 1 - 0.14 * land, 1 + 0.1 * land);
    B.rotation.z = -0.1 * bump(u, 0.05, 0.14) - 0.45 * sin(Math.PI * shove) + 0.08 * sin(u * TAU * 3) * (rise * (1 - rise)) * 4;
    const flap = max(env(u, 0.31, 0.34, 0.46, 0.49), env(u, 0.86, 0.89, 0.96, 0.99), env(u, 0.02, 0.05, 0.1, 0.13) * 0.5);
    bl.forEach((g, i) => (g.rotation.z = (i ? 1 : -1) * (0.15 + 0.6 * flap * sin(u * TAU * 34) - 0.4 * max(bump(u, 0.13, 0.24), bump(u, 0.56, 0.62)))));
    vane.rotation.y = 0.3 * sin(u * TAU * 4);
    const lit = env(u, 0.71, 0.74, 0.83, 0.89), dim = env(u, 0.24, 0.29, 0.34, 0.4);
    const fs = (1 + 0.05 * sin(u * TAU * 23)) * (1 + 0.55 * lit - 0.35 * dim); fl.scale.setScalar(fs); fl.position.y = 0.27 + 0.03 * lit - 0.04 * dim;
    tint(flame, '#ffb45a', '#ffffff', lit); tint(tip, '#ffb45a', FIRE, lit);
    hide(rays, lit * (1 + 0.08 * sin(u * TAU * 20))); rays.rotation.z = u * TAU;
    const want = env(u, 0.01, 0.05, 0.12, 0.14) + env(u, 0.47, 0.5, 0.55, 0.57);
    eyes.forEach((e) => { e.e.scale.y = blink(u, 9, 0.3, 0.46, 0.85) * (1 - 0.5 * dim) * (1 - 0.8 * lit); e.look(want * 1.0 + dim * 0.8, -want * 0.7 + dim * 0.7); });
    heat.forEach((h, i) => { const t = S(0.23 + i * 0.015, 0.36 + i * 0.015, u); h.position.set(edge + (i - 1) * 0.42, 0.35 + 0.75 * t + (i === 1 ? 0.35 : 0), 0.3); hide(h, sin(Math.PI * t) * 1.2); h.rotation.y = 0.3 * sin(u * TAU * 8 + i); });
    const w = S(0.53, 0.72, u), wx = L(-1.35, 1.1, w);
    wb.forEach((o, i) => { const xx = wx - i * 0.085; o.position.set(max(-1.4, xx), 0.86 + 0.17 * sin(xx * 11 - u * TAU * 8), 0.05 - 0.3); hide(o, env(u, 0.53, 0.56, 0.66, 0.72) * (1 - 0.05 * i)); });
  } };
}
sketch('bg-sidestep-bandgap', lantern, 1.5, 1.2, 0, 9);

// ---- band gap: a hoop of beads that glides through a regular row and breaks on the one crooked atom
function hoop() {
  const { G, R } = stage();
  const BEAD = '#59c8ff', BEAD2 = '#d8f4ff', ATOM = '#8a78e8', BOND = '#565f9a', BAD = '#ff8a3c';
  const Y = 0.95, XS = [-1.05, -0.63, -0.21, 0.21, 0.63, 1.05], J = 3;
  const atoms = XS.map((x, i) => own(ball(R, ATOM, 0.14, x, Y, 0)));
  const bonds = XS.slice(1).map(() => link(R, BOND, 0.04));
  for (const x of [XS[0], XS[5]]) { rod(R, BOND, [x, 0.04, 0], [x, Y, 0], 0.05); bx(R, BOND, 0.3, 0.08, 0.3, x, 0.04, 0); }
  const N = 16, beads = [...Array(N)].map((_, i) => free(ball(R, i % 2 ? BEAD : BEAD2, 0.095, 0, 0, 0)));
  const strand = [...Array(N)].map(() => free(link(R, BEAD, 0.035)));
  const face = free(grp(R)); const eyes = [-1, 1].map((k) => eye(face, k * 0.11, 0, 0, 0.11));
  return { G, tick(u) {
    const br = sin(u * TAU * 8);
    // right through the clean row, a look back, then the atom slips and it runs into it on the way home
    const go = S(0.04, 0.34, u), back1 = S(0.47, 0.58, u), back2 = S(0.79, 0.93, u);
    let x = L(XS[0] + 0.21, XS[5] - 0.21, go);
    x = L(x, XS[J] + 0.14, back1); x = L(x, XS[0] + 0.21, back2);
    const crook = env(u, 0.38, 0.46, 0.66, 0.73);
    atoms.forEach((a, i) => { const j = i === J ? crook : 0; a.position.set(XS[i] + 0.05 * j * sin(u * TAU * 40), Y + 0.43 * j + 0.012 * sin(u * TAU * 5 + i), 0.06 * j); tint(a, ATOM, BAD, j); a.scale.setScalar(1 + 0.2 * j + 0.3 * bump(u, 0.575, 0.62) * (i === J ? 1 : 0)); });
    bonds.forEach((b, i) => place(b, atoms[i].position.toArray(), atoms[i + 1].position.toArray()));
    const scat = S(0.575, 0.66, u) * (1 - S(0.67, 0.79, u));
    // pinched going over an atom, fat between them
    let near = 0; XS.forEach((a) => (near = max(near, 1 - min(1, Math.abs(x - a) / 0.21))));
    const moving = max(env(u, 0.04, 0.09, 0.3, 0.34), env(u, 0.47, 0.5, 0.57, 0.6), env(u, 0.79, 0.82, 0.9, 0.93));
    const rad = L(0.52, 0.3, near * moving) + 0.02 * br, lean = 0.95;
    const P = beads.map((b, i) => {
      const a = i / N * TAU + u * TAU * 2, ry = rad * sin(a), rz = rad * cos(a);
      const h = [x + rz * cos(lean), Y + ry, rz * sin(lean)];
      const fx = XS[J] + 0.2 + (0.35 + 0.5 * ((i * 7) % 5) / 5) * cos(i * 2.4), fy = max(0.1, Y - 0.35 + 0.95 * sin(i * 2.4)), fz = 0.3 * sin(i * 4.1);
      const p = [L(h[0], fx, scat), L(h[1], fy, scat) - 0.3 * scat * S(0.63, 0.69, u) * (fy > 0.4 ? 1 : 0), L(h[2], fz, scat)];
      b.position.set(...p); b.scale.setScalar(1 + 0.12 * sin(u * TAU * 10 - i * 0.8)); return p;
    });
    strand.forEach((s, i) => { place(s, P[i], P[(i + 1) % N]); s.scale.x = s.scale.z = max(0.001, 1 - S(0, 0.25, scat)); });
    const top = [x, Y + rad + 0.1, 0.18];
    face.position.set(L(top[0], XS[J] + 0.45, scat), L(top[1], 0.55, scat), L(top[2], 0.3, scat));
    const dir = u > 0.4 && u < 0.95 ? -1 : 1, look = env(u, 0.35, 0.39, 0.45, 0.48), dizzy = env(u, 0.6, 0.63, 0.72, 0.77);
    const turn = L(1, -1, S(0.36, 0.45, u)) + 2 * S(0.93, 0.99, u);
    eyes.forEach((e, i) => { e.e.scale.y = blink(u, 8, 0.2, 0.42, 0.76) * (1 + 0.3 * bump(u, 0.52, 0.6)); e.look(dizzy ? L(turn, cos(u * TAU * 16 + i * 3), dizzy) : turn, dizzy * sin(u * TAU * 16 + i * 3)); });
  } };
}
sketch('bg-bloch-bandgap', hoop, 1.15, 0.9, 0, 8);

// ---- band gap: four hollow glass balls, smallest on top, each answering one dull beam in its own colour
function nest() {
  const { G, R } = stage();
  const GLASS = '#a9bcd8', DULL = '#e8ecf5';
  const SPEC = [[0.43, '#ff4a4a', 1.4], [0.32, '#ffc23a', 2.2], [0.235, '#4fe36b', 3.2], [0.17, '#4a8cff', 4.4]];
  const balls = SPEC.map(([r, col, f], i) => {
    const g = grp(R); const cage = own(torus(g, GLASS, r, 0.028)); const m = cage.material;
    for (const [rx, ry] of [[Math.PI / 2, 0], [0, Math.PI / 2], [0, Math.PI / 4], [0, -Math.PI / 4]]) { const t = torus(g, GLASS, r, i === 3 ? 0.016 : 0.022); t.material = m; t.rotation.set(rx, ry, 0); }
    const bead = own(ball(g, GLASS, r * 0.4, 0, 0, 0));
    const rays = free(grp(g, 0, 0, -0.1)); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + (i % 2) * 0.39; if (Math.abs(cos(a)) < 0.3) continue; rod(rays, col, [cos(a) * (r + 0.09), sin(a) * (r + 0.09), 0], [cos(a) * (r + 0.36), sin(a) * (r + 0.36), 0], 0.035, 0.012); }
    return { r, col, f, g, m, bead, rays };
  });
  const E = grp(R); const eyes = [-1, 1].map((k) => eye(E, k * 0.085, 0, 0, 0.082));
  const lamp = grp(R, -1.15, 0, 0.1); rod(lamp, '#5d6880', [0, 0, 0], [0, 0.6, 0], 0.045); bx(lamp, '#5d6880', 0.32, 0.07, 0.3, 0, 0.035, 0);
  const head = grp(lamp, 0, 0.66, 0); rod(head, '#8a97ad', [-0.14, 0, 0], [0.12, 0, 0], 0.09, 0.17); ball(head, DULL, 0.12, 0.12, 0, 0, 0.4, 1, 1);
  const beam = free(link(R, DULL, 0.045));
  return { G, tick(u) {
    let y = 0;
    const hop = (i) => bump(u, 0.05 + i * 0.022, 0.15 + i * 0.022) + bump(u, 0.86 + i * 0.018, 0.95 + i * 0.018);
    const answer = (i) => S(0.42 + i * 0.085, 0.47 + i * 0.085, u) * (1 - S(0.8, 0.87, u));
    let under = 0;
    balls.forEach((b, i) => {
      const a = answer(i), pop = bump(u, 0.42 + i * 0.085, 0.52 + i * 0.085);
      const s = 1 + 0.18 * pop, lift = 0.1 * hop(i) + 0.09 * pop;
      const cy = under + b.r * s + lift + (i === 0 ? 0.02 : -0.02);
      const x = 0.1 + 0.045 * i * sin(u * TAU * 3 - i * 0.9) - 0.05 * i * env(u, 0.26, 0.32, 0.4, 0.44);
      b.g.position.set(x, cy, 0); b.g.scale.set(s * (1 + 0.06 * (1 - hop(i)) * sin(u * TAU * 6 - i)), s, s); b.g.rotation.y = 0.2 * sin(u * TAU * 2 - i);
      under = cy + b.r * s;
      b.m.color.set(GLASS).lerp(new THREE.Color(b.col), a); tint(b.bead, '#6f7f9c', b.col, a);
      const sp = u * TAU * Math.round(b.f * 6); const amp = b.r * 0.4 * (1 + 0.2 * a);
      b.bead.position.set(amp * sin(sp + i), amp * 0.7 * cos(sp * 1 + i * 2), 0);
      b.bead.scale.setScalar(1 + 0.3 * a);
      hide(b.rays, a * (1 + 0.1 * sin(u * TAU * 22 + i)));
    });
    const t = balls[3]; E.position.set(t.g.position.x, under + 0.06, 0.08);
    const see = env(u, 0.24, 0.3, 0.42, 0.45), up = env(u, 0.66, 0.7, 0.78, 0.82);
    eyes.forEach((e) => { e.e.scale.y = blink(u, 8, 0.2, 0.6, 0.92) * (1 + 0.3 * see); e.look(-see + up * 0.2, -see * 0.7 - up); });
    const sweep = S(0.3, 0.44, u);
    head.rotation.z = L(-0.35, 1.0, sweep) * (1 - S(0.84, 0.95, u)) - 0.35 * S(0.84, 0.95, u);
    const on = env(u, 0.34, 0.39, 0.74, 0.8), a = head.rotation.z, reach = 0.82 + 0.3 * sweep;
    place(beam, [-1.15 + 0.16 * cos(a), 0.66 + 0.16 * sin(a), 0.1], [-1.15 + (0.16 + reach) * cos(a), 0.66 + (0.16 + reach) * sin(a), 0.0]);
    beam.scale.x = beam.scale.z = max(0.001, on * (1 + 0.3 * sin(u * TAU * 40)));
  } };
}
sketch('bg-dots-bandgap', nest, 1.6, 1.34, 0, 8);

// ---- band gap: a very tall two-step stool that stays calm on the hot plate while a squat one goes wild
function stools() {
  const { G, R } = stage();
  const TALL = '#57d0c4', TALL2 = '#2b8d86', LOW = '#d99b62', LOW2 = '#96603a', MARB = '#fff06a', COLD = '#4a5578', HOT = '#ff5a2a';
  const plate = own(bx(R, COLD, 2.5, 0.12, 0.9, 0, 0.06, 0)); bx(R, '#262d48', 2.6, 0.05, 1.0, 0, 0.0, 0);
  const make = (c, c2, h1, h2, w) => {
    const g = grp(R);
    const legs = [-1, 1].flatMap((sx) => [-1, 1].map((sz) => rod(g, c2, [sx * w * 0.62, 0, sz * 0.2], [sx * w * 0.42, h2, sz * 0.16], 0.04)));
    const lower = bx(g, c, w * 1.45, 0.09, 0.56, 0, h1, 0.02), upper = bx(g, c, w * 1.05, 0.1, 0.42, 0, h2, 0);
    return { g, w, h1, h2 };
  };
  const tall = make(TALL, TALL2, 0.34, 1.62, 0.5), low = make(LOW, LOW2, 0.32, 0.82, 0.48); free(low.g);
  const d = eye(tall.g, 0, 1.08, 0.24, 0.2); torus(d.e, TALL2, 0.21, 0.04, 0, 0, 0.02); bx(tall.g, TALL, 0.42, 0.08, 0.1, 0, 1.08, 0.14);
  const le = [-1, 1].map((k) => eye(low.g, k * 0.11, 0.83, 0.24, 0.085));
  const m1 = free(ball(R, MARB, 0.13, 0, 0, 0)), m2 = free(ball(R, MARB, 0.13, 0, 0, 0));
  const flames = [...Array(9)].map((_, i) => { const f = free(grp(R, -1.1 + i * 0.275, 0.12, i % 2 ? 0.34 : -0.3)); rod(f, i % 3 ? HOT : '#ffc23a', [0, 0, 0], [0, 0.16, 0], 0.06, 0.004); return f; });
  return { G, tick(u) {
    const hot = S(0.18, 0.3, u) * (1 - S(0.76, 0.88, u)), wild = S(0.34, 0.4, u) * (1 - S(0.74, 0.82, u)), br = sin(u * TAU * 4);
    tint(plate, COLD, HOT, hot);
    flames.forEach((f, i) => { f.scale.set(max(0.001, hot), max(0.001, hot * (0.8 + 0.4 * sin(u * TAU * 19 + i * 2.1))), max(0.001, hot)); });
    // tall one: barely moves; breathes, looks at its neighbour, one unbothered tap of a foot
    const look = env(u, 0.46, 0.52, 0.66, 0.72), shrug = bump(u, 0.82, 0.9);
    tall.g.position.set(-0.56, 0.12 + 0.05 * shrug, 0.02); tall.g.scale.set(1, 1 + 0.008 * br + 0.02 * shrug, 1); tall.g.rotation.z = -0.02 * look + 0.01 * br;
    d.look(L(cos(u * TAU) * 0.6, 1, look), L(sin(u * TAU) * 0.6, -0.55, look));
    d.e.scale.set(1, blink(u, 9, 0.1, 0.58, 0.92) * (1 - 0.35 * look), 1);
    // its marble only shivers on the lower step
    m1.position.set(-0.56 + 0.06 * sin(u * TAU * 3) + 0.015 * hot * sin(u * TAU * 31), 0.12 + 0.34 + 0.165 + 0.1 * bump(u, 0.4, 0.46), 0.2);
    // squat one: the marble leaps to the top step and it bolts about
    const jump = S(0.3, 0.37, u), fall = S(0.8, 0.86, u), up = jump * (1 - fall);
    const run = wild * sin(u * TAU * 9), hop = wild * Math.abs(sin(u * TAU * 18));
    const x = 0.6 + 0.34 * run, y = 0.12 + 0.3 * hop + 0.012 * br * (1 - wild);
    const tilt = -0.2 * wild * cos(u * TAU * 9) + 0.02 * br;
    low.g.position.set(x, y, 0.02); low.g.rotation.z = tilt; low.g.scale.set(1 + 0.06 * hop, 1 - 0.05 * bump(u, 0.26, 0.34) + 0.01 * br, 1);
    const mh = L(low.h1 + 0.175, low.h2 + 0.18, up) + 0.45 * sin(Math.PI * jump) + 0.3 * sin(Math.PI * fall) + 0.14 * wild * Math.abs(sin(u * TAU * 23));
    const mx = 0.14 * wild * sin(u * TAU * 13) + L(0.26, 0, up);
    m2.position.set(x + mx * cos(tilt) - mh * sin(tilt), y + mx * sin(tilt) + mh * cos(tilt), 0.12);
    le.forEach((e, i) => { e.e.position.y = 0.83; e.e.scale.setScalar(1 + 0.45 * wild + 0.2 * bump(u, 0.28, 0.4)); e.e.scale.y *= blink(u, 9, 0.08, 0.2, 0.9); e.look(wild * sin(u * TAU * 11 + i * 3) - (1 - wild) * 0.4, wild * cos(u * TAU * 11 + i * 3) + bump(u, 0.28, 0.36)); });
  } };
}
sketch('bg-wide-bandgap', stools, 1.25, 1.0, 0, 9);

// ---- Landauer limit: a hollow ball of bits that grows its skin by one tile for each bit it swallows
function bubble() {
  const { G, R } = stage();
  const TILE = '#2b3f7a', EDGE = '#66d9ff', NEW = '#eaffff', GLYPH = '#bfe9ff', BIT = '#fff06a';
  const N = 26, B = grp(R), Tilt = grp(B); Tilt.rotation.x = 0.75; Tilt.rotation.z = -0.35;
  const inner = ball(Tilt, '#07081a', 0.5, 0, 0, 0);
  const tiles = [...Array(N + 1)].map((_, i) => { const g = grp(Tilt); const face = own(bx(g, TILE, 0.245, 0.245, 0.05, 0, 0, 0)); const rimm = own(bx(g, EDGE, 0.285, 0.285, 0.025, 0, 0, -0.008)); const gl = own(i % 3 ? torus(g, GLYPH, 0.058, 0.019, 0, 0, 0.035) : bx(g, GLYPH, 0.042, 0.15, 0.02, 0, 0, 0.035)); return { g, face, gl }; });
  const big = eye(B, 0, 0, 0, 0.15);
  const bit = free(grp(R)); bx(bit, BIT, 0.24, 0.24, 0.24, 0, 0, 0); bx(bit, INK, 0.035, 0.13, 0.02, 0, 0, 0.13);
  const spark = free(grp(R)); ball(spark, BIT, 0.09, 0, 0, 0); for (const a of [0, 0.8, 1.6, 2.4]) { const r = rod(spark, '#ffffff', [-0.2, 0, 0], [0.2, 0, 0], 0.018); r.rotation.z = a; }
  const lost = free(grp(R)); bx(lost, TILE, 0.245, 0.245, 0.05, 0, 0, 0); bx(lost, EDGE, 0.285, 0.285, 0.025, 0, 0, -0.008); torus(lost, GLYPH, 0.058, 0.019, 0, 0, 0.035);
  const ring = free(torus(R, EDGE, 0.5, 0.018));
  const V = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  return { G, tick(u) {
    const eat = S(0.28, 0.33, u), grow = S(0.35, 0.47, u), shed = S(0.68, 0.8, u), k = grow * (1 - shed);
    const br = sin(u * TAU * 4), gulp = bump(u, 0.31, 0.38), cough = bump(u, 0.64, 0.72);
    const rad = 0.75 * (1 + 0.24 * k) * (1 + 0.025 * br + 0.09 * gulp - 0.07 * cough);
    B.position.set(-0.14, 1.0 + 0.05 * sin(u * TAU * 2), 0); inner.scale.setScalar(rad * 0.975 / 0.5); B.scale.set(1 + 0.08 * gulp, 1 - 0.07 * gulp, 1);
    Tilt.rotation.y = 0.35 * sin(u * TAU);
    const n = N + k;
    tiles.forEach((t, i) => {
      const y = -1 + 2 * (i + 0.5) / n, r = Math.sqrt(max(0, 1 - y * y)), a = i * 2.39996;
      V.set(r * cos(a), max(-1, min(1, y)), r * sin(a)).normalize(); t.g.position.copy(V).multiplyScalar(rad); t.g.quaternion.setFromUnitVectors(Z, V);
      const last = i === N; const s = (last ? k * (1.25 + 0.25 * bump(u, 0.4, 0.52)) : 1) * (rad / 0.62); hide(t.g, s);
      if (last) { tint(t.face, TILE, NEW, k); tint(t.gl, GLYPH, TILE, k); }
    });
    // the eye rides just above the newest place on top
    const toBit = env(u, 0.08, 0.16, 0.3, 0.36), toNew = env(u, 0.4, 0.46, 0.58, 0.63), toSpark = env(u, 0.68, 0.73, 0.84, 0.9);
    const dir = V.set(0.25 + 0.55 * toBit + 0.7 * toSpark - 0.3 * toNew, 0.1 + 0.55 * toNew + 0.35 * toSpark, 1).normalize();
    big.e.position.copy(dir).multiplyScalar(rad + 0.05); big.e.quaternion.setFromUnitVectors(Z, dir);
    big.e.scale.set(1 + 0.2 * toBit, (1 + 0.2 * toBit) * blink(u, 9, 0.04, 0.55, 0.94) * (1 - 0.85 * gulp), 1); big.look(toBit * 0.3, -0.2 * sin(u * TAU * 3));
    const come = S(0.04, 0.33, u);
    bit.position.set(L(1.18, -0.14 + rad * 0.5, come), L(1.6, 1.05, come) + 0.25 * sin(Math.PI * come), L(0.2, rad * 0.7, come)); bit.rotation.z = u * TAU * 4; bit.rotation.y = 0.5;
    hide(bit, S(0.03, 0.09, u) * (1 - S(0.28, 0.34, u)));
    const w = S(0.33, 0.48, u); ring.position.copy(B.position); hide(ring, w > 0 && w < 1 ? rad * 2 * (1 + 0.6 * w) * sin(Math.PI * w) ** 0.3 : 0);
    const out = S(0.68, 0.86, u); spark.position.set(-0.14 + rad + 0.55 * out, 1.0 + 0.3 * out, 0.3); hide(spark, sin(Math.PI * out) * 1.2); spark.rotation.z = u * TAU * 6;
    const off = S(0.69, 0.9, u); lost.position.set(-0.14 - 0.1 - 0.65 * off, 1.0 + rad + 0.04 + 0.2 * sin(Math.PI * off) - 0.3 * off * off, 0.2); lost.rotation.z = off * 4; hide(lost, S(0.69, 0.72, u) * (1 - S(0.8, 0.9, u)));
  } };
}
sketch('la-hide-landauer', bubble, 1.36, 1.1, 0, 9);

// ---- Landauer limit: a paddle wheel winds a weight up only while its catch is colder than the specks that batter it
function ratchet() {
  const { G, R } = stage();
  const COG = '#9a8fd6', PAD = '#e6e9f8', POST = '#8d97b8', COLD = '#4aa8ff', HOT = '#ff5a2c', ICE = '#eaffff', GOLD = '#ffd23a';
  const CX = -0.42, CY = 0.98, PX = 0.95, PY = 2.02;
  for (const k of [-1, 1]) { rod(R, POST, [CX + k * 0.5, 0.05, -0.3], [CX, CY, -0.3], 0.06); bx(R, POST, 0.3, 0.09, 0.3, CX + k * 0.5, 0.045, -0.3); }
  rod(R, POST, [CX, CY, -0.38], [CX, CY, 0.32], 0.09);
  const W = grp(R, CX, CY, 0);
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4, arm = grp(W, 0, 0, -0.16); arm.rotation.z = a; rod(arm, POST, [0, 0, 0], [0.6, 0, 0], 0.045); bx(arm, PAD, 0.26, 0.38, 0.1, 0.68, 0, 0); }
  // teeth slope so that it can ride forward under the catch and, held cold, not back
  const TEETH = 8, out = []; for (let i = 0; i < TEETH; i++) { const a = i / TEETH * TAU, b = (i + 0.92) / TEETH * TAU; out.push([cos(a) * 0.6, sin(a) * 0.6], [cos(b) * 0.38, sin(b) * 0.38]); }
  const cog = add(W, new THREE.BufferGeometry(), COG, 0, 0, 0.06); reshape(cog, 0.18, out);
  const drum = add(W, new THREE.CylinderGeometry(0.16, 0.16, 0.14, 20), '#6a5a9a', 0, 0, 0.21); drum.rotation.x = Math.PI / 2; ball(W, GOLD, 0.06, 0.09, 0, 0.3);
  // the load it winds up: a rope from its hub over a pulley to a gold weight
  rod(R, POST, [PX + 0.3, 0.05, -0.1], [PX + 0.3, PY, -0.1], 0.05); rod(R, POST, [PX + 0.3, PY, -0.1], [PX, PY, 0.22], 0.045); bx(R, POST, 0.3, 0.09, 0.3, PX + 0.3, 0.045, -0.1);
  torus(R, '#c9cfe6', 0.1, 0.04, PX, PY, 0.22);
  const rope1 = link(R, PALE, 0.028), rope2 = link(R, PALE, 0.028);
  const load = free(grp(R)); bx(load, GOLD, 0.42, 0.4, 0.34, 0, 0, 0); bx(load, '#a86a10', 0.44, 0.08, 0.36, 0, 0.1, 0); torus(load, '#a86a10', 0.08, 0.03, 0, 0.25, 0);
  // the catch: a creature with one big eye whose beak sits on the teeth
  const H = [CX - 0.68, 1.82];
  rod(R, POST, [CX, CY, -0.34], [H[0], H[1], 0.0], 0.055);
  const P = grp(R, H[0], H[1], 0.1);
  const head = own(ball(P, COLD, 0.25, 0, 0, 0, 1.1, 1, 0.9));
  const beak = free(grp(P)); const arm = own(rod(beak, COLD, [0.05, -0.04, 0], [0.62, -0.19, 0], 0.11, 0.075)); const hook = own(rod(beak, COLD, [0.6, -0.17, 0], [0.66, -0.4, 0], 0.085, 0.015));
  const e = eye(P, -0.02, 0.06, 0.2, 0.17);
  const lid = own(ball(P, COLD, 0.185, -0.02, 0.2, 0.22, 1.05, 0.3, 0.9));
  const ice = free(grp(P)); for (const [x, y, r] of [[-0.18, 0.23, 0.1], [0.0, 0.29, 0.13], [0.18, 0.22, 0.1]]) ball(ice, ICE, r, x, y, 0, 1.1, 0.75, 1); for (const x of [-0.2, 0.22]) rod(ice, ICE, [x, -0.16, 0.14], [x, -0.36, 0.14], 0.045, 0.003);
  const flake = [0, 1, 2].map(() => { const g = free(grp(R)); for (const a of [0, 1.05, 2.1]) rod(g, ICE, [-0.11, 0, 0], [0.11, 0, 0], 0.022).rotation.z = a + Math.PI / 2; return g; });
  const steam = [0, 1, 2].map(() => free(tube(R, HOT, [[0, 0, 0], [0.07, 0.09, 0], [-0.06, 0.19, 0], [0.03, 0.29, 0]], 0.032)));
  const specks = [...Array(10)].map((_, i) => free(ball(R, i % 2 ? HOT : '#ff8a3c', 0.085, 0, 0, 0)));
  const tooth = TAU / TEETH;
  return { G, tick(u) {
    // cold: six clicks, the weight climbs and stays. catch turns as hot as the specks: it rattles, the wheel slips, the weight sinks and goes nowhere. cool it again
    const heat = env(u, 0.47, 0.55, 0.86, 0.95);
    let climb = 0, lift = 0; for (let i = 0; i < 6; i++) { const t = 0.03 + i * 0.062; climb += S(t + 0.008, t + 0.042, u) + 0.1 * bump(u, t + 0.036, t + 0.056); lift += env(u, t, t + 0.03, t + 0.034, t + 0.047); }
    climb *= 1 - S(0.57, 0.74, u);
    const loose = env(u, 0.53, 0.58, 0.84, 0.89), jit = loose * (0.62 * sin(u * TAU * 24) + 0.2 * sin(u * TAU * 47));
    const turn = climb + jit;
    W.rotation.z = turn * tooth;
    const y = max(0.21, 0.27 + 0.2 * turn + (turn < 0 ? 0 : 0)), ly = min(1.62, y);
    load.position.set(PX - 0.1, ly, 0.22); load.rotation.z = 0.12 * jit;
    place(rope1, [CX, CY + 0.16, 0.22], [PX, PY + 0.1, 0.22]); place(rope2, [PX - 0.1, PY, 0.22], [PX - 0.1, ly + 0.3, 0.22]);
    beak.rotation.z = -0.06 + 0.32 * lift + loose * (0.34 + 0.28 * sin(u * TAU * 24 + 1.2));
    tint(head, COLD, HOT, heat); tint(arm, COLD, HOT, heat); tint(hook, COLD, HOT, heat); tint(lid, COLD, HOT, heat);
    P.position.set(H[0] + 0.03 * loose * sin(u * TAU * 37), H[1] + 0.03 * loose * sin(u * TAU * 29), 0.1);
    lid.position.y = 0.23 - 0.14 * loose; lid.scale.y = 0.25 + 0.55 * loose;
    e.e.scale.y = blink(u, 10, 0.44, 0.97); e.look(0.45 + 0.45 * loose * sin(u * TAU * 11), -0.5 + loose * 0.7 * sin(u * TAU * 8 + 1) - 0.0);
    hide(ice, 1 - env(u, 0.47, 0.53, 0.9, 0.97));
    const fall = env(u, 0.85, 0.89, 0.95, 0.98);
    flake.forEach((f, i) => { const t = (u * 14 + i / 3) % 1; f.position.set(H[0] - 0.3 + 0.3 * i, 2.52 - 0.45 * t, 0.3); hide(f, fall * S(0, 0.2, t) * (1 - S(0.75, 1, t))); f.rotation.z = t * 3; });
    steam.forEach((q, i) => { const w = env(u, 0.55, 0.6, 0.83, 0.87), t = (u * 12 + i / 3) % 1; q.position.set(H[0] - 0.22 + 0.22 * i + 0.03 * sin(u * TAU * 20 + i), H[1] + 0.25 + 0.12 * t, 0.15); hide(q, w * (0.75 + 0.25 * sin(t * Math.PI))); });
    // the same hail on the paddles the whole time: only the catch's warmth changes
    specks.forEach((s, i) => { const t = (u * 11 + i * 0.37) % 1, a = i / 10 * TAU * 3 + 0.2, k = t < 0.5 ? S(0, 0.5, t) : 1 - S(0.5, 1, t); s.position.set(CX + cos(a) * L(1.12, 0.84, k), max(0.1, CY + sin(a) * L(1.05, 0.8, k)), 0); hide(s, S(0, 0.15, t) * (1 - S(0.85, 1, t))); });
  } };
}
sketch('la-ratchet-landauer', ratchet, 1.45, 1.12, 0, 10);

// ---- Landauer limit: two hands made of light that tip a bead into the left hollow, and the warmth that costs
function hands() {
  const { G, R } = stage();
  const BEAM = '#8fe8ff', BEAM2 = '#e9fdff', SAD = '#5566b8', LIP = '#a9b8ff', GL = '#fff6c0', WARM = '#ff8a3c';
  const sad = add(R, new THREE.BufferGeometry(), SAD), lip = add(R, new THREE.BufferGeometry(), LIP);
  const zero = free(torus(R, BEAM2, 0.11, 0.032, -0.5, 0.16, 0.3)), one = free(bx(R, BEAM2, 0.065, 0.25, 0.04, 0.5, 0.16, 0.3));
  const bead = grp(R); const skin = own(ball(bead, GL, 0.21, 0, 0, 0)); const E = eye(bead, 0, 0.02, 0.17, 0.09);
  const hand = [-1, 1].map((k) => {
    const arm = link(R, BEAM, 0.075), core = link(R, BEAM2, 0.035), wrist = ball(R, BEAM, 0.13, 0, 0, 0), source = ball(R, BEAM, 0.1, 0, 0, 0);
    const fingers = [-0.12, 0.14].map((z) => ({ z, a: link(R, BEAM, 0.05), b: link(R, BEAM2, 0.038), j: ball(R, BEAM, 0.055, 0, 0, 0), t: ball(R, BEAM2, 0.045, 0, 0, 0) }));
    return { k, arm, core, wrist, source, fingers };
  });
  const rings = [0, 1, 2].map(() => free(torus(R, WARM, 0.3, 0.028, -0.5, 0.6, 0.0)));
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const grab = S(0.14, 0.24, u) * (1 - S(0.58, 0.64, u));
    const flat = S(0.28, 0.36, u) * (1 - S(0.5, 0.58, u)), tip = env(u, 0.33, 0.4, 0.5, 0.58);
    const roll = S(0.38, 0.5, u), ret = S(0.82, 0.96, u);
    // the saddle: two hollows and a ridge that can be pressed flat, the whole tipped to the left
    const curve = (x) => { const a = Math.abs(x); const hollow = 0.36 + 0.9 * (a - 0.5) ** 2; const ridge = a < 0.5 ? 0.36 + (0.34 * (1 - flat) + 0.01) * cos(a * Math.PI) ** 2 : hollow; return ridge + 0.13 * tip * x; };
    const pts = []; for (let i = 0; i <= 40; i++) { const x = -0.95 + i * 0.0475; pts.push([x, curve(x)]); }
    reshape(sad, 0.56, [[-0.95, 0.02], [0.95, 0.02], ...pts.slice().reverse()]);
    reshape(lip, 0.6, [...pts.map(([x, y]) => [x, y - 0.045]), ...pts.slice().reverse().map(([x, y]) => [x, y + 0.012])]);
    let x = L(0.5, -0.5, roll), y = curve(x) + 0.215;
    x = L(x, 0.5, ret); if (ret > 0) y = curve(x) + 0.215 + 0.55 * sin(Math.PI * ret);
    const jit = (1 - grab) * (1 - env(u, 0.6, 0.64, 0.8, 0.84) * 0.8) * (ret > 0 ? 0 : 1);
    x += 0.05 * jit * sin(u * TAU * 23); y += 0.05 * jit * Math.abs(sin(u * TAU * 17));
    bead.position.set(x, y, 0.02); bead.rotation.z = (roll - ret) * TAU * 0.0 + 0.35 * sin(Math.PI * roll);
    bead.scale.set(1 + 0.08 * bump(u, 0.49, 0.55), 1 - 0.12 * bump(u, 0.49, 0.55), 1);
    tint(skin, GL, WARM, env(u, 0.5, 0.56, 0.68, 0.78));
    const seeHands = env(u, 0.06, 0.12, 0.24, 0.3), rest = env(u, 0.6, 0.66, 0.78, 0.82);
    E.e.scale.y = blink(u, 8, 0.05, 0.7, 0.9) * (1 - 0.7 * rest); E.look(seeHands * sin(u * TAU * 9) - tip * 0.9, seeHands * 0.9 - 0.3 * rest);
    hand.forEach((h, i) => {
      const feel = 0.07 * sin(u * TAU * 6 + i * 3) * (1 - grab);
      const src = [h.k * 1.3, 1.85, -0.1];
      const carry = max(grab, env(u, 0.77, 0.82, 0.96, 1));
      const rest_ = [h.k * 0.55 + 0.25 * sin(u * TAU * 2 + i), 1.35 + 0.05 * br + feel, 0.02];
      const hold = [x + h.k * 0.36, y + 0.16, 0.02];
      const w = rest_.map((v, j) => L(v, hold[j], carry));
      place(h.arm, src, w); place(h.core, src.map((v, j) => v + (j === 2 ? 0.06 : 0)), w.map((v, j) => v + (j === 2 ? 0.07 : 0)));
      const s = 1 + 0.15 * sin(u * TAU * 30 + i); h.arm.scale.x = h.arm.scale.z = s; h.wrist.position.set(...w); h.source.position.set(...src);
      const open = 1 - carry;
      h.fingers.forEach((f) => {
        const j = [w[0] - h.k * (0.1 - 0.06 * open), w[1] - 0.14 - 0.02 * open, f.z * (1 + open * 0.5)];
        const t = [w[0] - h.k * (0.2 - 0.14 * open - 0.0), w[1] - 0.29 + feel * 0.4, f.z * (1.05 + open * 0.5)];
        place(f.a, w, j); place(f.b, j, t); f.j.position.set(...j); f.t.position.set(...t);
      });
    });
    rings.forEach((r, i) => { const t = S(0.5 + i * 0.07, 0.68 + i * 0.07, u); r.position.set(-0.5, 0.62 + 0.65 * t, 0.05); r.rotation.x = 0.75; hide(r, sin(Math.PI * t) * (0.8 + 1.5 * t)); });
  } };
}
sketch('la-tweezer-landauer', hands, 1.2, 0.95, 0, 8);
