// Set d10: ring-1 and ept. The same critters as c5 and a5 (v1), with a symbol or effect where the action did not show.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { pop, show, burst, star, tick, bang } from '../lib/signs.js';
import { cowSign } from './cow.js';

// ---- shared parts (copied from c5)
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
// symbols inside a stage (which already undoes the camera's yaw): tip them towards the eye
const flatg = (p) => { const g = free(grp(p)); g.rotation.x = -0.32; return g; };


function knocker() {
  const { Root, G } = stage();
  const BRASS = '#ffc03d', DIM = '#b97f1e', STR = 0.35;
  const C = grp(G);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, DIM, 0.07), f: ball(C, BRASS, 0.13, k * 0.24, 0.07, 0.05, 1.4, 0.6, 1.3) }));
  const B = grp(C, 0, 0.78, 0);
  disc(B, BRASS, 0.55, 0.3, 0, 0, 0); ring(B, DIM, 0.53, 0.06, 0, 0, 0.15); disc(B, PALE, 0.45, 0.04, 0, 0, 0.16);
  rod(B, DIM, [0, 0.52, 0], [0, 0.66, 0], 0.09); ball(B, BRASS, 0.11, 0, 0.68, 0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ball(B, '#8890a8', 0.025, 0.36 * sin(a), 0.36 * cos(a), 0.18); }
  const hand = grp(B, 0, 0, 0.22); bx(hand, '#e8332f', 0.05, 0.38, 0.02, 0, 0.16, 0); ball(hand, '#e8332f', 0.05, 0, 0, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.19, 0.13, 0.27, 0.135));
  for (const k of [-1, 1]) ring(B, INK, 0.14, 0.02, k * 0.19, 0.13, 0.31);
  const coil = spring(G, 72);
  const fist = grp(G); ball(fist, BRASS, 0.2, 0, 0, 0, 1.1, 1, 1); for (let i = 0; i < 4; i++) ball(fist, BRASS, 0.075, 0.15, 0.11 - i * 0.075, 0.07, 1, 0.8, 1.2); ball(fist, BRASS, 0.085, 0.04, 0.02, 0.19);
  const DX = 1.08, WOODY = '#b86a3c', PLANK = '#7a3f22';
  const hatch = grp(G, DX, 0, 0);
  bx(hatch, INK, 0.86, 0.03, 0.78, 0, 0.015, 0);
  const lid = grp(hatch, 0, 0.05, -0.39); bx(lid, WOODY, 0.9, 0.09, 0.8, 0, 0.02, 0.4); for (const x of [-0.15, 0.15]) bx(lid, PLANK, 0.035, 0.1, 0.8, x, 0.021, 0.4); ring(lid, '#d9dee8', 0.09, 0.025, 0.24, 0.075, 0.62).rotation.x = PI / 2;
  const who = grp(hatch, 0, 0.02, 0.12); ball(who, '#6a4fa8', 0.3, 0, 0.1, -0.06, 1.15, 0.8, 0.8); const peep = [-1, 1].map((k) => eye(who, k * 0.14, 0.17, 0.2, 0.12));
  const hit = grp(G); const strike = burst(hit, 5, (g, i) => { bx(g, '#ffe14a', 0.22, 0.075, 0.06, 0, 0, 0).rotation.z = 0.15 + i * (PI - 0.3) / 4; }, 0.62, 0, 0.15, PI - 0.15);
  const wait = [0, 1, 2].map(() => { const g = flatg(G); ball(g, '#ffffff', 0.085, 0, 0, 0); return g; });
  const why = bang(flatg(G), '#ff7ac0', 1);
  return { G: Root, tick(u) {
    const t = u * 9;
    const x = keys(t, [[0, -0.6], [0.4, -0.6], [2.4, 0.1], [6.5, 0.1], [7.3, -0.6], [9, -0.6]]);
    C.position.x = x;
    const trot = env(t, 0.4, 0.6, 2.2, 2.4), jump = bump(t, 6.5, 7.3), listen = env(t, 3.8, 4.4, 6.0, 6.4);
    B.position.set(0, 0.8 + 0.5 * jump + 0.02 * sin(TAU * t * 2 / 3) + 0.06 * trot * Math.abs(sin(TAU * x / STR)) - 0.1 * bump(t, 7.2, 7.6), 0);
    B.rotation.z = -0.3 * listen + 0.12 * bump(t, 2.6, 3.2) + 0.2 * jump;
    feet.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.18); const hop = env(t, 6.45, 6.6, 7.15, 7.35); const p = [k * 0.24 + s.dx * (1 - hop), 0.07 + s.up * (1 - hop) + 0.42 * jump, 0.05]; place(r, [k * 0.2, B.position.y - 0.45, 0], p); f.position.set(...p); });
    const wind = env(t, 2.6, 3.0, 3.05, 3.25), rap = env(t, 3.05, 3.25, 4.15, 4.6), lift = bump(t, 3.4, 3.9);
    const rest = [x + 0.62, 1.75 + 0.04 * sin(TAU * t * 2 / 3) + 0.45 * jump, 0.05];
    let f = L3(rest, [x + 0.25, 2.1, 0.05], wind); f = L3(f, [x + 0.95, 0.34, 0.05], rap); f[1] += 0.5 * lift; f[0] -= 0.1 * lift;
    fist.position.set(...f); fist.rotation.z = -1.5 * rap + 0.3 * wind;
    const A = [x, B.position.y + 0.7, 0], mid = [L(A[0], f[0], 0.4 + 0.3 * rap), max(A[1], f[1]) + 0.4, 0];
    coil(A, mid, f, 0.09, 10);
    hand.rotation.z = -TAU * S(4.2, 6.0, t);
    hit.position.set(x + 0.98, 0.2, 0.42); strike(t < 3.88 ? S(3.18, 3.87, t) : S(3.89, 4.65, t));
    wait.forEach((g, i) => { g.position.set(x - 1.1 + 0.26 * i, 1.72, 0.3); show(g, pop(4.6 + i * 0.35, 6.15, t, 0.2)); });
    const open = env(t, 5.95, 6.3, 7.7, 8.1);
    lid.rotation.x = -0.95 * open; show(who, S(0.15, 0.7, open));
    peep.forEach((q) => { q.scale.y = blink(t, 7.1); q.userData.look(-0.8, 0.4); });
    why.parent.position.set(x - 0.72, 1.5 + 0.4 * jump, 0.3); show(why, pop(6.4, 7.6, t, 0.25) * 0.8);
    eyes.forEach((q) => { q.scale.y = blink(t, 1.0, 5.1, 8.2) * (1 + 0.35 * env(t, 6.45, 6.6, 7.4, 7.8)); q.userData.look(0.8 * trot + 0.9 * env(t, 2.9, 3.2, 6.3, 6.6), -0.8 * env(t, 3.2, 3.5, 6.2, 6.5)); });
  } };
}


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
    const whirl = grp(T); whirl.userData.detached = true;
    for (const [r, y, o] of [[0.52, 0.93, 0], [0.47, 0.42, 0.5]]) for (const k of [0, 1]) { const q = add(whirl, new THREE.TorusGeometry(r, 0.032, 6, 20, TAU * 0.3), '#bfeaff', 0, y, 0); q.rotation.set(PI / 2, 0, k * PI + o * PI); }
    return { T, W, Sp, eyes, i, whirl };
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
      q.whirl.rotation.y = TAU * 14 * u + q.i; show(q.whirl, 1 - has);
      q.Sp.scale.y = 1 - 0.1 * bump(s, 0, 0.25) * (turn === q.i ? 1 : 0);
      q.eyes.forEach((e) => { e.scale.y = blink(t, 1.1 + q.i * 0.7, 4.6 + q.i, 7.8) * (1 + 0.3 * has); e.userData.look(max(-1, min(1, (key.position.x - q.T.position.x))) * (1 - has), 0.6 * (1 - has)); });
    });
    const from = each[turn].T.position, to = each[(turn + 1) % 3].T.position;
    const p = L3([from.x, from.y + 0.93, from.z], [to.x, to.y + 0.93, to.z], hop); p[1] += 0.75 * sin(PI * hop);
    key.position.set(...p); key.rotation.z = -TAU * hop + 0.08 * sin(TAU * u * 9) * (1 - sin(PI * hop));
  } };
}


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
  const P = [[0, 1.19], [0.34, 1.08], [0.24, 0.9], [-0.28, 0.93], [-0.34, 0.72], [0, 0.53]], len = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), total = len.reduce((a, b) => a + b);
  const along = (k) => { let d = k * total, i = 0; while (i < len.length - 1 && d > len[i]) d -= len[i++]; const f = min(1, d / len[i]); return [L(P[i][0], P[i + 1][0], f), L(P[i][1], P[i + 1][1], f)]; };
  const dots = [...Array(17)].map((_, i) => { const g = free(grp(B)); ball(g, INK, 0.07, 0, 0, -0.02, 1, 1, 0.4); ball(g, '#ffffff', 0.05, 0, 0, 0.01, 1, 1, 0.6); return g; });
  const lead = free(grp(B)); ball(lead, INK, 0.135, 0, 0, -0.02, 1, 1, 0.4); ball(lead, '#fff36a', 0.105, 0, 0, 0.02, 1, 1, 0.6);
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
    const hopK = (t < 0.9 || t > 6.5) ? Math.abs(sin(PI * (((t - 6.5 + 10) % 10) / 0.88))) : 0;
    const head = [x, B.position.y + 1.70 + 0.5 * hopK, 0.05], inTop = [x, B.position.y + 1.19, 0.6], deepTop = [x, B.position.y + 1.19, 0.1];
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
    const go = S(2.2, 4.9, t), fade = 1 - S(5.5, 6.0, t);
    dots.forEach((g, i) => { const k = i / 16, [px, py] = along(k); g.position.set(px, py, 0.45); show(g, (go > 0 && go >= k ? 1 : 0) * fade); });
    { const [px, py] = along(go); lead.position.set(px, py, 0.49); show(lead, env(t, 2.15, 2.3, 4.9, 5.05)); }
    eyes.forEach((e) => { e.scale.y = blink(t, 3.0, 7.2, 8.8); e.userData.look(0.6 * walk * (t < 5 ? 1 : -1), -0.7 * env(t, 0.9, 1.2, 1.8, 2.2) - 0.6 * env(t, 5.3, 5.5, 5.7, 6.0) + 0.7 * env(t, 5.8, 6.0, 6.4, 6.8)); });
  } };
}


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
  const saw = grp(T, 0, 0.9, -0.2);
  { const N = 10, pts = []; for (let i = 0; i < N; i++) { const a = i / N * TAU, b = (i + 0.04) / N * TAU; pts.push(new THREE.Vector2(0.45 * cos(a), 0.45 * sin(a)), new THREE.Vector2(0.67 * cos(b), 0.67 * sin(b))); }
    const q = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 0.06, bevelEnabled: false }); q.translate(0, 0, -0.03); add(saw, q, '#dfe6f2'); }
  disc(saw, '#8c97ad', 0.3, 0.09, 0, 0, 0); disc(saw, '#e8332f', 0.14, 0.12, 0, 0, 0);
  rod(T, '#38d8ff', [0, 1.8, 0], [0, 2.02, 0], 0.045);
  const head = grp(T, 0, 2.08, 0); ball(head, '#38d8ff', 0.22, 0, 0, 0); const le = eye(head, 0, 0, 0.17, 0.15);
  const chips = [...Array(12)].map((_, i) => { const g = free(grp(C)); bx(g, i % 3 ? '#ffb03a' : '#ffe14a', i % 3 ? 0.17 : 0.1, 0.075, 0.06, 0, 0, 0); return g; });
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
    const cut = env(t, 4.45, 4.6, 6.0, 6.25);
    chips.forEach((g, i) => { const k = frac(t * 2.2 + i / 12), a = -0.35 + 0.95 * ((i * 5) % 12) / 11, r = 0.62 + 0.7 * k; g.position.set(r * cos(a), 0.92 + r * sin(a) - 0.35 * k * k, 0.35); g.rotation.z = a - 0.8 * k; show(g, cut * (1 - S(0.7, 1, k))); });
    const check = -env(t, 2.4, 2.65, 2.9, 3.1) + env(t, 3.1, 3.35, 3.65, 3.9);
    head.rotation.y = -PI * flip + 0.9 * check;
    le.scale.y = blink(t, 1.1, 5.4, 8.6) * (1 - 0.45 * env(t, 4.5, 4.7, 6.0, 6.2)); le.userData.look(0.7 * check + 0.4 * walk * (t < 5 ? 1 : -1), 0);
  } };
}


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
  const spark = flatg(G); star(spark, '#fff36a', 1, 0, 0, 4, 0.14); star(spark, '#ffffff', 0.45, 0, 0, 4, 0.14).position.z = 0.09;
  const done = flatg(G); tick(done, '#6fe05c', 1); 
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
    { // the spark: from the tail, one part every 0.3 s, then onto the head
      const k = min(N, max(0, (t - 1.0) / 0.3)), i = floor(k), f = k - i, seat = (n) => { const s = n < N ? segs[N - 1 - n].g.position : H.position; return [s.x, s.y + (n < N ? 0.34 : 0.55), s.z]; };
      const a = seat(i), b = seat(min(N, i + 1)), q = L3(a, b, S(0, 1, f)); q[1] += 0.3 * sin(PI * f);
      spark.position.set(...q); spark.children[0].rotation.z = spark.children[1].rotation.z = -TAU * k / 4; show(spark, env(t, 0.75, 1.0, 4.55, 4.75) * 0.55);
      done.position.set(H.position.x, H.position.y + 0.84, H.position.z); show(done, pop(4.65, 6.9, t, 0.25) * 0.65); }
    eyes.forEach((e) => { e.scale.y = blink(t, 0.6, 3.9, 8.1) * (1 - 0.6 * joy); });
  } };
}


