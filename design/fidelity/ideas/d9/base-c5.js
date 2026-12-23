// A copy of another set's models, so that signs can be added here (made for d9).
// Set c5: vmm, ring-1, ept. Simplified beings (copied from b6, a9, a6) and three new ones.
// x is screen right, z is toward the eye (stage() undoes the camera's yaw).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE } from '../lib/kit.js';
export const REG = {};
const sketch = (id, make) => { REG[id] = make; };

// ---- shared parts
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
/** eyelid: 1 open, shutting for 0.3 s round each time */
const blink = (t, ...at) => 1 - 0.88 * max(0, ...at.map((a) => 1 - Math.abs(t - a) / 0.15));
/** key frames [[t, value], ...], eased between neighbours */
const keys = (t, K) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; return L(K[i][1], K[i + 1][1], S(K[i][0], K[i + 1][0], t)); };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 24), c, x, y, z); o.rotation.x = PI / 2; return o; };
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
/** move a stage's content s units to screen right */
const shift = (G, s) => G.position.set(s * cos(0.55), 0, -s * sin(0.55));
const stage = () => { const Root = new THREE.Group(), G = grp(Root); G.rotation.y = 0.55; return { Root, G }; };
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.7); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.6, dy * r * 0.6, r * 0.7); return e; };
const own = (o) => { o.material = o.material.clone(); return o; };
const free = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
/** a foot that stays planted while the body goes d along x: cycle of one stride */
function gait(d, stride, off, high) { const c = frac(d / stride + off + 1e-6); if (c < 0.5) return { dx: stride / 4 - c * stride, up: 0 }; const k = (c - 0.5) * 2; return { dx: -stride / 4 + (stride / 2) * S(0, 1, k), up: high * sin(PI * k) }; }
/** a coil from a to b, bulging towards mid */
function spring(G, n, r = 0.035) {
  const coil = [...Array(n)].map(() => free(link(G, '#e6e9f0', r)));
  const A = new THREE.Vector3(), M = new THREE.Vector3(), Z = new THREE.Vector3(), P = new THREE.Vector3(), T = new THREE.Vector3(), Q = new THREE.Vector3();
  return (a, mid, b, wide, turns, shown = 1) => {
    A.set(...a); M.set(...mid); Z.set(...b);
    const at = (s, o) => o.copy(A).multiplyScalar((1 - s) ** 2).addScaledVector(M, 2 * s * (1 - s)).addScaledVector(Z, s * s);
    let prev = null;
    for (let i = 0; i <= n; i++) {
      const s = i / n; at(s, P); at(min(1, s + 0.01), T).sub(at(max(0, s - 0.01), Q)).normalize();
      const n1 = new THREE.Vector3(0, 0, 1).cross(T).normalize(), n2 = T.clone().cross(n1), k = min(1, s * 8, (1 - s) * 8), ph = s * turns * TAU;
      P.addScaledVector(n1, wide * k * cos(ph)).addScaledVector(n2, wide * k * sin(ph));
      if (prev) { place(coil[i - 1], prev, P.toArray()); size(coil[i - 1], 1); coil[i - 1].scale.y = max(1e-4, VB.set(...P.toArray()).sub(VA.set(...prev)).length()); coil[i - 1].visible = shown > 0.02; }
      prev = P.toArray();
    }
  };
}

// ---------------------------------------------------------------- the catch-up clock, in a nightcap
function cuckoo() {
  const { Root, G } = stage();
  const WOOD = '#a04a2a', DARK = '#5a2618', ROOF = '#2f7d5a', GOLD = '#ffcf4a', CAP = '#5566d8';
  const C = grp(G, 0, 0, 0), B = grp(C, 0, 0.55, 0);
  const legs = [-1, 1].map((k) => ({ k, r: link(C, GOLD, 0.05), bob: ball(C, GOLD, 0.17, k * 0.27, 0.12, 0, 1, 0.75, 1.1) }));
  bx(B, WOOD, 1.0, 1.05, 0.5, 0, 0.525, 0);
  for (const k of [-1, 1]) { const r = bx(B, ROOF, 0.75, 0.13, 0.66, k * 0.29, 1.25, 0); r.rotation.z = -k * 0.66; }
  add(B, new THREE.CylinderGeometry(0.02, 0.52, 0.34, 4), DARK, 0, 1.19, -0.02).scale.set(1, 1, 0.55);
  disc(B, DARK, 0.36, 0.06, 0, 0.4, 0.27); disc(B, PALE, 0.3, 0.04, 0, 0.4, 0.3);
  for (let i = 0; i < 4; i++) ball(B, INK, 0.03, 0.23 * sin(i * PI / 2), 0.4 + 0.23 * cos(i * PI / 2), 0.32);
  const mh = grp(B, 0, 0.4, 0.35); bx(mh, INK, 0.055, 0.28, 0.03, 0, 0.12, 0);
  const hh = grp(B, 0, 0.4, 0.37); bx(hh, INK, 0.075, 0.18, 0.03, 0, 0.07, 0); ball(hh, INK, 0.05, 0, 0, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.3, 0.88, 0.25, 0.14));
  disc(B, INK, 0.13, 0.02, 0, 0.98, 0.255);
  const door = grp(B, 0.13, 0.98, 0.285); disc(door, ROOF, 0.135, 0.03, -0.13, 0, 0);
  const arm = link(B, '#c9ced8', 0.035), bird = grp(B, 0, 0.98, 0.1);
  ball(bird, '#ff4d5e', 0.16, 0, 0, 0); const beak = add(bird, new THREE.ConeGeometry(0.075, 0.18, 8), GOLD, -0.19, 0, 0.04); beak.rotation.z = PI / 2; ball(bird, INK, 0.035, -0.08, 0.05, 0.14);
  // the nightcap: a band over the ridge and a long floppy striped tail with a bobble
  const cap = grp(B, 0, 1.47, 0);
  add(cap, new THREE.CylinderGeometry(0.2, 0.28, 0.14, 18), PALE, 0, 0, 0);
  const tail = [...Array(8)].map((_, i) => ball(cap, i % 2 ? PALE : CAP, 0.2 - i * 0.017, 0, 0, 0));
  const bob = ball(cap, PALE, 0.13, 0, 0, 0);
  return { G: Root, tick(u) {
    const t = u * 8;
    const awake = env(t, 2.7, 2.95, 6.3, 7.2), asleep = 1 - awake;
    const jolt = bump(t, 2.75, 3.3), br = sin(TAU * t / 2);
    B.position.set(0.04 * sin(TAU * t / 4) * asleep, 0.55 - 0.08 * asleep + 0.02 * br * asleep + 0.3 * jolt, 0);
    B.rotation.z = 0.13 * asleep + 0.02 * br * asleep - 0.1 * env(t, 3.0, 3.2, 3.7, 3.9);
    legs.forEach(({ k, r, bob: b }) => { const y = 0.12 + 0.18 * jolt; b.position.y = y; place(r, [B.position.x + k * 0.27, B.position.y + 0.06, 0], [k * 0.27, y, 0]); });
    // the hands: stopped while it sleeps, then all the way round and more, to catch up
    const rush = S(3.5, 5.0, t);
    mh.rotation.z = -TAU * (u < 0.999 ? 3 * rush : 0); hh.rotation.z = -TAU * rush - 0.7;
    const out = env(t, 4.95, 5.2, 5.75, 6.05);
    door.rotation.y = 2.2 * env(t, 4.85, 5.05, 5.9, 6.15);
    bird.position.set(-0.55 * out, 0.98 + 0.12 * out, 0.1 + 0.6 * out); bird.scale.setScalar(0.45 + 1.15 * out); beak.scale.y = 1 + 0.4 * bump(t, 5.25, 5.5);
    place(arm, [0, 0.98, 0.05], bird.position.toArray());
    eyes.forEach((e) => { e.scale.y = L(0.12, 1 + 0.35 * env(t, 2.9, 3.1, 3.6, 3.9), awake) * blink(t, 4.3, 6.1); e.userData.look(0.8 * (env(t, 3.2, 3.35, 3.5, 3.65) - env(t, 3.65, 3.8, 3.95, 4.1)), 0.5 * env(t, 4.9, 5.1, 5.7, 5.9)); });
    // the cap's tail hangs to the right and swings after the body
    const swing = 0.2 * sin(TAU * t / 4 - 1) * asleep + 0.45 * bump(t, 2.85, 3.6) - 0.2 * bump(t, 3.5, 4.1);
    tail.forEach((b, i) => { const s = (i + 1) / 8; b.position.set(0.85 * s + 0.1 * swing * s, 0.1 + 0.34 * sin(PI * s * 0.75) - 0.62 * s * s + swing * s * s, 0.04 * s); });
    bob.position.set(tail[7].position.x + 0.06, tail[7].position.y - 0.11, 0.04);
  } };
}

