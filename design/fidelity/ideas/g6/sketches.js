// Set g6: three Error critters. One family: they do not walk, they jump. A place is a number from 0 to 15, one step is 5 pixels, and every jump flips one bit of
// that number, so it is always 1, 2, 4 or 8 steps. Each jump leaves a rainbow copy where it was and red and cyan edges where it lands.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { fade, move, over, slices, split, mosaic, flat, halo, rainbow, hold } from '../lib/fx.js';
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), L = (a, b, k) => a + (b - a) * k;
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u)), hump = (a, b, v) => sin(PI * S(a, b, v));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.014, a + 0.014, u)), 0);
const free = (o) => { o.userData.detached = true; return o; }, size = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(max(1e-3, k)); };
const YAW = 0.55, PIT = 0.32, RT = [cos(YAW), 0, -sin(YAW)], UP = [-sin(PIT) * sin(YAW), cos(PIT), -sin(PIT) * cos(YAW)], FW = [sin(YAW) * cos(PIT), sin(PIT), cos(YAW) * cos(PIT)];

// ---- the shared fault -------------------------------------------------------------------------------------------------------
const STEP = 5, one = (a, b) => { const d = a ^ b; if (!d || d & (d - 1)) throw new Error(`jump ${a} to ${b} is not one bit`); };
// PATH = [[u, number], ...], first at u 0; checks the rule, and that the loop closes by one flip or none
const path = (P) => { P.forEach(([, n], i) => { const q = P[(i + 1) % P.length][1]; if (i < P.length - 1 || q !== n) one(n, q); }); const back = P.at(-1)[1] !== P[0][1];
  return (u) => { let i = P.findLastIndex(([t]) => u >= t - 1e-6); const was = i ? P[i - 1][1] : back ? P.at(-1)[1] : P[0][1], next = P[i + 1]?.[0] ?? (back ? 1 : 9); return { n: P[i][1], was, i, age: i || back ? u - P[i][0] : 9, left: next - u }; }; };
const colours = (c, u) => rainbow(flat(c, '#a8a8a8'), u, 1, 3);
// c drawn at number 0 -> the critter at its number, with the copy it left behind
const jolt = (c, q, secs, u, ghost = (g, age) => (age < 0.36 ? fade(colours(g, u), age < 0.12 ? 0.9 : age < 0.24 ? 0.55 : 0.25) : null), last = (v) => v) => {
  const age = q.age * secs, left = q.left * secs; let o = c; if (left < 0.09) o = slices(o, 0.9, q.i, 7, 8); else if (age < 0.07) o = slices(o, 0.7, q.i + 5, 9, 8);
  o = last(split(o, age < 0.07 ? 4 : age < 0.15 ? 3 : age < 0.24 ? 2 : 1)); const g = age < 2 && q.was !== q.n ? ghost(c, age) : null, at = move(o, q.n * STEP, 0); return g ? over(move(g, q.was * STEP, 0), at) : at; };
// the wrong colours of a spoilt picture: bands of hue over the light and shade; whites and darks keep their own, so the face stays a face
const wrongInk = (c, u) => { const a = rainbow(flat(c, '#ffffff'), u, 1, 2.5).getContext('2d').getImageData(0, 0, W, H).data; return layer((g) => { g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255; if (l < 0.27 || l > 0.8) continue; for (let n = 0; n < 3; n++) d[i + n] = a[i + n] * (0.62 + 0.5 * l); } g.putImageData(im, 0, 0); }); };
const layer = (f) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; f(g); return c; };

