// Set g5: three Epic ones, grander. The fern is redrawn from its first picture, the beetle and the cow start from set e11 and set e8.
import { THREE, W, H, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { sun, pop, show, burst } from '../lib/signs.js';
import { rnd } from '../lib/fx.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v) => max(0, min(1, v));
const L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));            // eases up a..b, down c..d
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2, hump = (a, b, u) => sin(PI * S(a, b, u));
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const frac = (v) => v - floor(v);
const free = (o) => { o.userData.detached = true; return o; };
const world = (o, q) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(...q)).toArray(); };
const C1 = new THREE.Color(), C2 = new THREE.Color();
const dye = (mat, stops, k) => { let i = 0; while (i < stops.length - 2 && k > stops[i + 1][0]) i++; const [a, ca] = stops[i], [b, cb] = stops[i + 1]; mat.color.copy(C1.set(ca)).lerp(C2.set(cb), clamp((k - a) / (b - a))); };

// ---- light on the finished picture, in whole pixels (see lib/fx.js); each says where on the picture it works, so that the rest stays calm
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const paint = (c, f) => { const a = c.getContext('2d').getImageData(0, 0, W, H), s = a.data, o = document.createElement('canvas'); o.width = W; o.height = H; const src = s.slice(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) f(x, y, (y * W + x) * 4, src, s); o.getContext('2d').putImageData(a, 0, 0); return o; };
const dot = (d, i, col) => { d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255; };
/** where a point of the model lands on the picture (the kit's own camera) */
const seen = (p, half, cy, yaw = 0.55, pit = 0.32) => { const x = p[0], y = p[1] - cy, z = p[2], k = H / 2 / half; return [W / 2 + (x * cos(yaw) - z * sin(yaw)) * k, H / 2 - (y * cos(pit) - (x * sin(yaw) + z * cos(yaw)) * sin(pit)) * k]; };
/** a ring of light behind everything, r0 to r1 pixels from a point */
const ringOf = (c, [cx, cy], r0, r1, col, k) => { const e = rgb(col); return k <= 0 ? c : paint(c, (x, y, i, s, d) => { if (s[i + 3]) return; const r = Math.hypot(x - cx, y - cy); if (r < r0 || r > r1) return; const q = 1 - Math.abs((r - r0) / (r1 - r0) * 2 - 1); if (bay(x, y) < k * (0.25 + 0.75 * q)) dot(d, i, e); }); };

