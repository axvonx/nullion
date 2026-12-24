// Set h9: two legends. The imp that can live in anything with a screen, and the nesting doll that hides a door in every doll it makes.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { face as facing, tick, cross, pop, show, burst } from '../lib/signs.js';
import { halo, over, wipe } from '../lib/fx.js';
const PI = Math.PI, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const spring = (k) => S(0, 0.6, k) + 0.22 * sin(PI * clamp((k - 0.35) / 0.65)) ** 2, free = (o) => { o.userData.detached = true; return o; };
const own = (o) => { o.material = o.material.clone(); return o; };
// small signs and letters out of square dots
const dots = (p, c, rows, s, d = 0.05) => { const g = grp(p), w = rows[0].length, h = rows.length; rows.forEach((r, y) => [...r].forEach((k, x) => { if (k === '#') bx(g, c, s, s, d, (x - (w - 1) / 2) * s, ((h - 1) / 2 - y) * s, 0); })); return g; };

// ================= the imp that runs on anything
const IT = 9, IHALF = 1.5, ICY = 0.98, IPX = 60 / IHALF, SKIN = '#7ddc3c', SKIN2 = '#4aa62a', HORN = '#fff0c4', EYE = '#ffe23c', GLOW = '#8dff4a';
const horn = (p, s, k = 1) => tube(p, HORN, [[0, -0.03, 0], [s * 0.09 * k, 0.05 * k, 0], [s * 0.15 * k, 0.15 * k, 0], [s * 0.11 * k, 0.27 * k, 0]], 0.042 * k);
const tailOf = (p, x, y, z, s) => { const g = grp(p, x, y, z); tube(g, SKIN2, [[0, 0, 0], [s * 0.12, -0.05, 0], [s * 0.2, 0.06, 0], [s * 0.17, 0.2, 0]], 0.028); const c = add(g, new THREE.ConeGeometry(0.075, 0.14, 4), SKIN2, s * 0.165, 0.26, 0); c.scale.z = 0.5; return g; };
// his face as a screen shows it: slanted eyes and a row of teeth, in the screen's own dots
function pixelFace(p, s, ink, w) { const g = grp(p), open = w > 6 ? ['##....##', '###..###', '.##..##.'] : ['#..#'], mouth = w > 6 ? ['#......#', '########', '.#.##.#.'] : ['#..#', '.##.'];
  const e = dots(g, ink, open, s, 0.02), shut = dots(g, ink, w > 6 ? ['.##..##.'] : ['....'], s, 0.02), q = dots(g, ink, mouth, s, 0.02); e.position.y = s * (w > 6 ? 2 : 1.5); shut.position.y = s * (w > 6 ? 1.5 : 0.5); q.position.y = -s * (w > 6 ? 2 : 1); return { g, e, shut, q }; }
