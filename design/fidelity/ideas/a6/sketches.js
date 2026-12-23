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
// bus fabric: exact mirror images with a gauge across their noses; a strike from the cloud throws both far down and the gauge rides along unchanged
function eelsLane() {
  const G = new THREE.Group(), W = grp(G), E = [eel(W, 'dark', 0.13), eel(W, 'pale', 0.13)], HI = 1.3, LO = 0.56, D = 0.38; W.rotation.y = 0.55;
  const gauge = flat(grp(W, 1.3, 0, 0)), GC = '#7dffb0';
  rod(gauge, GC, [0, -D + 0.08, 0], [0, D - 0.08, 0], 0.045); for (const s of [-1, 1]) { rod(gauge, GC, [0, s * (D - 0.14), 0], [0, s * D, 0], 0.11, 0.004); rod(gauge, GC, [-0.2, s * (D + 0.02), 0], [0.12, s * (D + 0.02), 0], 0.035); }
  const tick = flat(grp(W, 1.3, 1.7, 0.1)); rod(tick, GC, [-0.19, 0.02, 0], [-0.05, -0.13, 0], 0.06); rod(tick, GC, [-0.05, -0.13, 0], [0.22, 0.18, 0], 0.06); ball(tick, GC, 0.06, -0.05, -0.13, 0);
  // the storm cloud that does it, and a sea bed that stays where it is
  const cloud = flat(grp(W, -0.3, 2.45, 0.1)); for (const [x, y, r] of [[-0.42, -0.03, 0.2], [-0.16, 0.08, 0.27], [0.16, 0.06, 0.25], [0.43, -0.04, 0.19], [0.02, -0.07, 0.24]]) ball(cloud, '#8b90a8', r, x, y, 0, 1, 0.85, 0.8);
  const bed = flat(grp(W)); bx(bed, '#9a8660', 2.7, 0.1, 0.7, 0, -0.46, 0); for (const [x, r] of [[-1.1, 0.1], [-0.25, 0.07], [0.55, 0.12], [1.05, 0.06]]) ball(bed, '#c9b586', r, x, -0.41, 0.15, 1.3, 0.7, 1); for (const [x, h] of [[-1.25, 0.34], [-0.62, 0.24], [0.2, 0.3], [0.86, 0.22]]) tube(bed, '#4f9a5a', [[x, -0.42, -0.2], [x + 0.07, -0.42 + h * 0.5, -0.2], [x - 0.03, -0.42 + h, -0.2]], 0.035);
  const bolt = flat(grp(W, -0.25, 2.25, 0.3)), pts = [[0.1, 0], [-0.16, -0.45], [0.12, -0.5], [-0.16, -1.0], [0.12, -1.05], [-0.04, -1.6]];
  for (let i = 0; i < 5; i++) { const q = rod(bolt, '#ffffff', [...pts[i], 0], [...pts[i + 1], 0], 0.11 - i * 0.014, 0.096 - i * 0.014); q.material = new THREE.MeshBasicMaterial({ color: i % 2 ? '#fff7a0' : '#ffffff' }); }
  // fall streaks above the upper eel
  const streaks = [-0.75, -0.3, 0.25, 0.7].map((x, i) => { const g = flat(grp(W, x, 0, 0.1)); const q = rod(g, '#cfe4ff', [0, 0, 0], [0, 0.34 + 0.08 * (i % 2), 0], 0.028, 0.006); q.material = new THREE.MeshBasicMaterial({ color: '#cfe4ff' }); return g; });
  const bubbles = [...Array(6)].map((_, i) => flat(ball(W, '#6fb8c4', 0.035 + 0.012 * (i % 3), 0, [1.9, -0.2, 2.0, -0.26, 1.85, -0.16][i], -0.45)));
  return { G, tick(u) {
    const drop = S(0.375, 0.46, u) * (1 - S(0.72, 0.92, u)), zap = win(u, 0.37, 0.54, 0.035), shake = bump(u, 0.46, 0.1);
    const Y = lerp(HI, LO, drop) - 0.1 * bump(u, 0.47, 0.03) + 0.05 * sin(u * TAU * 34) * shake;
    const zk = win(u, 0.31, 0.45, 0.035); bolt.scale.set(max(0.001, zk), max(0.001, S(0.31, 0.37, u) * (1 - S(0.42, 0.45, u))), 1); bolt.position.x = zk < 0.01 ? 90 : -0.25;
    cloud.scale.setScalar(1 + 0.18 * bump(u, 0.34, 0.07));
    E.forEach((e, j) => { const s = j ? -1 : 1;
      // the kick is added to both alike, so the gap between them is the same everywhere
      e.update((t) => [0.82 - 1.9 * t, Y + 0.17 * sin(t * 13) * zap + s * (D + 0.18 * sin(t * 8.5 - u * TAU * 5) * S(0, 0.4, t) * (1 - 0.55 * win(u, 0.44, 0.7, 0.05))), 0], () => [0, s, 0]);
      const shut = win(u, 0.39, 0.66, 0.035); e.eyes.forEach((q) => q((1 - shut) * blink(u, 0.2, 0.95))); });
    gauge.position.y = Y; const show = win(u, 0.54, 0.74, 0.05); tick.position.y = Y + D + 0.34; size(tick, show * (1 + 0.35 * bump(u, 0.59, 0.04))); if (show >= 0.01) tick.position.x = 1.3;
    const fall = win(u, 0.385, 0.5, 0.03); streaks.forEach((q, i) => { q.position.y = Y + D + 0.34 + 0.06 * (i % 2); q.position.x = fall < 0.01 ? 90 : [-0.75, -0.3, 0.25, 0.7][i]; q.scale.set(1, max(0.001, fall), 1); });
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
// bus fabric: lightning hits its back half, which goes grey and limp; the front half drags it along until it wakes
function centiLane() {
  const G = new THREE.Group(), N = 16, segs = [], C = grp(G, 0.12, 0, 0);
  for (let i = 0; i < N; i++) { const g = grp(C), lit = ball(g, CA, 0.165, 0, 0, 0, 0.66, 1, 1.1); lit.material = tint(i % 2 ? CA : CB); const legs = [-1, 1].map((s) => { const l = { s, ...leg(g, s, 0.16, 0.34) }; l.g.rotation.order = 'YXZ'; return l; }); const mat = tint(CL); legs.forEach((l) => { l.a.material = l.b.material = mat; }); segs.push({ g, lit, legs, mat }); }
  const head = chead(C, 0.25);
  flat(bx(G, '#2f5a68', 3.1, 0.08, 1.1, 0, -0.05, 0));
  const L = 3.2, pebbles = [0, 1, 2, 3].map((i) => ({ i, o: flat(ball(G, '#b9a98c', 0.085, 0, 0.02, i % 2 ? 0.1 : -0.12, 1.3, 0.9, 1.2)) }));
  const ticks = [...Array(8)].map(() => flat(bx(G, '#1d3b46', 0.07, 0.012, 1.1, 0, -0.008, 0)));
  // the two furrows its limp half scrapes in the ground
  const furrow = [-0.3, 0.3].map((z) => flat(bx(G, '#e9d9ae', 1, 0.02, 0.11, 0, -0.004, z)));
  const bolt = flat(grp(C, -0.72, 1.45, 0.25)), bp = [[0.14, 0], [-0.12, -0.38], [0.12, -0.42], [-0.1, -0.76], [0.1, -0.8], [0, -1.18]];
  for (let i = 0; i < 5; i++) { const q = rod(bolt, '#ffffff', [...bp[i], 0], [...bp[i + 1], 0], 0.1 - i * 0.012, 0.088 - i * 0.012); q.material = new THREE.MeshBasicMaterial({ color: i % 2 ? '#fff7a0' : '#ffffff' }); }
  const star = flat(grp(C, -0.72, 0.45, 0.3)); for (let i = 0; i < 8; i++) { const t = i * TAU / 8; const q = rod(star, '#fff7a0', [0.1 * cos(t), 0.1 * sin(t), 0], [0.42 * cos(t), 0.42 * sin(t), 0], 0.06, 0.008); q.material = new THREE.MeshBasicMaterial({ color: '#fff7a0' }); }
  const dust = [...Array(6)].map(() => flat(ball(G, '#e6dcc4', 0.09, 0, 0, 0))), sweat = [0, 1, 2].map(() => flat(ball(G, '#9fe8ff', 0.08, 0, 0, 0, 0.8, 1.25, 0.8)));
  return { G, tick(u) {
    const strain = win(u, 0.3, 0.78, 0.06), beat = sin(u * TAU * 13), surge = 0.11 * strain * beat;
    const d = 6.4 * u - 0.035 * strain * cos(u * TAU * 13);
    const wrap = (x0) => -1.6 + (((x0 - d) % L) + L) % L;
    const pb = pebbles.map(({ i, o }) => { const x = wrap(i * L / 4); o.position.x = x; o.scale.set(1.3, 0.9, 1.2).multiplyScalar(max(0.001, S(-1.58, -1.4, x) * (1 - S(1.35, 1.55, x)))); return x; });
    ticks.forEach((o, i) => { const x = wrap(i * L / 8); o.position.x = x; const k = S(-1.55, -1.4, x) * (1 - S(1.35, 1.5, x)); o.scale.x = max(0.001, k); o.visible = k > 0.1; });
    let grey = 0;
    segs.forEach((q, i) => { const dead = i >= 8 ? S(0.22 + (i - 8) * 0.008, 0.27 + (i - 8) * 0.008, u) * (1 - S(0.79 + (i - 8) * 0.012, 0.83 + (i - 8) * 0.012, u)) : 0;
      const live = i < 8 ? strain : 0, ph = u * TAU * 8 - i * 0.8, x = 0.98 - (i + 1) * 0.14 + surge * (i < 8 ? 1 : 0.55 + 0.45 * S(15, 8, i));
      const over = dead * pb.reduce((v, p) => v + 0.1 * bump(x + 0.12, p, 0.22), 0);
      const slope = i < 8 ? S(5, 8, i) : 0, stiff = S(0.22, 0.3, u) * (1 - S(0.8, 0.88, u));
      q.g.position.set(x, lerp(0.34 - 0.08 * slope * stiff + 0.02 * sin(ph) * (1 - dead), 0.165, dead) + over + 0.16 * bump(u, 0.82 + (i - 8) * 0.012, 0.04) * (i >= 8), 0.04 * sin(u * TAU * 4 - i * 0.45) * (1 - dead));
      mix(q.lit.material, i % 2 ? CA : CB, i % 2 ? '#6f7488' : '#d6dae6', dead); mix(q.mat, CL, '#868da3', dead); q.legs.forEach((l) => l.g.scale.setScalar(1 - 0.15 * dead));
      q.legs.forEach((l) => { const sw = ph + (l.s > 0 ? PI : 0);
        l.g.rotation.y = lerp((0.5 + 0.35 * live) * sin(sw), -l.s * 1.35, dead); l.g.rotation.x = lerp(-l.s * max(0, cos(sw)) * (0.3 + 0.25 * live), -l.s * 0.5, dead); });
      grey += dead / 8; });
    // the head leads: low and leaning into it while it hauls
    head.H.position.set(1.08 + surge * 1.15, 0.42 - 0.1 * strain + 0.015 * sin(u * TAU * 8) + 0.14 * bump(u, 0.9, 0.045), 0); head.H.rotation.z = -0.3 * strain + 0.25 * bump(u, 0.9, 0.06);
    const look = win(u, 0.23, 0.31, 0.025); head.H.rotation.y = -1.9 * look;
    head.eyes.forEach((e) => { e.scale.setScalar(1 + 0.35 * look + 0.15 * bump(u, 0.9, 0.06)); e.scale.y *= blink(u, 0.08, 0.95) * (1 - 0.55 * strain); });
    head.f.forEach((f, i) => { f.rotation.z = 0.2 * sin(u * TAU * 8 + i * 2 - 1) - 0.55 * strain + 0.3 * look; });
    const zk = win(u, 0.165, 0.27, 0.025); bolt.scale.set(max(0.001, zk), max(0.001, S(0.165, 0.21, u)), 1); bolt.position.x = zk < 0.01 ? 90 : -0.72;
    size(star, win(u, 0.195, 0.3, 0.025) * (1 + 0.2 * sin(u * TAU * 25))); if (star.scale.x >= 0.01) star.position.x = -0.72;
    const len = 0.7 * S(0.32, 0.5, u), gone = 1 - S(0.8, 0.86, u), tail = 0.12 + 0.98 - N * 0.14;
    furrow.forEach((o) => { o.scale.x = max(0.001, len * gone); o.position.x = len * gone < 0.01 ? 90 : tail - len * gone / 2 + 0.1; });
    dust.forEach((o, i) => { const p = (u * 13 + i / 6) % 1, k = strain * sin(PI * p) * grey; o.position.set(tail - 0.02 - 0.3 * p, 0.05 + 0.16 * p, 0.17 * (i - 2.5)); size(o, k); });
    sweat.forEach((o, i) => { const p = (u * 9 + i / 3) % 1, k = strain * sin(PI * p); o.position.set(1.0 - 0.4 * p + 0.16 * i, 0.68 + 0.42 * p - 0.3 * p * p, (i - 1) * 0.3); size(o, k); });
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
// logic gates: it waits at a flag with its front feet in the air while a ball rolls up its back; when the ball lands, stamp, and a big step past the flag
function milli() {
  const G = new THREE.Group(), N = 13, segs = [], B = grp(G);
  for (let i = 0; i < N; i++) { const g = grp(B), body = ball(g, CA, 0.15, 0, 0, 0, 0.62, 1, 1.1); body.material = tint(i % 2 ? CA : CB); const legs = [-1, 1].map((s) => [-0.035, 0.035].map((dx) => { const q = leg(g, s, 0.15, 0.19); q.g.position.x = dx; return q; })); segs.push({ g, body, legs }); }
  const head = chead(B, 0.23), skin = tint(CA); head.H.children[0].material = skin;
  // two big front feet, big dark boots: high in the air until the answer arrives
  const feet = [-1, 1].map((s) => { const g = grp(B); const arm = rod(g, CL, [0, 0, 0], [0.34, -0.12, s * 0.06], 0.075, 0.065); const boot = grp(g, 0.36, -0.13, s * 0.065); ball(boot, '#7a2a1e', 0.13, 0.04, 0, 0, 1.4, 0.85, 1); return { s, g, boot }; });
  const neck = [0.3, 0.55, 0.78].map((k) => ({ k, o: ball(B, CA, 0.14, 0, 0, 0) })); const carry = flat(grp(B)); glow(carry, '#9fe8ff', 0.2, 0, 0, 0); glow(carry, '#ffffff', 0.09, 0.03, 0.06, 0.15);
  const marks = [...Array(9)].map(() => flat(bx(G, '#3a5c8c', 0.1, 0.02, 0.85, 0, -0.012, 0)));
  const flag = flat(grp(G, 0.74, 0, -0.62)); rod(flag, '#c6cbdb', [0, 0, 0], [0, 1.0, 0], 0.035); { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-0.44, -0.14); sh.lineTo(0, -0.28); add(flag, new THREE.ShapeGeometry(sh), '#ff4f5e', 0, 1.0, 0); }
  const line = flat(bx(G, '#ffffff', 0.08, 0.016, 1.15, 0.74, 0.004, -0.05));
  const burst = flat(grp(B)); for (let i = 0; i < 10; i++) { const t = i * TAU / 10; const q = rod(burst, '#d9fbff', [0.2 * cos(t), 0.2 * sin(t), 0], [0.52 * cos(t), 0.52 * sin(t), 0], 0.06, 0.008); q.material = new THREE.MeshBasicMaterial({ color: '#d9fbff' }); }
  const dust = [...Array(10)].map(() => flat(ball(G, '#e6dcc4', 0.13, 0, 0, 0)));
  const xs = (i) => 0.82 - (i + 1) * 0.142;
  return { G, tick(u) {
    const ride = S(0.1, 0.56, u), k = N - 1 - ride * (N - 1), step = S(0.7, 0.83, u), back = S(0.94, 1, u), go = 0.95 * step * (1 - back);
    B.position.x = -0.55 + go;
    const ground = 0.95 * back;
    marks.forEach((o, i) => { const x = -1.55 + ((i * 0.36 - ground) % 3.24 + 3.24) % 3.24; o.position.x = x; const k = S(-1.55, -1.4, x) * (1 - S(1.52, 1.68, x)); o.scale.x = max(0.001, k); o.visible = k > 0.15; });
    const fk = 1 - win(u, 0.935, 1.0, 0.03); [flag, line].forEach((o) => { o.scale.y = max(0.001, fk); o.visible = fk > 0.02; });
    // rear up with the front feet raised, hang there, then slam down
    const rear = S(0.06, 0.15, u) * (1 - S(0.64, 0.675, u)), tremble = 0.018 * sin(u * TAU * 40) * win(u, 0.16, 0.56, 0.04);
    segs.forEach((q, i) => { const h = bump(i, k, 2) * win(u, 0.09, 0.62, 0.04), r = rear * max(0, 1 - i / 4) ** 2; q.g.position.set(xs(i) - 0.05 * r, 0.22 - 0.02 * h + 0.38 * r + 0.1 * bump(u, 0.735 + i * 0.008, 0.05), 0); q.g.rotation.z = 0.52 * r; mix(q.body.material, i % 2 ? CA : CB, '#d9fbff', h);
      q.g.scale.set(1, 1 - 0.14 * h, 1 + 0.2 * h); q.legs.forEach((pair, s) => pair.forEach((l, j) => { l.g.rotation.y = 0.5 * sin(step * TAU * 3 - i * 0.7 - j * 0.3 + s * PI) * win(u, 0.7, 0.84, 0.03); })); });
    const slam = bump(u, 0.685, 0.03);
    head.H.position.set(0.9 - 0.08 * rear, 0.3 + 0.62 * rear - 0.08 * slam + tremble + 0.05 * bump(u, 0.87, 0.04), 0); head.H.scale.setScalar(1 + 0.18 * bump(u, 0.6, 0.04)); head.H.rotation.z = 0.2 * rear;
    const look = win(u, 0.15, 0.57, 0.04); head.H.rotation.y = -2.15 * look;
    feet.forEach(({ s, g, boot }) => { g.position.set(head.H.position.x - 0.02, head.H.position.y - 0.13, s * 0.2); g.rotation.z = 0.9 * rear - 0.04 * (1 - rear) + 0.1 * sin(u * TAU * 30 + s) * win(u, 0.16, 0.56, 0.04); boot.rotation.z = -g.rotation.z * (1 - rear); });
    mix(skin, CA, '#9fe8ff', win(u, 0.575, 0.66, 0.02));
    const sit = S(0.54, 0.58, u), cx = lerp(xs(k), 0.78, sit), cy = lerp(0.52, 1.28, sit) + 0.08 * Math.abs(sin(ride * PI * 6)) * (1 - sit) + 0.34 * rear * max(0, 1 - max(0, k) / 4) * (1 - sit);
    carry.position.set(cx, cy, 0); size(carry, S(0.04, 0.1, u) * (1 - S(0.585, 0.615, u)));
    neck.forEach(({ k, o }) => o.position.lerpVectors(segs[0].g.position, head.H.position, k));
    burst.position.set(0.8, 1.05, 0.28); size(burst, win(u, 0.585, 0.67, 0.025) * (1 + 0.25 * bump(u, 0.625, 0.04))); if (burst.scale.x >= 0.01) burst.position.x = 0.8;
    dust.forEach((d, i) => { const a = S(0.665, 0.8, u), t = (i + 0.5) * TAU / 10, R = 0.3 + (0.3 + 0.12 * (i % 3)) * a; d.position.set(0.55 + R * cos(t), 0.08 + 0.22 * a * (1 + (i % 2)), R * sin(t)); size(d, win(u, 0.662, 0.8, 0.022) * (i % 3 === 0 ? 1.15 : 0.7) * (1 - 0.4 * a)); });
    head.eyes.forEach((e) => e.scale.setScalar(1 + 0.3 * rear)); head.eyes.forEach((e) => e.scale.y *= blink(u, 0.4, 0.9));
    head.f.forEach((f, i) => { f.rotation.z = 0.12 * sin(u * TAU * 5 + i) - 0.3 * rear + 0.4 * slam; });
  } };
}

// ---- barnacle: the wall gets scrubbed clean; it clamps shut, everything else is wiped off, and it opens again
function barnacle() {
  const G = new THREE.Group(), a = '#e8dcc0', b = '#b7a58a', f = '#ff6f8f';
  bx(G, '#1d3b2a', 2.7, 2.1, 0.08, 0, 0, -0.1); for (const x of [-1.15, 1.15]) for (const y of [-0.82, 0.82]) ball(G, '#3f7a55', 0.07, x, y, -0.05);
  const B = grp(G, -0.15, -0.1, -0.04), turn = grp(B); turn.rotation.set(-0.18, 0.22, 0);
  const cone = add(turn, new THREE.CylinderGeometry(0.34, 0.66, 0.5, 8, 1, true), a, 0, 0, 0.22); cone.rotation.x = PI / 2;
  for (let i = 0; i < 7; i++) { const t = i * TAU / 7 + 0.2, k = i % 2 ? 1 : 0.7; rod(turn, b, [0.64 * cos(t), 0.64 * sin(t), 0.02], [0.36 * cos(t), 0.36 * sin(t), 0.48], 0.09, 0.045); rod(turn, i % 2 ? a : b, [0.38 * cos(t), 0.38 * sin(t), 0.42], [0.37 * cos(t), 0.37 * sin(t), 0.47 + 0.2 * k], 0.11, 0.004); }
  // everything else that has grown on the board: weeds, lumps, a starfish, a mussel, a snail
  const lump = (g) => { for (const [x, y, r, c] of [[0, 0, 0.13, '#a88a3c'], [0.13, 0.05, 0.09, '#c4a54c'], [-0.09, -0.06, 0.08, '#7c6128']]) ball(g, c, r, x, y, 0.04, 1, 1, 0.7); };
  const weed = (g) => { for (const [x, y] of [[-0.14, 0.2], [0.0, 0.27], [0.15, 0.18]]) tube(g, '#6fbf4a', [[0, -0.1, 0.04], [x * 0.3, 0.04, 0.08], [x, y, 0.06]], 0.038); ball(g, '#4f9a38', 0.08, 0, -0.1, 0.04, 1.3, 0.7, 1); };
  const star5 = (g) => { for (let k = 0; k < 5; k++) { const t = k * TAU / 5 + PI / 2; rod(g, '#b06ad8', [0, 0, 0.05], [0.22 * cos(t), 0.22 * sin(t), 0.04], 0.07, 0.022); } ball(g, '#d79bf0', 0.06, 0, 0, 0.09); };
  const mussel = (g) => { const q = ball(g, '#4a5fb8', 0.13, 0, 0, 0.05, 0.7, 1.35, 0.6); q.rotation.z = 0.7; const r = ball(g, '#4a5fb8', 0.1, 0.12, -0.08, 0.05, 0.7, 1.35, 0.6); r.rotation.z = -0.3; };
  const snail = (g) => { ball(g, '#e07a5f', 0.14, -0.02, 0.03, 0.05, 1, 1, 0.7); ball(g, '#a84a3a', 0.07, -0.02, 0.03, 0.14); ball(g, '#e8c9a0', 0.07, 0.08, -0.09, 0.05, 1.9, 0.8, 1); };
  const grime = [[0.85, 0.66, weed], [0.2, 0.82, lump], [-0.7, 0.7, star5], [-1.02, 0.14, weed], [0.8, 0.1, mussel], [0.72, -0.56, snail], [-0.02, -0.82, lump], [-0.9, -0.55, mussel], [-0.4, 0.66, lump]].map(([x, y, make], i) => { const g = flat(grp(G, x, y, -0.03)); make(g); return { g, x, y, i }; });
  add(turn, new THREE.CircleGeometry(0.33, 16), '#23101c', 0, 0, 0.4);
  const lids = [-1, 1].map((s) => { const h = grp(turn, s * 0.34, 0, 0.47); const sh = new THREE.Shape(); sh.moveTo(0, -0.3); sh.quadraticCurveTo(-s * 0.1, -0.36, -s * 0.345, 0); sh.quadraticCurveTo(-s * 0.1, 0.36, 0, 0.3); sh.lineTo(0, -0.3); add(h, new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), '#8d7a66'); return h; });
  const E = grp(turn, 0, 0, 0.3); const stalk = rod(E, f, [0, 0, -0.22], [0, 0, 0.2], 0.07); ball(E, '#fff6d8', 0.19, 0, 0, 0.25); const iris = grp(E, 0, 0, 0.25); ball(iris, '#ff9a2e', 0.12, 0, 0, 0.17, 1, 1, 0.5); ball(iris, INK, 0.07, 0, 0, 0.22, 1, 1, 0.5); ball(iris, '#ffffff', 0.028, 0.045, 0.045, 0.27);
  const arm = grp(turn, 0.1, 0.1, 0.34);
  const fr = [-1, 0, 1].map((k) => { const g = grp(arm), pts = [[0, 0, 0], [0.05, 0.07 + k * 0.03, 0.46], [0.46, 0.4 + k * 0.2, 0.56], [0.76, 0.3 + k * 0.4, 0.52]]; tube(g, f, pts, 0.035); const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))); for (let i = 3; i <= 9; i++) { const p = c.getPoint(i / 9.4), t = c.getTangent(i / 9.4); for (const s of [-1, 1]) rod(g, '#ffc4d0', p.toArray(), [p.x - t.y * s * 0.12 + t.x * 0.05, p.y + t.x * s * 0.12 + t.y * 0.05, p.z], 0.02, 0.008); } return { g, k }; });
  // smug: an upper eyelid that slides half way down
  const lid = add(E, new THREE.SphereGeometry(0.205, 18, 8, 0, TAU, 0, PI / 2), '#b7a58a', 0, 0, 0.25);
  // the cleaner: a small robot at the corner, its long arm and a big scrubbing brush, bristles down
  const bot = flat(grp(G, 1.52, -1.02, 0.25)); bx(bot, '#9aa3b8', 0.34, 0.34, 0.3, 0, 0, 0); ball(bot, '#9aa3b8', 0.17, 0, 0.17, 0, 1, 0.8, 0.85); for (const x of [-0.07, 0.07]) { ball(bot, '#ffffff', 0.055, x, 0.2, 0.15); ball(bot, INK, 0.028, x - 0.012, 0.22, 0.2); }
  const boom = flat(grp(G)), sleeve = rod(boom, '#7d869e', [0, 0, 0], [0, 1, 0], 0.085), inner = rod(boom, '#c6cbdb', [0, 0, 0], [0, 1, 0], 0.045);
  const br = flat(grp(G)); bx(br, '#d88a3a', 0.7, 0.2, 0.24, 0, 0, 0); bx(br, '#f0ab58', 0.7, 0.05, 0.25, 0, 0.11, 0); for (let i = 0; i < 9; i++) for (const dz of [-0.07, 0.07]) rod(br, '#f4f7ff', [-0.3 + i * 0.075, -0.09, dz], [-0.33 + i * 0.0825, -0.34, dz * 1.2], 0.032, 0.022); ball(br, '#7d869e', 0.1, 0.12, 0.17, 0);
  const foam = [...Array(9)].map((_, i) => flat(ball(G, '#dff4ff', 0.06 + 0.022 * (i % 3), 0, 0, 0)));
  const shine = [[-0.85, 0.55], [0.85, 0.55], [-0.8, -0.6], [0.7, -0.45]].map(([x, y]) => { const g = flat(grp(G, x, y, 0)); for (const [dx, dy] of [[0.17, 0], [-0.17, 0], [0, 0.17], [0, -0.17]]) { const q = rod(g, '#ffffff', [0, 0, 0], [dx, dy, 0], 0.035, 0.002); q.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); } return g; });
  flat(bx(G, '#4a5064', 2.9, 0.06, 0.5, 0, -1.29, 0.05));
  const PATH = [[0, 1.3, -0.55], [0.13, 1.3, -0.55], [0.19, 0.95, 0.82], [0.31, -0.95, 0.84], [0.36, -1.02, 0.26], [0.46, 0.9, 0.24], [0.51, 0.95, -0.36], [0.6, -0.95, -0.38], [0.645, -0.15, 0.2], [0.74, -0.15, 0.2], [0.82, 1.3, -0.55], [1, 1.3, -0.55]];
  const at = (u) => { let i = 0; while (i < PATH.length - 2 && u > PATH[i + 1][0]) i++; const [a0, x0, y0] = PATH[i], [a1, x1, y1] = PATH[i + 1], k = S(a0, a1, u); return [lerp(x0, x1, k), lerp(y0, y1, k)]; };
  // each growth comes off the first time the brush reaches it
  for (const q of grime) { let t = 0.14; while (t < 0.66 && Math.hypot(at(t)[0] - q.x, at(t)[1] - 0.2 - q.y) > 0.42) t += 0.004; if (t >= 0.66) throw new Error('the brush misses growth ' + q.i); q.t = t; }
  return { G, tick(u) {
    const scrub = win(u, 0.17, 0.75, 0.03), onIt = win(u, 0.635, 0.755, 0.02);
    const [px, py] = at(u), x = px + 0.07 * sin(u * TAU * 36) * scrub + 0.26 * sin(u * TAU * 27) * onIt, y = py + 0.04 * sin(u * TAU * 54) * scrub;
    br.position.set(x, y, 0.95); br.rotation.z = 0.08 * sin(u * TAU * 36) * scrub;
    const from = new THREE.Vector3(1.52, -0.9, 0.3), to = new THREE.Vector3(x + 0.12, y + 0.17, 0.95), v = to.clone().sub(from), len = v.length(), dir = v.normalize(), q0 = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    for (const [o, a, b] of [[sleeve, 0, len * 0.55], [inner, len * 0.45, len]]) { o.position.copy(from).addScaledVector(dir, (a + b) / 2); o.quaternion.copy(q0); o.scale.y = max(0.001, b - a); }
    bot.position.y = -1.02 + 0.03 * sin(u * TAU * 18) * scrub;
    const gone = 1 - S(0.945, 0.968, u), fresh = S(0.972, 0.996, u);
    for (const q of grime) { const k = u > 0.97 ? 0 : min(1, max(0, (u - q.t) / 0.1)); const hx = [1.05, 0.62, -0.62, -1.15, 0.86, 0.38, -0.1, -0.86, -0.36][q.i];
      q.g.position.set(lerp(q.x, hx, k), lerp(q.y, -1.13 + 0.02 * (q.i % 3), k * k) + 0.2 * sin(PI * min(1, k * 2)) * (1 - k), lerp(-0.03, 0.12, k)); q.g.rotation.z = k * (q.i % 2 ? 2.4 : -2.4); q.g.scale.setScalar(max(0.001, u > 0.97 ? fresh : gone)); }
    foam.forEach((o, i) => { const p = (u * 16 + i / 9) % 1, k = scrub * sin(PI * p); o.position.set(x - 0.34 + 0.085 * i, y - 0.3 + 0.2 * p * (i % 2 ? 1 : -0.4), 1.1); size(o, k); });
    shine.forEach((g, i) => { const k = win(u, 0.8 + i * 0.015, 0.93, 0.03); g.position.x = k < 0.01 ? 90 : [-0.85, 0.85, -0.8, 0.7][i]; g.scale.setScalar(max(0.001, k * (0.75 + 0.25 * sin(u * TAU * 12 + i * 2)))); });
    lids.forEach((l, i) => { l.rotation.y = (i ? 1 : -1) * 2.0 * (1 - 0.06 * sin(u * TAU * 3)); });
    // the eye stays where it is, squeezed shut while the brush is at work, then opens wide and turns smug
    const squeeze = S(0.16, 0.2, u) * (1 - S(0.79, 0.83, u)), smug = win(u, 0.86, 0.95, 0.03);
    E.position.z = 0.34; E.scale.set(1 + 0.15 * bump(u, 0.84, 0.035), max(0.12, 1 - 0.88 * squeeze) + 0.2 * bump(u, 0.84, 0.035), 1);
    lid.rotation.x = lerp(-1.3, 0.45, smug);
    iris.position.set(0.08 * win(u, 0.06, 0.16) + 0.09 * smug, -0.02 * smug, 0.25);
    const reach = max(1 - S(0.14, 0.18, u), S(0.84, 0.9, u)); arm.scale.setScalar(max(0.001, reach)); arm.visible = reach > 0.02; arm.rotation.z = 0.35 * sin(u * TAU * 6 + 0.6 * win(u, 0.84, 1)) * reach;
    fr.forEach(({ g, k }) => { g.rotation.z = 0.2 * k * sin(u * TAU * 10); });
    const rattle = onIt * sin(u * TAU * 27); turn.position.x = 0.025 * rattle; turn.scale.set(1 + 0.03 * onIt, 1 + 0.03 * onIt, 1 - 0.08 * onIt);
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
// band gap: a weak beam from the lamp does nothing; a strong one throws it clean up to the top ledge; it drops back and gives off light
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
  // a desk lamp: foot, two arms, a shade with the bulb showing in its mouth
  const L = grp(W, 1.55, 1.45, 0); ball(W, '#d8574a', 0.34, 2.05, 0.03, 0, 1.25, 0.32, 1.25); rod(W, '#c6cbdb', [2.05, 0.08, 0], [2.36, 1.05, 0], 0.06); ball(W, '#d8574a', 0.11, 2.36, 1.05, 0); rod(W, '#c6cbdb', [2.36, 1.05, 0], [1.72, 1.72, 0], 0.06); ball(W, '#d8574a', 0.09, 1.72, 1.72, 0);
  L.rotation.z = 0.62; add(L, new THREE.SphereGeometry(0.36, 20, 10, 0, TAU, 0, PI / 2), '#d8574a', 0, 0, 0).rotation.z = -PI / 2; ball(L, '#d8574a', 0.12, 0.36, 0, 0);
  const bulb = ball(L, '#8d93a6', 0.23, -0.17, 0, 0); bulb.material = new THREE.MeshBasicMaterial();
  const beam = (col, r0, r1) => { const g = flat(grp(W)), q = add(g, new THREE.CylinderGeometry(r1, r0, 1, 20, 1, true), col, 0, 0, 0); q.material = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }); return { g, q }; };
  const weak = beam('#8c8a68', 0.07, 0.27), strong = beam('#fff3a0', 0.2, 0.52);
  const from = new THREE.Vector3(1.32, 1.28, 0.1), to = new THREE.Vector3(0.52, 0.8, 0.2), dir = to.clone().sub(from), len = dir.length(); dir.normalize();
  const cast = ({ g, q }, reach, fat) => { q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); q.position.copy(from).addScaledVector(dir, len * reach / 2); q.scale.set(max(0.001, fat), max(0.001, len * reach), max(0.001, fat)); g.visible = fat > 0.02 && reach > 0.02; };
  // the light it gives back: a ball with a tail, sent off the other way
  const photon = flat(grp(W)); glow(photon, '#ffd23f', 0.19, 0, 0, 0); glow(photon, '#fffbe0', 0.09, -0.04, 0.02, 0.17); for (let i = 1; i <= 3; i++) glow(photon, '#ffd23f', 0.13 - 0.03 * i, 0.19 + 0.17 * i, -0.015 * i * i, 0);
  const ring = flat(grp(W, -0.05, 0.85, 0.55)); for (let i = 0; i < 10; i++) { const t = i * TAU / 10; const q = rod(ring, '#ffd23f', [0.48 * cos(t), 0.48 * sin(t), 0], [0.82 * cos(t), 0.82 * sin(t), 0], 0.05, 0.008); q.material = new THREE.MeshBasicMaterial({ color: '#ffd23f' }); }
  return { G, tick(u) {
    const w = win(u, 0.09, 0.27, 0.025), st = win(u, 0.355, 0.49, 0.022);
    cast(weak, S(0.09, 0.125, u), w * (1 + 0.1 * sin(u * TAU * 30))); cast(strong, S(0.355, 0.385, u), st * (1 + 0.08 * sin(u * TAU * 40)));
    bulb.material.color.set('#e4e6ee').lerp(new THREE.Color('#d8cf8a'), w).lerp(new THREE.Color('#ffef6a'), st); bulb.scale.setScalar(1 + 0.45 * st);
    const up = max(0, min(1, (u - 0.425) / 0.11)), down = max(0, min(1, (u - 0.71) / 0.095));
    let y = up < 0.55 ? 2.15 * sin(up / 0.55 * PI / 2) : 2.15 - 0.65 * S(0.6, 1, up), z = -0.72 * S(0.5, 0.85, up);
    if (down > 0) { y = down < 0.35 ? 1.5 + 0.55 * sin(down / 0.35 * PI / 2) : 2.05 * (1 - ((down - 0.35) / 0.65) ** 2); z = -0.72 * (1 - S(0.08, 0.36, down)); }
    F.position.set(z * 0.5, y, z);
    const air = max(sin(PI * up), sin(PI * down)); legs(min(1, 1.3 * max(sin(PI * min(1, up / 0.62)), sin(PI * max(0, down - 0.38) / 0.62))));
    const sq = 0.3 * bump(u, 0.415, 0.02) + 0.25 * bump(u, 0.545, 0.03) + 0.45 * bump(u, 0.815, 0.033); F.scale.set(1 + sq * 0.6, 1 - sq, 1 + sq * 0.6); F.position.y += 0.19 * sq;
    B.rotation.z = 0.2 * sin(PI * up) - 0.12 * sin(PI * down) - 0.1 * win(u, 0.17, 0.3, 0.035);
    const calm = 1 - S(0, 0.3, air); sac.scale.setScalar(0.45 + 0.7 * max(0, sin(u * TAU * 9)) ** 2 * calm * win(u, 0.56, 0.7) + 0.14 * sin(u * TAU * 12) * calm);
    B.position.y = 0.63 + 0.018 * sin(u * TAU * 12) * calm;
    const surprise = win(u, 0.39, 0.55, 0.03); hd.eyes.forEach((e) => { e.scale.setScalar(1 + 0.45 * surprise); e.scale.y *= blink(u, 0.17, 0.22, 0.65); });
    hd.H.rotation.z = 0.25 * win(u, 0.43, 0.53);
    const g = max(0, min(1, (u - 0.825) / 0.16)); photon.position.set(-0.55 - 1.6 * g, 0.95 + 0.75 * g, 0.55); photon.rotation.z = -0.35; size(photon, win(u, 0.82, 0.995, 0.028) * 1.15);
    size(ring, win(u, 0.805, 0.86, 0.022) * (0.7 + 0.5 * S(0.805, 0.86, u))); if (ring.scale.x >= 0.01) ring.position.x = -0.05;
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
sketch('eels-bus-fabric', eelsLane, 1.7, 1.08, 0, 8);
sketch('eels-cmos', eelsRing, 1.25, 0.7, 0, 6);
sketch('centipede-bus-fabric', centiLane, 1.45, 0.38, 0, 9);
sketch('centipede-ept', centiNest, 1.22, 0.52, 0, 8);
sketch('centipede-rtl', milli, 1.45, 0.55, 0, 9);
sketch('barnacle-firmware', barnacle, 1.55, -0.04, 1, 9);
sketch('frog-drivers', frogBounce, 1.48, 0.68, 0, 6);
sketch('frog-bandgap', frogGap, 2.15, 1.65, 0, 9);
sketch('anteater-bus-fabric', anteater, 1.8, 0.55, 0, 10);
