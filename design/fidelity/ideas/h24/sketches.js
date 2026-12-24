// Set h24: five kept critters get a face. Each starts from the critter's own code (b0, b1, c1); same scene, same timing.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI;
/** shut for a moment round each time given */
const blink = (u, ...at) => 1 - 0.9 * max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.016));
/** two eyes that look along +z, `gap` either side of the middle. lx, ly: where to, -1 to 1; wide: bigger eyes; small: smaller pupils; open: 1 to 0; happy: two arcs instead */
function eyes(p, r, gap, x, y, z) {
  const g = grp(p, x, y, z); g.rotation.x = -0.15;
  const E = [-1, 1].map((s) => { const e = grp(g, s * gap, 0, 0), o = grp(e); ball(o, '#fffdf0', r, 0, 0, 0, 1, 1.1, 0.6); const q = ball(o, INK, r * 0.56, 0, 0, r * 0.42, 1, 1.1, 0.5);
    const arc = tube(e, INK, [[-r * 0.7, -r * 0.3, r * 0.5], [0, r * 0.5, r * 0.62], [r * 0.7, -r * 0.3, r * 0.5]], r * 0.24); return { o, q, arc }; });
  return { g, set({ lx = 0, ly = 0, wide = 0, small = 0, open = 1, happy = 0 }) { const n = max(1, Math.hypot(lx, ly)); E.forEach(({ o, q, arc }) => { arc.visible = happy > 0.5; o.visible = !arc.visible; o.scale.set(1 + wide, max(0.14, open) * (1 + wide), 1); q.position.set(lx / n * r * 0.42, ly / n * r * 0.46, r * 0.42); q.scale.set(1 - small, 1.1 * (1 - small), 0.5); }); } };
}

