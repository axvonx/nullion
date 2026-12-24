// Set h5: the kitsune. A white fox with nine tails shuts herself up in them like a flower, burns as one fox fire, and is a gecko. Then the gecko's tail turns white and bushy,
// and the other eight will not stay in either. The red bib and the amber eyes are the same in both shapes.
import { THREE, TAU, sin, cos, max, min, floor, S, W, H, m, grp, add, ball, INK, sketch } from '../lib/kit.js';
import { halo } from '../lib/fx.js';
const PI = Math.PI, T = 9.6, HALF = 1.58, CY = 1.2, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const spring = (k) => S(0, 0.65, k) + 0.2 * sin(PI * clamp((k - 0.4) / 0.6)) ** 2;
const FUR = '#f6efe2', SHADE = '#d8cfe0', RED = '#dd3b30', AMBER = '#ffb92e', GREEN = '#55c94f', SPOT = '#ff7a2e', TAIL = ['#ddd2ee', '#b3a6da'], PAD = '#a8e57c';
const UP = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3();
const link = (p, c, top = 0.8) => add(p, new THREE.CylinderGeometry(top, 1, 1, 9), c);
const place = (o, a, b, r) => { A.set(...a); B.set(...b).sub(A); const n = max(1e-4, B.length()); o.position.copy(A).addScaledVector(B, 0.5); o.quaternion.setFromUnitVectors(UP, B.multiplyScalar(1 / n)); o.scale.set(r, n, r); };
const EAR = (r, h) => { const g = new THREE.ConeGeometry(r, h, 4); g.rotateY(PI / 4); return g; };
const DROP = new THREE.LatheGeometry([[0, -0.1], [0.075, -0.06], [0.095, 0], [0.07, 0.08], [0.03, 0.17], [0, 0.24]].map(([x, y]) => new THREE.Vector2(x, y)), 10);
const own = (o) => { o.material = o.material.clone(); return o; };

// ---- when things happen, in seconds
const SHUT = [1.75, 2.6], SINK = [2.95, 3.55], SLIP = 5.15, POPS = [5.75, 6.02], ALL = 6.35, SHUT2 = [7.75, 8.45], OPEN = [8.7, 9.35];
const SWAP = 2.78, BACK = 8.57;

// ---- a tail: a soft tapering tube worked out anew for every picture. The last part of it is the red tip.
const RN = 16, SG = 9, TIP = 12;
function tail(p, c) {
  const pos = new Float32Array((RN + 1) * (SG + 1) * 3), part = (from, to, col) => { const ix = []; for (let i = from; i < to; i++) for (let j = 0; j < SG; j++) { const a = i * (SG + 1) + j, b = a + SG + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); const o = own(new THREE.Mesh(g, m(col))); o.frustumCulled = false; p.add(o); return o; };
  const o = [part(0, TIP, c), part(TIP, RN, RED)], t = new THREE.Vector3(), n = new THREE.Vector3(), b = new THREE.Vector3();
  return { o, tip: [0, 0, 0], set(curve, len, fat, lean = 0) { const on = len > 0.05; for (const q of o) q.visible = on; if (!on) return;
    for (let i = 0; i <= RN; i++) { const s = i / RN, c0 = curve(s * len), c1 = curve(min(1, s * len + 0.01)), c2 = curve(max(0, s * len - 0.01)); t.set(c1[0] - c2[0], c1[1] - c2[1], c1[2] - c2[2]).normalize(); n.set(1, 0, 0).addScaledVector(t, -t.x); if (n.lengthSq() < 0.05) n.set(0, 0, 1).addScaledVector(t, -t.z); n.normalize(); b.crossVectors(t, n);
      const bushy = 0.42 + 0.95 * S(0, 0.62, s) - 1.33 * S(0.58, 1, s) ** 1.25, thin = 0.75 * (1 - s) + 0.12, r = fat * max(0.03, L(bushy, thin, lean)) * L(0.35, 1, S(0, 0.6, len));
      for (let j = 0; j <= SG; j++) { const a = j / SG * TAU, k = (i * (SG + 1) + j) * 3; for (const [h, x] of ['x', 'y', 'z'].entries()) pos[k + h] = c0[h] + r * (cos(a) * n[x] + sin(a) * b[x]); pos[k + 1] = max(0.012, pos[k + 1]); } if (i === RN) this.tip = c0; }
    for (const q of o) { q.geometry.attributes.position.needsUpdate = true; q.geometry.computeVertexNormals(); } } };
}