function imp(p) {
  const G = free(grp(p)), b = grp(G); ball(b, SKIN, 0.15, 0, -0.2, 0, 1, 1.15, 0.85); ball(b, '#d6f59a', 0.1, 0, -0.2, 0.07, 1, 1.15, 0.7);
  const h = grp(b, 0, 0.08, 0.02); ball(h, SKIN, 0.235, 0, 0, 0, 1.12, 0.92, 0.95);
  for (const s of [-1, 1]) { const e = add(h, new THREE.ConeGeometry(0.075, 0.24, 5), SKIN, s * 0.32, 0.02, 0); e.rotation.z = -s * 1.35; e.scale.z = 0.5; const o = horn(h, s); o.position.set(s * 0.1, 0.19, 0);
    const y = ball(h, EYE, 0.075, s * 0.1, 0.045, 0.185, 1.1, 1, 0.5); y.rotation.z = s * 0.4; ball(h, INK, 0.036, s * 0.085, 0.035, 0.225, 1, 1.2, 0.5); }
  const mo = ball(h, '#3a1020', 0.1, 0, -0.085, 0.165, 1.3, 0.55, 0.55); for (const x of [-0.07, 0, 0.07]) bx(h, '#ffffff', 0.036, 0.04, 0.03, x, -0.06, 0.215);
  const arms = [-1, 1].map((s) => { const a = grp(b, s * 0.12, -0.12, 0.02); rod(a, SKIN, [0, 0, 0], [s * 0.23, 0.02, 0], 0.045, 0.036); ball(a, SKIN, 0.062, s * 0.25, 0.02, 0); return { a, s }; });
  const legs = [-1, 1].map((s) => { const a = grp(b, s * 0.075, -0.33, 0); rod(a, SKIN, [0, 0.02, 0], [0, -0.17, 0], 0.05, 0.04); ball(a, SKIN2, 0.062, 0, -0.18, 0.03, 1, 0.7, 1.4); return { a, s }; });
  const t = tailOf(b, 0.09, -0.27, -0.08, 1); return { G, b, h, arms, legs, t };
}
const MACH = [-1.21, -0.07, 1.13], SIZE = [0.86, 1, 0.86]; // where the three machines stand
export function machines(R) {
  const made = [];
  const start = (x) => { const g = grp(R, x, 0, 0), B = grp(g), cols = []; const paint = (o, c) => { own(o); const f = new THREE.Color(c), l = f.r * 0.3 + f.g * 0.59 + f.b * 0.11, d = new THREE.Color(l, l, l * 1.12).lerp(new THREE.Color('#5b6075'), 0.45).lerp(f, 0.22); cols.push([o.material, f, d]); return o; }; return { x, g, B, cols, paint, parts: [] }; };
  const legsFor = (M, dx, z = 0) => { M.legs = [-1, 1].map((s) => { const a = grp(M.B, s * dx, 0.03, z); rod(a, SKIN, [0, 0, 0], [0, -0.2, 0], 0.05, 0.042); ball(a, SKIN2, 0.07, 0, -0.215, 0.035, 1, 0.65, 1.5); return { a, s }; }); };
  const armsFor = (M, dx, y) => { M.arms = [-1, 1].map((s) => { const a = grp(M.B, s * dx, y, 0.02); rod(a, SKIN, [-s * 0.03, 0, 0], [s * 0.14, 0, 0], 0.045, 0.036); ball(a, SKIN, 0.06, s * 0.16, 0, 0); return { a, s }; }); };
  const hornsFor = (M, dx, y, k = 1, x0 = 0) => { M.horns = [-1, 1].map((s) => { const a = grp(M.B, x0 + s * dx, y, 0); horn(a, s, k); return a; }); };
  const screen = (M, x, y, z, w, h, frame, lit, ink, dot, fw) => { M.paint(bx(M.B, frame, w + 0.08, h + 0.08, 0.04, x, y, z), frame); const s = own(bx(M.B, lit, w, h, 0.03, x, y, z + 0.02)); M.scr = { o: s, on: new THREE.Color(lit), off: new THREE.Color('#1c2130') }; const g = grp(M.B, x, y, z + 0.045); M.face = pixelFace(g, dot, ink, fw); M.at = [x, y, z + 0.05]; };
  { const M = start(MACH[0]); M.paint(bx(M.B, '#4a5fd0', 0.66, 0.94, 0.17, 0, 0.47, 0), '#4a5fd0'); screen(M, 0, 0.69, 0.085, 0.5, 0.34, '#24306e', '#c9e86a', '#1d3a12', 0.044, 8); M.keys = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const k = c === 3 ? '#ff9a3c' : '#eef0ff'; M.keys.push([M.paint(bx(M.B, k, 0.1, 0.085, 0.05, -0.2 + c * 0.133, 0.38 - r * 0.125, 0.1), k), r, c]); }
    legsFor(M, 0.18); armsFor(M, 0.33, 0.48); hornsFor(M, 0.2, 0.93); M.tail = tailOf(M.B, 0.3, 0.16, -0.06, 1); M.top = 1.42; made.push(M); }
  { const M = start(MACH[1]), CAP = '#ff5fa8', Y = 0.185; // the test lies on its side; the two pink lines in its window become his eyes
    for (const [o, c] of [[bx(M.B, '#ffffff', 0.92, 0.3, 0.13, 0.04, Y, 0), '#ffffff'], [ball(M.B, '#ffffff', 0.15, 0.5, Y, 0, 0.55, 1, 0.43), '#ffffff'], [bx(M.B, CAP, 0.32, 0.36, 0.17, -0.4, Y, 0), CAP], [ball(M.B, CAP, 0.18, -0.56, Y, 0, 0.4, 1, 0.47), CAP], [ball(M.B, '#c9b9dc', 0.215, 0.1, Y, 0.055, 1.12, 0.66, 0.2), '#c9b9dc']]) M.paint(o, c);
    for (const x of [0.4, 0.45, 0.5]) M.paint(bx(M.B, '#c9b9dc', 0.022, 0.15, 0.02, x, Y, 0.068), '#c9b9dc');
    M.cols.forEach((c) => c[2].lerp(c[1], 0.45)); const o = own(ball(M.B, '#fffafc', 0.19, 0.1, Y, 0.07, 1.12, 0.64, 0.2)); M.scr = { o, on: new THREE.Color('#fffafc'), off: new THREE.Color('#dcd8e4') }; M.at = [0.1, Y, 0.12];
    M.lines = [-1, 1].map((k) => { const g = grp(M.B, 0.1 + k * 0.075, Y, 0.112); bx(g, '#f0207c', 0.05, 0.17, 0.02, 0, 0, 0); return { g, k }; }); const g = grp(M.B, 0.1, Y - 0.062, 0.114); dots(g, '#c01060', ['#....#', '.####.'], 0.03, 0.02); M.face = { g, e: grp(g), shut: grp(g) };
    legsFor(M, 0.42, 0.04); const front = M.legs; legsFor(M, 0.3, -0.05); M.legs.push(...front); hornsFor(M, 0.12, Y + 0.13, 0.95, 0.1); M.top = 0.9; made.push(M); }
  { const M = start(MACH[2]), RED = '#f0622e'; M.g.rotation.y = -0.12; M.paint(bx(M.B, RED, 0.62, 0.3, 0.34, 0.27, 0.42, 0), RED); M.paint(bx(M.B, RED, 0.56, 0.62, 0.38, -0.2, 0.62, 0), RED); M.paint(bx(M.B, '#ffd9a8', 0.66, 0.07, 0.44, -0.2, 0.96, 0), '#ffd9a8'); M.paint(rod(M.B, '#6b7088', [0.36, 0.55, 0], [0.36, 0.82, 0], 0.035), '#6b7088'); M.paint(bx(M.B, '#ffe9a0', 0.04, 0.12, 0.24, 0.59, 0.45, 0), '#ffe9a0');
    screen(M, -0.2, 0.71, 0.19, 0.42, 0.3, '#7a2a18', '#ffd34a', '#5a1420', 0.044, 8);
    M.wheels = [[-0.26, 0.27, 0.27], [0.42, 0.17, 0.17]].map(([x, y, r]) => { const w = []; for (const s of [-1, 1]) { const g = grp(M.g, x, y, s * 0.24), t = add(g, new THREE.CylinderGeometry(r, r, 0.13, 14), '#2a2c3c'); t.rotation.x = PI / 2; const c = M.paint(add(g, new THREE.CylinderGeometry(r * 0.55, r * 0.55, 0.15, 12), '#ffd34a'), '#ffd34a'); c.rotation.x = PI / 2; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, b = bx(g, '#2a2c3c', 0.08, 0.06, 0.12, cos(a) * r, sin(a) * r, 0); b.rotation.z = a; } bx(g, '#8a4a20', r * 0.9, 0.05, 0.165, 0, 0, 0); w.push(g); } rod(M.g, '#3a3d50', [x, y, -0.24], [x, y, 0.24], 0.05); return { w, y }; });
    hornsFor(M, 0.17, 0.98, 1.05, -0.2); M.tail = tailOf(M.B, -0.46, 0.55, 0, -1); M.top = 1.5; M.puff = [0, 1, 2].map(() => free(ball(M.g, '#c9ccdc', 0.07, 0.36, 0.9, 0))); made.push(M); }
  made.forEach((M, i) => { M.k = SIZE[i]; M.g.scale.setScalar(M.k); M.top *= M.k; }); return made;
}
// when each machine is alive: [on, off] pairs in seconds; the calculator is alive across the seam of the loop
const LIVE = [[[-9, 1.72], [6.72, 99]], [[2.72, 4.22], [6.95, 8.4]], [[5.18, 8.4]]];
const liveAt = (i, t) => LIVE[i].reduce((v, [a, b]) => max(v, spring(clamp((t - a) / 0.36)) * (1 - S(b, b + 0.2, t))), 0);
const FLY = [[0, 0, 1, 1.35, 2.72, 2.02], [0, 1, 2, 3.85, 5.18, 2.02], [0, 2, 0, 5.8, 6.72, 2.02], [1, 2, 1, 6.2, 6.95, 1.75]]; // imp, from, to, starts, is in, height
function runs() {
  const G = new THREE.Group(), R = grp(G, 0, 0, 0); R.rotation.y = 0.47; const M = machines(R), I = [imp(R), imp(R)], beat = (t) => Math.abs(sin(PI * t * 2)); let glow = [0, 0, 0];
  const signs = facing(G, 0, 0, 0), q = [1, 2].map((i) => dots(grp(R, MACH[i] + (i === 2 ? -0.17 : 0.1), M[i].top - 0.12, 0.1), '#ffe23c', ['.###.', '#...#', '...#.', '..#..', '.....', '..#..'], 0.05)), ok = [1, 2].map((i) => { const g = free(grp(R, MACH[i] + (i === 2 ? -0.17 : 0.1), M[i].top + (i === 2 ? 0.08 : 0.3), 0.1)); tick(g, '#ffe23c', 0.4); return g; }); q.forEach((g) => free(g));
  const dead = new THREE.Color();
  return { G, tick(u) {
    const t = u * IT, all = env(t, 6.7, 6.95, 8.2, 8.4);
    M.forEach((K, i) => { const k = liveAt(i, t), on = clamp(k), hop = beat(t + (all > 0.5 ? 0 : 0)) * on * (i === 2 ? 0.09 : 0.13), side = sin(PI * t * 2) * on, crouch = i === 0 ? env(t, 1.1, 1.3, 1.35, 1.6) : i === 1 ? env(t, 3.6, 3.8, 3.85, 4.1) : max(env(t, 5.5, 5.7, 5.8, 5.95), env(t, 6.02, 6.18, 6.22, 6.4));
      glow[i] = on * (1 - 0.7 * crouch); for (const [mat, f, d] of K.cols) mat.color.copy(d).lerp(f, S(0.1, 0.7, on)); K.scr.o.material.color.copy(K.scr.off).lerp(K.scr.on, S(0.3, 0.8, on)); K.scr.o.material.emissive.copy(K.scr.on).multiplyScalar(0.25 * S(0.3, 0.8, on));
      const leg = K.legs ? 0.235 * k * (1 - 0.45 * crouch) : 0; K.B.position.y = leg + hop + (K.legs ? 0 : 0.02 * on * sin(TAU * t * 8)); K.B.rotation.z = 0.1 * side * (1 - crouch) * (i ? 0.45 : 1) + (i === 2 ? 0.1 * bump(t, LIVE[i][0][0] - 0.02, LIVE[i][0][0] + 0.25) : 0); K.g.position.y = 0;
      K.legs?.forEach(({ a, s }) => { a.visible = k > 0.08; a.scale.set(max(0.05, on), max(0.05, k * (1 - 0.45 * crouch)), max(0.05, on)); a.rotation.z = s * 0.22 * on + 0.25 * side; });
      K.arms?.forEach(({ a, s }) => { a.visible = k > 0.08; a.scale.setScalar(max(0.05, k)); a.rotation.z = s * (0.65 + 0.5 * side * s) - s * 1.1 * crouch; });
      K.horns.forEach((a, j) => { const h = clamp(k) * (1 + 0.6 * max(0, k - 1)); a.visible = h > 0.08; a.scale.setScalar(max(0.05, h)); }); if (K.tail) { K.tail.visible = k > 0.08; K.tail.scale.setScalar(max(0.05, k)); K.tail.rotation.z = 0.35 * sin(TAU * t * 2 + i); }
      const f = K.face, wink = max(bump(t, 0.5, 0.72), bump(t, 3.1, 3.32), bump(t, 7.5, 7.72)) > 0.5; f.g.visible = on > 0.55; f.e.visible = !wink; f.shut.visible = wink; if (K.lines) K.lines.forEach(({ g, k: s }) => { const a = S(0.3, 0.8, on); g.rotation.z = s * -0.5 * a; g.scale.y = L(1, wink ? 0.2 : 0.58, a); g.position.y = 0.185 + 0.035 * a; }); else { f.g.position.y = K.legs ? 0.012 * side : 0; f.g.position.x = floor(side * 1.4 + 0.5) * 0.012; }
      K.keys?.forEach(([o, r, c], j) => { o.position.z = 0.1 - 0.03 * on * ((floor(t * 4) * 5 + j * 7) % 12 < 3 ? 1 : 0); });
      if (K.wheels) { const roll = -(TAU * 2) * S(5.2, 8.4, t); K.wheels.forEach(({ w, y }, j) => w.forEach((g) => { g.rotation.z = roll * (j ? 1.5 : 1) * 1; g.position.y = y + hop * 0.9; })); K.g.children.filter((o) => o.geometry?.type === 'CylinderGeometry').forEach((o, j) => { o.position.y = K.wheels[j].y + hop * 0.9; });
        K.puff.forEach((o, j) => { const c = (t * 1.5 + j / 3) % 1; show(o, on * sin(PI * c) * 1.1); o.position.set(0.36 - 0.12 * c, 0.86 + 0.42 * c + hop, 0); }); } });
    // the imp himself, between two machines: he climbs out of the glass, leaps, and goes in head first
    I.forEach((P, n) => { const f = FLY.find(([j, , , a, b]) => j === n && t > a && t < b); P.G.visible = !!f; if (!f) return; const [, from, to, a, b, top] = f, quick = b - a < 1, s = (t - a) / (b - a), c0 = quick ? 0.12 : 0.34, out = S(0, c0 * 0.8, s), fly = clamp((s - c0) / (0.86 - c0)), into = S(0.82, 1, s);
      const A = M[from], B = M[to], p0 = [A.x + A.at[0] * A.k, (A.at[1] + A.B.position.y) * A.k, A.at[2] * A.k], p1 = [B.x + B.at[0] * B.k, B.at[1] * B.k, B.at[2] * B.k], sz = L(0.12, 0.82, out) * L(1, 1.12, sin(PI * fly)) * L(1, 0.13, into), h = top - max(p0[1], p1[1]) - 0.1;
      P.G.scale.setScalar(sz); P.G.position.set(L(p0[0], p1[0], fly), L(p0[1], p1[1], fly) + h * sin(PI * fly) ** 0.85 + 0.12 * out * (1 - fly) + (p1[1] < 0.4 ? 0.3 * S(0.45, 0.85, fly) * (1 - into) : 0), L(p0[2], p1[2], fly) + 0.1 + 0.26 * out * (1 - into));
      const way = Math.sign(p1[0] - p0[0]), dive = S(0.45, 0.95, fly); P.b.rotation.z = -way * (0.5 * bump(fly, 0, 0.6) + PI * 0.85 * dive) ; P.arms.forEach(({ a: q2, s: k }) => { q2.rotation.z = k * L(L(-0.5, 0.95, S(0, 0.25, fly)), 1.35, dive) + 0.25 * sin(t * 26) * (1 - fly) * out; }); P.legs.forEach(({ a: q2, s: k }) => { q2.rotation.z = k * L(0.15, 0.55, S(0, 0.3, fly)) + 0.35 * sin(t * 30 + k) * fly; }); P.t.rotation.z = 0.5 * sin(t * 18); });
    q.forEach((g, i) => { show(g, i ? pop(3.0, 4.7, t, 0.18) : pop(0.45, 2.3, t, 0.18)); g.position.y = 0.04 * sin(TAU * t); }); ok.forEach((g, i) => show(g, i ? pop(5.2, 5.85, t, 0.16) : pop(2.85, 3.75, t, 0.16)));
  }, post(c) { // every screen he is in throws his green light on what stands round it
    if (max(...glow) < 0.05) return c; let o = c; const X = MACH.map((x) => 75 + IPX * x * cos(0.08)), cut = [0, Math.round(75 + IPX * -0.66), Math.round(75 + IPX * 0.52), W], r = document.createElement('canvas'); r.width = W; r.height = H; const g = r.getContext('2d'); g.drawImage(c, 0, 0);
    glow.forEach((k, i) => { if (k < 0.05) return; o = halo(halo(c, '#d8ff7a', 1, 1.2 * k), '#3fae2e', 3, 0.8 * k); const x = cut[i], w = cut[i + 1] - x; g.clearRect(x, 0, w, H); g.drawImage(o, x, 0, w, H, x, 0, w, H); }); return r; } };
}
sketch('runs-on-anything-application', runs, IHALF, ICY, 0, IT, []);

