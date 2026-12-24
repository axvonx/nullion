// Set g4: two Legendary critters, grander. The moth from f6, the tick from f7; each keeps its quick beat, and its legend comes on top.
// In a stage x is the picture's left to right, y is up and +z looks at you. Times in the ticks are seconds.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, sketch, W, H } from '../lib/kit.js';
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k;
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t));
const bump = (t, a, b) => sin(PI * S(a, b, t)) ** 2;
/** eased key frames [[t, value], ...] */
const kf = (t, k) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], t)); return k[k.length - 1][1]; };
const blink = (t, ...at) => 1 - 0.88 * max(0, ...at.map((a) => 1 - Math.abs(t - a) / 0.15));
const free = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const shape = (p, c, pts, depth, x = 0, y = 0, z = 0) => add(p, new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false }), c, x, y, z);

// ---- light: parts in one plain colour, which the picture effects below can find again
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const plain = (c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });
/** a plain colour that can be see-through by dither: set k (1 = solid, 0 = gone) */
function sheer(c) { const o = plain(c), k = { value: 1 }; o.onBeforeCompile = (s) => { s.uniforms.uK = k; s.fragmentShader = 'uniform float uK;\n' + s.fragmentShader.replace('void main() {', `void main() { ivec2 q = ivec2(gl_FragCoord.xy) & 3; int b = q.y * 4 + q.x; float B[16] = float[16](${B4.map((v) => v + '.0').join()}); if ((B[b] + 0.5) / 16.0 >= uK) discard;`); }; o.userData.k = k; return o; }
const near = (d, i, c) => Math.abs(d[i] - c[0]) < 4 && Math.abs(d[i + 1] - c[1]) < 4 && Math.abs(d[i + 2] - c[2]) < 4;
/** redraws the picture point by point: f(d, i, x, y, s, at) changes d; s is the picture as it was */
const paint = (c, f) => { const g = c.getContext('2d'), im = g.getImageData(0, 0, W, H), s = im.data.slice(); f(im.data, s); const o = document.createElement('canvas'); o.width = W; o.height = H; o.getContext('2d').putImageData(im, 0, 0); return o; };