// ---------------------------------------------------------------- the floppy disk and its own boxing glove
function jack() {
  const { Root, G } = stage();
  const BODY = '#3346b8', SIDE = '#232f7e';
  const D = grp(G), STR = 0.3;
  const feet = [[-0.36, 0.2, 0], [0.36, 0.2, 0.5], [-0.36, -0.24, 0.5], [0.36, -0.24, 0]].map(([x, z, o]) => ({ x, z, o, r: link(D, '#c9ced8', 0.065), f: ball(D, '#ffcf4a', 0.11, x, 0.07, z, 1.3, 0.7, 1.2) }));
  const B = grp(D, 0, 0.42, 0);
  bx(B, BODY, 0.95, 0.9, 0.34, 0, 0.45, 0); bx(B, SIDE, 0.13, 0.13, 0.36, 0.42, 0.85, 0);
  bx(B, PALE, 0.7, 0.34, 0.03, 0, 0.23, 0.18); for (let i = 0; i < 3; i++) bx(B, '#8890a8', 0.54, 0.025, 0.02, 0, 0.13 + i * 0.1, 0.2);
  bx(B, INK, 0.64, 0.3, 0.02, -0.02, 0.65, 0.175);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.15 - 0.03, 0.65, 0.19, 0.12));
  const shut = free(grp(B, -0.02, 0.65, 0.33)); bx(shut, '#c9ced8', 0.54, 0.34, 0.035, 0, 0, 0); bx(shut, '#8890a8', 0.1, 0.22, 0.02, -0.12, 0, 0.02);
  bx(B, INK, 0.5, 0.012, 0.26, 0, 0.903, 0);
  const lid = grp(B, -0.3, 0.92, 0); bx(lid, SIDE, 0.58, 0.05, 0.32, 0.29, 0.01, 0);
  const coil = spring(D, 56);
  const glove = free(grp(D)), RED = '#ff3b4e', DR = '#8a1426';
  ball(glove, RED, 0.3, 0.06, 0, 0, 1.15, 1, 1); ball(glove, RED, 0.15, 0.05, -0.21, 0.16, 1.5, 0.85, 1); tube(glove, DR, [[-0.1, -0.13, 0.27], [0.1, -0.1, 0.3], [0.24, -0.17, 0.25]], 0.022);
  const cuff = add(glove, new THREE.CylinderGeometry(0.21, 0.21, 0.2, 18), PALE, -0.33, 0, 0); cuff.rotation.z = PI / 2; const band = add(glove, new THREE.CylinderGeometry(0.22, 0.22, 0.06, 18), DR, -0.33, 0, 0); band.rotation.z = PI / 2;
  return { G: Root, tick(u) {
    const t = u * 9;
    const x = keys(t, [[0, -0.45], [0.3, -0.45], [2.1, 0.45], [6.4, 0.45], [8.4, -0.45], [9, -0.45]]);
    D.position.x = x;
    const walk = env(t, 0.3, 0.5, 1.9, 2.1) + env(t, 6.4, 6.6, 8.2, 8.4);
    const out = keys(t, [[0, 0], [3.9, 0], [4.25, 1], [5.2, 1], [5.8, 0], [9, 0]]);
    const scare = env(t, 4.05, 4.25, 4.9, 5.3), hop = bump(t, 4.05, 4.6);
    B.position.y = 0.42 + 0.05 * walk + 0.012 * sin(TAU * t * 2 / 3) - 0.14 * env(t, 3.5, 3.8, 3.9, 4.1) + 0.24 * hop;
    B.rotation.z = 0.05 * walk * sin(TAU * x / STR) + 0.05 * sin(TAU * t * 8 / 9) * env(t, 5.2, 5.4, 5.8, 6.2);
    feet.forEach((f) => { const s = gait(x, STR, f.o, 0.2); const y = 0.08 + s.up + 0.12 * hop; place(f.r, [f.x * 0.75, B.position.y + 0.05, f.z * 0.75], [f.x + s.dx, y, f.z]); f.f.position.set(f.x + s.dx, y - 0.01, f.z); });
    const open = env(t, 2.1, 2.45, 6.0, 6.4);
    shut.position.x = -0.02 + 0.56 * open;
    const lx = -env(t, 2.45, 2.65, 2.9, 3.1) + env(t, 3.0, 3.2, 3.5, 3.7);
    eyes.forEach((e) => { e.userData.look(lx + 0.7 * walk * (t < 3 ? 1 : -1), 0.9 * scare); e.scale.y = blink(t, 0.15, 5.6, 8.7) * (1 + 0.3 * scare); });
    D.rotation.y = 0.3 * lx;
    lid.rotation.z = 1.9 * env(t, 3.8, 4.05, 5.65, 6.0);
    const base = [0, B.position.y + 0.72, 0];
    const wob = 0.12 * sin((t - 4.25) * 13) * env(t, 4.25, 4.35, 4.6, 5.2);
    const g = L3(base, [0.55 + wob, B.position.y + 1.68 + wob * 0.6, 0.05], out);
    glove.position.set(...g); glove.rotation.z = L(PI / 2, 0.55 + wob, out);
    size(glove, S(0.02, 0.3, out));
    coil(base, [0.02, L(base[1], g[1] + 0.15, out), 0], [g[0] - 0.2 * out, g[1] - 0.16 * out, g[2]], 0.11 * S(0, 0.3, out), 7, out);
  } };
}

// ---------------------------------------------------------------- grandpa: an old network card out for a shuffle
function costume() {
  const { Root, G } = stage();
  const OLD = '#7d9474', OLD2 = '#5d7058', DULL = '#e0b84a', GREY = '#e4e1d8', CY = '#38e8ff', STR = 0.26;
  shift(G, 0.18);
  const P = grp(G), B = grp(P, 0, 0.3, 0);
  bx(B, OLD, 1.2, 1.3, 0.22, 0, 0.72, 0); bx(B, OLD2, 1.24, 0.07, 0.26, 0, 1.39, 0);
  bx(B, '#aab0b8', 0.09, 1.55, 0.3, -0.64, 0.76, 0); bx(B, '#aab0b8', 0.25, 0.08, 0.3, -0.72, 1.54, 0);
  for (let i = 0; i < 9; i++) bx(B, DULL, 0.075, 0.17, 0.25, -0.46 + i * 0.115, 0.04, 0);
  bx(B, '#2b2f33', 0.2, 0.2, 0.04, -0.4, 0.34, 0.12); bx(B, '#2b2f33', 0.2, 0.15, 0.04, 0.4, 0.32, 0.12);
  const eyes = [-0.25, 0.25].map((x) => eye(B, x, 1.08, 0.1, 0.12));
  for (const x of [-0.25, 0.25]) ring(B, DULL, 0.18, 0.03, x, 1.08, 0.23);
  rod(B, DULL, [-0.08, 1.11, 0.23], [0.08, 1.11, 0.23], 0.025);
  const stache = grp(B, 0, 0.8, 0.16); for (const k of [-1, 1]) { tube(stache, GREY, [[0, 0.02, 0], [k * 0.2, 0.05, 0.02], [k * 0.37, -0.03, 0], [k * 0.46, -0.17, 0]], 0.07); ball(stache, GREY, 0.11, k * 0.12, -0.01, 0, 1.3, 0.85, 0.7); }
  // the hatch: a dark round window with a wheel inside, under a little door
  disc(B, '#10182e', 0.32, 0.03, 0, 0.42, 0.115);
  const wheel = grp(B, 0, 0.42, 0.145); wheel.scale.set(1.55, 1.55, 1); ring(wheel, CY, 0.155, 0.028, 0, 0, 0); for (let i = 0; i < 3; i++) rod(wheel, CY, [-0.15 * cos(i * PI / 3), -0.15 * sin(i * PI / 3), 0], [0.15 * cos(i * PI / 3), 0.15 * sin(i * PI / 3), 0], 0.02);
  const hatch = grp(B, 0.33, 0.42, 0.2); disc(hatch, OLD2, 0.33, 0.04, -0.33, 0, 0); ball(hatch, DULL, 0.05, -0.54, 0, 0.03);
  const legs = [-1, 1].map((k) => ({ k, r: link(P, DULL, 0.055), f: ball(P, DULL, 0.13, k * 0.28, 0.07, 0.04, 1.4, 0.6, 1.3) }));
  // the old plug, dragging behind on its wire
  const cord = [...Array(16)].map(() => link(G, '#2b2f33', 0.04));
  const plug = grp(G); bx(plug, '#d9cfae', 0.3, 0.3, 0.3, 0, 0, 0); bx(plug, '#8a7f60', 0.06, 0.33, 0.33, -0.06, 0, 0); for (const z of [-0.07, 0.07]) bx(plug, DULL, 0.2, 0.05, 0.06, -0.23, 0, z);
  return { G: Root, tick(u) {
    const t = u * 10;
    const pos = (q) => keys(((q % 10) + 10) % 10, [[0, -0.26], [0.2, -0.26], [2.8, 0.52], [6.4, 0.52], [9.6, -0.26], [10, -0.26]]);
    const x = pos(t), walk = env(t, 0.2, 0.5, 2.5, 2.8) + env(t, 6.4, 6.7, 9.3, 9.6);
    P.position.x = x;
    const open = keys(t, [[0, 0], [3.5, 0], [4.0, 1], [5.4, 1], [5.9, 0], [10, 0]]);
    B.position.y = 0.3 + 0.04 * walk * Math.abs(sin(TAU * x / STR)) + 0.012 * sin(TAU * t * 0.4);
    B.rotation.z = 0.06 * walk * sin(TAU * x / STR) - 0.03 * open;
    legs.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.13); const p = [k * 0.28 + s.dx, 0.07 + s.up, 0.04]; place(r, [k * 0.28, B.position.y + 0.08, 0], p); f.position.set(...p); });
    hatch.rotation.y = 2.0 * open;
    wheel.rotation.z = -TAU * (8 * S(3.5, 5.9, t));
    eyes.forEach((e) => { e.scale.y = blink(t, 1.2, 3.2, 8.0) * (1 - 0.55 * env(t, 4.0, 4.2, 5.3, 5.6)); e.userData.look(0.5 * walk * (t < 4 ? 1 : -1), -0.9 * env(t, 3.1, 3.3, 5.9, 6.2)); });
    stache.rotation.z = 0.08 * sin(TAU * x / STR) * walk + 0.1 * bump(t, 6.0, 6.5);
    stache.position.y = 0.8 + 0.04 * bump(t, 5.9, 6.4);
    // the plug follows late and drags on the floor
    const px = keys(t, [[0, -1.26], [0.6, -1.26], [3.2, -0.48], [6.4, -0.48], [7.0, -0.55], [9.8, -1.26], [10, -1.26]]);
    plug.position.set(px, 0.15 + 0.02 * walk * Math.abs(sin(TAU * t * 2)), -0.28);
    const a = [x - 0.55, B.position.y + 0.3, -0.12], b = [px + 0.14, plug.position.y, -0.28];
    const at = (s) => [L(a[0], b[0], s), max(0.05, L(a[1], b[1], s) - 0.45 * sin(PI * s)), L(a[2], b[2], s) - 0.1 * sin(PI * s)];
    cord.forEach((c, i) => place(c, at(i / 16), at((i + 1) / 16)));
  } };
}

