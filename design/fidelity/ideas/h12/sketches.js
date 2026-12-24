// Set h12: the printer that reports a fire it does not have (Drivers), and the cat whose shadow gets there first (Extended page tables).
import { THREE, TAU, sin, cos, max, min, floor, S, W, H, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { cross, pop, show, face, burst, heart } from '../lib/signs.js';
import { halo } from '../lib/fx.js';
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const kf = (t, k) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], t)); return k[k.length - 1][1]; };
const UP = new THREE.Vector3(0, 1, 0), YAW = 0.55, PITCH = 0.32;
const RIGHT = new THREE.Vector3(cos(YAW), 0, -sin(YAW)), UPWARD = new THREE.Vector3(-sin(YAW) * sin(PITCH), cos(PITCH), -cos(YAW) * sin(PITCH));
const own = (o) => { o.material = o.material.clone(); return o; }, free = (o) => { o.userData.detached = true; return o; };
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), ea = ball(p, c, r, 0, 0, 0), eb = ball(p, c, r2, 0, 0, 0), A = new THREE.Vector3(), d = new THREE.Vector3(); return (a, b) => { A.set(...a); d.set(...b).sub(A); const n = max(1e-4, d.length()); o.position.copy(A).addScaledVector(d, 0.5); o.scale.set(1, n, 1); o.quaternion.setFromUnitVectors(UP, d.multiplyScalar(1 / n)); ea.position.set(...a); eb.position.set(...b); }; }

// ---- letters, one dot to one dot of the picture
const F = { l: '##.|.#.|.#.|.#.|.#.|.#.|.##|...|...', p: '.....|.....|####.|#...#|#...#|#...#|####.|#....|#....', 0: '.###.|#...#|#..##|#.#.#|##..#|#...#|.###.|.....|.....', o: '.....|.....|.###.|#...#|#...#|#...#|.###.|.....|.....', n: '.....|.....|####.|#...#|#...#|#...#|#...#|.....|.....', f: '..##|.#..|####|.#..|.#..|.#..|.#..|....|....', i: '.#.|...|##.|.#.|.#.|.#.|###|...|...', r: '....|....|#.##|##..|#...|#...|#...|....|....', e: '.....|.....|.###.|#...#|#####|#....|.###.|.....|.....', t: '.#..|.#..|####|.#..|.#..|.#..|..##|....|....', h: '#....|#....|####.|#...#|#...#|#...#|#...#|.....|.....', 2: '.###.|#...#|....#|..##.|.#...|#....|#####|.....|.....', 1: '..#|.##|..#|..#|..#|..#|..#|...|...', '°': '###|#.#|###|...|...|...|...|...|...', C: '.###.|#...#|#....|#....|#....|#...#|.###.|.....|.....', ' ': '..|..|..|..|..|..|..|..|..' };
const FLAME = ['.......#........', '.......##.......', '......###.......', '......####..#...', '..#..#####..#...', '..#..######.##..', '..##.######.##..', '.###########.##.', '.#####oo#######.', '####ooooo######.', '####ooooooo#####', '###oooooooo#####', '###ooowwooo#####', '###oowwwwooo###.', '.##oowwwwooo###.', '.###owwwwoo###..', '..###owwoo###...', '....#######.....'];
const wide = (s) => [...s].reduce((q, c) => q + F[c].split('|')[0].length + 1, -1);
const write = (g, s, x, y, k, c) => { g.fillStyle = c; for (const ch of s) { const q = F[ch].split('|'); q.forEach((line, b) => [...line].forEach((d, a) => { if (d === '#') g.fillRect(x + a * k, y + b * k, k, k); })); x += (q[0].length + 1) * k; } };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const texture = (c) => { const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; return t; };

