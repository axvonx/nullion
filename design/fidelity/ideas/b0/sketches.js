// Set b0: internet, browser, application. Living objects, no animals.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a unit rod whose two ends are placed every picture */
const link = (p, c, r, r2 = r, seg = 8) => add(p, new THREE.CylinderGeometry(r2, r, 1, seg), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
/** key frames [[u, value...], ...], eased between neighbours; the first and last must match to loop */
function keys(u, K) { let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = S(a[0], b[0], u); return a.slice(1).map((v, j) => L(v, b[j + 1], k)); }
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; };
const prism = (pts, depth, bevel = 0.02) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
/** the mouse pointer: its tip is at the group's origin */
function pointer(p, s = 1) {
  const g = grp(p); g.userData.detached = true;
  const inner = grp(g); inner.scale.setScalar(s);
  add(inner, prism([[0, 0], [0, -0.44], [0.11, -0.34], [0.18, -0.5], [0.27, -0.46], [0.2, -0.31], [0.34, -0.3]], 0.07), '#ffffff', 0, 0, -0.035);
  return g;
}
/** burst of short rays, grown by scale */
function burst(p, c, r0, r1, n = 8) { const g = grp(p); g.userData.detached = true; for (let i = 0; i < n; i++) { const a = i / n * TAU + 0.3; rod(g, c, [cos(a) * r0, sin(a) * r0, 0], [cos(a) * r1, sin(a) * r1, 0], 0.04, 0.012); } return g; }
const show = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const DIGITS = { 1: '010110010010111', 4: '101101111001001', 8: '111101111101111' };
const digit = (p, n, x, y, z, c, s) => { const d = DIGITS[n]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s * 1.04, s * 1.04, 0.03, x + (i % 3 - 1) * s, y + (2 - floor(i / 3)) * s, z); };

// ---------------------------------------------------------------- squeezebox walker
function squeezebox() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.42;
  const RED = '#e0364a', DEEP = '#8f1f3a', WOOD = '#d8964a', DARK = '#7a4a24', BRASS = '#ffd25a';
  const folds = Array.from({ length: 7 }, () => { const g = grp(R); add(g, new THREE.CylinderGeometry(0.4, 0.27, 0.5, 6), RED, 0, -0.25, 0); add(g, new THREE.CylinderGeometry(0.27, 0.4, 0.5, 6), DEEP, 0, 0.25, 0); return g; });
  const plate = (front) => { const g = grp(R), h = grp(g); add(h, new THREE.CylinderGeometry(0.44, 0.44, 0.16, 6), WOOD); add(h, new THREE.CylinderGeometry(0.34, 0.34, 0.19, 6), DARK); add(h, new THREE.CylinderGeometry(0.27, 0.27, 0.21, 6), WOOD);
    for (const [a, b] of [[0.13, 0.08], [-0.02, 0.12], [-0.15, 0.06], [0.08, -0.1], [-0.09, -0.11]]) ball(h, BRASS, 0.04, a, front ? 0.12 : -0.12, b);
    return g; };
  const back = plate(false), front = plate(true);
  const button = ball(R, BRASS, 0.13, 0, 0, 0); button.userData.detached = true;
  const bang = burst(R, '#fff3b0', 0.18, 0.38);
  const tufts = Array.from({ length: 9 }, () => { const g = grp(R); g.userData.detached = true; ball(g, '#cfe3ff', 0.09, 0, 0.02, 0, 1.6, 0.6, 1); ball(g, '#eef6ff', 0.07, 0.09, 0.03, 0.05, 1.3, 0.8, 1); return g; });
  const W = 0.19, PL = 0.2, REACH = 0.34, D = 4 * REACH, STEP = 0.17;
  const len = (n) => n * W + PL;
  return { G, tick(u) {
    // four steps, each one fold longer; then the pop and the snap back to three folds
    let r = 0, f = len(3), n = 3, lift = 0, rlift = 0;
    const k = min(3, floor(u / STEP)), t = (u - k * STEP) / STEP;
    if (u < 4 * STEP) {
      const a = S(0.05, 0.55, t), b = S(0.55, 0.97, t);
      r = k * REACH + REACH * b; n = 3 + k + a; f = L(k * REACH + len(3 + k), (k + 1) * REACH + len(4 + k), a);
      lift = sin(Math.PI * S(0.02, 0.6, t)) * 0.34; rlift = sin(Math.PI * S(0.55, 0.97, t)) * 0.16;
    } else {
      const s = S(0.755, 0.79, u), wob = u > 0.79 ? sin((u - 0.79) * 90) * 0.17 * (1 - S(0.79, 0.9, u)) : 0;
      r = D; n = L(7, 3, s); f = L(D + len(7), D + len(3), s) + wob;
      lift = bump(u, 0.79, 0.87) * 0.12;
    }
    const cam = D * u + 1.05, br = 0.5 + 0.5 * sin(u * TAU * 7), strain = env(u, 0.68, 0.71, 0.75, 0.76);
    const X = (x) => x - cam;
    const y0 = 0.44 + rlift, y1 = 0.44 + lift + strain * 0.035 * sin(u * TAU * 40);
    const x0 = X(r), x1 = X(f);
    back.position.set(x0, y0, 0); front.position.set(x1, y1, 0);
    const tiltF = 0.55 * lift / 0.34 + 0.5 * strain + 0.18 * env(u, 0.86, 0.89, 0.93, 0.98) * sin(u * TAU * 9);
    const tiltB = -0.5 * rlift;
    front.rotation.z = -Math.PI / 2 + tiltF; back.rotation.z = -Math.PI / 2 + tiltB;
    const P0 = [x0 + 0.08, y0 + 0.08 * tiltB], P1 = [x1 - 0.08 * cos(tiltF), y1 - 0.08 * sin(tiltF)];
    const sag = 0.05 * (n - 3) / 4 + 0.16 * rlift - 0.2 * strain;
    const Q = [(P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2 - sag + 0.5 * lift];
    const at = (s) => [0, 1].map((i) => (1 - s) * (1 - s) * P0[i] + 2 * s * (1 - s) * Q[i] + s * s * P1[i]);
    const wt = folds.map((_, i) => min(1, max(0, n - i))), sum = wt.reduce((a, b) => a + b, 0);
    let acc = 0;
    folds.forEach((g, i) => {
      const a = at(acc / sum); acc += wt[i]; const b = at(acc / sum);
      const dx = b[0] - a[0], dy = b[1] - a[1], d = max(0.001, Math.hypot(dx, dy));
      g.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); g.quaternion.setFromUnitVectors(UP, VA.set(dx / d, dy / d, 0));
      const fat = min(1.12, 1.16 - 0.3 * (d - 0.16) / 0.16) * (1 + 0.025 * br);
      show(g, 1); g.visible = wt[i] > 0.02; g.scale.set(fat, max(0.001, d * 1.06), fat);
    });
    // the button: on top of the front plate, flies off, is left behind in the snow, a new one swells back
    const home = [x1 - 0.42 * sin(tiltF), y1 + 0.46, 0.12];
    const fly = min(1, max(0, (u - 0.745) / 0.11));
    if (u < 0.745) { button.position.set(...home); show(button, 1 + 0.5 * strain); }
    else if (u < 0.94) { button.position.set(L(D + len(7), D + len(7) + 0.2, fly) - cam, L(home[1], 0.12, fly * fly) + 0.6 * sin(Math.PI * fly) + 0.12 * bump(u, 0.855, 0.89), L(0.12, 0.45, fly)); show(button, (1.5 - 0.5 * fly) * (1 - S(0.9, 0.94, u))); }
    else { button.position.set(...home); show(button, S(0.94, 0.99, u)); }
    bang.position.set(x1, y1 + 0.55, 0.3); show(bang, bump(u, 0.74, 0.81));
    tufts.forEach((g, i) => { const x = frac((i * (D / 2) - D * u) / (D * 4.5) + 10) * D * 4.5 - 1.55; g.position.set(x * 0.98, 0, i % 2 ? 0.55 : -0.5); show(g, env(x, -1.1, -0.9, 0.82, 1.04)); });
  } };
}
sketch('squeezebox-internet', squeezebox, 1.15, 0.55, 0, 7);

