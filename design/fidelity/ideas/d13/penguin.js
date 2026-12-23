// Copied from ideas/touch/penguin-me-minix-kern.js, with arrows.
import { arrow, show, pop } from '../lib/signs.js';
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const bez = (p, t) => { const q = 1 - t; return [0, 1, 2].map((i) => q * q * q * p[0][i] + 3 * q * q * t * p[1][i] + 3 * q * t * t * p[2][i] + t * t * t * p[3][i]); };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eyelids: 1 open, dips over about 0.18 s at each time given (u), for a loop of `secs` */
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends can be moved every picture */
function link(p, c, r) { return add(p, new THREE.CylinderGeometry(r, r, 1, 8), c); }
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const L = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, L, 1); }
/** n steps of walking: at progress w (0..1) the body has gone `body` steps and the two feet stand or swing; a standing foot never slides */
function walker(w, n) {
  const q = w * (n + 1), feet = [0, 0], lift = [0, 0];
  for (let i = 0; i <= n; i++) { const k = i % 2, from = feet[k], to = min(i + 1, n), t = min(1, max(0, q - i)); feet[k] = from + (to - from) * S(0, 1, t); if (t > 0 && t < 1) lift[k] = sin(Math.PI * t) * min(1, to - from); }
  return { body: q * n / (n + 1), feet, lift };
}
/** a steady tread: the foot's place under its hip after the body has gone `d`; it stands still on the floor for `duty` of each stride */
function tread(d, stride, phase, duty = 0.6) {
  const c = d / stride + phase, f = c - floor(c);
  if (f < duty) return { x: stride * (duty / 2 - f), y: 0 };
  const k = (f - duty) / (1 - duty);
  return { x: stride * duty * (-0.5 + S(0, 1, k)) - stride * (1 - duty) * k * (1 - k) * (1 - 2 * k), y: sin(Math.PI * k) ** 2 };
}
const eye = (p, at, r, look = [1, 0, 0], white = PALE, bar = false) => { const e = grp(p, ...at); ball(e, white, r, 0, 0, 0); ball(e, INK, r * 0.52, look[0] * r * 0.66, look[1] * r * 0.66, look[2] * r * 0.66, bar ? 0.8 : 1, bar ? 0.6 : 1, bar ? 1.35 : 1); return e; };
const DIGITS = ['010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001010010010', '111101111101111'];
/** digit n (1..8) as little blocks on a face that looks along +z */
const digit = (p, n, x, y, z, c = INK, s = 0.05) => { const d = DIGITS[n - 1]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, x + (i % 3 - 1) * s, y + (2 - floor(i / 3)) * s, z); };
/** a parcel with its number on the two faces the eye can see */
const crate = (p, n, w = 0.32, c = '#e8b45a') => { const o = grp(p), g = grp(o); g.rotation.y = 0.55; bx(g, c, w, w, w, 0, 0, 0); bx(g, '#8a5a2a', w * 1.04, w * 0.1, w * 1.04, 0, w * 0.45, 0); digit(g, n, 0, -0.01, w / 2 + 0.012, INK, w * 0.16); return o; };