// ---------------------------------------------------------------- the wall knocker
function knocker() {
  const { Root, G } = stage();
  const BRASS = '#ffc03d', DIM = '#b97f1e', STR = 0.35;
  const C = grp(G);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, DIM, 0.07), f: ball(C, BRASS, 0.13, k * 0.24, 0.07, 0.05, 1.4, 0.6, 1.3) }));
  const B = grp(C, 0, 0.78, 0);
  disc(B, BRASS, 0.55, 0.3, 0, 0, 0); ring(B, DIM, 0.53, 0.06, 0, 0, 0.15); disc(B, PALE, 0.45, 0.04, 0, 0, 0.16);
  rod(B, DIM, [0, 0.52, 0], [0, 0.66, 0], 0.09); ball(B, BRASS, 0.11, 0, 0.68, 0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ball(B, '#8890a8', 0.025, 0.36 * sin(a), 0.36 * cos(a), 0.18); }
  const hand = grp(B, 0, 0, 0.22); bx(hand, '#e8332f', 0.05, 0.38, 0.02, 0, 0.16, 0); ball(hand, INK, 0.06, 0, 0, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.15, 0.1, 0.23, 0.1));
  const coil = spring(G, 72);
  const fist = grp(G); ball(fist, BRASS, 0.2, 0, 0, 0, 1.1, 1, 1); for (let i = 0; i < 4; i++) ball(fist, BRASS, 0.075, 0.15, 0.11 - i * 0.075, 0.07, 1, 0.8, 1.2); ball(fist, BRASS, 0.085, 0.04, 0.02, 0.19);
  const echo = free(ring(G, '#9ff0ff', 0.3, 0.03, 0.72, 0.03, 0)); echo.rotation.x = PI / 2;
  return { G: Root, tick(u) {
    const t = u * 9;
    const x = keys(t, [[0, -0.6], [0.4, -0.6], [2.4, 0.1], [6.5, 0.1], [7.3, -0.6], [9, -0.6]]);
    C.position.x = x;
    const trot = env(t, 0.4, 0.6, 2.2, 2.4), jump = bump(t, 6.5, 7.3), listen = env(t, 3.8, 4.4, 6.0, 6.4);
    B.position.set(0, 0.8 + 0.5 * jump + 0.02 * sin(TAU * t * 2 / 3) + 0.06 * trot * Math.abs(sin(TAU * x / STR)) - 0.1 * bump(t, 7.2, 7.6), 0);
    B.rotation.z = -0.3 * listen + 0.12 * bump(t, 2.6, 3.2) + 0.2 * jump;
    feet.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.18); const hop = env(t, 6.45, 6.6, 7.15, 7.35); const p = [k * 0.24 + s.dx * (1 - hop), 0.07 + s.up * (1 - hop) + 0.42 * jump, 0.05]; place(r, [k * 0.2, B.position.y - 0.45, 0], p); f.position.set(...p); });
    const wind = env(t, 2.6, 3.1, 3.2, 3.4), rap = env(t, 3.2, 3.4, 3.8, 4.4);
    const rest = [x + 0.62, 1.75 + 0.04 * sin(TAU * t * 2 / 3) + 0.45 * jump, 0.05];
    let f = L3(rest, [x + 0.25, 2.1, 0.05], wind); f = L3(f, [x + 0.95, 0.22, 0.05], rap);
    fist.position.set(...f); fist.rotation.z = -1.5 * rap + 0.3 * wind;
    const A = [x, B.position.y + 0.7, 0], mid = [L(A[0], f[0], 0.4 + 0.3 * rap), max(A[1], f[1]) + 0.4, 0];
    coil(A, mid, f, 0.09, 10);
    hand.rotation.z = -TAU * S(3.6, 6.2, t);
    const e = S(3.4, 4.1, t); echo.position.x = x + 0.98; echo.scale.set(0.2 + 1.3 * e, 0.2 + 1.3 * e, 1); echo.visible = e > 0.01 && e < 0.99;
    echo.scale.z = max(0.001, 1 - e);
    eyes.forEach((q) => { q.scale.y = blink(t, 1.0, 5.1, 8.2) * (1 + 0.35 * env(t, 6.45, 6.6, 7.4, 7.8)); q.userData.look(0.8 * trot + 0.9 * env(t, 2.9, 3.2, 6.3, 6.6), -0.8 * env(t, 3.2, 3.5, 6.2, 6.5)); });
  } };
}

// ---------------------------------------------------------------- three tops and one key
function tops() {
  const { Root, G } = stage();
  const GOLD = '#ffd24a';
  const each = [0, 1, 2].map((i) => {
    const T = grp(G), W = grp(T), Sp = grp(W);
    for (let n = 0; n < 6; n++) add(Sp, new THREE.CylinderGeometry(0.4, 0.015, 0.56, 5, 1, false, n * PI / 3, PI / 3), n % 2 ? GOLD : '#e8466a', 0, 0.28, 0);
    add(Sp, new THREE.CylinderGeometry(0.43, 0.43, 0.09, 24), '#2744c4', 0, 0.6, 0);
    for (let n = 0; n < 6; n++) add(Sp, new THREE.CylinderGeometry(0.12, 0.36, 0.14, 4, 1, false, n * PI / 3, PI / 3), n % 2 ? '#e8466a' : '#fff0d0', 0, 0.715, 0);
    rod(Sp, '#c9ced8', [0, 0.74, 0], [0, 0.95, 0], 0.045);
    const eyes = [-1, 1].map((k) => eye(W, k * 0.13, 0.57, 0.43, 0.1));
    return { T, W, Sp, eyes, i };
  });
  const key = free(grp(G)); ring(key, GOLD, 0.2, 0.07, 0, 0.58, 0); rod(key, GOLD, [0, 0, 0], [0, 0.4, 0], 0.065); for (const [y, w] of [[0.09, 0.22], [0.22, 0.15]]) bx(key, GOLD, w, 0.08, 0.08, w / 2, y, 0);
  const HOME = [[-0.95, -0.15], [0, 0.45], [0.95, -0.15]];
  return { G: Root, tick(u) {
    const t = u * 9, turn = floor(t / 3) % 3, s = t - floor(t / 3) * 3; // each hold is 3 s: the key hops at its end
    const hop = S(2.1, 2.85, s);
    each.forEach((q) => {
      const a = TAU * u * 2 + q.i * 2.1;
      const has = turn === q.i ? 1 - S(2.1, 2.3, s) : (turn + 1) % 3 === q.i ? S(2.7, 2.9, s) : 0;
      const perk = (turn + 1) % 3 === q.i ? bump(s, 2.75, 3.3) : turn === (q.i + 0) % 3 ? bump(s, -0.25, 0.3) : (turn + 2) % 3 === q.i ? 0 : 0;
      const landed = turn === q.i && s < 0.3 ? bump(s, -0.25, 0.3) : (turn + 1) % 3 === q.i ? bump(s, 2.75, 3.25) : 0;
      q.T.position.set(HOME[q.i][0] + 0.12 * cos(a), 0.22 * landed, HOME[q.i][1] + 0.09 * sin(a));
      q.W.rotation.z = 0.09 * sin(a * 2) + (1 - has) * 0.04 * sin(TAU * u * 9 + q.i);
      q.Sp.rotation.y = TAU * 9 * u + q.i; // whole turns per loop
      q.Sp.scale.y = 1 - 0.1 * bump(s, 0, 0.25) * (turn === q.i ? 1 : 0);
      q.eyes.forEach((e) => { e.scale.y = blink(t, 1.1 + q.i * 0.7, 4.6 + q.i, 7.8) * (1 + 0.3 * has); e.userData.look(max(-1, min(1, (key.position.x - q.T.position.x))) * (1 - has), 0.6 * (1 - has)); });
    });
    const from = each[turn].T.position, to = each[(turn + 1) % 3].T.position;
    const p = L3([from.x, from.y + 0.93, from.z], [to.x, to.y + 0.93, to.z], hop); p[1] += 0.75 * sin(PI * hop);
    key.position.set(...p); key.rotation.z = -TAU * hop + 0.08 * sin(TAU * u * 9) * (1 - sin(PI * hop));
  } };
}