// ================= the moth in the logbook: it tugs, the tape holds; then its light leaves without it, and goes everywhere
const GOLD = '#ffd75e', GOLD2 = '#fff3c0', GOLD3 = '#c07a1c', GOLD4 = '#eda52e', KG = [GOLD, GOLD2, GOLD3, GOLD4].map(rgb);
/** the moth's upper body, which can flap; q = its colours */
function mothBody(p, q, low) {
  const flat = (g, c, s, pts, y) => { const o = shape(g, c, pts.map(([x, z]) => [s * x, z]), 0.035, 0, y, 0); o.rotation.x = PI / 2; return o; };
  ball(p, q.a, 0.19, 0, 0, -0.08, 0.95, 0.8, 1.95); ball(p, q.c, 0.21, 0, 0.03, 0.29);
  const eyes = [-1, 1].map((s) => { const e = grp(p, s * 0.115, 0.2, 0.33), r = 0.105; e.rotation.x = -PI / 2; ball(e, q.w, r, 0, 0, 0, 1, 1, 0.7); const u = ball(e, q.i, r * 0.55, 0, 0, r * 0.5, 1, 1, 0.7); return { e, look(dx, dy, open = 1) { u.position.set(dx * r * 0.5, dy * r * 0.5, r * 0.5); e.scale.y = open; } }; });
  for (const s of [-1, 1]) { tube(p, q.b, [[s * 0.07, 0.07, 0.42], [s * 0.15, 0.09, 0.6], [s * 0.3, 0.09, 0.7]], 0.028); for (const [x, z] of [[0.13, 0.56], [0.2, 0.64], [0.27, 0.69]]) rod(p, q.b, [s * (x - 0.07), 0.09, z + 0.035], [s * (x + 0.07), 0.09, z - 0.035], 0.022); }
  const wings = [-1, 1].map((s) => { const g = grp(p, s * 0.1, 0.05, 0.05); flat(g, q.a, s, [[0, 0.2], [0.42, 0.44], [0.68, 0.36], [0.66, 0.08], [0.36, 0], [0, 0]], 0.02); ball(g, q.c, 0.085, s * 0.46, 0.035, 0.22, 1.1, 0.25, 1.1); return { g, s }; });
  const hind = low ? [-1, 1].map((s) => { const g = grp(p, s * 0.02, 0.0, 0); flat(g, q.h, s, [[0, 0.02], [0.52, 0.02], [0.66, -0.26], [0.4, -0.5], [0.04, -0.3]], 0.01); return { g, s }; }) : [];
  return { eyes, wings, hind, flat };
}
function moth() {
  const Root = new THREE.Group(), G = grp(Root), SEC = 5.6; G.rotation.y = 0.55;
  const BR = '#c99a45', BR2 = '#8a6428', PB = '#ecd9a6', PAGE = '#cdd8f2', INKB = '#3b4a8c';
  const K = grp(G, 0, 0.03, 0.35); K.rotation.x = -0.42; // the page leans back on a stand
  bx(K, '#7b2f3c', 2.12, 1.74, 0.08, 0, 0.87, -0.06); bx(K, PAGE, 2.0, 1.62, 0.06, 0.02, 0.87, 0.0);
  rod(K, '#5a6277', [0, 1.2, -0.08], [0, 0.42, -1.0], 0.05);
  for (let i = 0; i < 6; i++) { const y = 0.22 + i * 0.26, r = add(K, new THREE.TorusGeometry(0.085, 0.024, 6, 16), '#c7cede', -0.99, y, 0.0); r.rotation.x = PI / 2; }
  for (let i = 0; i < 6; i++) bx(K, '#93a8dc', 1.74, 0.018, 0.01, 0.06, 0.2 + i * 0.22, 0.034);
  for (const x of [-0.8, -0.5]) { add(K, new THREE.TorusGeometry(0.058, 0.021, 6, 18), INKB, x, 1.54, 0.04); tube(K, INKB, [[x + 0.058, 1.55, 0.04], [x + 0.055, 1.46, 0.04], [x + 0.0, 1.39, 0.04]], 0.021); }
  rod(K, INKB, [-0.7, 1.38, 0.04], [-0.6, 1.61, 0.04], 0.02);
  tube(K, INKB, Array.from({ length: 19 }, (_, i) => [-0.8 + i * 0.05, 0.2 + (i % 2 ? 0.04 : -0.025), 0.04]), 0.017);
  const body = grp(K), CYY = 0.8, basis = new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0));
  const still = grp(K, 0.14, CYY, 0.05); still.quaternion.setFromRotationMatrix(basis);
  const tilt = grp(body); tilt.quaternion.setFromRotationMatrix(basis);
  const { eyes, wings, flat } = mothBody(tilt, { a: BR, b: BR2, c: PB, w: '#f4f6ff', i: INK });
  for (const s of [-1, 1]) flat(still, BR2, s, [[0, 0.02], [0.52, 0.02], [0.66, -0.26], [0.4, -0.5], [0.04, -0.3]], 0.05); // the hind wings lie flat on the page, under the tape
  const geo = new THREE.PlaneGeometry(1.34, 0.25, 32, 1), tape = add(K, geo, '#fdfbe8', 0.14, 0.63, 0); tape.rotation.z = 0.07; tape.material = tape.material.clone(); tape.material.transparent = true; tape.material.opacity = 0.8;
  const P = geo.attributes.position;
  // its light: the same moth, whole, in gold
  const lit = [GOLD, GOLD2, GOLD3, GOLD4].map(sheer), swap = { [BR]: lit[0], [BR2]: lit[3], [PB]: lit[1], [INK]: lit[2] };
  const light = free(grp(K)), lt = grp(light); lt.quaternion.setFromRotationMatrix(basis); const LB = mothBody(lt, { a: BR, b: BR, h: BR2, c: PB, w: PB, i: INK }, true);
  const names = new Map(); light.traverse((o) => { if (o.isMesh) names.set(o, swap['#' + o.material.color.getHexString()]); }); names.forEach((v, o) => { if (!v) throw new Error('a part of the light has no gold'); o.material = v; });
  // and the small ones it turns into
  const small = Array.from({ length: 9 }, (_, i) => { const g = free(grp(K)), wg = [-1, 1].map((s) => { const w = grp(g), o = shape(w, INK, [[0, 0.06], [s * 0.17, 0.17], [s * 0.2, 0.03], [s * 0.1, 0], [s * 0.15, -0.12], [0, -0.07]], 0.02); o.material = plain(i % 2 ? GOLD : GOLD2); return { w, s }; }); const b = ball(g, INK, 0.05, 0, 0, 0.02, 0.8, 1.7, 0.8); b.material = plain(GOLD2); const a = PI * (0.5 + (i - 4) / 4.5 * 0.99) + 0.05; return { g, wg, a, d: (i * 5 % 9) / 9 }; });
  let glow = 0, wide = 0;
  return { G: Root, tick(u) {
    const t = u * SEC, pull = env(t, 0.05, 0.3, 1.1, 1.4), flap = 0.5 - 0.5 * cos(TAU * u * 34);
    body.position.set(0.14 + 0.015 * pull * sin(TAU * u * 28), CYY + 0.055 * pull, 0.2 + 0.05 * pull); body.rotation.z = 0.09 * pull * sin(TAU * u * 14);
    wings.forEach(({ g, s }) => { g.rotation.z = s * (0.04 + pull * flap * 1.3 + 0.1 * bump(t, 1.35, 1.8)); });
    for (let i = 0; i < P.count; i++) { const x = Math.abs(P.getX(i)); P.setZ(i, L(0.4 + 0.05 * pull, 0.125, S(0.13, 0.4, x)) - 0.075 * S(0.5, 0.66, x)); } P.needsUpdate = true; geo.computeVertexNormals();
    // worn out, it shuts its eyes; when they open again it looks up after the light, then at you
    const shut = env(t, 1.45, 1.7, 3.05, 3.3), up = env(t, 3.0, 3.1, 4.35, 4.6);
    eyes.forEach((e) => e.look(0, L(L(-0.1, 0.8, pull), 1, up), min(blink(t, 4.95), 1 - 0.3 * env(t, 1.3, 1.45, 3.1, 3.3) - 0.12 * env(t, 4.5, 4.7, 5.3, 5.6), 1 - 0.9 * shut)));
    // the light leaves: it wakes inside the moth, folds its wings, opens them wide in front of the page, beats twice, and comes apart into small ones
    const on = S(1.55, 2.05, t), go = S(1.95, 2.75, t), gone = S(3.35, 3.85, t), k = on * (1 - gone);
    light.visible = k > 0.03; lit.forEach((q) => { q.userData.k.value = k; }); glow = env(t, 1.6, 2.5, 3.6, 4.95); wide = env(t, 2.0, 2.6, 3.35, 3.7);
    light.position.set(L(0.14, 0.02, go), L(CYY, 0.9, go) + 0.05 * sin((t - 2.75) * 5) * S(2.7, 2.9, t), L(0.24, 0.95, go)); light.scale.setScalar(L(1, 1.32, go) + 0.1 * gone);
    const beat = kf(t, [[1.95, 0.04], [2.3, 1.15], [2.7, -0.05], [2.93, 1.0], [3.2, -0.05], [3.42, 0.95], [3.8, 0]]);
    LB.wings.forEach(({ g, s }) => { g.rotation.z = s * beat; }); LB.hind.forEach(({ g, s }) => { g.rotation.z = s * beat * 0.75; }); LB.eyes.forEach((e) => e.look(0, 0.3, 1));
    small.forEach(({ g, wg, a, d }, i) => { const v = (t - 3.35 - 0.25 * d) / 1.25, e = 1 - (1 - min(1, max(0, v))) ** 1.7, r = 0.35 + 0.95 * e, sw = 0.09 * sin(v * 9 + i * 2); size(g, S(0, 0.18, v) * (1 - S(0.7, 1.1, v)) * 1.15); if (v > 1) g.visible = false;
      g.position.set(0.02 + cos(a) * r * 1.02 - sin(a) * sw, 0.9 + sin(a) * r * 0.76 + cos(a) * sw, 0.95 - 0.1 * e); g.rotation.z = (a - PI / 2) * 0.6 + sw * 2; wg.forEach(({ w, s }) => { w.rotation.y = -s * (0.2 + 0.95 * (0.5 - 0.5 * cos(v * TAU * 5.5 + i))); }); });
  }, post(c) {
    if (glow <= 0.01) return c;
    return paint(c, (d, s) => { // evening falls on the page, but for a pool of gold round the light; the light itself has no dark edge
      const cx = 75, cy = 56, g = new Uint8Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (s[i + 3] && KG.some((k) => near(s, i, k))) { g[y * W + x] = 1; } }
      const rim = rgb(GOLD3), R = 4; // how near the gold is
      const by = (x, y) => { let m = 99; for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) if (x + a >= 0 && y + b >= 0 && x + a < W && y + b < H && g[(y + b) * W + x + a]) m = min(m, Math.hypot(a, b)); return m; };
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const j = y * W + x, i = j * 4; if (g[j]) continue; const m = by(x, y); if (m <= R && bay(x, y) < 0.95 * wide * (1 - m / (R + 1))) { d[i] = rim[0]; d[i + 1] = rim[1]; d[i + 2] = rim[2]; d[i + 3] = 255; continue; } if (!s[i + 3]) continue;
        const ink = near(s, i, [7, 8, 14]); if (ink) { let body = 0, gold = 0; for (const q of [j - 1, j + 1, j - W, j + W]) { if (g[q]) gold = 1; else if (s[q * 4 + 3] && !near(s, q * 4, [7, 8, 14])) body = 1; } if (gold && !body) { d[i + 3] = 0; continue; } }
        const r = Math.hypot(x - cx, (y - cy) * 1.15), p = max(0, 1 - r / (62 * glow + 1)), lv = floor(p * 3 + bay(x, y)) / 3, dk = 0.5 * glow * (1 - lv);
        d[i] = min(255, s[i] * (1 - dk) * (1 + 0.12 * glow * lv)); d[i + 1] = s[i + 1] * (1 - dk) * (1 - 0.04 * glow * lv); d[i + 2] = s[i + 2] * (1 - dk * 0.75) * (1 - 0.38 * glow * lv); }
    });
  } };
}
sketch('relay-moth-drivers--grand', moth, 1.27, 0.89, 0, 5.6);