// ---- emperor penguins: two meet at a gap, each waits for the other for ever, until the chick stops one
function penguinBody() {
  const g = new THREE.Group(), B = grp(g), K = '#232a40', W = '#f6f4ea', Y = '#ffc23d', O = '#ff8a3d';
  ball(B, K, 0.4, -0.05, 0.78, 0, 0.95, 1.6, 0.98); ball(B, W, 0.36, 0.07, 0.72, 0, 0.9, 1.6, 0.95); ball(B, '#ffe79a', 0.22, 0.12, 1.12, 0, 0.95, 0.9, 1.15);
  rod(B, K, [-0.28, 0.34, 0], [-0.52, 0.1, 0], 0.13, 0.015);
  const H = grp(B, 0.02, 1.43, 0); ball(H, K, 0.25, 0, 0, 0, 1.05, 0.95, 1);
  rod(H, K, [0.18, 0.0, 0], [0.38, -0.02, 0], 0.085, 0.05); rod(H, K, [0.37, -0.02, 0], [0.5, -0.1, 0], 0.05, 0.012); rod(H, O, [0.2, -0.05, 0], [0.4, -0.075, 0], 0.032, 0.015);
  const eyes = [];
  for (const k of [-1, 1]) { ball(H, Y, 0.13, -0.09, -0.08, k * 0.17, 0.9, 1.2, 0.6); eyes.push(eye(H, [0.14, 0.07, k * 0.19], 0.08, [0.75, -0.1, k * 0.6])); }
  const wings = [-1, 1].map((k) => { const w = grp(B, -0.04, 1.04, k * 0.31); ball(w, K, 0.13, 0, -0.3, k * 0.05, 0.9, 3, 0.45); return { w, k }; });
  const feet = [-1, 1].map((k) => { const f = grp(g); ball(f, '#4a3a44', 0.09, 0.14, 0.052, 0, 2.2, 0.55, 1.1); for (const z of [-0.06, 0, 0.06]) ball(f, O, 0.028, 0.33, 0.045, z); const leg = link(g, '#4a3a44', 0.075); return { f, leg, k }; });
  return { g, B, H, eyes, wings, feet };
}
/** a walk along straight legs of floor: at time u the body's place, each foot's place and how high it is lifted */
function route(u, start, legsOf) {
  let from = start;
  for (const [a, b, to, n] of legsOf) {
    if (u < a) break;
    if (u < b) { const w = walker((u - a) / (b - a), n), at = (d) => [L(from[0], to[0], d / n), L(from[1], to[1], d / n)]; return { body: at(w.body), feet: w.feet.map(at), lift: w.lift }; }
    from = to;
  }
  return { body: from, feet: [from, from], lift: [0, 0] };
}
function chick() {
  const g = new THREE.Group(), B = grp(g), F = '#b9bdc9';
  ball(B, F, 0.24, 0, 0.26, 0, 1, 1.15, 0.95); for (const k of [-1, 1]) { ball(g, '#4a3a44', 0.07, k * 0.1, 0.03, 0.08, 1, 0.55, 1.6); }
  const H = grp(B, 0, 0.6, 0); ball(H, '#20242f', 0.18, 0, 0, 0); ball(H, '#f6f4ea', 0.15, 0, -0.03, 0.06, 1.05, 0.9, 0.9); rod(H, '#20242f', [0, -0.05, 0.17], [0, -0.08, 0.3], 0.045, 0.008);
  const eyes = [-1, 1].map((k) => eye(H, [k * 0.075, 0.015, 0.165], 0.05, [k * 0.1, 0, 1]));
  return { g, B, H, eyes };
}
function penguin() {
  const Root = new THREE.Group(), G = grp(Root), P = [penguinBody(), penguinBody()]; G.rotation.y = 0.55; G.add(P[0].g, P[1].g); // seen side-on: the gap runs left to right
  // the gap: two blocks of ice, one behind and one in front, room for one penguin between them
  const ice = grp(G); ice.userData.detached = true; for (const z of [-0.7, 0.7]) { bx(ice, '#8fd0ec', 0.36, 0.5, 0.34, 0, 0.25, z); bx(ice, '#e8fbff', 0.4, 0.08, 0.38, 0, 0.52, z); }
  const C = chick(); G.add(C.g); C.g.position.set(0, 0.55, 0.7);
  // its sign: no way through for you
  const arm = link(G, '#b9bdc9', 0.05), stick = link(G, '#8a5a2a', 0.028), sign = grp(G);
  const disc = add(sign, new THREE.CylinderGeometry(0.25, 0.25, 0.06, 8), '#e8332f'); disc.rotation.set(Math.PI / 2, Math.PI / 8, 0); bx(sign, '#ffffff', 0.3, 0.08, 0.09, 0, 0, 0);
  // which way each means to go: yellow while they are head on, green once the way is theirs
  const ways = [1, -1].map((dir) => [['#ffd23e', dir], ['#5fe06a', dir]].map(([c]) => { const g = grp(G); g.userData.detached = true; g.rotation.x = -0.32; const a = arrow(g, c, 0.62); if (dir < 0) a.rotation.z = Math.PI; return { g, a }; }));
  const NEAR = 1.2, END = 1.45;
  const A = [[0.02, 0.13, [-NEAR, 0], 3], [0.53, 0.64, [-1.45, -0.85], 3], [0.73, 0.79, [-0.7, -1.0], 2], [0.83, 0.855, [-0.45, 0], 2], [0.855, 0.925, [END, 0], 5]];
  const Bq = [[0.02, 0.13, [NEAR, 0], 3], [0.65, 0.8, [-END, 0], 8]];
  return { G: Root, tick(u) {
    const paths = [route(u, [-END, 0], A), route(u, [END, 0], Bq)];
    // a turn on the spot at the end, so the loop starts again with the two swapped
    const turn = [S(0.925, 0.995, u), S(0.82, 0.9, u)];
    P.forEach((p, i) => {
      const { body, feet, lift } = paths[i], yaw = (i ? Math.PI : 0) + Math.PI * turn[i], c = cos(yaw), sn = sin(yaw);
      const step = turn[i] > 0 && turn[i] < 1 ? [max(0, sin(turn[i] * TAU * 1.5)), max(0, -sin(turn[i] * TAU * 1.5))] : [0, 0];
      p.g.position.set(body[0], 0, body[1]); p.g.rotation.y = yaw;
      const rock = lift[0] - lift[1] + step[0] - step[1], br = sin(u * TAU * 6);
      // "after you": a deep bow with a flipper swept toward the gap, both at the very same moment, twice
      const bow = bump(u, 0.15, 0.29) + bump(u, 0.31, 0.45), flinch = i ? 0 : bump(u, 0.48, 0.56), thanks = i ? bump(u, 0.585, 0.66) : 0;
      p.B.rotation.set(0.11 * rock, 0, -0.46 * bow - 0.22 * thanks + 0.36 * flinch);
      p.B.position.set(0, 0.012 * br + 0.035 * (lift[0] + lift[1]) + 0.2 * flinch, 0);
      p.H.rotation.set(0, 0.18 * sin(u * TAU * 8) * env(u, 0.43, 0.45, 0.48, 0.5), -0.2 * bow - 0.3 * thanks + 0.3 * flinch - 0.3 * (i ? 0 : env(u, 0.64, 0.68, 0.76, 0.8)));
      p.eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.095, 0.465, 0.75) * (1 - 0.0); });
      p.wings.forEach(({ w: q, k }) => {
        const near = k === (i ? -1 : 1); // the flipper on the side we see
        q.rotation.set(-k * (0.14 + 0.45 * bow * (near ? 1 : 0.3) + 0.7 * flinch + 0.12 * (lift[0] + lift[1]) + 0.03 * br), 0, (near ? 1.6 : 0.8) * bow + 0.12 * rock);
      });
      p.feet.forEach((f, j) => {
        const k = f.k, wx = feet[j][0] - body[0], wz = feet[j][1] - body[1]; // the foot's place on the floor, as the body sees it
        const fx = wx * c - wz * sn, fz = wx * sn + wz * c + k * 0.17, up = 0.13 * (lift[j] + step[j]);
        f.f.position.set(fx, up, fz); place(f.leg, [-0.03, 0.34, k * 0.17], [fx + 0.05, 0.07 + up, fz]);
      });
    });
    // the two arrows push at each other; the refused one goes, the other turns green and leads the way, then the first gets its own
    ways.forEach(([wait, go], i) => {
      const s = i ? -1 : 1, x = paths[i].body[0], push = 0.17 * (bump(u, 0.17, 0.27) + bump(u, 0.29, 0.39) + bump(u, 0.41, 0.5));
      wait.g.position.set(x + s * push, 2.3, 0); show(wait.g, i ? pop(0.13, 0.62, u) : pop(0.13, 0.55, u));
      go.g.position.set(x + s * 0.05, 2.3, 0); show(go.g, i ? pop(0.6, 0.82, u) : pop(0.83, 0.945, u));
    });
    // the chick watches one, then the other; it has had enough, and swings the sign into one face
    const stop = env(u, 0.43, 0.5, 0.6, 0.66), clear = env(u, 0.6, 0.66, 0.9, 0.98), hop = bump(u, 0.45, 0.53);
    C.g.position.y = 0.55 + 0.14 * hop; C.B.scale.set(1, 1 + 0.02 * sin(u * TAU * 9) - 0.08 * bump(u, 0.42, 0.46), 1);
    C.H.rotation.set(0, 0.7 * sin(u * TAU * 7) * env(u, 0.1, 0.16, 0.4, 0.44) - 0.65 * stop + 0.55 * env(u, 0.66, 0.72, 0.8, 0.86), 0.1 * stop);
    C.eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.22, 0.62, 0.93); });
    // at rest it hangs edge-on, so no red shows; it swings round into the face only when the chick has had enough
    const at = L3(L3([0.42, 0.95, 1.02], [-0.66, 1.46, 0.5], stop), [0.1, 1.72, 0.95], clear);
    const hand = [L(0.3, -0.24, stop) * (1 - clear) + 0.24 * clear, 0.9 + C.g.position.y - 0.55 + 0.1 * clear, 0.98];
    at[1] += 0.65 * sin(Math.PI * stop); at[2] += 0.2 * sin(Math.PI * stop); // it goes up and over the chick's head, never through it
    sign.position.set(...at); sign.rotation.set(0, L(Math.PI / 2 - 0.55, -0.55, max(stop, clear)), 0.12 * sin(u * TAU * 16) * env(u, 0.5, 0.52, 0.57, 0.6)); sign.scale.setScalar(0.75 + 0.6 * stop * (1 - clear) + 0.35 * clear + 0.3 * bump(u, 0.47, 0.55));
    place(arm, [L(0.17, -0.17, stop) * (1 - clear) + 0.17 * clear, 0.34 + C.g.position.y, 0.88], hand); place(stick, hand, at);
  } };
}

sketch('penguin-me-minix-kern--sign', penguin, 1.75, 1.02, 0, 9);