// ---------------------------------------------------------------- the plain chip
function disguise() {
  const { Root, G } = stage();
  const GREY = '#9aa3b8', DK = '#5d667d', CHIP = '#3b4260', STR = 0.3;
  const C = grp(G), B = grp(C, 0, 0.3, 0);
  bx(B, CHIP, 0.95, 0.34, 0.66, 0, 0.17, 0); for (let i = 0; i < 5; i++) for (const z of [-1, 1]) bx(B, '#e6e9f0', 0.07, 0.07, 0.14, -0.36 + i * 0.18, 0.08, z * 0.37);
  const gad = grp(B, 0, 0.34, 0);
  const prop = grp(gad, 0.12, 0.36, -0.05); rod(gad, '#c9ced8', [0.12, 0, -0.05], [0.12, 0.36, -0.05], 0.04); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU, b = bx(prop, '#38d8ff', 0.32, 0.03, 0.12, 0.17 * cos(a), 0, 0.17 * sin(a)); b.rotation.y = -a; }
  const lamps = [['#ff4d5e', -0.34, 0.14], ['#ffd24a', -0.14, 0.2], ['#5fe08a', 0.37, 0.16]].map(([c, x, z]) => own(ball(gad, c, 0.11, x, 0.07, z)));
  rod(gad, '#c9ced8', [-0.36, 0, -0.18], [-0.36, 0.36, -0.18], 0.025); ball(gad, '#c36bff', 0.11, -0.36, 0.4, -0.18);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.17, 0.19, 0.34, 0.11));
  const legs = [-1, 1].map((k) => ({ k, r: link(C, '#e6e9f0', 0.055), f: ball(C, '#e6e9f0', 0.12, k * 0.3, 0.06, 0.1, 1.4, 0.6, 1.4) }));
  const cover = free(grp(C));
  for (const z of [-1, 1]) bx(cover, GREY, 1.12, 0.92, 0.05, 0, 0, z * 0.47); for (const x of [-1, 1]) bx(cover, GREY, 0.05, 0.92, 0.94, x * 0.56, 0, 0); bx(cover, '#b7c0d4', 1.17, 0.07, 0.99, 0, 0.48, 0);
  bx(cover, DK, 0.5, 0.05, 0.02, 0, 0.14, 0.5);
  const arms = [-1, 1].map((k) => ({ k, a: link(C, '#e6e9f0', 0.045), b: link(C, '#e6e9f0', 0.045), j: ball(C, '#38d8ff', 0.075, 0, 0, 0) }));
  return { G: Root, tick(u) {
    const t = u * 10;
    const x = keys(t, [[0, -0.45], [0.2, -0.45], [2.0, 0.45], [7.2, 0.45], [9.6, -0.45], [10, -0.45]]);
    C.position.x = x;
    const walk = env(t, 0.2, 0.4, 1.8, 2.0) + env(t, 7.2, 7.5, 9.3, 9.6);
    const down = keys(t, [[0, 0], [2.4, 0], [2.65, -0.06], [3.2, 1], [4.3, 1], [4.6, 0.74], [5.7, 0.74], [5.9, 1], [6.4, 1], [7.0, 0], [10, 0]]);
    const hid = S(0.2, 0.9, down);
    B.position.y = 0.3 + 0.05 * walk * Math.abs(sin(TAU * x / STR)) - 0.05 * bump(t, 3.0, 3.5) + 0.012 * sin(TAU * t * 0.5);
    legs.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.14); const p = [k * 0.3 + s.dx, 0.06 + s.up, 0.1]; place(r, [k * 0.3, B.position.y + 0.04, 0.1], p); f.position.set(...p); });
    gad.scale.set(1, 1 - 0.12 * hid, 1);
    prop.rotation.y = TAU * 15 * u;
    lamps.forEach((l, i) => l.scale.setScalar(1 + 0.4 * sin(TAU * t * 1.5 + i * 2.1) * (1 - hid)));
    const cy = L(2.0, 0.84, down) + B.position.y - 0.3 + 0.03 * walk * sin(TAU * x / STR);
    cover.position.set(0, cy, 0); cover.rotation.z = 0.07 * sin(TAU * t * 0.5) * (1 - hid) + 0.06 * sin(t * 30) * env(t, 3.15, 3.25, 3.35, 3.6);
    arms.forEach(({ k, a, b, j }) => { const h = [k * 0.48, B.position.y + 0.1, -0.1], top = [k * 0.63, cy - 0.2, 0], n = [k * 0.82, (h[1] + top[1]) / 2 - 0.08, 0.0]; place(a, h, n); place(b, n, top); j.position.set(...n); });
    const peek = env(t, 4.4, 4.7, 5.6, 5.8);
    eyes.forEach((e) => { e.scale.y = blink(t, 1.1, 7.0, 8.6); e.userData.look(peek * (env(t, 4.8, 4.95, 5.05, 5.2) * -1 + env(t, 5.2, 5.35, 5.55, 5.65)) + 0.5 * walk * (t < 4 ? 1 : -1), 0.7 * env(t, 2.1, 2.3, 2.6, 2.8)); });
  } };
}