// ---------------------------------------------------------------- the dashed line
function dashed() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.5;
  const OR = '#ff8a1f', OR2 = '#ffb23a';
  const N = 11, SP = 0.235, X0 = -1.26;
  const dash = (c = OR) => { const g = grp(R); g.userData.detached = true; bx(g, c, 0.08, 0.16, 0.3, 0, 0, 0); ball(g, c, 0.08, 0.04, 0, 0, 0.8, 1, 1.8); ball(g, c, 0.08, -0.04, 0, 0, 0.8, 1, 1.8); return g; };
  const flat = Array.from({ length: N }, () => dash()), arch = Array.from({ length: 11 }, () => dash(OR2));
  const head = grp(R); head.userData.detached = true; add(head, prism([[0, 0.24], [0.27, 0], [0, -0.24]], 0.2), '#ffd23a', 0, 0, -0.1);
  const dot = grp(R); dot.userData.detached = true; ball(dot, '#36d8ff', 0.23, 0, 0, 0); ball(dot, '#ffffff', 0.075, 0.08, 0.1, 0.17);
  const ice = grp(R); ice.userData.detached = true;
  add(ice, new THREE.CylinderGeometry(0.29, 0.02, 1.05, 6), '#bfe6ff', 0, 0.52, 0); add(ice, new THREE.CylinderGeometry(0.14, 0.29, 0.18, 6), '#e9f7ff', 0, 1.13, 0);
  rod(ice, '#7fc4ef', [0.2, 0.9, 0.1], [0.05, 0.45, 0.12], 0.07, 0.01);
  const chips = [-1, 1].map((k) => { const g = burst(R, '#ffffff', 0.2, 0.42, 7); return g; });
  const floorY = 0.13;
  const bz = (p, t) => { const q = 1 - t; return [0, 1].map((i) => q * q * q * p[0][i] + 3 * q * q * t * p[1][i] + 3 * q * t * t * p[2][i] + t * t * t * p[3][i]); };
  return { G, tick(u) {
    const cut = S(0.19, 0.22, u), grow = S(0.5, 0.64, u), heal = S(0.84, 0.95, u);
    // the flat line marches; where the ice is, its dashes give way
    const march = frac(u * 14);
    flat.forEach((d, i) => {
      const x = X0 + (i + march) * SP, hole = cut * (1 - heal) * (1 - S(0.5, 0.66, Math.abs(x)));
      d.position.set(x, floorY, 0); d.rotation.z = 0;
      show(d, (1 - hole) * S(X0 - 0.02, X0 + 0.22, x) * (1 - S(1.04, 1.26, x)));
      d.position.y += 0.07 * bump(u, 0.2, 0.27) * (1 - S(0.5, 1.2, Math.abs(x))) ;
    });
    // the loose end: rears up, sweeps about, then throws an arch over the ice
    const sweep = env(u, 0.27, 0.32, 0.46, 0.52);
    const ang = 1.75 + 0.75 * sin((u - 0.3) * TAU * 5.5);
    const feel = [[-0.62, floorY], [-0.66, 0.55], [-0.62 + cos(ang) * 0.45, 0.75 + 0.3 * sin(ang)], [-0.62 + cos(ang) * 0.75, 0.75 + 0.55 * sin(ang)]];
    const over = [[-0.62, floorY], [-0.66, 1.8], [0.66, 1.8], [0.62, floorY]];
    const P = feel.map((q, i) => [L(q[0], over[i][0], grow), L(q[1], over[i][1], grow)]);
    const have = env(u, 0.25, 0.31, 0.86, 0.95), flatten = 1 - 0.92 * heal;
    arch.forEach((d, i) => {
      const t = i / 10, q = bz(P, t), q2 = bz(P, min(1, t + 0.04)), q1 = bz(P, max(0, t - 0.04));
      d.position.set(q[0], floorY + (q[1] - floorY) * flatten, 0); d.rotation.z = Math.atan2((q2[1] - q1[1]) * flatten, q2[0] - q1[0]);
      show(d, have * S(t * 0.6, t * 0.6 + 0.4, S(0.26, 0.4, u)) * (i % 2 ? S(0.2, 0.9, grow) : 1) * (i === 10 ? 1 - 0.9 * (1 - grow) : 1));
      if (i === 10) { head.position.set(q[0], d.position.y, 0); head.rotation.z = d.rotation.z; show(head, have * S(0.3, 0.4, u) * (1 - S(0.66, 0.7, u))); }
    });
    // the dot: rides in, stops short at the break, waits, goes over, leaves; the next one rolls in
    let x = 0, y = floorY + 0.29, size = 1;
    if (u < 0.3) { x = keys(u, [[0, -1.05], [0.2, -0.82], [0.3, -0.82]])[0] + 0.1 * bump(u, 0.2, 0.25); y += 0.16 * bump(u, 0.21, 0.27); }
    else if (u < 0.66) { x = -0.82 - 0.12 * bump(u, 0.3, 0.42); y += 0.05 * sin(u * TAU * 12) * env(u, 0.3, 0.36, 0.6, 0.66); }
    else if (u < 0.82) { const s = S(0.66, 0.82, u); if (s < 0.1) x = L(-0.82, -0.62, s / 0.1); else if (s > 0.9) x = L(0.62, 0.82, (s - 0.9) / 0.1); else { const q = bz(over, (s - 0.1) / 0.8); x = q[0]; y = max(floorY, q[1]) + 0.29; } }
    else if (u < 0.91) { x = L(0.82, 1.15, S(0.82, 0.91, u)); size = 1 - S(0.85, 0.91, u); }
    else { x = L(-1.15, -1.05, S(0.91, 1, u)); size = S(0.91, 0.97, u); }
    dot.position.set(x, y + 0.07 * bump(u, 0.82, 0.86), 0); show(dot, size);
    const sq = 1 + 0.25 * bump(u, 0.2, 0.235) - 0.15 * bump(u, 0.42, 0.5);
    dot.scale.x *= 1 / sq; dot.scale.y *= sq;
    // the icicle falls, sticks, and at last melts away
    const fall = min(1, max(0, (u - 0.11) / 0.095));
    ice.position.set(0, L(0.7, 0.0, fall * fall), 0); ice.rotation.z = 0.1 * bump(u, 0.2, 0.25) * sin(u * 300) + 0.06 * S(0.2, 0.22, u);
    const melt = S(0.84, 0.97, u);
    ice.visible = u > 0.04 && melt < 0.98; const app = S(0.04, 0.11, u);
    ice.scale.set(app * (1 - melt * 0.6), max(0.001, app * (1 - melt)), app * (1 - melt * 0.6));
    chips.forEach((c, i) => { c.position.set(i ? 0.25 : -0.25, 0.2, 0.3); show(c, bump(u, 0.195, 0.28)); });
  } };
}
sketch('dotted-route-internet', dashed, 1.18, 0.78, 0, 8);

