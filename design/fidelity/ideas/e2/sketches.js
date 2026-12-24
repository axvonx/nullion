// Set e2: jit and linker, redrawn after the review. Each block starts from the critter's own code (c1, d3, c10).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o.material; };
const glow = (o, c) => { o.material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); return o.material; };
/** shut for a moment round each time given */
const blink = (u, ...at) => 1 - 0.9 * max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.018));
/** an eye looking along +z */
const eye = (p, x, y, z, r = 0.1) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.45, 1, 1, 0.6); return { e, q }; };

// ================= jit: the rut roller. A plodding lap, a run, then the hot groove turns to rail and it rolls
function roller() {
  const T = 7, LAPS = 7, RAD = 0.68;
  const G = new THREE.Group(), R = grp(G);
  const bed = free(grp(R)); add(bed, new THREE.CylinderGeometry(1.0, 1.0, 0.07, 32), '#584a66', 0, -0.045, 0);
  const groove = add(bed, new THREE.TorusGeometry(RAD, 0.085, 8, 48), '#2c2438', 0, -0.005, 0); groove.rotation.x = PI / 2; groove.scale.z = 0.35; const gm = own(groove);
  const rail = add(bed, new THREE.TorusGeometry(RAD, 0.075, 8, 56), '#dfe9ff', 0, 0, 0); rail.rotation.x = PI / 2; const rm = own(rail);
  const C = grp(R), K = grp(C), B = grp(K);
  ball(B, '#7d86a8', 0.36, 0, 0, 0); ball(B, '#b8c0dc', 0.09, -0.14, 0.24, 0.18);
  const eyes = [-1, 1].map((s) => eye(B, s * 0.13, 0.06, 0.335, 0.11));
  const feet = [-1, 1].map((s) => ball(K, '#e0a050', 0.13, s * 0.19, 0.1, 0.05, 1, 0.75, 1.5));
  // how fast it goes round, in laps a second, and the angle that adds up to
  const pace = (t) => kf(t, [[0, 0], [0.12, 0], [0.4, 0.6], [1.7, 0.6], [2.6, 1.15], [3.3, 1.5], [3.7, 2.3], [4.9, 2.3], [5.75, 0], [T, 0]]);
  const n = 840, A = [0]; for (let i = 1; i <= n; i++) A.push(A[i - 1] + pace((i - 0.5) / n * T)); for (let i = 0, e = A[n]; i <= n; i++) A[i] *= LAPS * TAU / e;
  const angle = (t) => { const x = min(1, max(0, t / T)) * n, i = min(n - 1, floor(x)); return L(A[i], A[i + 1], x - i); };
  // the blur behind it: one swoosh along the ring that thins to a point
  const swoosh = free(add(R, new THREE.BufferGeometry(), '#a4b0d6')); swoosh.frustumCulled = false;
  const blur = (a, len) => { const N = 18, M = 8, pos = [], idx = []; for (let j = 0; j <= N; j++) { const q = a - 0.12 - j / N * len, w = 0.27 * (1 - j / N) ** 0.8; for (let i = 0; i < M; i++) { const b = i / M * TAU, r = RAD + w * cos(b); pos.push(sin(q) * r, 0.41 + w * sin(b), cos(q) * r); if (j < N) { const o = j * M, k = (i + 1) % M; idx.push(o + i, o + M + i, o + k, o + k, o + M + i, o + M + k); } } }
    swoosh.geometry.dispose(); const g = swoosh.geometry = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); };
  const sparks = [...Array(16)].map((_, i) => { const g = free(grp(R)), o = bx(g, i % 3 ? '#ffb038' : '#fff0a0', 0.15, 0.05, 0.05, 0, 0, 0); glow(o, i % 3 ? '#ffb038' : '#fff0a0'); return { g, t0: 2.0 + i * 0.1 }; });
  const cold = new THREE.Color('#2c2438'), hot = new THREE.Color('#ff9420'), white = new THREE.Color('#fff3c4'), steel = new THREE.Color('#dfe9ff');
  return { G, tick(u) {
    const t = u * T, a = angle(t), run = env(t, 0.1, 0.4, 5.45, 5.85), fast = S(1.6, 3.3, t) * (1 - S(5.0, 5.6, t));
    const roll = env(t, 3.4, 3.62, 4.95, 5.12), skid = env(t, 4.95, 5.12, 5.6, 5.85), dizzy = env(t, 5.7, 5.9, 6.5, 6.9);
    C.position.set(sin(a) * RAD, 0, cos(a) * RAD);
    C.rotation.y = (0.5 + (t > 3 ? LAPS * TAU : 0)) * (1 - run) + (a + PI * 0.42) * run;
    const step = a * 4.5, plod = run * (1 - fast);
    const lean = -0.13 * plod * sin(step) - 0.36 * fast * run - 0.12 * roll, fwd = 0.34 * fast * run * (1 - skid) - 0.26 * skid;
    K.rotation.set(fwd * (1 - roll), 0, lean + 0.2 * dizzy * sin((t - 5.7) * 9)); K.rotation.x += 0.13 * dizzy * cos((t - 5.7) * 9);
    K.position.y = 0.1 * Math.abs(sin(K.rotation.z)) + 0.05 * roll;
    // the feet stride, whirl, tuck in for the roll and brace in front for the skid
    feet.forEach((o, i) => { const p = step + i * PI, k = run * (1 - roll) * (1 - skid);
      o.position.set((i ? 1 : -1) * L(0.19, 0.1, roll), 0.1 + 0.17 * max(0, sin(p)) * k + 0.26 * roll - 0.05 * skid, 0.05 - 0.19 * cos(p) * k + 0.07 * skid - 0.05 * roll); o.rotation.x = -0.5 * skid + 0.5 * max(0, sin(p)) * k; const s = 1 - 0.75 * roll; o.scale.set(s, 0.75 * s, 1.5 * s); });
    B.position.y = 0.455 - 0.095 * roll - 0.035 * skid + (0.03 * plod + 0.02 * fast) * Math.abs(cos(step)) * (1 - roll);
    // it turns as far as the ground it covers: a whole number of turns between tucking in and braking
    const a0 = angle(3.4), a1 = angle(5.12), turns = Math.round((a1 - a0) * RAD / 0.36 / TAU);
    B.rotation.x = t < 3.4 || t > 5.12 ? 0 : (a - a0) / (a1 - a0) * turns * TAU;
    eyes.forEach(({ e, q }) => { q.position.set(0.045 * dizzy * cos(t * 11), -0.01 + 0.045 * dizzy * sin(t * 11), 0.05); e.scale.y = blink(u, 0.01, 0.955) * (1 - 0.35 * fast * run * (1 - skid)); });
    const heat = S(0.9, 3.2, t), snap = S(3.36, 3.46, t), gone = S(5.9, 6.7, t);
    gm.color.copy(cold).lerp(hot, heat * (1 - S(3.5, 3.6, t)));
    rail.position.y = L(-0.09, 0.0, snap * (1 - gone)); rail.scale.z = 0.8; rail.visible = snap * (1 - gone) > 0.02; rm.color.copy(white).lerp(steel, S(3.5, 3.9, t)).lerp(cold, S(5.8, 6.4, t)); const kick = 1 + 0.07 * bump(t, 3.36, 3.75); rail.scale.x = rail.scale.y = kick;
    swoosh.visible = roll > 0.12; if (swoosh.visible) blur(a, 1.9 * roll);
    sparks.forEach(({ g, t0 }, i) => { const k = (t - t0) / 0.26; g.visible = k > 0 && k < 1; if (!g.visible) return; const q = angle(t0) - 0.3, out = 0.1 + 0.22 * k * (i % 2 ? 1 : 0.4), back = 0.32 * k; g.position.set(sin(q - back) * (RAD + out), 0.06 + (0.7 + 0.25 * (i % 3)) * k * (1 - k), cos(q - back) * (RAD + out)); g.rotation.set(0, q, (0.5 - k) * -1.6); g.scale.setScalar(1.1 - 0.7 * k); });
  } };
}
sketch('rut-roller-jit--rev', roller, 1.0, 0.36, 0, 7);