// ---------------------------------------------------------------- the dormouse (from a9), its nightcap, and one claw
const D = { fur: '#e08a3c', dark: '#4a2014', belly: '#ffe6bd', pink: '#f08ca0', tail: '#ffc468', white: '#fff8ea' };
const bez = (p, f) => p[0].map((_, i) => (1 - f) ** 3 * p[0][i] + 3 * (1 - f) ** 2 * f * p[1][i] + 3 * (1 - f) * f * f * p[2][i] + f ** 3 * p[3][i]);
const rimMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: 30000 });
function sleeper() {
  const { Root, G } = stage();
  const M = grp(G); M.rotation.y = -0.6;
  const body = ball(M, D.fur, 0.4, -0.05, 0.4, 0, 1.1, 0.95, 1.02), tum = ball(M, D.belly, 0.23, 0.16, 0.27, 0.04, 1, 0.9, 1);
  const H = grp(M, 0.3, 0.36, 0.17); H.rotation.set(0, -0.45, -0.16);
  ball(H, D.fur, 0.29, 0, 0, 0); ball(H, D.belly, 0.13, 0.2, -0.1, 0, 1.05, 0.75, 1.2); ball(H, D.pink, 0.05, 0.33, -0.055, 0);
  for (const s of [-1, 1]) { const shut = grp(H, 0.27, 0.055, s * 0.2); tube(shut, D.dark, [[-0.08, 0.035, s * 0.04], [0.0, -0.035, s * 0.025], [0.04, 0.035, -s * 0.05]], 0.028); }
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.08, 0.21, s * 0.22), d = grp(e, 0, 0.055, 0); e.rotation.x = s * 0.35; d.rotation.y = -0.4; ball(d, D.fur, 0.12, 0, -0.015, 0, 0.6, 0.95, 1.08); ball(d, D.pink, 0.075, 0.05, -0.02, 0, 0.55, 0.95, 1.08); return e; });
  for (const s of [-1, 1]) for (const [y, z] of [[0.04, 0.42], [-0.07, 0.45], [-0.18, 0.4]]) rod(H, D.white, [0.24, -0.09, s * 0.1], [0.34, y - 0.02, s * z], 0.009);
  for (const [x, z] of [[0.36, 0.2], [0.36, -0.2], [-0.2, 0.25], [-0.2, -0.25]]) ball(M, D.pink, 0.08, x, 0.09, z, 1.35, 0.8, 1);
  // the nightcap
  const cap = grp(H, -0.02, 0.24, 0), pink = '#d0407a', curve = [[0, 0, 0], [-0.04, 0.45, 0], [-0.38, 0.55, 0.12], [-0.55, 0.2, 0.3]];
  for (let i = 0; i < 9; i++) ball(cap, i % 3 === 2 ? D.white : pink, 0.135 - i * 0.008, ...bez(curve, i / 8)); add(cap, new THREE.TorusGeometry(0.125, 0.045, 8, 18), D.white, 0, 0, 0).rotation.x = PI / 2; ball(cap, D.white, 0.13, -0.57, 0.15, 0.31);
  // the cord tail and its plug
  const cord = [[-0.45, 0.2, -0.05], [-1.1, 0.1, 0.35], [-0.95, 0.09, 1.05], [-0.28, 0.17, 0.93]];
  for (let i = 0; i < 56; i++) { const t = own(ball(M, D.tail, 0.075, ...bez(cord, i / 55))); const o = free(new THREE.Mesh(t.geometry, rimMat)); o.scale.setScalar(1.25); t.add(o); }
  const plug = grp(M, ...cord[3]); plug.scale.setScalar(1.1); bx(plug, D.white, 0.26, 0.32, 0.32, 0, 0, 0); bx(plug, '#59648c', 0.07, 0.35, 0.35, -0.07, 0, 0);
  for (const y of [-0.085, 0.085]) bx(plug, '#e6c14a', 0.34, 0.065, 0.14, 0.29, y, 0);
  plug.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0.67, 0.08, -0.12).normalize());
  // the claw on its little rail
  const rail = 2.3; rod(G, '#8d9ac0', [-1.25, rail, 0], [1.25, rail, 0], 0.06); for (const x of [-1.25, 1.25]) ball(G, '#59648c', 0.11, x, rail, 0);
  const trolley = grp(G, 0, rail, 0); bx(trolley, '#5fd3c4', 0.32, 0.16, 0.2, 0, 0, 0); const cable = link(G, '#5fd3c4', 0.04);
  const claw = grp(G), steel = '#c8fff4'; ball(claw, '#5fd3c4', 0.14, 0, 1.12, 0);
  const fingers = [-1, 1].map((s) => { const f = grp(claw, 0, 1.12, 0); tube(f, steel, [[0, 0, 0], [s * 0.55, -0.05, 0], [s * 0.82, -0.45, 0], [s * 0.66, -0.86, 0]], 0.055); ball(f, '#5fd3c4', 0.09, s * 0.66, -0.86, 0); return { f, s }; });
  return { G: Root, tick(u) {
    const t = u * 10, half = t < 5 ? 0 : 1, s = t % 5; // there, then back
    const dir = half ? -1 : 1, x0 = -0.45 * dir, x1 = 0.45 * dir;
    const down = S(0.3, 1.2, s) * (1 - S(3.4, 4.1, s)), grip = env(s, 1.15, 1.45, 3.1, 3.4);
    const lift = keys(s, [[0, 0], [1.45, 0], [2.0, 0.34], [2.5, 0.34], [3.1, 0], [5, 0]]), x = L(x0, x1, S(1.65, 2.85, s));
    M.position.set(x, lift - 0.0, 0);
    const br = sin(TAU * t / 2.5);
    body.scale.set(1.1, 0.95 * (1 + 0.08 * br), 1.02); H.position.y = 0.36 + 0.03 * br; tum.scale.setScalar(1 + 0.04 * br);
    ears.forEach((e) => { e.rotation.z = 0.35 * bump(s, 3.1, 3.45) - 0.2 * bump(s, 3.4, 3.8); });
    cap.rotation.z = 0.2 * (S(1.6, 2.0, s) - 2 * S(2.3, 2.9, s) + S(2.9, 3.6, s)) * dir;
    M.scale.y = 1 - 0.08 * bump(s, 3.05, 3.35);
    // open claw: above the start, comes down, closes, carries, opens, rises and stays over the sleeper till the next go
    const cx = s < 1.45 ? x0 : x;
    const cy = s >= 1.45 && s < 3.1 ? lift : L(0.42, 0, down);
    claw.position.set(cx, cy, 0); claw.scale.y = 1.18;
    fingers.forEach(({ f, s: side }) => { f.rotation.z = side * (0.55 * (1 - grip) - 0.2 * grip); });
    trolley.position.x = cx; place(cable, [cx, rail - 0.05, 0], [cx, cy + 1.34, 0]);
  } };
}

// ---------------------------------------------------------------- the tidy chest
function drawers() {
  const { Root, G } = stage();
  const WOOD = '#c4573a', FACE = '#ef8a54', KNOB = '#ffe08a', DK = '#7a3020', STR = 0.3;
  const C = grp(G), B = grp(C);
  const legs = [[-0.42, 0.22, 0], [0.42, 0.22, 0.5], [-0.42, -0.22, 0.5], [0.42, -0.22, 0]].map(([x, z, o]) => ({ x, z, o, r: link(C, DK, 0.065), f: ball(C, DK, 0.11, x, 0.07, z, 1.2, 0.7, 1.3) }));
  bx(B, WOOD, 1.05, 1.1, 0.6, 0, 0.86, 0); bx(B, DK, 1.15, 0.08, 0.68, 0, 1.45, 0);
  const fronts = [1.19, 0.86, 0.53].map((y) => {
    const d = grp(B, 0, y, 0.31); bx(d, FACE, 0.94, 0.28, 0.05, 0, 0, 0); ball(d, KNOB, 0.07, 0, 0, 0.05);
    bx(d, '#8a3824', 0.84, 0.04, 0.55, 0, -0.11, -0.3); for (const x of [-1, 1]) bx(d, '#8a3824', 0.04, 0.16, 0.55, x * 0.41, -0.03, -0.3);
    return d;
  });
  const eyes = [-1, 1].map((k) => { rod(B, DK, [k * 0.3, 1.48, 0.1], [k * 0.34, 1.68, 0.12], 0.04); return eye(B, k * 0.34, 1.72, 0.13, 0.15); });
  const it = free(ball(G, '#fff36a', 0.17, 0, 0, 0));
  return { G: Root, tick(u) {
    const t = u * 10;
    const x = keys(t, [[0, -0.45], [2.4, -0.45], [4.4, 0.45], [7.8, 0.45], [9.8, -0.45], [10, -0.45]]);
    C.position.x = x;
    const walk = env(t, 2.4, 2.7, 4.1, 4.4) + env(t, 7.8, 8.1, 9.5, 9.8);
    const top = env(t, 0.3, 0.7, 1.6, 2.0), bot = env(t, 5.0, 5.4, 6.3, 6.7);
    fronts[0].position.z = 0.31 + 0.5 * top; fronts[2].position.z = 0.31 + 0.5 * bot;
    B.position.y = 0.04 * walk * Math.abs(sin(TAU * x / STR)) + 0.012 * sin(TAU * t * 0.4) - 0.06 * bump(t, 4.6, 5.1) + 0.08 * bump(t, 5.45, 5.85);
    B.rotation.z = 0.035 * walk * sin(TAU * x / STR) + 0.04 * sin(t * 18) * env(t, 2.0, 2.1, 2.2, 2.5);
    legs.forEach((l) => { const s = gait(x, STR, l.o, 0.15); const p = [l.x * 1.12 + s.dx, 0.07 + s.up, l.z]; place(l.r, [l.x, B.position.y + 0.34, l.z * 0.9], p); l.f.position.set(...p); });
    // the ball sits on its head, drops into the top drawer, and later flies out of the bottom one, back onto its head
    const head = [x, B.position.y + 1.66, 0.05], inTop = [x, B.position.y + 1.19, 0.6], deepTop = [x, B.position.y + 1.19, 0.1];
    const deepBot = [x, B.position.y + 0.56, 0.1], inBot = [x, B.position.y + 0.56, 0.62];
    let b;
    if (t < 0.9) b = head;
    else if (t < 1.5) { const k = S(0.9, 1.5, t); b = L3(head, inTop, k); b[2] += 0.3 * sin(PI * k); b[1] += 0.3 * sin(PI * k); }
    else if (t < 2.05) b = L3(inTop, deepTop, S(1.6, 2.0, t));
    else if (t < 5.0) b = deepBot;
    else if (t < 5.45) b = L3(deepBot, inBot, S(5.0, 5.4, t));
    else { const k = S(5.45, 6.5, t); b = L3(inBot, head, k); b[2] += 0.85 * sin(PI * k); b[1] += 0.55 * sin(PI * k); }
    if (t >= 2.05 && t < 5.0) { b = L3(deepTop, deepBot, S(2.05, 2.4, t)); }
    it.position.set(...b); it.visible = !(t > 2.3 && t < 4.9);
    eyes.forEach((e) => { e.scale.y = blink(t, 3.0, 7.2, 8.8); e.userData.look(0.6 * walk * (t < 5 ? 1 : -1), -0.7 * env(t, 0.9, 1.2, 1.8, 2.2) - 0.6 * env(t, 5.3, 5.5, 5.7, 6.0) + 0.7 * env(t, 5.8, 6.0, 6.4, 6.8)); });
  } };
}