// ---------------------------------------------------------------- the stuffed windsock
function windsock() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const POLE = '#5a6378', OR = '#ff7a2a', WH = '#fff3df';
  const legs = [link(R, POLE, 0.06), link(R, POLE, 0.06), link(R, POLE, 0.075)];
  const feet = [ball(R, '#39405a', 0.1, 0, 0, 0, 1.4, 0.65, 1), ball(R, '#39405a', 0.1, 0, 0, 0, 1.4, 0.65, 1)];
  const hoop = grp(R); const ring = add(hoop, new THREE.TorusGeometry(0.43, 0.055, 8, 24), '#ffd23a'); ring.rotation.y = Math.PI / 2;
  const NS = 8;
  const segs = Array.from({ length: NS }, (_, i) => { const o = add(R, new THREE.CylinderGeometry(1, 1, 1, 14, 1, true), i % 2 ? WH : OR); const t = own(o); t.transparent = true; t.opacity = 0.55; t.depthWrite = false; o.renderOrder = 2; o.userData.detached = true; return o; });
  const hems = Array.from({ length: NS }, (_, i) => { const o = add(R, new THREE.TorusGeometry(1, 0.075, 6, 22), i % 2 ? '#e0591a' : '#e8c9a0'); o.userData.detached = true; return o; });
  const balls = Array.from({ length: 5 }, (_, i) => { const g = grp(R); g.userData.detached = true; ball(g, i === 4 ? '#ff1f45' : '#56648c', i === 4 ? 0.13 : 0.19, 0, 0, 0); ball(g, '#ffffff', 0.04, 0.05, 0.07, 0.11); return g; });
  const MX = 0.95, MY = 1.22;
  // when each ball is at the mouth (in), and leaves the tail (out); first in, first out
  const IN = [0.06, 0.13, 0.2, 0.27, 0.35], OUT = [0.5, 0.58, 0.66, 0.74, 0.86];
  return { G, tick(u) {
    // where each ball is along the sock: 0 at the mouth, 1 at the tail
    const pos = IN.map((tin, i) => {
      if (u < tin) return null;
      let s = 0.95 * S(tin, tin + 0.1, u);
      s = min(s, 0.95 - 0.19 * i + 0.19 * [0, 1, 2, 3].filter((j) => j < i).reduce((a, j) => a + S(OUT[j], OUT[j] + 0.05, u), 0));
      return s;
    });
    const load = IN.reduce((a, tin, i) => a + (i === 4 ? 0.5 : 1) * S(tin, tin + 0.07, u) * (1 - S(OUT[i], OUT[i] + 0.06, u)), 0) / 4.5;
    const relief = u > 0.88 ? sin((u - 0.88) * TAU * 14) * (1 - S(0.9, 1, u)) : 0;
    const gulp = max(...IN.map((t) => bump(u, t - 0.035, t + 0.035)));
    const br = sin(u * TAU * 4);
    const mx = MX + 0.03 * br, my = MY - 0.17 * load + 0.16 * relief + 0.03 * br;
    const look = 0.22 * sin(u * TAU * 2) * (1 - load) - 0.25 * load * (1 - gulp);
    hoop.position.set(mx, my, 0); hoop.rotation.z = look + 0.12 * gulp; hoop.scale.setScalar(1 + 0.22 * gulp);
    // the sock: flutters when empty, sags to the snow when full
    const C = [[mx, my]]; let x = mx, y = my;
    const rad = [];
    for (let i = 0; i < NS; i++) {
      const s = (i + 1) / NS;
      let r = L(0.4, 0.14, s);
      pos.forEach((p, j) => { if (p === null) return; const gone = S(OUT[j], OUT[j] + 0.03, u); r = max(r, L(j === 4 ? 0.2 : 0.3, 0, gone) * max(0, 1 - Math.abs(s - p) * 4.5) + r * 0.45 * (1 - gone) * max(0, 1 - Math.abs(s - p) * 6)); });
      const ang = -0.16 - load * 0.8 * sin(Math.PI * min(1, s * 0.8)) + (1 - load) * 0.3 * sin(u * TAU * 8 - i * 0.9) * s + 0.5 * relief * s;
      const y2 = max(y + sin(ang) * 0.25, r + 0.01), dy = min(0.24, Math.abs(y2 - y)); x -= Math.sqrt(0.0625 - dy * dy); y = y2;
      C.push([x, y]); rad.push(r);
    }
    for (let i = 0; i < NS; i++) {
      const a = C[i], b = C[i + 1], r0 = i ? rad[i - 1] : 0.42, r1 = rad[i];
      const dx = a[0] - b[0], dy = a[1] - b[1], d = Math.hypot(dx, dy) || 0.001;
      const o = segs[i]; const rr = (r0 + r1) / 2;
      o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); o.quaternion.setFromUnitVectors(UP, VA.set(dx / d, dy / d, 0)); o.scale.set(rr, d, rr);
      hems[i].position.set(b[0], b[1], 0); hems[i].quaternion.setFromUnitVectors(VA.set(0, 0, 1), VB.set(dx / d, dy / d, 0)); hems[i].scale.set(r1, r1, r1);
    }
    const along = (s) => { const k = min(NS - 1, floor(s * NS)), t = s * NS - k; return [L(C[k][0], C[k + 1][0], t), L(C[k][1], C[k + 1][1], t)]; };
    balls.forEach((b, i) => {
      const tin = IN[i], p = pos[i];
      if (p === null) { // blown in from the right
        const k = S(tin - 0.09, tin, u); b.position.set(L(1.3, mx, k), my + 0.3 * sin(Math.PI * k) * (i % 2 ? 1 : -0.5), 0); show(b, S(tin - 0.09, tin - 0.04, u)); return; }
      const q = along(min(0.999, p)); const e = min(1, max(0, (u - OUT[i]) / 0.06));
      if (u < OUT[i]) { b.position.set(q[0], q[1], 0); show(b, 1); }
      else { const t = C[NS]; b.position.set(t[0] - 0.16 * e - (i === 4 ? 0.06 * e : 0), L(t[1], 0.15, e * e) + (i === 4 ? 0.5 : 0.12) * sin(Math.PI * e), 0.25 * e); show(b, (i === 4 ? 1 + 0.6 * bump(u, 0.86, 0.93) : 1) * (1 - S(OUT[i] + 0.06, OUT[i] + 0.11, u))); }
    });
    // the pole: bent, on a forked foot; shifts its weight and lifts a foot when light
    const step = (1 - load) * (bump(u, 0.93, 0.985) + bump(u, 0.01, 0.05)), step2 = (1 - load) * bump(u, 0.96, 1.0);
    const hip = [mx - 0.18 - 0.08 * load, 0.42 - 0.05 * load];
    place(legs[2], [mx - 0.02, my - 0.42, 0], [hip[0], hip[1], 0]);
    feet.forEach((f, i) => { const z = i ? -0.3 : 0.3, fx = hip[0] + (i ? -0.14 : 0.2), fy = 0.07 + 0.14 * (i ? step2 : step); f.position.set(fx, fy, z); place(legs[i], [hip[0], hip[1], 0], [fx, fy, z]); });
  } };
}
sketch('full-windsock-internet', windsock, 1.16, 0.78, 0, 8);

// ---------------------------------------------------------------- the late picture
function lateFrame() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const GOLD = '#ffc53d', GOLD2 = '#c98a1a';
  // the market stall it waits behind
  const stall = grp(R, -1.08, 0, 0.05); stall.userData.detached = true; bx(stall, '#8a5a3a', 0.5, 0.62, 0.36, 0, 0.31, 0); bx(stall, '#a86f48', 0.58, 0.08, 0.44, 0, 0.66, 0); for (let i = 0; i < 3; i++) bx(stall, i % 2 ? '#fff0da' : '#e0524a', 0.17, 0.5, 0.05, (i - 1) * 0.17, 0.32, 0.2);
  // the two buttons on a sprung post
  const post = link(R, '#6b7390', 0.07), foot = bx(R, '#4a5270', 0.62, 0.08, 0.4, 0.55, 0.04, 0);
  const button = (c, c2, mark) => { const g = grp(R), f = grp(g); bx(g, c2, 0.88, 0.38, 0.22, 0, 0, -0.03); bx(f, c, 0.78, 0.3, 0.16, 0, 0, 0.12);
    if (mark) { rod(f, '#ffffff', [-0.13, 0.01, 0.22], [-0.04, -0.08, 0.22], 0.038); rod(f, '#ffffff', [-0.04, -0.08, 0.22], [0.14, 0.09, 0.22], 0.038); }
    else { rod(f, '#ffffff', [-0.09, -0.09, 0.22], [0.09, 0.09, 0.22], 0.038); rod(f, '#ffffff', [-0.09, 0.09, 0.22], [0.09, -0.09, 0.22], 0.038); }
    return { g, f }; };
  const green = button('#37c964', '#1d7d3e', true), red = button('#ff4a4a', '#9c2430', false);
  const F = grp(R), Fr = grp(F);
  bx(Fr, GOLD, 1.04, 0.14, 0.16, 0, 0.39, 0); bx(Fr, GOLD, 1.04, 0.14, 0.16, 0, -0.39, 0); bx(Fr, GOLD, 0.14, 0.92, 0.17, -0.45, 0, 0); bx(Fr, GOLD, 0.14, 0.92, 0.17, 0.45, 0, 0);
  for (const x of [-0.46, 0.46]) for (const y of [-0.4, 0.4]) ball(Fr, GOLD2, 0.11, x, y, 0.04);
  const pic = grp(Fr, 0, 0, -0.01); pic.userData.detached = true; bx(pic, '#8fd4ff', 0.8, 0.66, 0.03, 0, 0, 0); ball(pic, '#fff06a', 0.11, 0.2, 0.15, 0.02, 1, 1, 0.3);
  add(pic, prism([[-0.4, -0.33], [-0.12, 0.08], [0.06, -0.14], [0.17, -0.02], [0.4, -0.33]], 0.02, 0.003), '#3f9a58', 0, 0, 0.01);
  const legs = [-1, 1].map((k) => ({ l: link(F, GOLD2, 0.055), f: ball(F, '#7a5214', 0.1, 0, 0, 0, 1.4, 0.7, 1.2), k }));
  const ptr = pointer(R, 1.15), hit = burst(R, '#ff3a3a', 0.3, 0.55, 10), dust = [-1, 1].map(() => burst(R, '#fff0da', 0.08, 0.22, 6));
  const BX = 0.55, Y = 0.82, GAP = 0.45;
  return { G, tick(u) {
    // peek, peek again, run, leap, land, look; then slink back
    const run = S(0.3, 0.43, u), leap = min(1, max(0, (u - 0.43) / 0.1)), back = S(0.82, 0.97, u);
    const down = S(0.515, 0.55, u) * (1 - S(0.83, 0.9, u));
    const spring = u > 0.55 && u < 0.83 ? sin((u - 0.55) * 110) * 0.07 * (1 - S(0.55, 0.68, u)) : 0;
    const gy = Y - GAP * down - spring, ry = Y + GAP - GAP * down - spring * 1.3;
    const press = bump(u, 0.615, 0.7), press2 = env(u, 0.63, 0.665, 0.74, 0.8);
    green.g.position.set(BX, gy, 0); red.g.position.set(BX, ry, 0); red.f.position.z = -0.09 * press; red.g.scale.set(1 + 0.08 * press, 1 - 0.14 * press, 1);
    place(post, [BX, 0.06, -0.1], [BX, gy - 0.1, -0.1]);
    // the frame
    const br = sin(u * TAU * 6), peek = bump(u, 0.03, 0.13) * 0.55 + bump(u, 0.17, 0.3);
    const wait = [-0.74 + 0.3 * peek, 0.74 + 0.1 * peek + 0.012 * br];
    const jump = [-0.42, 0.62], land = [BX, ry + 0.66];
    let x = wait[0], y = wait[1], z = -0.3, tilt = -0.16 - 0.34 * peek, sx = 1, sy = 1, nod = 0;
    if (u >= 0.3 && u < 0.43) { x = L(wait[0], jump[0], run); y = L(wait[1], jump[1], run) + 0.09 * Math.abs(sin(run * Math.PI * 3)); tilt = L(tilt, -0.55, S(0.3, 0.35, u)); z = L(-0.3, 0.02, run); const c = bump(u, 0.39, 0.45); sy = 1 - 0.18 * c; sx = 1 + 0.12 * c; }
    else if (u >= 0.43 && u < 0.82) { z = 0.02; x = L(jump[0], land[0], S(0.3, 1, leap)); y = leap < 1 ? L(jump[1], Y + GAP + 0.66, S(0, 0.6, leap)) + 0.03 * sin(Math.PI * leap) : land[1]; tilt = L(-0.55, 0, leap); const sq = bump(u, 0.515, 0.57); sy = 1 - 0.3 * sq; sx = 1 + 0.2 * sq; nod = 0.55 * env(u, 0.66, 0.71, 0.77, 0.82); tilt = -0.24 * env(u, 0.66, 0.72, 0.77, 0.82) + (u < 0.53 ? tilt : 0); }
    else if (u >= 0.82) { x = L(land[0], wait[0], back); y = L(Y + GAP + 0.66 - GAP * down, wait[1], back) + 0.3 * sin(Math.PI * back); z = L(0.02, -0.3, back); tilt = L(0, -0.16, back); }
    F.position.set(x, y, z); Fr.rotation.set(nod, 0, tilt); Fr.scale.set(sx, sy, 1); Fr.position.y = -0.46 * (1 - sy);
    show(pic, max(0.02, env(u, 0.55, 0.68, 0.84, 0.9))); pic.visible = u > 0.55 && u < 0.9;
    const running = env(u, 0.3, 0.33, 0.41, 0.44), tuck = env(u, 0.43, 0.47, 0.49, 0.53);
    legs.forEach(({ l, f, k }) => {
      const c = cos(tilt), s = sin(tilt), hx = k * 0.3, hy = -0.44;
      const hip = [c * hx - s * hy, (s * hx + c * hy) * sy + Fr.position.y];
      const stride = sin(run * Math.PI * 6 + (k > 0 ? Math.PI : 0)) * running;
      const floorY = y < 1.0 && u < 0.43 || u > 0.95 ? 0.07 - y : hip[1] - 0.2 + 0.1 * tuck;
      const sit = env(u, 0.49, 0.53, 0.81, 0.86);
      const ft = [L(hip[0] + 0.16 * stride + k * 0.06, hip[0] + k * 0.3, sit), L(floorY + 0.16 * max(0, stride), hip[1] - 0.04, sit)];
      place(l, [hip[0], hip[1], 0], [ft[0], ft[1], 0.02]); f.position.set(ft[0], ft[1], 0.04);
    });
    // the pointer closes in on the green button, and by the time it presses, red is there
    const [px, py] = keys(u, [[0, 1.02, 0.62], [0.25, 1.02, 0.66], [0.45, 0.66, 0.82], [0.6, 0.68, 0.8], [0.655, 0.66, 0.8], [0.72, 0.72, 0.74], [0.8, 0.95, 0.66], [1, 1.02, 0.62]]);
    ptr.position.set(px + 0.015 * sin(u * TAU * 9), py, 0.42 - 0.14 * press);
    hit.position.set(BX + 0.05, Y, 0.34); show(hit, press2); hit.rotation.z = 0.4 * u;
    dust.forEach((d, i) => { d.position.set(BX + (i ? 0.55 : -0.55), Y + 0.18, 0.2); show(d, bump(u, 0.515, 0.6)); });
  } };
}
sketch('late-frame-browser', lateFrame, 1.42, 1.16, 0, 7);

