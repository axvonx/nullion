// Agent 6's proposals: bat, eels, centipede, barnacle, frog. Rough models and one motion each; every creature faces +x.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI;
// ---- shared parts
function eye(p, x, y, z, r, white = PALE) { const g = grp(p, x, y, z); ball(g, white, r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.62, 0, z > 0 ? r * 0.22 : -r * 0.22); ball(g, '#ffffff', r * 0.18, r * 1.14, r * 0.2, z > 0 ? r * 0.3 : -r * 0.3); return g; }
const glow = (p, c, r, x, y, z) => { const o = ball(p, c, r, x, y, z); o.material = new THREE.MeshBasicMaterial({ color: c }); return o; };

// timing: a smooth bell of half-width w round c, a window that eases in over [a, a+e] and out over [b-e, b], a blink
const bump = (u, c, w) => max(0, 1 - ((u - c) / w) ** 2) ** 2;
const win = (u, a, b, e = 0.04) => S(a, a + e, u) * (1 - S(b - e, b, u));
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => v + bump(u, c, 0.022), 0);
const lerp = (a, b, k) => a + (b - a) * k;
const tint = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide });
const mix = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
const clear = (g) => { for (const o of g.children) o.geometry?.dispose(); g.clear(); };
const flat = (o) => { o.userData.detached = true; return o; };
// things that come and go grow from nothing; while there is nothing of them they are also moved out of the picture, so no dot stays
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); if (k < 0.01) o.position.x = 90; };

// ---- bat: hangs wrapped in its wings, holding its copy of the data; a message passes, its ears snap round, it lets the old copy go
function batWing(p, s) {
  const REST = { A: [0.14, 0.24, -0.62], E: [0.12, 0.39, -0.42], W: [0.2, 0.31, -0.13], F1: [0.29, 0.0, -0.66], F2: [0.33, -0.01, -0.45], F3: [0.3, -0.01, -0.24], H: [0.1, 0.14, -0.07] };
  const OPEN = { A: [0, 0.18, -0.58], E: [-0.02, 0.52, -0.3], W: [0.02, 0.78, -0.46], F1: [0.05, 1.22, -0.82], F2: [0, 1.24, -0.28], F3: [-0.05, 0.9, 0.0], H: [-0.03, 0.12, -0.16] };
  const g = grp(p), skin = new THREE.BufferGeometry(); add(g, skin, '#6e3f63'); const bones = grp(g);
  return (o) => {
    const P = {}; for (const k in REST) { const q = REST[k].map((v, i) => v + (OPEN[k][i] - v) * o); P[k] = new THREE.Vector3(q[0], q[2], s * q[1]); }
    const scallop = (a, b) => P[a].clone().add(P[b]).multiplyScalar(0.5).lerp(P.W, 0.3 * max(0, o));
    const rim = [P.F1, scallop('F1', 'F2'), P.F2, scallop('F2', 'F3'), P.F3, scallop('F3', 'H'), P.H, P.A, P.E, P.F1];
    const v = []; for (let i = 0; i < rim.length - 1; i++) v.push(P.W, rim[i], rim[i + 1]);
    skin.setFromPoints(v); skin.computeVertexNormals();
    clear(bones); const up = (q) => [q.x + 0.025, q.y, q.z];
    for (const [a, b, r] of [['A', 'E', 0.045], ['E', 'W', 0.038], ['W', 'F1', 0.022], ['W', 'F2', 0.022], ['W', 'F3', 0.022]]) rod(bones, '#d995bd', up(P[a]), up(P[b]), r, r * 0.6);
    ball(bones, '#efe9d6', 0.04, ...up(P.W));
    const k = min(1, max(0, o)); rod(bones, '#d995bd', up(P.W), [lerp(0.45, P.W.x + 0.1, k), lerp(-0.42, P.W.y, k), lerp(s * 0.14, P.W.z + s * 0.06, k)], 0.03, 0.02); // the thumb that holds the copy
  };
}
function bat() {
  const G = new THREE.Group(), W = grp(G), a = '#c9864a', b = '#4a2742', p = '#f2a0b0', Y = '#ffd23f', MG = '#ff55ff'; W.rotation.y = 0.45;
  rod(W, '#3d6f78', [-1.35, 1.62, 0], [1.35, 1.62, 0], 0.1); for (const x of [-0.7, 0.7]) rod(W, '#8fbac0', [x - 0.04, 1.62, 0], [x + 0.04, 1.62, 0], 0.13);
  for (const x of [-1.38, 1.38]) { bx(W, '#56707c', 0.46, 0.66, 0.54, x, 1.84, 0); bx(W, '#8fbac0', 0.5, 0.07, 0.58, x, 2.19, 0); }
  // the waste bin the old copy goes into
  const bin = grp(W, -0.9, 0, 0.46); add(bin, new THREE.CylinderGeometry(0.33, 0.27, 0.56, 20, 1, true), '#8d93a6', 0, 0.28, 0); add(bin, new THREE.TorusGeometry(0.33, 0.04, 8, 24), '#c6cbdb', 0, 0.56, 0).rotation.x = PI / 2; add(bin, new THREE.CircleGeometry(0.27, 20), '#4a4f62', 0, 0.01, 0).rotation.x = -PI / 2;
  const B = grp(W, 0, 1.52, 0.02);
  for (const s of [-1, 1]) rod(B, b, [0, 0.03, s * 0.1], [0, -0.24, s * 0.12], 0.045);
  const chest = ball(B, a, 0.22, 0, -0.42, 0, 0.95, 1.25, 1);
  const wings = [-1, 1].map((s) => batWing(B, s));
  const H = grp(B, 0.1, -0.8, 0); ball(H, a, 0.24, 0, 0, 0);
  ball(H, '#dca878', 0.1, 0.19, 0.07, 0, 1, 0.8, 1.1); ball(H, INK, 0.035, 0.29, 0.07, 0);
  const eyes = [-1, 1].map((s) => eye(H, 0.18, -0.05, s * 0.12, 0.085));
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.02, -0.14, s * 0.14); const o = add(e, new THREE.ConeGeometry(0.14, 0.42, 14), a, 0, -0.18, 0); o.rotation.x = PI; o.scale.x = 0.6; const q = add(e, new THREE.ConeGeometry(0.09, 0.32, 12), p, 0.05, -0.16, 0); q.rotation.x = PI; q.scale.x = 0.5; return e; });
  // the two cards: the same shape and the same marks, only the colour says which version
  const card = () => { const g = flat(grp(W)), mat = tint(Y); bx(g, '#ffffff', 0.4, 0.4, 0.05, 0, 0, 0); bx(g, Y, 0.33, 0.33, 0.07, 0, 0, 0).material = mat; for (const y of [0.06, -0.06]) bx(g, '#3a2410', 0.2, 0.055, 0.09, 0, y, 0); return { g, mat }; };
  const mine = card(), news = card();
  const cross = grp(mine.g, 0, 0, 0.08); for (const s of [-1, 1]) rod(cross, '#e8283c', [-0.19, -0.19 * s, 0], [0.19, 0.19 * s, 0], 0.045);
  const clip = flat(grp(W)); add(clip, new THREE.TorusGeometry(0.13, 0.035, 8, 20), '#c6cbdb', 0, 1.62, 0).rotation.y = PI / 2; bx(clip, '#c6cbdb', 0.24, 0.05, 0.1, 0, 1.76, 0);
  const CHEST = [0, 1.08, 0.5];
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = (u * 2) % 1, old = half ? MG : Y, nw = half ? Y : MG;
    mine.mat.color.set(old); news.mat.color.set(nw);
    const come = S(0.06, 0.27, h), go = S(0.66, 0.9, h); clip.position.x = lerp(-1.38, 0, come) + 1.38 * go;
    const fwd = S(0.57, 0.64, h), down = S(0.62, 0.74, h); news.g.position.set(h < 0.57 ? clip.position.x : 0, lerp(1.97, CHEST[1], down), CHEST[2] * fwd); news.g.scale.setScalar(1 + 0.12 * bump(h, 0.3, 0.05) + 0.12 * bump(h, 0.76, 0.04));
    const kx = S(0.43, 0.58, h), ky = max(0, min(1, (h - 0.43) / 0.24)); mine.g.position.set(lerp(CHEST[0], -0.9, kx), CHEST[1] + 0.3 * sin(PI * min(1, ky * 2)) * (ky < 0.5 ? 1 : 0) - (CHEST[1] - 0.22) * max(0, (ky - 0.35) / 0.65) ** 2, lerp(CHEST[2], 0.46, kx)); mine.g.rotation.z = TAU * S(0.43, 0.66, h) * 0.5;
    cross.scale.setScalar(max(0.001, S(0.32, 0.38, h) * (1 + 0.3 * bump(h, 0.39, 0.04)))); cross.visible = cross.scale.x > 0.02;
    const hear = win(h, 0.14, 0.62, 0.07), open = 0.8 * (S(0.39, 0.46, h) * (1 - S(0.72, 0.82, h))) - 0.1 * bump(h, 0.37, 0.035);
    B.rotation.y = -PI / 2 + 0.05; B.rotation.z = 0.04 * sin(u * TAU * 4) * (1 - hear);
    chest.scale.set(0.95 + 0.04 * sin(u * TAU * 8), 1.25, 1 + 0.04 * sin(u * TAU * 8));
    const track = max(-1, min(1, (clip.position.x) / 0.8)) * hear;
    H.rotation.y = 0.45 * track - 0.35 * win(h, 0.43, 0.56); H.rotation.x = 0.12 * sin(u * TAU * 24) * win(h, 0.33, 0.42, 0.03); H.scale.setScalar(1 + 0.12 * bump(h, 0.22, 0.08));
    const wide = 0.4 * win(h, 0.16, 0.42), happy = win(h, 0.78, 0.95);
    eyes.forEach((e) => e.scale.set(1 + wide, (1 + wide) * blink(h, 0.04, 0.68) * (1 - 0.7 * happy), 1 + wide));
    ears.forEach((e, i) => { const s = i ? 1 : -1; e.rotation.x = -s * (0.75 - 0.5 * hear) + 0.08 * s * sin(u * TAU * 10) * (1 - hear); e.rotation.z = 0.5 * track; e.scale.setScalar(1 + 0.25 * win(h, 0.14, 0.34, 0.05)); });
    wings.forEach((w) => w(open));
  } };
}

