// Set f3: quicker versions. One beat each, on a short loop. Times inside tick() are in seconds.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, zed, star, show, burst, outline } from '../lib/signs.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);

const mix = (a, b, k) => a + (b - a) * k;
const mix3 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));            // eases up a..b, down c..d
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // one soft bump
const kf = (u, keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], S(keys[i - 1][0], keys[i][0], u)); return keys[keys.length - 1][1]; };
const frac = (v) => v - floor(v);
const loose = (o) => { o.userData.detached = true; return o; };
function bone(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c); o.set = (a, b) => { const A = V(...a), d = V(...b).sub(A), l = max(1e-3, d.length()); o.scale.set(1, l, 1); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; return o; }
function limb(p, c, r, len, foot = [1.5, 0.75, 1.1]) {
  const a = bone(p, c, r, r * 0.85), b = bone(p, c, r * 0.85, r * 0.7), h = ball(p, c, r, 0, 0, 0), k = ball(p, c, r * 0.9, 0, 0, 0), f = ball(p, c, r * 1.1, 0, 0, 0, ...foot);
  const L = { meshes: [a, b, h, k, f], foot: f, set(H, F, bend) { const d = V(...F).sub(V(...H)), l = d.length(), mid = V(...H).addScaledVector(d, 0.5), n = V(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); a.set(H, K); b.set(K, F); h.position.set(...H); k.position.set(...K); f.position.set(...F); } };
  return L;
}
const world = (o, q) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(...q)).toArray(); };
function eye(p, x, y, z, r = 0.08) { const g = grp(p, x, y, z), s = z < 0 ? -1 : 1; ball(g, '#fff8e0', r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.55, 0.005, s * r * 0.5); return g; }
// a stage turned to the viewer: x runs across the picture
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
// eases in with a small overshoot
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; };

