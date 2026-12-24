// The ring with a loose heart. A chip grown by trial and error in 1996 had a few cells joined to nothing; without them it stopped working, and nobody could quite say why.
// He is a ring of cells with a light running round. His heart touches him nowhere: a tidy hand reads "not connected", ticks it off and takes it out, he goes out like a lamp, and the hand hurries it back.
import { THREE, W, H, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, INK, sketch } from '../lib/kit.js';
import { rnd } from '../lib/fx.js';
const PI = Math.PI, T = 7.6, HALF = 1.03, CY = 0.93, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = S(K[i - 1][0], K[i][0], t), a = K[i - 1][1], b = K[i][1]; return typeof a === 'number' ? L(a, b, k) : a.map((v, j) => L(v, b[j], k)); } return K.at(-1)[1]; };
const N = 14, SEG = 112, SIDE = 12, YAW = 0.3, DEEP = '#1c3f80';
const C1 = new THREE.Color('#2f6fd0'), C2 = new THREE.Color('#4a97f0'), OFF1 = new THREE.Color('#41507a'), OFF2 = new THREE.Color('#53638c'), LIT = new THREE.Color('#ffe88a'), MID = new THREE.Color('#9fdcff'), GAP = new THREE.Color('#173266'), Q = new THREE.Color(), Q2 = new THREE.Color();

// one closed skin; the middle line is given for every picture, so he can go flat, tall or slack and never comes apart
function ring(p) {
  const n = (SEG + 1) * (SIDE + 1), P = new Float32Array(n * 3), C = new Float32Array(n * 3), I = []; for (let i = 0; i < SEG; i++) for (let j = 0; j < SIDE; j++) { const a = i * (SIDE + 1) + j, b = a + SIDE + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(I); const mat = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide }), o = new THREE.Mesh(g, mat); o.frustumCulled = false; p.add(o);
  return { set(line, r, col) { for (let i = 0; i <= SEG; i++) { const a = i / SEG * TAU, c = line(a), d = line(a + 0.01), e = line(a - 0.01), tx = d[0] - e[0], ty = d[1] - e[1], l = Math.hypot(tx, ty) || 1, nx = ty / l, ny = -tx / l, f = ((i / SEG * N) % 1 + 1) % 1, edge = min(f, 1 - f), w = r * (edge < 0.07 ? 0.88 : 1); if (edge < 0.07) Q.copy(GAP); else col(floor(i / SEG * N) % N, Q);
      for (let j = 0; j <= SIDE; j++) { const b = j / SIDE * TAU, k = (i * (SIDE + 1) + j) * 3, sq = 1 / (Math.abs(cos(b)) ** 4 + Math.abs(sin(b)) ** 4) ** 0.25; P[k] = c[0] + nx * w * cos(b) * sq; P[k + 1] = max(0.012, c[1] + ny * w * cos(b) * sq); P[k + 2] = w * sin(b) * sq * 0.95; C[k] = Q.r; C[k + 1] = Q.g; C[k + 2] = Q.b; } }
    g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; g.computeVertexNormals(); } };
}
// letters, one dot to one dot of the picture
const F = { n: '.....|.....|####.|#...#|#...#|#...#|#...#', o: '.....|.....|.###.|#...#|#...#|#...#|.###.', t: '.#..|.#..|####|.#..|.#..|.#..|..##', c: '.....|.....|.####|#....|#....|#....|.####', e: '.....|.....|.###.|#...#|#####|#....|.###.', d: '....#|....#|.####|#...#|#...#|#...#|.####', ' ': '..|..|..|..|..|..|..',
  '?': '.#####.|##...##|.....##|...###.|..##...|.......|..##...', '/': '........##|.......##.|......##..|##...##...|.##.##....|..###.....|...#......' };
const wide = (s) => [...s].reduce((q, c) => q + F[c].split('|')[0].length + 1, -1), write = (g, s, x, y, c) => { g.fillStyle = c; for (const ch of s) { const q = F[ch].split('|'); q.forEach((l, b) => [...l].forEach((d, a) => { if (d === '#') g.fillRect(x + a, y + b, 1, 1); })); x += q[0].length + 1; } };