// ---------------------------------------------------------------- the two-faced screen
function screen() {
  const { Root, G } = stage();
  const FRAME = '#e6b84a', STR = 0.3;
  const C = grp(G), T = grp(C, 0, 0.2, 0);
  for (const k of [-1, 1]) { const P = grp(T); P.rotation.y = k * 0.16;
    bx(P, FRAME, 0.72, 1.6, 0.08, k * 0.38, 0.9, 0); bx(P, '#fff2dc', 0.6, 1.44, 0.02, k * 0.38, 0.9, 0.045); bx(P, '#3a2038', 0.6, 1.44, 0.02, k * 0.38, 0.9, -0.045); }
  rod(T, FRAME, [0, 0.05, 0], [0, 1.8, 0], 0.06);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, '#8a6420', 0.06), f: ball(C, FRAME, 0.13, k * 0.45, 0.07, 0, 1.3, 0.65, 1.4) }));
  const fl = grp(T, 0, 0, 0.13); rod(fl, '#3aa05a', [0, 0.25, 0], [0, 1.05, 0], 0.05); for (const k of [-1, 1]) ball(fl, '#3aa05a', 0.17, k * 0.17, 0.56, 0, 1, 0.45, 0.3);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(fl, '#ff6fa0', 0.18, 0.25 * cos(a), 1.14 + 0.25 * sin(a), 0, 1, 1, 0.3); } ball(fl, '#ffd24a', 0.15, 0, 1.14, 0.04, 1, 1, 0.5);
  const saw = grp(T, 0, 0.9, -0.24); disc(saw, '#c9ced8', 0.48, 0.05, 0, 0, 0);
  for (let i = 0; i < 11; i++) { const a = i / 11 * TAU, q = add(saw, new THREE.ConeGeometry(0.095, 0.2, 4), '#e8332f', 0.55 * sin(a), 0.55 * cos(a), 0); q.rotation.z = -a; }
  ball(saw, INK, 0.1, 0, 0, 0); ball(saw, INK, 0.07, 0, 0.26, 0);
  rod(T, '#38d8ff', [0, 1.8, 0], [0, 2.02, 0], 0.045);
  const head = grp(T, 0, 2.08, 0); ball(head, '#38d8ff', 0.22, 0, 0, 0); const le = eye(head, 0, 0, 0.17, 0.15);
  return { G: Root, tick(u) {
    const t = u * 10;
    const x = keys(t, [[0, -0.45], [0.2, -0.45], [2.2, 0.35], [7.4, 0.35], [9.6, -0.45], [10, -0.45]]);
    C.position.x = x;
    const walk = env(t, 0.2, 0.4, 2.0, 2.2) + env(t, 7.4, 7.7, 9.3, 9.6);
    const flip = keys(t, [[0, 0], [4.0, 0], [4.45, 1], [6.3, 1], [6.75, 0], [10, 0]]);
    T.rotation.y = PI * flip; T.rotation.z = 0.04 * walk * sin(TAU * x / STR);
    T.position.y = 0.2 + 0.05 * walk * Math.abs(sin(TAU * x / STR)) + 0.012 * sin(TAU * t * 0.5) + 0.12 * (bump(t, 4.0, 4.45) + bump(t, 6.3, 6.75));
    const a = PI * flip, spun = (px, y, z) => [px * cos(a) + z * sin(a), y, -px * sin(a) + z * cos(a)], air = T.position.y - 0.2;
    feet.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.16); const turned = 0.7 * (bump(t, 4.0, 4.45) + bump(t, 6.3, 6.75)); const p = spun(k * 0.45 + s.dx, 0.07 + s.up + turned * air, 0); place(r, spun(k * 0.45, T.position.y + 0.14, -0.07), p); f.position.set(...p); f.rotation.y = a; });
    saw.rotation.z = TAU * 4 * S(4.3, 6.6, t);
    const check = -env(t, 2.4, 2.65, 2.9, 3.1) + env(t, 3.1, 3.35, 3.65, 3.9);
    head.rotation.y = -PI * flip + 0.9 * check;
    le.scale.y = blink(t, 1.1, 5.4, 8.6) * (1 - 0.45 * env(t, 4.5, 4.7, 6.0, 6.2)); le.userData.look(0.7 * check + 0.4 * walk * (t < 5 ? 1 : -1), 0);
  } };
}

// ---------------------------------------------------------------- the toe marker
function marker() {
  const { Root, G } = stage();
  const TIN = '#d8dde8', BAND = '#e8466a', PINK = '#ff4fa0', STR = 0.4;
  const C = grp(G), B = grp(C, 0, 0.95, 0);
  const legs = [[-0.3, 0.14, 0], [0.3, 0.14, 0.5], [0, -0.3, 0.25]].map(([x, z, o]) => ({ x, z, o, r: link(C, '#8890a8', 0.05), f: ball(C, PINK, 0.12, x, 0.07, z, 1.3, 0.6, 1.3) }));
  add(B, new THREE.CylinderGeometry(0.4, 0.4, 0.72, 24), TIN, 0, 0, 0); add(B, new THREE.CylinderGeometry(0.413, 0.413, 0.24, 24), BAND, 0, -0.1, 0);
  for (const y of [-0.37, 0.37]) add(B, new THREE.CylinderGeometry(0.428, 0.428, 0.055, 24), '#aab2c4', 0, y, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.14, 0.17, 0.39, 0.13));
  const PX = [-1.05, -0.63, -0.21, 0.21, 0.63, 1.05];
  const print = (x, z) => { const g = free(grp(G, x, 0.02, z)); add(g, new THREE.CylinderGeometry(0.15, 0.15, 0.035, 16), PINK, 0, 0, 0).scale.set(1.2, 1, 1); for (const i of [-1, 0, 1]) add(g, new THREE.CylinderGeometry(0.05, 0.05, 0.035, 10), PINK, i * 0.11, 0, 0.19); return g; };
  const there = PX.slice(0, 4).map((x, i) => print(x, i % 2 ? 0.62 : 0.3)), back = PX.slice(2).reverse().map((x, i) => print(x, i % 2 ? 0.62 : 0.3));
  return { G: Root, tick(u) {
    const t = u * 10, half = t < 5 ? 0 : 1, s = t % 5, dir = half ? -1 : 1;
    const x = dir * L(-0.8, 0.8, S(0.2, 2.6, s));
    C.position.x = x;
    const walk = env(s, 0.2, 0.4, 2.3, 2.6), look = env(s, 2.8, 3.2, 3.9, 4.3);
    B.position.y = 0.95 + 0.06 * walk * Math.abs(sin(TAU * x / STR)) + 0.015 * sin(TAU * t * 0.6) - 0.06 * bump(s, 4.2, 4.7);
    B.rotation.z = 0.07 * walk * sin(TAU * x / STR) + 0.14 * dir * look; B.rotation.y = -0.75 * dir * look;
    legs.forEach((l) => { const g = gait(x, STR, l.o, 0.18); const p = [l.x + g.dx, 0.07 + g.up, l.z]; place(l.r, [l.x * 0.8, B.position.y - 0.32, l.z * 0.8], p); l.f.position.set(...p); });
    const set = half ? back : there, other = half ? there : back;
    other.forEach((p) => size(p, 0));
    set.forEach((p) => size(p, S(0.15, 0.55, dir * (x - p.position.x)) * (1 - S(3.8, 4.7, s))));
    eyes.forEach((e) => { e.scale.y = blink(t, 1.4, 4.5, 6.6, 9.5); e.userData.look(dir * (0.6 * walk - 0.9 * look), -0.8 * look); });
  } };
}

// ---------------------------------------------------------------- the millipede that lights up its feet
function millipede() {
  const { Root, G } = stage();
  const CA = '#f28c38', CB = '#ffd9a0', CL = '#a33d2a', ON = '#7dffb0', R = 0.86, N = 12, GAP = 0.2;
  const lit = new THREE.Color(ON), off = new THREE.Color(CL);
  const segs = [...Array(N)].map((_, i) => {
    const g = grp(G); ball(g, i % 2 ? CB : CA, 0.19, 0, 0, 0, 0.8, 1, 1.05);
    const legs = [-1, 1].map((s) => { const l = grp(g, 0, -0.08, s * 0.13); const a = own(rod(l, CL, [0, 0, 0], [0, 0.02, s * 0.12], 0.045)); const b = own(rod(l, CL, [0, 0.02, s * 0.12], [0.02, -0.2, s * 0.2], 0.045, 0.035)); const tip = own(ball(l, CL, 0.05, 0.02, -0.2, s * 0.2)); return { l, s, parts: [a, b, tip] }; });
    return { g, legs };
  });
  const H = grp(G); ball(H, CA, 0.27, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.17, 0.11, s * 0.15); ball(e, '#ffffff', 0.12, 0, 0, 0); const q = ball(e, INK, 0.066, 0.08, 0, s * 0.03); return e; });
  const tips = [];
  const feel = [-1, 1].map((s) => { const g = grp(H, 0.05, 0.2, s * 0.1); tube(g, CL, [[0, 0, 0], [0.07, 0.26, s * 0.1], [0.27, 0.34, s * 0.19]], 0.033); tips.push(own(ball(g, CB, 0.085, 0.27, 0.34, s * 0.19))); return g; });
  const cream = new THREE.Color(CB), glow = new THREE.Color('#eafff2');
  return { G: Root, tick(u) {
    const t = u * 9, a0 = TAU * u + 0.9; // one lap of a small round path
    const at = (back) => { const a = a0 - back / R; return { x: R * cos(a), z: -R * sin(a), yaw: a + PI / 2 }; };
    segs.forEach((q, i) => {
      const p = at(0.28 + i * GAP), hop = 0.09 * bump(t, 1.0 + (N - 1 - i) * 0.3, 1.5 + (N - 1 - i) * 0.3);
      q.g.position.set(p.x, 0.34 + 0.015 * sin(TAU * u * 30 - i * 0.9) + hop, p.z); q.g.rotation.y = p.yaw;
      q.g.scale.setScalar(1 - 0.018 * i);
      const on = S(1.0 + (N - 1 - i) * 0.3, 1.3 + (N - 1 - i) * 0.3, t) * (1 - S(6.9, 7.8, t));
      q.legs.forEach(({ l, s, parts }) => { const ph = TAU * u * 22 - i * 0.9 + (s > 0 ? 0 : PI); l.rotation.y = 0.42 * sin(ph); l.position.y = -0.08 + 0.05 * max(0, cos(ph)); l.scale.setScalar(1 + 0.25 * on); parts.forEach((o) => o.material.color.copy(off).lerp(lit, on)); });
    });
    const p = at(0), joy = env(t, 4.7, 5.0, 6.6, 7.4);
    H.position.set(p.x, 0.42 + 0.2 * joy + 0.015 * sin(TAU * u * 30), p.z); H.rotation.set(0, p.yaw, 0.22 * joy);
    tips.forEach((o) => { o.material.color.copy(cream).lerp(glow, joy); o.scale.setScalar(1 + 0.9 * joy + 0.2 * joy * sin(t * 9)); });
    feel.forEach((f, i) => { f.rotation.z = 0.14 * sin(TAU * u * 8 + i * 2) - 0.15 * joy; });
    eyes.forEach((e) => { e.scale.y = blink(t, 0.6, 3.9, 8.1) * (1 - 0.6 * joy); });
  } };
}

