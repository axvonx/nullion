// the roll redrawn: down on the belly, the head goes over first and the body after it, ears, tongue and face with them
// copied from design/fidelity/ideas/a2 at 005a9eec4 (the guard dog), then its signs (d12), then an empty answer that looks empty
// Agent 2's critters. Faces +x, floor y 0, u 0..1 loops. Every visible value is a smooth, looping function of u.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as Sg from '../lib/signs.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a + (b - a) * k;
const mix3 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));            // eases up a..b, down c..d
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // one soft bump
const kf = (u, keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], S(keys[i - 1][0], keys[i][0], u)); return keys[keys.length - 1][1]; };
const frac = (v) => v - floor(v);
const blink = (u, ...at) => at.reduce((k, t) => k * (1 - 0.92 * hump(t - 0.025, t + 0.025, u)), 1);
const scenery = loose_ => { loose_.userData.detached = true; return loose_; };
const loose = (o) => { o.userData.detached = true; return o; };
// a limb piece that always reaches from a to b
function bone(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c); o.set = (a, b) => { const A = V(...a), d = V(...b).sub(A), l = max(1e-3, d.length()); o.scale.set(1, l, 1); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; return o; }
// hip -> bent joint -> foot, with balls at the three places
function limb(p, c, r, len, foot = [1.5, 0.75, 1.1]) {
  const a = bone(p, c, r, r * 0.85), b = bone(p, c, r * 0.85, r * 0.7), h = ball(p, c, r, 0, 0, 0), k = ball(p, c, r * 0.9, 0, 0, 0), f = ball(p, c, r * 1.1, 0, 0, 0, ...foot);
  const L = { meshes: [a, b, h, k, f], foot: f, set(H, F, bend) { const d = V(...F).sub(V(...H)), l = d.length(), mid = V(...H).addScaledVector(d, 0.5), n = V(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); a.set(H, K); b.set(K, F); h.position.set(...H); k.position.set(...K); f.position.set(...F); } };
  return L;
}
// a planted walking foot: distance s travelled so far; returns where along the path the foot is and how high
function step(s, stride, phase, lift) { const p = frac(s / stride + phase), stance = 0.65; if (p < stance) return [s + stride * (stance / 2 - p), 0]; const k = (p - stance) / (1 - stance); return [s + stride * (-stance / 2 + stance * S(0, 1, k)), lift * sin(PI * k)]; }
const world = (o, q) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(...q)).toArray(); };
const own = (mesh, c) => { mesh.material = m(c).clone(); return mesh; };
const blend = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
function eye(p, x, y, z, r = 0.08) { const g = grp(p, x, y, z), s = z < 0 ? -1 : 1; ball(g, '#fff8e0', r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.55, 0.005, s * r * 0.5); return g; }