// ---------------------------------------------------------------- error 418
function teapot() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.4;
  const CH = '#f6f4ee', BLUE = '#3565d8', TEA = '#d98a1f';
  const P = grp(R), T = grp(P), Y = grp(T);
  ball(Y, CH, 0.56, 0, 0, 0, 1.04, 0.9, 1.04);
  const band = add(Y, new THREE.TorusGeometry(0.555, 0.065, 8, 40), BLUE, 0, -0.06, 0); band.rotation.x = Math.PI / 2; band.scale.set(1.025, 1.025, 1);
  const rim = add(Y, new THREE.TorusGeometry(0.29, 0.045, 8, 28), BLUE, 0, 0.45, 0); rim.rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ball(Y, BLUE, 0.055, cos(a) * 0.53, 0.19, sin(a) * 0.53); }
  // spout: a tapering curve of beads; handle: a loop
  const curve = new THREE.CatmullRomCurve3([[0.42, -0.16, 0], [0.72, -0.04, 0], [0.82, 0.24, 0], [0.99, 0.36, 0]].map((q) => new THREE.Vector3(...q)));
  for (let i = 0; i < 14; i++) { const t = i / 13, p = curve.getPoint(t); ball(Y, i > 11 ? BLUE : CH, L(0.17, 0.075, t), p.x, p.y, 0); }
  tube(Y, BLUE, [[-0.46, 0.26, 0], [-0.83, 0.3, 0], [-0.93, 0, 0], [-0.77, -0.24, 0], [-0.46, -0.24, 0]], 0.07);
  const hinge = grp(Y, -0.27, 0.48, 0), lid = grp(hinge, 0.27, 0, 0);
  ball(lid, CH, 0.29, 0, 0, 0, 1, 0.55, 1); ball(lid, BLUE, 0.1, 0, 0.2, 0);
  const feet = [[0.3, 0.26], [-0.34, 0.22], [0.02, -0.34]].map(([x, z]) => ({ x, z, o: ball(Y, BLUE, 0.12, x, -0.53, z, 1.1, 0.95, 1.1) }));
  const cup = (body, liquid, mark) => { const g = grp(R); g.userData.detached = true; add(g, new THREE.CylinderGeometry(0.22, 0.17, 0.36, 20, 1, true), body, 0, 0.19, 0); add(g, new THREE.CylinderGeometry(0.17, 0.17, 0.03, 20), body, 0, 0.02, 0);
    const lip = add(g, new THREE.TorusGeometry(0.22, 0.025, 6, 24), body, 0, 0.37, 0); lip.rotation.x = Math.PI / 2; const h = add(g, new THREE.TorusGeometry(0.11, 0.035, 8, 16), body, 0.23, 0.2, 0);
    const liq = add(g, new THREE.CylinderGeometry(0.19, 0.19, 0.03, 20), liquid, 0, 0.3, 0);
    if (mark === 'bean') { ball(g, '#5a3018', 0.11, 0, 0.19, 0.2, 0.8, 1.15, 0.35); rod(g, '#f6e2c4', [0.02, 0.08, 0.245], [-0.02, 0.3, 0.245], 0.014); }
    else { ball(g, '#4bbf5a', 0.1, 0, 0.2, 0.2, 0.7, 1.2, 0.3); rod(g, '#e9ffe9', [-0.01, 0.1, 0.235], [0.01, 0.29, 0.235], 0.012); }
    return { g, liq, h }; };
  const coffee = cup('#e8c08a', '#f6f4ee', 'bean'), tea = cup('#9fd8ff', TEA, 'leaf');
  tea.h.position.x = -0.23;
  const stream = link(R, TEA, 0.045); stream.userData.detached = true;
  const sign = grp(R); sign.userData.detached = true; bx(sign, '#23283c', 0.86, 0.48, 0.07, 0, 0, 0); bx(sign, '#ffd23a', 0.94, 0.56, 0.04, 0, 0, -0.04); [4, 1, 8].forEach((n, i) => digit(sign, n, (i - 1) * 0.26, -0.14, 0.05, '#ffffff', 0.07));
  const no = burst(R, '#ff5a4a', 0.1, 0.27, 6);
  const puffs = [0, 1, 2].map(() => { const o = ball(R, '#ffffff', 0.09, 0, 0, 0); o.userData.detached = true; return o; });
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    // turns its back on the coffee, pours to the left, turns round again
    const turn = S(0.27, 0.36, u) * (1 - S(0.85, 0.94, u));
    const lean = -0.24 * env(u, 0.12, 0.18, 0.23, 0.27) + 0.13 * bump(u, 0.23, 0.3);
    const tip = 0.34 * env(u, 0.55, 0.63, 0.76, 0.82) - 0.14 * bump(u, 0.5, 0.57);
    const hop = 0.24 * bump(u, 0.27, 0.36) + 0.22 * bump(u, 0.85, 0.94);
    const rattle = env(u, 0.36, 0.39, 0.46, 0.5);
    P.position.set(0, 0.65 + 0.015 * br + hop + 0.05 * rattle * Math.abs(sin(u * TAU * 24)), 0);
    T.rotation.z = lean + tip + 0.03 * sin(u * TAU * 3) * (1 - turn);
    Y.rotation.y = -Math.PI * turn; Y.scale.set(1 - 0.02 * br, 1 + 0.025 * br, 1 - 0.02 * br);
    hinge.rotation.z = rattle * (0.35 + 0.35 * sin(u * TAU * 24)) + 0.22 * bump(u, 0.09, 0.16) + 0.45 * env(u, 0.42, 0.45, 0.48, 0.53);
    feet.forEach((f, i) => { f.o.position.y = -0.53 + 0.1 * (i === 0 ? bump(u, 0.02, 0.07) + bump(u, 0.07, 0.11) : 0); });
    // the coffee cup slides up, asks, is refused, droops away
    const cin = S(0.04, 0.17, u), cout = S(0.6, 0.78, u);
    coffee.g.position.set(L(L(1.3, 1.14, cin), 1.26, cout), 0.2 * bump(u, 0.17, 0.22) + 0.14 * bump(u, 0.22, 0.26), 0.12);
    coffee.g.rotation.z = 0.1 * env(u, 0.16, 0.19, 0.25, 0.3) - 0.3 * env(u, 0.42, 0.5, 0.72, 0.8);
    coffee.liq.visible = false; show(coffee.g, env(u, 0.03, 0.1, 0.72, 0.8));
    // the tea cup arrives on the other side and is filled
    const tin = S(0.42, 0.55, u), tout = S(0.86, 0.99, u);
    tea.g.position.set(L(L(-1.34, -1.12, tin), -1.34, tout), 0.2 * bump(u, 0.8, 0.86), 0.04);
    show(tea.g, env(u, 0.41, 0.5, 0.92, 0.99));
    const full = S(0.62, 0.76, u); tea.liq.position.y = L(0.05, 0.33, full); tea.liq.scale.set(L(0.85, 1.1, full), 1, L(0.85, 1.1, full));
    // the tea stream from the spout's tip
    const a = T.rotation.z, tx = -0.99, ty = 0.36, sx = tx * cos(a) - ty * sin(a), sy = P.position.y + tx * sin(a) + ty * cos(a);
    const flow = env(u, 0.615, 0.65, 0.74, 0.78);
    place(stream, [sx, sy, 0], [-1.1, max(0.1, tea.liq.position.y), 0.02]); stream.scale.x = stream.scale.z = max(0.001, flow); stream.visible = flow > 0.05;
    // the sign pops out of the lid
    const up = S(0.4, 0.47, u), gone = S(0.56, 0.62, u);
    sign.position.set(0.14, L(1.05, 1.74, up) + 0.07 * bump(u, 0.46, 0.51) + 0.02 * br, 0.2); sign.rotation.z = 0.07 * sin(u * TAU * 7);
    show(sign, up * (1 - gone));
    puffs.forEach((o, i) => { const k = min(1, max(0, (u - 0.38 - i * 0.025) / 0.13)); o.position.set(0.1 + (i - 1) * 0.24 * k, 1.15 + 0.35 * k, 0); show(o, sin(Math.PI * k) * 1.2); });
    no.position.set(0.95, 0.85, 0.3); show(no, bump(u, 0.29, 0.38));
  } };
}
sketch('teapot-418-browser', teapot, 1.33, 0.92, 0, 8.5);