// ================= the heisenbug: all wrong until the glass is over it, then the nicest ladybird you ever saw
const BUG_SECS = 7.5, BUG_HALF = 1.15, BUG_CY = 0.62, PXB = 120 / 2 / BUG_HALF;
function ladybird(p) {
  const RED = '#f03a2e', DARK = '#3b3550', B = grp(p, 0, 0.2, 0), shell = grp(B, -0.06, 0.12, 0);
  ball(shell, RED, 0.4, 0, 0, 0, 1.12, 0.92, 1.02); ball(B, DARK, 0.38, -0.04, 0.02, 0, 1.08, 0.5, 0.98);
  const seam = add(shell, new THREE.TorusGeometry(0.4, 0.018, 6, 24, PI), DARK, 0, 0, 0); seam.scale.set(1.13, 0.94, 1);
  for (const [a, e] of [[0.35, 0.5], [1.25, 0.42], [2.1, 0.6], [1.35, 1.02], [-0.0, 1.0]]) for (const s of [-1, 1]) { const n = [cos(a) * cos(e), sin(e), s * sin(max(0.3, a)) * cos(e)]; const l = Math.hypot(...n), d = n.map((v) => v / l); const o = ball(shell, DARK, 0.085, d[0] * 0.435, d[1] * 0.355, d[2] * 0.395); o.scale.set(1, 1, 0.35); o.lookAt(o.position.clone().multiplyScalar(3)); }
  const H = grp(B, 0.4, 0.13, 0); ball(H, DARK, 0.215, 0, 0, 0, 0.95, 1, 1.12);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.12, 0.09, s * 0.125); ball(e, '#ffffff', 0.108, 0, 0, 0); const q = ball(e, INK, 0.06, 0.066, 0, s * 0.01); return { e, q, s }; });
  const smile = tube(H, '#ffd9a8', [[0.2, -0.05, -0.1], [0.215, -0.105, 0], [0.2, -0.05, 0.1]], 0.017), grin = grp(H, 0.17, -0.075, 0); ball(grin, '#ffffff', 0.09, 0, 0, 0, 0.7, 0.62, 1.35); for (const z of [-0.06, 0, 0.06]) bx(grin, INK, 0.02, 0.1, 0.012, 0.055, 0, z);
  const feel = [-1, 1].map((s) => { const g = grp(H, 0.04, 0.17, s * 0.1); tube(g, DARK, [[0, 0, 0], [0.05, 0.13, s * 0.05], [0.13, 0.2, s * 0.1]], 0.018); ball(g, RED, 0.04, 0.13, 0.2, s * 0.1); return g; });
  const legs = []; for (const x of [-0.27, -0.02, 0.22]) for (const s of [-1, 1]) { const g = grp(B, x, 0, s * 0.3); rod(g, DARK, [0, 0, 0], [x * 0.25, -0.02, s * 0.15], 0.035); rod(g, DARK, [x * 0.25, -0.02, s * 0.15], [x * 0.35, -0.17, s * 0.2], 0.035, 0.03); legs.push({ g, s, x }); }
  return { B, shell, H, eyes, smile, grin, feel, legs };
}
function lens() { // the ring is 29 pixels in radius; its middle is the group's middle
  const g = free(new THREE.Group()); g.rotation.set(-PIT, YAW, 0, 'YXZ'); const R = 29 / PXB, ringo = add(g, new THREE.TorusGeometry(R, 0.055, 8, 40), '#ffc84a'); const a = -0.72, d = [cos(a), sin(a)];
  rod(g, '#ffc84a', [d[0] * R, d[1] * R, 0], [d[0] * (R + 0.12), d[1] * (R + 0.12), 0], 0.05); rod(g, '#a8552e', [d[0] * (R + 0.1), d[1] * (R + 0.1), 0], [d[0] * (R + 0.36), d[1] * (R + 0.36), 0], 0.075);
  for (const [b0, b1, r] of [[2.05, 2.75, 0.8], [2.9, 3.05, 0.8]]) tube(g, '#e8f6ff', [0, 0.5, 1].map((k) => { const b = L(b0, b1, k); return [cos(b) * R * r, sin(b) * R * r, 0]; }), 0.022);
  return { g, a };
}
// where the glass is (its middle, in pixels from the picture's middle; y up)
const HOME = [33, 24], SAT = [6, -18], GONE = [-39, -18];
const glassAt = (u) => [key(u, [[0, HOME[0]], [0.25, HOME[0]], [0.33, SAT[0]], [0.53, SAT[0]], [0.6, HOME[0]], [0.7, HOME[0]], [0.77, GONE[0]], [0.88, GONE[0]], [0.905, GONE[0]], [0.97, HOME[0]], [1, HOME[0]]]),
  key(u, [[0, HOME[1]], [0.25, HOME[1]], [0.33, SAT[1]], [0.53, SAT[1]], [0.6, HOME[1]], [0.7, HOME[1]], [0.77, GONE[1]], [0.88, GONE[1]], [0.94, HOME[1]], [1, HOME[1]]]) + sin(u * TAU * 3)];