// ================= jit: the unrolling drum. Four prints one at a time as a wheel, then the same four in one go
function unroller() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.25;
  const IRON = '#8d9ac0', STAMP = '#f08a2c', N = 8, LL = 0.27, X0 = -0.945, GAP = 0.54, T = 7.5;
  const links = [...Array(N)].map((_, i) => { const g = grp(R); bx(g, IRON, LL + 0.02, 0.07, 0.34, 0, 0, 0); ball(g, INK, 0.035, -LL / 2, 0, 0.18); if (i % 2 === 0) { bx(g, STAMP, 0.09, 0.13, 0.16, 0, -0.09, 0); bx(g, '#c9461e', 0.25, 0.07, 0.3, 0, -0.17, 0); } return g; });
  const hub = grp(R); ball(hub, STAMP, 0.215, 0, 0, 0, 1, 1, 0.9); hub.rotation.y = 0.2; const eyes = [-1, 1].map((s) => eye(hub, s * 0.088, 0.045, 0.165, 0.085)); // the face stays upright while the wheel turns round it
  const spokes = [0, 1, 2, 3].map(() => link(R, IRON, 0.022));
  // four plates that are always there; a press lights one, and it cools again
  const HOT = ['#ffc23c', '#fff6c0'].map((c) => new THREE.Color(c)), COLD = ['#4d4166', '#5c4f78'].map((c) => new THREE.Color(c));
  const plates = [0, 1, 2, 3].map((i) => { const g = free(grp(R, X0 + i * GAP, 0, 0)); return [glow(bx(g, '#4d4166', 0.38, 0.02, 0.48, 0, 0, 0), '#4d4166'), glow(bx(g, '#5c4f78', 0.24, 0.025, 0.3, 0, 0, 0), '#5c4f78')]; });
  const LAND = [0.3, 0.95, 1.6, 2.25], SLAM = 3.7;
  return { G, tick(u) {
    const t = u * T;
    const open = S(2.85, 3.38, t), shut = S(4.7, 5.6, t), flat = open * (1 - shut);
    // a quarter turn, stop, print; four times over. Then a leap, laid flat in the air
    let q = 0; for (let j = 1; j < 4; j++) q += S(LAND[j] - 0.3, LAND[j], t);
    const leap = S(2.55, 3.15, t), done = t > 4.5;
    const curl = (TAU / N) * (1 - flat), spin = done ? 0 : t < 2.5 ? -q * PI / 2 : -0.625 * PI * (1 - leap) - 3.5 * curl; // in the air it turns its joint to the top and opens evenly
    const pts = [[0, 0]], ang = []; let th = spin;
    for (let i = 0; i < N; i++) { ang.push(th); const [x, y] = pts[i]; pts.push([x + LL * cos(th), y + LL * sin(th)]); th += curl; }
    let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += (pts[i][0] + pts[i + 1][0]) / 2 / N; my += (pts[i][1] + pts[i + 1][1]) / 2 / N; }
    let low = 9; for (let i = 0; i < N; i++) for (const s of [-1, 1]) { const y = (pts[i][1] + pts[i + 1][1]) / 2 - my, h = i % 2 ? 0.035 : 0.205, w = i % 2 ? 0.14 : 0.125; low = min(low, y - h * cos(ang[i]) + s * w * sin(ang[i])); }
    const press = LAND.reduce((k, a) => k + bump(t, a - 0.03, a + 0.2), 0), hop = LAND.reduce((k, a) => k + 0.2 * bump(t, a - 0.3, a), 0);
    const lift = 0.5 * S(2.55, 3.1, t) * (1 - S(3.45, SLAM, t)) + 0.2 * bump(t, SLAM + 0.03, SLAM + 0.55);
    const wheelX = L(X0 + q * GAP, 0, leap), cx = done ? X0 - (pts[0][0] + pts[1][0]) / 2 + mx : wheelX; // it curls up from the far end, its first link staying where it is
    const yy = -low + 0.012 + hop + lift;
    links.forEach((g, i) => { g.position.set((pts[i][0] + pts[i + 1][0]) / 2 - mx + cx, (pts[i][1] + pts[i + 1][1]) / 2 - my + yy, 0); g.rotation.z = ang[i]; });
    const slam = bump(t, SLAM - 0.03, SLAM + 0.3), squash = press + slam; hub.position.set(cx, yy + 0.215 * flat - 0.05 * press, 0); hub.scale.set(1 + 0.12 * squash, 1 - 0.16 * squash, 1);
    // at every stop it looks down at the plate, then on to the next
    const down = LAND.reduce((k, a) => k + env(t, a - 0.05, a + 0.04, a + 0.2, a + 0.3), 0) + env(t, 3.4, 3.6, 4.5, 4.8), ahead = env(t, 0.5, 0.6, 2.0, 2.15) * (1 - min(1, down));
    eyes.forEach(({ e, q: pupil }) => { pupil.position.set(0.035 * ahead, 0.01 - 0.04 * min(1, down), 0.04); e.scale.y = blink(u, 0.74, 0.88) * (1 - 0.5 * min(1, squash)); });
    spokes.forEach((o, i) => { const g = links[i * 2]; place(o, [hub.position.x, hub.position.y, 0], [g.position.x, g.position.y, 0]); });
    plates.forEach((M, i) => { const a = LAND[i], k = env(t, a - 0.02, a + 0.05, 2.7, 3.3) + env(t, SLAM - 0.02, SLAM + 0.05, 5.9, 7.1); M.forEach((c, n) => c.color.copy(COLD[n]).lerp(HOT[n], k)); });
  } };
}
sketch('loop-unroller-jit--rev', unroller, 1.25, 0.7, 0, 7.5);