// ---- eels: the same face and the same spots in both forms; a dark one and a pale one, always opposite
const EEL = { dark: ['#5b2f6e', '#f0b23c'], pale: ['#f6d77a', '#8a3f66'] };
// a smooth tapering body with a fin along its back and round a pointed tail, a long jawed head with gill slits
function eel(G, tone, r) {
  const [c, spot] = EEL[tone], fin = tone === 'dark' ? '#8a4aa8' : '#e8a640', N = 28, K = 10;
  const mk = (n, rows, col, close) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * rows * 3), 3)); const ix = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < rows - (close ? 0 : 1); j++) { const a = i * rows + j, b = i * rows + (j + 1) % rows; ix.push(a, a + rows, b, b, a + rows, b + rows); } geo.setIndex(ix); const o = add(G, geo, col); o.frustumCulled = false; return geo; };
  const body = mk(N, K, c, true), back = mk(N, 2, fin), belly = mk(N, 2, fin);
  const dots = [0.2, 0.38, 0.56, 0.72].map((t) => ({ t, o: [-1, 1].map((s) => ({ s, m: ball(G, spot, r * 0.3, 0, 0, 0) })) }));
  const head = grp(G); ball(head, c, r * 1.25, 0, 0, 0, 1.35, 1, 1);
  ball(head, c, r * 0.75, r * 1.45, r * 0.12, 0, 1.6, 0.65, 0.95); ball(head, c, r * 0.6, r * 1.2, -r * 0.82, 0, 1.55, 0.42, 0.9); ball(head, '#2a0f22', r * 0.6, r * 1.2, -r * 0.45, 0, 1.55, 0.35, 0.92);
  for (const s of [-1, 1]) { for (const x of [1.45, 1.85]) rod(head, '#ffffff', [r * x, -r * 0.22, s * r * 0.55], [r * x, -r * 0.6, s * r * 0.55], r * 0.11, 0.004); for (const k of [0, 1, 2]) tube(head, '#1c0a18', [[-r * (0.3 + k * 0.32), r * 0.5, s * r * 1.1], [-r * (0.5 + k * 0.32), 0, s * r * 1.22], [-r * (0.3 + k * 0.32), -r * 0.5, s * r * 1.1]], r * 0.06); }
  const eyes = [-1, 1].map((s) => { const g = grp(head, r * 0.55, r * 0.62, s * r * 0.95), o = grp(g), sh = grp(g); ball(o, '#ffffff', r * 0.62, 0, 0, 0); ball(o, INK, r * 0.34, r * 0.18, 0, s * r * 0.4); ball(o, '#ffffff', r * 0.1, r * 0.32, r * 0.14, s * r * 0.68);
    ball(sh, c, r * 0.64, 0, 0, 0); tube(sh, tone === 'dark' ? '#ffffff' : '#2a0f22', [[-r * 0.55, r * 0.08, s * r * 0.55], [0, -r * 0.22, s * r * 0.72], [r * 0.55, r * 0.08, s * r * 0.55]], r * 0.12);
    return (k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.3; sh.visible = k <= 0.3; }; });
  const update = (at, up, sc = 1) => {
    const P = [...Array(N)].map((_, i) => new THREE.Vector3(...at(i / (N - 1))));
    const fr = P.map((q, i) => { const T = P[max(0, i - 1)].clone().sub(P[min(N - 1, i + 1)]).normalize(), U = new THREE.Vector3(...up(i / (N - 1))); U.addScaledVector(T, -U.dot(T)).normalize(); return { T, U, Z: T.clone().cross(U) }; });
    const rad = (t) => r * sc * (1.05 - 0.8 * t * t);
    const A = body.attributes.position, F = back.attributes.position, L = belly.attributes.position, v = new THREE.Vector3();
    P.forEach((q, i) => { const t = i / (N - 1), R = rad(t), { U, Z } = fr[i];
      for (let j = 0; j < K; j++) { const a = j * TAU / K; v.copy(q).addScaledVector(U, R * cos(a)).addScaledVector(Z, R * sin(a) * 0.85); A.setXYZ(i * K + j, v.x, v.y, v.z); }
      const tail = S(0.62, 0.9, t) * (1 - S(0.9, 1, t) * 0.92), hb = r * sc * (0.85 * S(0.08, 0.3, t) * (1 - S(0.92, 1, t) * 0.9) + 0.75 * tail), hl = r * sc * (0.3 * S(0.45, 0.6, t) * (1 - S(0.92, 1, t) * 0.9) + 1.1 * tail);
      for (const [buf, h, sg] of [[F, hb, 1], [L, hl, -1]]) { v.copy(q).addScaledVector(U, sg * R * 0.7); buf.setXYZ(i * 2, v.x, v.y, v.z); v.copy(q).addScaledVector(U, sg * (R * 0.95 + h)); buf.setXYZ(i * 2 + 1, v.x, v.y, v.z); } });
    for (const g of [body, back, belly]) { g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }
    dots.forEach(({ t, o }) => { const i = Math.round(t * (N - 1)); o.forEach(({ s, m: q }) => { q.position.copy(P[i]).addScaledVector(fr[i].Z, s * rad(t) * 0.75); q.scale.setScalar(1.1 - 0.5 * t); }); });
    head.position.copy(P[0]); head.scale.setScalar(sc); head.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fr[0].T, fr[0].U, fr[0].Z));
  };
  return { head, eyes, update };
}
// bus fabric: exact mirror images with a gauge across their noses; a strike drops both by the same amount and the gauge does not change
function eelsLane() {
  const G = new THREE.Group(), W = grp(G), E = [eel(W, 'dark', 0.14), eel(W, 'pale', 0.14)], Y0 = 0.92, D = 0.43; W.rotation.y = 0.55;
  const gauge = flat(grp(W, 1.32, 0, 0)), GC = '#7dffb0';
  rod(gauge, GC, [0, -D + 0.08, 0], [0, D - 0.08, 0], 0.045); for (const s of [-1, 1]) { rod(gauge, GC, [0, s * (D - 0.14), 0], [0, s * D, 0], 0.11, 0.004); rod(gauge, GC, [-0.2, s * (D + 0.02), 0], [0.12, s * (D + 0.02), 0], 0.035); }
  const was = [-1, 1].map((s) => { const g = flat(grp(W, 1.32, Y0 + s * (D + 0.02), -0.05)); for (const x of [-0.17, 0, 0.17]) bx(g, '#aab2cc', 0.1, 0.04, 0.04, x, 0, 0); return g; });
  const tick = flat(grp(W, 1.32, 1.84, 0.1)); rod(tick, GC, [-0.19, 0.02, 0], [-0.05, -0.13, 0], 0.06); rod(tick, GC, [-0.05, -0.13, 0], [0.22, 0.18, 0], 0.06); ball(tick, GC, 0.06, -0.05, -0.13, 0);
  const bolt = flat(grp(W, -0.1, 2.3, 0.28)), pts = [[0.12, 0], [-0.16, -0.5], [0.12, -0.55], [-0.18, -1.15], [0.12, -1.2], [-0.08, -1.95]];
  for (let i = 0; i < 5; i++) { const q = rod(bolt, '#ffffff', [...pts[i], 0], [...pts[i + 1], 0], 0.1 - i * 0.013, 0.087 - i * 0.013); q.material = new THREE.MeshBasicMaterial({ color: i % 2 ? '#fff7a0' : '#ffffff' }); }
  const bubbles = [...Array(6)].map((_, i) => flat(ball(W, '#6fb8c4', 0.035 + 0.012 * (i % 3), 0, [1.86, 0.08, 1.95, 0.02, 1.8, 0.12][i], -0.2)));
  return { G, tick(u) {
    const drop = S(0.45, 0.52, u) * (1 - S(0.74, 0.9, u)), shake = bump(u, 0.53, 0.09), jolt = -0.45 * drop - 0.1 * bump(u, 0.54, 0.035) + 0.05 * sin(u * TAU * 30) * shake;
    bolt.position.y = 2.3 - 0.45 * S(0.45, 0.52, u); const zk = win(u, 0.38, 0.6, 0.05); bolt.scale.set(max(0.001, zk), max(0.001, S(0.38, 0.45, u) * (1 - S(0.55, 0.6, u))), 1); bolt.position.x = zk < 0.01 ? 90 : -0.1;
    E.forEach((e, j) => { const s = j ? -1 : 1;
      e.update((t) => [0.82 - 1.95 * t, Y0 + jolt + s * (D + 0.2 * sin(t * 8.5 - u * TAU * 5) * S(0, 0.4, t)), 0], () => [0, s, 0]);
      // the lower one is the reflection of the upper one, head and all
      const shut = win(u, 0.47, 0.68, 0.04); e.eyes.forEach((q) => q((1 - shut) * blink(u, 0.2, 0.93))); });
    was.forEach((g) => { const k = S(0.1, 0.3, drop); g.scale.setScalar(max(0.001, k)); g.position.x = k < 0.02 ? 90 : 1.32; });
    gauge.position.y = Y0 + jolt; const show = win(u, 0.6, 0.86, 0.05); tick.scale.setScalar(max(0.001, show * (1 + 0.3 * bump(u, 0.65, 0.04)))); tick.position.x = show < 0.02 ? 90 : 1.32;
    bubbles.forEach((b, i) => { const x = -1.3 + (((i * 0.44 - u * 2.64 * 2) % 2.64) + 2.64) % 2.64; b.position.x = x; size(b, S(-1.3, -1.05, x) * (1 - S(1.0, 1.25, x))); });
  } };
}
// cmos: in an upright wheel; it winds up and flips, so the one on top wakes and the one below shuts its eyes; then back
function eelsRing() {
  const G = new THREE.Group(), W0 = grp(G, 0, 0.74, 0), E = [eel(W0, 'dark', 0.15), eel(W0, 'pale', 0.15)]; W0.rotation.y = 0.55;
  flat(add(G, new THREE.CylinderGeometry(0.66, 0.66, 0.02, 28), '#2c2148', 0, -0.24, 0));
  return { G, tick(u) {
    const flip = (a) => S(a, a + 0.18, u), spin = PI * (flip(0.18) + flip(0.68)) - 0.4 * (bump(u, 0.16, 0.08) + bump(u, 0.66, 0.08)) + 0.22 * (bump(u, 0.39, 0.06) + bump(u, 0.89, 0.06));
    E.forEach((e, j) => { const base = PI * 0.86 + j * PI + spin, top = S(-0.35, 0.35, sin(base - PI * 0.36));
      const ang = (t) => base - t * PI * 0.66;
      e.update((t) => { const q = ang(t), R = 0.64 + 0.06 * sin(t * 9 - u * TAU * 6) * S(0, 0.4, t); return [R * cos(q), R * sin(q), 0]; }, (t) => [cos(ang(t)), sin(ang(t)), 0], 0.9 + 0.18 * top);
      e.eyes.forEach((q) => q(top > 0.5 ? (0.7 + 0.55 * top) * blink(u, 0.08, 0.55) : 0)); });
  } };
}