const BX = -37, bugAt = path([[0, 2], [0.07, 0], [0.13, 8], [0.19, 10], [0.24, 8], [0.65, 0], [0.745, 8], [0.785, 12], [0.95, 4], [0.985, 6]]);
const watched = (u) => { const [x, y] = glassAt(u), b = BX + bugAt(u).n * STEP; return Math.hypot(x - b, y + 17) < 27; };
export function heisenbug() {
  const G = new THREE.Group(), P = grp(G), b = ladybird(P); P.scale.setScalar(0.82); const { g: glass, a } = lens(); G.add(glass);
  const X0 = BX, place2 = (g, x, y, z) => g.position.set(...[0, 1, 2].map((i) => (RT[i] * x + UP[i] * y) / PXB + FW[i] * z + (i === 1 ? BUG_CY : 0)));
  return { G, tick(u) {
    const q = bugAt(u), px = X0 + q.n * STEP, good = watched(u), t = hold(u, 34), wild = good ? 0 : 1; P.position.set(RT[0] * px / PXB, 0, RT[2] * px / PXB);
    const [gx, gy] = glassAt(u); place2(glass, gx, gy, 1.6); glass.rotation.z = 0.05 * sin(u * TAU * 2);
    // wrong: upside down, too tall, too flat, on its nose; a new way every fifth of a second. right: sits, blinks, looks up as if nothing had been
    const way = [0, 1, 0, 2, 3, 0, 2, 1][t % 8] * wild, B = b.B; B.rotation.set(0, 0, 0); B.scale.set(1, 1, 1); B.position.set(0, 0.2, 0);
    if (way === 1) { B.rotation.z = PI; B.position.y = 0.52; } if (way === 2) { B.scale.set(0.72, 1.6, 0.8); B.position.y = 0.3; } if (way === 3) { B.rotation.z = -1.35; B.position.y = 0.66; } if (wild && way === 0) { B.scale.set(1.12, 0.86, 1.05); B.position.y = 0.19; }
    if (good) { B.scale.y = 1 + 0.03 * sin(u * TAU * 9); b.H.rotation.z = 0.12 + 0.08 * sin(u * TAU * 3); b.H.rotation.y = -0.45 * 1; } else { b.H.rotation.z = 0.1 * sin(u * TAU * 34); b.H.rotation.y = -0.45; }
    b.smile.visible = good; b.grin.visible = !good; const shut = good ? max(blink(u, 0.4, 0.5, 0.57), 0) : 0;
    b.eyes.forEach(({ e, q: pu, s }, i) => { e.scale.set(1, 1 - 0.88 * shut, 1); const w = wild ? 1 + 0.22 * ((t + i) % 2) : 1; e.scale.multiplyScalar(w); const l = wild ? [0.06, 0.03 * sin(t * 2 + i), 0.03 * cos(t * 3 + i * 2)] : [0.05, 0.045 * env(u, 0.41, 0.43, 0.48, 0.5), s * 0.01 + 0.035 * sin(u * TAU * 4)]; pu.position.set(...l); });
    b.feel.forEach((g, i) => { g.rotation.x = wild ? 0.5 * sin(u * TAU * 30 + i * 2) : 0.1 * sin(u * TAU * 5 + i); }); b.legs.forEach(({ g, s, x }, i) => { g.rotation.x = wild ? s * 0.35 * sin(u * TAU * 40 + i * 1.7) : 0; });
  }, post(c, u) {
    const q = bugAt(u), [gx, gy] = glassAt(u), cx = 75 + gx, cy = 60 - gy, rot = a + 0.05 * sin(u * TAU * 2);
    const blob = (g, r, len) => { g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); g.lineWidth = 11; g.strokeStyle = '#000'; if (len) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(rot) * len, cy - sin(rot) * len); g.stroke(); } };
    const hard = (f) => { const k = layer(f), g = k.getContext('2d'), im = g.getImageData(0, 0, W, H); for (let i = 3; i < im.data.length; i += 4) im.data[i] = im.data[i] > 127 ? 255 : 0; g.putImageData(im, 0, 0); return k; };
    const mask = hard((g) => blob(g, 33, 53)), top = layer((g) => { g.drawImage(mask, 0, 0); g.globalCompositeOperation = 'source-in'; g.drawImage(c, 0, 0); });
    let bug = layer((g) => { g.drawImage(c, 0, 0); g.globalCompositeOperation = 'destination-out'; g.drawImage(mask, 0, 0); });
    if (watched(u)) return c; // seen only where nobody looks: the glass shows the plain picture
    bug = jolt(move(wrongInk(bug, hold(u, 22) / 5.5), -q.n * STEP, 0), q, BUG_SECS, u); const hole = hard((h) => blob(h, 27, 0));
    return over(layer((g) => { g.drawImage(bug, 0, 0); g.globalCompositeOperation = 'destination-out'; g.drawImage(hole, 0, 0); }), top);
  } };
}
sketch('heisenbug-runtime', heisenbug, BUG_HALF, BUG_CY, 0, BUG_SECS, 'all');