// ================= jit: the shears, the wire that lights a bulb and the one that leads to nothing
function shears() {
  const T = 7.5, G = new THREE.Group(), R = grp(G); R.rotation.y = 0.35;
  const RED = '#d8432f', IRON = '#5b4a72', TOP = 1.5, ZT = -0.26, BX = -0.12, GX = 0.72, CUT = 1.06;
  const floorP = free(grp(R)); bx(floorP, '#4a3d60', 2.4, 0.08, 0.8, 0.03, -0.04, -0.06);
  const beam = free(grp(R)); rod(beam, IRON, [1.08, 0, ZT], [1.08, TOP + 0.04, ZT], 0.055); rod(beam, IRON, [1.08, TOP, ZT], [BX - 0.24, TOP, ZT], 0.055); for (const x of [BX, GX]) ball(beam, '#f08a2c', 0.085, x, TOP - 0.02, ZT);
  // the live wire and its bulb
  const live = grp(R, BX, TOP - 0.03, ZT); glow(rod(live, '#ffc23c', [0, 0, 0], [0, -0.5, 0], 0.03), '#ffc23c'); rod(live, '#8a6a3c', [0, -0.46, 0], [0, -0.6, 0], 0.075); const bulb = ball(live, '#ffe680', 0.17, 0, -0.74, 0, 1, 1.08, 1); glow(bulb, '#ffe680'); glow(ball(live, '#fffbe0', 0.08, -0.03, -0.71, 0.11), '#fffbe0');
  // the dead one: a stub at the beam and the piece that is cut off
  const GREY = '#8d8a9e', stub = grp(R, GX, TOP - 0.03, ZT), dead = free(grp(R));
  tube(stub, GREY, [[0, 0, 0], [0.025, -0.16, 0], [-0.02, -0.3, 0], [0, CUT - TOP + 0.03, 0]], 0.03);
  tube(dead, GREY, [[0, 0, 0], [0.05, -0.18, 0], [-0.06, -0.36, 0], [0.05, -0.54, 0], [0.0, -0.66, 0]], 0.03);
  const Sh = grp(R), Piv = grp(Sh, 0, 0.6, 0);
  const half = (s) => { const g = grp(Piv, 0, 0, s * 0.032); const bl = add(g, new THREE.ConeGeometry(0.105, 0.68, 4), '#e6eef8', s * 0.03, 0.33, 0); bl.scale.z = 0.35; bx(g, '#8fa0b8', 0.04, 0.42, 0.035, 0, 0.2, 0); rod(g, RED, [0, 0, 0], [-s * 0.19, -0.33, 0], 0.06); ring(g, RED, 0.13, 0.055, -s * 0.22, -0.44, 0); return g; };
  const A = half(1), B = half(-1);
  ball(Piv, '#ffd45a', 0.085, 0, 0, 0.07);
  const face = grp(Piv, 0, 0, 0.1), eyes = [-1, 1].map((s) => eye(face, s * 0.11, 0.06, 0, 0.1));
  return { G, tick(u) {
    const t = u * T, SNIP = 3.85;
    const x = kf(t, [[0, -0.86], [0.15, -0.86], [0.75, -0.72], [1.75, -0.72], [2.75, 0.31], [4.9, 0.31], [6.7, -0.86], [T, -0.86]]);
    const walk = env(t, 0.1, 0.3, 0.6, 0.8) + env(t, 1.75, 1.9, 2.6, 2.8) + env(t, 4.9, 5.1, 6.5, 6.75);
    const look = env(t, 0.75, 1.1, 1.5, 1.8), lean = env(t, 2.95, 3.35, 4.15, 4.5), open = env(t, 3.1, 3.5, SNIP - 0.1, SNIP);
    const gait = sin(t * TAU * 1.6) * walk;
    A.rotation.z = -0.02 - 0.28 * gait - 0.42 * open; B.rotation.z = 0.02 + 0.28 * gait + 0.42 * open;
    Piv.rotation.z = -0.68 * lean - 0.2 * look + 0.05 * gait + 0.1 * bump(t, SNIP, SNIP + 0.3);
    let foot = 9; for (const [g, s] of [[A, 1], [B, -1]]) { const a = g.rotation.z + Piv.rotation.z; foot = min(foot, -s * 0.22 * sin(a) - 0.44 * cos(a)); }
    Sh.position.set(x, 0, 0.12); Sh.rotation.y = 0.85 * lean; Piv.position.y = -foot + 0.185;
    face.rotation.z = -Piv.rotation.z * 0.6;
    const px = 0.045 * (look + env(t, 2.7, 2.95, 4.2, 4.6)) , py = 0.03 * (look + env(t, 2.7, 2.95, 3.8, 3.9)) - 0.045 * env(t, SNIP + 0.1, SNIP + 0.25, 4.6, 4.9);
    eyes.forEach(({ e, q }) => { q.position.set(px, py, 0.045); e.scale.y = blink(u, 0.03, 0.2, 0.62, 0.9); });
    live.rotation.z = 0.05 * sin(u * TAU * 3); bulb.scale.set(1 + 0.12 * look, 1.08 + 0.12 * look, 1 + 0.12 * look);
    // cut: the piece drops and lies down; the stub slips away into the beam. Later a new end lowers itself
    const sway = 0.07 * sin(u * TAU * 3), fall = min(1, max(0, (t - SNIP) / 0.42)), lie = S(SNIP + 0.3, SNIP + 0.62, t), grow = S(5.9, 7.0, t), old = t < 5.7;
    const up = old ? 1 - S(SNIP + 0.35, SNIP + 0.75, t) : S(5.9, 6.3, t); stub.scale.set(1, max(0.001, up), 1); stub.visible = up > 0.03; stub.rotation.z = sway;
    const cx = GX + sin(sway) * (TOP - CUT), k = old ? 1 - S(5.0, 5.6, t) : S(6.3, 7.0, t);
    dead.visible = k > 0.03;
    if (old) { dead.position.set(cx - 0.36 * lie, L(CUT, 0.7, fall * fall) - 0.665 * lie, ZT + 0.02); dead.rotation.z = sway * (1 - fall) - PI / 2 * lie * -1; dead.scale.setScalar(max(0.001, k)); }
    else { dead.position.set(cx, CUT, ZT); dead.rotation.z = sway; dead.scale.set(1, max(0.001, k), 1); }
  } };
}
sketch('sweep-shears-linker--rev', shears, 1.16, 0.74, 0, 7.5);

