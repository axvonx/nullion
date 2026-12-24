// Set g1: the hahakigami, the spirit in an old broom. The broom's own bristles grow into his coat of straw; he draws the broom out through the top
// of his head, sweeps every fallen leaf up into the air, where they turn to light, then puts the broom back and is a broom again.
import { THREE, TAU, sin, cos, max, min, floor, S, W, H, grp, add, ball, INK, sketch } from '../lib/kit.js';
import { halo, over } from '../lib/fx.js';
const PI = Math.PI, T = 9.5, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], t)); return K.at(-1)[1]; };
const spring = (k) => S(0, 0.7, k) + 0.16 * sin(PI * clamp((k - 0.45) / 0.55)) ** 2; // arrives with one overshoot
const STRAW = ['#e2b65a', '#c9953c', '#f0cf7c'], DARK = '#6d4522', TWIG = '#a4572c', RED = '#d8432e', POLE = '#94bf5c', FACE = '#53331f';
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3();
const link = (p, c, taper = 0.5) => add(p, new THREE.CylinderGeometry(taper, 1, 1, 6), c);
const place = (o, a, b, r) => { A.set(...a); B.set(...b).sub(A); const n = max(1e-4, B.length()); o.position.copy(A).addScaledVector(B, 0.5); o.quaternion.setFromUnitVectors(UP, B.multiplyScalar(1 / n)); o.scale.set(r, n, r); };
const pol = (r, y, a) => [r * cos(a), y, r * sin(a)];

// ---- when things happen, in seconds
const WAKE = 1.55, GROW = [2.05, 3.0], DRAW = [3.0, 3.6], SWING = [3.55, 4.0], SPIN = [4.95, 6.65], BACK = [7.65, 8.05], SHEATH = [8.0, 8.35], FOLD = [8.2, 8.85];
const PHI0 = -1.3, PHI1 = 1.0; // the broom starts on the right of the picture and sweeps to the left, then twice right round
const phiAt = (t) => PHI0 + (PHI1 - PHI0) * S(4.0, 4.75, t) + 2 * TAU * S(SPIN[0], SPIN[1], t);
const faceAt = (t) => key(t, [[3.5, 0], [4.0, -0.62], [4.05, -0.62], [4.75, 0.42]]) - 0.12 * bump(t, 4.7, 5.05) + 2 * TAU * S(SPIN[0] + 0.03, SPIN[1] + 0.06, t) - 0.42 * S(6.9, 7.9, t);
const rate = (t) => (phiAt(t + 0.01) - phiAt(t - 0.01)) / 0.02;
// the leaves run with the broom, and run on by themselves when it stops
const DT = 1 / 240, FREE = []; { let a = PHI0, v = 0; for (let i = 0; i <= T / DT; i++) { const t = i * DT; v = max(rate(t), t > 5.6 ? v * (1 - 0.55 * DT) : 0); a = max(a + v * DT, phiAt(t)); FREE.push(a); } }
const freeAt = (t) => { const i = clamp(t / T) * (FREE.length - 1), f = floor(i); return L(FREE[f], FREE[min(FREE.length - 1, f + 1)], i - f); };

// the picture without anything that lies apart from him: his light is his own, the leaves get theirs later
const only = (c) => { const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, W, H), d = im.data, seen = new Uint8Array(W * H), todo = []; const go = (x, y) => { const i = y * W + x; if (x >= 0 && y >= 0 && x < W && y < H && !seen[i] && d[i * 4 + 3] && d[i * 4] + d[i * 4 + 1] > 24) { seen[i] = 1; todo.push(i); } }; for (let y = 60; y < 95; y++) go(W / 2, y);
  while (todo.length) { const i = todo.pop(), x = i % W, y = (i - x) / W; go(x + 1, y); go(x - 1, y); go(x, y + 1); go(x, y - 1); } const near = (i) => seen[i] || seen[i - 1] || seen[i + 1] || seen[i - W] || seen[i + W]; for (let i = 0; i < W * H; i++) if (!near(i)) d[i * 4 + 3] = 0; g.putImageData(im, 0, 0); return o; };