// ================= dead beef: the ghost of the cow next door. Her patches are the word, and so is whatever she leaves behind
const FONT = { D: '110101101101110', E: '111100110100111', A: '010101111101101', B: '110101110101110', F: '111100110100100' };
const COWPX = 60 / 1.42, COW_SECS = 7, cowAt = path([[0, 0], [0.17, 8], [0.36, 9], [0.53, 1], [0.7, 5], [0.82, 4]]), DEADNOW = (u) => (u >= 0.17 && u < 0.36) || (u >= 0.53 && u < 0.7);
const words = (c, u) => { const s = c.getContext('2d').getImageData(0, 0, W, H).data, o = layer((g) => { const im = g.createImageData(W, H), T = 'DEADBEEF'; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (!s[i + 3]) continue; const X = floor(x / 8), Y = floor(y / 12), a = floor((x % 8) / 2), b = floor((y % 12) / 2); const on = a < 3 && b < 5 && FONT[T[(X + (Y % 2) * 4) % 8]][b * 3 + a] === '1'; im.data.set(on ? [168, 168, 168, 255] : [0, 0, 0, 0], i); } g.putImageData(im, 0, 0); }); return rainbow(o, u, 1, 3); };
export function deadBeef() {
  const HIDE = '#d9e6ff', SPOT = '#232038', PINK = '#ff9dbb', HORN = '#f0c04a', G = new THREE.Group(), X0 = -27, C = grp(G, RT[0] * X0 / COWPX, 0, RT[2] * X0 / COWPX), K = grp(C), R = 0.43;
  const cyl = add(K, new THREE.CylinderGeometry(R, R, 0.98, 24), HIDE, -0.02, 0, 0); cyl.rotation.z = PI / 2; ball(K, HIDE, R, -0.51, 0, 0, 0.55, 1, 1); ball(K, HIDE, R, 0.47, 0, 0, 0.55, 1, 1);
  const q = 0.066; for (const side of [0, 1]) { const g = grp(K); g.rotation.x = side * PI; ['DEAD', 'BEEF'].forEach((w, r) => [...w].forEach((ch, i) => [...FONT[ch]].forEach((v, k) => { if (v !== '1') return; const x = (i * 4 + (k % 3) - 7) * q, t = (side ? 0.04 : 0.27) + (5 - r * 6 - floor(k / 3)) * q / R; const o = bx(g, SPOT, q * 1.03, q * 1.1, 0.03, x, sin(t) * (R + 0.004), cos(t) * (R + 0.004)); o.rotation.x = -t; }))); }
  const neck = grp(K, 0.56, 0.14, 0); rod(neck, HIDE, [-0.12, -0.08, 0], [0.2, 0.18, 0], 0.22, 0.17); const H1 = grp(neck, 0.3, 0.26, 0); H1.rotation.y = -0.35;
  ball(H1, HIDE, 0.25, 0, 0, 0, 1.1, 1, 1); ball(H1, PINK, 0.175, 0.23, -0.09, 0, 0.9, 0.85, 1.15); const ears = [], eyes = [], xs = [];
  for (const s of [-1, 1]) { ball(H1, INK, 0.03, 0.375, -0.06, s * 0.08); const e = grp(H1, -0.06, 0.1, s * 0.2); ball(e, SPOT, 0.11, -0.02, -0.01, s * 0.09, 0.8, 0.55, 1.2); ears.push(e); rod(H1, HORN, [-0.02, 0.19, s * 0.1], [0.03, 0.42, s * 0.2], 0.05, 0.014);
    const o = grp(H1, 0.17, 0.1, s * 0.17); ball(o, '#ffffff', 0.105, 0, 0, 0); ball(o, INK, 0.058, 0.055, 0, s * 0.045); eyes.push(o); const x = free(grp(H1, 0.17, 0.1, s * 0.17)); ball(x, '#ffffff', 0.125, 0, 0, 0); for (const r of [-1, 1]) { const d = bx(x, INK, 0.25, 0.062, 0.03, 0, 0, 0.13); d.rotation.z = r * TAU / 8; } xs.push(x); }
  const tongue = grp(H1, 0.37, -0.16, 0.06); rod(tongue, '#ff3d5e', [-0.04, -0.02, 0], [0.09, 0.02, 0.03], 0.055); rod(tongue, '#ff3d5e', [0.08, 0.0, 0.03], [0.1, 0.17, 0.05], 0.055, 0.045); const FACE = new THREE.Quaternion().setFromEuler(new THREE.Euler(-PIT, YAW, 0, 'YXZ')), Q = new THREE.Quaternion();
  const legs = []; for (const x of [-0.42, 0.42]) for (const s of [-1, 1]) { const g = grp(K, x, -0.3, s * 0.22); rod(g, HIDE, [0, 0, 0], [0, -0.42, 0], 0.1, 0.085); ball(g, SPOT, 0.1, 0, -0.44, 0, 1.1, 0.75, 1.1); legs.push({ g, s, x }); }
  const tail = grp(K, -0.7, 0.16, 0); tube(tail, HIDE, [[0.06, 0, 0], [-0.12, -0.03, 0], [-0.17, -0.3, 0]], 0.036); ball(tail, SPOT, 0.09, -0.17, -0.36, 0, 0.8, 1.3, 0.8);
  return { G, tick(u) {
    const dead = DEADNOW(u), bob = 0.05 * sin(u * TAU * 3); K.rotation.x = dead ? PI : 0; K.position.y = (dead ? 0.62 : 0.94) + bob; K.rotation.z = dead ? 0 : 0.04 * sin(u * TAU * 3 + 1);
    eyes.forEach((e) => { e.visible = !dead; e.scale.y = 1 - 0.88 * blink(u, 0.08, 0.45, 0.9); }); xs.forEach((x) => { x.visible = dead; }); tongue.visible = dead; 
    neck.rotation.z = dead ? -0.25 : 0.1 * sin(u * TAU * 3 + 2) - 0.1; H1.rotation.z = dead ? 0.1 : 0.12 * sin(u * TAU * 6);
    legs.forEach(({ g, s, x }, i) => { g.rotation.z = dead ? Math.sign(x) * 0.22 + 0.03 * sin(u * TAU * 20 + i) : 0.16 * sin(u * TAU * 3 + i * 1.3); g.rotation.x = dead ? -s * 0.12 : 0; }); ears.forEach((e, i) => { e.rotation.x = 0.25 * sin(u * TAU * 6 + i); }); tail.rotation.z = dead ? -0.5 : 0.25 * sin(u * TAU * 6);
    G.updateMatrixWorld(true); H1.getWorldQuaternion(Q).invert(); xs.forEach((x) => x.quaternion.copy(Q).multiply(FACE)); // the crosses always face you
  }, post(c, u) { // hooves thin out into nothing, as a ghost's do
    const q = cowAt(u), thin = (v) => (DEADNOW(u) ? v : over(rows(v, 0, 77), rows(fade(v, 0.75), 77, 82), rows(fade(v, 0.5), 82, 87), rows(fade(v, 0.25), 87, H)));
    return jolt(c, q, COW_SECS, u, (g, age) => (age < 0.85 ? fade(words(c, u), age < 0.5 ? 1 : age < 0.68 ? 0.6 : 0.3) : null), thin);
  } };
}
sketch('dead-beef-kernel-mm', deadBeef, 1.42, 0.8, 0, COW_SECS, 'all');