// ---------------------------------------------------------------- the endless roll
function roll() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.3; // a fixed stage: nothing but the cloth travels
  const CL = '#f4ead2', EDGE = '#d9452f', WOOD = '#a86a34', DARK = '#6e4320';
  const CARD = ['#3f9ae0', '#37b86a', '#e8a12f', '#a066d0', '#ef6f9a'];
  const Rr = 0.45, RY = 1.96;
  for (const x of [-0.92, 0.92]) { rod(R, WOOD, [x, 0, 0], [x, RY, 0], 0.075); ball(R, DARK, 0.13, x, RY, 0); bx(R, DARK, 0.26, 0.09, 0.66, x, 0.045, 0); }
  const RL = grp(R, 0, RY, 0), spin = grp(RL);
  rod(spin, DARK, [-0.92, 0, 0], [0.92, 0, 0], 0.07);
  const body = add(spin, new THREE.CylinderGeometry(Rr, Rr, 1.34, 36), CL); body.rotation.z = Math.PI / 2;
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; for (const x of [-0.53, 0.53]) { const q = bx(spin, CARD[i], 0.2, 0.3, 0.07, x, sin(a) * (Rr - 0.01), cos(a) * (Rr - 0.01)); q.rotation.x = -a; } }
  for (const k of [-1, 1]) { const e = add(spin, new THREE.TorusGeometry(Rr - 0.03, 0.05, 8, 36), EDGE, k * 0.67, 0, 0); e.rotation.y = Math.PI / 2;
    tube(spin, EDGE, Array.from({ length: 40 }, (_, i) => { const t = i / 39, a = t * TAU * 2.4; return [k * 0.69, cos(a) * (0.08 + 0.26 * t), sin(a) * (0.08 + 0.26 * t)]; }), 0.035); }
  // the cloth hangs from the front of the roll; its pictures are fixed to it and come out from under the roll
  const sheet = bx(R, CL, 1.06, 1, 0.05, 0, 0, Rr), hems = [-1, 1].map((k) => bx(R, EDGE, 0.08, 1, 0.07, k * 0.53, 0, Rr));
  const C = CARD.map((c, i) => { const g = grp(R); bx(g, c, 0.8, 0.34, 0.03, 0, 0, 0); ball(g, '#fff06a', 0.07, i % 2 ? 0.24 : -0.24, 0.06, 0.02, 1, 1, 0.3); bx(g, '#ffffff', 0.34, 0.05, 0.02, i % 2 ? -0.13 : 0.13, 0.04, 0.02); bx(g, '#ffffff', 0.48, 0.05, 0.02, i % 2 ? -0.06 : 0.06, -0.08, 0.02); return g; });
  // the end flag, sewn to the cloth's bottom edge
  const flag = grp(R); const hem = bx(flag, EDGE, 1.16, 0.09, 0.09, 0, 0, 0);
  bx(flag, '#23283c', 0.82, 0.38, 0.06, 0, -0.23, 0); bx(flag, '#ffd23a', 0.9, 0.05, 0.07, 0, -0.43, 0);
  const LET = [[-0.27, ['111', '100', '110', '100', '111']], [0, ['1001', '1101', '1111', '1011', '1001']], [0.28, ['110', '101', '101', '101', '110']]];
  for (const [at, rows] of LET) rows.forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') bx(flag, '#ffffff', 0.052, 0.056, 0.02, at + (i - (row.length - 1) / 2) * 0.052, -0.12 - j * 0.054, 0.04); }));
  const ptr = pointer(R, 1.2), dash = [0, 1, 2].map((i) => { const o = rod(R, '#ffffff', [0, -0.1, 0], [0, 0.1, 0], 0.028); o.userData.detached = true; return o; });
  const glee = [-1, 1].map((k) => burst(R, '#fff06a', 0.1, 0.24, 7));
  const Y0 = 1.34, Y1 = 0.99, Y2 = 0.56; // where the cloth ends: at first, after one length, after a longer one
  return { G, tick(u) {
    // the cloth's bottom edge: drops, drops further, is reeled back up
    const drop1 = S(0.25, 0.33, u), drop2 = S(0.53, 0.66, u), reel = S(0.81, 0.95, u);
    const sway = 0.035 * sin(u * TAU * 4) * (drop1 * (1 - drop2 * 0.5));
    const bounce = -0.07 * bump(u, 0.32, 0.39) - 0.08 * bump(u, 0.65, 0.72);
    const yb = L(L(L(Y0, Y1, drop1), Y2, drop2), Y0, reel) + bounce + 0.012 * sin(u * TAU * 6);
    const pay = Y0 - (L(L(L(Y0, Y1, drop1), Y2, drop2), Y0, reel)); // length paid out: the roll turns by it
    spin.rotation.x = pay / Rr * 2;
    // the roll: tips to look at the pointer, winds up, lurches, then preens
    const lookR = env(u, 0.12, 0.17, 0.21, 0.24) + env(u, 0.41, 0.46, 0.49, 0.52);
    const wind = bump(u, 0.21, 0.27) + bump(u, 0.48, 0.55);
    const lurch = bump(u, 0.26, 0.37) + 1.3 * bump(u, 0.56, 0.7);
    const preen = env(u, 0.68, 0.71, 0.79, 0.82);
    const br = sin(u * TAU * 5);
    RL.position.set(0, RY + 0.05 * wind - 0.05 * lurch + 0.09 * preen * Math.abs(sin((u - 0.68) * TAU * 12)), 0);
    RL.rotation.z = -0.19 * lookR + 0.08 * preen * sin((u - 0.68) * TAU * 12);
    const puff = 1 + 0.015 * br + 0.07 * preen;
    RL.scale.set(1 - 0.06 * wind + 0.05 * lurch, puff + 0.08 * wind - 0.07 * lurch, puff + 0.08 * wind - 0.07 * lurch);
    const top = RY, len = top - yb;
    for (const o of [sheet, ...hems]) { o.position.set(o === sheet ? 0 : o.position.x, yb + len / 2, Rr); o.scale.y = len; o.rotation.z = 0; }
    C.forEach((g, i) => {
      const y = yb + 0.25 + i * 0.4, k = S(RY - 0.22, RY - 0.52, y);
      g.position.set(0, y, Rr + 0.035); g.visible = k > 0.03; g.scale.set(1, max(0.001, k), 1);
    });
    flag.position.set(sway, yb, Rr + 0.02); flag.rotation.z = sway * 1.6 + 0.05 * bump(u, 0.33, 0.45) * sin(u * TAU * 20);
    // the pointer creeps up on the flag, is dropped, follows, is dropped again, and wilts
    const [px, py, droop] = keys(u, [[0, 1.3, 1.0, 0], [0.11, 1.08, 1.12, 0], [0.19, 0.62, 1.15, 0], [0.22, 0.48, 1.15, 0], [0.27, 0.56, 1.18, 0], [0.34, 0.62, 1.2, 0], [0.4, 0.72, 1.0, 0], [0.47, 0.5, 0.79, 0], [0.5, 0.45, 0.78, 0], [0.56, 0.58, 0.82, 0], [0.65, 0.78, 0.86, 0], [0.76, 0.98, 0.42, 1], [0.84, 1.0, 0.38, 1], [0.95, 1.3, 1.0, 0], [1, 1.3, 1.0, 0]]);
    ptr.position.set(px + 0.02 * sin(u * TAU * 9) * (1 - droop), py, Rr + 0.3); ptr.rotation.z = 1.9 * droop + 0.08 * sin(u * TAU * 30) * env(u, 0.76, 0.78, 0.81, 0.83); ptr.scale.set(1, 1 - 0.14 * droop, 1);
    dash.forEach((o, i) => { o.position.set(-0.42 + i * 0.42, yb + 0.42, Rr + 0.14); show(o, (bump(u, 0.26, 0.35) + bump(u, 0.55, 0.68)) * (i === 1 ? 1.4 : 1)); });
    glee.forEach((g, i) => { g.position.set(i ? 1.08 : -1.08, 2.28, 0.2); show(g, bump(u, 0.69, 0.76) + bump(u, 0.75, 0.82)); });
  } };
}
sketch('endless-roll-browser', roll, 1.46, 1.22, 0, 8.5);