function walker(t, start, steps, high) {
  const f = [start, start], up = [0, 0];
  for (const [i, a, b, to] of steps) { if (t <= a) continue; const k = S(a, b, t); up[i] += high * sin(PI * min(1, max(0, (t - a) / (b - a)))); f[i] = L(f[i], to, k); }
  return { f, up, x: (f[0] + f[1]) / 2 };
}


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
  const tag = free(grp(C)); add(tag, new THREE.CylinderGeometry(0.13, 0.13, 0.19, 18), TAG, 0, 0, 0);
  const pod = grp(tag, 0, 0, 0.125); bx(pod, '#3a2c50', 0.13, 0.13, 0.07, 0, 0, 0); const lampOff = ball(pod, '#8a7aa8', 0.045, 0, 0, 0.045), lampOn = ball(pod, '#fff36a', 0.075, 0, 0, 0.05);
  const sig = flatg(G), arcs = [0.24, 0.38].map((r) => { const q = add(sig, new THREE.TorusGeometry(r, 0.035, 6, 18, PI * 0.45), '#fff36a', 0, 0, 0); q.rotation.z = -PI * 0.3; return q; });
  const why = bang(flatg(G), '#ffe14a', 1);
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
      if (i) { tag.position.set(...L3(knee, foot, 0.46)); tag.quaternion.setFromUnitVectors(UP, VA.set(...knee).sub(VB.set(...foot)).normalize()); }
    });
    // the neck: upright and proud, or bent right down to the ring
    const hp = L3([0.66, 0.82, 0], [0.56, 0.12, 0.18], look);
    hp[0] += 0.08 * sin(TAU * t * 0.9) * env(t, 0.2, 0.5, 1.7, 2.1); hp[1] += 0.1 * shrug;
    H.position.set(...hp); H.rotation.z = -0.55 * look + 0.2 * shrug; H.rotation.y = -0.2 * look;
    const P0 = [0.36, 0.1, 0], P1 = L3([0.72, 0.25, 0], [0.85, 0.35, 0.06], look), P2 = L3([0.45, 0.62, 0], [0.75, 0.34, 0.14], look);
    neck.forEach((n, i) => { const f = i / 11, q = 1 - f; n.position.set(...[0, 1, 2].map((k) => q * q * q * P0[k] + 3 * q * q * f * P1[k] + 3 * q * f * f * P2[k] + f * f * f * hp[k])); n.scale.setScalar(1.2 - 0.35 * f); });
    eyes.forEach((e) => { e.scale.y = blink(t, 1.2, 3.7, 4.0, 7.7) * (1 + 0.35 * env(t, 3.2, 3.4, 4.8, 5.1)); });
    const found = env(t, 2.9, 3.1, 4.8, 5.0), ph = frac((t - 2.9) / 0.7), beat = found * S(0, 0.2, ph) * (1 - S(0.65, 0.95, ph));
    show(lampOn, beat);
    sig.position.set(C.position.x + tag.position.x + 0.04, tag.position.y - 0.02, 0.3); arcs.forEach((q, i) => { show(q, beat * S(0.1 * i, 0.1 * i + 0.25, ph)); });
    why.parent.position.set(C.position.x + 1.05, 1.95, 0.2); show(why, pop(0.3, 0.485, u) * 0.75);
  } };
}


sketch('tagged-stork-ring-1--sign', stork, 1.45, 1.05, 0, 7);
sketch('b6-r1-key-ring-1--sign', tops, 1.4, 0.9, 0, 7);
sketch('b6-r1-knocker-ring-1--sign', knocker, 1.4, 1.1, 0, 7);
sketch('b6-ept-drawers-ept--sign', drawers, 1.3, 1.1, 0, 7);
sketch('b6-ept-screen-ept--sign', screen, 1.52, 1.3, 0, 7);
sketch('centipede-ept--sign', millipede, 1.2, 0.55, 0, 7);
sketch('cow-ept--sign', cowSign, 1.4, 0.8, 0, 7);