// ---- centipede: one head everywhere (big eyes, two ball-tipped feelers, orange with cream bands)
const CA = '#f28c38', CB = '#ffd9a0', CL = '#a33d2a';
function chead(p, r) {
  const H = grp(p); ball(H, CA, r, 0, 0, 0); const eyes = [-1, 1].map((s) => eye(H, r * 0.62, r * 0.45, s * r * 0.55, r * 0.46, '#ffffff'));
  const f = [-1, 1].map((s) => { const g = grp(H, r * 0.2, r * 0.8, s * r * 0.35); tube(g, CL, [[0, 0, 0], [r * 0.3, r * 0.9, s * r * 0.4], [r * 1.0, r * 1.15, s * r * 0.7]], r * 0.11); ball(g, CB, r * 0.24, r * 1.0, r * 1.15, s * r * 0.7); return g; });
  return { H, f, eyes };
}
function leg(p, s, r, len, col = CL) { const g = grp(p, 0, -r * 0.3, s * r * 0.7); const a = rod(g, col, [0, 0, 0], [0, 0.04, s * len * 0.7], 0.035); const b = rod(g, col, [0, 0.04, s * len * 0.7], [0.03, -len * 0.75, s * len], 0.035, 0.022); return { g, a, b }; }
// bus fabric: the back half goes dead; it looks round at it, then walks on dragging it, until it wakes
function centiLane() {
  const G = new THREE.Group(), N = 16, segs = [];
  for (let i = 0; i < N; i++) { const g = grp(G), lit = ball(g, CA, 0.16, 0, 0, 0, 0.6, 1, 1.1); lit.material = tint(i % 2 ? CA : CB); const legs = [-1, 1].map((s) => ({ s, ...leg(g, s, 0.16, 0.24) })); const mat = tint(CL); legs.forEach((l) => { l.a.material = l.b.material = mat; }); segs.push({ g, lit, legs, mat }); }
  const head = chead(G, 0.24);
  // a grated belt between two rollers: it runs the whole time, so the walking goes somewhere
  for (const z of [-0.52, 0.52]) rod(G, '#8fbac0', [-1.45, -0.07, z], [1.45, -0.07, z], 0.05);
  for (const x of [-1.45, 1.45]) { const q = add(G, new THREE.CylinderGeometry(0.13, 0.13, 1.1, 14), '#56707c', x, -0.07, 0); q.rotation.x = PI / 2; }
  const slats = [...Array(9)].map(() => bx(G, '#2f6d74', 0.18, 0.06, 1.04, 0, -0.06, 0));
  const dust = [...Array(5)].map(() => flat(ball(G, '#c9d4f0', 0.07, 0, 0, 0))), sweat = [0, 1].map(() => flat(ball(G, '#9fe8ff', 0.065, 0, 0, 0, 0.8, 1.2, 0.8)));
  return { G, tick(u) {
    const off = S(0.14, 0.3, u) * (1 - S(0.76, 0.88, u)), wake = bump(u, 0.89, 0.07);
    slats.forEach((b, i) => { b.position.x = -1.45 + (((i * (2.9 / 9) - u * 2.9 * 2) % 2.9) + 2.9) % 2.9; });
    const strain = win(u, 0.26, 0.8, 0.08);
    let tailX = 0; segs.forEach((q, i) => { const dead = i >= 8 ? S(0, 1, off * 8 - (15 - i) * 0.85) : 0, live = i < 8 ? strain : 0, ph = u * TAU * 7 - i * 0.8;
      const x = 0.98 - (i + 1) * 0.135, bumpy = 0.012 * sin(u * TAU * 18 + i * 2) * dead;
      q.g.position.set(x, lerp(0.27 + 0.02 * live * (8 - i) / 8, 0.095, dead) + bumpy + (i >= 8 ? 0.13 * bump(u, 0.86 + (i - 8) * 0.012, 0.05) : 0), 0.06 * sin(u * TAU * 3 - i * 0.45) * (1 - dead));
      q.g.scale.set(1, 1 - 0.4 * dead, 1 + 0.12 * dead); mix(q.lit.material, i % 2 ? CA : CB, '#565064', dead); mix(q.mat, CL, '#8a849a', dead);
      q.legs.forEach((l) => { const sw = ph + (l.s > 0 ? PI : 0); l.g.rotation.y = lerp((0.55 + 0.4 * live) * sin(sw), l.s * 1.4, dead); l.g.rotation.x = -l.s * lerp(max(0, cos(sw)) * (0.35 + 0.3 * live), 0.12, dead); l.g.scale.setScalar(lerp(1 + 0.15 * live, 0.72, dead)); }); });
    const heave = strain * sin(u * TAU * 14);
    head.H.position.set(1.08 + 0.05 * heave, 0.34 + 0.02 * sin(u * TAU * 7) - 0.04 * strain + 0.035 * heave + 0.14 * wake, 0.04 * sin(u * TAU * 3 + 0.4)); head.H.rotation.y = 0; head.H.rotation.z = -0.22 * strain + 0.3 * wake;
    head.eyes.forEach((e) => { e.scale.setScalar(1 + 0.2 * wake); e.scale.y *= blink(u, 0.08, 0.93) * (1 - 0.6 * strain); });
    head.f.forEach((f, i) => { f.rotation.z = 0.25 * sin(u * TAU * 7 + i * 2 - 1) - 0.5 * strain + 0.5 * wake; });
    dust.forEach((d, i) => { const p = (u * 11 + i / 5) % 1, k = off * sin(PI * p); d.position.set(-1.14 - 0.26 * p, 0.04 + 0.1 * p, 0.14 * (i - 2)); size(d, k); });
    sweat.forEach((d, i) => { const p = (u * 9 + i / 2) % 1, k = strain * sin(PI * p); d.position.set(0.9 - 0.35 * p + 0.2 * i, 0.68 + 0.3 * p - 0.3 * p * p, i ? 0.22 : -0.22); size(d, k); });
  } };
}
// extended page tables: coiled up, it counts its twenty four legs one kick at a time; five lamps fill
function centiNest() {
  const G = new THREE.Group(), N = 12, segs = [], R = 0.72;
  for (let i = 0; i < N; i++) { const t = -i * (TAU * 0.86 / N), g = grp(G, R * cos(t), 0.27, -R * sin(t)); g.rotation.y = t + PI / 2; const body = ball(g, i % 2 ? CA : CB, 0.19, 0, 0, 0, 1.15, 0.95, 1); const legs = [1, -1].map((s) => { const l = { s, ...leg(g, s, 0.19, 0.24), mat: tint(CL) }; l.a.material = l.b.material = l.mat; return l; }); segs.push({ g, body, legs, t }); }
  const head = chead(G, 0.23), H = head.H, neck = [0.35, 0.65].map((k) => ({ k, o: ball(G, CA, 0.17, 0, 0, 0) }));
  // one pip per leg, stacked in columns of five (the last has four); a lit dot hops from each counted leg into its place
  const slot = (c) => [-0.62 + Math.floor(c / 5) * 0.31, 0.84 + (c % 5) * 0.125, -0.2];
  const pips = [...Array(24)].map((_, c) => { flat(ball(G, '#4a5064', 0.035, ...slot(c))); const o = flat(ball(G, '#7dffb0', 0.058, ...slot(c))); o.material = new THREE.MeshBasicMaterial({ color: '#7dffb0' }); return o; });
  return { G, tick(u) { const t = max(0, min(24, (u - 0.04) / 0.76 * 24)), keep = 1 - S(0.92, 0.99, u);
    let c = 0; segs.forEach((q, i) => { let up = 0; q.legs.forEach((l) => { const done = S(c, c + 0.9, t) * keep, now = bump(t, c + 0.5, 1.1) * win(u, 0.04, 0.82, 0.02);
      mix(l.mat, CL, '#7dffb0', done); l.g.rotation.x = -l.s * 0.35 * now; l.g.scale.setScalar(1 + 0.3 * now); up = max(up, now);
        const fly = S(c + 0.2, c + 1.9, t), from = [R * cos(q.t) * (1 + l.s * 0.25), 0.22, -R * sin(q.t) * (1 + l.s * 0.25)], to = slot(c), o = pips[c];
        o.position.set(...from.map((v, k) => lerp(v, to[k], fly))); o.position.y += 0.3 * sin(PI * fly); size(o, S(c, c + 0.4, t) * keep * (1 + 0.5 * bump(t, c + 2.1, 0.7))); c++; });
      q.g.position.y = 0.27 + 0.09 * up + 0.008 * sin(u * TAU * 8 - i * 0.6); });
    const a = TAU * 0.86 / N, party = bump(u, 0.87, 0.055), dip = bump(u, 0.815, 0.025);
    H.position.set(R * cos(a), 0.37 + 0.34 * party - 0.08 * dip, -R * sin(a)); H.rotation.y = -0.6 + 0.5 * sin(u * TAU * 3); H.scale.setScalar(1 + 0.15 * party);
    neck.forEach(({ k, o }) => o.position.lerpVectors(segs[0].g.position, H.position, k));
    head.eyes.forEach((e) => e.scale.y = blink(u, 0.2, 0.6) * (1 - 0.7 * party));
    head.f.forEach((f, i) => { f.rotation.z = 0.3 * sin(u * TAU * 6 + i * 2) + 0.5 * party; });
  } };
}
// logic gates: a glowing carry rolls along its back from the tail; the head waits, catches it, and only then steps
function milli() {
  const G = new THREE.Group(), N = 13, segs = [], B = grp(G);
  for (let i = 0; i < N; i++) { const g = grp(B), body = ball(g, CA, 0.15, 0, 0, 0, 0.62, 1, 1.1); body.material = tint(i % 2 ? CA : CB); const legs = [-1, 1].map((s) => [-0.035, 0.035].map((dx) => { const q = leg(g, s, 0.15, 0.19); q.g.position.x = dx; return q; })); segs.push({ g, body, legs }); }
  const head = chead(B, 0.22), skin = tint(CA); head.H.children[0].material = skin;
  // two big front feet: held in the air until the answer arrives
  const feet = [-1, 1].map((s) => { const g = grp(head.H, 0.04, -0.14, s * 0.13); rod(g, CL, [0, 0, 0], [0.24, -0.11, s * 0.08], 0.065, 0.05); ball(g, CL, 0.085, 0.27, -0.12, s * 0.09, 1.25, 0.8, 1); return g; });
  const neck = [0.3, 0.55, 0.78].map((k) => ({ k, o: ball(B, CA, 0.13, 0, 0, 0) })); const carry = flat(grp(B)); glow(carry, '#9fe8ff', 0.17, 0, 0, 0); glow(carry, '#ffffff', 0.08, 0.03, 0.05, 0.13);
  const marks = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => ({ k, o: flat(bx(G, '#3a5c8c', 0.09, 0.02, 0.8, 0, -0.01, 0)) }));
  const dust = [...Array(6)].map((_, i) => flat(ball(B, '#c9d4f0', 0.075, 0, 0, 0)));
  const xs = (i) => 0.82 - (i + 1) * 0.142;
  return { G, tick(u) {
    const ride = S(0.08, 0.64, u), k = N - 1 - ride * (N - 1), step = S(0.69, 0.8, u), pan = 0.5 * S(0.85, 0.99, u);
    B.position.x = -0.26 + 0.5 * step - pan;
    marks.forEach(({ k: j, o }) => { const x = j * 0.5 - pan; o.position.x = x; const k = 1 - S(1.52, 1.64, Math.abs(x)); size(o, k < 0.35 ? 0 : k); });
    // rear up with the front feet raised, hang there trembling, then slam down
    const rear = S(0.04, 0.14, u) * (1 - S(0.685, 0.735, u)), tremble = 0.014 * sin(u * TAU * 40) * win(u, 0.14, 0.66, 0.04);
    segs.forEach((q, i) => { const h = bump(i, k, 2) * win(u, 0.06, 0.69, 0.05), r = rear * max(0, 1 - i / 4) ** 2; q.g.position.set(xs(i) - 0.04 * r, 0.22 - 0.02 * h + 0.34 * r + 0.07 * bump(u, 0.73 + i * 0.009, 0.05), 0); q.g.rotation.z = 0.5 * r; mix(q.body.material, i % 2 ? CA : CB, '#d9fbff', h);
      q.g.scale.set(1, 1 - 0.14 * h, 1 + 0.2 * h); q.legs.forEach((pair, s) => pair.forEach((l, j) => { l.g.rotation.y = 0.32 * sin(step * TAU * 2 - i * 0.7 - j * 0.3 + s * PI) * win(u, 0.69, 0.82, 0.03); })); });
    const got = bump(u, 0.665, 0.045), slam = bump(u, 0.74, 0.04);
    head.H.position.set(0.9 - 0.06 * rear, 0.3 + 0.55 * rear - 0.05 * slam + tremble, 0); head.H.scale.setScalar(1 + 0.2 * got); head.H.rotation.z = 0.25 * rear;
    feet.forEach((f, i) => { f.rotation.z = 0.5 * rear + 0.08 * sin(u * TAU * 40 + i) * win(u, 0.14, 0.66, 0.04); });
    mix(skin, CA, '#9fe8ff', win(u, 0.65, 0.72, 0.02));
    const sit = S(0.6, 0.665, u), cx = lerp(xs(k), 0.78, sit), cy = lerp(0.52, 0.9, sit) + 0.06 * Math.abs(sin(ride * PI * 6)) * (1 - sit) + (0.3 + 0.35 * (1 - sit)) * rear * max(0, 1 - max(0, k) / 4);
    carry.position.set(cx, cy, 0); size(carry, S(0.02, 0.08, u) * (1 - S(0.65, 0.69, u)));
    neck.forEach(({ k, o }) => o.position.lerpVectors(segs[0].g.position, head.H.position, k));
    dust.forEach((d, i) => { const a = S(0.73, 0.84, u), s = i % 2 ? 1 : -1; d.position.set(1.08 + (i - 2.5) * 0.09 + (i - 2.5) * 0.12 * a, 0.07 + 0.18 * a * (1 + i % 3 * 0.3), s * (0.25 + 0.2 * a)); size(d, win(u, 0.73, 0.85, 0.025)); });
    head.eyes.forEach((e) => e.scale.setScalar(1 + 0.3 * rear)); head.eyes.forEach((e) => e.scale.y *= blink(u, 0.4, 0.96));
    head.f.forEach((f, i) => { f.rotation.z = 0.1 * sin(u * TAU * 5 + i) - 0.3 * rear + 0.4 * slam; });
  } };
}