// ---------------------------------------------------------------- the corner waiter
function corner() {
  const G = new THREE.Group(), R = grp(G);
  const HW = 1.38, HH = 0.98, CY = 1.05, SW = 0.84, SH = 0.54;
  bx(R, '#141a30', HW * 2, HH * 2, 0.06, 0, CY, -0.28);
  const frame = [[0, HH + 0.07, HW * 2 + 0.28, 0.14], [0, -HH - 0.07, HW * 2 + 0.28, 0.14], [HW + 0.07, 0, 0.14, HH * 2], [-HW - 0.07, 0, 0.14, HH * 2]].map(([x, y, w, h]) => { const o = bx(R, '#8b93ac', w, h, 0.34, x, CY + y, -0.14); o.material = o.material.clone(); return o; });
  const fm = own(frame[0]); frame.forEach((o) => { o.material = fm; });
  const slab = grp(R); slab.userData.detached = true;
  const shape = new THREE.Shape(), w = SW / 2 - 0.05, h = SH / 2 - 0.05, r = 0.17;
  shape.moveTo(-w + r, -h); shape.lineTo(w - r, -h); shape.quadraticCurveTo(w, -h, w, -h + r); shape.lineTo(w, h - r); shape.quadraticCurveTo(w, h, w - r, h); shape.lineTo(-w + r, h); shape.quadraticCurveTo(-w, h, -w, h - r); shape.lineTo(-w, -h + r); shape.quadraticCurveTo(-w, -h, -w + r, -h);
  const body = add(slab, new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }), '#ff5a8a', 0, 0, -0.1), mat = own(body);
  const ghosts = [1, 2].map((i) => { const o = add(R, new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), '#ffffff'); own(o); o.userData.detached = true; return o; });
  const stars = [[-HW, HH], [-HW, HH], [-HW, HH]].map((_, i) => burst(R, ['#ffffff', '#ffe04a', '#ff6ab0'][i], 0.16 + 0.17 * i, 0.3 + 0.19 * i, 9 + i));
  const confetti = Array.from({ length: 26 }, (_, i) => { const o = bx(R, ['#ffe04a', '#ff6ab0', '#5ae0ff', '#7dff8a'][i % 4], 0.09, 0.09, 0.05, 0, 0, 0); o.userData.detached = true; return o; });
  const X = HW - SW / 2, Yh = HH - SH / 2;
  // where it turns (in half-widths of its room), and the near misses before the corner
  const way = [[-1, -0.1], [0.05, 1], [1, 0.2], [0.1, -1], [-1, 0.1], [-0.66, 1], [-1, 0.7], [0.3, -1], [1, -0.64], [0.6, -1], [-1, -0.55], [-0.45, -1], [1, -0.2], [-1, 1], [-0.45, -0.5]];
  const CORNER = 13;
  const d = way.map((a, i) => { const b = way[(i + 1) % way.length]; return Math.hypot((b[0] - a[0]) * X, (b[1] - a[1]) * Yh); });
  const COLS = ['#ff5a8a', '#4ad8ff', '#ffd23a', '#7dff8a', '#c58aff'].map((c) => new THREE.Color(c));
  // time of each turn: distance, with a held breath before the dash into the corner and a long stay in it
  const dur = d.map((v, i) => v * (i === CORNER - 1 ? 1.5 : 1)); const HOLD = 3.4; const total = dur.reduce((a, b) => a + b, 0) + HOLD;
  const T = []; let acc = 0; way.forEach((_, i) => { T.push(acc / total); acc += dur[i] + (i === CORNER ? HOLD : 0); });
  const hit = T[CORNER], leave = hit + HOLD / total, GW = new THREE.Color('#8b93ac'), WH = new THREE.Color('#ffffff'), YE = new THREE.Color('#ffe04a');
  const where = (u) => {
    u = frac(u); let i = way.length - 1; while (T[i] > u) i--;
    const a = way[i], b = way[(i + 1) % way.length];
    const t0 = i === CORNER ? leave : T[i], t1 = i === way.length - 1 ? 1 : T[i + 1];
    let k = min(1, max(0, (u - t0) / (t1 - t0)));
    if (i === CORNER - 1) k = k < 0.5 ? 0.12 * S(0, 0.5, k) - 0.0 : 0.12 + 0.88 * ((k - 0.5) / 0.5) ** 1.6;
    return { p: [L(a[0], b[0], k) * X, CY + L(a[1], b[1], k) * Yh], a, b, i };
  };
  return { G, tick(u) {
    const q = where(u), prev = where(u - 0.012), next = where(u + 0.012);
    let [x, y] = q.p;
    // squash against whichever wall it is touching
    let sx = 1, sy = 1;
    way.forEach((a, i) => { const dt = Math.abs(frac(u - T[i] + 0.5) - 0.5); const k = max(0, 1 - dt / 0.014); if (i === CORNER) return; if (Math.abs(a[0]) === 1) { sx -= 0.26 * k; sy += 0.2 * k; } if (Math.abs(a[1]) === 1) { sy -= 0.26 * k; sx += 0.18 * k; } });
    const inC = env(u, hit - 0.004, hit + 0.012, leave - 0.02, leave);
    const slam = bump(u, hit - 0.012, hit + 0.03);
    sx -= 0.28 * slam; sy -= 0.28 * slam;
    const wiggle = env(u, hit + 0.03, hit + 0.05, leave - 0.05, leave);
    const vx = next.p[0] - prev.p[0], vy = next.p[1] - prev.p[1];
    slab.rotation.set(0.22 * sin(u * TAU * 7), 0.28 * sin(u * TAU * 5), -0.12 * Math.sign(vx) * min(1, Math.abs(vy) * 4) * (1 - inC) + wiggle * 0.3 * sin((u - hit) * TAU * 26));
    const grow = 1 + 0.3 * env(u, hit + 0.02, hit + 0.06, leave - 0.06, leave - 0.01);
    // grown, it still sits snug in the corner
    x += inC * (SW / 2) * (grow - 1); y -= inC * (SH / 2) * (grow - 1);
    slab.position.set(x + (1 - sx) * SW / 2 * Math.sign(x) * (1 - inC), y + (1 - sy) * SH / 2 * Math.sign(y - CY) * (1 - inC), 0);
    slab.scale.set(sx * grow, sy * grow, 1);
    // colour: one change at every wall, blended
    let c = COLS[0].clone(); for (let i = 1; i < way.length; i++) c.lerp(COLS[i % COLS.length], S(T[i] - 0.008, T[i] + 0.014, u)); c.lerp(COLS[0], S(0.975, 0.999, u));
    mat.color.copy(c); if (wiggle > 0) mat.color.lerp(COLS[floor(frac((u - hit) * 14) * 5)], 0).lerp(WH, wiggle * (0.5 + 0.5 * sin((u - hit) * TAU * 30)) * 0.7);
    ghosts.forEach((g, i) => { const p = where(u - 0.014 * (i + 1)).p; g.position.set(p[0], p[1], -0.2 - 0.03 * i); g.scale.setScalar(0.72 - 0.2 * i); g.material.color.copy(c).multiplyScalar(0.4 - 0.12 * i); g.visible = inC < 0.3; });
    fm.color.copy(GW).lerp(YE, inC * (0.6 + 0.4 * sin((u - hit) * TAU * 30)));
    stars.forEach((s, i) => { s.position.set(-HW + 0.62, CY + HH - 0.55, -0.18); const k = env(u, hit + i * 0.02, hit + 0.04 + i * 0.02, hit + 0.09 + i * 0.02, hit + 0.15 + i * 0.02); show(s, k); s.rotation.z = 2 * (u - hit) * (i % 2 ? -1 : 1) * 3; });
    confetti.forEach((o, i) => { const k = min(1, max(0, (u - hit - 0.01) / (leave - hit + 0.02))), a = -0.04 - (i / 25) * 1.5, v = 0.8 + 1.5 * frac(i * 0.618); o.position.set(-X + cos(a) * v * S(0, 0.6, k) * 1.2, CY + Yh + sin(a) * v * S(0, 0.6, k) - 0.55 * k * k, 0.05); o.position.x = min(HW - 0.1, o.position.x); o.position.y = max(CY - HH + 0.08, o.position.y); o.rotation.z = k * 9 + i; show(o, k > 0 && k < 1 ? S(0, 0.08, k) * (1 - S(0.7, 1, k)) : 0); });
  } };
}
sketch('bouncing-slab-application', corner, 1.27, 1.05, 1, 9);

