// Set e14: critters of MINIX userspace and microcode, mended. Started from ideas/c7, d12, d13 and a9.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '/Users/axvon/nullion/.lavish/fidelity/ideas/lib/kit.js';
import * as Sg from '/Users/axvon/nullion/.lavish/fidelity/ideas/lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
function limb(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const curve = (a, b, c, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [0, 1, 2].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * b[k] + t * t * c[k]); });
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
const disc = (p, c, r, h, x, y, z, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, h, 24), c, x, y, z);
const loose = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => o.scale.setScalar(max(0.001, k));
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
/** an eye looking along +z of its own group; look(x, y) moves the pupil, shut(k) closes it */
function eye(p, x, y, z, r) { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const pu = ball(e, INK, r * 0.52, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look: (a, b) => pu.position.set(a * r * 0.45, b * r * 0.45, r * 0.52), open: (k) => (e.scale.y = max(0.1, k)) }; }
/** a foot that stays put on the floor while the body goes on: d = way walked so far, o = its share of the stride */
function step(d, stride, o) { const s = d / stride + o, n = floor(s), f = s - n, k = S(0, 0.5, f); return { x: (n - o + 0.75 - (1 - k)) * stride - d, lift: f < 0.5 ? sin(PI * f * 2) : 0 }; }
/** a flat musical note */
const note = (p, c) => { const g = loose(grp(p)); ball(g, c, 0.09, 0, 0, 0, 1.25, 0.9, 0.7); rod(g, c, [0.08, 0, 0], [0.08, 0.27, 0], 0.028); rod(g, c, [0.08, 0.27, 0], [0.19, 0.18, 0], 0.028); return g; };
const flyNote = (n, k, from, dx, dy) => { const c = min(1, max(0, k)); n.position.set(from[0] + dx * c, from[1] + dy * c + 0.05 * sin(c * 9), from[2]); size(n, k > 0 && k < 1 ? sin(PI * c) ** 0.6 * 1.15 : 0); n.rotation.z = 0.3 * sin(c * 7); };