function heart() {
  const G = new THREE.Group(), B = grp(G); B.rotation.y = YAW; const R = ring(B);
  const legs = [-1, 1].map((s) => { const g = grp(B, s * 0.19, 0, 0), leg = add(g, new THREE.CylinderGeometry(0.06, 0.06, 1, 8), DEEP), foot = ball(g, DEEP, 0.1, 0.03, 0.055, 0.05, 1.1, 0.55, 1.4); return { g, leg, foot, s }; });
  const eyes = [-1, 1].map((s) => { const g = grp(B), w = ball(g, '#fff8e0', 0.115, 0, 0, 0, 1, 1, 0.8), pu = ball(g, INK, 0.06, 0, 0, 0.07, 1, 1, 0.7), lid = add(g, new THREE.TorusGeometry(0.075, 0.021, 5, 12, PI), '#0d1c3c', 0, 0.02, 0.03); lid.rotation.z = PI; return { g, w, pu, lid, s }; });
  const smile = add(B, new THREE.TorusGeometry(0.06, 0.02, 5, 12, PI), '#0d1c3c'); smile.rotation.z = PI;
  // the heart: a cell like his own, but it hangs in the open
  const E = grp(B); E.userData.detached = true; const cube = bx(E, '#ffd24a', 0.2, 0.2, 0.2, 0, 0, 0); cube.material = cube.material.clone(); cube.material.emissive.set('#7a5200');
  // a white glove: finger and thumb meet at its origin
  const A = grp(B); A.userData.detached = true; const glove = '#f4f1e8', pipe = (pts, r, c = glove) => { const q = new THREE.CatmullRomCurve3(pts.map((v) => new THREE.Vector3(...v))), o = add(A, new THREE.TubeGeometry(q, 14, r, 8), c); for (const e of [pts[0], pts.at(-1)]) ball(A, c, r, ...e); return o; };
  const palm = ball(A, glove, 0.2, 0.47, 0.05, 0.1, 1.05, 0.95, 0.8); pipe([[0.12, 0.06, 0.0], [0.17, 0.23, 0.03], [0.4, 0.17, 0.12]], 0.055); pipe([[0.12, -0.05, 0.04], [0.2, -0.15, 0.09], [0.42, -0.04, 0.16]], 0.06, '#d8d2c0'); ball(A, glove, 0.13, 0.27, 0.05, 0.05, 1.1, 1, 0.8); for (const [y, z] of [[0.1, 0.24], [-0.03, 0.26]]) ball(A, glove, 0.075, 0.36, y, z, 1.5, 0.9, 0.8);
  const cuff = add(A, new THREE.CylinderGeometry(0.15, 0.13, 0.09, 12), '#d9d4c4', 0.65, 0.09, 0.12); cuff.rotation.z = PI / 2 - 0.1; const sleeve = add(A, new THREE.CylinderGeometry(0.14, 0.12, 0.14, 12), '#5a6890', 0.74, 0.1, 0.12); sleeve.rotation.z = PI / 2 - 0.1;
  const st = { t: 0, cy: 0, hx: 0, hy: 0 };
  return { G, tick(uu) {
    const t = ((uu % 1) + 1) % 1 * T, OUT = 1.95, BACK = 5.02;
    // awake 1, slack 0: he goes as the heart goes, and comes back as it comes near
    const aw = 1 - S(2.3, 2.85, t) + S(4.4, 4.82, t), spring = 0.16 * bump(t, 4.7, 5.1) - 0.09 * bump(t, 5.05, 5.35), beat = sin(t * TAU / T * 9) * aw;
    const rx = 0.43 * (1 - spring * 0.6 + 0.012 * beat), ry = 0.43 * (1 + spring - 0.012 * beat), lift = 0.33 + 0.07 * spring, cy = lift + ry;
    const line = (a) => { const c = cos(a), s = sin(a), up = [rx * c, cy + ry * s], q = s > 0 ? L(0.17, 0.42, s) - 0.1 * Math.abs(c) ** 3 * 0 : 0.16, sl = [0.56 * Math.sign(c) * Math.abs(c) ** 0.8, s > 0 ? 0.16 + 0.29 * s ** 0.8 - 0.07 * bump(c, -0.35, 0.35) : 0.16 + 0.0 * s]; return [L(sl[0], up[0], aw), L(sl[1], up[1], aw)]; };
    const lap = t * N * 8 / T, off = (i) => clamp((t - 2.1 - 0.045 * i) / 0.08) * (1 - clamp((t - 4.95 - 0.03 * i) / 0.08));
    R.set(line, 0.155, (i, q) => { const d = (((lap - i) % 7) + 7) % 7, dead = off(i); q.copy(i % 2 ? C1 : C2); const on = 1 - dead; if (d > 6.3) q.lerp(LIT, S(6.3, 7, d) * on); else if (d < 1.3) q.lerp(d < 0.3 ? LIT : Q2.copy(LIT).lerp(MID, S(0.3, 1.3, d)), on); else if (d < 2.6) q.lerp(MID, (1 - S(1.6, 2.6, d)) * on); if (dead > 0) q.lerp(i % 2 ? OFF1 : OFF2, dead); });
    // face, on the top of the ring
    const look = key(t, [[0, [0, 0]], [0.1, [0, 0]], [0.3, [0.9, 0.1]], [0.9, [0.9, 0.1]], [1.2, [0.2, -0.8]], [1.6, [0.7, -0.2]], [1.95, [0.3, -0.8]], [2.2, [0.9, 0]], [4.6, [0.6, -0.4]], [4.95, [0.1, -0.8]], [5.7, [0.1, -0.8]], [5.95, [0.8, 0]], [6.5, [0.8, 0]], [6.8, [0, 0]], [T, [0, 0]]]), blink = max(bump(t, 1.02, 1.16), bump(t, 5.7, 5.84), bump(t, 6.9, 7.04)), droop = S(2.3, 2.65, t) * (1 - S(4.55, 4.72, t)), wide = 0.28 * env(t, 1.92, 2.02, 2.2, 2.4) + 0.3 * env(t, 4.75, 4.85, 5.4, 5.6);
    eyes.forEach(({ g, w, pu, lid, s }) => { const p = line(PI / 2 - s * 0.36), o = (1 - blink) * (1 - droop); g.position.set(p[0] + 0.0, p[1] + L(0.04, 0.09, aw), 0.13); w.visible = pu.visible = o > 0.15; w.scale.y = max(0.15, o) * (1 + wide); w.scale.x = 1 + wide * 0.6; pu.scale.y = max(0.15, o) * (1 + wide * 0.4); pu.position.set(look[0] * 0.042, look[1] * 0.042, 0.075); lid.visible = o <= 0.15; });
    const mp = line(PI / 2); smile.position.set(mp[0], mp[1] - 0.05, 0.155); smile.visible = aw > 0.6; smile.scale.set(1, 1 + 0.6 * env(t, 5.0, 5.2, 6.6, 6.9), 1);
    legs.forEach(({ g, leg, foot, s }, i) => { const p = line(-PI / 2 + s * 0.42), top = max(0.1, p[1]), tap = 0.05 * aw * max(0, sin(t * TAU / T * 9 + i * PI)); g.position.x = L(s * 0.36, p[0], aw); foot.position.set(s * 0.03, 0.055 + tap, L(0.13, 0.05, aw)); leg.position.set(0, (top + 0.05) / 2 + tap / 2, 0); leg.scale.y = max(0.05, top - 0.05); });
    // the heart in the middle, or in the hand
    const mid = [0.0, cy, 0], hb = 0.018 * sin(t * TAU / T * 6), far = key(t, [[OUT, [0, 0, 0]], [2.2, [0.02, 0.0, 0.42]], [2.75, [0.5, 0.42, 0.5]], [3.95, [0.5, 0.42, 0.5]], [4.45, [0.06, 0.0, 0.5]], [4.78, [0.02, 0.0, 0.42]], [5.0, [0, 0, 0]]]), held = t > OUT && t < BACK;
    const base = held ? 0.33 + 0.43 : cy, e = [mid[0] + far[0], base + far[1] + hb * (held ? 0 : 1), far[2]]; E.position.set(...e); cube.scale.setScalar(1 + 0.1 * aw * max(0, beat)); cube.material.emissive.set(aw > 0.5 ? '#7a5200' : '#1a1000'); 
    // proud of a tidy job; a start when he goes out; a look at the thing in its fingers; quick, back with it
    const start = bump(t, 2.95, 3.3), wag = 0.22 * env(t, 3.35, 3.5, 3.8, 3.95) * sin((t - 3.35) * 11); E.rotation.z = wag; E.position.y += 0.07 * start; e[1] += 0.07 * start;
    const hand = key(t, [[0, [1.2, 0.3, 0.5]], [0.08, [1.2, 0.3, 0.5]], [0.42, [0.75, 0.05, 0.5]], [1.6, [0.75, 0.05, 0.5]], [OUT - 0.05, [0, 0, 0]], [5.1, [0, 0, 0]], [5.6, [0.8, 0.2, 0.5]], [T, [1.2, 0.3, 0.5]]]); A.visible = t > 0.05 && t < 6.2; A.position.set(e[0] + hand[0] * 0.55, e[1] + hand[1], e[2] + hand[2] * 0.6 + 0.02); A.rotation.z = wag; A.scale.setScalar(max(0.01, S(0.05, 0.25, t) * (1 - S(5.95, 6.2, t))));
    st.t = t; st.cy = H / 2 - (0.76 - CY) * cos(0.32) * H / 2 / HALF; const w = B.localToWorld(new THREE.Vector3(e[0], cy + hb, 0)), s = H / 2 / HALF; st.hx = W / 2 + (w.x * cos(0.55) - w.z * sin(0.55)) * s; st.hy = H / 2 - ((w.y - CY) * cos(0.32) - (w.x * sin(0.55) + w.z * cos(0.55)) * sin(0.32)) * s;
  }, post(c) {
    const t = st.t, o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d');
    // what may join them after all: a field, drawn the way iron filings draw it, only behind him and only once the heart is back
    const on = env(t, 4.85, 5.05, 5.95, 6.5), order = S(4.95, 5.25, t), cx = 75, cy0 = st.cy; if (on > 0.02) for (let y = 4; y < H - 4; y += 7) for (let x = 4 + (((y - 4) / 7) % 2) * 4; x < W - 4; x += 8) { const dx = x - cx, dy = y - cy0, r = Math.hypot(dx, dy), q = rnd(x, y); if (r > 54 || q > on * 1.05) continue; const a = Math.atan2(dy, dx), an = Math.atan2(3 * sin(a) * sin(a) - 1, 3 * sin(a) * cos(a)) + (1 - order) * (rnd(y, x) - 0.5) * 3.4, l = 2.6, y2 = y; g.fillStyle = order > 0.6 ? (r < 42 ? '#ffe27a' : '#c9973a') : '#7d86a8'; for (let k = -l; k <= l; k += 0.5) g.fillRect(Math.round(x + cos(an) * k), Math.round(y2 + sin(an) * k), 1, 1); }
    g.drawImage(c, 0, 0);
    // the marks round the heart, and what the hand makes of it, on a slip of paper over the hand
    if (t > 0.5 && t < 1.9) { const x = Math.round(st.hx), y = Math.round(st.hy), k = Math.round(L(13, 10, S(0.5, 0.65, t))); g.fillStyle = '#ff5a52'; for (const a of [-1, 1]) for (const b of [-1, 1]) { g.fillRect(a < 0 ? x - k : x + k - 3, b < 0 ? y - k : y + k, 4, 1); g.fillRect(a < 0 ? x - k : x + k, b < 0 ? y - k : y + k - 3, 1, 4); } }
    const said = t > 0.5 && t < 1.72 ? ['not connected', '#c01f2c', 100, 0.5, 1.72] : t >= 1.72 && t < 2.72 ? ['/', '#23913a', 121, 1.72, 2.72] : t > 3.0 && t < 4.0 ? ['?', '#c01f2c', 121, 3.0, 4.0] : null;
    if (said) { const [w, col, mid, a, b] = said, big = w.length > 1 ? 1 : 2, tw = wide(w) * big, bw = tw + 8, bh = 7 * big + 7, k = min(S(a, a + 0.09, t), 1 - S(b - 0.07, b, t)), p = document.createElement('canvas'); p.width = bw; p.height = bh + 4; const q = p.getContext('2d'); q.fillStyle = '#07080e'; q.fillRect(1, 0, bw - 2, bh); q.fillRect(0, 1, bw, bh - 2); const tx = floor(bw / 2) + (121 - mid); for (let i = 0; i < 4; i++) q.fillRect(tx - 3 + i, bh - 1 + i, 7 - i * 2, 1); q.fillStyle = '#fff4dc'; q.fillRect(1, 1, bw - 2, bh - 2); for (let i = 0; i < 3; i++) q.fillRect(tx - 2 + i, bh - 1 + i, 5 - i * 2, 1);
      const z = document.createElement('canvas'); z.width = tw / big; z.height = 7; write(z.getContext('2d'), w, 0, 0, col); q.imageSmoothingEnabled = false; q.drawImage(z, 4, big > 1 ? 3 : 4, tw, 7 * big); const h = Math.round((bh + 4) * k); if (h > 1) { g.imageSmoothingEnabled = false; g.drawImage(p, mid - floor(bw / 2), 28 - h, bw, h); } }
    return o;
  } };
}
sketch('evolved-circuit-rtl', heart, HALF, CY, 0, T);