// ================= the Lazarus fern
function bone(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c); o.set = (a, b) => { const A = V(...a), d = V(...b).sub(A), l = max(1e-3, d.length()); o.scale.set(1, l, 1); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; return o; }
function limb(p, c, r, len) { // hip, bent joint, foot
  const a = bone(p, c, r, r * 0.85), b = bone(p, c, r * 0.85, r * 0.7), h = ball(p, c, r, 0, 0, 0), k = ball(p, c, r * 0.9, 0, 0, 0), f = ball(p, c, r * 1.1, 0, 0, 0);
  return { set(H0, F, bend, w) { const d = V(...F).sub(V(...H0)), l = d.length(), mid = V(...H0).addScaledVector(d, 0.5), n = V(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); a.set(H0, K); b.set(K, F); h.position.set(...H0); k.position.set(...K); f.position.set(...F); w = max(0.001, w); for (const q of [a, b]) q.scale.x = q.scale.z = w; h.scale.setScalar(w); k.scale.setScalar(w); f.scale.set(1.8 * w, 0.8 * w, 1.2 * w); for (const q of [a, b, h, k, f]) q.visible = w > 0.05; } };
}
function step(s, stride, phase, lift) { const p = frac(s / stride + phase), st = 0.65; if (p < st) return [s + stride * (st / 2 - p), 0]; const k = (p - st) / (1 - st); return [s + stride * (-st / 2 + st * S(0, 1, k)), lift * sin(PI * k)]; }
const FH = 1.45, FY = 0.85;
function fern() {
  const G = new THREE.Group();
  free(bx(G, '#3a3d52', 2.9, 0.08, 0.9, -0.05, 0.04, 0)); const marks = [...Array(9)].map(() => free(bx(G, '#8b8fa3', 0.06, 0.09, 0.9, 0, 0.05, 0)));
  bx(G, '#4a2a26', 0.28, 1.15, 0.95, -1.6, 0.575, 0); bx(G, '#ff9a2e', 0.06, 0.66, 0.66, -1.45, 0.47, 0);
  const flames = [-1, 0, 1].map((k) => add(G, new THREE.ConeGeometry(0.115, 0.42, 8), '#ffd23a', -1.4, 0.45, k * 0.2));
  const F = grp(G), pot = grp(F, 0, 0.5, 0);
  add(pot, new THREE.CylinderGeometry(0.33, 0.23, 0.42, 14), '#e0704a', 0, 0, 0); add(pot, new THREE.CylinderGeometry(0.38, 0.38, 0.1, 14), '#f49b6a', 0, 0.22, 0);
  const eyes = [-1, 1].map((s) => { const g = grp(pot, 0.14 + s * 0.14, 0, 0.31 - s * 0.055), o = grp(g); ball(o, '#fff8e0', 0.12, 0, 0, 0); const q = ball(o, INK, 0.064, 0.025, 0, 0.09); bx(g, '#7a3a2a', 0.18, 0.034, 0.05, 0, 0, 0); return { g, o, q }; });
  const roots = [[0.17, 1], [0.05, -1], [-0.17, 1], [-0.05, -1]].map(([x, s], i) => ({ x, s, i, l: limb(G, '#f2dcae', 0.056, 0.46) }));
  const N = 9, fr = grp(pot, 0, 0.26, 0), fresh = (c) => m(c).clone();
  const fronds = [...Array(7)].map(() => [...Array(N)].map(() => { const st = bone(fr, '#2c9a52', 0.036), lv = [-1, 1].map(() => ball(fr, '#4fd45a', 0.1, 0, 0, 0)); st.material = fresh('#2c9a52'); lv[0].material = lv[1].material = fresh('#4fd45a'); return { st, lv }; }));
  const heart = free(ball(fr, '#4a2f1c', 0.29, 0, 0.4, 0)); heart.material = fresh('#4a2f1c');
  const ash = free(grp(G)); ash.rotation.y = 0.55; const flakes = burst(ash, 11, (g, i) => bx(g, i % 3 ? '#2b2226' : '#ff8a1e', 0.075, 0.075, 0.03, 0, 0, 0).rotation.z = i, 1.0, 0.75, -0.5, PI + 0.5);
  const X0 = 0.78, X1 = -0.43, ARR = 0.29, BURN = [0.295, 0.4], B1 = [0.43, 0.485], B2 = [0.488, 0.555], GO = 0.55;
  const glow = (u) => max(0.7 * bump(u, ...B1), S(B2[0], 0.542, u) * (1 - S(0.565, 0.61, u))); // two beats of light; the second does not die down, it bursts
  const M = { G, tick(u) {
    // rides in dry and brown; the heat chars it; dark and still; two beats of light inside; it bursts open, green from the heart to the tips; walks home and dries again
    const go = clamp((u - 0.05) / (ARR - 0.05)), ride = go < 0.12 ? go * go / 0.24 : go > 0.88 ? 0.88 - (1 - go) ** 2 / 0.24 : go - 0.06, rideK = clamp(ride / 0.88), back = S(0.68, 0.9, u);
    const x = u < 0.5 ? L(X0, X1, rideK) : L(X1, X0, back), walked = x - X1;
    const burn = (u < 0.7 ? 1 : 0) * clamp((u - BURN[0]) / (BURN[1] - BURN[0])), beat = glow(u), grow = clamp((u - GO + 0.012) / 0.1), dry = S(0.905, 0.985, u);
    const open = kf(u, [[0, 0], [GO - 0.005, 0], [0.6, 1.06], [0.635, 0.97], [0.665, 1], [0.905, 1], [0.99, 0], [1, 0]]), k = clamp(open);
    const up = kf(u, [[0, 0], [GO - 0.004, 0], [0.595, 1], [0.645, 0], [1, 0]]), alive = S(GO, 0.585, u) * (1 - S(0.91, 0.97, u)), walk = env(u, 0.68, 0.71, 0.87, 0.9), land = bump(u, 0.638, 0.685);
    const belt = u < 0.5 ? L(X0, X1, rideK) - X0 : X1 - X0; // the belt carries it in, then stands still while it walks
    marks.forEach((q, i) => { q.position.x = -1.4 + 2.7 * frac(i / 9 + (belt - (u >= 0.5 ? S(0.9, 1, u) * (2.7 * 7 / 9 + X1 - X0) : 0)) / 2.7); const e = min(1, (1.35 - Math.abs(q.position.x + 0.05)) / 0.1); q.scale.x = max(0.001, e); });
    const roar = env(u, 0.24, 0.32, 0.38, 0.44), blown = env(u, GO, 0.575, 0.6, 0.72); flames.forEach((f, i) => { f.position.x = -1.4 + 0.1 * roar; f.scale.set(1 + 0.5 * roar, max(0.18, (1.1 + 0.75 * roar) * (i === 1 ? 1.15 : 0.8) * (1 - 0.8 * blown) + 0.2 * sin(u * TAU * 18 + i * 2) * (1 - 0.7 * blown)), 1); f.position.y = 0.17 + 0.21 * f.scale.y; });
    F.position.x = x; const tread = walked * PI / 0.24;
    pot.position.y = 0.3 + 0.27 * alive + 0.42 * up + 0.04 * Math.abs(sin(tread)) * walk - 0.09 * land + 0.02 * beat; pot.scale.set(1 + 0.05 * beat + 0.06 * land, 1 - 0.07 * land + 0.05 * hump(0.555, 0.61, u), 1 + 0.05 * beat + 0.06 * land);
    pot.rotation.z = 0.08 * sin(tread) * walk + 0.035 * sin(u * TAU * 11) * (1 - S(0.27, 0.3, u)) * S(0.04, 0.07, u) + 0.05 * sin(u * TAU * 40) * env(u, 0.32, 0.35, 0.38, 0.41);
    roots.forEach((r) => { const hip = world(pot, [r.x, -0.18, r.s * 0.14]), [fx, lift] = step(walked, 0.48, (r.i < 2) === (r.s > 0) ? 0 : 0.5, 0.13), ground = [L(x, X1 + fx, walk) + r.x * 1.5, 0.12 + lift * walk, r.s * 0.27], hang = [hip[0] + r.x * 0.7, hip[1] - 0.3, r.s * 0.24], tuck = [hip[0], hip[1] + 0.03, hip[2]];
      r.l.set(hip, L3(tuck, L3(ground, hang, S(0.02, 0.3, up)), S(0, 0.4, alive)), [r.x > 0 ? 1 : -1, 0, r.s], S(0, 0.3, alive)); });
    const lid = S(GO + 0.005, 0.585, u) * (1 - S(0.9, 0.955, u)), blink = 1 - 0.9 * max(hump(0.735, 0.755, u), hump(0.83, 0.85, u));
    eyes.forEach(({ o, q }) => { o.scale.set(1, max(0.02, lid * blink * (1 + 0.32 * env(u, 0.56, 0.59, 0.64, 0.69))), max(0.3, lid)); o.position.z = -0.06 * (1 - lid); q.position.x = 0.025 - 0.07 * env(u, 0.645, 0.66, 0.675, 0.69); });
    fronds.forEach((segs, a) => { const an = a / 7 * TAU + 0.05, dx = cos(an), dz = sin(an), drag = 0.04 * sin(u * TAU * 5 + a) + 0.07 * sin(tread - 1) * walk - 0.42 * hump(0.555, 0.61, u) + 0.22 * hump(0.61, 0.67, u);
      const P = (f) => { const curl = f * 3.5, cr = (0.41 + 0.035 * beat - 0.03 * burn) * (1 - 0.3 * S(0.7, 1, f)), tw = an + f * 1.3, dead = [cos(tw) * sin(curl) * cr, 0.41 - cos(curl) * cr, sin(tw) * sin(curl) * cr], live = [dx * f * 0.84, 1.0 * f - 1.0 * f * f + drag * f * f, dz * f * 0.68]; return L3(dead, live, open); };
      segs.forEach((sg, i) => { const f = (i + 0.5) / N, q0 = P(i / N), q1 = P((i + 1) / N); sg.st.set(q0, q1); const w = 0.125 * (1 - i * 0.085) * (0.55 + 0.45 * k); sg.lv.forEach((b, j) => { const sd = j ? 1 : -1; b.position.set(q1[0] - dz * sd * w * 0.8, q1[1], q1[2] + dx * sd * w * 0.8); b.scale.set(w * 11, w * 4, w * 9); });
        // heat comes from the fire's side, life from the heart outwards, thirst from the tips inwards
        const near = clamp((q1[0] + 0.42) / 0.84), char = burn * 1.7 - near * 0.7 - 0.0, life = grow * 1.75 - f * 0.75, thirst = clamp(dry * 1.6 - (1 - f) * 0.6), A = sg.lv[0].material, B = sg.st.material;
        if (u < 0.5 || life <= 0) { dye(A, [[0, '#a8743c'], [0.3, '#ff9a2e'], [0.55, '#ff5a1e'], [1, '#3a2c30']], char); dye(B, [[0, '#7a4e2a'], [0.3, '#ff7a1e'], [0.55, '#a8301a'], [1, '#241b20']], char); }
        else { const c = thirst > 0 ? [[0, '#4fd45a'], [1, '#a8743c']] : [[0, '#3a2c30'], [0.35, '#f4ffc0'], [0.6, '#b8ff7a'], [1, '#4fd45a']], e = thirst > 0 ? [[0, '#2c9a52'], [1, '#7a4e2a']] : [[0, '#241b20'], [0.35, '#e8ffa0'], [0.6, '#6fe070'], [1, '#2c9a52']]; dye(A, c, thirst > 0 ? thirst : life); dye(B, e, thirst > 0 ? thirst : life); }
        const hot = clamp(1 - Math.abs(char - 0.42) / 0.4) * (u < 0.5 ? 1 : 0), lit = clamp(1 - Math.abs(life - 0.45) / 0.45) * (u > 0.5 && grow < 1 ? 1 : 0); for (const q of [A, B]) q.emissive.set(u < 0.5 && hot > 0 ? '#ff5a10' : '#8dff5a').multiplyScalar(max(0.55 * hot, 0.5 * lit, 0.3 * beat * (1 - S(0.2, 1, grow)) * (1 - 0.4 * f))); }); });
    heart.scale.setScalar(max(0.001, (1 + 0.12 * beat) * (1 - S(GO - 0.004, 0.572, u) * (1 - S(0.915, 0.98, u))))); heart.visible = heart.scale.x > 0.03; const cold = u > 0.7 ? 0 : burn; heart.material.color.copy(C1.set('#4a2f1c')).lerp(C2.set('#1c1518'), cold).lerp(C2.set('#c8ff6a'), clamp(beat * 1.5)); heart.material.emissive.set('#8dff3a').multiplyScalar(0.9 * beat);
    ash.position.set(X1, 1.0, 0.3); flakes((u - GO) / 0.15);
  }, post(c, u) {
    const y = pot.position.y + 0.55, at = seen([pot.position.x + F.position.x, y, 0], FH, FY), r = (u - GO) / 0.12;
    const b = glow(u); if (b > 0.04) c = ringOf(c, at, 0, 11 + 16 * b, '#a6ff5e', 0.75 * b);
    if (r > 0 && r < 1) { const R = 14 + 27 * (1 - (1 - r) ** 2); c = ringOf(c, seen([F.position.x, 1.12, 0], FH, FY), R - 5 * (1 - r) - 1, R, '#c8ff7a', 2.2 * (1 - r / 0.75)); }
    return c;
  } }; return M;
}
sketch('fern-runtime--grand', fern, FH, FY, 0, 8);