// ---------------------------------------------------------------- the bead beetle
function beadRoller() {
  const { Root, G } = stage();
  const SHELL = '#34305a', SHINE = '#5a548c', HEAD = '#4a4470', GOLD = '#ffc93d', DULL = '#7a6530', STR = 0.3;
  const C = grp(G), B = grp(C, 0, 0.3, 0);
  add(B, new THREE.SphereGeometry(0.56, 24, 14, 0, TAU, 0, PI / 2), SHELL, 0, 0.1, 0).scale.y = 1.35;
  add(B, new THREE.CylinderGeometry(0.56, 0.42, 0.16, 24), HEAD, 0, 0.02, 0);
  ball(B, SHINE, 0.16, -0.2, 0.72, 0.1, 1.2, 0.5, 1);
  const H = grp(B, 0, 0.56, 0.45); ball(H, HEAD, 0.29, 0, 0, 0, 1.15, 0.95, 0.85);
  const eyes = [-1, 1].map((k) => eye(H, k * 0.15, 0.05, 0.22, 0.13));
  for (const k of [-1, 1]) { tube(H, HEAD, [[k * 0.12, 0.2, 0], [k * 0.2, 0.45, 0.02], [k * 0.36, 0.52, 0.04]], 0.03); ball(H, GOLD, 0.065, k * 0.36, 0.52, 0.04); }
  const RR = 0.8, N = 9;
  const hoop = grp(B, 0, 0.17, 0); hoop.rotation.x = 0.16;
  ring(hoop, '#b98a2a', RR, 0.028, 0, 0, 0).rotation.x = PI / 2;
  const beads = [...Array(N)].map(() => own(ball(hoop, GOLD, 0.165, 0, 0, 0)));
  const hands = [-1, 1].map((k) => ({ k, r: link(B, HEAD, 0.05), h: ball(B, SHINE, 0.085, 0, 0, 0) }));
  const legs = [[-0.42, 0.25, 0], [0.42, 0.25, 0.5], [-0.42, -0.3, 0.5], [0.42, -0.3, 0]].map(([x, z, o]) => ({ x, z, o, r: link(C, HEAD, 0.06), f: ball(C, HEAD, 0.11, x, 0.06, z, 1.3, 0.6, 1.3) }));
  const bright = new THREE.Color(GOLD), dull = new THREE.Color(DULL);
  return { G: Root, tick(u) {
    const t = u * 10, half = t < 5 ? 0 : 1, s = t % 5, dir = half ? -1 : 1;
    const x = dir * L(-0.45, 0.45, S(0.2, 1.8, s));
    C.position.x = x;
    const walk = env(s, 0.2, 0.4, 1.6, 1.8);
    // three nudges at each stop: the hoop clicks round one bead each time
    let clicks = 0, push = 0; for (let h = 0; h < 2; h++) for (let i = 0; i < 3; i++) { const a = h * 5 + 2.3 + i * 0.8; clicks += S(a, a + 0.35, t); push += env(t, a - 0.2, a, a + 0.35, a + 0.55); }
    B.position.y = 0.3 + 0.035 * walk * Math.abs(sin(TAU * x / STR)) + 0.012 * sin(TAU * t * 0.5);
    B.rotation.z = 0.05 * walk * sin(TAU * x / STR);
    beads.forEach((b, i) => {
      const a = (i + clicks) * TAU / N; // 0 = front, growing to the right
      b.position.set(RR * sin(a), 0, RR * cos(a));
      const full = S(-0.35, 0.35, -sin(a + 0.35)); // filled on the left, emptied once past the front
      b.material.color.copy(dull).lerp(bright, full); b.scale.setScalar(0.88 + 0.2 * full);
    });
    H.rotation.set(0.22 * push, 0, 0.06 * sin(TAU * t * 0.4));
    hands.forEach(({ k, r, h }) => { const a = k * 0.55 + (k < 0 ? 0.55 * min(1, push) * S(0, 1, frac((s - 2.1) / 0.8)) : 0); const p = [0.82 * sin(a), 0.34 - 0.82 * cos(a) * sin(0.16) + 0.06 * (k < 0 ? min(1, push) : 0), 0.82 * cos(a)]; place(r, [k * 0.3, 0.3, 0.32], p); h.position.set(...p); });
    legs.forEach((l) => { const g = gait(x, STR, l.o, 0.12); const p = [l.x + g.dx, 0.06 + g.up, l.z]; place(l.r, [l.x * 0.7, B.position.y + 0.04, l.z * 0.7], p); l.f.position.set(...p); });
    eyes.forEach((e) => { e.scale.y = blink(t, 1.0, 4.6, 6.2, 9.6); e.userData.look(0.6 * walk * dir - 0.5 * min(1, push), -0.7 * min(1, push)); });
  } };
}

// ---- walkers that face the way they go: steps of [foot, from, to, new x]; the body stays between its feet
function walker(t, start, steps, high) {
  const f = [start, start], up = [0, 0];
  for (const [i, a, b, to] of steps) { if (t <= a) continue; const k = S(a, b, t); up[i] += high * sin(PI * min(1, max(0, (t - a) / (b - a)))); f[i] = L(f[i], to, k); }
  return { f, up, x: (f[0] + f[1]) / 2 };
}

