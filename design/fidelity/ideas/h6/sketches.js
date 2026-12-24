// Set h6: two Error critters, with the fault of set g6 (jumps of 1, 2, 4 or 8, a rainbow copy left behind, red and cyan edges).
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { fade, move, over, slices, split, flat, rainbow, hold } from '../lib/fx.js';
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k, env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u)), hump = (a, b, v) => sin(PI * S(a, b, v));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.014, a + 0.014, u)), 0), free = (o) => { o.userData.detached = true; return o; };
const layer = (f) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; f(g); return c; };
const dots = (c, f) => layer((g) => { g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) if (d[i + 3]) f(d, i, (i / 4) % W, floor(i / 4 / W)); g.putImageData(im, 0, 0); });
const colours = (c, u) => rainbow(flat(c, '#a8a8a8'), u, 1, 3);
// PATH = [[u, number], ...]: every change flips one bit of the number
const path = (P) => { P.forEach(([, n], i) => { const d = n ^ P[(i + 1) % P.length][1]; if (d & (d - 1)) throw new Error('not one bit: ' + n); }); return (u) => { const i = P.findLastIndex(([t]) => u >= t - 1e-6), age = i ? u - P[i][0] : u + 1 - P.at(-1)[0], back = P.at(-1)[1] !== P[0][1]; return { n: P[i][1], was: i ? P[i - 1][1] : P.at(-1)[1], i, age: i || back ? age : 9, left: (P[i + 1]?.[0] ?? (back ? 1 : 9)) - u }; }; };
// the shared fault: now and was are places in pixels, age and left are seconds since and until the jump
const jolt = (c, now, was, age, left, seed, u, ghost = c) => { let o = c; if (left < 0.09) o = slices(o, 0.9, seed, 7, 8); else if (age < 0.07) o = slices(o, 0.7, seed + 5, 9, 8);
  o = move(split(o, age < 0.07 ? 4 : age < 0.15 ? 3 : age < 0.24 ? 2 : 1), ...now); return age < 0.36 ? over(move(fade(colours(ghost, u), age < 0.12 ? 0.9 : age < 0.24 ? 0.55 : 0.25), ...was), o) : o; };
const wrongInk = (c, u) => { const a = rainbow(flat(c, '#ffffff'), u, 1, 2.5).getContext('2d').getImageData(0, 0, W, H).data; return dots(c, (d, i) => { const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255; if (l < 0.2 || l > 0.8) return; for (let n = 0; n < 3; n++) d[i + n] = a[i + n] * (0.62 + 0.5 * l); }); };