{ // ======== the three from b0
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
function squeezebox() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.12;
  const RED = '#e0364a', DEEP = '#8f1f3a', WOOD = '#d8964a', DARK = '#7a4a24', BRASS = '#ffd25a';
  const folds = Array.from({ length: 7 }, () => { const g = grp(R); add(g, new THREE.CylinderGeometry(0.4, 0.27, 0.5, 6), DEEP, 0, -0.25, 0); add(g, new THREE.CylinderGeometry(0.27, 0.4, 0.5, 6), RED, 0, 0.25, 0); return g; });
  const plate = (front) => { const g = grp(R), h = grp(g); add(h, new THREE.CylinderGeometry(0.44, 0.44, 0.16, 6), WOOD); add(h, new THREE.CylinderGeometry(0.34, 0.34, 0.19, 6), DARK); add(h, new THREE.CylinderGeometry(0.27, 0.27, 0.21, 6), WOOD);
    if (!front) for (const [a, b] of [[0.13, 0.08], [-0.02, 0.12], [-0.15, 0.06], [0.08, -0.1], [-0.09, -0.11]]) ball(h, BRASS, 0.04, a, -0.12, b);
    return g; };
  const back = plate(false), front = plate(true);
  // the face, on the outside of the front board: its up is the board's -x
  const F = grp(front.children[0], 0, 0.105, 0); F.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0)));
  const E = eyes(F, 0.135, 0.135, 0, 0.08, 0.03), smile = tube(F, INK, [[-0.12, -0.13, 0.01], [0, -0.19, 0.01], [0.12, -0.13, 0.01]], 0.025), gasp = ball(F, INK, 0.08, 0, -0.17, 0.0, 1, 1, 0.4);
  const TURN = 0.45; // the front end bends towards us, so the face is seen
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
    const zf = 0.22 * (x1 - x0 - 0.16); back.position.set(x0, y0, 0); front.position.set(x1, y1, zf);
    const tiltF = 0.55 * lift / 0.34 + 0.5 * strain + 0.18 * env(u, 0.86, 0.89, 0.93, 0.98) * sin(u * TAU * 9);
    const tiltB = -0.5 * rlift;
    front.rotation.set(0, -TURN, -Math.PI / 2 + tiltF, 'YXZ'); back.rotation.z = -Math.PI / 2 + tiltB;
    const P0 = [x0 + 0.08, y0 + 0.08 * tiltB, 0], P1 = [x1 - 0.12 * cos(tiltF) * cos(TURN), y1 - 0.12 * sin(tiltF), zf - 0.12 * cos(tiltF) * sin(TURN)];
    const sag = 0.05 * (n - 3) / 4 + 0.16 * rlift - 0.2 * strain;
    const Q = [(P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2 - sag + 0.5 * lift, 0];
    const at = (s) => [0, 1, 2].map((i) => (1 - s) * (1 - s) * P0[i] + 2 * s * (1 - s) * Q[i] + s * s * P1[i]);
    const wt = folds.map((_, i) => min(1, max(0, n - i))), sum = wt.reduce((a, b) => a + b, 0);
    let acc = 0;
    folds.forEach((g, i) => {
      const a = at(acc / sum); acc += wt[i]; const b = at(acc / sum);
      const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], d = max(0.001, Math.hypot(dx, dy, dz));
      g.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); g.quaternion.setFromUnitVectors(UP, VA.set(dx / d, dy / d, dz / d));
      const fat = min(1.12, 1.16 - 0.3 * (d - 0.16) / 0.16) * (1 + 0.025 * br) * (1 - 0.2 * S(sum - 1.9, sum - 0.9, i)); // slimmer towards the front board, so none pokes through it
      show(g, 1); g.visible = wt[i] > 0.02; g.scale.set(fat, max(0.001, d * 1.06), fat);
    });
    // the button: on top of the front plate, flies off, is left behind in the snow, a new one swells back
    const home = [x1 - 0.42 * sin(tiltF), y1 + 0.46, zf];
    const fly = min(1, max(0, (u - 0.745) / 0.11));
    if (u < 0.745) { button.position.set(...home); show(button, 1 + 0.5 * strain); }
    else if (u < 0.94) { button.position.set(L(D + len(7), D + len(7) + 0.2, fly) - cam, L(home[1], 0.12, fly * fly) + 0.6 * sin(Math.PI * fly) + 0.12 * bump(u, 0.855, 0.89), L(home[2], 0.45, fly)); show(button, (1.5 - 0.5 * fly) * (1 - S(0.9, 0.94, u))); }
    else { button.position.set(...home); show(button, S(0.94, 0.99, u)); }
    bang.position.set(x1, y1 + 0.55, zf + 0.2); show(bang, bump(u, 0.74, 0.81));
    // the face: looks ahead at each reach, strains, gapes at the button that flies off, and carries on
    const gape = env(u, 0.745, 0.76, 0.86, 0.9);
    E.set({ lx: 0.35 - 0.2 * gape, ly: 0.75 * lift / 0.34 * (1 - strain) + 0.8 * gape * (1 - 1.6 * fly) - 0.1, wide: 0.22 * gape, small: 0.3 * gape, open: min(blink(u, 0.13, 0.47, 0.93), 1 - 0.65 * strain) });
    gasp.visible = gape > 0.1; gasp.scale.set(gape, gape, 0.4); smile.visible = !gasp.visible; smile.scale.y = 1 - 0.7 * strain;
    tufts.forEach((g, i) => { const x = frac((i * (D / 2) - D * u) / (D * 4.5) + 10) * D * 4.5 - 1.55; g.position.set(x * 0.98, 0, i % 2 ? 0.55 : -0.5); show(g, env(x, -1.1, -0.9, 0.82, 1.04)); });
  } };
}
sketch('squeezebox-internet--fix', squeezebox, 1.15, 0.55, 0, 7);
function dashed() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.5;
  const OR = '#ff8a1f', OR2 = '#ffb23a';
  const N = 11, SP = 0.235, X0 = -1.26;
  const dash = (c = OR) => { const g = grp(R); g.userData.detached = true; bx(g, c, 0.08, 0.16, 0.3, 0, 0, 0); ball(g, c, 0.08, 0.04, 0, 0, 0.8, 1, 1.8); ball(g, c, 0.08, -0.04, 0, 0, 0.8, 1, 1.8); return g; };
  const flat = Array.from({ length: N }, () => dash()), arch = Array.from({ length: 11 }, () => dash(OR2));
  const head = grp(R); head.userData.detached = true; add(head, prism([[0, 0.24], [0.27, 0], [0, -0.24]], 0.2), '#ffd23a', 0, 0, -0.1);
  const dot = grp(R); dot.userData.detached = true; ball(dot, '#36d8ff', 0.23, 0, 0, 0); ball(dot, '#c8f6ff', 0.05, -0.1, 0.18, 0.1);
  const E = eyes(dot, 0.1, 0.1, 0.03, 0.045, 0.17), smile = tube(dot, INK, [[-0.05, -0.085, 0.215], [0.03, -0.12, 0.215], [0.11, -0.085, 0.215]], 0.018), gasp = ball(dot, INK, 0.05, 0.03, -0.11, 0.19, 0.8, 1, 0.5);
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
    else if (u < 0.66) { x = -0.82 - 0.2 * env(u, 0.3, 0.33, 0.56, 0.65); y += 0.05 * sin(u * TAU * 12) * env(u, 0.3, 0.36, 0.6, 0.66); }
    else if (u < 0.82) { const s = S(0.66, 0.82, u); if (s < 0.1) x = L(-0.82, -0.62, s / 0.1); else if (s > 0.9) x = L(0.62, 0.82, (s - 0.9) / 0.1); else { const q = bz(over, (s - 0.1) / 0.8); x = q[0]; y = max(floorY, q[1]) + 0.29; } }
    else if (u < 0.91) { x = L(0.82, 1.15, S(0.82, 0.91, u)); size = 1 - S(0.875, 0.91, u); }
    else { x = L(-1.15, -1.05, S(0.91, 1, u)); size = S(0.91, 0.94, u); }
    dot.position.set(x, y + 0.07 * bump(u, 0.82, 0.86), 0.24 * env(u, 0.24, 0.3, 0.69, 0.75)); show(dot, size);
    const sq = 1 + 0.25 * bump(u, 0.2, 0.235) - 0.15 * bump(u, 0.42, 0.5);
    dot.scale.x *= 1 / sq; dot.scale.y *= sq;
    // the face: sees the ice come down, starts back, follows the loose end, looks where it goes, and is proud on the far side
    const sees = env(u, 0.07, 0.11, 0.17, 0.2), fright = env(u, 0.195, 0.21, 0.26, 0.31), watch = env(u, 0.28, 0.33, 0.6, 0.66), ride = env(u, 0.66, 0.7, 0.78, 0.82), proud = S(0.81, 0.825, u) * (1 - S(0.91, 0.92, u));
    E.set({ lx: 0.75 + 0.1 * sees - 0.35 * watch + 0.45 * watch * cos(ang), ly: 0.8 * sees + 0.85 * watch + 0.7 * ride * cos(PI * S(0.66, 0.82, u)), wide: 0.3 * fright, small: 0.4 * fright, open: blink(u, 0.04, 0.44), happy: proud });
    const o = max(fright, 0.8 * env(u, 0.12, 0.15, 0.2, 0.21)); gasp.visible = o > 0.1; gasp.scale.set(0.8 * o, o, 0.5); smile.visible = !gasp.visible; smile.scale.set(1, 1 + 0.12 * proud, 1);
    // the icicle falls, sticks, and at last melts away
    const fall = min(1, max(0, (u - 0.11) / 0.095));
    ice.position.set(0, L(0.7, 0.0, fall * fall), 0); ice.rotation.z = 0.1 * bump(u, 0.2, 0.25) * sin(u * 300) + 0.06 * S(0.2, 0.22, u);
    const melt = S(0.84, 0.97, u);
    ice.visible = u > 0.04 && melt < 0.98; const app = S(0.04, 0.11, u);
    ice.scale.set(app * (1 - melt * 0.6), max(0.001, app * (1 - melt)), app * (1 - melt * 0.6));
    chips.forEach((c, i) => { c.position.set(i ? 0.25 : -0.25, 0.2, 0.3); show(c, bump(u, 0.195, 0.28)); });
  } };
}
sketch('dotted-route-internet--fix', dashed, 1.18, 0.78, 0, 8);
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
  // the face: two eyes on the front of the lid, between the straps
  const E = eyes(lid, 0.115, 0.118, 0, 0.1, 0.2);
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
    // the eyes: up at the pointer, after the outline, at the landing place, then a pleased blink
    const away = env(t, 0.2, 0.3, 0.8, 0.86), up = env(t, 0.02, 0.07, 0.16, 0.22);
    E.g.rotation.x = -0.15 + 0.75 * peek;
    E.set({ lx: dir * away + 0.45 * up, ly: 0.9 * up + 0.55 * lifted * away - 0.45 * crouch - 0.5 * env(t, 0.72, 0.76, 0.8, 0.86), wide: 0.16 * bump(t, 0.17, 0.3) + 0.14 * bump(t, 0.7, 0.85), open: min(blink(t, 0.4, 0.62), 1 - 0.65 * land) });
    // pointer: comes to the handle, drags, lets go with a flick, drifts to the next one
    const handle = [gx + 0.28, H + 0.2 + gy, 0.3]; // by the corner, so the face stays free
    let px, py;
    if (t < 0.5) { px = L(a + 0.18 * dir, handle[0], grab); py = L(1.35, handle[1], grab); if (t > 0.15) { px = handle[0]; py = handle[1]; } }
    else { const off = S(0.55, 0.66, t), on = S(0.82, 1, t); px = L(handle[0], b + 0.18 * dir, off); py = L(L(handle[1], 1.8, off), 1.35, on); }
    if (t >= 0.66) { px = b + 0.18 * dir * (1 - 2 * S(0.82, 1, t)); py = L(1.8, 1.35, S(0.86, 1, t)); }
    ptr.position.set(px, py - 0.07 * bump(t, 0.14, 0.19), 0.35); const ps = 1 - 0.18 * env(t, 0.15, 0.17, 0.52, 0.56) ; ptr.scale.setScalar(ps);
    puffs.forEach((q, i) => { q.position.set(b + (i ? 0.42 : -0.42), 0.14, 0.3); show(q, bump(t, 0.835, 0.96)); });
    thump.forEach((o, i) => { const k = min(1, max(0, (t - 0.84) / 0.13)); o.position.set(b + (i ? 1 : -1) * (0.38 + 0.14 * k), 0.08 + 0.1 * k, 0.2); show(o, sin(Math.PI * k)); });
  } };
}
sketch('drag-trunk-application--fix', trunk, 1.3, 0.83, 0, 9);
}