// ================= the nesting doll: what it was built from is clean, and it still hangs a door on every doll it makes
const BACKAT = 6.45, DT = 9, DHALF = 1.2, DCY = 0.84, DPX = 60 / DHALF, AX = -0.5, BX = 0.74, SEAM = 0.55, BLUE = '#2f7fd8', TEAL = '#25b8a6', CREAM = '#ffe9c8', RED = '#f0303c';
const lathe = (p, c, P) => add(p, new THREE.LatheGeometry(P.map(([x, y]) => new THREE.Vector2(x, y)), 20), c);
const doorOf = (p) => { const g = grp(p), strips = []; for (let i = 0; i < 4; i++) { const s = grp(g, 0, 0.12 - i * 0.08, 0); bx(s, '#7a0f22', 0.27, 0.08, 0.03, 0, 0, 0); bx(s, RED, 0.2, i === 0 ? 0.045 : 0.08, 0.045, 0, i === 0 ? -0.0175 : 0, 0.004); if (i === 2) ball(s, '#ffe14a', 0.03, 0.055, 0.02, 0.03); strips.push(s); } return { g, strips }; };
export function doll(p) {
  const G = grp(p), Q = grp(G), low = grp(Q), hinge = grp(Q, -0.42, SEAM, 0), up = grp(hinge, 0.42, -SEAM, 0);
  lathe(low, BLUE, [[0, 0.01], [0.27, 0.01], [0.33, 0.08], [0.4, 0.28], [0.425, 0.46], [0.42, SEAM]]); const inside = lathe(low, '#5a0c1c', [[0, 0.44], [0.36, 0.44], [0.4, SEAM - 0.005]]); own(inside); inside.material.emissive.set('#c01228');
  const ap = add(low, new THREE.SphereGeometry(0.43, 18, 12, PI / 2 - 0.62, 1.24, PI * 0.28, PI * 0.56), CREAM, 0, 0.36, 0.012); ap.scale.set(1, 0.72, 1);
  const seam = own(add(low, new THREE.TorusGeometry(0.425, 0.018, 6, 28), '#17406f', 0, SEAM, 0)); seam.rotation.x = PI / 2;
  lathe(up, TEAL, [[0.42, SEAM], [0.4, 0.66], [0.33, 0.8], [0.29, 0.86], [0.31, 0.97], [0.3, 1.09], [0.23, 1.21], [0.11, 1.28], [0, 1.3]]); lathe(up, '#0f5f5a', [[0.4, SEAM + 0.005], [0.3, 0.68], [0, 0.7]]);
  const cc = dots(up, '#fff7dc', ['.##..##', '#...#..', '#...#..', '.##..##'], 0.04, 0.06); cc.position.set(0, 0.7, 0.375); cc.rotation.x = -0.5;
  ball(up, CREAM, 0.235, 0, 1.03, 0.115, 1, 0.92, 0.92); add(up, new THREE.SphereGeometry(0.24, 16, 6, 0, TAU, 0, 0.95), '#7a3f22', 0, 1.035, 0.115).scale.set(1, 0.94, 0.94);
  const eyes = [-1, 1].map((s) => { ball(up, '#ff9f98', 0.045, s * 0.15, 0.95, 0.275, 1.1, 0.8, 0.5); const e = grp(up, s * 0.085, 1.045, 0.31); ball(e, '#ffffff', 0.056, 0, 0, 0, 1, 1.15, 0.5); const b = ball(e, INK, 0.034, 0, 0, 0.022, 1, 1.1, 0.5); return { e, b }; });
  const smile = add(up, new THREE.TorusGeometry(0.055, 0.015, 5, 12, PI), '#a3242c', 0, 0.955, 0.325); smile.rotation.z = PI; const oh = ball(up, '#a3242c', 0.034, 0, 0.935, 0.325, 1, 1.1, 0.5);
  const d = doorOf(low); d.g.position.set(0, 0.315, 0.437); d.g.rotation.x = 0.1; return { G, Q, low, hinge, up, inside, seam, eyes, smile, oh, door: d };
}
// whatever is red shines: on the inside of the doll, along the arm, and round the door it leaves behind
const layer = (f) => { const c = document.createElement('canvas'); c.width = W; c.height = H; f(c.getContext('2d')); return c; };
function burning(c) { let any = 0; const red = layer((g) => { g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { if (d[i] > 185 && d[i + 1] < 85 && d[i + 2] < 110) any++; else d[i + 3] = 0; } g.putImageData(im, 0, 0); }); return any > 8 ? over(halo(red, '#e02a48', 5, 0.8 * min(1, any / 260)), c) : c; }
function trusting() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.5; const A = doll(R), B = doll(R); 
  const arm = free(grp(R)), skin = own(new THREE.Mesh(new THREE.BufferGeometry(), m(RED))); skin.frustumCulled = false; arm.add(skin); const hand = grp(arm); ball(hand, RED, 0.085, 0, 0, 0, 1, 1, 0.8); const fingers = [-0.8, 0, 0.8].map((a) => rod(hand, RED, [sin(a) * 0.05, -cos(a) * 0.05, 0.02], [sin(a) * 0.17, -cos(a) * 0.17, -0.02], 0.034, 0.028)); const held = doorOf(hand); held.g.position.set(0, -0.15, -0.075);
  const TIP = [BX, 0.42, 0.6], path = new THREE.CubicBezierCurve3(new THREE.Vector3(AX + 0.06, 0.44, 0.05), new THREE.Vector3(AX + 0.12, 1.45, 0.2), new THREE.Vector3(BX + 0.0, 1.6, 0.95), new THREE.Vector3(...TIP));
  const rub = free(grp(R)); bx(rub, '#ff8fb8', 0.17, 0.17, 0.12, -0.1, 0, 0); bx(rub, '#5b8cff', 0.2, 0.17, 0.12, 0.085, 0, 0); bx(rub, '#ffffff', 0.05, 0.18, 0.13, 0.0, 0, 0);
  const ok = facing(G, 0, 0, 0), tk = tick(ok, '#7dff6a', 0.46), no = cross(ok, '#ff6e60', 0.46), crumbs = grp(R, BX, 0.26, 0.55), fx = burst(crumbs, 7, (g) => bx(g, '#a01c30', 0.05, 0.05, 0.05, 0, 0, 0), 0.42, 0.05); let gone = 0;
  const look = (D, t, x, y, wide, shut, oh) => { D.eyes.forEach(({ e, b }) => { e.scale.set(1 + 0.25 * wide, (1 + 0.25 * wide) * (1 - 0.88 * shut), 1); b.position.set(0.026 * x, 0.028 * y, 0.022); }); D.smile.visible = !(D.oh.visible = oh); };
  return { G, tick(u) {
    const t = u * DT, open = spring(clamp((t - 0.6) / 0.4)) * (1 - S(3.02, 3.3, t)), sly = env(t, -1, -0.5, 0.6, 0.75);
    // the old doll
    A.G.visible = t < 5.75; A.G.position.x = AX; A.hinge.rotation.z = 0.86 * open; const sq = 0.09 * bump(t, 0.38, 0.64) - 0.05 * bump(t, 0.62, 0.9) + 0.05 * bump(t, 3.25, 3.5); A.Q.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5); A.Q.rotation.z = 0.03 * sin(TAU * t * 7) * env(t, 0.15, 0.25, 0.45, 0.6);
    const red = max(env(t, 0.1, 0.3, 0.6, 0.75), open > 0.05 ? 1 : 0); A.seam.material.color.set('#17406f').lerp(new THREE.Color('#ff3040'), red); A.seam.material.emissive.set('#ff2030').multiplyScalar(0.6 * red); A.inside.material.emissive.setRGB(0.55, 0.02, 0.08);
    const whistle = env(t, 3.35, 3.5, 5.2, 5.3); look(A, t, t < 0.8 ? 0.9 * sly : whistle ? -whistle : 0.2, whistle, 0, max(0.4 * sly, bump(t, 4.3, 4.48), t > 0.85 && t < 3.05 ? 0.55 : 0), whistle > 0.5); A.G.rotation.y = -0.14 * whistle;
    // the new one: rises out small, lands, is given its door, is cleaned, and takes the old one's place
    const born = clamp((t - 0.9) / 0.62), fly = S(0.3, 1, born), walk = S(7.95, 8.8, t), size = L(0.42, 1, S(0.15, 0.95, born)), land = bump(t, 1.46, 1.72), slap = bump(t, 2.36, 2.6), back = clamp((t - BACKAT) / 0.32), shove = bump(t, BACKAT - 0.12, BACKAT + 0.3), hop = walk > 0 && walk < 1 ? Math.abs(sin(PI * 2 * clamp((t - 7.95) / 0.85))) : 0; B.G.visible = born > 0.01;
    B.G.position.set(L(AX + 0.17, BX, fly) + (AX - BX) * walk, L(0.42, 0, fly) + 0.72 * sin(PI * born) * (born < 1 ? 1 : 0) + 0.13 * hop, 0.12 * sin(PI * born) * (born < 1 ? 1 : 0)); B.G.scale.setScalar(size); const s2 = 0.16 * land + 0.05 * bump(t, 4.75, 5.0) - 0.05 * bump(t, 4.95, 5.2) + 0.09 * bump(t, BACKAT - 0.3, BACKAT) - 0.08 * shove + 0.06 * bump(t, 8.74, 8.95); B.Q.scale.set(1 + s2 * 0.5, 1 - s2, 1 + s2 * 0.5);
    B.Q.rotation.x = -0.16 * slap - 0.12 * shove; B.Q.rotation.z = (born < 1 ? -0.35 * sin(PI * born) : 0) + 0.02 * sin(TAU * t * 5) * (env(t, 3.75, 3.85, 4.6, 4.7) + 1.6 * env(t, BACKAT - 0.45, BACKAT - 0.35, BACKAT - 0.05, BACKAT + 0.05)) + 0.06 * sin(PI * 2 * clamp((t - 7.95) / 0.85)); const sad = env(t, 2.45, 2.55, 4.6, 4.8), oops = env(t, BACKAT + 0.02, BACKAT + 0.1, 7.35, 7.5), wicked = S(7.4, 7.6, t);
    look(B, t, 0.9 * wicked, -max(sad, oops), max(bump(t, 2.35, 3.0), oops), max(env(t, 4.85, 4.95, 5.5, 5.6), 0.4 * wicked), sad > 0.4 || oops > 0.4);
    // the red arm brings the door
    const e = env(t, 1.66, 2.4, 2.55, 3.02); arm.visible = e > 0.02; if (e > 0.02) { const P = Array.from({ length: 15 }, (_, i) => path.getPoint(e * i / 14)); skin.geometry.dispose(); skin.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 28, 0.05, 7); hand.position.copy(P[14]); const d = path.getTangent(e); hand.rotation.z = Math.atan2(d.x, -d.y) * (1 - S(0.7, 1, e)); hand.scale.setScalar(L(0.5, 1, S(0.02, 0.3, e))); }
    held.g.visible = t < 2.42; B.door.g.visible = (t >= 2.42 && t < 4.7) || back > 0.02; const pops = t > 5 ? max(0.05, spring(back)) : 1; B.door.g.scale.setScalar(pops); B.door.g.position.z = 0.437 + 0.1 * bump(t, BACKAT, BACKAT + 0.35);
    const hot = env(t, BACKAT - 0.45, BACKAT - 0.2, BACKAT + 0.3, BACKAT + 0.6); B.seam.material.color.set('#17406f').lerp(new THREE.Color('#ff3040'), hot); B.seam.material.emissive.set('#ff2030').multiplyScalar(0.6 * hot);
    // you rub it out
    const r = clamp((t - 3.8) / 0.85), inn = S(3.5, 3.8, t), off = S(4.68, 4.92, t); show(rub, inn * (1 - off)); rub.position.set(BX + 0.13 * sin(TAU * r * 4) + 0.35 * (1 - inn) + 0.35 * off, 0.4 - 0.27 * r + 0.3 * (1 - inn) + 0.1 * off, 0.56 + 0.08 * (1 - inn) + 0.08 * off); rub.rotation.z = 0.35 + 0.12 * sin(TAU * r * 4); B.door.strips.forEach((s, i) => { s.visible = t > 5 || r < (i + 0.75) / 4; }); fx(clamp((t - 3.95) / 0.95));
    tk.position.set(L(BX, AX, walk) * 0.98, 1.68, 0); show(tk, pop(4.8, BACKAT + 0.1, t, 0.14)); no.position.copy(tk.position); show(no, pop(BACKAT + 0.1, 8.0, t, 0.14)); gone = S(5.2, 5.75, t);
  }, post(c0) { const c = burning(c0); if (gone <= 0 || gone >= 1) return c; const x = Math.round(75 + DPX * 0.12), o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); g.drawImage(wipe(c, 0.86 - 0.86 * gone, TAU / 4, 0.12, '#fff2b0'), 0, 0, x, H, 0, 0, x, H); g.drawImage(c, x, 0, W - x, H, x, 0, W - x, H); return o; } };
}
sketch('trusting-trust-bytecode', trusting, DHALF, DCY, 0, DT, []);