// ---- the words, one dot to one dot of the picture (as the leshy's)
const GLYPHS = { l: '##.|.#.|.#.|.#.|.#.|.#.|.##|...|...', i: '.#.|...|##.|.#.|.#.|.#.|###|...|...', k: '#....|#....|#..#.|#.#..|##...|#.#..|#..#.|.....|.....', e: '.....|.....|.###.|#...#|#####|#....|.###.|.....|.....', G: '.####|#....|#....|#..##|#...#|#...#|.####|.....|.....', c: '.....|.....|.####|#....|#....|#....|.####|.....|.....', o: '.....|.....|.###.|#...#|#...#|#...#|.###.|.....|.....', ' ': '...|...|...|...|...|...|...|...|...' };
const YAW = 0.55, PITCH = 0.32, RIGHT = new THREE.Vector3(cos(YAW), 0, -sin(YAW)), UPWARD = new THREE.Vector3(-sin(YAW) * sin(PITCH), cos(PITCH), -cos(YAW) * sin(PITCH)), NEAR = new THREE.Vector3(sin(YAW) * cos(PITCH), sin(PITCH), cos(YAW) * cos(PITCH));
function word(G, text, colour) {
  const rows = [...text].map((ch) => GLYPHS[ch].split('|')), w = rows.reduce((q, g) => q + g[0].length + 1, -1), W2 = w + w % 2, k = document.createElement('canvas'); k.width = W2; k.height = 10; const g = k.getContext('2d'); g.fillStyle = '#fff'; let x = 0; for (const q of rows) { q.forEach((line, y) => [...line].forEach((c, i) => { if (c === '#') g.fillRect(x + i, y, 1, 1); })); x += q[0].length + 1; }
  const map = new THREE.CanvasTexture(k); map.magFilter = map.minFilter = THREE.NearestFilter; map.generateMipmaps = false; map.colorSpace = THREE.SRGBColorSpace; const o = new THREE.Sprite(new THREE.SpriteMaterial({ map, alphaTest: 0.5 })), s = HALF / 60; o.scale.set(W2 * s, 10 * s, 1); G.add(o); const full = new THREE.Color(colour), night = new THREE.Color('#2b3042');
  return (on, X, Y) => { o.visible = on > 0.05; o.material.color.copy(night).lerp(full, clamp(on)); o.position.set(0, CY, 0).addScaledVector(RIGHT, Math.round(X / s) * s).addScaledVector(UPWARD, Math.round(Y / s) * s).addScaledVector(NEAR, 3); };
}
// an eye: amber, a dark slit, a lid that is the colour of the head
function eye(p, r, slit) { const g = grp(p); ball(g, INK, r * 1.18, 0, 0, 0, 0.5, 1, 1); ball(g, AMBER, r, r * 0.22, 0, 0, 0.55, 1, 1); const q = ball(g, INK, r * 0.62, r * 0.62, 0, 0, 0.5, 1.15, slit); return { g, q }; }

function fox(p) {
  const G = grp(p), b = grp(G); ball(b, FUR, 0.3, -0.06, 0.27, 0, 1, 0.95, 1.05); ball(b, FUR, 0.23, 0.05, 0.52, 0, 0.95, 1.25, 0.95);
  for (const s of [1, -1]) { ball(b, SHADE, 0.17, 0.02, 0.17, 0.23 * s, 1.15, 1, 0.75); ball(b, FUR, 0.075, 0.2, 0.065, 0.25 * s, 1.35, 0.85, 1); place(link(b, FUR, 1.15), [0.27, 0.07, 0.1 * s], [0.18, 0.5, 0.1 * s], 0.068); ball(b, RED, 0.078, 0.3, 0.068, 0.1 * s, 1.3, 0.85, 1); }
  const bib = add(b, new THREE.SphereGeometry(0.245, 14, 8, 0, TAU, 0, PI * 0.5), RED, 0.1, 0.52, 0); bib.scale.set(1, 0.95, 1.08); bib.rotation.z = -0.35;
  const N = grp(b, 0.08, 0.86, 0), h = grp(N, 0.03, 0.08, 0);
  ball(h, FUR, 0.255, 0, 0, 0, 1, 0.92, 1.12); for (const s of [1, -1]) ball(h, FUR, 0.13, 0.03, -0.08, 0.2 * s, 1, 0.75, 1.1);
  const sn = add(h, new THREE.CylinderGeometry(0.045, 0.15, 0.3, 10), FUR, 0.3, -0.08, 0); sn.rotation.z = -PI / 2 - 0.1; ball(h, INK, 0.05, 0.455, -0.085, 0);
  const ears = [1, -1].map((s) => { const e = grp(h, -0.03, 0.17, 0.16 * s); e.rotation.x = 0.28 * s; const o = add(e, EAR(0.17, 0.4), FUR, 0, 0.17, 0); o.scale.x = 0.55; const i = add(e, EAR(0.115, 0.28), RED, 0.03, 0.135, 0); i.scale.x = 0.55; return { e, s }; });
  const eyes = [1, -1].map((s) => { const e = eye(h, 0.062, 0.42); e.g.position.set(0.215, 0.035, 0.125 * s); e.g.rotation.y = -0.5 * s; e.g.rotation.x = 0.25 * s; return e; });
  ball(h, RED, 0.045, 0.215, 0.145, 0, 0.5, 1.5, 0.75);
  return { G, b, N, h, ears, eyes };
}