// ================================================================ lp0 on fire
function printer() {
  const T = 8, HALF = 1.45, CY = 1.19, PX = HALF / 60, PW = 66, SEE = 44, G = new THREE.Group(), R = grp(G);
  const COOL = ['#ece0c4', '#d9caa8'].map((c) => new THREE.Color(c)), HOT = ['#ff4a2c', '#e02c22'].map((c) => new THREE.Color(c));
  const LIFT = 0.16, B = grp(R, 0, 0, 0), slabs = [];
  for (let i = 0; i < 6; i++) slabs.push({ i, o: own(bx(B, '#ece0c4', i === 5 ? 1.7 : 1.78, 0.135, i === 5 ? 0.66 : 0.78, 0, 0.29 + i * 0.13, 0)), c: 0 });
  const skirt = own(bx(B, '#d9caa8', 1.84, 0.1, 0.84, 0, 0.22, 0)); slabs.push({ i: -1, o: skirt, c: 1 });
  // the roller at the top, its two knobs, and the dark slot the paper comes out of
  bx(B, '#39404f', 1.68, 0.05, 0.3, 0, 1.03, -0.08); const roll = grp(B, 0, 1.06, -0.16); const rr = add(roll, new THREE.CylinderGeometry(0.075, 0.075, 1.8, 12), '#565f72'); rr.rotation.z = PI / 2;
  for (const s of [-1, 1]) { const k = add(roll, new THREE.CylinderGeometry(0.13, 0.13, 0.1, 10), '#39404f', s * 0.93, 0, 0); k.rotation.z = PI / 2; bx(roll, '#aab4c4', 0.115, 0.2, 0.05, s * 0.935, 0, 0); }
  bx(B, '#39404f', 0.34, 0.1, 0.03, -0.52, 0.36, 0.395); const lamp = own(ball(B, '#58d868', 0.055, 0.62, 0.36, 0.39, 1, 1, 0.6));
  const eyes = [-1, 1].map((s) => { const e = grp(B, s * 0.29, 0.77, 0.4); ball(e, INK, 0.178, 0, 0, -0.03, 1, 1, 0.4); ball(e, '#ffffff', 0.155, 0, 0, 0, 1, 1, 0.5); return { e, q: ball(e, INK, 0.08, 0, 0, 0.06, 1, 1, 0.5), s }; });
  const brows = [-1, 1].map((s) => { const b = grp(B, s * 0.29, 0.98, 0.42); bx(b, '#5b4a3a', 0.24, 0.045, 0.05, 0, 0, 0); return b; });
  const scream = grp(B, 0, 0.47, 0.4); ball(scream, INK, 0.14, 0, 0, 0, 1.25, 1, 0.3); ball(scream, '#ff8f8f', 0.075, 0, -0.06, 0.03, 1.2, 0.6, 0.3);
  const smile = grp(B, 0, 0.53, 0.395); tube(smile, INK, [[-0.15, 0.02, 0], [0, -0.06, 0.01], [0.15, 0.02, 0]], 0.022); const flatm = bx(B, INK, 0.2, 0.035, 0.03, 0, 0.5, 0.395);
  const blush = [-1, 1].map((s) => ball(B, '#ff9f8a', 0.075, s * 0.53, 0.6, 0.385, 1.2, 0.7, 0.3));
  const arms = [-1, 1].map((s) => ({ s, up: limb(B, '#6b7488', 0.05), lo: limb(B, '#6b7488', 0.05), hand: ball(B, '#2fa3ad', 0.115, 0, 0, 0) }));
  const legs = [-1, 1].map((s) => ({ s, l: limb(R, '#6b7488', 0.065), f: ball(R, '#2fa3ad', 0.14, 0, 0, 0, 1.05, 0.6, 1.35) }));
  const sweat = [-1, 1].map((s) => burst(face(B, s * 0.7, 1.0, 0.3), 3, (p) => { const o = ball(p, '#8fdcff', 0.055, 0, 0, 0, 0.8, 1.3, 0.8); return o; }, 0.42, 0.25, s > 0 ? -0.1 : PI - 1.0, s > 0 ? 1.0 : PI + 0.1));
  // the endless paper: ordinary lines, then the alarm, then the truth
  const tape = canvas(PW, SEE * 3), g = tape.getContext('2d'); for (let y = 0; y < SEE * 3; y++) { g.fillStyle = floor(y / 11) % 2 ? '#cfe9d2' : '#f6f3e6'; g.fillRect(0, y, PW, 1); if (y % 4 === 1) { g.fillStyle = '#6a7284'; g.fillRect(1, y, 2, 2); g.fillRect(PW - 3, y, 2, 2); } }
  for (let i = 0; i < 4; i++) { let x = 8; for (let k = 0; k < 6; k++) { const w = [7, 4, 9, 5, 11, 3][(i * 2 + k) % 6]; if (x + w > PW - 7) break; g.fillStyle = '#7c8496'; g.fillRect(x, 6 + i * 10, w, 3); x += w + 3; } }
  const fx = 25; FLAME.forEach((line, y) => [...line].forEach((c, x) => { if (c !== '.') { g.fillStyle = { '#': '#f0452a', o: '#ff9a2a', w: '#ffe36a' }[c]; g.fillRect(fx + x, SEE + 5 + y, 1, 1); } })); 
  write(g, 'lp0 on fire', floor((PW - wide('lp0 on fire')) / 2), SEE + 28, 1, '#b3121d');
  write(g, '21°C', floor((PW - wide('21°C') * 2) / 2), SEE * 2 + 8, 2, '#177a3c'); 
  [[-7, 0], [-6, 1], [-5, 2], [-4, 3], [-3, 2], [-2, 1], [-1, 0], [0, -1], [1, -2], [2, -3], [3, -4]].forEach(([x, y]) => { g.fillStyle = '#2fae58'; g.fillRect(35 + x, SEE * 2 + 31 + y, 2, 4); });
  const VW = 96, view = canvas(VW, SEE), vg = view.getContext('2d'), map = texture(view), paper = free(grp(B, 0, 1.05, -0.02)); paper.rotation.x = -PITCH;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(VW * PX, SEE * PX), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide })); paper.add(sheet);
  let glow = 0; const v = new THREE.Vector3();
  return { G, post: (c) => (glow > 0.04 ? halo(c, '#ff7a1e', 3, glow) : c), tick(u) {
    const t = (u % 1) * T;
    const off = kf(t, [[0, 0], [0.75, 0], [1.05, 16], [1.15, 16], [1.4, 30], [1.5, 30], [1.8, 44], [4.45, 44], [4.7, 60], [4.78, 60], [5.05, 76], [5.13, 76], [5.35, 88], [6.95, 88], [7.25, 104], [7.33, 104], [7.8, 132]]);
    const printing = env(t, 0.75, 0.85, 1.75, 1.85) + env(t, 4.45, 4.55, 5.25, 5.38) + env(t, 6.95, 7.05, 7.7, 7.85), panic = env(t, 2.3, 2.5, 4.1, 4.4), jolt = bump(t, 0.5, 0.8), shock = bump(t, 2.1, 2.5);
    const P = (t - 2.35) * TAU * 1.5; // the run: three steps a second
    const side = panic * 0.17 * sin((t - 2.35) / 2.05 * TAU * 1), turn = panic * 0.42 * cos((t - 2.35) / 2.05 * TAU);
    R.position.set(0, 0, 0).addScaledVector(RIGHT, side); R.rotation.y = YAW + turn;
    const hop = 0.16 * shock + 0.09 * panic * Math.abs(sin(P));
    B.position.set(0.012 * printing * sin(t * TAU * 9), LIFT + hop + 0.03 * jolt, 0); B.rotation.z = 0.07 * panic * sin(P) + 0.05 * jolt * sin(t * 40);
    roll.rotation.x = -off / 132 * TAU * 2;
    // red all at once from the fright; it drains from the top down once the number is read
    const line = L(7.6, -1.1, S(5.35, 6.5, t)); for (const s of slabs) { const k = S(2.15, 2.4, t) * min(1, max(0, (line - s.i) / 2)) * (t < 6.55 ? 1 : 0); s.o.material.color.copy(COOL[s.c]).lerp(HOT[s.c], k); s.o.material.emissive.set('#ff3010').multiplyScalar(0.25 * k); }
    glow = env(t, 2.3, 2.5, 4.3, 5.5) * (0.62 + 0.38 * cos((t - 2.5) * TAU * 1.5));
    const alarm = env(t, 0.55, 0.62, 5.3, 5.5); lamp.material.color.set(alarm > 0.5 ? '#ff2a2a' : '#58d868'); lamp.scale.setScalar(1 + 0.5 * alarm * Math.abs(sin(t * TAU * 0.75))); lamp.scale.z *= 0.6;
    // it reads its own paper
    const up = env(t, 1.0, 1.25, 2.15, 2.35) + env(t, 4.6, 4.8, 5.6, 5.8), big = env(t, 1.85, 2.2, 4.4, 5.0), bl = max(bump(t, 0.25, 0.42), bump(t, 5.2, 5.38), bump(t, 7.4, 7.56)), relief = env(t, 5.7, 5.9, 6.5, 6.7);
    for (const e of eyes) { const k = 1 + 0.22 * big; e.e.scale.set(k, k * max(0.12, 1 - 0.9 * max(bl, relief)), k); e.q.position.set(0.05 * panic * sin(P * 0.5) + 0.03 * env(t, 6.6, 6.75, 7.1, 7.3), 0.075 * up - 0.01, 0.06); e.q.scale.set(1 - 0.35 * panic, 1 - 0.35 * panic, 0.5); }
    brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = 0.985 + 0.07 * big + 0.03 * up; b.rotation.z = -s * 0.42 * max(big, 0.5 * up) ; });
    const open = max(env(t, 2.1, 2.3, 4.5, 4.8), 0.5 * env(t, 0.5, 0.58, 0.72, 0.85)); show(scream, open * (0.92 + 0.12 * sin(P * 2))); const happy = env(t, 5.55, 5.8, 7.0, 7.3); show(smile, happy); flatm.visible = open < 0.1 && happy < 0.1; blush.forEach((b) => { b.visible = happy > 0.1; b.scale.set(1.2 * happy, 0.7 * happy, 0.3); });
    // arms: hang, fly up and flap in the panic, then wipe the brow
    for (const a of arms) { const s = a.s, sh = [s * 0.88, 0.62, 0.1], rest = [s * 1.1, 0.36 + 0.025 * sin(t * TAU / 2 + s), 0.2], fly = [s * (1.18 + 0.07 * sin(P * 2 + s)), 1.2 + 0.14 * sin(P * 2 + s * 1.4), 0.15], wipe = [s * 0.42 + 0.16 * sin((t - 5.8) * TAU * 1.5), 1.0, 0.52], w = s > 0 ? env(t, 5.7, 5.95, 6.4, 6.7) : 0, f = env(t, 2.15, 2.35, 4.2, 4.6), h0 = L3(L3(rest, fly, f), wipe, w), arc = 4 * w * (1 - w), h = [h0[0] + s * 0.3 * arc, h0[1], h0[2] + 0.3 * arc], el = [(sh[0] + h[0]) / 2 + s * L(0.1, 0.34, w), (sh[1] + h[1]) / 2 - L(0.05, 0.08, w), (sh[2] + h[2]) / 2 + 0.1 * w]; a.up(sh, el); a.lo(el, h); a.hand.position.set(...h); }
    for (const l of legs) { const step = panic * max(0, sin(P + (l.s > 0 ? 0 : PI))), x = l.s * 0.42, y = 0.08 + 0.17 * step + 0.13 * shock; l.f.position.set(x, y, 0.1 + 0.05 * step); l.l([x, y + 0.02, 0.05], [x + B.position.x, 0.22 + B.position.y, 0]); }
    sweat.forEach((f) => f(t > 2.35 && t < 4.4 ? ((t - 2.35) / 0.68) % 1 : 0));
    // the paper, drawn row by row; it whips about while he runs. Then put on whole dots, so that the words stay sharp
    vg.clearRect(0, 0, VW, SEE); const o = Math.round(off); for (let r = 0; r < SEE; r++) { const h = (SEE - r) / SEE, dx = Math.round(panic * 8 * h * h * sin(P * 0.5 - h * 2.2)); vg.drawImage(tape, 0, (o + r) % (SEE * 3), PW, 1, (VW - PW) / 2 + dx, r, PW, 1); } map.needsUpdate = true;
    sheet.position.set(0, SEE * PX / 2, 0); R.updateMatrixWorld(true); sheet.getWorldPosition(v); v.y -= CY; const X = v.dot(RIGHT) / PX, Y = v.dot(UPWARD) / PX; sheet.position.x += (Math.round(X) - X) * PX; sheet.position.y += (Math.round(Y) - Y) * PX;
  } };
}
sketch('lp0-on-fire-drivers', printer, 1.45, 1.19, 0, 8);