// ---- pack rat: box after box goes into the sack, nothing ever comes out, and it bursts
function rat() {
  const O = new THREE.Group(), G = grp(O, 0.18, 0, 0), a = '#a9a4b8', p = '#f29cb0', SACK = '#d9a441', HEM = '#a8602e', T = 3.4, BANG = 2.42, AT = [0.1, 0.62, 1.14, 1.66];
  const R = grp(G); ball(R, a, 0.27, 0, 0, 0, 1.35, 0.95, 0.85); ball(R, '#e9e3ee', 0.2, 0.05, -0.08, 0, 1.3, 0.8, 0.9);
  const neck = bone(R, a, 0.19, 0.14), H = grp(R); ball(H, a, 0.19, 0, 0, 0, 1.15, 1, 0.95); add(H, new THREE.ConeGeometry(0.13, 0.28, 10), a, 0.24, -0.04, 0).rotation.z = -PI / 2; ball(H, p, 0.058, 0.39, -0.04, 0);
  const eyes = [], ears = []; for (const s of [-1, 1]) { const e = grp(H, -0.06, 0.15, s * 0.14); ball(e, a, 0.16, 0, 0.05, 0, 0.45, 1, 1); ball(e, p, 0.105, 0.052, 0.05, 0, 0.4, 1, 1); ears.push(e); eyes.push(eye(H, 0.11, 0.055, s * 0.145, 0.07)); }
  const legs = [[0.22, 1], [0.22, -1], [-0.22, 1], [-0.22, -1]].map(([x, s]) => ({ x, s, l: limb(G, p, 0.055, 0.36) }));
  const tseg = [...Array(9)].map(() => bone(G, p, 0.045)), tj = [...Array(10)].map(() => ball(G, p, 0.045, 0, 0, 0));
  // the sack: open at the top, so what it holds is always in sight
  const Sk = grp(G), bag = grp(Sk); ball(bag, SACK, 0.4, 0, 0, 0, 1, 0.95, 1); ball(bag, SACK, 0.36, 0, -0.13, 0, 1.22, 0.68, 1.15); add(bag, new THREE.CylinderGeometry(0.33, 0.2, 0.2, 9, 1, true), '#e8bd62', 0, 0.44, 0); add(bag, new THREE.TorusGeometry(0.22, 0.035, 6, 20), HEM, 0, 0.35, 0).rotation.x = PI / 2;
  const lumps = [[0.24, -0.02, 0.24, 0.4], [-0.27, 0.06, 0.18, 1.1], [0.02, 0.17, 0.27, 0.7], [-0.1, -0.12, 0.33, 0.2]].map(([x, y, z, q]) => { const o = bx(bag, SACK, 0.22, 0.22, 0.22, x, y, z); o.rotation.set(q, q * 2, 0.4 + q); return o; }); const patch = grp(bag); patch.rotation.y = 0.5; bx(patch, HEM, 0.18, 0.15, 0.05, 0.16, -0.2, 0.41);
  const rope = bone(G, PALE, 0.032);
  const loot = ['#e0453f', '#3fb6e0', '#6cc06a', '#c06be0'].map((c) => { const j = loose(grp(G)); bx(j, c, 0.26, 0.26, 0.26, 0, 0, 0); bx(j, '#fff4d8', 0.27, 0.06, 0.27, 0, 0, 0); return j; });
  const SLOT = [[-0.13, 0.54, 0.05], [0.14, 0.55, 0.06], [-0.07, 0.73, 0.0], [0.12, 0.75, 0.03]];
  const F = face(G, -0.85, 0.85, 0.5), flash = grp(F); star(flash, '#ffe14a', 1.7, 0, 0, 9, 0.3); star(flash, '#fff8dc', 1.0, 0, 0, 9, 0.3).position.z = 0.1;
  const scraps = burst(F, 9, (g, i) => outline(g, i % 3 ? SACK : HEM, [[-0.5, -0.3], [0.5, -0.4], [0.1, 0.5]], 0.3).rotation.z = i * 1.7, 0.95, 0.2);
  return { G: O, tick(u) {
    const t = u * T, b = t - BANG, fill = AT.reduce((n, q) => n + over(t, q + 0.36, q + 0.56), 0), gone = b >= 0 && t < 2.92, fresh = b >= 0 ? over(t, 2.92, 3.2) : 1;
    const strain = S(2.02, 2.25, t) * (1 - S(BANG, BANG + 0.06, t)), shake = strain * sin(t * TAU * 11), hop = b > 0 ? sin(PI * min(1, b / 0.42)) : 0, dazed = win(BANG, BANG + 0.05, 2.95, 3.15, t);
    const s = gone ? 0.001 : b >= 0 ? 0.7 * fresh : 0.7 + 0.24 * fill;
    let nod = 0, flick = 0; [...AT, AT[0] + T].forEach((q) => { nod += win(q - 0.12, q + 0.04, q + 0.05, q + 0.14, t); flick += hump(q + 0.08, q + 0.34, t); });
    R.position.set(0.32 + 0.14 * strain + 0.1 * dazed, 0.42 + 0.01 * sin(u * TAU * 6) + 0.34 * hop - 0.05 * strain, 0); R.rotation.z = -0.08 * nod + 0.1 * flick - 0.16 * strain - 0.2 * hop;
    const hd = [0.4 + 0.08 * nod - 0.06 * flick, 0.15 - 0.14 * nod + 0.07 * flick, 0]; H.position.set(...hd); H.rotation.z = -0.2 * nod + 0.45 * flick; neck.set([0.18, 0.03, 0], hd);
    eyes.forEach((e) => { e.scale.setScalar(1 - 0.35 * strain + 0.4 * dazed); }); ears.forEach((e) => { e.rotation.z = 0.5 * strain - 0.6 * hop + 0.25 * flick; });
    legs.forEach(({ x, s: sd, l }) => { const hip = world(R, [x, -0.13, sd * 0.17]); l.set(hip, [0.32 + x + 0.04 + (x > 0 ? 0.1 : -0.12) * strain + 0.1 * dazed + 0.05 * strain * sin(t * TAU * 7 + (x * sd > 0 ? 0 : PI)) + (x > 0 ? 0.14 : -0.14) * hop, 0.045 + 0.3 * hop, sd * 0.23], [x > 0 ? -1 : 1, 0, 0]); });
    const cx = -0.2 - 0.4 * s, cy = 0.38 * s; Sk.position.set(cx + 0.015 * shake, cy, 0); bag.scale.set(s * (1 + 0.03 * shake), s * (1 - 0.03 * shake), s * (1 + 0.03 * shake)); lumps.forEach((o, i) => show(o, b < 0 ? over(t, AT[i] + 0.36, AT[i] + 0.56) : 0)); Sk.visible = rope.visible = !gone && s > 0.1;
    if (rope.visible) rope.set([Sk.position.x + 0.22 * s, cy + 0.35 * s, 0], world(R, [0.02, 0.2, 0]));
    const base = world(R, [-0.3, -0.04, 0]), side = 0.42 * max(0.7, 0.7 + 0.24 * (b < 0 ? fill : 4 * (1 - S(2.6, 3.2, t)))) + 0.08, pts = [...Array(10)].map((_, i) => { const f = i / 9; return [base[0] - 0.95 * f, max(0.05, mix(base[1], 0.05, min(1, f * 2.2))) + 0.25 * max(0, f - 0.6), side * min(1, f * 2.6) + 0.05 * f * sin(u * TAU * 3 - f * 3)]; });
    pts.forEach((q, i) => { tj[i].position.set(...q); if (i) tseg[i - 1].set(pts[i - 1], q); });
    loot.forEach((j, i) => { let q = t - AT[i]; if (q > 2.95 && i === 0) q -= T; // rolls up to the nose, is flicked over the back, stays on the pile
      const nose = [1.0, 0.24, 0], top = [Sk.position.x + SLOT[i][0] * s, cy + SLOT[i][1] * s, SLOT[i][2] * s]; let pos, sc = 1, rz = 0;
      if (b >= 0 && q > 0) { const k = min(1, b / 0.6), s1 = 1.66, x0 = -0.2 - 0.4 * s1 + SLOT[i][0] * s1, y0 = 0.38 * s1 + SLOT[i][1] * s1, e = 1 - (1 - k) ** 2; pos = [x0 + [-0.6, 0.4, -0.25, 0.85][i] * e, y0 + [0.2, 0.42, 0.4, 0.25][i] * e - 1.1 * k * k, 0.3]; sc = 1 - S(0.65, 1, k); rz = (i % 2 ? -1 : 1) * 4 * k; }
      else if (q < 0.05) { const k = S(-0.38, 0.05, q); pos = [mix(1.62, nose[0], k), 0.13 + 0.08 * Math.abs(sin(k * PI * 2)), 0]; pos[1] = mix(pos[1], nose[1], S(0.7, 1, k)); sc = S(-0.38, -0.25, q); rz = PI * (1 - k); }
      else if (q < 0.4) { const k = (q - 0.05) / 0.35; pos = mix3(nose, top, k); pos[1] += 0.85 * sin(PI * k); rz = TAU * k; }
      else { pos = top; rz = [0.2, -0.25, 0.1, 0.35][i]; }
      j.position.set(...pos); show(j, sc); j.rotation.z = rz; });
    show(flash, b > 0 && b < 0.26 ? (0.7 + 0.3 * S(0, 0.05, b)) * (1 - S(0.14, 0.26, b)) : 0); scraps(b > 0 ? 0.25 + b / 0.75 : 0);
  } };
}
sketch('pack-rat-runtime--quick', rat, 1.42, 0.98, 0, 3.4);

