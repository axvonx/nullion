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
  };
}
// ---- bat: hangs by its ears, which are two listening cups clamped on the pipe; its belly is an open card slot, so a newer card
// pushed in from the top knocks the old one out of the bottom
function bat() {
  const G = new THREE.Group(), W = grp(G), a = '#c9864a', b = '#4a2742', p = '#f2a0b0', Y = '#ffd23f', MG = '#ff55ff'; W.rotation.y = 0.3;
  const PY = 2.14;
  flat(rod(W, '#3d6f78', [-1.3, PY, -0.02], [1.3, PY, -0.02], 0.09)); for (const x of [-1.3, 1.3]) flat(bx(W, '#56707c', 0.2, 0.4, 0.4, x, PY, -0.02));
  const bin = flat(grp(W, 0, 0, 0.14)); add(bin, new THREE.CylinderGeometry(0.34, 0.27, 0.48, 20, 1, true), '#8d93a6', 0, 0.24, 0); add(bin, new THREE.TorusGeometry(0.34, 0.04, 8, 24), '#c6cbdb', 0, 0.48, 0).rotation.x = PI / 2; add(bin, new THREE.CircleGeometry(0.27, 20), '#4a4f62', 0, 0.01, 0).rotation.x = -PI / 2;
  const B = grp(W);
  // the belly: two grooved sides and four little lips, open at the top and the bottom
  for (const s of [-1, 1]) { bx(B, a, 0.11, 0.66, 0.16, s * 0.33, 0.98, 0.12); bx(B, '#fff0d8', 0.035, 0.66, 0.18, s * 0.265, 0.98, 0.12); for (const y of [0.69, 1.27]) bx(B, '#fff0d8', 0.07, 0.06, 0.2, s * 0.235, y, 0.12);
    for (const k of [-1, 0, 1]) rod(B, b, [s * 0.33, 0.66, 0.12], [s * 0.33 + k * 0.07, 0.56, 0.16], 0.028, 0.008); }
  const H = grp(W, 0, 1.5, -0.24); ball(H, a, 0.28, 0, 0, 0);
  for (const s of [-1, 1]) rod(B, a, [s * 0.33, 1.27, 0.1], [s * 0.1, 1.48, -0.22], 0.09, 0.11);
  ball(H, '#dca878', 0.12, 0, -0.07, 0.23, 1.1, 0.8, 0.8); ball(H, INK, 0.045, 0, -0.04, 0.33);
  const eyes = [-1, 1].map((s) => { const g = eye(H, s * 0.13, 0.08, 0.22, 0.095, '#ffffff'); g.rotation.y = -PI / 2; return g; });
  const fangs = [-1, 1].map((s) => rod(H, '#ffffff', [s * 0.05, -0.13, 0.27], [s * 0.05, -0.22, 0.27], 0.022, 0.003));
  // the ears: two long stalks ending in big cups that sit round the pipe
  const cups = [-1, 1].map((s) => { const g = grp(W, s * 0.62, PY, -0.02); const bell = add(g, new THREE.CylinderGeometry(0.12, 0.26, 0.26, 18, 1, true), a, 0, -0.14, 0); add(g, new THREE.TorusGeometry(0.25, 0.045, 8, 22), p, 0, -0.27, 0).rotation.x = PI / 2; add(g, new THREE.TorusGeometry(0.11, 0.055, 8, 18), b, 0, 0, 0).rotation.y = PI / 2; return { g, s }; });
  for (const s of [-1, 1]) { tube(W, a, [[s * 0.17, 1.66, -0.24], [s * 0.5, 1.7, -0.16], [s * 0.62, 1.9, -0.04]], 0.075); tube(W, p, [[s * 0.2, 1.68, -0.18], [s * 0.5, 1.72, -0.09], [s * 0.6, 1.88, 0.03]], 0.035); }
  const wave = [-1, 1].map((s) => [0, 1].map((i) => { const g = flat(grp(W, s * 0.62, PY - 0.14, 0.05)); const q = tube(g, '#9fe8ff', [-0.8, -0.4, 0, 0.4, 0.8].map((t) => [s * (0.36 + 0.16 * i) * cos(t), (0.36 + 0.16 * i) * sin(t), 0]), 0.028); q.material = new THREE.MeshBasicMaterial({ color: '#9fe8ff' }); return g; }));
  // two wings of the same make as before, behind the card slot
  const wings = [-1, 1].map((s) => { const g = grp(B, -s * 0.2, 1.3, -0.2); for (const y of [1.18, 0.82]) rod(B, b, [-s * 0.33, y, 0.08], [-s * 0.3, y, -0.17], 0.045); g.rotation.y = -PI / 2; return batWing(g, s); });
  const card = () => { const g = flat(grp(W)), mat = tint(Y); bx(g, '#ffffff', 0.38, 0.38, 0.05, 0, 0, 0); bx(g, Y, 0.3, 0.3, 0.07, 0, 0, 0).material = mat; for (const y of [0.07, -0.07]) bx(g, '#3a2410', 0.22, 0.06, 0.09, 0, y, 0); return { g, mat }; };
  const mine = card(), news = card();
  const cross = grp(mine.g, 0, 0, 0.08); for (const s of [-1, 1]) rod(cross, '#e8283c', [-0.19, -0.19 * s, 0], [0.19, 0.19 * s, 0], 0.05);
  const clip = flat(grp(W)); add(clip, new THREE.TorusGeometry(0.12, 0.035, 8, 20), '#c6cbdb', 0, PY, 0.04).rotation.y = PI / 2; bx(clip, '#c6cbdb', 0.1, 0.12, 0.2, 0, PY - 0.1, 0.22); rod(clip, '#c6cbdb', [0, PY - 0.1, 0.32], [0, PY - 0.22, 0.36], 0.035);
  const HY = 1.7;
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = (u * 2) % 1, old = half ? MG : Y, nw = half ? Y : MG;
    mine.mat.color.set(old); news.mat.color.set(nw);
    const come = S(0.04, 0.26, h), over = S(0.47, 0.54, h), back = S(0.68, 0.94, h); clip.position.x = -1.1 * (1 - come) - 0.62 * come * (1 - over) - 1.1 * back;
    const fwd = S(0.47, 0.54, h), down = S(0.55, 0.69, h);
    news.g.position.set(h < 0.55 ? clip.position.x : 0, lerp(HY, 0.98, down), lerp(0.36, 0.13, fwd)); news.g.scale.setScalar(max(0.001, S(0.02, 0.09, h)) * (1 + 0.14 * bump(h, 0.3, 0.05)));
    const out = max(0, min(1, (h - 0.58) / 0.22)), pushed = max(0, 0.45 - (lerp(HY, 0.98, down) - 0.98)) * (h > 0.5 ? 1 : 0);
    mine.g.position.set(0, 0.98 - pushed - (0.53 - 0.2) * S(0, 1, out), 0.13); mine.g.rotation.z = 0.5 * sin(PI * out) * (half ? -1 : 1) * 0.6; size(mine.g, 1 - S(0.8, 0.9, h)); if (h <= 0.8) mine.g.position.x = 0;
    if (h > 0.9) mine.g.scale.setScalar(0.001);
    cross.scale.setScalar(max(0.001, S(0.34, 0.4, h) * (1 + 0.3 * bump(h, 0.41, 0.04)))); cross.visible = cross.scale.x > 0.02;
    const hear = win(h, 0.08, 0.6, 0.07);
    cups.forEach(({ g }, i) => g.scale.setScalar(1 + 0.14 * bump(h, 0.14, 0.04) + 0.14 * bump(h, 0.24, 0.04)));
    wave.forEach((w) => w.forEach((g, i) => size(g, bump(h, 0.13 + 0.07 * i, 0.06) + bump(h, 0.25 + 0.05 * i, 0.05))));
    wave.forEach((w, j) => w.forEach((g) => { if (g.scale.x >= 0.01) g.position.x = (j ? 1 : -1) * 0.62; }));
    const shove = bump(h, 0.6, 0.06);
    B.position.y = 0.012 * sin(u * TAU * 8) - 0.04 * shove; H.position.y = 1.5 + 0.012 * sin(u * TAU * 8);
    const track = max(-1, min(1, clip.position.x / 0.8)) * hear;
    H.rotation.y = 0.5 * track; H.rotation.z = 0.1 * sin(u * TAU * 24) * win(h, 0.34, 0.45, 0.03); H.rotation.x = 0.3 * win(h, 0.55, 0.78);
    const wide = 0.4 * win(h, 0.16, 0.45), happy = win(h, 0.82, 0.97);
    eyes.forEach((e) => e.scale.set(1 + wide, (1 + wide) * blink(h, 0.02, 0.72) * (1 - 0.7 * happy), 1 + wide));
    wings.forEach((w) => w(0.15 + 0.65 * (S(0.4, 0.5, h) * (1 - S(0.68, 0.82, h))) - 0.1 * bump(h, 0.39, 0.035)));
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
// ---- eels: a twisted pair of cords with mirrored plug heads and a band grown between their necks
function plug(G, tone, s) { // s = 1 the upper, -1 the lower: the lower one is the upper one's mirror image
  const [c, spot] = EEL[tone], H = grp(G), M = grp(H); M.scale.y = s;
  bx(M, c, 0.36, 0.3, 0.34, 0.06, 0, 0); ball(M, c, 0.18, -0.1, 0, 0, 1, 0.85, 0.95); bx(M, spot, 0.07, 0.34, 0.38, 0.2, 0, 0);
  for (const z of [-0.09, 0.09]) { bx(M, '#d8dde8', 0.26, 0.07, 0.07, 0.36, -0.02, z); ball(M, '#d8dde8', 0.045, 0.49, -0.02, z); }
  const eyes = [-1, 1].map((k) => { const g = grp(M, 0.06, 0.155, k * 0.11); ball(g, '#ffffff', 0.095, 0, 0, 0); const i = ball(g, INK, 0.055, 0.06, 0.01, k * 0.035); return g; });
  return { H, eyes };
}
function eelsLane() {
  const G = new THREE.Group(), W = grp(G), tones = ['dark', 'pale'], HI = 1.3, LO = 0.58, D = 0.42, GC = '#7dffb0'; W.rotation.y = 0.5;
  const cords = tones.map(() => grp(W)), heads = tones.map((t, j) => plug(W, t, j ? -1 : 1));
  const band = grp(W, 0.42, 0, 0), strip = bx(band, GC, 0.2, 2 * D - 0.12, 0.09, 0, 0, 0), mat = new THREE.MeshBasicMaterial({ color: GC }); strip.material = mat;
  for (let i = -3; i <= 3; i++) bx(band, '#10402c', i % 3 === 0 ? 0.16 : 0.09, 0.028, 0.11, 0, i * 0.09, 0);
  for (const s of [-1, 1]) add(band, new THREE.TorusGeometry(0.13, 0.05, 8, 18), GC, 0, s * D, 0).rotation.y = PI / 2;
  const tie = grp(W, -1.3, 0, 0); add(tie, new THREE.CylinderGeometry(0.24, 0.24, 0.22, 16), '#59606c', 0, 0, 0).rotation.z = PI / 2; bx(tie, '#c6cbdb', 0.05, 0.5, 0.5, 0, 0, 0);
  const cloud = flat(grp(W, -0.3, 2.45, 0.1)); for (const [x, y, r] of [[-0.42, -0.03, 0.2], [-0.16, 0.08, 0.27], [0.16, 0.06, 0.25], [0.43, -0.04, 0.19], [0.02, -0.07, 0.24]]) ball(cloud, '#8b90a8', r, x, y, 0, 1, 0.85, 0.8);
  flat(bx(W, '#9a8660', 2.7, 0.1, 0.7, 0, -0.32, 0));
  const bolt = flat(grp(W, -0.25, 2.25, 0.3)), pts = [[0.1, 0], [-0.16, -0.45], [0.12, -0.5], [-0.16, -1.0], [0.12, -1.05], [-0.04, -1.5]];
  for (let i = 0; i < 5; i++) { const q = rod(bolt, '#ffffff', [...pts[i], 0], [...pts[i + 1], 0], 0.11 - i * 0.014, 0.096 - i * 0.014); q.material = new THREE.MeshBasicMaterial({ color: i % 2 ? '#fff7a0' : '#ffffff' }); }
  return { G, tick(u) {
    const drop = S(0.36, 0.45, u) * (1 - S(0.72, 0.9, u)), zap = win(u, 0.355, 0.56, 0.035), shake = bump(u, 0.45, 0.1);
    const Y = lerp(HI, LO, drop) - 0.1 * bump(u, 0.46, 0.03) + 0.05 * sin(u * TAU * 34) * shake;
    const zk = win(u, 0.295, 0.43, 0.035); bolt.scale.set(max(0.001, zk), max(0.001, S(0.295, 0.355, u) * (1 - S(0.4, 0.43, u))), 1); bolt.position.x = zk < 0.01 ? 90 : -0.25;
    cloud.scale.setScalar(1 + 0.18 * bump(u, 0.33, 0.07));
    // the kick is added to both alike, so the gap between their necks is the same everywhere
    const kick = (t) => Y + 0.3 * sin(t * 11 + 0.6) * zap * S(0.05, 0.3, t);
    cords.forEach((g, j) => { const s = j ? -1 : 1, [c, spot] = EEL[tones[j]]; clear(g);
      const at = (t) => { const k = S(0.24, 0.45, t), ph = t * 17 - u * TAU * 4, r = 0.21 * (1 - 0.55 * S(0.82, 1, t));
        return [0.72 - 2.0 * t, kick(t) + s * lerp(D, r * cos(ph), k), s * r * sin(ph) * k]; };
      const P = [...Array(27)].map((_, i) => at(i / 26)); tube(g, c, P, 0.095).geometry.dispose;
      const o = g.children[0]; o.geometry.dispose(); o.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map((q) => new THREE.Vector3(...q))), 90, 0.095, 8);
      for (const i of [3, 9, 13, 17, 21]) flat(ball(g, spot, 0.055, P[i][0], P[i][1], P[i][2] + 0.075));
      heads[j].H.position.set(0.8, P[0][1], 0); heads[j].H.rotation.z = 0.25 * sin(u * TAU * 34) * shake * s;
      const shut = win(u, 0.38, 0.64, 0.035); heads[j].eyes.forEach((e) => e.scale.y = max(0.08, (1 - shut) * blink(u, 0.2, 0.93)) * (1 + 0.3 * win(u, 0.27, 0.37))); });
    tie.position.y = kick(1);
    band.position.y = kick(0.15); const show = bump(u, 0.55, 0.07) + bump(u, 0.67, 0.06); band.scale.set(1 + 0.45 * show, 1, 1 + 0.45 * show); mix(mat, GC, '#ffffff', min(1, show));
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
// ---- centipede on the bus: a train of contact carts. Lightning kills the rear half; the front unhooks it and goes on at half the width
function centiLane() {
  const G = new THREE.Group(), N = 8, STEP = 0.34, X0 = 1.1, C = grp(G, 0, 0, 0), gold = '#ffd23f';
  const carts = [...Array(N)].map((_, i) => { const g = grp(C), mat = tint(i % 2 ? CA : CB), low = tint(CL);
    bx(g, CA, 0.27, 0.22, 0.42, 0, 0.3, 0).material = mat; bx(g, CL, 0.29, 0.07, 0.44, 0, 0.18, 0).material = low;
    for (const x of [-0.075, 0, 0.075]) bx(g, gold, 0.04, 0.1, 0.34, x, 0.45, 0);
    const wheels = [-1, 1].map((s) => { const w = grp(g, 0, 0.11, s * 0.25); add(w, new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), '#4a1f22', 0, 0, 0).rotation.x = PI / 2; bx(w, CB, 0.15, 0.035, 0.1, 0, 0, 0); return w; });
    if (i && i !== 4) rod(g, '#c6cbdb', [0.11, 0.24, 0], [0.23, 0.24, 0], 0.045);
    return { g, mat, low, wheels, i }; });
  // the one big coupling in the middle: a hook on the fourth cart over a ring on the fifth
  const ringm = add(carts[4].g, new THREE.TorusGeometry(0.075, 0.03, 8, 16), '#c6cbdb', 0.2, 0.36, 0); ringm.rotation.x = PI / 2; rod(carts[4].g, '#c6cbdb', [0.12, 0.36, 0], [0.14, 0.36, 0], 0.035);
  const hook = flat(grp(carts[3].g, -0.12, 0.42, 0)); flat(ringm); tube(hook, '#7dffb0', [[0, 0, 0], [-0.07, 0.1, 0], [-0.19, 0.07, 0], [-0.22, -0.08, 0]], 0.042); ball(hook, '#7dffb0', 0.065, 0, 0, 0);
  // the front cart looks with a lamp on a stalk; no head, no legs
  const lamp = grp(carts[0].g, 0.05, 0.46, 0); rod(lamp, CL, [0, 0, 0], [0.08, 0.22, 0], 0.04);
  const eyeg = grp(lamp, 0.1, 0.3, 0); add(eyeg, new THREE.CylinderGeometry(0.15, 0.11, 0.18, 18), CA, 0, 0, 0).rotation.z = -PI / 2; glow(eyeg, '#fff7a0', 0.11, 0.08, 0, 0); ball(eyeg, INK, 0.045, 0.18, 0, 0.02);
  const feel = [-1, 1].map((s) => { const g = grp(eyeg, -0.03, 0.1, s * 0.07); tube(g, CL, [[0, 0, 0], [0.04, 0.16, s * 0.07], [0.17, 0.22, s * 0.14]], 0.022); ball(g, CB, 0.055, 0.17, 0.22, s * 0.14); return g; });
  flat(bx(G, '#2f5a68', 3.3, 0.08, 1.0, 0, -0.05, 0));
  const ticks = [...Array(8)].map(() => flat(bx(G, '#1d3b46', 0.07, 0.012, 1.0, 0, -0.004, 0)));
  const bolt = flat(grp(G, -0.5, 1.75, 0.2)), bp = [[0.14, 0], [-0.12, -0.34], [0.12, -0.38], [-0.1, -0.68], [0.1, -0.72], [0, -1.15]];
  for (let i = 0; i < 5; i++) { const q = rod(bolt, '#ffffff', [...bp[i], 0], [...bp[i + 1], 0], 0.11 - i * 0.012, 0.098 - i * 0.012); q.material = new THREE.MeshBasicMaterial({ color: i % 2 ? '#fff7a0' : '#ffffff' }); }
  const star = flat(grp(G, -0.5, 0.52, 0.3)); for (let i = 0; i < 8; i++) { const t = i * TAU / 8; const q = rod(star, '#fff7a0', [0.1 * cos(t), 0.1 * sin(t), 0], [0.42 * cos(t), 0.42 * sin(t), 0], 0.06, 0.008); q.material = new THREE.MeshBasicMaterial({ color: '#fff7a0' }); }
  const sweat = [0, 1, 2].map(() => flat(ball(G, '#9fe8ff', 0.07, 0, 0, 0, 0.8, 1.25, 0.8)));
  return { G, tick(u) {
    const strain = win(u, 0.2, 0.47, 0.04), dead = S(0.17, 0.22, u) * (1 - S(0.72, 0.8, u));
    const free = S(0.45, 0.54, u) * (1 - S(0.86, 0.95, u)), behind = S(0.46, 0.66, u) * (1 - S(0.77, 0.93, u));
    const roll = 8 * 3.3 / 8 * (u * 1) ;
    ticks.forEach((o, i) => { const x = -1.65 + (((i * 3.3 / 8 - roll * 2) % 3.3) + 3.3) % 3.3; o.position.x = x; const k = S(-1.65, -1.5, x) * (1 - S(1.5, 1.65, x)); o.scale.x = max(0.001, k); o.visible = k > 0.1; });
    carts.forEach((q) => { const rear = q.i >= 4; const x = X0 - q.i * STEP + (rear ? -0.5 * behind : 0.22 * free) - (rear ? 0 : 0.06 * strain * (1 + sin(u * TAU * 22))) - (rear ? 0 : 0.04 * bump(u, 0.45, 0.03));
      q.g.position.set(x, rear ? -0.02 * dead : 0.02 * Math.abs(sin(u * TAU * 16 - q.i * 0.8)) * (1 - strain) + 0.09 * bump(u, 0.53 + q.i * 0.012, 0.035), 0);
      q.g.rotation.z = rear ? dead * 0.09 * (q.i % 2 ? 1 : -1) : 0.07 * strain;
      const d = rear ? dead : 0; mix(q.mat, q.i % 2 ? CA : CB, q.i % 2 ? '#6f7488' : '#cdd1dc', d); mix(q.low, CL, '#868da3', d);
      q.wheels.forEach((w) => w.rotation.z = -(rear ? u * TAU * 8 * (1 - 0.0 * d) + 0.0 : u * TAU * 10)); });
    hook.rotation.z = -2.0 * (S(0.41, 0.47, u) * (1 - S(0.92, 0.96, u))) + 0.12 * sin(u * TAU * 22) * strain;
    const look = win(u, 0.23, 0.4, 0.04); lamp.rotation.y = PI * look * 0.93; lamp.rotation.z = 0.25 * strain - 0.3 * bump(u, 0.55, 0.05);
    eyeg.scale.setScalar(1 + 0.25 * look + 0.2 * bump(u, 0.56, 0.05));
    feel.forEach((f, i) => { f.rotation.z = 0.18 * sin(u * TAU * 8 + i * 2) + 0.3 * free; });
    const zk = win(u, 0.11, 0.22, 0.025); bolt.scale.set(max(0.001, zk), max(0.001, S(0.11, 0.16, u)), 1); bolt.position.x = zk < 0.01 ? 90 : -0.5;
    size(star, win(u, 0.15, 0.26, 0.025) * (1 + 0.2 * sin(u * TAU * 25))); if (star.scale.x >= 0.01) star.position.x = -0.5;
    sweat.forEach((o, i) => { const p = (u * 9 + i / 3) % 1, k = strain * sin(PI * p); o.position.set(1.15 - 0.45 * p + 0.14 * i, 0.82 + 0.4 * p - 0.3 * p * p, (i - 1) * 0.28); size(o, k); });
  } };
}
// ---- extended page tables: twenty four card-index drawers in five stacks (5, 5, 5, 5, 4); each opens to show where the next one is
function centiNest() {
  const G = new THREE.Group(), W = grp(G), GR = [5, 5, 5, 5, 4], X = (c) => -0.96 + c * 0.48, Yr = (r) => 0.24 + r * 0.29; W.rotation.y = 0.28;
  const cells = []; GR.forEach((n, c) => { for (let k = 0; k < n; k++) cells.push({ c, r: c % 2 ? 4 - k : k, k }); });
  const stacks = GR.map((n, c) => grp(W, X(c), 0, 0));
  const drawers = cells.map((q, i) => { const st = stacks[q.c], col = q.c % 2 ? CB : CA, y = Yr(q.r);
    bx(st, CL, 0.4, 0.29, 0.26, 0, y, -0.1);
    const t = grp(st, 0, y, 0.04); bx(t, col, 0.36, 0.25, 0.1, 0, 0, 0);
    const bar = bx(t, CL, 0.3, 0.12, 0.3, 0, -0.04, -0.14);
    const knob = ball(t, '#4a2410', 0.035, 0, 0, 0.06);
    // the card: a dark window with a lit arrow to the next drawer
    const card = grp(t, 0, 0, 0.065); bx(card, '#14222e', 0.29, 0.2, 0.02, 0, 0, 0);
    const nx = cells[i + 1], dir = !nx ? 0 : nx.c !== q.c ? 0 : nx.r > q.r ? PI / 2 : -PI / 2;
    const arr = grp(card, 0, 0, 0.025); arr.rotation.z = dir;
    if (nx) for (const [p0, p1] of [[[-0.085, 0], [0.075, 0]], [[0.085, 0], [0.01, 0.07]], [[0.085, 0], [0.01, -0.07]]]) { const s = rod(arr, '#7dffb0', [...p0, 0], [...p1, 0], 0.025); s.material = new THREE.MeshBasicMaterial({ color: '#7dffb0' }); }
    else glow(arr, '#ffd23f', 0.07, 0, 0, 0);
    return { t, card, knob, i }; });
  // the spine that joins one stack to the next: over the top, under the bottom
  GR.forEach((n, c) => { if (c === 4) return; const y = c % 2 ? Yr(0) - 0.14 : Yr(4) + 0.14, d = c % 2 ? -0.13 : 0.15; tube(W, CL, [[X(c), y, -0.1], [X(c) + 0.06, y + d, -0.1], [X(c) + 0.42, y + d, -0.1], [X(c + 1), y, -0.1]], 0.06); });
  for (let c = 0; c < 5; c++) ball(stacks[c], '#4a2410', 0.09, 0, 0.06, 0, 1.6, 0.7, 1.4);
  const prize = grp(W, X(4), Yr(3), 0.3); glow(prize, '#ffd23f', 0.13, 0, 0, 0); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; const s = rod(prize, '#fff7a0', [0.17 * cos(a), 0.17 * sin(a), 0], [0.3 * cos(a), 0.3 * sin(a), 0], 0.035, 0.006); s.material = new THREE.MeshBasicMaterial({ color: '#fff7a0' }); }
  return { G, tick(u) {
    const at = (i) => 0.08 + i * 0.027;
    drawers.forEach((d) => { const shut = S(0.86 + d.i * 0.0035, 0.89 + d.i * 0.0035, u), o = S(at(d.i), at(d.i) + 0.025, u) * (1 - shut);
      const peek = d.i ? 0 : bump(u, 0.02, 0.02) + bump(u, 0.055, 0.02);
      const now = bump(u, at(d.i) + 0.022, 0.026);
      d.t.position.z = 0.04 + 0.13 * o + 0.09 * now + 0.07 * peek; d.t.scale.setScalar(1 + 0.2 * now);
      d.card.scale.setScalar(max(0.001, S(0.2, 0.9, o))); d.card.visible = o > 0.05; });
    W.position.y = 0.16 * bump(u, 0.81, 0.05); W.scale.y = 1 - 0.08 * bump(u, 0.765, 0.025) - 0.06 * bump(u, 0.87, 0.025); stacks.forEach((s, c) => { const busy = win(u, at(c * 5) - 0.02, at(min(23, c * 5 + 4)) + 0.04, 0.025), joy = bump(u, 0.79 + c * 0.018, 0.035); s.position.y = 0.012 * sin(u * TAU * 6 - c * 0.9) + 0.03 * busy; s.rotation.z = 0.02 * sin(u * TAU * 5 - c * 1.1) - 0.05 * busy * (c % 2 ? -1 : 1) * sin(u * TAU * 12); });
    const found = S(at(23), at(23) + 0.05, u) * (1 - S(0.9, 0.95, u));
    prize.position.set(X(4), Yr(3) + 0.42 * found + 0.03 * sin(u * TAU * 16), 0.34); prize.rotation.z = u * TAU * 3; size(prize, found * (1 + 0.3 * bump(u, 0.77, 0.04))); if (found < 0.01) prize.position.x = 90;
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

// ---- barnacle: a chip soldered through the board, with a round quartz window for an eye; the brush skates off it
function barnacle() {
  const G = new THREE.Group(), a = '#e8dcc0', b = '#b7a58a', f = '#ff6f8f', Au = '#ffc23d', Ag = '#d5dae8';
  bx(G, '#1d3b2a', 2.7, 2.1, 0.08, 0, 0, -0.1); for (const x of [-1.15, 1.15]) for (const y of [-0.82, 0.82]) ball(G, '#3f7a55', 0.07, x, y, -0.05);
  const B = grp(G, -0.2, -0.08, 0);
  bx(B, '#2a2f3f', 1.04, 1.04, 0.1, 0, 0, -0.01);
  const body = add(B, new THREE.CylinderGeometry(0.56, 0.68, 0.36, 4), a, 0, 0, 0.21); body.rotation.set(PI / 2, PI / 4, 0);
  for (const s of [-1, 1]) for (const y of [-0.28, 0, 0.28]) { rod(B, Ag, [s * 0.4, y, 0.2], [s * 0.72, y, 0.2], 0.065); ball(B, Ag, 0.066, s * 0.72, y, 0.2); rod(B, Ag, [s * 0.72, y, 0.2], [s * 0.72, y, -0.05], 0.065); ball(B, '#aab2c4', 0.12, s * 0.72, y, -0.05, 1, 1, 0.6); }
  add(B, new THREE.CircleGeometry(0.29, 24), '#23101c', 0, 0, 0.4);
  const E = grp(B, 0, 0, 0.3); ball(E, '#fff6d8', 0.2, 0, 0, 0.12); const iris = grp(E, 0, 0, 0.12); ball(iris, '#ff9a2e', 0.12, 0, 0, 0.17, 1, 1, 0.5); ball(iris, INK, 0.07, 0, 0, 0.22, 1, 1, 0.5); ball(iris, '#ffffff', 0.028, 0.045, 0.045, 0.27);
  const lid = add(E, new THREE.SphereGeometry(0.215, 18, 8, 0, TAU, 0, PI / 2), b, 0, 0, 0.12);
  add(B, new THREE.TorusGeometry(0.29, 0.055, 10, 32), Au, 0, 0, 0.46);
  const arm = grp(B, 0.12, 0.2, 0.42);
  const fr = [-1, 0, 1].map((k) => { const g = grp(arm), pts = [[0, 0, 0], [0.05, 0.16 + k * 0.03, 0.2], [0.3 + k * 0.05, 0.56 + k * 0.1, 0.24], [0.62, 0.55 + k * 0.3, 0.22]]; tube(g, f, pts, 0.035); const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))); for (let i = 3; i <= 9; i++) { const p = c.getPoint(i / 9.4), t = c.getTangent(i / 9.4); for (const s of [-1, 1]) rod(g, '#ffc4d0', p.toArray(), [p.x - t.y * s * 0.11 + t.x * 0.05, p.y + t.x * s * 0.11 + t.y * 0.05, p.z], 0.02, 0.008); } return { g, k }; });
  const weed = (g) => { for (const [x, y] of [[-0.14, 0.2], [0.0, 0.27], [0.15, 0.18]]) tube(g, '#6fbf4a', [[0, -0.1, 0.04], [x * 0.3, 0.04, 0.08], [x, y, 0.06]], 0.045); ball(g, '#4f9a38', 0.1, 0, -0.1, 0.04, 1.3, 0.7, 1); };
  const mussel = (g) => { const q = ball(g, '#4a5fb8', 0.15, 0, 0, 0.05, 0.7, 1.35, 0.6); q.rotation.z = 0.7; const r = ball(g, '#4a5fb8', 0.11, 0.13, -0.09, 0.05, 0.7, 1.35, 0.6); r.rotation.z = -0.3; };
  const grime = [[-1.0, 0.58, weed, 0.13], [-0.98, -0.55, mussel, 0.22]].map(([x, y, make, t], i) => { const g = flat(grp(G, x, y, -0.02)); make(g); return { g, x, y, i, t }; });
  // the cleaner: bigger now, with a frown
  const bot = flat(grp(G, 1.34, -0.95, 0.3)); bx(bot, '#9aa3b8', 0.46, 0.44, 0.34, 0, 0, 0); ball(bot, '#9aa3b8', 0.23, 0, 0.22, 0, 1, 0.8, 0.75);
  for (const s of [-1, 1]) { ball(bot, '#ffffff', 0.085, s * 0.11, 0.22, 0.17); ball(bot, INK, 0.04, s * 0.11 - 0.02, 0.23, 0.25); }
  const brows = [-1, 1].map((s) => bx(bot, '#e8332f', 0.18, 0.05, 0.05, s * 0.11, 0.34, 0.24));
  const boom = flat(grp(G)), sleeve = rod(boom, '#7d869e', [0, 0, 0], [0, 1, 0], 0.095), inner = rod(boom, '#c6cbdb', [0, 0, 0], [0, 1, 0], 0.05);
  const br = flat(grp(G)); bx(br, '#d88a3a', 0.68, 0.2, 0.24, 0, 0, 0); bx(br, '#f0ab58', 0.68, 0.05, 0.25, 0, 0.11, 0); const bristles = grp(br, 0, -0.09, 0); for (let i = 0; i < 9; i++) for (const dz of [-0.07, 0.07]) rod(bristles, '#f4f7ff', [-0.3 + i * 0.075, 0, dz], [-0.33 + i * 0.0825, -0.24, dz * 1.2], 0.032, 0.022); ball(br, '#7d869e', 0.1, 0.12, 0.17, 0);
  const lost = [...Array(6)].map((_, i) => { const g = flat(grp(G)); rod(g, '#f4f7ff', [0, 0, 0], [0.05, -0.2, 0], 0.035, 0.02); return g; });
  const sparks = [...Array(8)].map((_, i) => { const g = flat(grp(G)); const q = rod(g, '#fff27a', [0.07, 0, 0], [0.25, 0, 0], 0.035, 0.008); q.material = new THREE.MeshBasicMaterial({ color: '#fff27a' }); g.rotation.z = i * TAU / 8 + 0.2; return g; });
  const foam = [...Array(7)].map((_, i) => flat(ball(G, '#dff4ff', 0.055 + 0.02 * (i % 3), 0, 0, 0)));
  const puffs = [0, 1, 2].map(() => flat(ball(G, '#c6cbdb', 0.11, 0, 0, 0)));
  flat(bx(G, '#4a5064', 2.9, 0.06, 0.5, 0, -1.29, 0.05));
  const cx = -0.2, cy = -0.08;
  // rest, the weed, the mussel, then four slams at the chip itself, skating off each time, and give up
  const PATH = [[0, 0.95, -0.5], [0.07, 0.95, -0.5], [0.13, -0.95, 0.85], [0.17, -1.0, 0.8], [0.22, -0.98, -0.25], [0.26, -0.75, -0.2], [0.31, cx, 0.95], [0.345, cx, 0.42], [0.4, cx - 0.85, 0.75], [0.44, cx, 0.95], [0.475, cx, 0.42], [0.53, cx + 0.85, 0.8], [0.57, cx, 1.0], [0.6, cx, 0.4], [0.7, cx, 0.4], [0.735, 0.95, 0.35], [0.84, 0.95, -0.55], [1, 0.95, -0.5]];
  const at = (u) => { let i = 0; while (i < PATH.length - 2 && u > PATH[i + 1][0]) i++; const [a0, x0, y0] = PATH[i], [a1, x1, y1] = PATH[i + 1], k = S(a0, a1, u); return [lerp(x0, x1, k), lerp(y0, y1, k)]; };
  return { G, tick(u) {
    const grind = win(u, 0.6, 0.71, 0.015), scrub = max(win(u, 0.1, 0.27, 0.02), win(u, 0.34, 0.39, 0.012), win(u, 0.47, 0.52, 0.012), grind);
    const [px, py] = at(u), x = px + 0.06 * sin(u * TAU * 40) * scrub + 0.3 * sin(u * TAU * 30) * grind, y = py;
    const hit = bump(u, 0.35, 0.025) + bump(u, 0.48, 0.025) + bump(u, 0.605, 0.025);
    br.position.set(x, y, 0.95); br.rotation.z = 0.08 * sin(u * TAU * 40) * scrub - 0.5 * bump(u, 0.385, 0.04) + 0.5 * bump(u, 0.515, 0.04);
    const worn = S(0.64, 0.72, u) * (1 - S(0.92, 0.97, u));
    bristles.scale.set(1 - 0.35 * worn, max(0.15, 1 - 0.55 * hit - 0.45 * grind - 0.5 * worn), 1);
    const from = new THREE.Vector3(1.34, -0.78, 0.35), to = new THREE.Vector3(x + 0.12, y + 0.17, 0.95), v = to.clone().sub(from), len = v.length(), dir = v.normalize(), q0 = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    for (const [o, s, e] of [[sleeve, 0, len * 0.55], [inner, len * 0.45, len]]) { o.position.copy(from).addScaledVector(dir, (s + e) / 2); o.quaternion.copy(q0); o.scale.y = max(0.001, e - s); }
    const angry = win(u, 0.28, 0.72, 0.03), sag = win(u, 0.74, 0.95, 0.04);
    bot.position.set(1.34 + 0.035 * sin(u * TAU * 45) * grind, -0.95 - 0.1 * sag + 0.07 * hit, 0.3); bot.rotation.z = 0.18 * angry - 0.2 * sag;
    brows.forEach((q, i) => { q.rotation.z = (i ? 1 : -1) * (0.55 * angry - 0.45 * sag); });
    lost.forEach((g, i) => { const k = max(0, min(1, (u - 0.63 - i * 0.012) / 0.12)); g.position.set(cx - 0.3 + i * 0.13 + (i - 2.5) * 0.22 * k, 0.2 + 0.3 * sin(PI * min(1, k * 2)) - 1.4 * k * k, 1.15); g.rotation.z = k * (i % 2 ? 5 : -5); size(g, win(u, 0.63 + i * 0.012, 0.86, 0.02)); if (g.scale.x < 0.01) g.position.x = 90; });
    sparks.forEach((g, i) => { const k = hit + grind * (0.6 + 0.4 * sin(u * TAU * 30 + i)); g.position.set(cx + 0.02, 0.22, 1.15); size(g, k * 1.5); if (k < 0.01) g.position.x = 90; });
    puffs.forEach((o, i) => { const p = (u * 9 + i / 3) % 1, k = sag * sin(PI * p); o.position.set(1.2 - 0.25 * p, -0.5 + 0.6 * p, 0.55 + 0.1 * i); size(o, k); });
    const gone = 1 - S(0.94, 0.965, u), fresh = S(0.968, 0.995, u);
    for (const q of grime) { const k = u > 0.968 ? 0 : min(1, max(0, (u - q.t) / 0.1)); q.g.position.set(lerp(q.x, q.i ? -0.62 : -1.15, k), lerp(q.y, -1.13, k * k) + 0.15 * sin(PI * min(1, k * 2)) * (1 - k), lerp(-0.02, 0.12, k)); q.g.rotation.z = k * (q.i ? -2.4 : 2.4); q.g.scale.setScalar(max(0.001, u > 0.968 ? fresh : gone)); }
    foam.forEach((o, i) => { const p = (u * 16 + i / 7) % 1, k = scrub * sin(PI * p); o.position.set(x - 0.3 + 0.1 * i, y - 0.32 + 0.2 * p * (i % 2 ? 1 : -0.4), 1.15); size(o, k); });
    // the window shutter comes down while it is attacked, then the eye opens wide and looks down at the cleaner
    const squeeze = S(0.28, 0.33, u) * (1 - S(0.73, 0.78, u)), smug = win(u, 0.82, 0.94, 0.03);
    lid.rotation.x = lerp(-1.6, 1.35, squeeze) * (1 - smug) + smug * 0.1;
    E.scale.setScalar(1 + 0.12 * bump(u, 0.79, 0.035));
    iris.position.set(0.09 * win(u, 0.14, 0.28) * -1 + 0.08 * smug, -0.06 * smug, 0.12);
    const reach = max(1 - S(0.27, 0.31, u), S(0.77, 0.83, u)); arm.scale.setScalar(max(0.001, reach)); arm.visible = reach > 0.02; arm.rotation.z = 0.35 * sin(u * TAU * 6 + 0.6 * win(u, 0.82, 1)) * reach - 0.3 * win(u, 0.8, 0.95);
    fr.forEach(({ g, k }) => { g.rotation.z = 0.18 * k * sin(u * TAU * 10); });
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
// drivers: its back is a push button and its hind legs are one spring. One poke and it bounces and bounces; it counts 1 when still
function frogBounce() {
  const G = new THREE.Group(), W = grp(G), a = '#2fd6dc', b = '#1a8fa6', c = '#ff55ff', belly = '#d8fbf4', red = '#e8503f', H0 = 0.72;
  const foot = grp(W, -0.1, 0, 0); ball(foot, a, 0.36, 0, 0.06, 0, 1.3, 0.22, 1.1); for (const k of [-1, 0, 1]) { rod(foot, a, [0.3, 0.05, k * 0.18], [0.68, 0.04, k * 0.3], 0.055, 0.035); ball(foot, c, 0.065, 0.68, 0.045, k * 0.3); }
  const coil = grp(foot, 0, 0.1, 0); tube(coil, b, [...Array(73)].map((_, i) => { const t = i / 72, an = t * TAU * 4; return [0.3 * cos(an), t, 0.3 * sin(an)]; }), 0.065);
  const sp = coil.children[0]; sp.geometry.dispose(); sp.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...Array(73)].map((_, i) => { const t = i / 72, an = t * TAU * 4; return new THREE.Vector3(0.3 * cos(an), t, 0.3 * sin(an)); })), 180, 0.065, 8);
  const B = grp(W, -0.1, 0, 0);
  ball(B, a, 0.42, 0, 0.14, 0, 1.25, 0.7, 1.1); ball(B, belly, 0.3, 0.16, 0.06, 0, 1.15, 0.6, 1);
  // the back: the cap of a push button
  add(B, new THREE.CylinderGeometry(0.62, 0.66, 0.1, 28), '#5b5f66', -0.1, 0.34, 0); add(B, new THREE.CylinderGeometry(0.54, 0.57, 0.22, 28), red, -0.1, 0.5, 0); ball(B, red, 0.54, -0.1, 0.61, 0, 1, 0.2, 1);
  for (const [x, z, k] of [[0.12, 0.2, 1], [-0.22, -0.14, 1.2], [-0.34, 0.24, 0.8]]) ball(B, c, 0.09 * k, x - 0.02, 0.69, z, 1, 0.4, 1);
  const hd = froghead(B, a, c, 0.3); hd.H.position.set(0.62, 0.14, 0);
  for (const s of [-1, 1]) { rod(B, a, [0.3, 0.02, s * 0.36], [0.58, -0.17, s * 0.48], 0.075, 0.05); for (const k of [-1, 0, 1]) { rod(B, a, [0.58, -0.17, s * 0.48], [0.69, -0.2, s * 0.48 + k * 0.08], 0.028); ball(B, c, 0.042, 0.69, -0.2, s * 0.48 + k * 0.08); } }
  // the head lamp: dark until the spring is still
  const lamp = grp(B, 1.08, 0.66, 0.05); tube(B, b, [[0.72, 0.3, 0], [0.86, 0.62, 0.02], [1.08, 0.62, 0.05]], 0.04); const face = grp(lamp); face.rotation.y = 0.55;
  const disc = add(face, new THREE.CylinderGeometry(0.23, 0.23, 0.09, 24), '#3a3d44', 0, 0.1, 0); disc.rotation.x = PI / 2; disc.material = new THREE.MeshBasicMaterial({ color: '#3a3d44' });
  const one = grp(face, 0, 0.1, 0.02); for (const [p0, p1] of [[[0.02, -0.12, 0], [0.02, 0.13, 0]], [[0.02, 0.13, 0], [-0.07, 0.05, 0]], [[-0.07, -0.12, 0], [0.1, -0.12, 0]]]) rod(one, INK, p0, p1, 0.036);
  const rays = [...Array(7)].map((_, i) => { const t = i * TAU / 7 + 0.3, g = flat(grp(face, 0, 0.1, 0)); const q = rod(g, '#fff7a0', [0.3 * cos(t), 0.3 * sin(t), 0], [0.47 * cos(t), 0.47 * sin(t), 0], 0.035); q.material = new THREE.MeshBasicMaterial({ color: '#fff7a0' }); return g; });
  // the one finger that presses it
  const hand = flat(grp(W, -0.22, 3, 0)); rod(hand, PALE, [0, 0.07, 0], [0, 0.42, 0], 0.09); ball(hand, PALE, 0.09, 0, 0.07, 0); ball(hand, PALE, 0.2, 0, 0.55, 0, 1.1, 0.95, 1); for (const z of [-0.12, 0.02, 0.14]) ball(hand, PALE, 0.09, 0.13, 0.5, z); add(hand, new THREE.CylinderGeometry(0.17, 0.19, 0.2, 18), c, 0, 0.77, 0);
  const marks = [-1, 1].map((s) => { const g = flat(grp(W, -0.2 + s * 0.85, 0.35, 0)); for (const dy of [-0.14, 0.04, 0.22]) { const q = rod(g, '#ffffff', [0, dy, 0], [s * 0.22, dy * 1.7, 0], 0.03); q.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); } return g; });
  return { G, tick(u) {
    let h = H0, v = 0;
    if (u >= 0.14 && u < 0.2) h = lerp(H0, 0.24, S(0.14, 0.2, u));
    else if (u >= 0.2 && u < 0.74) { const t = (u - 0.2) / 0.54; v = Math.exp(-2.1 * t) * (1 - S(0.75, 1, t)); h = H0 - (H0 - 0.24) * v * cos(t * TAU * 4); }
    h += 0.018 * sin(u * TAU * 6) * (1 - S(0.08, 0.13, u) + S(0.76, 0.8, u));
    const hop = max(0, h - H0) * 0.75; foot.position.y = hop; coil.scale.y = h;
    B.position.set(-0.1, hop + 0.1 + h + 0.02, 0); B.rotation.z = 0.2 * v * sin((u - 0.2) / 0.54 * TAU * 4); B.rotation.x = 0.1 * v * sin((u - 0.2) / 0.54 * TAU * 2);
    // it presses, then whips off to the left before the spring throws the cap back up
    const off = S(0.2, 0.245, u), down = B.position.y + 0.72;
    hand.position.set(-0.22 - 1.1 * off, u < 0.14 ? lerp(1.86, down, S(0.07, 0.14, u)) : u < 0.2 ? down : lerp(1.08, 1.75, off), 0); hand.rotation.z = 0.7 * off;
    size(hand, S(0.02, 0.07, u) * (1 - S(0.23, 0.29, u))); if (hand.scale.x < 0.01) hand.position.x = 90;
    marks.forEach((g) => size(g, 1.2 * bump(u, 0.2, 0.035) + 1.1 * bump(u, 0.337, 0.035) + 0.9 * bump(u, 0.472, 0.035) + 0.7 * bump(u, 0.607, 0.035))); marks.forEach((g, i) => { if (g.scale.x >= 0.01) g.position.x = -0.2 + (i ? 0.85 : -0.85); });
    const lit = S(0.75, 0.78, u) * (1 - S(0.94, 0.98, u)); mix(disc.material, '#3a3d44', '#fff27a', lit); one.scale.setScalar(max(0.001, lit)); one.visible = lit > 0.02; lamp.scale.setScalar(1 + 0.45 * bump(u, 0.79, 0.045) + 0.2 * lit);
    rays.forEach((r) => r.scale.setScalar(max(0.001, lit)));
    const see = win(u, 0.03, 0.18, 0.03), dizzy = v;
    hd.H.rotation.z = 0.45 * see; hd.eyes.forEach((e) => { e.scale.setScalar(1 + 0.4 * see + 0.35 * bump(u, 0.22, 0.04)); e.scale.y *= blink(u, 0.7, 0.9) * (1 - 0.5 * win(u, 0.8, 0.95)); });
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

sketch('bat-bus-fabric', bat, 1.4, 1.2, 0, 9);
sketch('eels-bus-fabric', eelsLane, 1.7, 1.08, 0, 8);
sketch('eels-cmos', eelsRing, 1.25, 0.7, 0, 6);
sketch('centipede-bus-fabric', centiLane, 1.55, 0.55, 0, 9);
sketch('centipede-ept', centiNest, 1.15, 0.92, 0, 8);
sketch('centipede-rtl', milli, 1.45, 0.55, 0, 9);
sketch('barnacle-firmware', barnacle, 1.55, -0.04, 1, 9);
sketch('frog-drivers', frogBounce, 1.75, 1.48, 0, 6);
sketch('frog-bandgap', frogGap, 2.15, 1.65, 0, 9);
sketch('anteater-bus-fabric', anteater, 1.8, 0.55, 0, 10);
