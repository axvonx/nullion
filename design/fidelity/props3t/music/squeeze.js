// The squeezebox walker playing the day's tune (docs/sound.md, "Critters that play"): the accepted drawing (ideas/h24), moved by the music. From design/musical/src/squeeze.js;
// here it takes steps half as long, so that it stays in sight while it plays.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from './kit.js';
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

// ======== the three from b0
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
  const W = 0.19, PL = 0.2, REACH = 0.17, D = 4 * REACH, STEP = 0.17;
  const len = (n) => n * W + PL;
  // Eight steps to a phrase, half a fold longer with each; the pop and the snap back come right after the last note.
  const N = 8, GROW = 4 / N, WAY = N * REACH, SPAN = WAY * 2;
  let way = 0, was = 0; // how far it has walked, over the end of the round too; a jump in the music is not a walk
  return { G, way: () => way, at(sec, turns) {
    const ti = turns.findIndex((q) => sec < q.to), T = turns[ti < 0 ? turns.length - 1 : ti], q = min(1, max(0, (sec - T.a) / (T.b - 0.25 - T.a))), u = sec < T.b - 0.25 ? 0 : min(1, 0.68 + (sec - T.b + 0.25) / 4.667), after = max(0, sec - T.b - 1.3);
    // the note that sounds: how strongly, and how long it has been there
    let e = 0, on = 0; for (const n of T.melody) if (sec >= n.t && sec < n.t + n.d) { e = S(0, 0.07, sec - n.t) * (1 - S(n.d - 0.1, n.d, sec - n.t)); on = sin(Math.PI * min(1, (sec - n.t) / 0.32)); }
    let r = 0, f = len(3), n = 3, lift = 0, rlift = 0;
    const k = min(N - 1, floor(q * N)), t = q * N - k;
    if (u < 0.68) { const a = S(0.05, 0.6, t), b = S(0.55, 0.97, t);
      r = k * REACH + REACH * b; n = 3 + (k + a) * GROW; f = L(k * REACH + len(3 + k * GROW), (k + 1) * REACH + len(3 + (k + 1) * GROW), a);
      lift = sin(Math.PI * S(0.02, 0.62, t)) * 0.2; rlift = sin(Math.PI * S(0.55, 0.97, t)) * 0.12;
    } else { const s = S(0.755, 0.79, u), wob = u > 0.79 ? sin((u - 0.79) * 90) * 0.17 * (1 - S(0.79, 0.9, u)) : 0;
      r = WAY; n = L(7, 3, s); f = L(WAY + len(7), WAY + len(3), s) + wob; lift = bump(u, 0.79, 0.87) * 0.12; }
    const cam = WAY * q + L(len(3), len(7), q * (1 - S(0.755, 0.86, u))) / 2, br = 0.5 + 0.5 * sin(sec * TAU * 0.4), strain = env(u, 0.68, 0.71, 0.75, 0.76);
    const X = (x) => x - cam;
    const y0 = 0.44 + rlift, y1 = 0.44 + lift + 0.05 * on + strain * 0.035 * sin(u * TAU * 40);
    const x0 = X(r), x1 = X(f);
    const zf = 0.22 * (x1 - x0 - 0.16); back.position.set(x0, y0, 0); front.position.set(x1, y1, zf);
    const tiltF = 0.45 * lift / 0.34 + 0.1 * on + 0.5 * strain + 0.18 * env(u, 0.86, 0.89, 0.93, 0.98) * sin(u * TAU * 9);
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
      const fat = min(1.12, 1.16 - 0.3 * (d - 0.16) / 0.16) * (1 + 0.025 * br + 0.07 * e) * (1 - 0.2 * S(sum - 1.9, sum - 0.9, i)); // slimmer towards the front board, so none pokes through it
      show(g, 1); g.visible = wt[i] > 0.02; g.scale.set(fat, max(0.001, d * 1.06), fat);
    });
    const home = [x1 - 0.42 * sin(tiltF), y1 + 0.46, zf], fly = min(1, max(0, (u - 0.745) / 0.11));
    if (u < 0.745) { button.position.set(...home); show(button, 1 + 0.5 * strain); }
    else if (u < 0.94) { button.position.set(L(X(WAY + len(7)), X(WAY + len(7) + 0.2), fly), L(home[1], 0.12, fly * fly) + 0.6 * sin(Math.PI * fly) + 0.12 * bump(u, 0.855, 0.89), L(home[2], 0.45, fly)); show(button, (1.5 - 0.5 * fly) * (1 - S(0.9, 0.94, u))); }
    else { button.position.set(...home); show(button, S(0.94, 0.99, u)); }
    bang.position.set(X(WAY + len(7)), y1 + 0.55, zf + 0.2); show(bang, bump(u, 0.74, 0.81));
    // the face: it sings each note, gapes at the button, and has a look round while it rests
    const gape = env(u, 0.745, 0.76, 0.86, 0.9), idle = S(0.2, 0.8, after), m = max(gape, 0.62 * e);
    E.set({ lx: L(0.35, 0.7 * sin(after * 1.5), idle) - 0.2 * gape, ly: 0.5 * lift / 0.2 * (1 - strain) + 0.8 * gape * (1 - 1.6 * fly) - 0.1, wide: 0.22 * gape, small: 0.3 * gape, open: min(blink(frac(sec / 4.1), 0.2, 0.83), 1 - 0.65 * strain) });
    gasp.visible = m > 0.1; gasp.scale.set(m, m, 0.4); smile.visible = !gasp.visible; smile.scale.y = 1 - 0.7 * strain;
    const along = max(0, ti < 0 ? turns.length - 1 : ti) * WAY + cam; let on_ = along - was; if (on_ < -WAY / 2) on_ += WAY * turns.length; if (Math.abs(on_) < 0.5) way += on_; was = along; const total = way;
    tufts.forEach((g, i) => { const x = frac((i * SPAN / 9 - total) / SPAN) * SPAN - SPAN / 2; g.position.set(x, 0, i % 2 ? 0.55 : -0.5); show(g, env(x, -1.45, -1.2, 1.2, 1.45)); });
  } };
}
export { squeezebox };