// ---- three toy drummers, one wind-up key: a second each
function oneKey() {
  const { G, R } = stage(), BRASS = '#f2bc3c', DARK = '#9a6a1e', TIN = ['#d9482f', '#3a86c8', '#43a86a'], XS = [-1.0, 0, 1.0], TOP = 1.0;
  const D = XS.map((x, i) => { const g = loose(grp(R, x, 0, 0)), body = grp(g);
    rod(body, TIN[i], [0, 0.1, 0], [0, 0.92, 0], 0.27); rod(body, PALE, [0, 0.86, 0], [0, 0.94, 0], 0.295); ball(body, TIN[i], 0.24, 0, 0.93, 0, 1, 0.42, 1);
    for (const s of [-1, 1]) ball(body, INK, 0.12, s * 0.14, 0.05, 0.08, 1.1, 0.55, 1.4);
    const eyes = [-1, 1].map((s) => { const e = grp(body, s * 0.115, 0.7, 0.25); ball(e, PALE, 0.1, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, 0.055, 0, 0, 0.045, 1, 1, 0.6); return { e, q }; });
    const drum = grp(body, 0, 0.3, 0.42); drum.rotation.x = 0.22; rod(drum, TIN[i], [0, -0.13, 0], [0, 0.12, 0], 0.25); rod(drum, '#f3e3bd', [0, 0.1, 0], [0, 0.145, 0], 0.235); for (const y of [-0.12, 0.1]) add(drum, new THREE.TorusGeometry(0.25, 0.03, 6, 20), BRASS, 0, y, 0).rotation.x = PI / 2;
    const arms = [-1, 1].map((s) => ({ s, arm: bone(body, PALE, 0.04), stick: bone(body, '#a5673a', 0.03), fist: ball(body, PALE, 0.06, 0, 0, 0), tip: ball(body, '#ffffff', 0.055, 0, 0, 0) }));
    return { g, body, eyes, arms }; });
  const K = loose(grp(R)), spin = grp(K); rod(spin, BRASS, [0, -0.02, 0], [0, 0.26, 0], 0.055); for (const s of [-1, 1]) add(spin, new THREE.TorusGeometry(0.15, 0.058, 8, 24), BRASS, s * 0.175, 0.34, 0); ball(spin, DARK, 0.09, 0, 0.28, 0);
  return { G, tick(u) {
    const t = u * 3, i = floor(t) % 3, s = t - floor(t), nx = (i + 1) % 3, fly = S(0.72, 0.98, s), air = sin(PI * fly), far = i === 2;
    const on = D.map((_, k) => (k === i ? S(0, 0.08, s) * (1 - S(0.68, 0.78, s)) : 0));
    const at = mix(XS[i], XS[nx], fly);
    D.forEach((d, k) => { const w = on[k], beat = sin(s * TAU * 3);
      const dip = (k === i ? hump(-0.08, 0.14, s) : 0) + (k === nx ? hump(0.94, 1.16, s) : 0); d.body.scale.y = 1 - 0.09 * dip; d.body.rotation.z = 0.09 * w * sin(s * TAU * 3); d.g.position.y = 0.07 * w * Math.abs(sin(s * TAU * 3));
      d.dip = dip;
      d.arms.forEach(({ s: sd, arm, stick, fist, tip }) => { const up = max(0, beat * sd), sh = [sd * 0.26, 0.52, 0.06];
        const h = mix3([sd * 0.37, 0.33, 0.12], [sd * (0.33 + 0.06 * up), 0.5 + 0.2 * up, 0.32], w), e = mix3([sd * 0.42, 0.06, 0.2], [sd * (0.1 + 0.34 * up), 0.475 + 0.62 * up, 0.46], w);
        arm.set(sh, h); stick.set(h, e); fist.position.set(...h); tip.position.set(...e); });
      d.eyes.forEach(({ e, q }) => { q.position.x = max(-0.04, min(0.04, (at - XS[k]) * 0.06)) ; q.position.y = 0.04 * (1 - w); e.scale.y = 0.62 + 0.38 * w; });
    });
    const head = (k) => { const a = D[k].body.rotation.z, h = TOP * D[k].body.scale.y; return [XS[k] - sin(a) * h, D[k].g.position.y + cos(a) * h, 0]; };
    const p = mix3(head(i), head(nx), fly); K.position.set(p[0], p[1] + (far ? 0.42 : 0.36) * air, 0); K.rotation.z = D[i].body.rotation.z * (1 - fly) - 0.3 * sin(TAU * fly) * (far ? -1 : 1);
    spin.rotation.y = 0.75 * sin(t * TAU); spin.scale.y = 1 + 0.14 * air - 0.15 * D[i].dip * (1 - fly);
  } };
}
sketch('one-key-runtime--quick', oneKey, 1.28, 0.98, 0, 3);