// ================================================================ the cat and the shadow that gets there first
const ORANGE = '#f58a32', DEEP = '#c9581f', CREAM = '#ffe9c4', GOLD = '#ffc928';
function gait(d, o, len, h) { const p = (((d / len + o) % 1) + 1) % 1, a = len * 0.3; if (p < 0.6) return { x: a - 2 * a * (p / 0.6), y: 0 }; const q = (p - 0.6) / 0.4; return { x: -a + 2 * a * (0.5 - 0.5 * cos(PI * q)), y: h * sin(PI * q) }; }
function cat(p) {
  const C = grp(p), B = grp(C, 0, 0.44, 0); ball(B, ORANGE, 0.23, 0, 0, 0, 1.5, 1, 0.95); ball(B, CREAM, 0.17, 0.12, -0.07, 0, 1.2, 0.95, 1.1); for (const x of [-0.17, -0.02, 0.13]) { const o = add(B, new THREE.TorusGeometry(0.205, 0.03, 6, 14, 2.2), DEEP, x - 0.03, 0.005, 0); o.rotation.set(0, PI / 2, 0); o.rotation.z = 0; o.geometry.rotateZ(PI / 2 - 1.1); o.scale.y = x < -0.1 ? 0.97 : 1.03; }
  const HD = grp(C), h = grp(HD); ball(h, ORANGE, 0.245, 0, 0, 0, 1, 0.92, 1.12); ball(h, CREAM, 0.12, 0.17, -0.075, 0, 0.95, 0.75, 1.25); ball(h, '#ff7f8f', 0.035, 0.285, -0.03, 0);
  const ears = [-1, 1].map((s) => { const e = grp(h, -0.02, 0.15, s * 0.155); const a = add(e, new THREE.ConeGeometry(0.12, 0.26, 4), ORANGE, 0, 0.09, 0); a.scale.x = 0.6; const b = add(e, new THREE.ConeGeometry(0.075, 0.17, 4), '#ffb0a0', 0.035, 0.075, 0); b.scale.x = 0.6; return { e, s }; });
  const eyes = [-1, 1].map((s) => { const e = grp(h, 0.175, 0.045, s * 0.125); e.rotation.y = -s * 0.45; ball(e, '#ffffff', 0.075, 0, 0, 0, 0.6, 1, 1); const q = ball(e, INK, 0.045, 0.035, 0, 0, 0.6, 1.2, 1); return { e, q }; });
  const jaw = ball(h, '#7a2230', 0.06, 0.225, -0.135, 0, 0.8, 0.8, 1); const neck = limb(C, ORANGE, 0.17, 0.15), legs = [[0.22, 1, 0], [0.22, -1, 0.5], [-0.24, 1, 0.5], [-0.24, -1, 0]].map(([x, s, o]) => ({ x, s, o, l: limb(C, ORANGE, 0.085, 0.062), f: ball(C, CREAM, 0.08, 0, 0, 0, 1.25, 0.7, 1) }));
  const tl = Array.from({ length: 5 }, (_, i) => limb(C, i > 3 ? CREAM : i % 2 ? DEEP : ORANGE, 0.062 - i * 0.003, 0.059 - i * 0.003));
  // q: x (where), yaw, sit, d (distance walked), go (0..1), look (head up or down), aside (head to the viewer), ears, reach (a point for the near front paw), k (how far it is there), shut (eyes), jaw, sway
  const rx = (x, y, a) => [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a)];
  return { C, h, pose(q) {
    const sit = q.sit ?? 0, rear = q.rear ?? 0, go = q.go ?? 0, a = 0.75 * sit + 0.85 * rear, by = 0.44 - 0.09 * sit + 0.13 * rear + go * 0.02 * sin(q.d / 0.5 * TAU * 2); C.position.set(q.x, 0, q.z ?? 0); C.rotation.y = q.yaw ?? 0; B.position.set(-0.04 * sit, by, 0); B.rotation.z = a;
    const [nx, ny] = rx(0.27, 0.07, a), hx = nx + 0.13 - 0.04 * sit - 0.04 * sit, hy = by + ny + 0.2 + 0.02 * sit; HD.position.set(hx, hy, 0); h.rotation.set(0, -(q.aside ?? 0), (q.look ?? 0), 'YXZ'); neck([nx - 0.05 - 0.04 * sit, by + ny - 0.03, 0], [hx - 0.04, hy - 0.05, 0]);
    ears.forEach((e) => { e.e.rotation.set(e.s * (0.22 + 0.75 * (q.ears ?? 0)), 0, 0.5 * (q.ears ?? 0)); }); eyes.forEach((e) => e.e.scale.set(1, max(0.12, 1 - 0.9 * (q.shut ?? 0)) * (1 + 0.25 * (q.wide ?? 0)), 1 + 0.25 * (q.wide ?? 0))); jaw.scale.set(0.8, 0.8 * max(0.05, q.jaw ?? 0), 1); jaw.visible = (q.jaw ?? 0) > 0.08;
    for (const l of legs) { const s = gait(q.d ?? 0, l.o, 0.5, 0.1), [jx, jy] = rx(l.x, -0.08, a), front = l.x > 0, hip = [jx - 0.04 * sit, by + jy, l.s * 0.12]; let f = [L(front ? 0.24 : -0.24, front ? 0.24 : 0.02, sit) + s.x * go + (rear && !front ? 0.1 * rear : 0), 0.055 + s.y * go, l.s * (0.12 + (front ? 0 : 0.08 * sit))]; if (front && q.reach) f = L3(f, [q.reach[0], q.reach[1], q.reach[2] + l.s * 0.06], l.s > 0 ? q.k : q.k2 ?? 0); l.l(hip, f); l.f.position.set(...f); }
    const sw = q.sway ?? 0, [tx, ty] = rx(-0.3, 0.02, a); let pt = [tx, by + ty, 0], an = L(2.5, 2.9, sit); tl.forEach((l, i) => { const n = [pt[0] + 0.125 * cos(an), max(0.07, pt[1] + 0.125 * sin(an)), pt[2] + 0.03 * sw * i]; l(pt, n); pt = n; an -= 0.32 + 0.16 * sw * (i / 2); });
  } };
}
function fishy(p) { const f = grp(p); ball(f, GOLD, 0.14, 0, 0, 0, 1.35, 0.85, 0.55); const t = add(f, new THREE.ConeGeometry(0.13, 0.17, 4), '#f09a18', -0.22, 0, 0); t.rotation.z = -PI / 2; t.scale.z = 0.4; for (const s of [-1, 1]) ball(f, INK, 0.028, 0.1, 0.025, s * 0.062); return f; }