// ---------------------------------------------------------------- the door that will not shut
function door() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.5;
  const JAMB = '#b0362f', LEAF = '#2fa8a0', BR = '#ffd25a';
  const D = grp(R, -0.25, 0, 0), body = grp(D);
  bx(body, JAMB, 0.18, 1.72, 0.28, -0.53, 0.86, 0); bx(body, JAMB, 0.18, 1.72, 0.28, 0.53, 0.86, 0); bx(body, JAMB, 1.3, 0.18, 0.32, 0, 1.79, 0); bx(body, '#6a2a26', 0.88, 0.07, 0.3, 0, 0.035, 0);
  bx(body, '#141826', 0.88, 1.66, 0.03, 0, 0.87, -0.12);
  const hinge = grp(body, -0.43, 0.08, 0.04), leaf = grp(hinge, 0.43, 0, 0);
  bx(leaf, LEAF, 0.84, 1.6, 0.1, 0, 0.8, 0); bx(leaf, '#cdeeff', 0.46, 0.3, 0.12, 0, 1.3, 0);
  // the letter slot: wide, brass, with a flap that lifts
  bx(leaf, BR, 0.64, 0.18, 0.04, 0, 0.84, 0.07); bx(leaf, INK, 0.54, 0.07, 0.05, 0, 0.83, 0.08);
  const flap = grp(leaf, 0, 0.87, 0.11); bx(flap, '#c98a1a', 0.56, 0.08, 0.03, 0, -0.04, 0);
  // lamp over the lintel: its eye, with a lid that frowns
  ball(body, '#39405a', 0.2, 0, 1.91, 0.02, 1, 0.6, 1);
  const lamp = ball(body, '#ffffff', 0.2, 0, 2.05, 0.04), lm = own(lamp);
  const pupil = ball(body, INK, 0.075, 0.02, 2.05, 0.23), brow = bx(body, '#39405a', 0.42, 0.09, 0.14, 0, 2.2, 0.2);
  const rays = burst(body, '#ffb02a', 0.27, 0.42, 8); rays.position.set(0, 2.05, 0.0);
  // the foot: a big yellow sole with toes, on a bent leg from the bottom of the frame
  const foot = grp(body); foot.userData.detached = true;
  const sole = grp(foot); ball(sole, BR, 0.2, 0, -0.04, 0, 1.0, 1.25, 0.55); ball(sole, '#fff0b0', 0.11, 0, -0.07, 0.085, 1, 1.25, 0.45);
  // the sole faces us: one big toe and three small ones over it
  for (const [x, y, r] of [[-0.14, 0.27, 0.098], [0.02, 0.31, 0.07], [0.135, 0.27, 0.062], [0.22, 0.19, 0.055]]) { ball(sole, BR, r, x, y, 0); ball(sole, '#fff0b0', r * 0.5, x, y, r * 0.8, 1, 1, 0.5); }
  const thigh = link(foot, '#c98a1a', 0.085), shin = link(foot, '#c98a1a', 0.075), knee = ball(foot, '#c98a1a', 0.11, 0, 0, 0);
  const paws = [-0.53, 0.53].map((x) => ball(body, '#39405a', 0.13, x, 0.07, 0.02, 1.25, 0.6, 1.4));
  const ptr = pointer(R, 1.25);
  const sheet = grp(R); sheet.userData.detached = true; const paper = grp(sheet); bx(paper, '#ffffff', 0.44, 0.52, 0.025, 0, 0, 0); for (let i = 0; i < 5; i++) bx(paper, '#3a4a70', 0.32 - (i % 2) * 0.09, 0.04, 0.012, -(i % 2) * 0.045, 0.18 - i * 0.085, 0.02);
  const clack = [burst(R, '#fff3b0', 0.2, 0.42, 9), burst(R, '#9affb0', 0.22, 0.5, 11)];
  const OFF = new THREE.Color('#4a5068'), ON = new THREE.Color('#ff9a1f');
  /** a point on the leaf, in R: `lx` along it from the hinge, `h` up, `lz` out of its face, with the leaf open by a */
  const at = (a, lx, h, lz) => [-0.25 - 0.43 + lx * cos(a) - lz * sin(a), h, 0.04 + lx * sin(a) + lz * cos(a)];
  const mix3 = (p, q, k) => p.map((v, i) => L(v, q[i], k));
  return { G, tick(u) {
    // wide open; pushed to nearly shut and kicked back, twice; fed; shut; open again
    const [a] = keys(u, [[0, 1.45], [0.07, 1.45], [0.15, 0.55], [0.165, 0.55], [0.21, 1.45], [0.27, 1.45], [0.35, 0.55], [0.365, 0.55], [0.42, 1.45], [0.45, 1.45], [0.5, 0.55], [0.73, 0.55], [0.775, 0.0], [0.89, 0.0], [0.97, 1.45], [1, 1.45]]);
    hinge.rotation.y = -a;
    // the foot shoots into the gap, stays braced for the sheet, and is drawn back at the end
    const kick = max(S(0.12, 0.148, u) * (1 - S(0.23, 0.265, u)), S(0.32, 0.348, u) * (1 - S(0.7, 0.735, u)));
    const edge = at(0.55, 0.86, 0.46, 0), n = [sin(0.55), 0, -cos(0.55)];
    const tgt = [edge[0] + 0.2, 0.46, edge[2] + 0.13], rest = [0.5, 0.16, -0.05];
    const ankle = mix3(rest, tgt, kick), hip = [0.42, 0.08, 0.0], kn = mix3(hip, [0.92, 0.18, 0.34], kick);
    sole.position.set(...ankle); sole.scale.setScalar(max(0.001, 1.15 * S(0, 0.5, kick))); sole.rotation.z = -0.15 + 0.25 * (bump(u, 0.15, 0.2) + bump(u, 0.35, 0.4));
    place(thigh, hip, kn); place(shin, kn, ankle); knee.position.set(...kn); foot.visible = kick > 0.03;
    const glare = max(env(u, 0.14, 0.17, 0.25, 0.29), env(u, 0.34, 0.37, 0.45, 0.49));
    const lit = max(1 - S(0.685, 0.705, u), S(0.91, 0.95, u));
    lm.color.copy(OFF).lerp(ON, lit); lamp.scale.setScalar(1 + 0.25 * glare);
    pupil.position.set(0.02 + 0.08 * env(u, 0.05, 0.08, 0.62, 0.66), 2.05 - 0.02 * glare, 0.23 + 0.05 * glare); pupil.scale.setScalar(max(0.15, lit));
    brow.position.y = 2.3 - 0.14 * glare - 0.17 * (1 - lit); brow.rotation.z = -0.38 * glare;
    show(rays, glare); rays.rotation.z = u * 3;
    // the pointer pushes the door's upper edge, recoils, pushes again, then steps aside and waits
    const push = at(a, 0.8, 1.42, 0.12), aside = [0.95, 1.5, 0.75];
    const hold = max(env(u, 0.03, 0.07, 0.15, 0.18), env(u, 0.23, 0.27, 0.35, 0.38));
    const p = mix3(aside, push, hold);
    const rec = bump(u, 0.165, 0.25) + bump(u, 0.365, 0.45);
    ptr.position.set(p[0] + 0.3 * rec, p[1] + 0.22 * rec, p[2] + 0.1 * rec); ptr.rotation.z = -0.5 * rec;
    // the pointer brings the sheet to the slot; it turns flat and is swallowed a little at a time
    const carry = S(0.47, 0.55, u), flat = S(0.54, 0.58, u), eat = S(0.585, 0.675, u);
    const slot = at(0.55, 0.43, 0.91, 0.14), from = [0.82, 1.0, 0.8];
    const mouth = [slot[0] - 0.2 * sin(0.55), slot[1], slot[2] + 0.2 * cos(0.55)];
    const sp = mix3(mix3(from, mouth, carry), slot, eat);
    sheet.position.set(...sp); sheet.rotation.set(0, -0.55 * carry, 0); paper.rotation.x = -1.42 * flat;
    const s = S(0.45, 0.49, u) * (1 - S(0.665, 0.68, u));
    sheet.scale.set(max(0.001, s), max(0.001, s), max(0.001, s)); paper.scale.y = max(0.02, 1 - eat); sheet.visible = s > 0.02;
    flap.rotation.x = -0.9 * (S(0.54, 0.58, u) - S(0.67, 0.695, u)) - 0.15 * sin(u * TAU * 40) * env(u, 0.59, 0.6, 0.66, 0.68);
    if (u > 0.45 && u < 0.69) { const tip = [sp[0] + 0.2, sp[1] + 0.12, sp[2] + 0.06]; const q = mix3(tip, aside, S(0.585, 0.64, u)); const k = S(0.44, 0.47, u); ptr.position.set(...mix3(aside, q, k)); }
    body.scale.set(1 + 0.03 * bump(u, 0.765, 0.81), 1 - 0.05 * bump(u, 0.765, 0.81) + 0.008 * sin(u * TAU * 4), 1);
    const c0 = at(0.55, 0.86, 0.46, 0); clack[0].position.set(c0[0] + 0.05, 0.62, c0[2] + 0.2); show(clack[0], max(bump(u, 0.142, 0.21), bump(u, 0.342, 0.41)));
    clack[1].position.set(0.12, 0.95, 0.4); show(clack[1], bump(u, 0.77, 0.86));
  } };
}
sketch('unsaved-door-application', door, 1.36, 1.14, 0, 8.5);