// ---- barnacle: the wall gets scrubbed clean; it clamps shut, everything else is wiped off, and it opens again
function barnacle() {
  const G = new THREE.Group(), a = '#e8dcc0', b = '#b7a58a', f = '#ff6f8f';
  bx(G, '#1d3b2a', 2.7, 2.1, 0.08, 0, 0, -0.1); for (const x of [-1.15, 1.15]) for (const y of [-0.82, 0.82]) ball(G, '#3f7a55', 0.07, x, y, -0.05);
  const B = grp(G, -0.15, -0.1, -0.04), turn = grp(B); turn.rotation.set(-0.18, 0.22, 0);
  const cone = add(turn, new THREE.CylinderGeometry(0.34, 0.66, 0.5, 8, 1, true), a, 0, 0, 0.22); cone.rotation.x = PI / 2;
  for (let i = 0; i < 7; i++) { const t = i * TAU / 7 + 0.2, k = i % 2 ? 1 : 0.7; rod(turn, b, [0.64 * cos(t), 0.64 * sin(t), 0.02], [0.36 * cos(t), 0.36 * sin(t), 0.48], 0.09, 0.045); rod(turn, i % 2 ? a : b, [0.38 * cos(t), 0.38 * sin(t), 0.42], [0.37 * cos(t), 0.37 * sin(t), 0.47 + 0.2 * k], 0.11, 0.004); }
  const grime = [[-0.95, 0.5], [-0.92, -0.55], [0.88, 0.55], [0.9, -0.5], [0.55, 0.78], [-0.45, 0.75]].map(([x, y], i) => { const g = flat(grp(G, x, y, -0.055)), mats = [tint('#a88a3c'), tint('#7c6128')]; add(g, new THREE.CircleGeometry(0.13, 14), '#a88a3c').material = mats[0]; add(g, new THREE.CircleGeometry(0.085, 12), '#a88a3c', 0.11, 0.07, 0.001).material = mats[0]; add(g, new THREE.CircleGeometry(0.065, 10), '#7c6128', -0.07, -0.06, 0.002).material = mats[1]; return { mats, x }; });
  add(turn, new THREE.CircleGeometry(0.33, 16), '#23101c', 0, 0, 0.4);
  const lids = [-1, 1].map((s) => { const h = grp(turn, s * 0.34, 0, 0.47); const sh = new THREE.Shape(); sh.moveTo(0, -0.3); sh.quadraticCurveTo(-s * 0.1, -0.36, -s * 0.345, 0); sh.quadraticCurveTo(-s * 0.1, 0.36, 0, 0.3); sh.lineTo(0, -0.3); add(h, new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), '#8d7a66'); return h; });
  const E = grp(turn, 0, 0, 0.3); const stalk = rod(E, f, [0, 0, -0.22], [0, 0, 0.2], 0.07); ball(E, '#fff6d8', 0.19, 0, 0, 0.25); const iris = grp(E, 0, 0, 0.25); ball(iris, '#ff9a2e', 0.12, 0, 0, 0.17, 1, 1, 0.5); ball(iris, INK, 0.07, 0, 0, 0.22, 1, 1, 0.5); ball(iris, '#ffffff', 0.028, 0.045, 0.045, 0.27);
  const arm = grp(turn, 0.1, 0.1, 0.34);
  const fr = [-1, 0, 1].map((k) => { const g = grp(arm), pts = [[0, 0, 0], [0.05, 0.07 + k * 0.03, 0.46], [0.46, 0.4 + k * 0.2, 0.56], [0.76, 0.3 + k * 0.4, 0.52]]; tube(g, f, pts, 0.035); const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))); for (let i = 3; i <= 9; i++) { const p = c.getPoint(i / 9.4), t = c.getTangent(i / 9.4); for (const s of [-1, 1]) rod(g, '#ffc4d0', p.toArray(), [p.x - t.y * s * 0.12 + t.x * 0.05, p.y + t.x * s * 0.12 + t.y * 0.05, p.z], 0.02, 0.008); } return { g, k }; });
  // the scrubbing brush: bristles to the wall, a handle toward the viewer
  const br = flat(grp(G)); bx(br, '#3f8fd8', 0.28, 1.72, 0.14, 0, 0, 0.27); for (let i = 0; i < 12; i++) for (const dx of [-0.09, 0, 0.09]) rod(br, '#eef6ff', [dx, -0.79 + i * 0.143, 0.22], [dx * 1.25, -0.79 + i * 0.143, 0.02], 0.044, 0.026); rod(br, '#c68a4a', [0, 0, 0.3], [0.12, 0.05, 0.68], 0.065); ball(br, '#c68a4a', 0.09, 0.12, 0.05, 0.68);
  return { G, tick(u) {
    const out_ = S(0.15, 0.34, u), ret = S(0.37, 0.56, u), bx0 = 1.3 - 2.55 * (out_ - ret), dx = Math.abs(bx0 + 0.13), scrub = win(u, 0.13, 0.57, 0.04);
    br.position.set(bx0, -0.05 + 0.05 * sin(u * TAU * 24) * scrub, 0.62 * (1 - S(0.5, 0.98, dx))); br.rotation.y = -0.2 * sin(u * TAU * 24) * scrub;
    grime.forEach((q) => { const low = u < 0.34 ? bx0 : -1.25, wiped = S(0.2, -0.08, low - q.x) * S(0.15, 0.18, u), k = 1 - wiped * (1 - S(0.74, 0.98, u)); mix(q.mats[0], '#1d3b2a', '#a88a3c', k); mix(q.mats[1], '#1d3b2a', '#7c6128', k); });
    const shut = S(0.12, 0.17, u) * (1 - S(0.6, 0.68, u)), peek = 0.25 * win(u, 0.58, 0.66, 0.04);
    lids.forEach((l, i) => { l.rotation.y = (i ? 1 : -1) * 2.0 * (1 - shut) * (1 - 0.1 * sin(u * TAU * 3)); });
    const out = (1 - S(0.08, 0.14, u)) + S(0.63, 0.73, u) + 0.15 * bump(u, 0.74, 0.04); E.position.z = lerp(-0.22, 0.34, out) + peek * 0.1;
    iris.position.set(0.09 * win(u, 0.02, 0.13) + 0.07 * sin(u * TAU * 4) * S(0.75, 0.82, u) * (1 - S(0.95, 1, u)), 0.01, 0.25);
    const smug = win(u, 0.84, 0.97, 0.04); E.scale.set(1, 1 - 0.55 * smug, 1);
    const reach = S(0.72, 0.8, u) * (1 - S(0.93, 0.99, u)); arm.scale.setScalar(max(0.001, reach)); arm.rotation.z = 0.35 * sin(u * TAU * 6) * reach;
    fr.forEach(({ g, k }) => { g.rotation.z = 0.2 * k * sin(u * TAU * 10); });
    const thud = bump(u, 0.25, 0.06) + bump(u, 0.46, 0.06); turn.scale.set(1 + 0.05 * thud, 1 + 0.05 * thud, 1 - 0.14 * thud);
  } };
}