// ================= the woodpecker: it only ever pecks one row, and the rows beside it turn over
const PK = 60 / 1.2, PSECS = 7.5, ROW = 10 / (PK * cos(0.12)), PITCH = 5, MID = 4, EX = 0.05, CLING = 0.0; // a row of the wall is 10 pixels, two steps
const birdAt = path([[0, 4], [0.55, 0], [0.68, 2], [0.8, 6], [0.89, 4]]), upside = (u) => u >= 0.55 && u < 0.8;
const drum = (u) => env(u, -0.1, -0.05, 0.4, 0.42) + env(u, 0.5, 0.515, 0.56, 0.57) * (u < 0.55) + S(0.94, 0.96, u);
const FLIPS = [[-1, 0, 0.1, 0.93], [1, 0, 0.18, 0.905], [-1, 1, 0.27, 0.915], [1, 1, 0.34, 0.89]]; // row beside the pecked one, brick, turns over at, turns back at
export function woodpecker() {
  const G = new THREE.Group(), WALL = grp(G), D = 0.32, WD = 0.96, rowY = (r) => (r + 0.5) * ROW, bricks = {};
  bx(WALL, '#2b2747', WD, ROW * 9 - 0.03, D - 0.045, EX + WD / 2, ROW * 4.5, -0.0225);
  for (let r = 0; r < 9; r++) { const cut = r % 2 ? [0, 0.34, 0.67, 1] : [0, 0.17, 0.5, 0.83, 1], g = grp(WALL); if (r === MID) bricks.row = g;
    for (let i = 0; i < cut.length - 1; i++) { const w = (cut[i + 1] - cut[i]) * WD - 0.03, b = grp(g, EX + (cut[i] + cut[i + 1]) / 2 * WD, rowY(r), D / 2 - 0.05), h = ROW - 0.035;
      bx(b, r === MID ? '#a08be0' : '#6a5aa8', w, h, 0.06, 0, 0, 0.03); bx(b, '#ffe45c', w, h, 0.06, 0, 0, -0.03); bricks[r + ',' + i] = b; }
  }
  for (const [r, i] of FLIPS) free(bricks[(MID + r) + ',' + i]); // these four spring out of the wall to turn over
 
  // the bird; its own zero is the point its beak hits
  const A = grp(G, EX - 0.045, rowY(MID), CLING), B = grp(A), COAT = '#5f74c4', RED = '#ff3f3a', WHITE = '#fff6e8', BEAK = '#ffc24a';
  const body = grp(B, -0.36, -0.42, 0); body.rotation.z = -0.16; ball(body, COAT, 0.22, 0, 0, 0, 0.95, 1.4, 0.95); ball(body, WHITE, 0.18, 0.075, 0.03, 0, 0.92, 1.35, 0.98); ball(body, RED, 0.13, 0.07, -0.2, 0, 1, 0.9, 1);
  for (const s of [-1, 1]) { const w = grp(body, -0.07, 0.0, s * 0.17); ball(w, COAT, 0.15, 0, 0, 0, 0.95, 1.75, 0.5); for (const y of [0.1, -0.02, -0.14]) bx(w, WHITE, 0.13, 0.035, 0.03, 0, y, s * 0.068); }
  rod(B, COAT, [-0.4, -0.62, 0], [-0.04, -0.83, 0], 0.085, 0.05);
  for (const s of [-1, 1]) for (const y of [-0.42, -0.56]) { rod(B, BEAK, [-0.26, y - 0.04, s * 0.08], [-0.015, y, s * 0.08], 0.035, 0.03); }
  const neck = ball(B, COAT, 0.15, -0.36, -0.17, 0), Hd = grp(B, -0.3, 0, 0); ball(Hd, COAT, 0.185, 0, 0.0, 0, 1.05, 1, 1); ball(Hd, WHITE, 0.13, 0.05, -0.06, 0, 1, 0.8, 1.32);
  ball(Hd, RED, 0.16, -0.05, 0.1, 0, 1.15, 0.75, 0.95); rod(Hd, RED, [-0.12, 0.12, 0], [-0.29, 0.2, 0], 0.09, 0.02); rod(Hd, BEAK, [0.13, -0.0, 0], [0.3, 0, 0], 0.062, 0.018);
  const eyes = [-1, 1].map((s) => { const e = grp(Hd, 0.075, 0.035, s * 0.145); ball(e, '#ffffff', 0.082, 0, 0, 0); const q = ball(e, INK, 0.045, 0.02, 0, s * 0.055); return { e, q, s }; });
  const spark = free(grp(A, -0.02, 0, 0.1)); for (const [x, y] of [[-0.1, 0.13], [-0.14, 0.0], [-0.1, -0.13]]) rod(spark, '#fff3a0', [x * 0.55, y * 0.6, 0], [x * 1.15, y * 1.2, 0], 0.017);
  return { G, tick(u) {
    const on = drum(u), v = (u * 60) % 1, back = on * (0.5 + 0.5 * cos(v * TAU + PI)) ** 0.7, hit = on > 0.6 && (v < 0.2 || v > 0.9), stare = env(u, 0.41, 0.43, 0.5, 0.515), odd = upside(u), lost = u >= 0.8 && u < 0.94;
    A.scale.y = odd ? -1 : 1; const pull = L(0.1, 0, on) + 0.17 * back + 0.08 * stare; Hd.position.set(-0.3 - pull, 0.02 * pull, 0); Hd.rotation.z = -0.25 * back + (stare ? 0.28 * stare * sin((u - 0.41) / 0.105 * TAU) : 0) + (odd || lost ? 0.13 * sin(u * TAU * 12) : 0); neck.position.x = -0.36 - pull * 0.5;
    Hd.rotation.y = -0.35 * (stare + (odd || lost ? 0.8 : 0)); spark.visible = hit; bricks.row.position.x = hit ? 0.012 : 0;
    const wide = 1 + 0.3 * max(stare, odd || lost ? 1 : 0), shut = max(on * 0.45, blink(u, 0.46, 0.62, 0.74, 0.86)); eyes.forEach(({ e, q, s }) => { e.scale.set(wide, wide * (1 - 0.85 * shut), 1); q.position.set(0.02 + 0.02 * stare, stare ? 0.035 * sin((u - 0.41) / 0.105 * TAU) : 0, s * 0.055); });
    for (const [r, i, a, b] of FLIPS) { const k = S(a, a + 0.035, u) + S(b, b + 0.035, u), o = bricks[(MID + r) + ',' + i]; o.rotation.x = k * PI; o.position.z = D / 2 - 0.05 + 0.16 * sin(PI * (k % 1)); }
  }, post(c, u) {
    const q = birdAt(u), cut = Math.round(75 + PK * (EX * cos(0.25) - D / 2 * sin(0.25))) - 1; const wall = layer((g) => g.drawImage(c, cut, 0, W - cut, H, cut, 0, W - cut, H)); let bird = layer((g) => g.drawImage(c, 0, 0, cut, H, 0, 0, cut, H));
    if (upside(u)) bird = wrongInk(bird, hold(u, 24) / 6); const y = (n) => [0, (4 - n) * PITCH], calm = q.age * PSECS > 0.8 && !upside(u) && q.left * PSECS > 0.09;
    if (calm) return over(wall, bird);
    return over(wall, jolt(bird, y(q.n), y(q.was), q.age * PSECS, q.left * PSECS, q.i, u, q.i === 1 || q.i === 3 ? mirror(bird) : bird));
  } };
}
// the copy left behind still stands the old way up: turned over about the row it pecks
const AXIS = 60 - ((MID + 0.5) * ROW - 0.95) * PK * cos(0.12), mirror = (c) => layer((g) => { g.translate(0, Math.round(AXIS * 2)); g.scale(1, -1); g.drawImage(c, 0, 0); });
sketch('rowhammer-ept', woodpecker, 1.2, 0.95, 1, PSECS, 'all');