// ================= the half-flashed dodo: an update that stopped at the waist. The top is new, the legs are old, and they no longer agree where they are
const DODO_SECS = 8, CUT = 74, topAt = path([[0, 0], [0.62, 4], [0.82, 0]]), legsAt = path([[0, 0], [0.31, 8], [0.42, 12], [0.53, 4], [0.735, 5], [0.86, 1], [0.93, 0]]);
const old = (c) => { const k = mosaic(c, 4), g = k.getContext('2d'), im = g.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255, v = l < 0.12 ? [52, 48, 46] : l < 0.42 ? [116, 108, 98] : l < 0.66 ? [158, 149, 134] : [205, 196, 176]; d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; } g.putImageData(im, 0, 0); return halo(k, '#07080e', 1, 2); };
const rows = (c, a, b) => layer((g) => g.drawImage(c, 0, a, W, b - a, 0, a, W, b - a));
const edge = (c, y, col, h = 1, wide = 0) => { const s = c.getContext('2d').getImageData(0, y, W, 1).data; let a = W, b = -1; for (let x = 0; x < W; x++) if (s[x * 4 + 3]) { a = min(a, x); b = max(b, x); } return b < 0 ? c : layer((g) => { g.drawImage(c, 0, 0); g.fillStyle = col; g.fillRect(a - wide, y, b - a + 1 + wide * 2, h); }); };
export function dodo() {
  const BLUE = '#3f9cf5', DEEP = '#2a6fc9', SKIN = '#ffe0bd', BEAK = '#ffb02e', TIP = '#e0522c', G = new THREE.Group(), X0 = -26, P = grp(G, RT[0] * X0 / 57, 0, RT[2] * X0 / 57);
  ball(P, BLUE, 0.44, -0.08, 0.66, 0, 1.15, 0.95, 1); ball(P, BLUE, 0.27, 0.27, 0.88, 0, 1, 1.05, 0.95);
  const tail = grp(P, -0.52, 0.86, 0); for (const [y, z, r] of [[0.06, 0, 0.15], [0.0, 0.12, 0.12], [0.0, -0.12, 0.12], [0.17, 0, 0.11]]) ball(tail, '#fff6e6', r, -0.03 - y * 0.3, y, z);
  const wing = [-1, 1].map((s) => { const g = grp(P, -0.02, 0.88, s * 0.42); ball(g, DEEP, 0.17, -0.1, -0.05, s * 0.02, 1.35, 0.7, 0.45); ball(g, '#fff6e6', 0.08, -0.3, -0.08, s * 0.02, 1.2, 0.6, 0.6); return g; });
  const N = grp(P, 0.33, 1.0, 0); rod(N, BLUE, [-0.04, -0.12, 0], [0.04, 0.24, 0], 0.19, 0.15); const Hd = grp(N, 0.06, 0.36, 0); ball(Hd, BLUE, 0.23, 0, 0, 0); ball(Hd, SKIN, 0.185, 0.09, -0.02, 0, 0.95, 0.95, 1.08);
  const beak = grp(Hd, 0.2, -0.05, 0); rod(beak, BEAK, [-0.02, 0, 0], [0.26, -0.03, 0], 0.115, 0.09); ball(beak, TIP, 0.12, 0.28, -0.05, 0, 0.95, 1.1, 0.85); rod(beak, TIP, [0.32, -0.08, 0], [0.33, -0.21, 0], 0.075, 0.02);
  const jaw = grp(beak, 0, -0.08, 0); rod(jaw, BEAK, [-0.02, 0, 0], [0.22, -0.02, 0], 0.07, 0.045);
  const eyes = [-1, 1].map((s) => { const e = grp(Hd, 0.15, 0.09, s * 0.155); ball(e, '#ffffff', 0.095, 0, 0, 0); const q = ball(e, INK, 0.052, 0.045, 0, s * 0.045); return { e, q, s }; }); ball(Hd, BLUE, 0.06, -0.03, 0.22, 0.03, 0.7, 1.3, 0.7); ball(Hd, BLUE, 0.05, -0.1, 0.2, -0.04, 0.7, 1.3, 0.7);
  const legs = [-1, 1].map((s) => { const g = grp(P, -0.04, 0.38, s * 0.2); rod(g, BEAK, [0, 0.04, 0], [0, -0.3, 0], 0.085, 0.07); const f = grp(g, 0, -0.32, 0); for (const z of [-0.09, 0, 0.09]) rod(f, BEAK, [0, 0, 0], [0.2, -0.015, z * 1.5], 0.05, 0.038); rod(f, BEAK, [0, 0, 0], [-0.11, -0.015, 0], 0.045, 0.03); return { g, f, s }; });
  return { G, tick(u) {
    const run = env(u, 0.3, 0.32, 0.57, 0.6), ph = u * TAU * 20, worry = env(u, 0.35, 0.39, 0.6, 0.63), proud = env(u, 0.22, 0.25, 0.3, 0.33) + env(u, 0.63, 0.66, 0.72, 0.735), off = env(u, 0.745, 0.765, 0.8, 0.82);
    legs.forEach(({ g, f, s }) => { const p = ph + (s > 0 ? PI : 0); g.rotation.z = 0.62 * run * sin(p); g.position.y = 0.38 + 0.08 * run * max(0, cos(p)); f.rotation.z = -0.5 * run * sin(p); });
    N.rotation.z = -0.35 * worry - 0.18 * off + 0.12 * proud + 0.03 * sin(u * TAU * 4); Hd.rotation.y = -0.5 + 0.35 * worry * sin(u * TAU * 7) - 0.15 * proud; Hd.rotation.z = -0.28 * worry - 0.2 * off; jaw.rotation.z = -0.5 * worry * (0.6 + 0.4 * sin(u * TAU * 16)) - 0.16 * proud;
    wing.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.x = -s * (0.1 + 0.9 * worry * (0.6 + 0.4 * sin(u * TAU * 22)) + 0.1 * proud); }); tail.rotation.z = 0.12 * sin(u * TAU * 5);
    const shut = max(blink(u, 0.05, 0.9), 0.75 * proud), wide = 1 + 0.32 * worry; eyes.forEach(({ e, q, s }) => { e.scale.set(wide, wide * (1 - 0.88 * shut), wide); q.position.set(0.045, -0.05 * (worry + off), s * 0.045); });
  }, post(c, u) {
    const k = S(0.04, 0.22, u), y = Math.round(L(8, CUT, k)), a = topAt(u), b = legsAt(u), broke = u >= 0.31 && u < 0.93, before = old(c), late = (u >= 0.93);
    if (!broke) { // the new version is written from the head down; at the waist it stops
      const live = late || u < 0.045 ? before : over(rows(before, y, H), rows(c, 0, y)), blip = u < 0.225 || hold(u, 48) % 3 !== 1, w = late || u < 0.045 ? live : edge(live, y, blip ? '#c8ffff' : '#ff4f6a', 2, 5);
      return late ? jolt(w, b, DODO_SECS, u) : split(w, u > 0.225 ? 2 : 1); }
    const up = Math.round(1.5 * sin(u * TAU * 6)), top = edge(rows(c, 0, CUT), CUT - 1, '#c8ffff', 2), bot = edge(rows(before, CUT, H), CUT, '#ff4f6a', 2), dn = Math.abs(sin(u * TAU * 20)) * env(u, 0.3, 0.32, 0.57, 0.6) > 0.5 ? 1 : 0;
    return over(jolt(move(bot, 0, dn), b, DODO_SECS, u), jolt(move(top, 0, up), a, DODO_SECS, u));
  } };
}
sketch('half-flashed-dodo-firmware', dodo, 1.05, 0.86, 0, DODO_SECS, 'all');