// ---- hounds: one family. Same white blaze, big black nose, cream coat with a slate saddle.
const FUR = '#efe3c4', SADDLE = '#4d5fa8', EAR = '#a8552f', WHITE = '#ffffff';
function houndHead(p, ears, k = 1) {
  const H = grp(p); H.scale.setScalar(k); ball(H, FUR, 0.23, 0, 0, 0, 1, 0.95, 0.95); ball(H, FUR, 0.14, 0.23, -0.05, 0, 1.35, 0.8, 1); ball(H, INK, 0.085, 0.43, -0.02, 0); ball(H, WHITE, 0.09, 0.14, 0.11, 0, 1.6, 0.9, 0.5);
  const jaw = grp(H, 0.08, -0.11, 0); ball(jaw, FUR, 0.09, 0.17, -0.03, 0, 1.8, 0.5, 0.9); ball(jaw, '#ff6f91', 0.06, 0.18, 0.0, 0, 1.8, 0.35, 0.8);
  const eyes = [-1, 1].map((s) => { const e = eye(H, 0.15, 0.06, s * 0.15, 0.068); e.s = s; e.brow = bx(H, EAR, 0.13, 0.038, 0.06, 0.16, 0.15, s * 0.17); e.happy = tube(H, INK, [[0.06, 0.02, s * 0.2], [0.09, 0.085, s * 0.215], [0.15, 0.11, s * 0.215], [0.21, 0.085, s * 0.205], [0.24, 0.02, s * 0.185]], 0.026); return e; });
  const tongue = grp(H, 0.32, -0.1, -0.06); rod(tongue, '#ff6f91', [-0.02, -0.02, 0], [0, 0.05, -0.09], 0.055); ball(tongue, '#ff6f91', 0.062, 0, 0.09, -0.1, 1, 1.35, 0.6);
  const E = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.13, s * 0.19); if (ears === 'up') { const c = add(e, new THREE.ConeGeometry(0.11, 0.38, 8), EAR, 0, 0.17, 0); c.scale.z = 0.55; e.rotation.x = s * 0.25; } else { ball(e, EAR, 0.13, 0, -0.2, s * 0.03, 0.9, 2.0, 0.45); e.rotation.x = -s * 0.15; } return e; });
  return { H, E, jaw, eyes, tongue };
}
function tailUp(p, len) { const T = grp(p); rod(T, FUR, [0, 0, 0], [-0.16, len, 0], 0.075, 0.05); ball(T, WHITE, 0.072, -0.16, len, 0); return T; }
function guard() {
  const G = new THREE.Group(), R = grp(G, 0, 0.66, 0); R.scale.setScalar(0.88);
  ball(R, FUR, 0.4, -0.05, 0, 0, 1.5, 1.08, 1.08); ball(R, SADDLE, 0.38, -0.2, 0.12, 0, 1.25, 0.98, 1.1);
  for (let i = 0; i < 14; i++) { const an = i * 2.4, x = -0.5 + (i % 7) * 0.15; ball(R, i % 3 ? FUR : WHITE, 0.13, x, sin(an) * 0.3 - 0.04, cos(an) * 0.33); }
  for (let i = 0; i < 9; i++) ball(R, WHITE, 0.16, 0.42 + 0.05 * sin(i * 1.7), 0.1 + 0.24 * cos(i * TAU / 9), 0.27 * sin(i * TAU / 9));
  const legs = [[0.36, 1], [0.36, -1], [-0.42, 1], [-0.42, -1]].map(([x, s]) => ({ x, s, l: limb(G, FUR, 0.115, 0.55, [1.4, 0.8, 1.1]) }));
  const tail = tailUp(grp(R, -0.6, 0.12, 0), 0.45); tail.scale.setScalar(1.15);
  const { H, E, jaw, eyes, tongue } = houndHead(R, 'down', 1.5);
  // the door he guards, and the porch on the far side that visitors come out of
  const shed = (x, z0, open) => { const g = grp(G, x, 0, z0), c = '#6b6f8c', d = '#44475f'; scenery(bx(g, '#1a1c2a', 0.08, 1.6, 1.04, -0.31 * open, 0.8, 0)); for (const z of [-0.56, 0.56]) scenery(bx(g, c, 0.7, 1.6, 0.08, 0, 0.8, z)); scenery(bx(g, d, 0.82, 0.14, 1.34, 0, 1.67, 0)); return g; };
  shed(-1.95, 0, 1); shed(1.2, -1.3, -1);
  const hinge = grp(G, -1.6, 0, 0.5), door = grp(hinge); scenery(bx(door, '#c8793a', 0.07, 1.52, 1.0, 0, 0.78, -0.5)); for (const y of [0.4, 1.15]) scenery(bx(door, '#8a4a22', 0.09, 0.08, 0.94, 0, y, -0.5)); scenery(ball(door, '#ffd23a', 0.07, 0.06, 0.8, -0.82));
  // the visitor: hood, shadowed face, legs, and a big speech bubble
  const W = loose(grp(G)), robe = grp(W); add(robe, new THREE.ConeGeometry(0.3, 0.66, 14), '#3fae6a', 0, 0.55, 0);
  const feet = [-1, 1].map((s) => ({ s, l: limb(W, '#1f6b42', 0.07, 0.3, [1.7, 0.8, 1.1]) }));
  const head = grp(robe, 0, 0.92, 0); ball(head, '#3fae6a', 0.25, 0, 0, 0); add(head, new THREE.ConeGeometry(0.15, 0.32, 10), '#3fae6a', -0.17, 0.17, 0).rotation.z = 0.85; ball(head, '#12141f', 0.19, 0.11, -0.03, 0, 0.75, 1, 0.95); for (const s of [-1, 1]) ball(head, '#fff8e0', 0.04, 0.255, 0.0, s * 0.075);
  const Q = loose(grp(G)); Q.rotation.y = 0.55; bx(Q, '#f4f4ff', 1.24, 0.5, 0.08, 0, 0, 0); bx(Q, '#f4f4ff', 1.12, 0.62, 0.08, 0, 0, 0); rod(Q, '#f4f4ff', [0.02, -0.26, 0], [0.04, -0.52, 0], 0.11, 0.015);
  const caret = bx(Q, '#2a2f5e', 0.075, 0.4, 0.03, -0.42, 0, 0.07);
  const arms = [-1, 1].map((s) => ({ s, a: bone(robe, '#7fe0a0', 0.075), h: ball(robe, '#ffe2b8', 0.12, 0, 0, 0) }));
  const txt = [-0.36, -0.12, 0.12, 0.36].map((x) => { const g = grp(Q, x, 0, 0.07); for (const a of [0, PI / 3, -PI / 3]) bx(g, '#2a2f5e', 0.05, 0.24, 0.03, 0, 0, 0).rotation.z = a; return g; });
  const arcs = [...Array(9)].map(() => loose(add(G, new THREE.TorusGeometry(0.3, 0.05, 6, 16, PI * 0.55), '#fff6a8')));
  const no = Sg.face(G, 0.2, 2.15, 0.6), yes = Sg.face(G, 0.2, 2.15, 0.6); Sg.cross(no); Sg.tick(yes);
  return { G, tick(u) {
    Sg.show(no, Sg.pop(0.14, 0.37, u) * 0.85); Sg.show(yes, Sg.pop(0.5, 0.67, u, 0.04) * 0.95);
    const mad = win(0.05, 0.1, 0.31, 0.37, u), roll = win(0.555, 0.64, 0.855, 0.925, u), first = win(0.53, 0.605, 0.835, 0.9, u), down = win(0.505, 0.555, 0.925, 0.97, u), glad = win(0.575, 0.61, 0.865, 0.9, u), wrig = win(0.63, 0.66, 0.82, 0.86, u) * sin(u * TAU * 14), bt = [0.09, 0.17, 0.25], bark = bt.reduce((k, t) => k + hump(t, t + 0.075, u), 0), br = sin(u * TAU * 7), ask = win(0.4, 0.45, 0.49, 0.53, u), look = win(0.93, 0.95, 0.98, 1, u);
    R.position.set(-0.4 + 0.14 * bark + 0.05 * mad, 0.66 - 0.27 * down + 0.07 * roll + 0.1 * bark + 0.012 * br * (1 - down), -0.42 * roll); R.rotation.x = -PI * roll + 0.13 * wrig; R.rotation.z = -0.08 * mad + 0.14 * bark - 0.1 * ask;
    // the head is on the same spine: it leads the turn by a moment, and ends as upside down as the rest of the dog
    H.position.set(0.7, mix(mix(0.4 - 0.08 * mad + 0.16 * bark + 0.1 * ask, 0.3, down), 0.17, roll), 0); H.rotation.x = -PI * (first - roll) - 0.22 * wrig + 0.4 * ask; H.rotation.z = 0.5 * bark - 0.05 * mad - 0.16 * roll + 0.15 * look;
    jaw.rotation.z = -1.05 * bark - 0.3 * glad; tongue.scale.setScalar(max(0.001, glad)); tongue.visible = glad > 0.03; tongue.rotation.x = 0.15 * wrig;
    // cross while it barks, wide-eyed at the empty box, blissful on its back
    eyes.forEach((e) => { const open = 1 - S(0.25, 0.7, glad); e.visible = open > 0.05; e.scale.setScalar((1 + 0.45 * ask)); e.scale.y *= max(0.08, open) * blink(u, 0.02); e.happy.visible = open <= 0.3; e.brow.rotation.z = -0.25 - 0.4 * mad + 0.45 * ask + 0.25 * glad; e.brow.position.y = 0.15 - 0.02 * mad + 0.02 * ask + 0.03 * glad; });
    // ears: the one it rolls on to is pinned by the floor and stays flat on it; the other slips back along the neck and drops open on the far side
    E.forEach((e, i) => { const s = i ? 1 : -1, back = s > 0 ? S(0.15, 0.5, first) * (1 - 0.75 * S(0.88, 1, first)) : 0, out = s > 0 ? mix(0.15, PI / 2 + 0.08, S(0.5, 0.9, first)) : max(0.15, PI * first - PI / 2 + 0.08);
      e.rotation.z = -0.8 * bark + 0.45 * ask + 0.05 * br * (1 - first) - 1.35 * back; e.rotation.x = -s * out; });
    tail.rotation.z = mix(0.15 + 0.3 * mad, 1.12, roll); tail.rotation.x = 0.1 * br * (1 - roll); tail.rotation.y = 0.45 * roll * sin(u * TAU * 22);
    legs.forEach(({ x, s, l }, i) => { const hip = world(R, [x, -0.2, s * 0.27]), front = x > 0, floorPt = [-0.4 + x * 0.9 + 0.04 + (front ? 0.2 : 0.12) * down, 0.09, s * (0.3 + 0.08 * down)], air = world(R, [x + (front ? 0.16 : -0.12) + 0.07 * sin(u * TAU * 14 + i * 1.6), -0.66 + 0.06 * cos(u * TAU * 14 + i), s * (front ? 0.24 : 0.36)]); l.set(hip, mix3(floorPt, air, S(0, 0.45, roll)), [front ? -0.4 : -1, 0, 0]); });
    // the visitor's path: out of the porch, waits, walks round the dog and in at the door; goes back to the porch unseen
    const along = (keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) { const [a, x0, z0] = keys[i - 1], [b, x1, z1] = keys[i], k = S(a, b, u); return [mix(x0, x1, k), mix(z0, z1, k)]; } const l = keys[keys.length - 1]; return [l[1], l[2]]; };
    const flinch = bt.reduce((k, t) => k + hump(t + 0.02, t + 0.09, u), 0);
    const [wx, wz] = along([[0, 1.2, -1.3], [0.022, 0.3, -1.25], [0.048, 0.92, -0.48], [0.075, 1.55, 0], [0.575, 1.55, 0], [0.63, 0.9, 0.92], [0.745, -0.95, 0.92], [0.79, -1.35, 0], [0.83, -1.98, 0], [0.9, -1.98, 0], [0.901, 1.2, -1.3], [1, 1.2, -1.3]]);
    const walking = win(0.0, 0.01, 0.065, 0.075, u) + win(0.575, 0.6, 0.81, 0.83, u), stride = sin(u * TAU * 22);
    const turn = kf(u, [[0, PI + 0.7], [0.39, PI + 0.7], [0.43, TAU * 0.75], [0.625, TAU * 0.75], [0.65, PI], [0.74, PI], [0.765, PI * 0.72], [0.79, PI], [0.9, PI], [0.901, PI + 0.7], [1, PI + 0.7]]);
    W.position.set(wx + 0.12 * flinch, 0.05 * Math.abs(stride) * walking + 0.1 * flinch, wz); W.rotation.y = turn; W.rotation.z = 0.2 * flinch;
    feet.forEach(({ s, l }) => { const sw = 0.2 * stride * s * walking; l.set([0, 0.34, s * 0.11], [sw + 0.03, 0.06 + 0.08 * max(0, stride * s) * walking, s * 0.13], [1, 0, 0]); });
    head.rotation.z = 0.07 * sin(u * TAU * 5) + 0.15 * ask;
    // bubble: a password, barked away; then an empty one
    const full = win(0.05, 0.085, 0.33, 0.37, u), empty = win(0.38, 0.41, 0.6, 0.63, u), q = full + empty;
    Q.position.set(1.3, 2.02 + 0.03 * sin(u * TAU * 3), 0); Q.scale.setScalar(max(0.001, q * (1 + 0.05 * bark + 0.12 * hump(0.43, 0.49, u))));
    caret.visible = u > 0.38 && u < 0.64 && ((u - 0.39) * 9) % 0.6 < 0.36; // a text cursor, on and off, with nothing typed
    const shrug = win(0.4, 0.44, 0.555, 0.59, u); arms.forEach(({ s, a, h }) => { const H1 = mix3([0.05, 0.46, s * 0.27], [0.12, 1.0, s * 0.42], shrug); a.set([0, 0.7, s * 0.13], H1); h.position.set(...H1); });
    txt.forEach((t, i) => { t.scale.setScalar(max(0.001, u < 0.375 ? S(0.06 + i * 0.008, 0.085 + i * 0.008, u) : 0)); });
    const nose = world(H, [0.5, -0.02, 0]);
    arcs.forEach((a, i) => { const t = bt[floor(i / 3)], r = i % 3, k = min(1, max(0, (u - t - 0.01 - r * 0.012) / 0.06)), sz = max(0.001, sin(PI * k)); a.position.set(nose[0] - 0.2 + 0.2 * k + r * 0.04, nose[1], nose[2] + 0.35); a.rotation.z = -0.27 * PI; a.scale.set(sz * (0.6 + 0.35 * r + 0.3 * k), sz * (0.6 + 0.35 * r + 0.3 * k), sz); });
    door.scale.z = 1 - 0.9 * win(0.56, 0.62, 0.835, 0.875, u);
  } };
}


export { guard };