function gecko(p) {
  const G = grp(p), body = Array.from({ length: 7 }, () => ball(G, GREEN, 1, 0, 0, 0)), spots = [[0, 0.1], [1, 0.95], [2, 0.2], [3, 1.05], [3, -0.6], [4, 0.3], [5, 1.0], [5, -0.6]].map(([i, a]) => ({ i, a, o: ball(G, SPOT, 0.058, 0, 0, 0) }));
  const bib = ball(G, RED, 1, 0, 0, 0), h = grp(G); ball(h, GREEN, 0.21, -0.02, 0, 0, 1.1, 0.72, 1.05); ball(h, GREEN, 0.17, 0.19, -0.035, 0, 1.35, 0.6, 0.95);
  const mouth = add(h, new THREE.TorusGeometry(0.17, 0.014, 5, 18, 2.5), INK, 0.19, -0.05, 0); mouth.rotation.set(PI / 2, 0, -1.25); mouth.scale.set(1.36, 0.97, 1);
  const jaw = ball(h, '#7a1f2c', 0.1, 0.34, -0.085, 0, 0.55, 0.6, 1.1), tongue = [link(h, '#ff8fa3', 0.8), link(h, '#ff8fa3', 1), ball(h, '#ff8fa3', 0.05, 0, 0, 0)];
  const eyes = [1, -1].map((s) => { ball(h, GREEN, 0.088, 0.05, 0.085, 0.145 * s); const e = eye(h, 0.074, 0.34); e.g.position.set(0.08, 0.1, 0.185 * s); e.g.rotation.y = -0.85 * s; return e; });
  const ears = [1, -1].map((s) => { const e = grp(h, -0.07, 0.12, 0.12 * s); e.rotation.x = 0.3 * s; const o = add(e, EAR(0.17, 0.42), FUR, 0, 0.17, 0); o.scale.x = 0.55; const i = add(e, EAR(0.115, 0.29), RED, 0.03, 0.135, 0); i.scale.x = 0.55; return e; });
  const legs = [[1, 1], [1, -1], [0, 1], [0, -1]].map(([f, s]) => ({ f, s, up: link(G, GREEN, 0.85), lo: link(G, GREEN, 0.8), kn: ball(G, GREEN, 1, 0, 0, 0), pad: ball(G, GREEN, 0.075, 0, 0, 0, 1, 0.5, 1), toes: [-1, 0, 1].map(() => ball(G, PAD, 0.042, 0, 0, 0, 1.1, 0.7, 1.1)) }));
  return { G, body, spots, bib, h, jaw, mouth, tongue, eyes, ears, legs };
}