// ======== from a3 at cb3aed795 (mole v1)
const mole = (() => {
const PI = Math.PI, pulse = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)), head = (dx, dz) => Math.atan2(-dz, dx);
// an eye that looks mostly along +x and outward to the side s (-1 or 1)
function eye(p, x, y, z, r, s = z < 0 ? -1 : 1) { const g = grp(p, x, y, z); ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.6, 0, s * r * 0.3); return g; }
function extrude(p, c, shape, depth, z = 0) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, z - depth / 2); return add(p, g, c); }



const FUR = '#8d5a86', BELLY = '#c58fb0', PINK = '#ff9db4';
function moleHead(p, goggles) {
  ball(p, FUR, 0.27, 0, 0, 0, 1.1, 0.95, 1); rod(p, BELLY, [0.18, -0.04, 0], [0.42, -0.07, 0], 0.13, 0.07); const nose = ball(p, PINK, 0.1, 0.45, -0.06, 0);
  for (const s of [-1, 1]) { if (goggles) { const g = grp(p, 0.22, 0.11, s * 0.14); g.rotation.y = -s * 0.35; const t = add(g, new THREE.TorusGeometry(0.11, 0.035, 8, 16), '#ffb43a'); t.rotation.y = PI / 2; eye(g, -0.02, 0, 0, 0.085, s); } else eye(p, 0.22, 0.11, s * 0.13, 0.085, s); tube(p, PALE, [[0.36, -0.08, s * 0.08], [0.42, -0.1, s * 0.22], [0.4, -0.06, s * 0.34]], 0.012); }
  if (goggles) { const t = add(p, new THREE.TorusGeometry(0.28, 0.035, 8, 20), '#8a5a1e', 0.02, 0.09, 0); t.rotation.x = PI / 2; }
  return nose;
}


function paw(p, x, y, z, s, k = 1) { const g = grp(p, x, y, z); ball(g, PINK, 0.12 * k, 0, 0, 0, 1.2, 0.55, 1); for (let i = -1; i <= 1; i++) rod(g, PALE, [0.08 * k, 0, i * 0.07 * k], [0.22 * k, -0.02, i * 0.1 * k], 0.028 * k, 0.006); g.rotation.y = -s * 0.25; return g; }
function moleLinker() {
  const G = new THREE.Group(); bx(G, '#34405f', 2.8, 0.1, 1.6, 0, -0.06, 0);
  const spots = [[-0.78, 0.05], [1.0, -0.35], [0.28, 0.5]];
  const holes = spots.map(([x, z]) => { const o = add(G, new THREE.CylinderGeometry(0.47, 0.47, 0.03, 20), INK, x, 0.005, z); const rim = add(G, new THREE.TorusGeometry(0.49, 0.05, 8, 24), '#d9a04a', x, 0.02, z); rim.rotation.x = PI / 2; const lid = grp(G, x - 0.49, 0.04, z); const l = add(lid, new THREE.CylinderGeometry(0.47, 0.47, 0.05, 20), '#6b7aa8', 0.48, 0, 0); bx(lid, '#d9a04a', 0.24, 0.08, 0.08, 0.76, 0.03, 0); return lid; });
  const M = grp(G), body = grp(M); M.scale.setScalar(1.45); ball(body, FUR, 0.31, 0, 0.18, 0, 1, 1.15, 1); ball(body, BELLY, 0.22, 0.14, 0.14, 0, 0.85, 1.2, 1); const H = grp(body, 0.04, 0.55, 0); const nose = moleHead(H, false);
  const paws = [-1, 1].map((s) => paw(M, 0.24, 0.07, s * 0.33, s, 1.15));
  const dirt = [0, 1, 2, 3, 4, 5].map((i) => { const o = ball(G, '#d9a04a', 0.05, 0, 0, 0); o.userData.detached = true; return o; });
  const die = grp(G); die.userData.detached = true; bx(die, '#fdfbf2', 0.57, 0.57, 0.57, 0, 0, 0);
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] };
  [[3, 1, 1], [4, 1, -1], [5, 0, 1], [2, 0, -1], [1, 2, 1], [6, 2, -1]].forEach(([n, ax, s]) => PIPS[n].forEach(([a, b]) => { const p = [0, 0, 0]; p[ax] = s * 0.285; p[(ax + 1) % 3] = a * 0.15; p[(ax + 2) % 3] = b * 0.15; ball(die, n === 1 ? '#e8332c' : INK, n === 1 ? 0.105 : 0.063, ...p); }));
  return { G, tick(u) {
    const k = min(2, floor(u * 3)), v = u * 3 - k, [x, z] = spots[k];
    // thrown from the shut hole, lands on the next one, which then opens
    const from = spots[v > 0.5 ? k : (k + 2) % 3], to = spots[v > 0.5 ? (k + 1) % 3 : k], f = v > 0.5 ? v - 0.76 : v + 0.24, q = min(1, max(0, f / 0.24)), land = S(0.0, 0.05, f) * (1 - S(0.47, 0.52, f));
    die.position.set(from[0] + (to[0] - from[0]) * q, 0.36 + 1.25 * sin(PI * q) + 0.13 * Math.abs(sin(PI * S(0.24, 0.3, f))), from[1] + (to[1] - from[1]) * q); die.rotation.set((1 - q) * TAU * 1.5, (1 - q) * TAU + 0.15, (1 - q) * TAU * 0.5); die.scale.setScalar(max(0.001, land)); die.visible = land > 0.03;
    const up = pulse(0.31, 0.42, 0.65, 0.73, v), pop = up + 0.12 * sin(PI * S(0.42, 0.52, v));
    M.position.set(x, -0.0, z); body.position.y = -0.95 * (1 - pop); body.scale.setScalar(1);
    body.visible = up > 0.08; const clip = max(0.001, min(1, pop * 1.0)); body.scale.set(1, clip, 1); body.position.y = 0;
    H.rotation.y = 0.9 * sin(TAU * S(0.47, 0.64, v)); nose.scale.setScalar(1 + 0.25 * Math.abs(sin(u * TAU * 18)));
    paws.forEach((p, i) => { p.visible = up > 0.35; p.position.y = 0.07 + 0.05 * Math.abs(sin(u * TAU * 12 + i)); });
    holes.forEach((l, i) => { l.rotation.z = i === k ? 2.3 * pulse(0.26, 0.34, 0.69, 0.76, v) : 0; });
    dirt.forEach((d, i) => { const q = (v - 0.33) / 0.18, a = i * TAU / 6; d.visible = q > 0 && q < 1; d.position.set(x + cos(a) * (0.45 + 0.35 * q), 1.3 * q * (1 - q), z + sin(a) * (0.45 + 0.35 * q)); });
  } };
}