const LEAF = new THREE.ExtrudeGeometry(new THREE.Shape([[0, -0.75], [-0.1, -0.3], [-0.72, -0.42], [-0.55, -0.08], [-1, 0.3], [-0.45, 0.32], [-0.38, 0.62], [-0.18, 0.5], [0, 1.05], [0.18, 0.5], [0.38, 0.62], [0.45, 0.32], [1, 0.3], [0.55, -0.08], [0.72, -0.42], [0.1, -0.3]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.22, bevelEnabled: false }); LEAF.translate(0, 0, -0.11);
const LEN = 1.25; // the broom

function hahakigami() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = -0.75;
  const Y = grp(R), body = grp(Y);
  // the broom: one bamboo handle, a red cord, a bunch of twigs
  const Q = grp(R), pole = add(Q, new THREE.CylinderGeometry(0.045, 0.05, LEN - 0.3, 8), POLE, 0, 0.3 + (LEN - 0.3) / 2, 0); add(Q, new THREE.CylinderGeometry(0.054, 0.054, 0.035, 8), '#5f7d3c', 0, 0.9, 0); add(Q, new THREE.CylinderGeometry(0.1, 0.11, 0.08, 10), RED, 0, 0.42, 0);
  const twigs = Array.from({ length: 13 }, (_, i) => ({ o: link(Q, i % 3 ? TWIG : '#7c3d1f', 0.7), a: i / 12 * TAU, r: i ? 1 : 0 }));
  // the coat: every straw is a bristle of the broom first and a straw of the coat later. [height and width of the root, height and width of the tip]
  const coat = [];
  [[0.66, 0.5, 0.05, 0.84, 18], [1.0, 0.46, 0.38, 0.74, 18], [1.3, 0.36, 0.72, 0.62, 16], [1.52, 0.17, 1.1, 0.5, 14]].forEach(([y0, r0, y1, r1, n], j) => { for (let i = 0; i < n; i++) { const w = ((i * 7 + j * 3) % 5) / 4 - 0.5; coat.push({ o: link(body, STRAW[(i + j) % 3], 0.45), a: (i + (j % 2) / 2) / n * TAU, y0, r0, y1: y1 + 0.07 * w * (j ? 1 : 0.3), r1: r1 + 0.05 * w, late: j * 0.035 + 0.03 * w, t: 0.078, j }); } });
  // no straw hangs over the eye
  for (const s of coat) { let d = Math.abs(((s.a + PI) % TAU) - PI); s.front = s.j === 3 ? 1 - S(0.3, 0.75, d) : s.j === 2 ? 1 - S(0.35, 0.7, d) : 0; }
  const crest = Array.from({ length: 20 }, (_, i) => ({ o: link(body, STRAW[(i * 2) % 3], 0.35), a: i / 20 * TAU, i }));
  const core = ball(body, DARK, 1, 0, 0, 0), brow = ball(body, FACE, 1, 0, 0, 0), knot = add(body, new THREE.CylinderGeometry(0.95, 1, 1, 14), RED);
  const face = grp(body), white = ball(face, '#fff4cf', 1, 0, 0, 0, 0.55, 1, 1), iris = ball(face, '#f0a020', 0.66, 0.24, 0, 0, 0.6, 1, 1), pup = ball(face, INK, 0.4, 0.46, 0, 0, 0.6, 1, 1);
  const cover = ball(body, '#bd8850', 1, 0, 0, 0, 0.55, 1, 1), lid = add(body, new THREE.TorusGeometry(1, 0.2, 5, 14, PI), INK), beard = [-1, 1].flatMap((s) => [0, 1, 2].map((i) => ({ o: link(body, i % 2 ? '#fff0c4' : '#f4dfa4', 0.25), s, i })));
  const arms = [1, -1].map((s) => ({ s, up: link(R, FACE, 0.9), lo: link(R, FACE, 0.8), el: ball(R, FACE, 1, 0, 0, 0), hand: ball(R, FACE, 1, 0, 0, 0) }));
  // the leaves: where they come to rest, in the order the broom will reach them
  const REST = [[-0.72, 1.2], [-0.1, 1.1], [0.42, 1.22], [1.55, 1.18], [2.35, 1.3], [3.3, 1.2], [4.15, 1.22]], ORDER = [3, 0, 5, 2, 6, 1, 4];
  const leaves = REST.map(([a, r], i) => { const c = ['#ff5630', '#ffb02e', '#e0344e'][i % 3], o = add(R, LEAF, c); o.material = o.material.clone(); o.userData.detached = true; let t = 4; while (phiAt(t) + 0.3 + 0.1 * (i % 4) < a) t += DT; return { o, a, r, i, lead: 0.3 + 0.1 * (i % 4), took: t, start: -0.25 + 0.21 * ORDER[i], glow: 6.35 + 0.13 * i }; });
  const GOLD = new THREE.Color('#ffd75e');
  const V = new THREE.Vector3();
  const growth = (t, late = 0) => (t < 6 ? spring(clamp((t - GROW[0] - late) / (GROW[1] - GROW[0] - 0.2))) : 1 - S(FOLD[0] + 0.25 - late, FOLD[1] - late * 0.5, t));
  return { G, tick(u) {
    const t = (u % 1) * T, g = growth(t), phi = phiAt(t), psi = faceAt(t), w = clamp(rate(t) / 11), asleep = 1 - env(t, WAKE, WAKE + 0.15, FOLD[1] - 0.2, FOLD[1] + 0.05);
    // weight: a crouch before he grows, down to pull, down to sweep, and the broom rocks as it is put back
    const sq = 0.16 * bump(t, 1.88, 2.25) - 0.07 * bump(t, 2.2, 2.7) + 0.16 * env(t, 2.95, 3.15, 3.5, 3.75) - 0.05 * bump(t, 3.6, 3.95) + 0.05 * env(t, 4.0, 4.1, 4.6, 4.8) + 0.09 * bump(t, 4.7, 5.15) - 0.07 * env(t, 5.1, 5.5, 6.2, 6.6) + 0.08 * bump(t, 6.55, 6.85) + 0.15 * env(t, 7.7, 7.95, 8.2, 8.5) + 0.012 * sin(TAU * t / T * 6) * (1 - w);
    const rock = 0.1 * bump(t, 1.42, 1.62) - 0.07 * bump(t, 1.58, 1.8) + 0.1 * (t > 8.75 ? sin((t - 8.75) * 15) * Math.exp(-(t - 8.75) * 6.5) * S(8.75, 8.85, t) * (1 - S(9.3, 9.5, t)) : 0);
    const lean = 0.1 * env(t, 4.0, 4.15, 4.55, 4.8) - 0.1 * env(t, 6.75, 7.05, 7.4, 7.7);
    Y.rotation.y = -psi; body.scale.set(1 / Math.sqrt(1 - sq), 1 - sq, 1 / Math.sqrt(1 - sq)); body.rotation.set(rock, 0, -lean); Y.updateMatrix(); body.updateMatrix(); const M = Y.matrix.clone().multiply(body.matrix);
    const out = (p) => { V.set(...p).applyMatrix4(M); return V.toArray(); };
    // the coat
    for (const s of coat) { const k = growth(t, s.late), wave = 0.03 * sin(t * TAU * 2 / T * 5 + s.a * 3) * k, drag = 0.55 * w * (1 - s.j * 0.16), r1 = s.r1 + 0.2 * w * (1 - s.j * 0.2) + wave, y1 = s.y1 + 0.16 * w * (s.j < 2 ? 1 : 0.5) + 0.1 * s.front;
      place(s.o, L3(pol(0.07, 0.5, s.a), pol(s.r0, s.y0, s.a), k), L3(pol(0.37 - 0.06 * s.j, 0.035 + 0.02 * s.j, s.a), pol(r1, y1, s.a - drag + (s.front && s.j > 1 ? Math.sign(sin(s.a) || 1) * 0.35 * s.front : 0)), k), L(0.052, s.t, k)); }
    const part = env(t, 2.98, 3.2, 3.62, 3.95) + env(t, 7.62, 7.82, 8.15, 8.4); // the tuft opens like a flower to let the broom through
    for (const c of crest) { const k = growth(t, 0.2 + 0.015 * (c.i % 4)), sway = 0.05 * sin(t * TAU / T * 7 + c.a * 2) * k, fr2 = max(0, cos(c.a)), r = 0.52 + 0.08 * (c.i % 2) - 0.1 * fr2 + 0.14 * w + 0.16 * part; place(c.o, L3(pol(0.05, 0.46, c.a), pol(0.14, 1.44, c.a), k), L3(pol(0.12, 0.12, c.a), pol(r, 1.94 - 0.1 * (c.i % 2) - 0.12 * fr2 - 0.1 * w - 0.34 * part + sway, c.a - 0.5 * w), k), L(0.03, 0.052, k)); }
    const gc = min(growth(t, 0.12), g); core.position.set(0, L(0.27, 0.74, gc), 0); core.scale.set(L(0.18, 0.5, gc), L(0.24, 0.7, gc), L(0.18, 0.5, gc));
    knot.position.set(0, L(0.47, 1.47, growth(t, 0.12)), 0); knot.scale.set(L(0.11, 0.2, g), L(0.08, 0.11, g), L(0.11, 0.2, g));
    // the face: one eye, shut on the bristles, wide open in the straw
    const kf = growth(t, 0.06), fx = L(0.255, 0.5, kf), fy = L(0.27, 1.17, kf), fr = L(0.105, 0.2, kf);
    brow.position.set(L(0.15, 0.24, kf), fy, 0); brow.scale.set(L(0.08, 0.29, kf), L(0.09, 0.27, kf), L(0.09, 0.33, kf));
    const look = 0.4 * (bump(t, 1.72, 1.9) - bump(t, 1.86, 2.08)), pleased = env(t, 7.35, 7.5, 9, 9.4), blink = max(bump(t, 3.02, 3.16), bump(t, 4.76, 4.9)), wide = 0.16 * env(t, 2.3, 2.6, 2.9, 3.1) + 0.1 * env(t, 6.5, 6.7, 7.1, 7.3) + 0.45 * env(t, 1.55, 1.75, 2.05, 2.5);
    const open = clamp((1 - asleep) * (1 - pleased) * (1 - blink)) * (0.72 + 0.28 * S(1.95, 2.2, t));
    face.position.set(fx, fy, 0); face.rotation.z = L(-0.15, 0, kf); face.scale.set(fr * (1 + wide) * max(0.05, S(0, 0.25, open)), fr * (1 + wide) * max(0.05, open), fr * (1 + wide)); face.visible = open > 0.06;
    const upw = 0.3 * env(t, 6.6, 6.85, 7.2, 7.4) + 0.25 * env(t, 3.0, 3.15, 3.5, 3.7) - 0.25 * env(t, 4.0, 4.2, 4.6, 4.85), side = look + 0.28 * env(t, 4.0, 4.1, 4.6, 4.9) * L(-1, 1, S(4.0, 4.7, t));
    iris.position.set(0.24, upw * 0.7, side * 0.7); pup.position.set(0.44, upw, side);
    const lk = 1 - S(0.06, 0.3, open); lid.visible = lk > 0.03; cover.position.set(fx - 0.12 * fr, fy, 0); cover.scale.set(fr * 0.5, fr * 0.98, fr * 0.98); lid.position.set(fx + 0.42 * fr, fy + 0.2 * fr, 0); lid.rotation.set(PI, PI / 2, 0); lid.scale.set(fr * 0.72, fr * 0.46 * lk, fr * 0.5);
    beard.forEach((b) => { const k = growth(t, 0.16), r = [0.5, 0.99 - 0.02 * b.i, b.s * 0.03], tip = [0.62 - 0.05 * b.i, 0.98 - 0.13 * b.i + 0.05 * sin(t * TAU / T * 9 + b.i) - 0.05 * sq, b.s * (0.36 - 0.1 * b.i)]; place(b.o, L3([0.1, 0.3, 0], r, k), L3([0.12, 0.2, 0], tip, k), L(0.01, 0.052, k)); });
    // the broom: inside him, up and out through the crown, round to where he sweeps, and back
    const hold = t < 6 ? S(SWING[0], SWING[1], t) : 1 - S(BACK[0], BACK[1], t), pull = t < 6 ? S(DRAW[0] + 0.12, DRAW[1], t) : 1 - S(SHEATH[0], SHEATH[1], t);
    const y0 = L(L(0.03, 0.72, g) * (1 - sq * 0.5), 1.34, pull), lift = 0.05 * bump(t, 4.7, 5.0);
    const hr = 1.26 * S(0, 0.6, hold), hy = L(y0, 0.06 + lift, S(0.35, 1, hold)), tr = 0.68 * S(0, 0.75, hold), ty = L(y0 + LEN, 1.0, S(0.15, 1, hold));
    const head = pol(hr, hy, phi), top = pol(tr, ty, phi - 0.18 * hold); if (hold === 0) { const p = out([0, y0, 0]), q = out([0, y0 + 1, 0]); if (g < 0.5) { head.splice(0, 3, p[0], y0, p[2]); top.splice(0, 3, q[0], q[1], q[2]); } }
    A.set(...top).sub(B.set(...head)).normalize(); Q.position.set(...head); Q.quaternion.setFromUnitVectors(UP, A); const dir = A.clone(), along = (k) => [head[0] + dir.x * k, head[1] + dir.y * k, head[2] + dir.z * k];
    // twigs trail behind the broom where it brushes the floor
    const brush = hold * min(1, rate(t) / 3) * 0.16, back = new THREE.Vector3(sin(phi), 0, -cos(phi)).applyQuaternion(Q.quaternion.clone().invert());
    for (const q of twigs) { const r = q.r * L(0.13, 0.17, hold), x = cos(q.a) * r, z = sin(q.a) * r; place(q.o, [cos(q.a) * 0.05 * q.r, 0.42, sin(q.a) * 0.05 * q.r], [x + back.x * brush, 0.0, z + back.z * brush], 0.036); }
    // arms come out of the straw when there is something to hold
    const reach = t < 6 ? S(2.9, 3.12, t) : 1 - S(8.05, 8.3, t);
    for (const a of arms) { const sh = out(pol(0.36, 1.0, a.s * 1.2)), grip = along(L(a.s < 0 ? 1.06 : 0.76, a.s < 0 ? 1.0 : 0.66, hold)), hand = L3(sh, grip, reach), mid = L3(sh, hand, 0.5), rad = Math.hypot(mid[0], mid[2]) || 1, want = max(rad, L(0.2, 0.62, reach)), el = [mid[0] * want / rad, mid[1] - 0.05 * reach, mid[2] * want / rad];
      const vis = reach > 0.03; for (const o of [a.up, a.lo, a.el, a.hand]) o.visible = vis; if (!vis) continue; place(a.up, sh, el, 0.075); place(a.lo, el, hand, 0.06); a.el.position.set(...el); a.el.scale.setScalar(0.07); a.hand.position.set(...hand); a.hand.scale.setScalar(0.088); }
    // the leaves
    for (const f of leaves) { const s = t > T - 0.4 ? t - T : t, k = (s - f.start) / 0.85, on = k > 0 && t < f.glow + 0.75; f.o.visible = on || k > 0 && s < f.glow + 0.75; if (s > f.glow + 0.75) f.o.visible = false; if (!f.o.visible) continue;
      const fall = clamp(k), sw = (1 - fall) * sin(fall * 7 + f.i * 2), rise = S(5.35, 6.9 + 0.06 * f.i, s), run = S(5.2, 6.3, s), go = s > f.took - 0.08 ? S(f.took - 0.08, f.took + 0.1, s) : 0;
      const a = max(f.a, freeAt(max(0, s)) + f.lead + run * f.i * 0.8) + 0.3 * sw * (1 - go), r = L(f.r, 1.22 - 0.5 * S(0.55, 1, rise), max(go, 0)) + 0.1 * sw, y = 0.09 + 2.0 * (1 - fall) + go * (0.1 + 0.1 * Math.abs(sin(s * 9 + f.i * 2)) * (1 - rise)) + (1.75 + 0.07 * (f.i % 3)) * rise;
      f.o.position.set(...pol(r, y, a)); f.o.rotation.set(-(PI / 2 - 0.32) * L(1, 0.25, go) + 1.3 * sw + go * sin(s * 5 + f.i) * 0.5, 1.3 + go * 0.5 * sin(s * 4 + f.i), f.i * 1.3 + 3 * (1 - fall) + go * s * 4, 'YXZ');
      const li = S(f.glow - 0.35, f.glow + 0.1, s), end = 1 - S(f.glow + 0.3, f.glow + 0.75, s), born = S(0, 0.12, k); f.o.scale.setScalar(max(0.001, 0.2 * born * end * (1 + 0.2 * bump(s, f.glow - 0.2, f.glow + 0.3)))); f.o.material.emissive.copy(GOLD).multiplyScalar(li); }
  }, post(c, u) { const t = (u % 1) * T, up = 0.75 * env(t, 2.1, 2.5, 3.2, 3.8), k = max(up, 0.9 * env(t, 5.1, 5.9, 7.2, 7.9)); if (k < 0.02) return c; const glow = (q) => halo(halo(q, '#ffd766', 1, 2 * k), '#c98a2c', 2, 0.7 * k);
    return t < 4.5 ? over(glow(only(c)), c) : glow(c); } };
}
sketch('hahakigami-kernel-mm', hahakigami, 1.58, 1.06, 0, T);