// ---- frog: the same gold eyes and three back spots in both forms
function froghead(p, skin, spot, r) {
  const H = grp(p); ball(H, skin, r, 0, 0, 0, 1.05, 0.72, 1.15);
  const eyes = [-1, 1].map((s) => { const g = grp(H, r * 0.15, r * 0.6, s * r * 0.62); ball(g, skin, r * 0.46, 0, 0, 0); const o = grp(g, r * 0.22, r * 0.1, s * r * 0.08); ball(o, '#ffd23f', r * 0.34, 0, 0, 0); ball(o, INK, r * 0.2, r * 0.25, r * 0.03, s * r * 0.02, 0.8, 1, 1.3); return o; });
  for (const s of [-1, 1]) tube(H, INK, [[r * 1.04, -r * 0.1, 0], [r * 0.9, -r * 0.2, s * r * 0.6], [r * 0.45, -r * 0.18, s * r * 1.02]], r * 0.05);
  return { H, eyes };
}
const spots = (p, spot, x, y) => { for (const [dx, dz, k] of [[0.08, 0.1, 1], [-0.1, -0.08, 1.2], [-0.24, 0.08, 0.8]]) ball(p, spot, 0.07 * k, x + dx, y - Math.abs(dx) * 0.12, dz, 1, 0.45, 1); };
// drivers: it lands on a big push button and cannot stop bouncing; only when it sits still does the one lamp light
function frogBounce() {
  const G = new THREE.Group(), a = '#2fd6dc', b = '#1a8fa6', c = '#ff55ff', belly = '#d8fbf4';
  const F = grp(G), B = grp(F, 0, 0.27, 0); const trunk = ball(B, a, 0.3, -0.06, 0.02, 0, 1.25, 0.85, 1.05); ball(B, belly, 0.24, 0.06, -0.06, 0, 1.15, 0.7, 1); spots(B, c, -0.04, 0.27);
  const hd = froghead(B, a, c, 0.25); hd.H.position.set(0.31, 0.13, 0);
  const hind = [-1, 1].map((s) => { const hip = grp(B, -0.2, -0.06, s * 0.27); const th = grp(hip); ball(th, b, 0.14, 0.13, 0, 0, 1.6, 0.85, 0.75); const kn = grp(th, 0.3, 0.02, s * 0.04); rod(kn, a, [0, 0, 0], [-0.3, -0.04, s * 0.05], 0.07, 0.05); ball(kn, a, 0.075, 0, 0, 0); const ft = grp(kn, -0.3, -0.04, s * 0.05); ball(ft, a, 0.055, 0, 0, 0); for (const k of [-1, 0, 1]) { rod(ft, a, [0, 0, 0], [0.22, -0.01, k * 0.1 + s * 0.04], 0.035, 0.022); ball(ft, c, 0.042, 0.22, -0.01, k * 0.1 + s * 0.04); } return { th, kn, ft }; });
  for (const s of [-1, 1]) { rod(B, a, [0.22, -0.02, s * 0.22], [0.36, -0.23, s * 0.32], 0.065, 0.045); for (const k of [-1, 0, 1]) { rod(B, a, [0.36, -0.23, s * 0.32], [0.45, -0.235, s * 0.32 + k * 0.07], 0.025); ball(B, c, 0.038, 0.45, -0.235, s * 0.32 + k * 0.07); } }
  // the button: a base on the floor and a cap that sinks under the frog
  add(G, new THREE.CylinderGeometry(0.92, 0.98, 0.14, 28), '#5b5f66', -0.02, -0.27, 0); const cap = add(G, new THREE.CylinderGeometry(0.74, 0.74, 0.4, 28), '#e8503f', -0.02, -0.06, 0);
  // click marks each side of the cap, a sign under the lamp that takes the count
  const clicks = [-1, 1].map((s) => { const g = flat(grp(G, -0.02 + s * 0.99 * cos(0.55), 0.06, -s * 0.99 * sin(0.55))); for (const dy of [-0.14, 0.04, 0.22]) { const q = rod(g, '#ffffff', [0, dy, 0], [s * 0.2 * cos(0.55), dy * 1.7, -s * 0.2 * sin(0.55)], 0.03); q.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); } return g; });
  const sign = grp(G, 1.18, 0.34, -0.3); sign.rotation.y = 0.55; bx(sign, '#23283c', 0.36, 0.44, 0.08, 0, 0, 0);
  const one = grp(sign, 0, 0, 0); for (const [p0, p1] of [[[0.02, -0.14, 0], [0.02, 0.15, 0]], [[0.02, 0.15, 0], [-0.08, 0.06, 0]], [[-0.07, -0.14, 0], [0.11, -0.14, 0]]]) { const q = rod(one, '#fff27a', p0, p1, 0.032); q.material = new THREE.MeshBasicMaterial({ color: '#fff27a' }); }
  rod(G, '#8d929c', [1.18, -0.3, -0.35], [1.18, 0.75, -0.35], 0.05); const bulb = flat(ball(G, '#3a3d44', 0.2, 1.18, 0.9, -0.35)); bulb.material = new THREE.MeshBasicMaterial();
  const rays = [0, 1, 2, 3, 4, 5].map((i) => { const g = flat(grp(G, 1.18, 0.9, -0.35)); const q = rod(g, '#fff7a0', [0.25 * cos(i * TAU / 6 + 0.5), 0.25 * sin(i * TAU / 6 + 0.5), 0], [0.4 * cos(i * TAU / 6 + 0.5), 0.4 * sin(i * TAU / 6 + 0.5), 0], 0.03); q.material = new THREE.MeshBasicMaterial({ color: '#fff7a0' }); return g; });
  const HOPS = [[0.09, 0.33, 1.0], [0.37, 0.53, 0.48], [0.57, 0.67, 0.2]];
  return { G, tick(u) {
    let y = 0, air = 0, sq = 0; for (const [a0, a1, h] of HOPS) { if (u >= a0 && u < a1) { const k = (u - a0) / (a1 - a0); y = h * 4 * k * (1 - k); air = max(air, min(1, h * 2.2) * sin(PI * k)); } sq = max(sq, (0.25 + h * 0.75) * bump(u, a1 + 0.008, 0.028)); }
    sq += 0.45 * bump(u, 0.055, 0.04);
    const on = 1 - min(1, y * 8), press = on * (0.17 + 0.07 * sq), lift = 0.14;
    cap.position.y = -0.06 - press; F.position.set(-0.12, y + lift - press, 0);
    clicks.forEach((g) => g.scale.setScalar(max(0.001, bump(u, 0.345, 0.04) + 0.85 * bump(u, 0.545, 0.035) + 0.7 * bump(u, 0.685, 0.03))));
    F.scale.set(1 + 0.3 * sq, 1 - 0.36 * sq, 1 + 0.22 * sq); B.rotation.z = 0.14 + 0.3 * air * lerp(1, -0.4, S(0.17, 0.29, u));
    B.position.y = 0.27 + 0.03 * sq;
    trunk.scale.set(1.25, 0.85 + 0.05 * sin(u * TAU * 6), 1.05);
    hind.forEach((l) => { l.th.rotation.z = lerp(0.3, -0.75, air); l.kn.rotation.z = lerp(0.72, 1.0, air); l.ft.rotation.z = lerp(-1.16, -0.7, air) - B.rotation.z * (1 - air); });
    hd.eyes.forEach((e) => e.scale.y = blink(u, 0.04, 0.78));
    const lit = S(0.77, 0.8, u) * (1 - S(0.94, 0.98, u)); one.position.z = lerp(-0.035, 0.075, lit); one.scale.setScalar(1 + 0.3 * bump(u, 0.82, 0.04)); mix(bulb.material, '#3a3d44', '#fff27a', lit); bulb.scale.setScalar(1 + 0.3 * lit + 0.25 * bump(u, 0.81, 0.04));
    rays.forEach((r) => r.scale.setScalar(max(0.001, lit)));
  } };
}
// band gap: a small flash does nothing; a big one throws it clean up to the top ledge; it drops back and gives off light
function frogGap() {
  const G = new THREE.Group(), W = grp(G), a = '#ff9a3c', b = '#c65a22', c = '#7a2f3f', st = '#4a6c9a'; W.rotation.y = 0.15;
  for (const [x, y, z] of [[-0.1, 0.1, 0], [-0.5, 1.6, -0.72]]) { bx(W, st, 1.15, 0.14, 0.68, x, y, z); bx(W, '#9fd0ff', 1.15, 0.04, 0.7, x, y + 0.08, z); }
  const F = grp(W), B = grp(F, 0, 0.63, 0); B.scale.setScalar(1.5); ball(B, a, 0.23, -0.06, 0.02, 0, 1, 1.2, 1);
  for (const [dx, dy, dz, k] of [[-0.75, 0.55, 0.38, 1.1], [-0.95, 0.05, -0.3, 1.25], [-0.82, -0.3, 0.45, 0.9]]) { const n = Math.hypot(dx, dy, dz); ball(B, c, 0.055 * k, -0.06 + 0.215 * dx / n, 0.02 + 0.258 * dy / n, 0.215 * dz / n); }
  const hd = froghead(B, a, c, 0.23); hd.H.position.set(0.08, 0.31, 0);
  const sac = ball(B, '#fff0c2', 0.16, 0.18, 0.12, 0);
  const hind = [-1, 1].map((s) => ({ s, g: grp(B, -0.13, -0.13, s * 0.19) }));
  const legs = (air) => hind.forEach(({ s, g }) => { clear(g); const V = (p, q) => p.map((v, i) => lerp(v, q[i], air)); const kn = V([0.22, 0.14, s * 0.1], [-0.08, -0.3, s * 0.06]), ft = V([0.0, -0.12, s * 0.15], [-0.14, -0.56, s * 0.08]);
    rod(g, b, [0, 0, 0], kn, 0.09, 0.065); ball(g, a, 0.066, ...kn); rod(g, a, kn, ft, 0.063, 0.042); ball(g, a, 0.045, ...ft); for (const k of [-1, 0, 1]) { const toe = [ft[0] + 0.17, ft[1] - 0.005, ft[2] + k * 0.07]; rod(g, a, ft, toe, 0.028); ball(g, c, 0.04, ...toe); } });
  for (const s of [-1, 1]) { rod(B, a, [0.08, 0.06, s * 0.17], [0.22, -0.24, s * 0.2], 0.055, 0.035); for (const k of [-1, 0, 1]) { rod(B, a, [0.22, -0.24, s * 0.2], [0.29, -0.25, s * 0.2 + k * 0.06], 0.022); ball(B, c, 0.035, 0.29, -0.25, s * 0.2 + k * 0.06); } }
  // the torch that does the zapping
  const T = grp(W, 1.75, 0.85, 0); rod(W, '#6b7088', [1.85, 0, 0], [1.85, 0.8, 0], 0.06); ball(W, '#6b7088', 0.18, 1.85, 0.02, 0, 1.3, 0.3, 1.3);
  rod(T, '#8d93a6', [0.38, 0, 0], [-0.02, 0, 0], 0.13); rod(T, '#c6cbdb', [-0.02, 0, 0], [-0.24, 0, 0], 0.14, 0.25); const lens = add(T, new THREE.CircleGeometry(0.2, 20), '#3a3d44', -0.245, 0, 0); lens.rotation.y = -PI / 2; lens.material = new THREE.MeshBasicMaterial();
  const burst = (r0, col) => { const g = flat(grp(W)); glow(g, col, r0, 0, 0, 0); for (let i = 0; i < 8; i++) { const t = i * TAU / 8; const q = rod(g, '#ffffff', [r0 * 0.7 * cos(t), r0 * 0.7 * sin(t), 0], [r0 * 2.3 * cos(t), r0 * 2.3 * sin(t), 0], r0 * 0.3, r0 * 0.1); q.material = new THREE.MeshBasicMaterial({ color: col }); } return g; };
  const weak = burst(0.1, '#cdd4ff'), strong = burst(0.19, '#fff7a0'), photon = burst(0.13, '#ffd23f');
  const shot = (o, u, a0, a1, y1) => { const k = S(a0, a1, u), on = win(u, a0 - 0.015, a1 + 0.035, 0.025); o.position.set(lerp(1.48, 0.55, k), lerp(0.85, y1, k), 0.3 * k); size(o, on * (1 + 0.5 * bump(u, a1, 0.025))); o.rotation.z = u * 25; };
  return { G, tick(u) {
    shot(weak, u, 0.07, 0.15, 0.85); shot(strong, u, 0.29, 0.38, 0.85);
    mix(lens.material, '#3a3d44', '#fff7a0', max(0.5 * win(u, 0.05, 0.1, 0.02), win(u, 0.27, 0.34, 0.025)));
    const up = max(0, min(1, (u - 0.4) / 0.11)), down = max(0, min(1, (u - 0.72) / 0.1));
    let y = up < 0.55 ? 2.3 * sin(up / 0.55 * PI / 2) : 2.3 - 0.8 * S(0.6, 1, up), z = -0.72 * S(0.5, 0.85, up);
    if (down > 0) { y = down < 0.35 ? 1.5 + 0.7 * sin(down / 0.35 * PI / 2) : 2.2 * (1 - ((down - 0.35) / 0.65) ** 2); z = -0.72 * (1 - S(0.08, 0.36, down)); }
    F.position.set(z * 0.5, y, z);
    const air = max(sin(PI * up), sin(PI * down)); legs(min(1, 1.3 * max(sin(PI * min(1, up / 0.62)), sin(PI * max(0, down - 0.38) / 0.62))));
    const sq = 0.3 * bump(u, 0.39, 0.025) + 0.25 * bump(u, 0.52, 0.03) + 0.45 * bump(u, 0.83, 0.035) + 0.06 * bump(u, 0.165, 0.025); F.scale.set(1 + sq * 0.6, 1 - sq, 1 + sq * 0.6); F.position.y += 0.19 * sq;
    B.rotation.z = 0.2 * sin(PI * up) - 0.12 * sin(PI * down) + 0.16 * win(u, 0.15, 0.25, 0.03);
    const calm = 1 - S(0, 0.3, air); sac.scale.setScalar(0.45 + 0.7 * max(0, sin(u * TAU * 9)) ** 2 * calm * win(u, 0.55, 0.72));
    const surprise = win(u, 0.37, 0.52, 0.03); hd.eyes.forEach((e) => { e.scale.setScalar(1 + 0.45 * surprise); e.scale.y *= blink(u, 0.19, 0.23, 0.65); });
    hd.H.rotation.z = 0.25 * win(u, 0.4, 0.5);
    const g = max(0, min(1, (u - 0.825) / 0.155)); photon.position.set(0.35 + 1.55 * g, 0.55 + 2.45 * g, 0.55); size(photon, win(u, 0.82, 0.995, 0.03)); photon.rotation.z = u * 20;
  } };
}