return { moleLinker };
})();
sketch('mole-linker--rev', mole.moleLinker, 1.66, 0.6, 0, 7.8);

// ================= linker: the blobfish, setting into three named parts
const fish = (() => {
const DUSTY = { body: '#dcb6b9', pale: '#f2dad6', lip: '#7d3f58', fin: '#9a627a', spot: '#8d5b70', gape: '#3a1426', word: '#f0d8de', eye: '#ffffff' };
const steep = new THREE.DataTexture(new Uint8Array([55, 125, 225, 255]), 4, 1, THREE.RedFormat); steep.minFilter = steep.magFilter = THREE.NearestFilter; steep.needsUpdate = true;
for (const part of ['body', 'pale', 'lip', 'fin', 'spot']) m(DUSTY[part]).gradientMap = steep;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const N = (x, y, z) => V(x, y, z).normalize();
const bump = (u, a, b) => (u > a && u < b ? sin(Math.PI * (u - a) / (b - a)) ** 2 : 0);
const GLYPHS = { a: '.....|.....|.###.|....#|.####|#...#|.####', b: '#....|#....|####.|#...#|#...#|#...#|####.', c: '....|....|.###|#...|#...|#...|.###',
  d: '....#|....#|.####|#...#|#...#|#...#|.####', e: '.....|.....|.###.|#...#|#####|#....|.###.', f: '..##|.#..|####|.#..|.#..|.#..|.#..',
  i: '#|.|#|#|#|#|#', l: '#.|#.|#.|#.|#.|#.|.#', m: '.....|.....|##.#.|#.#.#|#.#.#|#.#.#|#.#.#', n: '....|....|###.|#..#|#..#|#..#|#..#',
  o: '.....|.....|.###.|#...#|#...#|#...#|.###.', r: '....|....|#.##|##..|#...|#...|#...', s: '....|....|.###|#...|.##.|...#|###.',
  t: '.#..|.#..|####|.#..|.#..|.#..|..##', v: '.....|.....|#...#|#...#|.#.#.|.#.#.|..#..', w: '.....|.....|#...#|#...#|#.#.#|#.#.#|.#.#.',
  x: '.....|.....|#...#|.#.#.|..#..|.#.#.|#...#', '.': '.|.|.|.|.|.|#' };
function mesh(p, c, pos, index) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(index);
  const o = new THREE.Mesh(g, m(c)); o.frustumCulled = false; p.add(o); return o;
}
const refresh = (o, pts) => { const P = o.geometry.attributes.position; pts.forEach((q, i) => P.setXYZ(i, q.x, q.y, q.z)); P.needsUpdate = true; o.geometry.computeVertexNormals(); };
function ribbon(p, c, n) { // a flat fin between a root line and an edge line of n points each
  const idx = []; for (let i = 0; i < n - 1; i++) idx.push(i, i + n, i + 1, i + 1, i + n, i + n + 1);
  const o = mesh(p, c, new Array(n * 6).fill(0), idx);
  return { update: (root, edge) => refresh(o, [...root, ...edge]) };
}
function hose(p, c, r) { const o = new THREE.Mesh(new THREE.BufferGeometry(), m(c)); o.frustumCulled = false; p.add(o);
  return { o, update(pts, rr = r) { o.geometry.dispose(); const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, rr, 8); o.geometry = new THREE.BufferGeometry().copy(g); g.dispose(); } }; }
const normal = (deform, d) => { const a = V(0, 1, 0); if (Math.abs(d.y) > 0.95) a.set(1, 0, 0); const t = a.cross(d).normalize(), s = d.clone().cross(t), e = 0.02;
  const q = (v, k) => deform(d.clone().addScaledVector(v, k).normalize()); const n = q(t, e).sub(q(t, -e)).cross(q(s, e).sub(q(s, -e))).normalize(); return n.dot(d) < 0 ? n.negate() : n; };