// ---------------------------------------------------------------- the dragged trunk
function trunk() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const LE = '#a8562c', LE2 = '#7c3a1c', BR = '#ffd25a', GH = '#8ff4ff';
  const W = 0.86, H = 0.42, D = 0.5;
  const T = grp(R), tb = grp(T);
  bx(tb, LE, W, H, D, 0, H / 2, 0);
  const lidH = grp(tb, 0, H, -D / 2), lid = grp(lidH, 0, 0, D / 2);
  const dome = add(lid, new THREE.CylinderGeometry(D / 2, D / 2, W, 24, 1, false, 0, Math.PI), LE2); dome.rotation.z = Math.PI / 2; dome.scale.x = 0.62;
  for (const x of [-0.24, 0.24]) { bx(tb, BR, 0.09, H + 0.02, D + 0.04, x, H / 2, 0); const st = add(lid, new THREE.CylinderGeometry(D / 2 + 0.02, D / 2 + 0.02, 0.09, 24, 1, false, 0, Math.PI), BR, x, 0, 0); st.rotation.z = Math.PI / 2; st.scale.x = 0.66; bx(tb, '#fff0b0', 0.11, 0.14, 0.05, x, H - 0.03, D / 2 + 0.03); }
  for (const x of [-1, 1]) for (const z of [-1, 1]) { bx(tb, BR, 0.13, 0.13, 0.13, x * W / 2, 0.065, z * D / 2); bx(tb, BR, 0.11, 0.11, 0.11, x * W / 2, H - 0.05, z * D / 2); }
  bx(tb, '#141020', W * 0.9, 0.03, D * 0.85, 0, H - 0.008, 0);
  tube(lid, '#3a2015', [[-0.14, 0.14, 0], [-0.1, 0.27, 0], [0.1, 0.27, 0], [0.14, 0.14, 0]], 0.035);
  // the outline: dashed edges of the same trunk, lid and handle included
  const Gh = grp(R); Gh.userData.detached = true;
  const dashes = (pts, r = 0.028) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], n = max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 0.17)); for (let j = 0; j < n; j++) { const q = (t) => a.map((v, c) => L(v, b[c], t)); rod(Gh, GH, q((j + 0.14) / n), q((j + 0.78) / n), r); } } };
  const x = W / 2 + 0.03, z = D / 2 + 0.03;
  for (const zz of [-z, z]) { dashes([[-x, 0.01, zz], [x, 0.01, zz], [x, H, zz], [-x, H, zz], [-x, 0.01, zz]]); }
  for (const xx of [-x, x]) { dashes([[xx, 0.01, -z], [xx, 0.01, z]]); dashes([[xx, H, -z], [xx, H, z]]); dashes(Array.from({ length: 7 }, (_, i) => { const a = i / 6 * Math.PI; return [xx, H + sin(a) * 0.17, -cos(a) * z]; })); }
  dashes([[-x, H + 0.17, 0], [x, H + 0.17, 0]]); dashes([[-0.14, H + 0.18, 0], [-0.1, H + 0.3, 0], [0.1, H + 0.3, 0], [0.14, H + 0.18, 0]]);
  const ptr = pointer(R, 1.15), puffs = [-1, 1].map(() => burst(R, '#fff0da', 0.14, 0.36, 7)), thump = [-1, 1].map((k) => { const o = ball(R, '#e8d8c0', 0.13, 0, 0, 0); o.userData.detached = true; return o; });
  const XL = -0.76, XR = 0.76;
  // one half of the loop: the outline is dragged from a to b while the trunk waits, then it leaps in
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, t = u * 2 - half, a = half ? XR : XL, b = half ? XL : XR, dir = Math.sign(b - a);
    const grab = S(0.06, 0.15, t), drag = S(0.19, 0.48, t), drop = S(0.54, 0.6, t), leap = min(1, max(0, (t - 0.68) / 0.17)), merge = S(0.83, 0.9, t);
    // ghost
    const lifted = S(0.17, 0.24, t) * (1 - drop);
    const gx = L(a, b, drag), gy = 0.62 * lifted + 0.07 * sin(t * TAU * 4) * lifted;
    Gh.position.set(gx, gy, 0); Gh.rotation.z = -dir * 0.14 * bump(t, 0.19, 0.5) + 0.05 * sin(t * TAU * 5) * lifted;
    const gs = S(0.14, 0.19, t) * (1 - merge);
    show(Gh, gs > 0 ? 0.55 + 0.45 * gs : 0); Gh.visible = gs > 0.02; Gh.scale.setScalar(max(0.001, L(1, 1.06, gs) * (gs > 0.98 ? 1 : 0.9 + 0.1 * gs)));
    // trunk: watches with its lid, fidgets on its corners, crouches, leaps
    const crouch = bump(t, 0.6, 0.71), land = bump(t, 0.845, 0.93);
    const fid = env(t, 0.25, 0.3, 0.55, 0.6);
    const lx = leap < 1 ? L(a, b, S(0, 1, leap)) : b, ly = 0.95 * sin(Math.PI * leap);
    const rockA = fid * 0.16 * sin(t * TAU * 6), piv = rockA > 0 ? -W / 2 : W / 2;
    T.position.set(lx, ly, 0); tb.rotation.z = rockA - dir * 0.28 * sin(TAU * leap) ; tb.position.set(piv - piv * cos(rockA), -piv * sin(rockA), 0);
    const sq = 1 - 0.3 * crouch - 0.34 * land + 0.18 * bump(t, 0.67, 0.75); tb.scale.set(1 + (1 - sq) * 0.6, sq, 1 + (1 - sq) * 0.4);
    const peek = env(t, 0.22, 0.34, 0.56, 0.63) * (0.75 + 0.25 * sin(t * TAU * 3.5)) + 0.6 * bump(t, 0.855, 0.95) + 0.14 * bump(t, 0.02, 0.1);
    lidH.rotation.x = -0.95 * peek;
    // pointer: comes to the handle, drags, lets go with a flick, drifts to the next one
    const handle = [gx, H + 0.33 + gy, 0.3];
    let px, py;
    if (t < 0.5) { px = L(a + 0.18 * dir, handle[0], grab); py = L(1.35, handle[1], grab); if (t > 0.15) { px = handle[0]; py = handle[1]; } }
    else { const off = S(0.55, 0.66, t), on = S(0.82, 1, t); px = L(handle[0], b + 0.18 * dir, off); py = L(L(handle[1], 1.4, off), 1.35, on); }
    if (t >= 0.66) { px = b + 0.18 * dir * (1 - 2 * S(0.82, 1, t)); py = L(1.4, 1.35, S(0.82, 1, t)); }
    ptr.position.set(px, py - 0.07 * bump(t, 0.14, 0.19), 0.35); const ps = 1 - 0.18 * env(t, 0.15, 0.17, 0.52, 0.56) ; ptr.scale.setScalar(ps);
    puffs.forEach((q, i) => { q.position.set(b + (i ? 0.42 : -0.42), 0.14, 0.3); show(q, bump(t, 0.835, 0.96)); });
    thump.forEach((o, i) => { const k = min(1, max(0, (t - 0.84) / 0.13)); o.position.set(b + (i ? 1 : -1) * (0.38 + 0.14 * k), 0.08 + 0.1 * k, 0.2); show(o, sin(Math.PI * k)); });
  } };
}
sketch('drag-trunk-application', trunk, 1.3, 0.83, 0, 9);