// ---- moss back: the broom sweeps the new pebbles on one side, hops over the old sleeper, sweeps the other side
function mossBack() {
  const { G, R } = stage(), STONE = '#6d80ab', LIGHT = '#a9badb', MOSS = '#5fbf57', MOSS2 = '#9fe276';
  const Y = grp(R), B = grp(Y); Y.rotation.y = -1.22;
  ball(B, STONE, 0.56, 0, 0.36, 0, 1.0, 0.82, 1.16); ball(B, LIGHT, 0.3, 0.33, 0.33, 0, 0.9, 0.82, 1.25);
  for (const s of [-1, 1]) { tube(B, INK, [[0.56, 0.45, s * 0.09], [0.575, 0.39, s * 0.16], [0.51, 0.44, s * 0.25]], 0.028); for (const x of [0.32, -0.32]) ball(Y, LIGHT, 0.13, x, 0.08, s * 0.33, 1.25, 0.65, 1); }
  tube(B, INK, [[0.595, 0.29, -0.05], [0.605, 0.26, 0], [0.595, 0.29, 0.05]], 0.022);
  // years of moss: a cap that hangs over the edges, tufts and one flower
  ball(B, MOSS, 0.5, -0.08, 0.5, 0, 0.94, 0.72, 1.06); for (const [x, y, z, r] of [[0.24, 0.62, 0.22, 0.13], [0.27, 0.64, -0.12, 0.11], [0.02, 0.5, 0.5, 0.13], [-0.02, 0.5, -0.5, 0.13], [-0.4, 0.5, 0.28, 0.13], [-0.42, 0.5, -0.24, 0.13]]) ball(B, MOSS, r, x, y, z, 1, 1.2, 1);
  const tufts = [[0.05, 0.82, 0.26, 1], [-0.05, 0.84, -0.2, 1.15], [-0.3, 0.76, 0.05, 0.9]].map(([x, y, z, s]) => { const g = grp(B, x, y, z); g.scale.setScalar(s); for (const [dz, h] of [[-0.08, 0.14], [0, 0.22], [0.08, 0.15]]) rod(g, MOSS2, [0, -0.04, dz * 0.6], [0, h, dz * 1.6], 0.045, 0.015); return g; });
  { const g = tufts[1]; rod(g, MOSS2, [0.03, 0, 0], [0.05, 0.17, 0.02], 0.024); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ball(g, '#ff9ac0', 0.05, 0.06, 0.22 + 0.06 * sin(a), 0.02 + 0.06 * cos(a)); } ball(g, '#ffe27a', 0.04, 0.1, 0.22, 0.02); }
  const broom = loose(grp(R)), sway = grp(broom, 0, 0.62, 0), Q = grp(sway, 0, -0.62, 0);
  bx(Q, '#c23b32', 0.2, 0.12, 0.38, 0, 0.29, 0); for (let i = -3; i <= 3; i++) for (const z of [-0.12, 0, 0.12]) rod(Q, (i + (z > 0)) % 2 ? '#f2c94c' : '#d9a62e', [i * 0.028, 0.25, z], [i * 0.066, 0.02, z * 1.3], 0.036, 0.026); rod(Q, '#c98d52', [0, 0.32, 0], [0, 1.02, 0], 0.045); ball(Q, '#c98d52', 0.06, 0, 1.02, 0);
  const pebbles = [-1, 1].flatMap((sd) => [0, 1].map((n) => { const g = loose(grp(R)); ball(g, n ? LIGHT : STONE, 0.13, 0, 0, 0, 1.15, 0.8, 1); ball(g, '#c4d2ec', 0.05, -0.02, 0.07, 0.07); return { g, sd, n }; }));
  const F = grp(R), zs = [0, 1].map(() => { const g = face(F, 0, 0, 0, 0); g.rotation.set(-0.3, 0, 0); zed(g, '#cfe3ff', 0.3); return g; });
  return { G, tick(u) {
    const T = 3.6, t = u * T, half = floor(t / 1.8) % 2, q = t - half * 1.8, sd = half ? 1 : -1; // q: 0 lands, .15-.95 two strokes, 1.1-1.75 over it goes
    const k = S(1.12, 1.76, q), air = sin(PI * k), stroke = q > 0.1 && q < 1.0 ? sin((q - 0.1) / 0.45 * TAU) : 0, crouch = hump(0.94, 1.2, q) + hump(1.72, 1.86, q) + (q < 0.1 ? hump(-0.08, 0.06, q) : 0);
    broom.position.set(mix(sd, -sd, k) * 0.96, 1.32 * Math.pow(max(0, air), 0.7), 0.1);
    sway.rotation.z = sd * (stroke > 0 ? 0.42 : 0.18) * stroke + sd * 0.35 * sin(TAU * k) ; sway.scale.y = 1 - 0.12 * crouch + 0.08 * air; sway.position.y = 0.62 * sway.scale.y;
    const br = sin(u * TAU * 2);
    B.scale.set(1 - 0.01 * br, 1 + 0.03 * br, 1 - 0.01 * br); tufts.forEach((g, i) => { g.rotation.x = 0.3 * air * sin(t * 14 + i) + 0.05 * sin(u * TAU * 2 + i); });
    pebbles.forEach(({ g, sd: side, n }) => { // each side: swept one after the other, two new ones drop in while the broom is on the other side
      let w = t - (side > 0 ? 1.8 : 0); if (w < 0) w += T; const hit = 0.21 + 0.45 * n, home = [side * (n ? 1.1 : 1.3), 0.1, n ? 0.3 : 0.02];
      let pos = home, sc = 1, rz = 0; const back = 2.2 + 0.28 * n, d = (w - hit) / 0.42;
      if (d > 0 && w < back) { const e = min(1, d); pos = [home[0] + side * 0.26 * e, home[1] + 0.75 * sin(PI * 0.62 * e), home[2]]; sc = 1 - S(0.45, 1, e); rz = -side * 5 * e; }
      else if (w >= back) { const f = min(1, (w - back) / 0.3), h = f < 0.62 ? 1 - (f / 0.62) ** 2 : 0.13 * sin(PI * (f - 0.62) / 0.38); pos = [home[0], home[1] + 0.8 * h, home[2]]; sc = S(0, 0.3, f); }
      g.position.set(...pos); show(g, sc); g.rotation.z = rz; });
    zs.forEach((g, i) => { const f = (u * 2 + i * 0.5) % 1; g.position.set(0.52 + 0.3 * f, 0.92 + 0.62 * f, 0.62); show(g, sin(PI * f) ** 0.5 * (0.6 + 0.5 * f)); });
  } };
}
sketch('moss-back-runtime--quick', mossBack, 1.4, 1.02, 0, 3.6);