// the face: two small eyes, the big droopy nose and the downturned mouth
function face(R, C, size = 1, o = {}) {
  const eyeY = o.eyeY ?? 0.36, eyeZ = o.eyeZ ?? 0.46, mw = o.mw ?? 0.62;
  const eyes = [-1, 1].map((s) => { const g = grp(R); ball(g, C.eye ?? PALE, 0.092 * size, 0, 0, 0); ball(g, INK, 0.058 * size, 0, 0, 0.058 * size); ball(g, '#ffffff', 0.018 * size, 0.026 * size, 0.028 * size, 0.11 * size); return { g, d: N(1, eyeY, s * eyeZ) }; });
  const nose = ball(R, C.pale, 0.14 * size, 0, 0, 0, 1, 1.12, 1);
  const lip = hose(R, C.lip, 0.042 * size), gape = ball(R, C.gape, 0.1 * size, 0, 0, 0);
  const spots = [N(0.35, 0.9, 0.3), N(-0.1, 0.8, -0.55), N(0.1, 0.45, 0.9), N(0.2, 0.3, -0.95), N(-0.55, 0.7, 0.35)].map((d, i) => ({ d, o: ball(R, C.spot, (0.05 - 0.004 * i) * size, 0, 0, 0) }));
  return (deform, { blink = 0, droop = 0, open = 0, spotted = 0 } = {}) => {
    for (const e of eyes) { const n = normal(deform, e.d); e.g.position.copy(deform(e.d)).addScaledVector(n, 0.025 * size); e.g.quaternion.setFromUnitVectors(V(0, 0, 1), n); e.g.scale.set(1, max(0.12, 1 - blink), 1); }
    const nd = N(1, 0.03, 0), nn = normal(deform, nd); nose.position.copy(deform(nd)).addScaledVector(nn, 0.045 * size); nose.position.y -= (0.02 + 0.05 * droop) * size;
    const md = [-1, -0.55, 0, 0.55, 1].map((k) => N(1, -0.32 - 0.2 * k * k - 0.03 * droop, mw * k));
    lip.update(md.map((d) => deform(d).addScaledVector(normal(deform, d), 0.02 * size)));
    const gd = N(1, -0.45, 0), gn = normal(deform, gd); gape.position.copy(deform(gd)).addScaledVector(gn, -0.02); gape.quaternion.setFromUnitVectors(V(1, 0, 0), gn); gape.scale.set(0.55, max(0.001, open), max(0.001, 1.5 * open)); gape.visible = open > 0.03;
    for (const s of spots) { const n = normal(deform, s.d); s.o.position.copy(deform(s.d)).addScaledVector(n, -0.004); s.o.quaternion.setFromUnitVectors(V(0, 1, 0), n); const k = 1 + 1.7 * spotted; s.o.scale.set(k, 0.35, k); }
  };
}