// ================= the yak: his number is his place. After 3 comes minus 4, and he is at the other end, in the colours of a negative
const YK = 60 / 1.37, YCY = 0.72, YSECS = 7.2, YSTEP = 8, YAW = 0.55, PIT = 0.32, RT = [cos(YAW), 0, -sin(YAW)], UP = [-sin(PIT) * sin(YAW), cos(PIT), -sin(PIT) * cos(YAW)];
const DIG = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001' };
export const place = (u) => ((u * 2 + 0.5) % 1) * 8 - 4; // two rounds a loop, from -4 up to 4; 4 does not exist. Around 0 a line runs from his nose to his tail and turns him the right way again
const negative = (c, edge) => dots(c, (d, i, x) => { if (x >= edge || (d[i] === 7 && d[i + 1] === 8 && d[i + 2] === 14)) return; for (let n = 0; n < 3; n++) d[i + n] = 255 - d[i + n]; });
export function yak() {
  const HAIR = '#9a5f3a', DARK = '#6e3f28', FACE = '#f3dcb8', HORN = '#ffe9b0', RUG = '#e8413c', G = new THREE.Group(), K = grp(G, -0.13, 0, 0);
  ball(K, HAIR, 0.42, -0.08, 0.8, 0, 1.3, 0.88, 0.9); ball(K, HAIR, 0.32, 0.24, 1.0, 0, 1, 0.95, 0.9);
  const skirt = []; for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const x = -0.5 + i * 0.155, g = grp(K, x, 0.72, s * (0.3 - 0.05 * Math.abs(i - 3) / 3)); rod(g, i % 2 ? DARK : HAIR, [0, 0.05, 0], [0, i % 2 ? -0.27 : -0.33, s * 0.05], 0.125, 0.05); skirt.push([g, i, s]); }
  const legs = []; for (const x of [-0.36, 0.3]) for (const s of [-1, 1]) { const g = grp(K, x, 0.5, s * 0.17); rod(g, DARK, [0, 0.05, 0], [0, -0.42, 0], 0.1, 0.085); ball(g, '#3a2620', 0.1, 0.01, -0.44, 0, 1.1, 0.6, 1); legs.push([g, (x > 0) !== (s > 0) ? 0 : PI]); }
  const tail = grp(K, -0.58, 0.95, 0); rod(tail, HAIR, [0.05, 0, 0], [-0.13, -0.12, 0], 0.06); ball(tail, DARK, 0.12, -0.17, -0.27, 0, 0.85, 1.7, 0.85);
  const N = grp(K, 0.52, 0.9, 0); ball(N, HAIR, 0.25, 0, 0, 0); const Hd = grp(N, 0.2, 0.02, 0); ball(Hd, HAIR, 0.235, 0, 0, 0, 1.05, 1, 1); ball(Hd, FACE, 0.155, 0.17, -0.1, 0, 0.95, 0.85, 1.1);
  for (const [z, l] of [[-0.09, 0.0], [0, 0.03], [0.09, 0.0]]) rod(Hd, DARK, [0.02, 0.23, z], [0.19, 0.1 + l * 0.5, z], 0.065, 0.03);
  const ears = [], eyes = []; for (const s of [-1, 1]) { ball(Hd, INK, 0.026, 0.305, -0.07, s * 0.06); tube(Hd, HORN, [[-0.03, 0.15, s * 0.14], [-0.02, 0.2, s * 0.32], [0.03, 0.36, s * 0.38], [0.04, 0.47, s * 0.31]], 0.042); const e = grp(Hd, -0.07, 0.05, s * 0.21); ball(e, DARK, 0.09, -0.01, -0.03, s * 0.06, 0.7, 0.6, 1.2); ears.push(e);
    const o = grp(Hd, 0.14, 0.05, s * 0.165); ball(o, '#ffffff', 0.09, 0, 0, 0); const q = ball(o, INK, 0.05, 0.045, 0, s * 0.045); eyes.push({ o, q, s }); }
  const jaw = ball(Hd, FACE, 0.09, 0.16, -0.19, 0, 1.1, 0.6, 1.1);
  const rug = grp(K, -0.12, 0.8, 0), band = add(rug, new THREE.CylinderGeometry(0.42, 0.42, 0.56, 20, 1, true, -PI * 0.5, PI), RUG); band.rotation.set(0, 0, PI / 2); band.scale.set(0.93, 1, 0.98);
  const TILE = [-0.1, -0.02, 0.44], tile = grp(rug, ...TILE); bx(tile, RUG, 0.56, 0.42, 0.05, 0.1, 0, 0); bx(tile, '#fff6e0', 0.46, 0.32, 0.04, 0.1, 0, 0.02);
  const P = new THREE.Vector3();
  return { G, tick(u) {
    const lap = (u * 2 + 0.5) % 1, second = u < 0.5 ? 1 : 0, ph = u * TAU * 8, bob = 0.025 * Math.abs(sin(ph)), eh = lap < 0.5 ? env(lap, -0.01, 0.0, 0.2, 0.28) : 0, proud = env(lap, 0.72, 0.8, 0.98, 1.0), look = eh * (second ? 1 : 0.35);
    K.position.y = bob; K.rotation.z = 0.02 * sin(ph * 2); legs.forEach(([g, o]) => { g.rotation.z = 0.42 * sin(ph + o); g.position.y = 0.5 + 0.05 * max(0, cos(ph + o)); });
    skirt.forEach(([g, i, s]) => { g.rotation.z = -0.1 + 0.13 * sin(ph * 2 - i * 0.7); g.rotation.x = -s * 0.03; }); tail.rotation.z = 0.3 * sin(ph) - 0.3 * proud;
    N.rotation.z = 0.16 * proud + 0.05 * sin(ph * 2 + 1); Hd.rotation.y = -0.25 - 0.45 * look; Hd.rotation.z = 0.1 * proud - 0.12 * look; ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * (0.15 * sin(ph * 2) - 0.4 * eh); });
    const shut = max(blink(lap, 0.36, 0.62), 0.6 * proud), wide = 1 + 0.35 * eh; eyes.forEach(({ o, q, s }) => { o.scale.set(wide, wide * (1 - 0.88 * shut), wide); q.position.set(0.045, 0, s * 0.045); }); jaw.position.y = -0.19 - 0.05 * eh;
    G.updateMatrixWorld(true); tile.getWorldPosition(P);
  }, post(c, u) {
    const p = place(u), n = floor(p + 1e-6), x = Math.round(p * YSTEP), v = [P.x + 0.1, P.y - YCY, P.z + 0.04], cx = Math.round(75 + YK * (v[0] * RT[0] + v[2] * RT[2])), cy = Math.round(60 - YK * (v[0] * UP[0] + v[1] * UP[1] + v[2] * UP[2]));
    const w = n < 0 ? 12 : 6, X = cx - w / 2, Y = cy - 5; const num = layer((g) => { g.drawImage(c, 0, 0); g.fillStyle = '#231a2c'; if (n < 0) g.fillRect(X, Y + 4, 4, 2); [...DIG[Math.abs(n)]].forEach((b, i) => { if (b === '1') g.fillRect(X + w - 6 + (i % 3) * 2, Y + floor(i / 3) * 2, 2, 2); }); });
    const lap = YSECS / 2, t = (u * 2 + 0.5) % 1, age = t * lap, left = (1 - t) * lap, here = negative(move(num, x, 0), n < -1 || p < -0.6 ? W : p > 0.6 ? 0 : Math.round(75 + x + L(36, -46, (p + 0.6) / 1.2)));
    if (left < 0.09) return split(slices(here, 0.9, 3, 7, 6), 2); if (age > 0.36) return here;
    const o = split(age < 0.07 ? slices(here, 0.7, 8, 9, 2) : here, age < 0.15 ? 3 : age < 0.24 ? 2 : 1); return over(fade(colours(move(num, 32, 0), u), age < 0.12 ? 0.9 : age < 0.24 ? 0.55 : 0.25), o);
  } };
}
sketch('yak-kernel', yak, 1.37, YCY, 0, YSECS, 'all');