// ---- container crab: a crab with a shipping container for a shell. It scuttles sideways, stops, snips, scuttles back
function containerCrab() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.27; R.position.x = 0.06; const X = loose(grp(R)); // the whole crab slides; the feet are set apart from it
  const A = '#3f7fc0', D = '#2f639c', E = '#234a78', C1 = '#e0527a', C2 = '#a8325a', C3 = '#ff9db4', L = 1.7, y0 = 0.42, y1 = 1.24, zb = -0.6, zf = 0.24;
  // the shell: corrugated sides, corner posts, doors with locking bars at one end, and a way in at the front that the crab looks out of
  const Sh = grp(X), ym = (y0 + y1) / 2, h = y1 - y0, zm = (zb + zf) / 2, dz = zf - zb; bx(Sh, D, L, h, dz, 0, ym, zm);
  for (let k = 0; k < 11; k++) { const x = -0.7 + k * 0.14; bx(Sh, A, 0.08, h - 0.1, 0.05, x, ym, zf); bx(Sh, A, 0.08, 0.04, dz - 0.1, x, y1, zm); bx(Sh, A, 0.08, h - 0.1, 0.05, x, ym, zb); }
  for (const x of [-L / 2, L / 2]) for (const z of [zb, zf]) bx(Sh, E, 0.1, h + 0.05, 0.1, x, ym, z); for (const y of [y0, y1]) { for (const z of [zb, zf]) bx(Sh, E, L, 0.08, 0.09, 0, y, z); for (const x of [-L / 2, L / 2]) bx(Sh, E, 0.09, 0.08, dz, x, y, zm); }
  for (const sx of [-1, 1]) { bx(Sh, A, 0.04, h - 0.1, dz - 0.1, sx * L / 2, ym, zm); for (const z of [-0.42, -0.27, -0.09, 0.06]) rod(Sh, '#e8e4da', [sx * (L / 2 + 0.035), y0 + 0.08, z], [sx * (L / 2 + 0.035), y1 - 0.08, z], 0.02); }
  bx(Sh, INK, 0.98, 0.5, 0.03, 0, y0 + 0.26, zf + 0.025); bx(Sh, '#fff4dc', 0.3, 0.13, 0.03, -0.6, y1 - 0.17, zf + 0.025);
  // the crab: a wide body, eyes on stalks, two big claws held up, three legs a side
  const B = grp(X, 0, 0.42, 0.42); ball(B, C1, 0.4, 0, 0, 0, 1.12, 0.62, 0.72); ball(B, C3, 0.3, 0, -0.07, 0.1, 1.1, 0.52, 0.72); tube(B, INK, [[-0.09, 0.0, 0.31], [0, -0.04, 0.325], [0.09, 0.0, 0.31]], 0.018);
  const eyes = [-1, 1].map((s) => { const g = grp(B, s * 0.15, 0.17, 0.08); rod(g, C1, [0, 0, 0], [s * 0.03, 0.27, 0.02], 0.045); const w = grp(g, s * 0.035, 0.35, 0.03); ball(w, PALE, 0.13, 0, 0, 0); return { g, w, q: ball(w, INK, 0.07, 0, 0, 0.085) }; });
  const jaw = (p, s, w) => { const g = grp(p), sh = new THREE.Shape(); sh.moveTo(0, -0.24); sh.bezierCurveTo(s * w * 1.5, -0.2, s * w * 1.45, 0.3, s * 0.05, 0.46); sh.bezierCurveTo(s * w * 0.62, 0.28, s * w * 0.55, 0.12, 0, 0.0); const q = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false, curveSegments: 14 }); q.translate(0, 0, -0.08); add(g, q, C3); return g; };
  const claws = [-1, 1].map((s) => { const a = bone(X, C2, 0.07, 0.065), b = bone(X, C2, 0.065, 0.06), e = ball(X, C2, 0.085, 0, 0, 0), h = grp(X); h.scale.setScalar(s < 0 ? 1.12 : 0.95); ball(h, C3, 0.1, 0, -0.16, 0); return { s, a, b, e, h, j: [jaw(h, s, 0.24), jaw(h, -s, 0.2)] }; });
  const legs = [-1, 1].flatMap((s) => [0, 1, 2].map((i) => ({ s, i, up: bone(R, C1, 0.06, 0.055), lo: bone(R, C1, 0.055, 0.022), knee: ball(R, C1, 0.062, 0, 0, 0) })));
  const SPAN = 0.4, ST = 0.2;
  return { G, tick(u) {
    const t = u * 3.2, go = S(0, 1.3, t) - S(1.6, 2.9, t), x = -SPAN / 2 + SPAN * go, moving = win(0, 0.2, 1.1, 1.3, t) + win(1.6, 1.8, 2.7, 2.9, t);
    const snip = hump(1.28, 1.42, t) + hump(1.44, 1.58, t) + hump(2.88, 3.02, t) + hump(3.04, 3.18, t), cheer = win(1.2, 1.32, 1.5, 1.66, t) + win(2.8, 2.92, 3.06, 3.2, t), bob = 0.03 * Math.abs(sin(go * PI * 4)), dir = kf(t, [[0, 0.4], [0.15, 1], [1.2, 1], [1.7, -1], [2.8, -1], [3.2, 0.4]]);
    X.position.set(x, bob - 0.03 * cheer, 0); Sh.rotation.z = 0.035 * sin(go * PI * 4) - 0.02 * dir * moving; Sh.position.y = 0.012 * cheer;
    eyes.forEach(({ g, w, q }, i) => { g.rotation.z = -0.1 * dir * moving + 0.03 * sin(u * TAU * 3 + i); q.position.x = 0.02 + 0.03 * dir; w.scale.y = 1 - 0.9 * hump(0.62, 0.76, t); });
    claws.forEach(({ s, a, b, e, h, j }) => { const wave = 0.05 * sin(go * PI * 4 + s), sh = [s * 0.36, 0.42, 0.46], el = [s * 0.74, 0.36 + wave * 0.5, 0.56], hd = [s * 1.0 + (s > 0 ? 0.14 : 0), 0.68 + wave + 0.12 * cheer, 0.56];
      a.set(sh, el); b.set(el, [hd[0], hd[1] - 0.16, hd[2]]); e.position.set(...el); h.position.set(...hd); h.rotation.z = -s * 0.16; j.forEach((o, k) => { o.rotation.z = (k ? s : -s) * (0.16 + 0.14 * cheer - 0.27 * snip); }); });
    legs.forEach(({ s, i, up, lo, knee }) => { const off = ((i + (s > 0 ? 1 : 0)) % 2) * 0.5 + 0.25, p = x / ST + off, n = floor(p), f = p - n, fx = ST * (n + S(0.35, 0.95, f) - off), lift = 0.09 * sin(PI * S(0.35, 0.95, f)) * moving, z = [0.52, 0.3, 0.08][i];
      const hip = [x + s * 0.3, 0.36 + bob, z * 0.6 + 0.16], ft = [fx + s * [0.66, 0.8, 0.86][i], 0.02 + lift, z + 0.04], kn = [mix(hip[0], ft[0], 0.62) + s * 0.06, 0.33 + lift * 0.4, mix(hip[2], ft[2], 0.6)];
      up.set(hip, kn); lo.set(kn, ft); knee.position.set(...kn); });
  } };
}
sketch('hermit-container--quick', containerCrab, 1.36, 0.7, 0, 3.2);