const word = (p, text, colour, half, k = 2) => {
  const rows = [...text].map((ch) => GLYPHS[ch].split('|')), w = rows.reduce((t, g) => t + g[0].length + 1, -1), c = document.createElement('canvas'); c.width = w; c.height = 7;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; let x = 0;
  for (const glyph of rows) { glyph.forEach((line, y) => [...line].forEach((q, i) => { if (q === '#') g.fillRect(x + i, y, 1, 1); })); x += glyph[0].length + 1; }
  const map = new THREE.CanvasTexture(c); map.magFilter = map.minFilter = THREE.NearestFilter; map.generateMipmaps = false; map.colorSpace = THREE.SRGBColorSpace;
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map, alphaTest: 0.5, color: colour })); p.add(o); return { o, w: w * half / 60 * k, h: 7 * half / 60 * k };
};
// a ball of directions ringed along x, cut into bands of rings, so each part of the fish has its own colour and a clean edge
function banded(p, bands, nu = 40, nv = 48) {
  const dirs = []; for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) { const a = j / nv * PI, b = i / nu * TAU; dirs.push(V(cos(a), sin(a) * cos(b), sin(a) * sin(b))); }
  const at = (j, i) => j * nu + (i % nu), whole = new THREE.BufferGeometry(), all = [];
  whole.setAttribute('position', new THREE.BufferAttribute(new Float32Array(dirs.length * 3), 3));
  const patches = []; for (const { from, to, mat } of bands) for (let j = from; j < to; j += 2) { const idx = []; for (let r = j; r < min(to, j + 2); r++) for (let i = 0; i < nu; i++) idx.push(at(r, i), at(r + 1, i), at(r, i + 1), at(r, i + 1), at(r + 1, i), at(r + 1, i + 1)); all.push(...idx);
    const map = new Map(), own = idx.map((v) => { if (!map.has(v)) map.set(v, map.size); return map.get(v); }), o = mesh(p, DUSTY.body, new Array(map.size * 3).fill(0), own); o.material = mat; o.geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(map.size * 3), 3)); patches.push({ o, from: [...map.keys()] }); }
  whole.setIndex(all);
  return { update(deform) { const P = whole.attributes.position; dirs.forEach((d, i) => { const q = deform(d); P.setXYZ(i, q.x, q.y, q.z); }); whole.computeVertexNormals(); const Q = whole.attributes.normal; for (let j = 0; j <= nv; j += nv) for (let i = 0; i < nu; i++) Q.setXYZ(at(j, i), j ? -1 : 1, 0, 0);
    for (const { o, from } of patches) { const g = o.geometry; from.forEach((v, i) => { g.attributes.position.setXYZ(i, P.getX(v), P.getY(v), P.getZ(v)); g.attributes.normal.setXYZ(i, Q.getX(v), Q.getY(v), Q.getZ(v)); }); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; } } };
}
function linker() {
  const HALF = 1.12, T = 7, G = new THREE.Group(), R = grp(G); R.rotation.y = -2.2;
  const COL = ['#f0dcda', '#d9b3b8', '#b58c9b'], TINT = ['#ecd6d4', DUSTY.lip, '#cba0a9', DUSTY.lip, '#a27689'].map((c) => new THREE.Color(c)), PART = [0, 0, 1, 1, 2], soft = new THREE.Color(DUSTY.body);
  const mats = TINT.map(() => { const q = m(DUSTY.body).clone(); q.gradientMap = steep; return q; }), RING = [0, 20, 21, 31, 32, 48];
  const body = banded(R, mats.map((mat, i) => ({ mat, from: RING[i], to: RING[i + 1] }))), look = face(R, DUSTY, 1.05);
  const fin = ribbon(R, DUSTY.fin, 9), tail = ribbon(R, DUSTY.fin, 9);
  const RIGHT = V(cos(0.55), 0, -sin(0.55)), UPW = V(-sin(0.55) * sin(0.32), cos(0.32), -cos(0.55) * sin(0.32)), NEAR = V(sin(0.55) * cos(0.32), sin(0.32), cos(0.55) * cos(0.32));
  const tags = ['.text', '.data', '.bss'].map((s, i) => { const g = free(grp(G)); const w = word(g, s, COL[i], HALF), line = link(g, COL[i], 0.02); glow(line, COL[i]); return { ...w, line, at: [[-0.68, 0.62], [0.02, 0.95], [0.62, 0.62]][i], d: [N(0.42, 1, -0.1), N(-0.12, 1, -0.1), N(-0.62, 0.8, -0.1)][i] }; });
  const SET = [0.9, 1.8, 2.7];
  return { G, tick(u) {
    const t = u * T, set = SET.map((a) => env(t, a, a + 0.18, 5.75, 6.15)), firm = (set[0] + set[1] + set[2]) / 3, jolt = SET.reduce((k, a) => k + bump(t, a - 0.02, a + 0.4), 0);
    const dizzy = env(t, 4.9, 5.2, 6.2, 6.6), sag = env(t, 5.35, 5.8, 6.1, 6.5), pop = bump(t, 6.3, 6.9), sway = 0.2 * sin(TAU * t * 1.6) * dizzy, br = sin(TAU * u * 4);
    const deform = (d) => {
      const rear = max(0, -d.x), j = Math.acos(max(-1, min(1, d.x))) / PI * 48, i = j < 20.5 ? 0 : j < 31.5 ? 1 : 2, a = [0, 20.5, 31.5][i], b = [20.5, 31.5, 48][i], plump = set[i] * (i === 1 ? sin(PI * (j - a) / (b - a)) : sin(PI / 2 * (i ? (j - a) / 8 : (b - j) / 8 > 1 ? 1 : (b - j) / 8) * (i && (j - a) > 8 ? 8 / (j - a) : 1))), loose = 1 - 0.9 * L(set[i], firm, 0.3), w = 1 + 0.07 * plump + loose * (0.05 * sin(5 * d.x + 3 * d.z + TAU * u * 7) + 0.035 * sin(4 * d.y + 4 * d.z - TAU * u * 10));
      const p = V(d.x * (d.x > 0 ? 0.62 : 0.86) * w, 0, d.z * (0.5 + 0.08 * rear) * (1 - 0.45 * rear ** 3) * w), h = d.y > 0 ? d.y * (0.52 - 0.24 * rear ** 1.4) : d.y * (0.4 - 0.06 * rear);
      p.y = max(0.015, 0.42 - 0.14 * rear ** 1.2 + h * w + 0.014 * br * (1 + d.y)); p.x += 0.06;
      p.y *= 1 - 0.32 * sag + 0.12 * pop + 0.07 * jolt; p.x *= 1 + 0.1 * sag - 0.04 * pop - 0.04 * jolt; p.z = p.z * (1 + 0.14 * sag) + sway * p.y * p.y; p.y = max(0.015, p.y); return p;
    };
    mats.forEach((q, i) => q.color.copy(soft).lerp(TINT[i], set[PART[i]]));
    body.update(deform); look(deform, { blink: 0.55 * dizzy + 0.8 * jolt * (jolt < 1.01) + bump(t, 4.2, 4.4), droop: 0.4 + 0.6 * sag, open: 0.5 * sag });
    const flap = sin(TAU * u * 6), n = 9, a = [[], []], b = [[], []];
    for (let i = 0; i < n; i++) { const k = i / (n - 1) - 0.5;
      const r = deform(N(0.05 + 0.3 * k, -0.25, -1)); r.z += 0.03; a[0].push(r); a[1].push(r.clone().add(V(-0.3 + 0.34 * k, -0.1 + 0.1 * flap - 0.16 * k, -0.17 - 0.06 * flap)).setY(max(0.03, r.y - 0.1 + 0.1 * flap - 0.16 * k)));
      const q = deform(N(-1, 0.3 * k, 0)); q.x += 0.03; b[0].push(q); b[1].push(q.clone().add(V(-0.36 + 0.3 * k * k, 0.75 * k + 0.06, 0.1 * flap)).setY(max(0.03, q.y + 0.75 * k + 0.06))); }
    fin.update(a[0], a[1]); tail.update(b[0], b[1]);
    R.updateMatrixWorld(true);
    tags.forEach(({ o, w, h, line, at, d }, i) => { const k = S(SET[i], SET[i] + 0.3, t) * (1 - S(5.0 + 0.2 * i, 5.25 + 0.2 * i, t)), root = deform(d).applyMatrix4(R.matrixWorld), end = V(0, 0.58, 0).addScaledVector(RIGHT, at[0]).addScaledVector(UPW, at[1]);
      o.visible = line.visible = k > 0.05; if (!o.visible) return; const top = root.clone().lerp(end, k); o.position.copy(top).addScaledVector(NEAR, 0.6); o.scale.set(w * k, h * k, 1); const foot = top.clone().addScaledVector(UPW, -h / 2 * k - 0.03); place(line, root.toArray(), foot.toArray()); });
  } };
}
return { linker };
})();
sketch('blobfish-linker--rev', fish.linker, 1.12, 0.8, 0, 7);