// ---- anteater: three sockets; it puts its long nose in each in turn; a flag goes up where something answers, none where nothing does
function anteater() {
  const Root = new THREE.Group(), W = grp(Root), a = '#e8c9a0', b = '#5a3450', c = '#b98a63', GC = '#7dffb0'; W.rotation.y = 0.45; W.scale.setScalar(0.9);
  const X0 = -0.62, TX = 1.05, GAP = 0.74, BZ = 0.12;
  // three upright sockets in a row, open at the top; a lodger lives in the first two
  const socks = [0, 1, 2].map((i) => { const g = grp(W, X0 + TX + i * GAP, 0, BZ), wall = '#3d8f99';
    for (const s of [-1, 1]) { bx(g, wall, 0.52, 0.4, 0.07, 0, 0.2, s * 0.225); bx(g, wall, 0.07, 0.4, 0.38, s * 0.225, 0.2, 0); bx(g, '#c9e6ea', 0.54, 0.05, 0.09, 0, 0.425, s * 0.23); bx(g, '#c9e6ea', 0.09, 0.05, 0.37, s * 0.23, 0.425, 0); }
    bx(g, '#07151a', 0.38, 0.02, 0.38, 0, 0.02, 0); return g; });
  const who = [0, 1].map((i) => { const g = flat(grp(socks[i])), col = i ? '#ff55ff' : '#ffd23f'; ball(g, col, 0.165, 0, 0, 0, 1, 1.15, 1); for (const s of [-1, 1]) eye(g, s * 0.07, 0.05, 0.13, 0.062, '#ffffff').rotation.y = -PI / 2; return g; });
  const ticks = [0, 1].map((i) => { const g = flat(grp(socks[i], 0, 0.2, 0)); rod(g, GC, [-0.14, 0.01, 0], [-0.04, -0.1, 0], 0.05); rod(g, GC, [-0.04, -0.1, 0], [0.16, 0.12, 0], 0.05); ball(g, GC, 0.05, -0.04, -0.1, 0); return g; });
  const dash = flat(grp(socks[2], 0, 0.2, 0)); rod(dash, '#d5dae8', [-0.13, 0, 0], [0.13, 0, 0], 0.05);
  const G = grp(W, X0, 0, -0.5);
  const B = grp(G); const trunkB = ball(B, a, 0.42, -0.35, 0.68, 0, 1.45, 0.95, 0.9); ball(B, a, 0.3, 0.05, 0.72, 0, 1.1, 1.05, 0.95);
  for (const s of [-1, 1]) { const q = ball(B, b, 0.3, 0.02, 0.72, s * 0.17, 1.35, 0.55, 0.5); q.rotation.z = 0.55; const w = ball(B, '#fff6e4', 0.3, -0.05, 0.84, s * 0.165, 1.35, 0.18, 0.5); w.rotation.z = 0.55; }
  const tail = grp(B, -0.88, 0.76, 0); for (let i = 0; i < 6; i++) ball(tail, i % 2 ? b : c, 0.17 + 0.14 * sin(PI * (i + 0.6) / 6.6), -i * 0.11, -i * 0.045 - 0.03 * i * i / 5, 0, 1, 1.2, 0.7);
  const legs = grp(G), feet = [[0.1, 0.28, 0], [0.1, -0.28, 0.5], [-0.65, 0.3, 0.5], [-0.65, -0.3, 0]], shoes = feet.map(([, z]) => ball(G, b, 0.13, 0, 0.075, z, 1.2, 0.6, 1));
  const neck = grp(G), nose = grp(G);
  const H = grp(G); ball(H, a, 0.23, 0, 0, 0, 1.15, 1, 0.95); const eyes = [-1, 1].map((s) => eye(H, 0.13, 0.1, s * 0.17, 0.085, '#ffffff'));
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.1, 0.17, s * 0.13); ball(e, b, 0.09, 0, 0.05, 0, 0.7, 1.2, 0.9); return e; });
  const home = [0.62, 1.08, 0], rest = [1.06, 0.72, 0];
  return { G: Root, tick(u) {
    const d = GAP * (S(0.2, 0.29, u) + S(0.42, 0.51, u) - 2 * S(0.8, 0.97, u));
    G.position.x = X0 + d;
    // go = the head is out over the socket; dip = the snout is down inside it
    const go = win(u, 0.01, 0.2, 0.05) + win(u, 0.27, 0.41, 0.045) + win(u, 0.49, 0.79, 0.05), dip = win(u, 0.05, 0.13, 0.035) + win(u, 0.29, 0.36, 0.03) + win(u, 0.53, 0.68, 0.035);
    const no = win(u, 0.68, 0.79, 0.025);
    const hh = [TX - 0.36, 1.02 - 0.24 * dip, 0.4], tt = [TX, 1.02 - 0.74 * dip, 0.62];
    const h = home.map((v, j) => lerp(v, hh[j], go)), t = rest.map((v, j) => lerp(v, tt[j], go)), sniff = dip * sin(u * TAU * 30);
    h[1] += 0.014 * sin(u * TAU * 6) + 0.02 * sniff + 0.12 * no; t[1] += 0.12 * no; h[0] += 0.07 * sin(u * TAU * 34) * no; t[0] += 0.24 * sin(u * TAU * 34) * no;
    H.position.set(...h); H.rotation.y = lerp(-Math.atan2(t[2] - h[2], t[0] - h[0]) * 0.85, -1.15 + 0.75 * sin(u * TAU * 34), no); H.rotation.z = -0.35 * dip + 0.12 * win(u, 0.6, 0.68) * sin(u * TAU * 12);
    clear(neck); rod(neck, a, [0.18, 0.78, 0], h, 0.2, 0.15); ball(neck, a, 0.15, ...h);
    clear(nose); const dd = [t[0] - h[0], t[1] - h[1], t[2] - h[2]], mid = [h[0] + dd[0] * 0.75, h[1] + dd[1] * 0.15, h[2] + dd[2] * 0.75];
    const cur = new THREE.QuadraticBezierCurve3(...[[h[0], h[1] - 0.02, h[2]], mid, t].map((p) => new THREE.Vector3(...p)));
    for (let i = 0; i < 10; i++) rod(nose, i > 7 ? b : a, cur.getPoint(i / 10).toArray(), cur.getPoint((i + 1) / 10).toArray(), 0.13 - i * 0.0085, 0.13 - (i + 1) * 0.0085), ball(nose, i > 7 ? b : a, 0.13 - (i + 1) * 0.0085, ...cur.getPoint((i + 1) / 10).toArray());
    // a walk whose planted feet stay where they are on the floor (two whole strides to a socket)
    clear(legs); const ST = GAP / 2, st = 0.55;
    feet.forEach(([x, z, off], i) => { const p = ((d / ST + off) % 1 + 1) % 1, rel = p < st ? ST * (st / 2 - p) : ST * (-st / 2 + st * S(0, 1, (p - st) / (1 - st))), up = p < st ? 0 : 0.13 * sin(PI * (p - st) / (1 - st));
      const hip = [x, 0.6, z * 0.8], foot = [x + 0.05 + rel, 0.07 + up, z]; shoes[i].position.set(foot[0], 0.075 + up, z);
      if (x > 0) { const cuff = hip.map((v, i) => lerp(v, foot[i], 0.72)); rod(legs, '#f4e3c4', hip, cuff, 0.11, 0.095); rod(legs, b, cuff, foot, 0.1, 0.09); } else rod(legs, b, hip, foot, 0.11, 0.085); });
    B.position.y = 0.025 * Math.abs(sin(d / ST * PI)); trunkB.scale.set(1.45, 0.95 + 0.025 * sin(u * TAU * 6), 0.9);
    tail.rotation.z = 0.12 * sin(u * TAU * 4); tail.rotation.y = 0.3 * sin(u * TAU * 4 - 1);
    eyes.forEach((e) => e.scale.y = blink(u, 0.23, 0.45, 0.9) * (1 - 0.5 * no)); ears.forEach((e, i) => e.rotation.x = (i ? 1 : -1) * (0.3 + 0.25 * sin(u * TAU * 8 + i)));
    who.forEach((g, i) => { const a0 = i ? 0.355 : 0.125, k = S(a0, a0 + 0.055, u) * (1 - S(0.86, 0.93, u)); g.position.y = 0.19 + 0.42 * k + 0.07 * bump(u, a0 + 0.065, 0.03) + 0.018 * sin(u * TAU * 10) * k; g.scale.setScalar(lerp(0.6, 1, S(0, 0.5, k))); });
    const nil = S(0.73, 0.77, u) * (1 - S(0.9, 0.95, u)); dash.position.z = lerp(0.1, 0.31, nil); dash.scale.setScalar(1 + 0.35 * bump(u, 0.78, 0.035));
    ticks.forEach((g, i) => { const a0 = i ? 0.39 : 0.16, k = S(a0, a0 + 0.04, u) * (1 - S(0.9, 0.95, u)); g.position.z = lerp(0.1, 0.31, k); g.scale.setScalar(1 + 0.35 * bump(u, a0 + 0.05, 0.035)); });
  } };
}

sketch('bat-bus-fabric', bat, 1.4, 1.12, 0, 10);
sketch('eels-bus-fabric', eelsLane, 1.45, 0.88, 0, 7);
sketch('eels-cmos', eelsRing, 1.25, 0.7, 0, 6);
sketch('centipede-bus-fabric', centiLane, 1.38, 0.3, 0, 7);
sketch('centipede-ept', centiNest, 1.22, 0.52, 0, 8);
sketch('centipede-rtl', milli, 1.42, 0.45, 0, 7);
sketch('barnacle-firmware', barnacle, 1.45, 0.02, 1, 8);
sketch('frog-drivers', frogBounce, 1.48, 0.68, 0, 6);
sketch('frog-bandgap', frogGap, 2.25, 1.75, 0, 8);
sketch('anteater-bus-fabric', anteater, 1.8, 0.55, 0, 10);