function organ() {
  const { G, R } = stage(0.55); const WD = '#b8432f', TR = '#f0c04a', D = '#5a2a1a', MET = '#c3d2e4', MET2 = '#6f7f9c';
  const O = grp(R); O.rotation.y = -0.45;
  const wheels = [-0.38, 0.38].map((x) => { const w = grp(O, x, 0.275, 0.36); torus(w, TR, 0.22, 0.055); for (let i = 0; i < 4; i++) rod(w, TR, [0, 0, 0], [cos(i * TAU / 4) * 0.22, sin(i * TAU / 4) * 0.22, 0], 0.025); ball(w, D, 0.07, 0, 0, 0.02); return w; });
  for (const x of [-0.38, 0.38]) rod(O, D, [x, 0.275, -0.3], [x, 0.275, 0.36], 0.05);
  const bd = grp(O, 0, 0.3, 0); bx(bd, WD, 1.0, 0.9, 0.56, 0, 0.45, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.92, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.02, 0);
  bx(bd, INK, 0.62, 0.08, 0.03, -0.08, 0.42, 0.29);
  const card = loose(grp(bd)), blank = loose(grp(bd));
  bx(card, PALE, 0.52, 0.5, 0.035, 0, -0.24, 0); const seal = grp(card, 0, -0.27, 0.03); for (const k of [-1, 1]) bx(seal, '#8f1218', 0.1, 0.24, 0.02, k * 0.08, -0.17, 0).rotation.z = k * 0.3; disc(seal, '#d8232a', 0.2, 0.05, 0, 0, 0.02).rotation.x = PI / 2; disc(seal, '#ff7a6c', 0.1, 0.02, 0, 0, 0.055).rotation.x = PI / 2;
  bx(blank, '#c3c8d6', 0.52, 0.5, 0.035, 0, -0.24, 0); for (let i = 0; i < 3; i++) bx(blank, '#6c7388', 0.36, 0.045, 0.02, 0, -0.16 - i * 0.1, 0.022);
  const no = Sg.face(G, 0, 0, 0), yes = Sg.face(G, 0, 0, 0); Sg.cross(no); Sg.tick(yes);
  const lens = eye(bd, 0, 0.67, 0.3, 0.17); torus(lens.e, TR, 0.18, 0.04);
  // organ pipes: grey metal, straight, side by side, tallest in the middle, each with its dark mouth
  const pipes = [-2, -1, 0, 1, 2].map((i) => { const g = grp(bd, i * 0.2, 0.94, 0), h = 0.74 - Math.abs(i) * 0.15; rod(g, MET, [0, 0.08, 0], [0, h, 0], 0.088); rod(g, MET, [0, -0.02, 0], [0, 0.1, 0], 0.03, 0.088); bx(g, INK, 0.1, 0.06, 0.02, 0, 0.17, 0.085); disc(g, MET2, 0.09, 0.03, 0, h, 0); return g; });
  bx(bd, TR, 1.0, 0.05, 0.08, 0, 1.2, -0.07);
  const cr = grp(bd, 0.53, 0.47, 0.05); rod(cr, D, [-0.04, 0, 0], [0.09, 0, 0], 0.08); const crank = grp(cr, 0.1, 0, 0); rod(crank, TR, [0, 0, 0], [0, 0.27, 0], 0.045); rod(crank, TR, [0, 0.27, 0], [0.16, 0.27, 0], 0.035); ball(crank, D, 0.08, 0.17, 0.27, 0);
  const notes = [0, 1, 2, 3].map(() => note(R, '#fff1b0'));
  return { G, at(sec, turns) {
    const ti = turns.findIndex((q) => sec < q.to), T = turns[ti < 0 ? turns.length - 1 : ti], x = 0.25; O.position.x = x;
    // u is the old act's own clock: the sealed card comes in before the phrase, the plain one is refused at the end of the rest
    const inU = 0.39 + (sec - T.from) / 7, outU = (sec - (T.to - 2.73)) / 7, begin = sec < T.a, u = outU >= 0 ? outU : sec < T.b ? min(0.62, inU) : 0;
    const p = S(T.a - 0.1, T.a + 0.25, sec) * (1 - S(T.b, T.b + 0.4, sec)), eat = min(1, max(0, (sec - T.a) / (T.b - T.a)));
    let bi = 0; while (bi < T.beats.length - 2 && T.beats[bi + 1] <= sec) bi++; const beat = min(T.beats.length - 1, max(0, bi + (sec - T.beats[bi]) / (T.beats[bi + 1] - T.beats[bi]))), per = (T.beats.length - 1) / T.bars; // where we are, in beats
    const look = begin || outU >= 0 ? max(env(u, 0.1, 0.14, 0.2, 0.24), env(inU, 0.46, 0.5, 0.54, 0.58)) : 0, nope = outU >= 0 ? env(u, 0.2, 0.23, 0.32, 0.35) : 0;
    no.position.set(x, 2.42, 0.3); yes.position.set(x, 2.42, 0.3); Sg.show(no, outU >= 0 ? Sg.pop(0.2, 0.38, u, 0.035) * 0.8 : 0); Sg.show(yes, Sg.pop(0.54, 0.68, inU, 0.035) * 0.85);
    bd.position.y = 0.3 + 0.012 * sin(sec * 5) + 0.06 * p * Math.abs(sin(PI * beat));
    bd.rotation.x = 0.12 * look; bd.rotation.z = 0.012 * sin(sec * 3.4) + 0.06 * p * sin(PI * beat / (per / 2 > 1.6 ? 2 : per)) - 0.05 * look + (outU >= 0 ? 0.1 * bump(u, 0.23, 0.31) : 0); bd.rotation.y = 0.14 * nope * sin(u * TAU * 30);
    const c4 = (sec % 4.3) / 4.3; lens.look(-0.3 * look, -1.1 * look); lens.e.scale.setScalar(1 + 0.2 * look); lens.e.scale.y *= blink(c4, 4.3, 0.3, 0.86) * (1 - 0.65 * p) * (1 - 0.4 * nope);
    const fly = outU >= 0 ? min(1, max(0, (u - 0.25) / 0.17)) : 0, back = S(T.b + 1, T.b + 1.5, sec);
    blank.position.set(-0.08 - 1.25 * fly, 0.42 + 1.5 * fly - 1.95 * fly * fly, 0.33 + 0.35 * S(0, 0.4, fly)); blank.rotation.set(-0.2, 0, 3.4 * fly); size(blank, back * (1 - S(0.8, 1, fly))); blank.visible = back > 0.02 && fly < 1;
    const inn = S(0.39, 0.47, inU), c = S(0.39, 0.42, inU);
    card.position.set(L(0.85, -0.08, inn), L(0.95, 0.42, inn) + 0.2 * sin(PI * inn), 0.33 + 0.3 * sin(PI * inn)); card.rotation.set(-0.2, 0, -0.9 * (1 - inn)); card.scale.set(c + 0.001, max(0.001, c * (1 - eat)), c + 0.001); card.visible = inU > 0.392 && eat < 0.985;
    crank.rotation.x = -TAU * beat / per; // once round in a bar; it stops as the card is used up
    const V = [0, 0, 0, 0, 0]; for (const n of T.melody) if (sec >= n.t && sec < n.t + n.d) V[min(4, max(0, floor((n.p + 1) / 4.4)))] = sin(PI * min(1, (sec - n.t + 0.06) / min(n.d, 0.5))); for (const n of T.back) if (sec >= n.t && sec < n.t + n.d) { const i = n.p < -4 ? 0 : 1; V[i] = max(V[i], 0.5 * (1 - S(0, n.d, sec - n.t))); }
    pipes.forEach((o, i) => o.scale.set(1 + 0.05 * V[i], 1 + 0.2 * V[i], 1 + 0.05 * V[i]));
    notes.forEach((o) => (o.visible = false)); const long = T.melody.filter((n) => n.d > 0.55); long.forEach((n, j) => { const k = (sec - n.t) / 1.25; if (k <= 0 || k >= 1) return; const o = notes[j % 4]; o.visible = true; flyNote(o, k, [x + [-0.35, 0.35, 0, 0.2][j % 4], 1.95, 0.2], [-0.5, 0.5, 0.1, -0.3][j % 4], 0.5); o.scale.multiplyScalar(1.35); });
  } };
}
export { organ };