// ================= the beetle whose back is a chip with a glass window
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const mark = (p, x, y, z = 0.6) => { const g = free(grp(p, x, y, z)); g.rotation.x = -0.32; return g; }; // holds a symbol, turned to the eye
function eye(p, at, r) { const e = grp(p, ...at); ball(e, '#f4f6ff', r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.5, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look(x, y, open = 1) { q.position.set(x * r * 0.45, y * r * 0.45, r * 0.52); e.scale.y = max(0.1, open); } }; }
const GL = { 0: '###|#.#|#.#|#.#|###', 1: '.#.|##.|.#.|.#.|###' };
function text(p, s, c, px, x, y, z) { const g = free(grp(p, x, y, z)), rows = [...s].map((ch) => GL[ch].split('|')), w = rows.reduce((n, r) => n + r[0].length + 1, -1); let at = -w / 2; for (const r of rows) { r.forEach((line, j) => [...line].forEach((q, i) => { if (q === '#') bx(g, c, px * 1.04, px * 1.04, 0.02, (at + i + 0.5) * px, (2 - j) * px, 0); })); at += r[0].length + 1; } return g; }
const BH = 1.42, BY = 1.19, UV = ['#0b0a1c', '#33208c', '#7a45f0', '#c79bff', '#fbeaff'].map(rgb);
function beetle() {
  const G = new THREE.Group(), R = grp(G), DK = '#2d3a44', DK2 = '#1c262e', AG = '#cfd8e2', GN = '#2c7a4c', GN2 = '#8fe0a8'; R.rotation.y = 0.55;
  const B = grp(R), body = grp(B, 0, 0.5, 0);
  bx(body, DK, 1.36, 0.3, 0.96, 0, 0, 0); bx(body, DK2, 1.38, 0.06, 0.98, 0, 0, 0);
  const RR = 0.5, top = 0.13;
  const dome = add(body, new THREE.SphereGeometry(RR, 32, 14, 0, TAU, 0, PI / 2), '#bfe8d8', -0.06, top, 0); dome.material = dome.material.clone(); dome.scale.y = 0.95;
  const rim = add(body, new THREE.TorusGeometry(RR, 0.05, 8, 40), '#e0b84a', -0.06, top + 0.03, 0); rim.rotation.x = PI / 2;
  const cells = []; // every little square of the three digits, so that each can leave on its own
  [['1', -40, 36], ['0', 0, 36], ['1', 40, 36]].forEach(([ch, az, el], i) => {
    const a = az * PI / 180, e = el * PI / 180, n = V(sin(a) * cos(e), sin(e), cos(a) * cos(e)), g = free(grp(body, -0.06 + n.x * RR, top + n.y * RR * 0.95, n.z * RR));
    g.rotation.order = 'YXZ'; g.rotation.set(-e, a, 0); const t = text(g, ch, '#10402c', 0.07, 0, 0, 0.012);
    for (const q of t.children) { const j = cells.length, fly = free(grp(R)); q.material = q.material.clone(); const bit = bx(fly, '#f3d9ff', 0.075, 0.075, 0.03, 0, 0, 0); bit.material = new THREE.MeshBasicMaterial({ color: '#f6e2ff' }); cells.push({ q, fly, from: q.position.clone(), go: 0.285 + i * 0.045 + 0.05 * rnd(j, 3) + 0.018 * (q.position.y < 0 ? 1 : 0), sway: rnd(j, 7) - 0.5, aim: V(-0.06 + (rnd(j, 11) < 0.5 ? -1 : 1) * (0.52 + 0.42 * rnd(j, 13)), 1.42 + 0.75 * rnd(j, 17), 0.25) }); }
  });
  const head = grp(body, 0.78, 0.02, 0.1); ball(head, GN, 0.25, 0, 0, 0);
  const eyes = [eye(head, [-0.03, 0.07, 0.23], 0.1), eye(head, [0.17, 0.07, 0.17], 0.09)]; eyes[1].e.rotation.y = 0.7;
  const horns = [-1, 1].map((s) => { const g = grp(head, 0.04, 0.2, s * 0.08); tube(g, GN2, [[0, 0, 0], [0.08, 0.18, s * 0.04], [0.23, 0.22, s * 0.07]], 0.026); ball(g, GN2, 0.055, 0.23, 0.22, s * 0.07); return g; });
  const legs = [-0.5, -0.17, 0.17, 0.5].flatMap((x, i) => [1, -1].map((s) => { const g = grp(body, x, -0.02, s * 0.46); bx(g, AG, 0.1, 0.06, 0.18, 0, 0, s * 0.08); bx(g, AG, 0.1, 0.44, 0.06, 0, -0.2, s * 0.15); return { g, ph: i + (s > 0 ? 0 : 1) }; }));
  const SY = 1.78, sh = mark(R, -0.06, SY, 0.2), su = sun(sh, '#ffd23e', 0.9);
  const st = free(grp(R)); add(st, new THREE.CylinderGeometry(0.58, 0.58, 0.5, 28, 1, true), '#b5533c', 0, 0.25, 0); add(st, new THREE.CylinderGeometry(0.6, 0.58, 0.08, 28), '#d9775a', 0, 0.54, 0); rod(st, '#e0b070', [0, 0.56, 0], [0, 0.78, 0], 0.09); ball(st, '#e0b070', 0.17, 0, 0.86, 0, 1.1, 0.8, 1.1); text(st, '101', '#ffe9c8', 0.07, 0, 0.27, 0.59);
  const sunAt = seen([-0.06, SY, 0.2], BH, BY, 0), lid = seen([-0.06, 1.12, 0], BH, BY, 0)[1], foot = seen([0, -0.1, 0.6], BH, BY, 0)[1];
  const lamp = (u) => S(0.17, 0.27, u) * (1 - S(0.535, 0.6, u));
  return { G, tick(u) {
    const shine = lamp(u), hit = bump(u, 0.735, 0.785), step_ = env(u, 0.88, 0.9, 0.97, 0.99) + env(u, 0.01, 0.03, 0.09, 0.11), hum = env(u, 0.25, 0.3, 0.5, 0.56);
    B.position.x = 0.02 * sin(u * TAU); body.position.y = 0.5 - 0.07 * hit + 0.02 * step_ * Math.abs(sin(u * TAU * 12)) - 0.03 * hum;
    body.scale.set(1 + 0.03 * hit, 1 - 0.06 * hit, 1);
    legs.forEach(({ g, ph }) => { g.rotation.z = 0.2 * step_ * sin(u * TAU * 12 + ph * PI); g.scale.y = 1 - 0.07 * hum; });
    show(su, pop(0.08, 0.6, u, 0.05) * (1 + 0.1 * shine)); su.rotation.z = u * TAU / 2;
    dome.material.color.copy(C1.set('#bfe8d8')).lerp(C2.set('#b9c4dc'), shine); dome.material.emissive.set('#ffffff').multiplyScalar(shine * 0.08);
    // the light shakes every square of the digits loose; each glows and rises to the sun, and only the stamp puts new ones in
    G.updateMatrixWorld(true);
    cells.forEach(({ q, fly, from, go, sway, aim }) => { const k = clamp((u - go) / 0.15), back = u > 0.76; q.visible = back || k <= 0; q.material.color.copy(C1.set('#10402c')).lerp(C2.set('#e8b8ff'), back ? 0 : S(go - 0.03, go, u));
      const on = k > 0 && k < 1 && !back; fly.visible = on; if (!on) return; const a = R.worldToLocal(q.parent.localToWorld(from.clone())), e = k * k * (1.6 - 0.6 * k); fly.position.lerpVectors(a, aim, e); fly.position.x += 0.12 * sin(k * 9 + sway * 9) * k; fly.position.y += 0.12 * sin(PI * k); fly.position.z += 0.3 * sin(PI * k); fly.rotation.z = 3 * sway * k; fly.scale.setScalar(max(0.09, 1.15 - 1.0 * S(0.6, 1, k))); });
    const down = S(0.7, 0.745, u) - S(0.785, 0.86, u); show(st, pop(0.64, 0.91, u, 0.04)); st.position.set(-0.06 + B.position.x, L(1.42, 0.655, down) - 0.07 * hit * down, 0);
    const up = max(env(u, 0.1, 0.16, 0.21, 0.26), env(u, 0.66, 0.69, 0.72, 0.735)), miss = env(u, 0.575, 0.6, 0.645, 0.67), shut = max(0.9 * env(u, 0.2, 0.25, 0.55, 0.585), 0.9 * env(u, 0.72, 0.735, 0.79, 0.81)), blink = max(hump(0.04, 0.065, u), hump(0.93, 0.955, u));
    head.rotation.z = 0.12 * up + 0.14 * miss + 0.1 * hum; horns.forEach((g, i) => { g.rotation.z = 0.5 * hum - 0.25 * hit + 0.1 * sin(u * TAU * 6 + i) * (1 - hum); });
    eyes.forEach((e) => e.look(-0.4 * up - 1.1 * miss, 0.9 * up + 0.5 * miss, (1 - shut) * (1 - 0.88 * blink) * (1 + 0.2 * miss)));
  }, post(c, u) {
    // light we cannot see, shown as violet: down from the sun, over the whole beetle, and back up when the sun goes
    const come = S(0.16, 0.28, u), gone = S(0.535, 0.62, u), k = come * (1 - gone); if (come <= 0 || gone >= 1) return c;
    const front = L(sunAt[1] + 10, foot, come), tail = 1 - gone, [sx, sy] = sunAt, cone = rgb('#7a45f0'), glow = rgb('#b98cff');
    return paint(c, (x, y, i, s, d) => {
      if (!s[i + 3]) { const r = Math.hypot(x - sx, y - sy); if (r < 27 && bay(x, y) < 0.9 * k * (1 - r / 27) + 0.12 * k) { dot(d, i, r < 20 ? glow : cone); return; } const f = (y - sy) / (lid + 14 - sy); if (f > 0 && y < front && y < lid + 14 && Math.abs(x - sx) < 13 + 19 * f && bay(x, y) < 0.36 * k) dot(d, i, cone); return; }
      if (y < lid - 1 || (Math.hypot(x - sx, y - sy) < 21 && y < lid) || y > front) return; if (bay(x, y) > tail * 1.02) return;
      const l = clamp((s[i] * 0.3 + s[i + 1] * 0.59 + s[i + 2] * 0.11) / 255 * 1.12) * 4, a = min(3, floor(l)), q = l - a, h = y > front - 3 && come < 1 ? 1 : 0; for (let n = 0; n < 3; n++) d[i + n] = h ? UV[4][n] : UV[a][n] + (UV[a + 1][n] - UV[a][n]) * q; });
  } };
}
sketch('sun-beetle-firmware--grand', beetle, BH, BY, 0, 7);