function kitsune() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = -0.62; const FACING = -0.62; const F = fox(R), K = gecko(R), says = word(G, 'like Gecko', '#ffe9a8');
  const tails = Array.from({ length: 9 }, (_, i) => ({ i, k: i - 4, q: tail(R, TAIL[i % 2]), fire: [add(R, DROP, '#2f9bff'), add(R, DROP, '#d8f7ff')] }));
  for (const w of tails) { for (const o of w.fire) { o.userData.detached = true; own(o); } w.fire[0].material.emissive.set('#1c7fe0'); w.fire[1].material.emissive.set('#a8e8ff'); }
  const COLD = [new THREE.Color('#1d86ee'), new THREE.Color('#7fd8ff')], green = new THREE.Color(GREEN), white = new THREE.Color(TAIL[0]), red = new THREE.Color(RED), order = [4, 3, 5, 2, 6, 1, 7, 0, 8]; let light = 0;
  return { G, tick(u) {
    const t = (u % 1) * T, isFox = t < SWAP || t >= BACK; 
    const shut = env(t, SHUT[0], SHUT[1], 90, 91) * (t < 3.56 ? 1 : 0) + S(SHUT2[0], SHUT2[1], t) * (1 - S(OPEN[0], OPEN[1], t)); // 1 = a closed bud
    const closed = shut > 0.95 && (t < SINK[0] || t > 8); F.G.visible = isFox && !closed; K.G.visible = !isFox && !closed; const burn = env(t, 2.3, 2.7, 2.95, 3.6) + env(t, 8.1, 8.5, 8.65, 9.25), spin = 2.4 * S(SHUT[0], SINK[1], t) + (t > 7 ? 1.5 * bump(t, SHUT2[0], OPEN[1]) - 2.4 : 0);
    R.rotation.y = isFox ? FACING : L(0.18, FACING + 0.1, S(ALL - 0.05, ALL + 0.4, t));
    // ---- the fox: sits, looks pleased, crouches into her tails, comes out with a stretch
    if (isFox) { const sq = 0.14 * bump(t, 1.45, 2.0) - 0.06 * bump(t, 9.0, 9.5) + 0.05 * bump(t, 9.3, 9.6) + 0.012 * sin(TAU * u * 6), sc = L(1, 0.8, S(0.2, 0.8, shut)); F.b.scale.set(sc / Math.sqrt(1 - sq), sc * (1 - sq), sc / Math.sqrt(1 - sq));
      const wink = env(t, 1.0, 1.1, 1.35, 1.47), tuck = env(t, 1.7, 2.3, 8.7, 9.2) + (t > 8.5 ? 1 - S(8.7, 9.2, t) : 0), k = clamp(tuck); F.h.rotation.set(0.16 * env(t, 0.75, 1.0, 1.4, 1.7), 0.3 * env(t, 0.1, 0.35, 0.6, 0.85), -0.45 * k); F.eyes.forEach((e, i) => { const o = 1 - 0.9 * max(i === 0 ? wink : 0, bump(t, 0.42, 0.6), k); e.g.scale.set(1, max(0.1, o), 1); });
      F.ears.forEach((e) => { e.e.rotation.z = 0.8 * k + 0.35 * bump(t, 0.5, 0.68) * (e.s > 0 ? 1 : 0) + 0.25 * bump(t, 0.62, 0.8) * (e.s < 0 ? 1 : 0); }); }
    // ---- the gecko: small inside the bud, stretches out on its four feet, licks its eye, is caught
    const down = env(t, SINK[0] + 0.1, 3.75, 7.5, 8.0), sz = L(0.6, 1.12, down), caught = env(t, ALL, ALL + 0.12, 7.55, 7.8), look = env(t, SLIP + 0.28, SLIP + 0.45, 5.85, 6.0), fright = bump(t, ALL - 0.02, ALL + 0.4), lick = env(t, 4.3, 4.45, 4.75, 4.9);
    if (!isFox) { K.G.scale.setScalar(sz); const breath = 0.012 * sin(TAU * u * 7), hop = 0.16 * fright, bow = 0.07 * bump(t, 3.75, 4.25), rear = 1 - down;
      const spine = (s) => { const x = L(L(-0.5, 0.42, s), L(-0.12, 0.05, s), rear), y = L(0.22 + 0.1 * s - bow * s + breath, 0.22 + 0.5 * s, rear) + hop; return [x, y, 0.05 * sin(s * 5 + TAU * u * 4) * down]; }, wide = [0.115, 0.145, 0.165, 0.17, 0.165, 0.145, 0.125];
      K.body.forEach((o, i) => { o.position.set(...spine(i / 6)); o.scale.set(wide[i] * 1.05, wide[i] * 0.9, wide[i]); });
      for (const q of K.spots) { const c = spine(q.i / 6), r = wide[q.i]; q.o.position.set(c[0], c[1] + r * 0.87 * cos(q.a), c[2] + r * 0.97 * sin(q.a)); q.o.scale.set(1, 0.5, 0.9); q.o.rotation.x = q.a; }
      const neck = spine(1), hp = [neck[0] + L(0.15, 0.08, rear), neck[1] + L(0.17, 0.18, rear) - bow, 0]; K.bib.position.set(L(neck[0], hp[0], 0.35), L(neck[1], hp[1], 0.3) - 0.015, neck[2]); K.bib.scale.set(0.155, 0.165, 0.175); K.bib.rotation.z = 0.6;
      K.h.position.set(...hp); K.h.rotation.set(-0.12 * lick, 0.95 * look - 0.25 * lick, 0.12 * caught - 0.1 * look - 0.3 * rear + 0.05 * bow, 'YXZ');
      for (const [i, e] of K.eyes.entries()) { const o = 1 - 0.88 * max(bump(t, 3.85, 4.02), i === 0 ? env(t, 4.42, 4.5, 4.68, 4.76) : 0, bump(t, 7.05, 7.2)); e.g.scale.set(1 + 0.28 * caught, (1 + 0.28 * caught) * o, 1 + 0.28 * caught); e.q.scale.z = L(0.34, 0.75, caught) ; e.q.position.z = 0.03 * look * (i ? 1 : -1); }
      const tongueOn = lick > 0.06; for (const o of K.tongue) o.visible = tongueOn; if (tongueOn) { const a = [0.36, -0.07, 0.03], c = L3(a, [0.44, 0.0, 0.17], lick), b = L3(c, [0.13, 0.13, 0.27], S(0.35, 1, lick)); place(K.tongue[0], a, c, 0.042); place(K.tongue[1], c, b, 0.036); K.tongue[2].position.set(...b); }
      const grin = env(t, ALL + 0.02, ALL + 0.12, 7.5, 7.7); K.jaw.visible = grin > 0.06 || lick > 0.06; K.jaw.scale.set(0.55, 0.6 * max(grin * 1.1, 0.7 * lick), 1.1 * max(grin, 0.7 * lick));
      K.ears.forEach((e, i) => { const k = spring(clamp((t - ALL - 0.05 * i) / 0.4)); e.visible = k > 0.05; e.scale.setScalar(max(0.01, k)); e.rotation.z = 0.35 * bump(t, 6.95 + i * 0.1, 7.2 + i * 0.1) + 0.6 * rear; });
      for (const l of K.legs) { const c = spine(l.f ? 0.86 : 0.1), sh = [c[0], c[1] - 0.02, c[2] + 0.11 * l.s], step = bump(t, 3.7 + 0.12 * (l.f + (l.s > 0 ? 2 : 0)), 4.0 + 0.12 * (l.f + (l.s > 0 ? 2 : 0))), ft = [L(l.f ? (l.s > 0 ? 0.4 : 0.64) : -0.32 - 0.08 * l.s, l.f ? 0.22 : 0.02, rear), 0.04 + 0.07 * step + hop * 0.8 + (l.f ? 0.42 * rear : 0), L(l.f ? 0.36 : 0.4, 0.2, rear) * (l.s > 0 ? 1 : 0.72) * l.s], kn = [L(sh[0], ft[0], 0.45) - 0.08 * (l.f ? 1 : -0.6), L(sh[1], ft[1], 0.4) + 0.05, L(sh[2], ft[2], 0.75)];
        place(l.up, sh, kn, 0.075); place(l.lo, kn, ft, 0.062); l.kn.position.set(...kn); l.kn.scale.setScalar(0.066); l.pad.position.set(...ft); const a = l.f ? 0.5 : 0.95; l.toes.forEach((o, i) => { const q = l.s * a + (i - 1) * 0.75; o.position.set(ft[0] + 0.085 * cos(q), max(0.03, ft[1] - 0.008), ft[2] + 0.085 * sin(q)); }); } }
    // ---- the tails
    const hip = isFox ? [-0.24, 0.17, 0] : [L(-0.12, -0.52, down) * sz, L(0.2, 0.22, down) * sz + 0.16 * fright, 0];
    for (const w of tails) { const { i, k } = w, rank = order.indexOf(i), mid = i === 4; let len = 1, lean = 0, puff = 1;
      if (!isFox) { const out = mid ? (t < 4.2 ? max(1 - S(SINK[0], SINK[1], t), 0.62 * S(3.57, 4.0, t)) : L(0.62, 0.85, spring(clamp((t - SLIP) / 0.4)))) : 1 - S(SINK[0], SINK[1], t) + spring(clamp((t - (rank < 3 ? POPS[rank - 1] : ALL + 0.02 * (rank - 3))) / 0.42)); len = min(1, mid && t > ALL ? L(out, 1, S(ALL, ALL + 0.3, t)) : out); if (mid) { lean = env(t, SINK[1] - 0.02, SINK[1], SLIP, SLIP + 0.22); puff = 1 + 0.35 * bump(t, SLIP + 0.05, SLIP + 0.45); } }
      const early = isFox || t > ALL ? 1 : 0.35 + 0.65 * S(ALL - 0.05, ALL + 0.25, t), sway = 0.09 * sin(TAU * u * 4 + k * 0.55) * (1 - shut), fan = k * 0.36 * (isFox ? 1 : L(0.8, 1, early)) + sway, reach = (1.5 - 0.045 * Math.abs(k)) * (isFox ? 1 : 0.93);
      const a1 = PI - k / 9 * TAU + spin + R.rotation.y - FACING, sh = clamp(shut * 1.25 - 0.25 * Math.abs(k) / 4 * (1 - shut)), turn = S(0, 1, sh);
      const open = (s) => { const q = fan * (0.55 + 0.45 * s) + 0.16 * Math.sign(k) * s * s, r = reach * s; return [hip[0] - 0.42 * sin(PI * s * 0.62) , hip[1] + r * cos(q), r * sin(q)]; };
      const lizard = (s) => { const q = s / 0.62; return [hip[0] - 0.95 * q, max(0.06, hip[1] - 0.19 * S(0, 0.6, q) + 0.34 * S(0.6, 1.05, q)), 0.14 * sin(q * 4.2 + TAU * u * 4) * q]; };
      const curve = (s) => { let o = open(s); if (lean > 0) o = L3(o, lizard(s), lean); if (turn < 0.001) return o; const a0 = PI + Math.atan2(-o[2], max(0.02, -o[0])), r0 = Math.hypot(o[0], o[2]), a = L(a0, a1 + 1.5 * s, turn), r1 = 0.52 * sin(PI * L(0.3, 1, s ** 0.8)) ** 1.15 * S(0, 0.09, s) + 0.01, r = L(r0, r1, turn) + 0.22 * sin(PI * turn) * (1 - s * 0.5); const fl = 0.15 * turn * s * s * sin(TAU * u * 14 - 2 * s); return [r * cos(a) + fl, L(o[1], 0.1 + 1.89 * s, turn), r * sin(a) - fl]; };
      w.q.set(curve, len, L(0.2, 0.3, turn) * puff * L(1, 0.55, lean), lean);
      // white fur, or green skin with a red end; everything turns to cold fire in the bud
      const [o, tip] = w.q.o; o.material.color.set(TAIL[i % 2]); tip.material.color.copy(red); if (mid) { o.material.color.copy(white).lerp(green, S(0.4, 0.6, lean)); tip.material.color.copy(red).lerp(green, S(0.4, 0.6, lean)); }
      const hot = clamp(burn * 1.3 - 0.3 * (i % 3) / 2 * (1 - burn)); for (const q of [o, tip]) { q.material.color.lerp(COLD[i % 2], hot); q.material.emissive.copy(COLD[q === tip ? 1 : i % 2]).multiplyScalar(0.55 * hot); }
      // a small fox fire on the end of every tail, lit one after another
      const lit = (isFox ? max(1 - S(1.55 + 0.02 * i, 1.8 + 0.02 * i, t), t > 9 ? 0 : 0) * S(0.12 + 0.07 * i, 0.3 + 0.07 * i, t) : env(t, ALL + 0.2 + 0.05 * rank, ALL + 0.4 + 0.05 * rank, 7.55, 7.8)) , e = w.q.tip, fl = 1 + 0.18 * sin(TAU * u * 24 + i * 2); w.fire[0].visible = w.fire[1].visible = lit > 0.08; w.fire.forEach((q, j) => { q.position.set(e[0] + 0.07 * j, e[1] + 0.07 - 0.03 * j, e[2]); const z = lit * (j ? 0.55 : 1.15); q.scale.set(z, z * fl, z); }); }
    says(env(t, 3.75, 4.0, 7.55, 7.8), 0, 1.34);
    light = max(burn, 0.55 * env(t, 0.5, 0.95, 1.6, 1.9), 0.65 * env(t, ALL + 0.3, ALL + 0.7, 7.4, 7.8));
  }, post(c) { if (light < 0.03) return c; const o = halo(halo(c, '#58c4ff', 1, 1.6 * light), '#2560c0', 3, 0.75 * light), g = o.getContext('2d'); g.clearRect(0, 0, W, 16); g.drawImage(c, 0, 0, W, 16, 0, 0, W, 16); return o; } };
}
sketch('kitsune-browser', kitsune, HALF, CY, 0, T, []);