// ================= linker, new: one power strip, three lamps
function strip() {
  const T = 8, G = new THREE.Group(), R = grp(G); R.rotation.y = 0.42;
  const CASE = '#e8dcc0', TRIM = '#d98a34', DARK = '#2a2440', FZ = 0.52;
  const P = grp(R, 0, 0, 0.32), body = grp(P);
  bx(body, CASE, 2.36, 0.4, 0.4, 0, 0.31, 0); bx(body, TRIM, 2.42, 0.07, 0.46, 0, 0.12, 0); for (const x of [-0.95, 0.95]) for (const z of [-0.13, 0.13]) rod(P, DARK, [x, 0, z], [x, 0.12, z], 0.07);
  const LX = [-0.52, 0.12, 0.76], OFF = 0.2, SY = 0.33;
  for (const x of LX) for (const [r, d, c] of [[0.145, 0.03, TRIM], [0.1, 0.04, DARK]]) { const o = add(body, new THREE.CylinderGeometry(r, r, d, 18), c, x + OFF, SY, 0.2); o.rotation.x = PI / 2; }
  const eyes = [-1, 1].map((s) => eye(body, -0.86 + s * 0.13, 0.38, 0.195, 0.085)), lids = [-1, 1].map((s) => bx(body, DARK, 0.15, 0.035, 0.03, -0.86 + s * 0.13, 0.35, 0.205));
  const mouth = grp(body, -0.86, 0.25, 0.205); tube(mouth, DARK, [[-0.07, 0.015, 0], [0, -0.015, 0], [0.07, 0.015, 0]], 0.016);
  const HUE = ['#ea5a4e', '#4fb870', '#5f96f2'], off = new THREE.Color('#8b8fa6'), on = new THREE.Color('#ffe45e');
  const lamps = LX.map((x, i) => { const g = grp(R), b = grp(g);
    const glass = ball(b, '#8b8fa6', 0.25, 0, 0.68, 0, 1, 1.06, 1); glow(glass, '#8b8fa6'); const shine = ball(b, '#c3c7d8', 0.05, -0.1, 0.81, 0.18); glow(shine, '#c3c7d8'); rod(b, '#b4bbd0', [0, 0.24, 0], [0, 0.48, 0], 0.15, 0.13);
    [-1, 1].forEach((s) => ball(b, INK, 0.04, s * 0.08, 0.68, 0.235)); const feet = [-1, 1].map((s) => ball(g, HUE[i], 0.085, s * 0.09, 0.06, 0.02, 1, 0.7, 1.35)), legs = feet.map(() => link(g, DARK, 0.03));
    const rays = free(grp(b, 0, 0.68, 0)); rays.rotation.y = 0.13; for (let k = 0; k < 5; k++) { const a = PI * (0.1 + 0.2 * k); glow(rod(rays, '#ffe45e', [cos(a) * 0.33, sin(a) * 0.33, 0], [cos(a) * 0.43, sin(a) * 0.43, 0], 0.024), '#ffe45e'); }
    const plug = grp(R); rod(plug, HUE[i], [0, 0.03, 0], [0, 0.17, 0], 0.09, 0.055); for (const s of [-1, 1]) rod(plug, '#eef2fa', [s * 0.035, -0.07, 0], [s * 0.035, 0.05, 0], 0.018);
    const cord = add(R, new THREE.BufferGeometry(), HUE[i]); cord.frustumCulled = false; return { g, b, glass, shine, feet, legs, rays, plug, cord, x, i }; });
  return { G, tick(u) {
    const t = u * T, wake = LAST(t); let dip = 0;
    lamps.forEach(({ g, b, glass, shine, feet, legs, rays, plug, cord, x, i }) => {
      const a = 0.3 + i * 1.25, IN = a + 1.2, out = 5.75 + i * 0.3;
      const near = S(a, a + 0.65, t) * (1 - S(out + 0.3, out + 1.05, t)), run = env(t, a, a + 0.08, a + 0.57, a + 0.65) + env(t, out + 0.3, out + 0.4, out + 0.95, out + 1.05);
      // the plug: carried at its side, over the top of the strip, down the front and in
      const s = t < 5 ? min(1, max(0, (t - a - 0.45) / 0.75)) : 1 - min(1, max(0, (t - out) / 0.6)), lit = S(IN - 0.02, IN + 0.1, t) * (1 - S(out, out + 0.18, t)), hop = bump(t, IN, IN + 0.45); dip += bump(t, IN - 0.05, IN + 0.25);
      const z = L(-1.2, -0.42, near), step = t * TAU * 3; g.position.set(x, 0, z); b.position.y = 0.05 * Math.abs(sin(step)) * run + 0.09 * hop + 0.012 * sin(u * TAU * 5 + i); b.rotation.z = 0.08 * sin(step) * run;
      feet.forEach((f, k) => { f.position.set((k ? 1 : -1) * 0.09, 0.06 + 0.09 * max(0, sin(step + k * PI)) * run, 0.02 + 0.09 * cos(step + k * PI) * run); place(legs[k], [f.position.x, f.position.y, f.position.z], [(k ? 1 : -1) * 0.07, 0.27 + b.position.y, 0]); });
      glass.material.color.copy(off).lerp(on, lit); shine.material.color.set('#c3c7d8').lerp(PALEST, lit); size(rays, lit * (1 + 0.25 * hop + 0.05 * sin(u * TAU * 8 + i)));
      const over = S(0, 0.5, s), down = S(0.4, 0.8, s), push = S(0.8, 1, s), px = x + L(0.27, OFF, over), py = L(L(0.36 + b.position.y, 0.74, over), SY, down), pz = L(L(z + 0.12, 0.72, over), FZ, push);
      plug.position.set(px, py, pz); plug.rotation.x = PI / 2 * down; const dy = cos(plug.rotation.x), dz = sin(plug.rotation.x), hump = L(py + 0.26, 0.68, down);
      const pts = [[x + 0.1, 0.34 + b.position.y, z], [x + 0.2, L(0.5, 0.6, over) + b.position.y, z + 0.12], [px + 0.02, L(hump, 0.68, over), L(z, pz, 0.62)], [px, py + 0.25 * dy + 0.15 * down, pz + 0.27 * dz], [px, py + 0.15 * dy, pz + 0.15 * dz]].map((q) => V3(q)); cord.geometry.dispose(); cord.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.03, 6);
    });
    body.position.y = -0.03 * dip; body.scale.y = 1 + 0.02 * sin(u * TAU * 3);
    eyes.forEach(({ e, q }) => { e.visible = wake > 0.1; e.scale.set(1, max(0.05, wake * blink(u, 0.6)), 1); q.position.y = 0.03 * wake; }); lids.forEach((l) => { l.visible = wake <= 0.1; }); mouth.scale.x = 1 + 0.4 * wake;
  } };
}
const PALEST = new THREE.Color('#fffbe0');
const V3 = (q) => new THREE.Vector3(...q), LAST = (t) => env(t, 4.0, 4.25, 6.6, 7.0);
sketch('shared-socket-linker', strip, 1.16, 0.62, 0, 8);