// ================= the copy-on-write cow
const size = (o, k, x = 1, y = 1, z = 1) => { o.visible = k > 0.001; o.scale.set(max(1e-3, x * k), max(1e-3, y * k), max(1e-3, z * k)); };
function cowEye(p, x, y, z, r, dir) {
  const g = grp(p, x, y, z), l = Math.hypot(...dir), d = dir.map((v) => v / l), o = grp(g);
  ball(o, '#ffffff', r, 0, 0, 0); ball(o, INK, r * 0.6, d[0] * r * 0.62, d[1] * r * 0.62, d[2] * r * 0.62);
  const lid = bx(g, INK, r * 1.5, r * 0.3, r * 1.5, d[0] * r * 0.4, 0, d[2] * r * 0.4); lid.visible = false;
  return { shut(k) { o.scale.y = 1 - 0.88 * clamp(k); size(lid, S(0.35, 1, k)); } };
}
const HIDE = '#f4efe2', SPOT = '#1d1a24', PINK = '#f29ab0', HORN = '#f0c04a', HOT = '#ff7a1a', Y = 0.72;
function cowHead(p) { // nose along +x
  const h = grp(p), eyes = []; ball(h, HIDE, 0.23, 0, 0, 0, 1.1, 1, 1); ball(h, PINK, 0.16, 0.22, -0.08, 0, 0.9, 0.85, 1.15);
  const ears = []; for (const s of [-1, 1]) { ball(h, INK, 0.028, 0.35, -0.06, s * 0.08); ball(h, SPOT, 0.12, 0.09, 0.09, s * 0.14, 1, 1.05, 0.85); eyes.push(cowEye(h, 0.17, 0.1, s * 0.2, 0.09, [0.6, 0, s])); const e = grp(h, -0.08, 0.08, s * 0.18); ball(e, SPOT, 0.11, -0.02, -0.01, s * 0.08, 0.8, 0.55, 1.1); ears.push(e); rod(h, HORN, [-0.02, 0.17, s * 0.1], [0.03, 0.38, s * 0.19], 0.045, 0.012); }
  return { h, ears, shut: (k) => eyes.forEach((e) => e.shut(k)) };
}
function cowLeg(p, x, z) { const g = grp(p, x, -0.18, z); rod(g, HIDE, [0, 0, 0], [0, -0.45, 0], 0.085, 0.07); ball(g, SPOT, 0.085, 0, -0.47, 0, 1.1, 0.75, 1.1); return g; } // hoof on the floor at body height 0.71
const patch = (p, x, y, s, r = 0.16) => ball(p, SPOT, r, x, y, s * 0.3, 1.2, 0.9, 0.4);
function cowTail(p) { const g = grp(p); tube(g, HIDE, [[0.04, 0, 0], [-0.14, -0.03, 0.02], [-0.18, -0.3, 0.04]], 0.035); ball(g, SPOT, 0.09, -0.18, -0.36, 0.04, 0.8, 1.3, 0.8); return g; }
// one end of a cow: body, neck and head pointing s along x, two outer legs, two inner legs that only a whole cow needs
function cowHalf(G, s) {
  const g = grp(G, 0, Y, 0), body = grp(g, s * 0.3, 0, 0); ball(body, HIDE, 0.34, 0, 0, 0, 1.15, 1, 1); patch(body, s * 0.04, 0.1, 1); patch(body, s * 0.04, 0.1, -1); patch(body, -s * 0.16, -0.14, 1, 0.1);
  const neck = grp(g, s * 0.6, 0.1, 0); if (s < 0) neck.rotation.y = PI; const tilt = grp(neck); rod(tilt, HIDE, [-0.08, -0.05, 0], [0.18, 0.12, 0], 0.16, 0.13); const head = cowHead(tilt); head.h.position.set(0.28, 0.18, 0);
  const front = [-1, 1].map((k) => cowLeg(g, s * 0.52, k * 0.2)), back = [-1, 1].map((k) => cowLeg(g, s * 0.1, k * 0.2));
  const tail = cowTail(g); tail.position.set(-s * 0.08, 0.14, 0); if (s < 0) tail.rotation.y = PI;
  return { s, g, body, neck, tilt, head, front, back, tail };
}
const gait = (dist, stride, off = 0) => { const p = frac(dist / (2 * stride) + off); if (p < 0.5) return [stride / 2 - p * 2 * stride, 0]; const k = (p - 0.5) * 2; return [-stride / 2 + S(0, 1, k) * stride, sin(PI * k)]; };
const walkLegs = (legs, dist, w, stride = 0.22) => legs.forEach((l, i) => { const [x, up] = gait(dist, stride, i % 2 ? 0.5 : 0); l.rotation.z = Math.atan2(x * w, 0.47); l.position.y = -0.18 + 0.07 * up * w; });
const CH = 1.42, CY = 0.65;
function cow() {
  const Q = new THREE.Group(), G = grp(Q, 0.3, 0, 0), A = cowHalf(G, 1), B = cowHalf(G, -1);
  const taffy = add(G, new THREE.CylinderGeometry(1, 1, 1, 16), HIDE, 0, Y, 0); taffy.rotation.z = PI / 2;
  const spot = A.body.children[1], was = spot.scale.clone(); spot.material = m(SPOT).clone(); // the one patch that is written
  const flower = free(grp(G, 1.12, 0, 0.02)); rod(flower, '#4fae4a', [0, 0, 0], [0, 0.2, 0], 0.03); for (const s of [-1, 1]) ball(flower, '#4fae4a', 0.09, s * 0.09, 0.05, 0, 1.3, 0.4, 0.7);
  const bloom = grp(flower, 0, 0.25, 0); ball(bloom, HOT, 0.13, 0, 0, 0, 1, 0.9, 1); ball(bloom, '#ffd23e', 0.07, 0, 0.09, 0.03);
  const BITE = 0.2, COPY = [0.27, 0.48]; let da = 0, db = 0;
  return { G: Q, tick(u) {
    // one cow; one head bites the orange flower; one patch turns orange; from there the biting half is copied, square by square; it walks off as a cow of its own
    const split = kf(u, [[0, 0], [0.35, 0], [0.47, 1.08], [0.52, 0.96], [0.56, 1], [0.78, 1], [0.93, 0], [1, 0]]);
    da = 0.1 * split; db = 0.9 * split; A.g.position.x = da; B.g.position.x = -db; taffy.position.x = (da - db) / 2;
    const neckW = 0.3 * clamp(1 - split / 0.55); size(taffy, neckW > 0.012 ? 1 : 0); taffy.scale.set(neckW || 1e-3, split + 0.2, neckW || 1e-3);
    for (const c of [A, B]) {
      const open = S(0.08, 0.6, split); c.back.forEach((l) => { l.visible = open > 0.02; l.scale.y = 0.25 + 0.75 * open; }); size(c.tail, open);
      const w = env(u, 0.34, 0.37, 0.5, 0.55) + env(u, 0.77, 0.81, 0.9, 0.94), d = c === A ? da : -db; walkLegs(c.front, d, w); walkLegs(c.back, d, w * S(0.55, 0.95, split)); c.back.forEach((l) => { l.position.y += 0.34 * (1 - open); });
      c.body.scale.x = 1 + 0.12 * hump(0.44, 0.55, u); c.g.position.y = Y + 0.01 * sin(u * TAU * 3 + c.s); c.tail.rotation.z = 0.2 * sin(u * TAU * 4 + c.s);
    }
    A.tilt.rotation.z = kf(u, [[0, 0], [0.05, 0], [0.09, 0.14], [0.17, -1.05], [BITE + 0.01, -1.05], [0.28, 0.05], [1, 0]]) + 0.06 * sin(u * TAU * 14) * env(u, 0.44, 0.48, 0.64, 0.7);
    B.tilt.rotation.z = kf(u, [[0, 0], [0.42, 0], [0.5, 0.3], [0.64, 0.15], [0.74, 0], [1, 0]]);
    B.neck.rotation.y = PI + 0.9 * env(u, 0.45, 0.52, 0.7, 0.78); // the other one looks round
    A.head.shut(max(hump(0.03, 0.055, u), hump(0.88, 0.91, u), 0.7 * env(u, 0.46, 0.49, 0.62, 0.68))); B.head.shut(max(hump(0.03, 0.055, u), hump(0.6, 0.63, u), hump(0.94, 0.965, u)));
    [A, B].forEach((c) => c.head.ears.forEach((e, i) => { e.rotation.x = 0.17 * sin(u * TAU * 5 + i * 2 + c.s) + (i ? 1 : -1) * 0.4 * hump(0.42, 0.6, u); }));
    const wrote = env(u, 0.235, 0.275, 0.68, 0.77); spot.material.color.copy(C1.set(SPOT)).lerp(C2.set(HOT), wrote); spot.scale.copy(was).multiplyScalar(1 + 0.5 * wrote + 0.35 * bump(u, 0.235, 0.33));
    size(bloom, 1 - S(BITE - 0.02, BITE + 0.015, u) + S(0.89, 0.99, u));
  }, post(c, u) {
    const p = (u - COPY[0]) / (COPY[1] - COPY[0]); if (p <= 0 || p >= 1) return c;
    const from = seen([0.3 + 0.34 + da, Y + 0.1, 0.3], CH, CY), seam = seen([0.3 + (da - db) / 2, Y, 0], CH, CY)[0], Z = 8, bloomAt = seen([0.3 + 1.12, 0.1, 0.02], CH, CY), ink = rgb('#8a3a08'), hot = rgb('#ffb84a'), pale = rgb('#fff3cf');
    const ox = Math.round(from[0]) - Z / 2, oy = Math.round(from[1]) - Z / 2;
    return paint(c, (x, y, i, s, d) => { if (!s[i + 3] || x < seam || (Math.abs(x - bloomAt[0]) < 11 && y > bloomAt[1] - 9) || s[i] + s[i + 1] + s[i + 2] < 42) return; const tx = floor((x - ox) / Z), ty = floor((y - oy) / Z), t = Math.hypot(tx, ty) * Z / 62, k = (p - t * 0.42 - 0.07 * rnd(tx, ty)) / 0.5; if (k <= 0 || k >= 1) return; const lx = x - ox - tx * Z, ly = y - oy - ty * Z, e = lx === 0 || ly === 0; if (k < 0.75) dot(d, i, e ? ink : k < 0.22 ? pale : hot); else if (e) dot(d, i, hot); });
  } };
}
sketch('cow-kernel-mm--grand', cow, CH, CY, 0, 7);