{ // ======== from c1
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o.material; };
const prism = (pts, d) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth: d, bevelEnabled: false });

function unroller() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.25;
  const IRON = '#8d9ac0', STAMP = '#f08a2c', HOT = '#ffd860';
  const N = 8, LL = 0.27;
  const links = [...Array(N)].map((_, i) => { const g = grp(R); bx(g, IRON, LL + 0.02, 0.07, 0.34, 0, 0, 0); ball(g, INK, 0.035, -LL / 2, 0, 0.18); if (i % 2 === 0) { bx(g, STAMP, 0.09, 0.13, 0.16, 0, -0.09, 0); bx(g, '#c9461e', 0.25, 0.07, 0.3, 0, -0.17, 0); } return g; });
  const hub = grp(R); ball(hub, STAMP, 0.13, 0, 0, 0); const E = eyes(hub, 0.105, 0.1, 0, 0.03, 0.12); const spokes = [0, 1, 2, 3].map(() => link(R, IRON, 0.022));
  const prints = [0, 1, 2, 3].map((i) => { const g = free(grp(R, -0.945 + i * 0.54, 0.012, 0)); bx(g, HOT, 0.3, 0.02, 0.36, 0, 0, 0); bx(g, '#fff6c0', 0.18, 0.025, 0.2, 0, 0, 0); return g; });
  return { G, tick(u) {
    const t = u * 7;
    const open = S(1.7, 2.4, t), shut = S(4.0, 4.7, t), flat = open * (1 - shut);
    const cx = kf(t, [[0, -0.95], [0.1, -0.95], [1.6, 0], [4.8, 0], [6.7, -0.95], [7, -0.95]]);
    const spin = -TAU * (cx + 0.95) / 0.95;
    const curl = (TAU / N) * (1 - flat) - 0.0001;
    const pts = [[0, 0]]; let th = spin - (TAU / N) / 2 * (1 - flat); const ang = [];
    for (let i = 0; i < N; i++) { ang.push(th); const [x, y] = pts[i]; pts.push([x + LL * cos(th), y + LL * sin(th)]); th += curl; }
    let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += (pts[i][0] + pts[i + 1][0]) / 2 / N; my += (pts[i][1] + pts[i + 1][1]) / 2 / N; }
    let low = 9; for (let i = 0; i < N; i++) low = min(low, (pts[i][1] + pts[i + 1][1]) / 2 - my - (i % 2 ? 0.06 : 0.205) * cos(ang[i]));
    const lift = 0.6 * env(t, 2.45, 3.0, 3.05, 3.2), slam = bump(t, 3.18, 3.6), dip = bump(t, 1.5, 1.8);
    const dx = L(cx - mx, -(pts[0][0] + pts[N][0]) / 2, flat);
    const yy = -low + 0.003 + lift + 0.12 * slam * (1 - flat) + 0.12 * bump(t, 4.1, 4.7) - 0.02 * dip;
    links.forEach((g, i) => { const x = (pts[i][0] + pts[i + 1][0]) / 2, y = (pts[i][1] + pts[i + 1][1]) / 2; g.position.set(x + dx, y - my + yy, 0); g.rotation.z = ang[i]; });
    hub.position.set(L(cx, 0, flat), yy + 0.07 * flat, 0); hub.scale.setScalar(1 + 0.3 * slam + 0.04 * sin(u * TAU * 7));
    spokes.forEach((o, i) => { const g = links[i * 2]; place(o, [hub.position.x, hub.position.y, 0], [g.position.x, g.position.y, 0]); });
    // the hub is its head: it stays upright while the wheel turns, and sits on top of the flat bar
    E.g.position.set(0, 0.03 + 0.08 * flat, 0.17 - 0.07 * flat);
    const right = env(t, 0.1, 0.3, 1.5, 1.8), left = env(t, 4.7, 4.9, 6.5, 6.8), down = env(t, 2.5, 2.8, 3.9, 4.2);
    E.set({ lx: 0.9 * right - 0.9 * left, ly: -0.2 * (right + left) - 0.95 * down, wide: 0.2 * env(t, 2.45, 2.8, 3.05, 3.2), open: min(blink(u, 0.13, 0.53, 0.83), 1 - 0.65 * bump(t, 3.16, 3.5)) });
    const hot = S(3.2, 3.32, t) * (1 - S(5.6, 6.6, t));
    prints.forEach((g) => { g.scale.set(max(0.001, hot * (1 + 0.25 * bump(t, 3.2, 3.6))), 1, max(0.001, hot)); g.visible = hot > 0.02; });
  } };
}
sketch('loop-unroller-jit--fix', unroller, 1.22, 0.68, 0, 7);
}