// ================= the tick on the start-up chip: the brush cleans the whole board, the lights go out, and at the next start it is everywhere again
const EYE = '#ffe14a', VEIN = '#ff4058', LED = '#7dffa0', KN = [EYE, VEIN, LED].map(rgb), KV = rgb(VEIN);
function chipTick() {
  const SEC = 5.7, G = new THREE.Group(), AG = '#d5dae8', RD = '#d42a48', RD2 = '#8c1433';
  bx(G, '#1d3b2a', 3.1, 2.56, 0.08, 0, -0.08, -0.1); for (const x of [-1.42, 1.42]) for (const y of [-1.23, 1.07]) ball(G, '#3f7a55', 0.07, x, y, -0.05);
  const B = grp(G, 0, -0.14, 0); B.scale.setScalar(1.12); bx(B, '#2a2f3f', 1.2, 1.2, 0.1, 0, 0, -0.01);
  const chip = add(B, new THREE.CylinderGeometry(0.66, 0.8, 0.36, 4), '#e8dcc0', 0, 0, 0.21); chip.rotation.set(PI / 2, PI / 4, 0);
  for (const s of [-1, 1]) for (const y of [-0.34, 0, 0.34]) { rod(B, AG, [s * 0.48, y, 0.2], [s * 0.82, y, 0.2], 0.07); ball(B, AG, 0.071, s * 0.82, y, 0.2); rod(B, AG, [s * 0.82, y, 0.2], [s * 0.82, y, -0.05], 0.07); ball(B, '#aab2c4', 0.13, s * 0.82, y, -0.05, 1, 1, 0.6); }
  // the board's copper lines, out from the chip to a small lamp each; red can run along them
  const PATHS = []; for (const s of [-1, 1]) { PATHS.push([[s * 0.98, 0.24], [s * 1.08, 0.24], [s * 1.24, 0.42], [s * 1.24, 0.8]], [[s * 0.98, -0.14], [s * 1.36, -0.14]], [[s * 0.98, -0.52], [s * 1.08, -0.52], [s * 1.24, -0.7], [s * 1.24, -1.02]], [[s * 0.47, 0.5], [s * 0.47, 0.72], [s * 0.72, 0.98]], [[s * 0.47, -0.8], [s * 0.47, -0.98], [s * 0.66, -1.17]]); }
  const veinM = plain(VEIN), lines = PATHS.map((pts) => { const seg = []; let len = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]); const o = bx(G, '#4c8a62', l + 0.05, 0.06, 0.03, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.05); o.rotation.z = an; const v = free(bx(G, RD, 1, 0.095, 0.05, 0, 0, -0.04)); v.material = veinM; v.rotation.z = an; seg.push({ a, b, l, at: len, v }); len += l; }
    const end = pts[pts.length - 1], lamp = ball(G, INK, 0.105, end[0], end[1], -0.02, 1, 1, 0.8); lamp.material = plain(LED); return { seg, len, lamp, x: end[0] }; });
  const strips = [-1, 1].flatMap((s) => [0.34, 0, -0.34].map((y) => { const v = free(bx(B, RD, 1, 0.075, 0.04, 0, y, 0.262)); v.material = veinM; return { v, s }; })); // and over the chip's legs on the way
  const run = (ln, k) => { const far = k * ln.len; for (const { a, b, l, at, v } of ln.seg) { const q = min(1, max(0, (far - at) / l)); v.visible = q > 0.02; v.scale.x = max(0.01, q * l + 0.05); v.position.set(L(a[0], b[0], q / 2), L(a[1], b[1], q / 2), -0.04); } };
  // the intruder: a fat red tick with its four claws hooked over the chip's edges
  const T0 = grp(B), claw = m(RD2).clone(), C1 = new THREE.Color(RD2), C2 = new THREE.Color(VEIN);
  for (const s of [-1, 1]) for (const t of [-1, 1]) { tube(T0, RD2, [[s * 0.2, t * 0.2, 0.46], [s * 0.36, t * 0.46, 0.54], [s * 0.43, t * 0.6, 0.38], [s * 0.42, t * 0.62, 0.16]], 0.075).material = claw; ball(T0, RD2, 0.085, s * 0.36, t * 0.46, 0.54).material = claw; ball(T0, INK, 0.075, s * 0.42, t * 0.62, 0.15, 0.9, 0.9, 1.5); }
  const T = grp(T0, 0, 0, 0.36); ball(T, RD, 0.42, 0, 0, 0.04, 1.08, 1, 0.7);
  const face = grp(T, 0, 0, 0.27), eyes = [-1, 1].map((s) => { const q = grp(face, s * 0.165, 0.09, 0), w = ball(q, INK, 0.13, 0, 0, 0, 1, 1, 0.5); w.material = plain(EYE); const pu = ball(q, INK, 0.06, 0, 0, 0.055, 0.7, 1.25, 0.4), br = bx(face, RD2, 0.3, 0.09, 0.09, s * 0.165, 0.22, 0.045); br.rotation.z = s * 0.45; return { q, pu, br, s }; });
  const mouth = grp(face, 0, -0.16, 0.0); ball(mouth, INK, 0.2, 0, 0, -0.02, 1.1, 0.5, 0.35); for (const x of [-0.11, 0, 0.11]) add(mouth, new THREE.ConeGeometry(0.05, 0.1, 4), '#ffffff', x, 0.015, 0.06).rotation.z = PI;
  // a yellow rubber glove with a scrubbing brush
  const HD = free(grp(G)), PK = '#ffd23e', PK2 = '#d99a1e';
  const br = grp(HD); br.rotation.x = 0.4; bx(br, '#3f86d8', 0.86, 0.17, 0.3, 0, 0, 0); for (let i = 0; i < 8; i++) for (const z of [-0.08, 0.08]) rod(br, i % 2 ? '#f4f7ff' : '#cfd6ea', [-0.36 + i * 0.103, -0.07, z], [-0.38 + i * 0.109, -0.33, z], 0.054, 0.046);
  const hand = grp(HD, 0.02, 0.2, 0.02); ball(hand, PK, 0.27, 0.06, 0.02, 0, 1.15, 0.72, 0.9); for (let i = 0; i < 4; i++) { const x = -0.22 + i * 0.145; rod(hand, PK, [x, 0.06, 0.12], [x - 0.02, -0.19, 0.24], 0.075, 0.07); ball(hand, PK, 0.071, x - 0.02, -0.19, 0.24); ball(hand, PK, 0.076, x, 0.06, 0.12); }
  rod(hand, PK, [0.18, 0.08, -0.02], [0.52, 0.34, -0.02], 0.17, 0.2); rod(hand, PK2, [0.5, 0.325, -0.02], [0.58, 0.386, -0.02], 0.25, 0.25);
  const lump = (p, k) => { const g = free(grp(p)); for (const [x, y, r] of [[-0.12, -0.02, 0.13], [0.05, 0.06, 0.16], [0.16, -0.06, 0.11], [0, -0.09, 0.12]]) ball(g, k ? '#ffffff' : '#dff3ff', r, x, y, 0, 1, 1, 0.7); return g; };
  const SUDS = [[0.68, -0.42, 0.42], [-0.68, 0.4, 0.75], [-0.66, -0.44, 1.2], [0.04, -0.6, 1.45]], suds = SUDS.map((_, i) => lump(B, i % 2));
  const OFF = new THREE.Color('#24382c'); let dark = 0, hotK = 0;
  return { G, tick(u) {
    const t = u * SEC, X = 0.9;
    // two passes right over it, and the glove goes back to its corner
    const x = kf(t, [[0.1, X], [0.85, -X], [1.05, -X], [1.8, X]]), over = max(0, 1 - Math.abs(x) / 0.6), lift = env(t, 1.75, 2.15, 5.25, 5.7), fright = env(t, 3.95, 4.1, 4.9, 5.3);
    HD.position.set(x + 0.06 * lift, 0.2 + 0.04 * sin(t * TAU * 3.4) * over + 0.32 * lift + 0.015 * fright * sin(t * TAU * 7), 1.12); HD.rotation.z = 0.16 * sin(x * 1.6) * (1 - lift) - 0.16 * fright;
    const rub = over; SUDS.forEach(([sx, sy, w], i) => { const k = S(w - 0.12, w + 0.16, t), off = S(1.8 + i * 0.05, 2.35 + i * 0.05, t), g = suds[i]; g.position.set(sx, sy - 0.16 * off, 0.42); size(g, k * (1 - off)); });
    // the red goes where the brush has been; it comes back out of the chip once the lights are out
    const back = (i) => S(3.15 + (i % 5) * 0.09, 3.95 + (i % 5) * 0.09, t);
    lines.forEach((ln, i) => { const w = 0.1 + 0.75 * (0.5 - ln.x / 3.2), k = max(1 - S(w - 0.02, w + 0.3, t), back(i)); run(ln, k); const red = k > 0.93, off = red ? 0 : env(t, 2.35, 2.75, 4.6, 4.7); ln.lamp.material.color.set(red ? VEIN : LED); if (off) ln.lamp.material.color.lerp(OFF, off); });
    strips.forEach(({ v, s }, j) => { const i = (s < 0 ? 0 : 5) + j % 3, w = 0.1 + 0.75 * (0.5 - lines[i].x / 3.2), q = max(1 - S(w + 0.1, w + 0.4, t), S(2.95, 3.2, t)); v.visible = q > 0.02; v.scale.x = max(0.01, 0.36 * q); v.position.x = s * (0.5 + 0.18 * q); });
    claw.color.copy(C1).lerp(C2, 0.85 * env(t, 2.85, 3.15, 3.95, 4.5));
    hotK = env(t, 2.85, 3.15, 3.95, 4.5); dark = env(t, 2.35, 2.6, 4.0, 4.45);
    const laugh = env(t, 4.0, 4.2, 5.1, 5.45), ha = laugh * Math.abs(sin((t - 4.0) * PI * 2.6)), swell = env(t, 3.1, 4.0, 5.1, 5.65), you = env(t, 2.0, 2.4, 5.2, 5.65);
    T.scale.set(1 + 0.08 * rub + 0.12 * swell, 1 - 0.1 * rub + 0.12 * swell, 1 - 0.18 * rub + 0.1 * swell); T.rotation.z = -0.05 * sin(t * TAU * 3.4) * rub; T.position.y = 0.035 * ha;
    const side = kf(t, [[2.6, 0], [2.75, -0.05], [2.95, -0.05], [3.1, 0]]), bl = blink(t, 2.62);
    eyes.forEach(({ q, pu, br: b }) => { pu.position.x = L(0.055 * max(-1, min(1, x * 1.6)), side, you); q.scale.y = (1 - 0.75 * rub) * bl; b.position.y = 0.22 - 0.05 * rub + 0.02 * ha; });
    mouth.scale.set(1 + 0.1 * laugh, 1 + 0.55 * ha, 1);
  }, post(c) {
    if (dark <= 0.01) return c;
    return paint(c, (d, s) => { // the power is off: everything sinks into the dark but its eyes, and the red as it spreads
      const R = 5; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (!s[i + 3] || KN.some((k) => near(s, i, k))) continue; const hot = s[i] > 85 && s[i + 1] < s[i] * 0.45 && s[i + 2] < s[i] * 0.6 ? hotK : 0;
        let n = 99; for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < W && Y < H && near(s, (Y * W + X) * 4, KV)) n = min(n, Math.hypot(a, b)); }
        const k = 1 - 0.84 * dark * (1 - 0.75 * hot), g = n < 90 && bay(x, y) < 1 - n / (R + 1) ? dark : 0; d[i] = s[i] * k + 6 * dark + 70 * g; d[i + 1] = s[i + 1] * k + 7 * dark; d[i + 2] = s[i + 2] * k + 14 * dark + 12 * g; }
    });
  } };
}
sketch('barnacle-firmware--grand', chipTick, 1.68, 0.02, 1, 5.7);