function foreshadow() {
  const T = 8.6, HALF = 1.45, CY = 0.88, PX = HALF / 60, G = new THREE.Group(), R = grp(G); R.rotation.y = 0.36;
  const DARK = '#3a2a66', WZ = -0.42, K = 1.36, BOX = 0.9, HOME = -0.74, AT = -0.09, SAT = 0.02, SHOME = -0.6;
  bx(R, '#c9bcf0', 3.16, 1.98, 0.1, 0, 0.95, WZ - 0.06); bx(R, '#8f7fd0', 3.16, 0.08, 1.5, 0, -0.04, 0.24); for (const x of [-0.75, 0, 0.75]) bx(R, '#b9aae6', 0.03, 1.94, 0.012, x, 0.96, WZ - 0.008); for (const y of [0.66, 1.3]) bx(R, '#b9aae6', 3.14, 0.03, 0.012, 0, y, WZ - 0.008);
  // the box that says so
  const X = grp(R, BOX, 0, 0.42); X.rotation.y = 0.19; bx(X, '#4fb3bf', 1.18, 0.44, 0.5, 0, 0.22, 0); bx(X, '#2f8593', 1.26, 0.12, 0.58, 0, 0.47, 0); bx(X, '#fff4d8', 1.1, 0.27, 0.03, 0, 0.22, 0.25);
  const say = canvas(50, 10), sg = say.getContext('2d'); const tw = wide('not here'); write(sg, 'not here', floor((50 - tw) / 2), 0, 1, '#c01f2c'); const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture(say), alphaTest: 0.5 })); label.scale.set(50 * PX, 10 * PX, 1); G.add(label);
  // flat things on the wall: whatever is in here is a shadow
  const wall = free(grp(R, 0, 0, WZ + 0.012)); wall.scale.set(1, 1, 0.012); const flatBox = grp(wall, BOX, 0, 0); bx(flatBox, '#9b89d2', 1.16, 0.66, 0.2, 0, 0.33, 0); bx(flatBox, '#9b89d2', 1.26, 0.14, 0.2, 0, 0.7, 0);
  const real = cat(R), sg2 = grp(wall, 0, 0, 1.6); sg2.scale.set(K, K, K); const ghost = cat(sg2), dark = [], lit = [];
  wall.traverse((o) => { if (o.isMesh) { const own = o.material; o.material = new THREE.MeshBasicMaterial({ color: o.parent === flatBox ? '#9b89d2' : DARK, side: THREE.DoubleSide }); dark.push({ o, d: o.material, l: own, cat: false }); } }); ghost.C.traverse((o) => { const q = dark.find((d) => d.o === o); if (q) q.cat = true; });
  real.C.traverse((o) => { if (o.isMesh) lit.push({ o, l: o.material }); }); const night = new THREE.MeshBasicMaterial({ color: DARK, side: THREE.DoubleSide });
  const fish = free(grp(R)), fb = fishy(fish), no = face(R, BOX + 0.12, 0.74, 0.8), mark = cross(no, '#ff3b30', 0.62), love = face(R, 0, 0, 0), hh = heart(love, '#ff5f8a', 0.36), v = new THREE.Vector3();
  let glow = 0;
  return { G, tick(u) {
    const t = (u % 1) * T;
    // ---- the shadow leaves first, takes the fish out through the shut lid, and waits
    const sx = kf(t, [[0, SHOME], [0.35, SHOME], [1.35, SAT], [6.75, SAT], [7.85, SHOME]]), sgo = env(t, 0.35, 0.5, 1.2, 1.35) + env(t, 6.75, 6.9, 7.7, 7.85), back = env(t, 6.5, 6.78, 7.85, 8.1);
    const dip = env(t, 1.35, 1.6, 1.85, 2.2), hold = env(t, 1.85, 2.2, 4.75, 5.0), high = env(t, 3.75, 4.1, 4.75, 5.0), srear = env(t, 1.8, 2.15, 4.8, 5.15);
    const paw = L3(L3([0.62, 0.32, 0.1], [0.86, 0.84, 0.1], hold), [0.84, 1.0 + 0.03 * sin(t * TAU * 1.5), 0.1], high);
    ghost.pose({ x: sx / K, yaw: PI * back, sit: env(t, 7.9, 8.2, 90, 91) + (1 - S(0.1, 0.35, t)), d: sx / K, go: sgo, look: -0.3 * dip + 0.18 * hold, ears: 0, reach: paw, k: max(dip, hold), k2: 0, rear: 0.62 * srear, sway: sin(t * TAU / T * 6) * 0.8, jaw: 0 });
    // ---- the cat: sits a second longer, trots after it, is turned away, looks round
    const cx = kf(t, [[0, HOME], [1.5, HOME], [2.65, AT], [6.95, AT], [8.05, HOME]]), cgo = env(t, 1.5, 1.65, 2.5, 2.65) + env(t, 6.95, 7.1, 7.9, 8.05), cback = env(t, 6.7, 6.98, 8.05, 8.3);
    const push = env(t, 2.7, 2.85, 3.35, 3.55), sad = env(t, 3.3, 3.55, 4.1, 4.3), lookup = env(t, 4.1, 4.35, 5.35, 5.5), chew = env(t, 5.4, 5.5, 6.45, 6.6), sitc = env(t, 8.1, 8.45, 90, 91) + (1 - S(1.2, 1.5, t));
    const shake = push * 0.02 * sin(t * TAU * 6); X.position.x = BOX + shake;
    real.pose({ x: cx, z: 0.45, yaw: -PI * cback - 0.35 * max(sad, 0.0), sit: sitc + env(t, 5.45, 5.7, 6.45, 6.7), d: cx, go: cgo, look: -0.12 * push - 0.32 * sad + 0.62 * lookup, aside: 0.75 * env(t, 0.3, 0.5, 1.15, 1.35) + 0.6 * sad + 0.75 * chew, ears: sad + 0.25 * push, reach: [0.6 + shake, 0.62, 0.05], k: push, k2: push, rear: 0.7 * push, sway: sin(t * TAU / T * 5 + 1), shut: max(bump(t, 0.75, 0.92), chew, bump(t, 3.7, 3.9)), wide: env(t, 4.15, 4.3, 5.2, 5.4), jaw: env(t, 4.9, 5.1, 5.3, 5.42) + chew * 0.45 * max(0, sin((t - 5.4) * TAU * 2.5)) });
    // ---- for a moment it is the other way round: the shadow has the colours and the cat is only a shadow
    const swap = t > 4.35 && t < 4.95; for (const q of dark) if (q.cat) q.o.material = swap ? q.l : q.d; for (const q of lit) q.o.material = swap ? night : q.l;
    // ---- the fish: flat and dark gold on the wall, then a real one
    R.updateMatrixWorld(true); const fall = min(1, max(0, (t - 4.95) / 0.42)), pw = [sx + (paw[0] + 0.02) * K, (paw[1] + 0.07) * K, WZ + 0.09]; real.h.localToWorld(v.set(0.27, -0.1, 0)); R.worldToLocal(v);
    const e = fall * fall * 0.6 + fall * 0.4; fish.position.set(L(pw[0], v.x, S(0, 1, fall)), L(pw[1], v.y, e) + 0.1 * sin(PI * fall), L(pw[2], v.z, S(0, 1, fall)));
    const on = S(1.75, 1.95, t) * (1 - S(5.75, 6.15, t)); show(fish, on); fish.scale.set(max(0.001, on * L(1.4, 1, fall)), max(0.001, on * L(1.4, 1, fall)), max(0.001, on * L(0.05, 1, S(0, 0.5, fall)))); fb.rotation.z = PI / 2 * (1 - S(0, 1, fall)) + 0.12 * sin(t * TAU * 2) * (1 - fall);
    show(mark, pop(2.8, 3.85, t, 0.26)); love.position.set(cx + 0.45, 1.15 + 0.12 * S(5.6, 6.5, t), 0.6); show(hh, pop(5.65, 6.5, t, 0.14));
    X.getWorldPosition(v); v.y += 0.22; v.x += 0.275 * sin(0.55); v.z += 0.275 * cos(0.55); v.y -= CY; const a = v.dot(RIGHT), b = v.dot(UPWARD); v.y += CY; v.addScaledVector(RIGHT, Math.round(a / PX) * PX - a).addScaledVector(UPWARD, Math.round(b / PX) * PX - b - PX); label.position.copy(v).add(new THREE.Vector3(sin(YAW) * cos(PITCH), sin(PITCH), cos(YAW) * cos(PITCH)).multiplyScalar(0.1));
  } };
}
sketch('foreshadow-ept', foreshadow, 1.45, 0.88, 0, 8.6, [4.35 / 8.6, 4.95 / 8.6]);