// ---------------------------------------------------------------- the ankle-tag stork
function stork() {
  const { Root, G } = stage();
  const WHITE = '#f2f8ff', ICE = '#9fd0ff', DARK = '#3a4a70', RED = '#ff7a3a', TAG = '#ff3fa0';
  const C = grp(G), B = grp(C, 0, 1.05, 0);
  ball(B, WHITE, 0.42, 0, 0, 0, 1.3, 0.85, 0.9);
  const tail = grp(B, -0.45, 0.05, 0); ball(tail, DARK, 0.2, -0.12, 0, 0, 1.5, 0.45, 0.8);
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.16, 0.12, s * 0.34); ball(w, ICE, 0.27, -0.25, -0.03, s * 0.05, 1.45, 0.7, 0.3); ball(w, DARK, 0.16, -0.55, -0.08, s * 0.05, 1.5, 0.55, 0.3); return { w, s }; });
  const neck = [...Array(12)].map(() => ball(B, WHITE, 0.12, 0, 0, 0));
  const H = grp(B); ball(H, WHITE, 0.21, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.08, 0.06, s * 0.16); ball(e, PALE, 0.085, 0, 0, 0); ball(e, INK, 0.05, 0.035, 0, s * 0.055); return e; });
  rod(H, RED, [0.15, -0.02, 0], [0.68, -0.14, 0], 0.085, 0.012);
  const legs = [0, 1].map((i) => ({ s: i ? 1 : -1, a: link(C, RED, 0.045), b: link(C, RED, 0.04), knee: ball(C, RED, 0.065, 0, 0, 0), foot: grp(C) }));
  legs.forEach((l) => { ball(l.foot, RED, 0.055, 0, 0, 0); for (const z of [-0.09, 0, 0.09]) rod(l.foot, RED, [0, 0, 0], [0.2, -0.015, z], 0.035, 0.02); });
  const tag = free(grp(C)); add(tag, new THREE.TorusGeometry(0.1, 0.055, 10, 20), TAG, 0, 0, 0).rotation.x = PI / 2;
  return { G: Root, tick(u) {
    const t = u * 10;
    const turn = keys(t, [[0, 0], [6.0, 0], [6.7, 1], [9.2, 1], [9.9, 0], [10, 0]]), yaw = PI * turn;
    const w = walker(t, -0.3, [[1, 0.2, 0.8, 0.1], [0, 0.8, 1.6, 0.3], [1, 1.6, 2.1, 0.3], [1, 6.8, 7.4, -0.1], [0, 7.4, 8.2, -0.3], [1, 8.2, 8.8, -0.3]], 0.22);
    C.position.x = w.x; C.rotation.y = yaw;
    const look = env(t, 2.5, 3.2, 4.6, 5.1), shrug = bump(t, 5.15, 5.95);
    const stride = (w.f[1] - w.f[0]) * cos(yaw);
    const step = max(w.up[0], w.up[1]);
    B.position.set(-0.05 * look, 1.05 + 0.06 * step + 0.015 * sin(TAU * t * 0.4) + 0.05 * shrug, -0.05 * look);
    B.rotation.z = 0.08 * look + 0.02 * sin(TAU * t * 0.2);
    wings.forEach(({ w: g, s }) => { g.rotation.x = -s * (0.95 * shrug + 0.1 * look); g.position.y = 0.12 + 0.08 * shrug; });
    legs.forEach((l, i) => {
      const rel = (i ? stride : -stride) / 2, lift = i ? look : 0; // the near leg is raised for a look
      const turning = 0.12 * sin(PI * turn) * max(0, sin(TAU * turn * 2 + i * PI));
      const foot = L3([rel, 0.04 + w.up[i] + turning, l.s * 0.16], [0.56, 0.72, l.s * 0.14], lift);
      const hip = [B.position.x + 0.02, B.position.y - 0.25, l.s * 0.16];
      const knee = L3([(hip[0] + foot[0]) / 2 - 0.13 - 0.3 * w.up[i], (hip[1] + foot[1]) / 2 + 0.08 * w.up[i], l.s * 0.16], [0.18, 0.55, l.s * 0.16], lift);
      place(l.a, hip, knee); place(l.b, knee, foot); l.knee.position.set(...knee); l.foot.position.set(...foot); l.foot.rotation.z = 0.35 * lift - 0.5 * w.up[i];
      if (i) tag.position.set(...L3(knee, foot, 0.82));
    });
    // the neck: upright and proud, or bent right down to the ring
    const hp = L3([0.66, 0.82, 0], [0.56, 0.12, 0.18], look);
    hp[0] += 0.08 * sin(TAU * t * 0.9) * env(t, 0.2, 0.5, 1.7, 2.1); hp[1] += 0.1 * shrug;
    H.position.set(...hp); H.rotation.z = -0.55 * look + 0.2 * shrug; H.rotation.y = -0.2 * look;
    const P0 = [0.36, 0.1, 0], P1 = L3([0.72, 0.25, 0], [0.85, 0.35, 0.06], look), P2 = L3([0.45, 0.62, 0], [0.75, 0.34, 0.14], look);
    neck.forEach((n, i) => { const f = i / 11, q = 1 - f; n.position.set(...[0, 1, 2].map((k) => q * q * q * P0[k] + 3 * q * q * f * P1[k] + 3 * q * f * f * P2[k] + f * f * f * hp[k])); n.scale.setScalar(1.2 - 0.35 * f); });
    eyes.forEach((e) => { e.scale.y = blink(t, 1.2, 3.7, 4.0, 7.7); });
  } };
}

// ---------------------------------------------------------------- the big slippers
function slippers() {
  const { Root, G } = stage();
  const BODY = '#2b3150', MINT = '#8cffc4', FUR = '#ff7d8a', CREAM = '#fff0e4';
  const C = grp(G), B = grp(C, 0, 0.62, 0);
  bx(B, BODY, 0.54, 0.46, 0.5, 0, 0.23, 0);
  for (const s of [-1, 1]) disc(B, '#59648c', 0.1, 0.06, 0, 0.3, s * 0.27);
  bx(B, INK, 0.05, 0.25, 0.42, 0.265, 0.27, 0);
  const eyes = [-1, 1].map((s) => { const e = bx(B, MINT, 0.05, 0.15, 0.11, 0.29, 0.27, s * 0.1); return e; });
  rod(B, '#59648c', [0, 0.46, 0], [0, 0.68, 0], 0.025); const tip = ball(B, MINT, 0.075, 0, 0.7, 0);
  const arms = [-1, 1].map((s) => ({ s, r: link(B, '#59648c', 0.05), h: ball(B, MINT, 0.08, 0, 0, 0) }));
  const feet = [0, 1].map((i) => {
    const s = i ? 1 : -1, g = grp(C);
    ball(g, FUR, 0.3, 0.2, 0.07, 0, 1.75, 0.4, 1.05);
    ball(g, FUR, 0.23, 0.4, 0.14, 0, 1.15, 0.85, 1.2);
    for (let k = 0; k < 7; k++) { const a = -PI / 2 + k * PI / 6; ball(g, CREAM, 0.08, 0.14 + 0.03 * cos(a), 0.14 + 0.13 * cos(a), 0.24 * sin(a)); }
    ball(g, CREAM, 0.1, 0.52, 0.31, 0);
    const leg = link(C, '#59648c', 0.07);
    return { g, leg, s };
  });
  return { G: Root, tick(u) {
    const t = u * 10;
    const turn = keys(t, [[0, 0], [3.8, 0], [4.5, 1], [8.8, 1], [9.5, 0], [10, 0]]), yaw = L(-0.95, -PI + 0.95, turn);
    const w = walker(t, -0.75, [[1, 0.3, 0.9, -0.05], [0, 1.1, 1.7, 0.65], [1, 1.9, 2.4, 0.65], [1, 5.0, 5.6, -0.05], [0, 5.8, 6.4, -0.75], [1, 6.6, 7.1, -0.75]], 0.24);
    C.position.x = w.x; C.rotation.y = yaw;
    const sway = env(t, 2.4, 2.6, 3.3, 3.7) + env(t, 7.1, 7.3, 8.2, 8.6);
    const stride = w.f[1] - w.f[0], up = max(w.up[0], w.up[1]);
    const slap = bump(t, 0.85, 1.1) + bump(t, 1.65, 1.9) + bump(t, 2.35, 2.6) + bump(t, 5.55, 5.8) + bump(t, 6.35, 6.6) + bump(t, 7.05, 7.3);
    B.position.set(0.04 * sway * sin(t * 9), 0.64 + 0.3 * up - 0.09 * slap - 0.05 * Math.abs(stride) + 0.012 * sin(TAU * t * 0.5), 0);
    B.rotation.z = 0.28 * sway * sin(t * 9) - 0.1 * up;
    B.rotation.x = 0.06 * (w.up[0] - w.up[1]);
    feet.forEach((f, i) => {
      // placed on the floor in the room's space, then read back into the turning body's space
      const turning = 0.12 * sin(PI * turn) * max(0, sin(TAU * turn * 2 + i * PI));
      const dx = w.f[i] - w.x, lx = dx * cos(yaw), lz = dx * sin(yaw) + f.s * 0.34;
      f.g.position.set(lx - 0.14, 0.04 + w.up[i] + turning, lz); f.g.rotation.z = 0.3 * w.up[i];
      place(f.leg, [B.position.x, B.position.y + 0.03, f.s * 0.17], [lx, 0.12 + w.up[i] + turning, lz]);
    });
    arms.forEach(({ s, r, h }) => { const wave = sway * sin(t * 11 + (s > 0 ? 0 : PI)); const e = [0.08 * sway * cos(t * 11), 0.08 + 0.34 * sway + 0.24 * wave + 0.2 * up, s * (0.46 + 0.1 * sway)]; place(r, [0, 0.2, s * 0.26], e); h.position.set(...e); });
    tip.position.x = -0.06 * up + 0.06 * sway * sin(t * 9 - 1);
    eyes.forEach((e) => { e.scale.y = blink(t, 1.3, 4.6, 9.7) * (1 + 0.5 * sway); });
  } };
}

sketch('b6-vmm-cuckoo-vmm--simple', cuckoo, 1.45, 1.34, 0, 7);
sketch('b6-vmm-jack-vmm--simple', jack, 1.48, 1.3, 0, 7);
sketch('b6-vmm-costume-vmm--simple', costume, 1.22, 0.9, 0, 7);
sketch('b6-r1-knocker-ring-1--simple', knocker, 1.4, 1.1, 0, 7);
sketch('b6-r1-key-ring-1--simple', tops, 1.3, 0.9, 0, 7);
sketch('b6-r1-disguise-ring-1--simple', disguise, 1.55, 1.25, 0, 7);
sketch('dormouse-ring-1--simple', sleeper, 1.52, 0.98, 0, 7);
sketch('b6-ept-drawers-ept--simple', drawers, 1.3, 1.1, 0, 7);
sketch('b6-ept-screen-ept--simple', screen, 1.52, 1.3, 0, 7);
sketch('b6-ept-chalk-ept--simple', marker, 1.15, 0.62, 0, 7);
sketch('centipede-ept--simple', millipede, 1.15, 0.45, 0, 7);
sketch('bead-roller-vmm', beadRoller, 1.2, 0.75, 0, 7);
sketch('tagged-stork-ring-1', stork, 1.45, 1.05, 0, 7);
sketch('big-slippers-ept', slippers, 1.32, 0.75, 0, 7);