{ // ======== from b1
const L = (a, b, k) => a + (b - a) * k;
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t));
const bump = (t, a, b) => sin(PI * S(a, b, t));
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; }; // overshoots, then settles
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends move every picture */
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 20), c, x, y, z);
const free = (o) => { o.userData.detached = true; return o; };
const GLYPH = { 2: '111001111100111', 3: '111001111001111', 5: '111100111001111', '+': '000010111010000' };
/** a mark of little blocks on a face that looks along +z */
const glyph = (p, ch, z, s, c = INK) => { const d = GLYPH[ch]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, (i % 3 - 1) * s, (2 - Math.floor(i / 3)) * s, z); };

function adder() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.42;
  const WOOD = '#d79a52', DARK = '#7a4a2a', BRASS = '#f0c24a', CUP = '#8b95ad';
  const block = (ch, c, s) => { const g = free(grp(R)); bx(g, c, s, s, s, 0, 0, 0); glyph(g, ch, s / 2 + 0.012, s * 0.16); return g; };
  const two = block('2', '#f4ecd0', 0.34), plus = block('+', '#f5a93c', 0.3), three = block('3', '#f4ecd0', 0.34), five = block('5', '#7ee08a', 0.4);
  const legs = [-1, 1].map((s) => { const rail = link(R, WOOD, 0.075, 0.095), grip = link(R, DARK, 0.1, 0.1), cup = grp(R);
    bx(cup, CUP, 0.09, 0.46, 0.46, s * 0.21, 0.23, 0); bx(cup, CUP, 0.22, 0.07, 0.46, s * 0.12, 0.465, 0); for (const z of [-0.23, 0.23]) bx(cup, CUP, 0.22, 0.46, 0.05, s * 0.12, 0.23, z);
    return { s, rail, grip, cup }; });
  const hinge = grp(R); rod(hinge, BRASS, [0, 0, -0.17], [0, 0, 0.17], 0.14); const E = eyes(hinge, 0.12, 0.115, 0, 0.0, 0.18);
  const neck = grp(hinge, 0, 0.1, 0); rod(neck, BRASS, [0, 0, 0], [0, 0.2, 0], 0.035);
  const lamp = grp(neck, 0, 0.24, 0); rod(lamp, '#c8432f', [0, 0.06, 0], [0, -0.1, 0], 0.06, 0.18); const bulb = ball(lamp, '#fff6b0', 0.09, 0, 0.1 - 0.22, 0);
  return { G, tick(u) {
    const t = u * 8;
    const read = env(t, 0.4, 0.8, 2.4, 2.7), look = env(t, 0.5, 0.9, 1.0, 1.4) * -1 + env(t, 1.8, 2.2, 2.4, 2.7); // left block, then right
    const wind = env(t, 2.7, 3.2, 3.3, 3.5), clap = S(3.35, 3.55, t) * (1 - S(4.4, 4.9, t)), bang = bump(t, 3.53, 3.9);
    const proud = env(t, 5.0, 5.3, 5.9, 6.3), after = S(4.4, 4.9, t) * (1 - S(6.6, 7.2, t));
    const spread = L(L(L(0.66, 0.86, wind), 0.03, clap), 0.82, after) + 0.012 * sin(u * TAU * 5);
    const hy = 1.34 - 0.14 * wind + 0.1 * clap - 0.06 * bang + 0.09 * proud + 0.02 * sin(u * TAU * 3);
    hinge.position.set(0, hy, 0); neck.rotation.z = -0.75 * look + 0.12 * sin(t * 30) * env(t, 3.55, 3.6, 3.8, 4.2) + 0.5 * sin(t * 9) * proud * 0.4;
    lamp.rotation.z = -0.6 * look; lamp.position.y = 0.24 - 0.05 * read; bulb.scale.setScalar(1 + 0.5 * read * bump(t % 0.7, 0, 0.7) + 0.6 * bang);
    // the eyes read the two, the plus, the three; shut for the bite; then look at the five
    E.set({ lx: 0.95 * look, ly: -0.75 * max(read, S(4.4, 4.7, t) * (1 - S(6.3, 6.9, t))) - 0.3 * wind + 0.7 * env(t, 6.95, 7.1, 7.3, 7.7), wide: 0.2 * env(t, 4.4, 4.7, 5.1, 5.4), open: min(blink(u, 0.03, 0.17, 0.72, 0.86), 1 - 0.65 * env(t, 3.35, 3.5, 3.9, 4.2))});
    legs.forEach(({ s, rail, grip, cup }) => {
      const lift = 0.1 * bump(t, 2.7, 3.1) * (s < 0 ? 1 : 0) + 0.1 * bump(t, 2.95, 3.35) * (s > 0 ? 1 : 0) + 0.16 * bang + 0.1 * bump(t, 6.6, 7.2);
      const fx = s * (spread + 0.04);
      cup.position.set(fx, lift, 0); const top = [fx + s * 0.2, lift + 0.44, 0];
      place(rail, top, [s * 0.05, hy, 0]); place(grip, top, [L(top[0], 0, 0.34), L(top[1], hy, 0.34), 0]);
    });
    // the three blocks are squeezed together inside the closed cups; one block is left when they open
    const squash = S(3.4, 3.55, t), done = S(3.55, 3.75, t), away = S(6.3, 6.9, t), fresh = S(7.0, 7.6, t);
    const before = t < 5 ? 1 - done : fresh;
    [[two, -0.42, 0.17], [plus, 0, 0.15], [three, 0.42, 0.17]].forEach(([g, x, y], i) => {
      const fall = t > 5 ? 1 - S(7.0 + i * 0.15, 7.55 + i * 0.15, t) : 0;
      g.position.set(t < 5 ? x * (1 - squash) : x, y + 0.6 * fall, 0.02); g.scale.setScalar(max(0.001, t < 5 ? before : S(6.95 + i * 0.15, 7.3 + i * 0.15, t)));
    });
    const s5 = S(4.4, 4.75, t) * (1 - away);
    five.position.set(0, 0.2 + 0.24 * bump(t, 4.9, 5.4), 0.02); five.scale.setScalar(max(0.001, s5 * (1 + 0.15 * bump(t, 4.9, 5.4))));
  } };
}
sketch('sum-nutcracker-bytecode--fix', adder, 1.12, 0.86, 0, 8);
}
