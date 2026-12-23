// Agent 3: silverfish, ant, kangaroo, cuckoo chick, jigsaw piece, moles, ducks, owl. Every creature faces +x.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI, bump = (a, b, u) => hump(a, b, u), pulse = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)), head = (dx, dz) => Math.atan2(-dz, dx);
// an eye that looks mostly along +x and outward to the side s (-1 or 1)
function eye(p, x, y, z, r, s = z < 0 ? -1 : 1) { const g = grp(p, x, y, z); ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.6, 0, s * r * 0.3); return g; }
const loose = (o) => { o.userData.detached = true; return o; }; // floors, crumbs, things that are meant to come apart
function extrude(p, c, shape, depth, z = 0) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, z - depth / 2); return add(p, g, c); }

// ---- shared motion helpers: nothing steps, everything eases
const clamp = (v, a, b) => min(b, max(a, v)), mix = (a, b, k) => a + (b - a) * k, mod1 = (v) => ((v % 1) + 1) % 1;
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // 0 -> 1 -> 0, flat at both ends
// eyelids: each time is a moment (in loop fractions) to blink; w is the blink's width
const blink = (u, times, w) => 1 - 0.88 * min(1, times.reduce((n, t) => n + hump(t - w / 2, t + w / 2, u), 0));
const UP = new THREE.Vector3(0, 1, 0);
// a limb that always reaches from a to b, so it stays joined at both ends
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const n = d.length(); o.scale.y = n; o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.quaternion.setFromUnitVectors(UP, d.normalize()); }; }
// a planted gait: dist = how far the body has gone, D = one stride. Returns the foot's offset from its hip and its lift.
function gait(dist, D, off) { const q = mod1(dist / D + off); if (q < 0.5) return [D / 4 - q * D, 0]; const k = (q - 0.5) * 2; return [-D / 4 + (D / 2) * S(0, 1, k), sin(PI * k)]; }

// a screen-aligned stage: x is the picture's right, z is towards the camera (camera yaw 0.55, or -0.25 for flat pictures)
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return mix(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
// block letters from strokes in a unit square
const GLYPH = { A: [[[-0.36, -0.5], [0, 0.5], [0.36, -0.5]], [[-0.2, -0.1], [0.2, -0.1]]], K: [[[-0.3, -0.5], [-0.3, 0.5]], [[0.32, 0.5], [-0.3, -0.04], [0.32, -0.5]]], E: [[[0.3, 0.5], [-0.3, 0.5], [-0.3, -0.5], [0.3, -0.5]], [[-0.3, 0], [0.2, 0]]], C: [[[0.34, 0.34], [0.12, 0.5], [-0.14, 0.5], [-0.34, 0.26], [-0.34, -0.26], [-0.14, -0.5], [0.12, -0.5], [0.34, -0.34]]], T: [[[-0.36, 0.5], [0.36, 0.5]], [[0, 0.5], [0, -0.5]]] };
function glyph(p, ch, size, colour, w = 0.075) { const g = grp(p); for (const line of GLYPH[ch]) line.forEach((a, i) => { const b = line[i + 1]; ball(g, colour, w * size, a[0] * size, a[1] * size, 0); if (b) rod(g, colour, [a[0] * size, a[1] * size, 0], [b[0] * size, b[1] * size, 0], w * size); }); return g; }

// ---- silverfish: its back is a row of metal type. One of its letters rolls over, and the same letter on a spine turns upside down
function silverfish() {
  const { G, R } = stage(-0.25), A = '#cfdcee', B = '#8fa4c8';
  loose(bx(R, '#5a3426', 3.0, 0.12, 1.6, 0, -0.07, 0.0));
  const book = (x, c, ch) => { const g = grp(R, x, 0, -0.56); bx(g, c, 0.56, 1.5, 0.4, 0, 0.75, 0); for (const y of [0.14, 1.36]) bx(g, '#e8c868', 0.58, 0.06, 0.42, 0, y, 0); const plate = grp(g, 0, 0.95, 0.215); bx(plate, '#f4ecd2', 0.46, 0.56, 0.02, 0, 0, 0); const l = grp(plate, 0, 0, 0.035); glyph(l, ch, 0.44, '#2a1a20', 0.085); return { g, l, plate }; };
  const books = [book(-0.62, '#2f5a48', 'C'), book(0.0, '#c8404a', 'A'), book(0.62, '#2f4a7a', 'T')];
  const F = grp(R), seg = [], N = 8, STEP = 0.2;
  for (let i = 0; i < N; i++) { const g = grp(F); const k = 1 - i / (N + 3); ball(g, i % 2 ? B : A, 0.24 * k + 0.03, 0, 0, 0, 0.95, 0.75, 1.1); seg.push(g); }
  // three type blocks ride on its back, lettered on both sides
  const blocks = [[1, 'K'], [3, 'A'], [5, 'E']].map(([i, ch]) => { const g = grp(seg[i], 0, 0.34, 0), c = grp(g); bx(c, '#9aa3b5', 0.36, 0.36, 0.3, 0, 0, 0); bx(c, '#6c7488', 0.38, 0.07, 0.32, 0, -0.17, 0); for (const s of [1, -1]) { const f = grp(c, 0, 0, s * 0.165); f.rotation.y = s > 0 ? 0 : Math.PI; glyph(f, ch, 0.25, '#10131c', 0.11); } return { g, c, ch }; });
  const H = seg[0], eyes = [-1, 1].map((s) => eye(H, 0.14, 0.14, s * 0.2, 0.11, s));
  const feel = [-1, 1].map((s) => { const f = grp(H, 0.17, 0.08, s * 0.08); tube(f, A, [[0, 0, 0], [0.16, 0.24, s * 0.08], [0.34, 0.32, s * 0.18], [0.46, 0.22, s * 0.3]], 0.024); return f; });
  const tail = grp(seg[N - 1]); for (const s of [-1, 0, 1]) tube(tail, B, [[0, 0, 0], [-0.18, 0.04, s * 0.1], [-0.38, 0.02 + (s ? 0 : 0.06), s * 0.24]], 0.022);
  const legs = []; for (let i = 1; i < 6; i++) for (const s of [-1, 1]) { const g = grp(seg[i], 0, -0.04, s * 0.17); rod(g, B, [0, 0, 0], [0.05, -0.17, s * 0.17], 0.04, 0.018); legs.push([g, i + (s > 0 ? 2 : 0)]); }
  // the track: a stadium, the back straight along the shelf (heading right), home round the front
  const L = 1.3, Rr = 0.34, Z = 0.34, P = 2 * L + TAU * Rr, x0 = -L / 2, x1 = L / 2;
  const path = (d) => { d = ((d % P) + P) % P; if (d < L) return [x0 + d, Z - Rr, 0]; d -= L; if (d < PI * Rr) { const a = d / Rr; return [x1 + Rr * sin(a), Z - Rr * cos(a), -a]; } d -= PI * Rr; if (d < L) return [x1 - d, Z + Rr, -PI]; d -= L; const a = d / Rr; return [x0 - Rr * sin(a), Z + Rr * cos(a), -PI - a]; };
  // it stops with its A block (segment 3) under the A book
  const STOP = 3 * STEP - x0, dist = (u) => STOP * S(0.0, 0.28, u) + (P - STOP) * S(0.6, 1, u);
  return { G, tick(u) {
    const d = dist(u), speed = min(1, (dist(min(1, u + 0.004)) - dist(max(0, u - 0.004))) / 0.02);
    seg.forEach((g, i) => { const [x, z, yaw] = path(d - i * STEP), w = speed * 0.03 * sin(d * 9 - i * 1.0) * (0.3 + i / N); g.position.set(x + w * sin(yaw), 0.26 + 0.008 * sin(u * TAU * 6 + i), z + w * cos(yaw)); g.rotation.y = yaw; });
    // the block lifts, rolls over, and the spine's letter turns with it
    const lift = S(0.3, 0.36, u) * (1 - S(0.55, 0.6, u)), roll = S(0.37, 0.5, u), back = S(0.72, 0.84, u);
    blocks.forEach((b) => { const me = b.ch === 'A'; b.g.position.y = 0.34 + (me ? 0.2 * lift : 0); b.c.rotation.z = me ? PI * roll + PI * S(0.62, 0.72, u) : 0.04 * sin(u * TAU * 5); b.c.scale.setScalar(me ? 1 + 0.25 * lift : 1); });
    const a = books[1]; a.l.rotation.z = PI * roll * (1 - back) ; a.plate.scale.setScalar(1 + 0.22 * bump(0.39, 0.56, u)); a.g.position.x = 0.03 * sin(u * TAU * 40) * bump(0.4, 0.52, u);
    H.rotation.z = 0.25 * S(0.28, 0.33, u) * (1 - S(0.36, 0.4, u)) + 0.3 * bump(0.5, 0.6, u);
    feel.forEach((f, i) => { f.rotation.z = 0.2 * sin(u * TAU * 7 + i * 2) + 0.5 * bump(0.5, 0.6, u); f.rotation.y = (i ? 1 : -1) * 0.15 * sin(u * TAU * 5 + i); });
    tail.rotation.y = 0.3 * sin(d * 9 - 8) * speed + 0.12 * sin(u * TAU * 4);
    legs.forEach(([g, i]) => { g.rotation.y = 0.55 * speed * sin(d * 18 + i * 2); });
    eyes.forEach((e) => { e.scale.y = blink(u, [0.1, 0.57, 0.9], 0.025); });
  } };
}

// ---- the load-bearing ant: its rear is a wooden block that is the tower's bottom piece. It walks off with it
function ant() {
  const { G, R } = stage(), A = '#4fb6c8', D = '#2a6f8a', WOOD = '#d9a45c', GRAIN = '#a9743a';
  loose(bx(R, '#3a2630', 3.2, 0.08, 1.7, 0, -0.04, 0));
  const X0 = -0.45, BH = 0.42, cols = ['#c4567c', '#e6e2ee', '#6cc06a', '#7a6fd6', '#e0804f', '#e8c868'], W = [0.9, 0.62, 0.78, 0.5, 0.66, 0.44], h = 0.23;
  const blocks = cols.map((c, i) => { const g = loose(grp(R)), o = grp(g, 0, -h / 2, 0); bx(o, c, W[i], h - 0.005, 0.5, 0, h / 2, 0); bx(o, '#2b2230', W[i] * 0.6, 0.05, 0.52, 0, h / 2, 0); return g; });
  // the heap they end in, left of the spot so the ant can back into it again: x, y, z, lean
  const HEAP = [[-1.29, 0.115, 0.0, 0.05], [-1.34, 0.34, 0.04, -0.12], [-1.22, 0.115, -0.55, -0.06], [-1.17, 0.34, -0.52, 0.2], [-1.28, 0.115, 0.55, 0.1], [-1.2, 0.34, 0.52, -0.25]];
  const N = grp(R), body = grp(N);
  // the rear: a toy brick of wood with a peg on top, which the tower sits on
  const rear = grp(body, 0, 0, 0); bx(rear, WOOD, 0.74, BH - 0.06, 0.54, 0, 0.06 + (BH - 0.06) / 2, 0); for (const y of [0.17, 0.27]) bx(rear, GRAIN, 0.66, 0.03, 0.55, 0, y, 0); for (const x of [-0.18, 0.18]) add(rear, new THREE.CylinderGeometry(0.07, 0.07, 0.07, 12), GRAIN, x, BH + 0.02, 0);
  const hook = add(rear, new THREE.TorusGeometry(0.085, 0.028, 8, 16), '#ffd23e', 0.39, 0.25, 0); hook.rotation.y = 0;
  ball(body, D, 0.09, 0.43, 0.25, 0, 1.2, 1, 1); ball(body, A, 0.16, 0.54, 0.27, 0, 1.25, 1, 1); ball(body, D, 0.07, 0.72, 0.3, 0);
  const H = grp(body, 0.9, 0.34, 0); ball(H, A, 0.23, 0, 0, 0, 1.05, 0.95, 1.05); const eyes = [-1, 1].map((s) => eye(H, 0.14, 0.09, s * 0.2, 0.105, s));
  const ants = [-1, 1].map((s) => { const g = grp(H, 0.1, 0.17, s * 0.09); tube(g, D, [[0, 0, 0], [0.08, 0.2, s * 0.08]], 0.028); const tip = grp(g, 0.08, 0.2, s * 0.08); ball(tip, D, 0.035, 0, 0, 0); tube(tip, D, [[0, 0, 0], [0.17, -0.02, s * 0.06], [0.28, -0.16, s * 0.1]], 0.024); return { g, tip }; });
  const legs = []; [0.16, 0.46, 0.64].forEach((x, i) => { for (const s of [-1, 1]) legs.push({ x, s, i, up: limb(R, D, 0.042, 0.035), low: limb(R, D, 0.035, 0.026), knee: ball(R, D, 0.045, 0, 0, 0), foot: ball(R, D, 0.045, 0, 0, 0, 1.6, 0.7, 1), off: (i + (s > 0 ? 1 : 0)) % 2 * 0.5 }); });
  const xAt = (u) => X0 + 0.8 * (S(0.2, 0.4, u) - S(0.6, 0.74, u));
  const travel = (u) => 0.8 * (S(0.2, 0.4, u) + S(0.6, 0.74, u));
  return { G, tick(u) {
    const x = xAt(u), moving = min(1, Math.abs(xAt(min(1, u + 0.004)) - xAt(max(0, u - 0.004))) / 0.008), strain = bump(0.1, 0.2, u);
    N.position.x = x; body.position.y = 0.006 * sin(u * TAU * 7) - 0.04 * strain; body.rotation.z = 0;
    // the tower: stands on the rear, hangs a moment over the gap, drops, scatters; later it hops back up, lowest first
    const hang = sin(u * TAU * 40) * bump(0.26, 0.34, u);
    let y = BH;
    blocks.forEach((b, i) => {
      const top = [X0 + 0.02 * strain * sin(u * TAU * 30 + i), y + h / 2, 0], mid = [X0, i * h + h / 2, 0], heap = HEAP[i];
      y += h;
      const gap = S(0.34, 0.39, u), t = min(1, max(0, (u - 0.39 - i * 0.008) / 0.1)), back = min(1, max(0, (u - 0.74 - i * 0.032) / 0.08));
      let px = top[0] + 0.035 * hang * (i + 1) / 3, py = mix(top[1], mid[1], gap * gap), pz = 0, a = 0;
      if (t > 0) { const k = S(0, 1, t); px = mix(mid[0], heap[0], k); py = mix(mid[1], heap[1], t * t) + 0.4 * sin(PI * t) * (0.4 + 0.1 * i); pz = heap[2] * k; a = heap[3] * k + TAU * S(0, 1, t) * (i % 2); }
      if (back > 0) { const k = S(0, 1, back); px = mix(heap[0], top[0], k); py = mix(heap[1], top[1], k) + 0.45 * sin(PI * back); pz = heap[2] * (1 - k); a = heap[3] * (1 - k); }
      b.position.set(px, py, pz); b.rotation.z = a; });
    legs.forEach((l) => {
      const [dx, lift] = gait(travel(u), 0.34, l.off), rest = x + l.x + (l.i - 1) * 0.17;
      const hip = [x + l.x, 0.22 + body.position.y, l.s * (l.i ? 0.08 : 0.25)], foot = [rest + dx * moving, 0.035 + 0.1 * lift * moving, l.s * 0.5], knee = [(hip[0] + foot[0]) / 2, 0.38 + 0.05 * lift * moving + body.position.y, l.s * 0.45];
      l.up(hip, knee); l.low(knee, foot); l.knee.position.set(...knee); l.foot.position.set(...foot); });
    // it looks round at what it has done
    const look = S(0.47, 0.52, u) * (1 - S(0.58, 0.62, u));
    H.rotation.y = -2.3 * look - 0.3 * bump(0.02, 0.12, u); H.rotation.z = 0.05 * sin(u * TAU * 4) - 0.12 * strain;
    ants.forEach(({ g, tip: t }, i) => { g.rotation.z = 0.18 * sin(u * TAU * 7 + i * 2) - 0.2 * moving + 0.35 * look; t.rotation.z = 0.25 * sin(u * TAU * 7 + i * 2 - 0.8) - 0.6 * look; });
    hook.scale.setScalar(1 + 0.5 * bump(0.14, 0.24, u));
    eyes.forEach((e) => { e.scale.y = blink(u, [0.07, 0.68, 0.96], 0.022) * (1 + 0.35 * look); });
  } };
}

// ---- vendor kangaroo: a glass-fronted cupboard is built into its belly, holding its own shelf and its own copy
function joeyBook(p) {
  const J = grp(p); bx(J, PALE, 0.36, 0.46, 0.15, 0.02, 0, 0); for (const z of [-0.095, 0.095]) bx(J, '#d8504a', 0.42, 0.52, 0.045, 0, 0, z);
  bx(J, '#a8342f', 0.07, 0.52, 0.235, -0.19, 0, 0); for (const y of [-0.17, 0.19]) bx(J, '#e8c868', 0.43, 0.04, 0.24, 0, y, 0);
  for (const z of [-0.125, 0.125]) { bx(J, '#ffd23e', 0.19, 0.19, 0.015, 0.02, 0, z).rotation.z = PI / 4; bx(J, '#a8342f', 0.08, 0.08, 0.02, 0.02, 0, z).rotation.z = PI / 4; }
  return J;
}
function kangaroo() {
  const { G, R } = stage(), A = '#3f9e98', B = '#2c6f74', C = '#cfe6d8', BRASS = '#e8b84a';
  loose(bx(R, '#3a2a40', 3.4, 0.06, 1.6, 0, -0.03, -0.05));
  const Sh = grp(R, 1.18, 0, -0.45); for (const x of [-0.45, 0.45]) bx(Sh, '#7a4a30', 0.08, 1.55, 0.34, x, 0.775, 0); for (const y of [0.62, 1.5]) bx(Sh, '#7a4a30', 0.98, 0.08, 0.34, 0, y, 0); bx(Sh, '#4a2a1e', 0.9, 0.86, 0.04, 0, 1.06, -0.18);
  [-0.22, 0.2].forEach((x) => { const b = joeyBook(Sh); b.scale.setScalar(0.85); b.position.set(x, 0.89, 0); });
  // the librarian: a small grey mouse in round glasses, facing the kangaroo
  const L = grp(R, 1.12, 0, 0.35), F = '#b9a795', F2 = '#8d7a6c'; L.rotation.y = -0.5; L.scale.setScalar(0.92);
  ball(L, F, 0.24, 0, 0.42, 0, 0.95, 1.35, 0.9); ball(L, '#4f619a', 0.245, -0.01, 0.36, 0, 0.97, 0.85, 0.93); for (const z of [-0.12, 0.12]) ball(L, F2, 0.09, -0.05, 0.07, z, 1.8, 0.75, 1);
  const LH = grp(L, -0.02, 0.88, 0); ball(LH, F, 0.2, 0, 0, 0); ball(LH, F, 0.12, -0.17, -0.05, 0, 1.6, 0.8, 0.85); ball(LH, '#e79ab0', 0.05, -0.36, -0.05, 0);
  for (const z of [-1, 1]) { ball(LH, F, 0.14, 0.06, 0.2, z * 0.17, 0.4, 1, 1); ball(LH, '#e79ab0', 0.09, 0.02, 0.2, z * 0.17, 0.4, 1, 1); ball(LH, INK, 0.04, -0.17, 0.05, z * 0.1); add(LH, new THREE.TorusGeometry(0.075, 0.016, 6, 16), '#ffd23e', -0.2, 0.05, z * 0.1).rotation.y = PI / 2; }
  const offer = loose(joeyBook(R)); offer.scale.setScalar(0.8);
  const larm = limb(R, F, 0.055, 0.05), lpaw = loose(ball(R, F2, 0.07, 0, 0, 0));
  // the kangaroo, facing us: the cupboard is its belly
  const K = grp(R, -0.45, 0, 0), U = grp(K);
  ball(U, A, 0.5, 0, 0.86, -0.16, 1.05, 1.3, 0.75); rod(U, A, [0, 1.35, -0.14], [0, 1.7, -0.02], 0.22, 0.16);
  const tail = Array.from({ length: 13 }, (_, i) => ball(U, A, 0.17 - i * 0.007, 0, 0, 0));
  const legs = [-1, 1].map((s) => { ball(U, B, 0.3, s * 0.48, 0.45, -0.08, 0.6, 1.1, 1.05); const f = grp(K, s * 0.5, 0, 0.12); ball(f, A, 0.11, 0, 0.1, 0.18, 1.1, 0.75, 2.6); for (const t of [-0.05, 0.05]) ball(f, INK, 0.035, t, 0.08, 0.46); return f; });
  // the cupboard: a box with a dark inside, a shelf and one red book
  const Cb = grp(U, 0, 0.82, 0.2), WW = 0.72, HH = 0.8;
  bx(Cb, '#3a2418', WW, HH, 0.04, 0, 0, 0); bx(Cb, BRASS, WW + 0.1, 0.07, 0.32, 0, HH / 2, 0.14); bx(Cb, BRASS, WW + 0.1, 0.07, 0.32, 0, -HH / 2, 0.14); for (const x of [-1, 1]) bx(Cb, BRASS, 0.07, HH, 0.32, x * (WW / 2 + 0.015), 0, 0.14);
  bx(Cb, '#9a6a3a', WW - 0.04, 0.05, 0.24, 0, -0.2, 0.13); const own = joeyBook(Cb); own.scale.setScalar(0.8); own.position.set(0, 0.04, 0.13);
  // its door: a brass frame round glass, so the book shows even when shut
  const door = grp(Cb, -WW / 2 - 0.02, 0, 0.32); { const w = WW + 0.05; for (const y of [-HH / 2 + 0.02, HH / 2 - 0.02]) bx(door, BRASS, w, 0.08, 0.05, w / 2, y, 0); for (const x of [0.035, w - 0.035]) bx(door, BRASS, 0.08, HH, 0.05, x, 0, 0); rod(door, '#e8fbff', [0.12, 0.1, 0], [0.26, 0.28, 0], 0.018); rod(door, '#e8fbff', [0.13, -0.02, 0], [0.2, 0.07, 0], 0.014); ball(door, '#ffe9a8', 0.055, w - 0.04, 0, 0.05); }
  const H = grp(U, 0, 1.82, 0.04); ball(H, A, 0.24, 0, 0, 0, 1.1, 1, 0.95); ball(H, C, 0.13, 0, -0.08, 0.2, 1.1, 0.85, 1.3); ball(H, INK, 0.06, 0, -0.04, 0.37); const heye = [-1, 1].map((s) => { const e = grp(H, s * 0.13, 0.07, 0.19); ball(e, PALE, 0.085, 0, 0, 0); const q = ball(e, INK, 0.048, 0, 0, 0.065); return { e, q }; });
  const ears = [-1, 1].map((s) => { const e = grp(H, s * 0.15, 0.15, -0.04); ball(e, A, 0.11, 0, 0.22, 0, 0.9, 2.4, 0.55); ball(e, '#e79ab0', 0.065, 0, 0.22, 0.045, 0.85, 2.7, 0.5); return e; });
  const arms = [-1, 1].map((s) => ({ s, set: limb(U, A, 0.095, 0.075), paw: ball(U, C, 0.1, 0, 0, 0) }));
  const no = loose(grp(R)); for (const r of [-1, 1]) bx(no, '#ff3b4e', 0.52, 0.12, 0.08, 0, 0, r * 0.005).rotation.z = r * PI / 4;
  const glint = loose(grp(R)); for (let i = 0; i < 4; i++) rod(glint, '#fff3a8', [cos(i * PI / 2) * 0.07, sin(i * PI / 2) * 0.07, 0], [cos(i * PI / 2) * 0.18, sin(i * PI / 2) * 0.18, 0], 0.022);
  return { G, tick(u) {
    const fetch = S(0.06, 0.13, u) * (1 - S(0.7, 0.76, u)), give = S(0.13, 0.22, u) * (1 - S(0.62, 0.7, u)), open = S(0.26, 0.37, u) * (1 - S(0.72, 0.8, u)), shake = S(0.43, 0.46, u) * (1 - S(0.57, 0.6, u)), push = S(0.5, 0.58, u) * (1 - S(0.66, 0.72, u)), slam = bump(0.79, 0.86, u), hop = bump(0.86, 0.97, u);
    const br = sin(u * TAU * 6);
    K.position.y = 0.22 * hop; U.scale.set(1 + 0.05 * slam, 1 - 0.05 * slam - 0.04 * bump(0.83, 0.88, u), 1); U.position.y = 0.006 * br;
    door.rotation.y = -2.0 * open;
    // the copy on offer: from the shelf, held out towards the kangaroo, pushed back, and shelved again
    const rest = [1.12, 0.89, -0.4], held = [0.92, 0.95, 0.55], out = [0.5 + 0.32 * push, 1.12, 0.55];
    const bk = rest.map((v, i) => mix(mix(v, held[i], fetch), out[i], give)); offer.position.set(...bk);
    const sh = [1.02, 0.6, 0.5], down = [0.9, 0.42, 0.56], on = [bk[0] + 0.14, bk[1] - 0.12, bk[2] + 0.06], r = S(0.05, 0.09, u) * (1 - S(0.76, 0.8, u)); const hand = down.map((v, i) => mix(v, on[i], r)); larm(sh, hand); lpaw.position.set(...hand);
    LH.rotation.z = -0.28 * S(0.58, 0.64, u) * (1 - S(0.8, 0.86, u)) + 0.04 * sin(u * TAU * 5); LH.position.y = 0.88 - 0.05 * S(0.6, 0.66, u) * (1 - S(0.8, 0.86, u));
    // its right arm swings the door open; the other says no, then pushes the offered book away
    arms.forEach(({ s, set, paw }) => {
      const shoulder = [s * 0.33, 1.28, -0.02]; let to = [s * 0.46, 0.92 + 0.012 * br, 0.34];
      if (s < 0) { const a = door.rotation.y, knob = [K.position.x * 0 - 0.38 + cos(a) * 0.73, 0.82, 0.52 - sin(a) * 0.73 + 0.07], grab = S(0.22, 0.27, u) * (1 - S(0.38, 0.43, u)) + S(0.68, 0.72, u) * (1 - S(0.82, 0.87, u)); to = to.map((v, i) => mix(v, knob[i], grab)); }
      else { const goal = [bk[0] - 0.22 + 0.45, 1.2, 0.62], p = S(0.46, 0.51, u) * (1 - S(0.62, 0.68, u)); to = to.map((v, i) => mix(v, goal[i], p)); paw.scale.set(1, 1 + 0.45 * p, 1 + 0.2 * p); }
      set(shoulder, to); paw.position.set(...to); });
    H.rotation.y = 0.55 * S(0.14, 0.2, u) * (1 - S(0.3, 0.36, u)) + 0.75 * shake * sin((u - 0.43) * TAU * 14) + 0.45 * S(0.62, 0.66, u) * (1 - S(0.72, 0.76, u)); H.rotation.x = -0.12 * S(0.62, 0.66, u) * (1 - S(0.86, 0.9, u)) + 0.3 * bump(0.28, 0.4, u);
    ears.forEach((e, i) => { e.rotation.z = (i ? -1 : 1) * (0.22 + 0.2 * shake) + 0.06 * sin(u * TAU * 8 + i) + (i ? -1 : 1) * 0.35 * hop; });
    heye.forEach(({ e, q }) => { q.position.x = 0.03 * bump(0.12, 0.3, u); e.scale.y = blink(u, [0.04, 0.42, 0.9], 0.022) * (1 - 0.7 * S(0.82, 0.86, u) * (1 - S(0.95, 0.99, u))); });
    no.position.set(0.5, 1.82, 0.6); no.scale.setScalar(max(0.001, S(0.45, 0.49, u) * (1 - S(0.6, 0.64, u)) * (1 + 0.12 * sin(u * TAU * 14))));
    glint.position.set(-0.22, 1.12, 0.75); glint.scale.setScalar(max(0.001, bump(0.34, 0.46, u)));
    legs.forEach((f, i) => { f.rotation.x = -0.25 * hop; });
    const wag = sin(u * TAU * 3), thump = bump(0.82, 0.9, u);
    tail.forEach((t, i) => { const k = i / 12, q = 1 - k; t.position.set(q * q * 0 + 2 * q * k * -0.75 + k * k * -1.05, max(0.17 - i * 0.007 - K.position.y, q * q * 0.6 + 2 * q * k * 0.05 + k * k * (0.14 + 0.06 * wag + 0.25 * thump)), q * q * -0.45 + 2 * q * k * -0.3 + k * k * 0.25); });
  } };
}

// ---- cuckoo chick: its beak is a gramophone horn wider than the nest, which swings round and catches the call meant for the little one
const WORM = '#ff7f9e';
const settle3 = (a, b, u) => { const k = min(1, max(0, (u - a) / (b - a))); return 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; }; // overshoots, then rests
function songbird(p, k, cap) {
  const O = grp(p), R = grp(O); O.scale.setScalar(k); ball(R, '#f0c84a', 0.15, 0, 0, 0, 1.2, 1, 1); const H = grp(R, 0.12, 0.17, 0); ball(H, '#f0c84a', 0.11, 0, 0, 0);
  if (cap) ball(H, '#8a5a30', 0.1, -0.02, 0.05, 0, 1.05, 0.65, 1.05);
  const eyes = [-1, 1].map((s) => eye(H, 0.07, 0.025, s * 0.075, 0.05, s));
  const jaws = [1, -1].map((d) => { const g = grp(H, 0.09, -0.025, 0); const c = add(g, new THREE.ConeGeometry(0.05, 0.14, 8), '#e0804f', 0.07, d * 0.012, 0); c.rotation.z = -PI / 2; c.scale.set(0.55, 1, 1); return g; });
  rod(R, '#8a5a30', [-0.14, 0, 0], [-0.33, 0.07, 0], 0.05, 0.02);
  const wings = [-1, 1].map((s) => { const w = grp(R, -0.02, 0.03, s * 0.14); ball(w, '#a8702a', 0.11, -0.04, 0, s * 0.03, 1.4, 0.55, 0.7); return w; });
  return { O, R, H, eyes, wings, open(v) { jaws[0].rotation.z = 0.55 * v; jaws[1].rotation.z = -0.55 * v; }, flap(v) { wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * v; }); } };
}
function cuckoo() {
  const { G, R } = stage(0.45), A = '#b49ad8', B = '#6f57a0', C = '#ece4f6', BRASS = '#f2c14e', BRASS2 = '#b97f22';
  loose(bx(R, '#4a3428', 3.2, 0.06, 1.5, 0, -0.03, 0));
  // the huge chick, to one side
  const NX = -1.02; const Q = grp(R, NX, 0.58, -0.05); ball(Q, A, 0.56, 0, 0, 0); ball(Q, C, 0.4, 0.18, -0.1, 0.18, 0.92, 1, 1);
  for (let i = 0; i < 16; i++) { const an = i * 2.4, y = -0.24 + (i % 5) * 0.14, r = Math.sqrt(max(0, 1 - (y / 0.58) ** 2)) * 0.53; ball(Q, i % 3 ? A : C, 0.1, cos(an) * r, y, sin(an) * r); }
  const wings = [-1, 1].map((s) => { const w = grp(Q, -0.06, 0.02, s * 0.52); ball(w, B, 0.16, -0.03, -0.03, s * 0.04, 1.1, 0.75, 0.55); return w; });
  const H = grp(Q, 0.04, 0.64, 0); ball(H, A, 0.36, 0, 0, 0); const qeye = [-1, 1].map((s) => eye(H, 0.15, 0.2, s * 0.22, 0.13, s));
  const shellG = grp(H, -0.12, 0.23, 0); shellG.rotation.z = 0.35; add(shellG, new THREE.SphereGeometry(0.24, 16, 8, 0, TAU, 0, PI * 0.45), '#fffaf0', 0, 0, 0); for (let i = 0; i < 9; i++) { const an = i / 9 * TAU, c = add(shellG, new THREE.ConeGeometry(0.07, 0.17, 4), '#fffaf0', cos(an) * 0.23, -0.03, sin(an) * 0.23); c.rotation.x = PI; }
  // its beak: a brass horn on a long bent neck, so the bell can be put anywhere
  const horn = grp(R), N = 16, rad = (t) => 0.085 + 0.33 * t ** 3.2;
  const segs = Array.from({ length: N }, (_, i) => limb(horn, i % 5 === 4 ? BRASS2 : BRASS, rad(i / N), rad((i + 1) / N))), meshes = horn.children.slice(), joints = Array.from({ length: N }, (_, i) => ball(horn, BRASS, rad(i / N), 0, 0, 0));
  const mouthG = grp(horn); const disc = add(mouthG, new THREE.CylinderGeometry(rad(1) * 0.93, rad(1) * 0.93, 0.02, 28), '#5a1830', 0, 0.006, 0); const rim = add(mouthG, new THREE.TorusGeometry(rad(1), 0.045, 8, 36), '#ffe28a', 0, 0.01, 0); rim.rotation.x = PI / 2;
  // the little one in its own nest
  const CX = 0.6; const nest = grp(R, CX, 0.1, 0.2); for (let i = 0; i < 3; i++) { const t = add(nest, new THREE.TorusGeometry(0.3 - (i % 2) * 0.03, 0.055, 6, 20), i % 2 ? '#8a5a30' : '#b8864a', 0, i * 0.055 - 0.04, 0); t.rotation.x = PI / 2 + (i - 1) * 0.06; }
  ball(nest, '#6a4424', 0.28, 0, -0.04, 0, 1, 0.45, 1);
  const chick = songbird(R, 1.3, false), mum = songbird(R, 2.05, true);
  rod(mum.R, '#8a5a30', [-0.2, 0.03, 0], [-0.46, 0.16, 0], 0.06, 0.035);
  const worm = loose(grp(R)), ws = Array.from({ length: 8 }, () => ball(worm, WORM, 0.075, 0, 0, 0));
  const calls = [0, 1, 2].map(() => { const c = loose(grp(R)); const t = add(c, new THREE.TorusGeometry(0.17, 0.035, 6, 16, 2), '#fff3a8', 0, 0, 0); t.rotation.z = -PI / 2 - 1; return c; });
  const ask = loose(grp(R)); const qm = add(ask, new THREE.TorusGeometry(0.12, 0.045, 8, 16, PI * 1.45), PALE, 0, 0.17, 0); qm.rotation.z = -PI * 0.5; rod(ask, PALE, [0, 0.05, 0], [0, -0.045, 0], 0.045); ball(ask, PALE, 0.055, 0, -0.16, 0);
  const puffs = [0, 1, 2].map((i) => loose(ball(R, '#d9d4e0', 0.11 - i * 0.015, 0, 0, 0)));
  const V = (x, y, z) => new THREE.Vector3(x, y, z), WX = 0.46;
  return { G, tick(u) {
    const breathe = sin(u * TAU * 7);
    const swing = settle3(0.3, 0.39, u) * (1 - S(0.7, 0.79, u)), gulp = bump(0.64, 0.74, u), glad = S(0.66, 0.7, u) * (1 - S(0.9, 0.95, u));
    Q.position.y = 0.58 + 0.012 * breathe - 0.05 * gulp; Q.scale.set(1 + 0.012 * breathe + 0.13 * gulp + 0.05 * glad, 1 - 0.012 * breathe - 0.07 * gulp, 1 + 0.1 * gulp + 0.05 * glad);
    H.rotation.z = -0.1 * swing + 0.2 * bump(0.72, 0.84, u); H.rotation.y = -0.35 * (1 - S(0.24, 0.29, u) + S(0.93, 0.98, u)) * 0 ;
    wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (0.9 * glad * (0.5 - 0.5 * cos(u * TAU * 24))); });
    qeye.forEach((e) => { e.scale.y = blink(u, [0.1, 0.45, 0.96], 0.02) * (1 - 0.85 * glad); });
    G.updateMatrixWorld(true); const toR = (v) => R.worldToLocal(v);
    // the horn: up out of the way, then down between the worm and the little one
    const p0 = toR(H.localToWorld(V(0.3, -0.06, 0.04))), up1 = V(p0.x + 0.6, p0.y + 0.05, 0.05), up2 = V(p0.x + 0.26, p0.y + 0.74, 0.1), dn1 = V(-0.08, 0.8, 0.12), dn2 = V(WX, 1.24, 0.38);
    const p1 = up1.lerp(dn1, swing), p2 = up2.lerp(dn2, swing);
    const at = (t) => V(0, 0, 0).addScaledVector(p0, (1 - t) ** 2).addScaledVector(p1, 2 * (1 - t) * t).addScaledVector(p2, t * t);
    const ride = S(0.57, 0.68, u), lump = (t) => S(0.56, 0.59, u) * (1 - S(0.66, 0.69, u)) * Math.exp(-(((t - (1 - ride)) / 0.12) ** 2));
    segs.forEach((set, i) => { const a = at(i / N), b = at((i + 1) / N); set(a.toArray(), b.toArray()); const k = 1 + 1.3 * lump((i + 0.5) / N) * (i < N - 2 ? 1 : 0.2); meshes[i].scale.x = meshes[i].scale.z = k; joints[i].position.copy(a); joints[i].scale.setScalar(1 + 1.3 * lump(i / N)); joints[i].visible = i <= 11; });
    const end = at(1), dir = end.clone().sub(at(0.93)).normalize(); mouthG.position.copy(end); mouthG.quaternion.setFromUnitVectors(UP, dir);
    const buzz = 1 + 0.07 * sin(u * TAU * 30) * pulse(0.4, 0.42, 0.48, 0.5, u) + 0.12 * bump(0.55, 0.59, u); mouthG.scale.set(buzz, 1, buzz);
    // the parent flies in with the worm, hangs it over its little one, lets go, leaves
    const come = S(0.04, 0.17, u), go = S(0.6, 0.7, u), m = come * (1 - go), ms = S(0.04, 0.1, u) * (1 - S(0.64, 0.7, u));
    const home = V(WX + 0.34, 1.92, 0.3), far = V(0.9, 2.25, 0.3);
    mum.O.position.lerpVectors(far, home, m); mum.O.position.y += 0.04 * sin(u * TAU * 24); mum.O.scale.setScalar(max(0.001, 2.05 * ms)); mum.O.visible = ms > 0.01; mum.O.rotation.y = PI + 0.1; mum.R.rotation.z = -0.12;
    mum.flap(0.5 + 0.8 * sin(u * TAU * 34)); mum.H.rotation.z = -0.3 - 0.25 * bump(0.5, 0.58, u);
    const calling = pulse(0.17, 0.19, 0.46, 0.49, u); mum.open(calling * (0.25 + 0.2 * sin(u * TAU * 30)) + 0.6 * bump(0.51, 0.58, u));
    mum.eyes.forEach((e) => { e.scale.y = blink(u, [0.12, 0.45], 0.02); });
    G.updateMatrixWorld(true);
    const beak = toR(mum.H.localToWorld(V(0.19, -0.04, 0)));
    const drop = S(0.51, 0.57, u), size = S(0.04, 0.1, u) * (1 - S(0.57, 0.6, u));
    ws.forEach((g, i) => { const f = i / 7, hang = V(beak.x + 0.05 * sin(i * 1.1 + u * TAU * 16), beak.y - f * 0.36, beak.z + 0.04), into = V(end.x + 0.05 * sin(i * 2), end.y - 0.02 - f * 0.1, end.z + 0.05);
      g.position.copy(hang).lerp(into, S(0, 1, min(1, max(0, drop * 1.3 - (1 - f) * 0.3)))); g.scale.setScalar(max(0.001, size * (ms > 0 ? 1 : 0))); g.visible = size > 0.01; });
    calls.forEach((c, i) => { const k = mod1(u * 16 + i / 3), on = pulse(0.18, 0.2, 0.47, 0.5, u), to = V(CX + 0.04, 0.72, 0.1).lerp(V(end.x, end.y + 0.05, end.z), swing);
      c.position.copy(beak).add(V(-0.05, -0.05, 0.12)).lerp(to, k); c.scale.setScalar(max(0.001, on * sin(PI * min(1, k * 0.9 + 0.05)) * (0.6 + 0.7 * k))); });
    // the little one: opens wide for it, gets nothing, stays open, gives up
    const eager = S(0.19, 0.23, u) * (1 - S(0.83, 0.9, u)), sad = S(0.82, 0.89, u) * (1 - S(0.95, 0.995, u)), look = pulse(0.72, 0.75, 0.8, 0.83, u);
    chick.O.position.set(CX, 0.34 + 0.06 * bump(0.2, 0.28, u) - 0.05 * sad, 0.2); chick.O.rotation.y = -0.1; chick.H.rotation.z = 0.95 * eager - 0.45 * sad; chick.H.rotation.y = -1.0 * look;
    chick.open(eager * (1.25 + 0.2 * sin(u * TAU * 30) * (1 - S(0.5, 0.56, u)))); chick.flap(1.2 * pulse(0.2, 0.23, 0.33, 0.37, u) * sin(u * TAU * 30));
    chick.eyes.forEach((e) => { e.scale.y = blink(u, [0.02, 0.66, 0.77], 0.022) * (1 - 0.5 * sad) * (1 + 0.3 * pulse(0.34, 0.37, 0.5, 0.56, u)); });
    ask.position.set(CX + 0.55, 0.66, 0.3); ask.scale.setScalar(max(0.001, pulse(0.74, 0.78, 0.92, 0.96, u)));
    puffs.forEach((p, i) => { const t = 0.74 + i * 0.025, k = S(t, t + 0.13, u); p.position.set(end.x - 0.1 * i + 0.25 * k, end.y + 0.1 + 0.4 * k, end.z); p.scale.setScalar(max(0.001, pulse(t, t + 0.03, t + 0.08, t + 0.13, u))); });
  } };
}

// ---- jigsaw piece: its knob won't go in the gap on one side, the tab on the other won't go in its hole
function jigShape() {
  const s = new THREE.Shape(), h = 0.36; s.moveTo(-h, -h); s.lineTo(h, -h);
  s.lineTo(h, -0.09); s.absarc(h + 0.17, 0, 0.16, PI * 1.19, PI * 0.81, false); s.lineTo(h, h);
  s.lineTo(0.09, h); s.absarc(0, h + 0.17, 0.16, PI * 1.69, PI * 1.31, false); s.lineTo(-h, h);
  s.lineTo(-h, 0.09); s.absarc(-h + 0.17, 0, 0.16, PI * 0.81, PI * 1.19, true); s.lineTo(-h, -h);
  return s;
}
function piece() {
  const G = new THREE.Group(), A = '#8ee05a', B = '#3f8a2c', W = '#9aa2c8';
  loose(bx(G, '#2c3350', 3.5, 0.06, 0.9, 0, -0.03, 0));
  const slab = (shape, x) => { const g = grp(G, x, 0, 0); extrude(g, W, shape, 0.26); return g; };
  const ys = 0.7;
  const r = new THREE.Shape(); r.moveTo(0, 0); r.lineTo(0.42, 0); r.lineTo(0.42, 1.25); r.lineTo(0, 1.25); r.lineTo(0, ys + 0.11); r.lineTo(0.26, ys); r.lineTo(0, ys - 0.11); r.lineTo(0, 0);
  const l = new THREE.Shape(); l.moveTo(0, 0); l.lineTo(-0.42, 0); l.lineTo(-0.42, 1.25); l.lineTo(0, 1.25); l.lineTo(0, ys + 0.18); l.lineTo(0.24, ys + 0.18); l.lineTo(0.24, ys - 0.18); l.lineTo(0, ys - 0.18); l.lineTo(0, 0);
  const XR = 1.25, XL = -1.3, R = slab(r, XR), L = slab(l, XL);
  const crosses = [1.3, -1.35].map((x) => { const g = grp(G, x, 1.6, 0.1); for (const a of [PI / 4, -PI / 4]) bx(g, '#ff4a5a', 0.52, 0.13, 0.1, 0, 0, a > 0 ? 0 : 0.01).rotation.z = a; return g; });
  const P = grp(G), Bd = grp(P, 0, ys, 0); extrude(Bd, A, jigShape(), 0.24);
  const F = grp(Bd, 0.03, 0.14, 0.15); const eyes = [-1, 1].map((s) => { const e = grp(F, s * 0.13, 0, 0); ball(e, PALE, 0.1, 0, 0, 0, 1, 1, 0.5); const q = ball(e, INK, 0.055, 0, 0, 0.05, 1, 1, 0.5); return { e, q }; });
  const brows = [-1, 1].map((s) => bx(F, INK, 0.14, 0.035, 0.03, s * 0.13, 0.14, 0.03));
  const mouth = ball(F, INK, 0.06, 0, -0.25, 0, 1.6, 0.55, 0.4);
  const legs = [-1, 1].map(() => { const set = limb(P, B, 0.065), foot = ball(P, B, 0.1, 0, 0, 0, 1.5, 0.65, 1.2); return { set: (a, b) => { set(a, b); foot.position.set(b[0] + 0.03, b[1], b[2] + 0.03); } }; });
  const atR = XR - 0.53 - 0.115, atL = XL + 0.24 + 0.36; // where the knob, or the left edge, touches
  // two tries each: run in, stop dead, pull back, try again
  const hit = (t, a) => S(a, a + 0.035, t) - S(a + 0.06, a + 0.095, t);
  const pos = (t) => (atR - 0.14) * S(0.02, 0.14, t) + 0.14 * (hit(t, 0.155) + S(0.265, 0.3, t)) - 0.14 * S(0.37, 0.42, t)
    + (atL + 0.14 - (atR - 0.14)) * S(0.44, 0.6, t) - 0.14 * (hit(t, 0.615) + S(0.725, 0.76, t)) + 0.14 * S(0.83, 0.87, t) - (atL + 0.14) * S(0.89, 0.99, t);
  const travel = (t) => { let d = 0; for (let i = 1; i <= 120; i++) d += Math.abs(pos(t * i / 120) - pos(t * (i - 1) / 120)); return d; };
  const total = travel(1);
  return { G, tick(u) {
    const x = pos(u), walk = min(1, Math.abs(pos(min(1, u + 0.004)) - pos(max(0, u - 0.004))) / 0.006);
    const d = travel(u) * (0.3 * Math.round(total / 0.3) / total), bob = 0.05 * walk * (0.5 - 0.5 * cos(d * TAU / 0.3 * 2));
    const xR = hump(0.175, 0.235, u) + hump(0.28, 0.34, u), xL = hump(0.635, 0.695, u) + hump(0.74, 0.8, u);
    const badR = S(0.185, 0.215, u) * (1 - S(0.38, 0.42, u)), badL = S(0.645, 0.675, u) * (1 - S(0.84, 0.88, u)), sad = max(S(0.33, 0.37, u) - S(0.44, 0.48, u), S(0.79, 0.83, u) - S(0.91, 0.95, u));
    P.position.set(x, bob, 0); Bd.rotation.z = 0.07 * walk * sin(d * TAU / 0.3); Bd.rotation.y = 0.5 * sad * sin(u * TAU * 22);
    Bd.scale.set(1, 1 - 0.035 * sad + 0.008 * sin(u * TAU * 8), 1);
    legs.forEach((g, i) => { const [dx, lift] = gait(d, 0.3, i * 0.5), side = i ? 1 : -1; g.set([side * 0.2, -0.0 + ys - 0.34, 0], [side * 0.21 + dx * walk, 0.07 + 0.1 * lift * walk - bob, 0]); });
    const look = 1 - 2 * (S(0.41, 0.46, u) - S(0.88, 0.92, u));
    eyes.forEach(({ e, q }) => { q.position.x = 0.04 * look; q.position.y = -0.03 * sad; e.scale.y = blink(u, [0.1, 0.43, 0.55, 0.93], 0.022); });
    brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * (0.15 + 0.35 * sad); });
    mouth.scale.set(1.6 - 0.5 * sad, 0.55 + 0.8 * (badR * (1 - sad) + badL * (1 - sad)), 0.4);
    crosses.forEach((c, i) => { const k = i ? badL : badR; c.scale.setScalar(max(0.001, k * (1 + 0.3 * hump(i ? 0.645 : 0.185, i ? 0.69 : 0.23, u) + 0.2 * (i ? xL : xR)))); });
    R.position.x = XR + 0.045 * xR; L.position.x = XL - 0.045 * xL;
  } };
}

// ---- moles: the same pink star of a nose, pink digging paws and small bright eyes
const FUR = '#8d5a86', BELLY = '#c58fb0', PINK = '#ff9db4';
function moleHead(p, goggles) {
  ball(p, FUR, 0.27, 0, 0, 0, 1.1, 0.95, 1); rod(p, BELLY, [0.18, -0.04, 0], [0.42, -0.07, 0], 0.13, 0.07); const nose = ball(p, PINK, 0.1, 0.45, -0.06, 0);
  p.userData.eyes = []; for (const s of [-1, 1]) { if (goggles) { const g = grp(p, 0.22, 0.11, s * 0.14); g.rotation.y = -s * 0.35; const t = add(g, new THREE.TorusGeometry(0.11, 0.035, 8, 16), '#ffb43a'); t.rotation.y = PI / 2; p.userData.eyes.push(eye(g, -0.02, 0, 0, 0.085, s)); } else p.userData.eyes.push(eye(p, 0.22, 0.11, s * 0.13, 0.085, s)); tube(p, PALE, [[0.36, -0.08, s * 0.08], [0.42, -0.1, s * 0.22], [0.4, -0.06, s * 0.34]], 0.012); }
  if (goggles) { const t = add(p, new THREE.TorusGeometry(0.28, 0.035, 8, 20), '#8a5a1e', 0.02, 0.09, 0); t.rotation.x = PI / 2; }
  return nose;
}
function paw(p, x, y, z, s, k = 1) { const g = grp(p, x, y, z); ball(g, PINK, 0.12 * k, 0, 0, 0, 1.2, 0.55, 1); for (let i = -1; i <= 1; i++) rod(g, PALE, [0.08 * k, 0, i * 0.07 * k], [0.22 * k, -0.02, i * 0.1 * k], 0.028 * k, 0.006); g.rotation.y = -s * 0.25; return g; }
function moleEpt() {
  const G = new THREE.Group(); loose(bx(G, '#1f4a4c', 3.0, 0.1, 2.45, 0.1, -0.06, 0.12));
  const P = '#cfe8e4';
  // the fence stands across the back half; the only way through is the gate in front of it
  const fence = grp(G, 0.3, 0, 0); for (const z of [-0.95, -0.63, -0.32, 0]) { rod(fence, P, [0, 0, z], [0, 0.68, z], 0.05); ball(fence, P, 0.07, 0, 0.69, z); } for (const y of [0.2, 0.46]) rod(fence, P, [0, y, -0.95], [0, y, 0], 0.035);
  const knob = grp(fence, 0, 0.73, 0); ball(knob, '#e8c868', 0.1, 0, 0, 0, 1, 0.5, 1); const red = ball(knob, '#e8384a', 0.09, 0, 0.06, 0, 1, 0.75, 1), green = ball(knob, '#6cf06a', 0.09, 0, 0.06, 0, 1, 0.75, 1);
  rod(G, P, [0.3, 0, 1.17], [0.3, 0.6, 1.17], 0.06); const gate = grp(G, 0.3, 0.55, 1.17); rod(gate, '#ffb43a', [0, 0, 0], [0, 0, -1.03], 0.06); for (const z of [-0.28, -0.56, -0.84]) ball(gate, INK, 0.07, 0, 0, z, 1, 1, 0.6); ball(gate, '#ffb43a', 0.1, 0, 0, 0);
  const M = grp(G), B = grp(M); B.scale.setScalar(1.15); ball(B, FUR, 0.27, -0.14, 0.27, 0, 1.45, 0.95, 1); ball(B, BELLY, 0.2, -0.1, 0.17, 0, 1.5, 0.8, 1); const H = grp(B, 0.3, 0.36, 0); moleHead(H, true); rod(B, PINK, [-0.5, 0.25, 0], [-0.72, 0.36, 0], 0.035, 0.015);
  const crosses = H.userData.eyes.map((e) => { const g = grp(e, 0.1, 0, 0); for (const a of [PI / 4, -PI / 4]) bx(g, INK, 0.025, 0.2, 0.045, a * 0.004, 0, 0).rotation.x = a; return g; });
  const paws = [-1, 1].map((s) => paw(M, 0.26, 0.09, s * 0.3, s, 1.3)), arms = [-1, 1].map(() => limb(M, FUR, 0.09, 0.07));
  const mound = grp(G), heap = grp(mound); heap.scale.setScalar(1.4); for (const [x, r] of [[0, 0.24], [-0.27, 0.17], [-0.5, 0.11]]) ball(heap, '#c79a68', r, x, 0.02, 0, 1.2, 0.85, 1.2); for (const s of [-1, 1]) rod(heap, PINK, [0.3, 0.05, s * 0.08], [0.34, 0.12, s * 0.1], 0.04, 0.02); ball(heap, PINK, 0.08, 0.27, 0.14, 0);
  const trail = Array.from({ length: 5 }, (_, i) => loose(ball(G, '#8a6a48', 0.13, -1.45 + i * 0.2, 0.01, -0.45, 1.2, 0.55, 1.2)));
  const dust = Array.from({ length: 6 }, () => loose(ball(G, '#c79a68', 0.08, 0, 0, 0)));
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? 0.075 : 0.18; star[i ? 'lineTo' : 'moveTo'](r * cos(a), r * sin(a)); }
  const stars = [0, 1, 2].map(() => { const g = grp(G); g.rotation.y = 0.55; extrude(g, '#ffe27a', star, 0.05); return g; });
  const Z0 = -0.45, Z1 = 0.58;
  return { G, tick(t) { const u = (t + 0.13) % 1;
    // tunnel in, slam the fence, surface seeing stars, go to the gate, hit the button, walk through, dig in
    const run = S(0.02, 0.24, u) ** 1.0, slam = 0.24, after = max(0, u - slam);
    const shake = after > 0 ? -0.34 * Math.exp(-after * 22) * sin(after * 90) * (1 - S(0.36, 0.42, u)) : 0; fence.rotation.z = shake;
    const up = S(0.26, 0.32, u), down = S(0.84, 0.9, u);
    if (u < 0.55) { const k = S(0.0, 0.05, u) * (1 - up); mound.position.set(-1.0 + 0.82 * run * run - 0.12 * hump(0.24, 0.3, u), 0, Z0); mound.scale.set(max(0.001, k), max(0.001, k * (1 + 0.6 * hump(0.23, 0.28, u) + 0.15 * sin(u * TAU * 28))), max(0.001, k)); }
    else { const k = down * (1 - S(0.94, 0.995, u)); mound.position.set(1.1 + 0.2 * S(0.9, 0.99, u), 0, Z1); mound.scale.set(max(0.001, k), max(0.001, k), max(0.001, k)); }
    trail.forEach((d, i) => { const k = S(0, 0.15, run * run * 0.82 - (i * 0.2 - 0.0) + 0.15) * (1 - S(0.42, 0.52, u)) * S(0.02, 0.05, u); d.scale.set(max(0.001, 1.2 * k), max(0.001, 0.55 * k), max(0.001, 1.2 * k)); });
    dust.forEach((d, i) => { const q = clamp((u - 0.24) / 0.09, 0, 1), a = i * TAU / 6; d.scale.setScalar(max(0.001, sin(PI * q))); d.position.set(0.1 + 0.45 * q * cos(a) - 0.2 * q, 0.15 + 0.9 * q * (1 - q * 0.6), Z0 + 0.45 * q * sin(a)); });
    const shown = S(0.26, 0.3, u) * (1 - S(0.87, 0.91, u)), rise = S(0.27, 0.33, u) + 0.15 * hump(0.31, 0.37, u);
    const cross1 = S(0.5, 0.57, u), x = mix(-0.82, -0.72, S(0.55, 0.62, u)) + 1.82 * S(0.7, 0.85, u), z = mix(Z0, Z1, cross1);
    M.position.set(x, 0, z); M.scale.set(max(0.001, shown), max(0.001, rise * (1 - 0.95 * down) * shown), max(0.001, shown));
    M.rotation.y = -(PI / 2) * (S(0.47, 0.51, u) - S(0.55, 0.6, u));
    const dazed = S(0.29, 0.33, u) - S(0.46, 0.5, u); B.rotation.x = 0.18 * dazed * sin(u * TAU * 16); H.rotation.y = -0.75 * dazed + 0.2 * dazed * cos(u * TAU * 16);
    const walking = min(1, (hump(0.49, 0.6, u) + hump(0.55, 0.64, u) + hump(0.68, 0.87, u)) * 1.8), travel = (Z1 - Z0) * cross1 + 0.1 * S(0.55, 0.62, u) + 1.82 * S(0.7, 0.85, u);
    const press = S(0.62, 0.66, u) - S(0.69, 0.72, u), slap = hump(0.6, 0.66, u);
    paws.forEach((p, i) => { const [dx, lift] = gait(travel, 0.33, i * 0.5), sd = i ? 1 : -1; let at = [0.26 + dx * walking, 0.09 + 0.07 * lift * walking, sd * 0.3];
      if (i === 0) { const goal = [0.26 - x, 0.93, 0.03 - z]; at = at.map((v, j) => mix(v, goal[j], press)); at[1] += 0.16 * slap * (1 - press); }
      p.position.set(...at); arms[i]([0.08, 0.3, sd * 0.14], [at[0], at[1] + 0.02, at[2]]); });
    const on = S(0.65, 0.68, u) * (1 - S(0.93, 0.98, u)); knob.position.y = 0.73 - 0.04 * hump(0.64, 0.69, u); red.scale.set(max(0.001, 1 - on), max(0.001, 0.75 * (1 - on)), max(0.001, 1 - on)); green.scale.set(max(0.001, on * 1.05), max(0.001, 0.8 * on), max(0.001, on * 1.05));
    gate.rotation.x = 1.5 * (S(0.67, 0.73, u) - S(0.9, 0.98, u));
    stars.forEach((s, i) => { const an = u * TAU * 7 + i * TAU / 3; s.scale.setScalar(max(0.001, dazed)); s.position.set(x + 0.35 + 0.42 * cos(an), 1.12 + 0.07 * sin(an * 2), z + 0.42 * sin(an)); });
    crosses.forEach((c) => c.scale.setScalar(max(0.001, dazed))); H.userData.eyes.forEach((e) => { e.children[1].scale.setScalar(max(0.001, 1 - dazed)); e.scale.y = blink(u, [0.56, 0.78], 0.022); });
  } };
}

// ---- shuffle mole: it carries its hole about. Peels it off the floor, tucks it under its arm, slaps it down somewhere else
function moleLinker() {
  const { G, R } = stage(); const FL = bx(R, '#4a5a86', 3.5, 0.24, 1.6, 0, -0.12, 0); loose(FL); for (let i = -1; i <= 1; i++) loose(bx(R, '#3a4870', 0.03, 0.012, 1.58, i * 0.82, 0.004, 0));
  const hole = loose(grp(R)), disc = grp(hole); add(disc, new THREE.CylinderGeometry(0.56, 0.56, 0.05, 28), INK, 0, 0, 0); const rim = add(disc, new THREE.TorusGeometry(0.57, 0.055, 8, 32), '#ffb43a', 0, 0.015, 0); rim.rotation.x = PI / 2; const shine = add(disc, new THREE.TorusGeometry(0.4, 0.02, 6, 20, 1.2), '#6a7194', 0, 0.035, 0); shine.rotation.x = -PI / 2;
  const M = grp(R), body = grp(M); ball(body, FUR, 0.34, 0, 0.4, 0, 1, 1.15, 1); ball(body, BELLY, 0.25, 0, 0.36, 0.14, 1, 1.2, 0.85);
  const H = grp(body, 0, 0.82, 0.02), Hi = grp(H); Hi.rotation.y = -PI / 2; const nose = moleHead(Hi, false);
  const feet = [-1, 1].map((s) => ball(M, PINK, 0.11, s * 0.18, 0.05, 0.12, 1, 0.55, 1.5));
  const paws = [-1, 1].map((s) => ({ s, arm: limb(M, FUR, 0.1, 0.08), p: ball(M, PINK, 0.13, 0, 0, 0, 1.1, 0.8, 1) }));
  const dust = loose(grp(R)), puffs = Array.from({ length: 10 }, () => ball(dust, '#d9d0e8', 0.09, 0, 0, 0));
  const spots = [-0.6, 0.6, 0.0];
  return { G, tick(u) {
    // one move: up out of the hole, peel it up, carry it, slap it down, jump in
    const k = min(2, floor(u * 3)), v = u * 3 - k, x0 = spots[k], x1 = spots[(k + 1) % 3], dir = Math.sign(x1 - x0);
    const out = S(0.02, 0.14, v), hopOut = bump(0.02, 0.2, v), peel = S(0.2, 0.34, v), go = S(0.36, 0.64, v), slap = S(0.64, 0.73, v), jump = S(0.76, 0.86, v), gone = S(0.84, 0.92, v);
    // the hole: flat, then up on edge at the mole's side, then flat again at the next spot
    const carried = peel * (1 - slap), side = dir * 0.66;
        const mx = kf(v, [[0, x0], [0.12, x0], [0.22, x0 - side * 0], [0.36, x0], [0.64, x1 - dir * 0.0], [1, x1]]);
    // it stands beside the hole to pick it up and to lay it down
    const off = -dir * 0.68 * (S(0.1, 0.2, v) - S(0.3, 0.4, v)) - dir * 0.68 * (S(0.58, 0.66, v) - S(0.76, 0.86, v));
    const x = mx + off, walking = bump(0.34, 0.66, v);
    const hx = v < 0.5 ? mix(x0, x + side, peel) : mix(x + side, x1, slap), hy = mix(0.028, 0.66, carried) + 0.3 * bump(0.64, 0.73, v);
    hole.position.set(hx, hy + 0.03 * walking * sin(v * TAU * 6), mix(0, -0.2, carried)); hole.rotation.x = PI / 2 * carried; hole.rotation.z = 0.25 * side * bump(0.2, 0.34, v); const squash = bump(0.71, 0.8, v); hole.scale.set(1 + 0.14 * squash, 1, 1 + 0.14 * squash);
    // the mole: rises out of the hole, hops aside, waddles, jumps back in
    const sink = v < 0.5 ? 1 - out : gone, s = max(0.001, 1 - 0.97 * S(0.55, 1, sink));
    M.position.set(x, -0.5 * sink + 0.3 * hopOut + 0.5 * bump(0.76, 0.92, v) + 0.05 * walking * Math.abs(sin(v * TAU * 6)), 0); M.scale.setScalar(s);
    body.rotation.z = 0.16 * walking * sin(v * TAU * 6) - 0.25 * dir * bump(0.18, 0.34, v); body.scale.set(1, 1 - 0.14 * bump(0.18, 0.26, v) - 0.14 * bump(0.66, 0.74, v), 1);
    H.rotation.y = 0.75 * dir * walking - 0.55 * dir * bump(0.14, 0.24, v); H.rotation.z = 0.06 * sin(u * TAU * 9);
    feet.forEach((f, i) => { f.position.y = 0.05 + 0.14 * walking * max(0, sin(v * TAU * 6 + i * PI)); });
    paws.forEach(({ s: sd, arm, p }) => { const hold = sd === dir ? max(peel * (1 - slap), bump(0.18, 0.36, v)) : 0; const rest = [sd * 0.36, 0.36, 0.22], grab = [sd * 0.46, 0.55, 0.12], at = rest.map((q, i) => mix(q, grab[i], min(1, hold))); at[1] += 0.3 * bump(0.77, 0.93, v); arm([sd * 0.24, 0.52, 0], at); p.position.set(...at); });
    nose.scale.setScalar(1 + 0.16 * (0.5 - 0.5 * cos(u * TAU * 30)));
    Hi.userData.eyes.forEach((e) => { e.scale.y = blink(v, [0.5, 0.97], 0.07); });
    const d = bump(0.71, 0.86, v), q = S(0.71, 0.86, v); dust.position.set(x1, 0.08, 0); puffs.forEach((p, i) => { const a = i * TAU / 10; p.position.set(cos(a) * (0.6 + 0.35 * q), 0.2 * q, sin(a) * (0.5 + 0.3 * q)); p.scale.setScalar(max(0.001, d)); });
  } };
}

// ---- ducks: one face for both (orange bill, round eyes, a curl on top)
const BILL = '#f08a2a';
function duck(p, body, shade, k = 1) {
  const D = grp(p), R = grp(D); D.scale.setScalar(k);
  ball(R, body, 0.3, -0.05, 0.36, 0, 1.3, 0.95, 1); rod(R, body, [-0.3, 0.4, 0], [-0.56, 0.58, 0], 0.14, 0.02);
  const wings = [-1, 1].map((s) => { const w = grp(R, 0.02, 0.45, s * 0.28); ball(w, shade, 0.17, -0.09, -0.04, s * 0.02, 1.4, 0.8, 0.35); return w; });
  const H = grp(R, 0.22, 0.72, 0); ball(H, body, 0.23, 0, 0, 0); tube(H, shade, [[0, 0.21, 0], [0.03, 0.32, 0], [-0.08, 0.34, 0]], 0.025);
  for (const s of [-1, 1]) eye(H, 0.14, 0.07, s * 0.15, 0.08, s);
  const top = ball(H, BILL, 0.11, 0.27, -0.03, 0, 1.4, 0.38, 1.05), low = ball(H, '#c9661c', 0.09, 0.24, -0.09, 0, 1.3, 0.35, 0.95);
  const feet = [-1, 1].map((s) => { const leg = limb(D, BILL, 0.035), f = ball(D, BILL, 0.09, 0, 0, 0, 1.3, 0.3, 1.1); return (dx, y) => { leg([-0.02, 0.2, s * 0.14], [-0.02 + dx, y, s * 0.14]); f.position.set(0.07 + dx, y, s * 0.14); }; }); feet.forEach((f) => f(0, 0.03));
  const eyes = R.children.length && H.children.filter((o) => o.isGroup);
  return { D, R, H, wings, blink(k) { eyes.forEach((e) => { e.scale.y = k; }); }, peep(v) { low.position.y = -0.09 - 0.08 * v; low.rotation.z = -0.5 * v; top.rotation.z = 0.25 * v; }, waddle(dist, stride, v) { R.rotation.x = 0.17 * v * sin(TAU * dist / stride); R.position.y = 0.025 * v * (0.5 - 0.5 * cos(2 * TAU * dist / stride)); feet.forEach((f, i) => { const [dx, lift] = gait(dist, stride, i * 0.5); f(dx * v, 0.03 + 0.08 * lift * v); }); } };
}
function orphan() {
  const G = new THREE.Group(); loose(bx(G, '#2a2633', 3.2, 0.06, 1.9, 0, -0.03, -0.3));
  // the init tower: a hollow house with a door facing the front
  const T = grp(G, 0.95, 0, -0.1), W = '#8d86a8', W2 = '#a59ec2';
  for (const x of [-0.47, 0.47]) bx(T, W, 0.16, 1.2, 1.38, x, 0.6, -0.66); bx(T, W, 0.78, 1.2, 0.08, 0, 0.6, -1.31); bx(T, W2, 1.1, 0.2, 1.42, 0, 1.28, -0.66); for (const x of [-0.45, 0.45]) bx(T, W2, 0.2, 1.2, 0.08, x, 0.6, 0);
  add(T, new THREE.ConeGeometry(0.85, 0.6, 4), '#d9a04a', 0, 1.68, -0.66).rotation.y = PI / 4; bx(T, '#ffd98a', 0.7, 1.1, 0.02, 0, 0.6, -1.26);
  const leaves = [-1, 1].map((sd) => { const g = grp(T, sd * 0.38, 0, 0.01); bx(g, '#6a4a3a', 0.375, 1.18, 0.05, -sd * 0.19, 0.59, 0); ball(g, '#e8c868', 0.045, -sd * 0.31, 0.55, 0.04); return { g, sd }; });
  const bush = grp(G, -1.18, 0, 0.23); for (const [x, y, z, r] of [[0, 0.32, 0, 0.45], [-0.32, 0.26, 0, 0.32], [0.32, 0.26, 0, 0.32], [0, 0.93, 0, 0.42], [-0.3, 0.72, 0, 0.34], [0.3, 0.72, 0, 0.34]]) ball(bush, y > 0.5 ? '#3f7a52' : '#2f5f42', r, x, y, z, 1, 1, 0.75);
  const d = duck(G, '#ffd84a', '#d8a820', 0.66), mum = duck(G, '#b8804a', '#8a5a30', 0.92), old = duck(G, '#f4f0e6', '#b9b0c8', 0.86);
  const hug = loose(grp(G)), wing = limb(hug, '#d9d2e8', 0.05, 0.12), wingTip = ball(hug, '#d9d2e8', 0.12, 0, 0, 0); // it closes round the duckling and lets go
  const ask = grp(G); const hook = add(ask, new THREE.TorusGeometry(0.13, 0.045, 8, 16, PI * 1.45), PALE, 0, 0.17, 0); hook.rotation.z = -PI * 0.5; rod(ask, PALE, [0, 0.05, 0], [0, -0.04, 0], 0.045); ball(ask, PALE, 0.055, 0, -0.17, 0);
  const tears = [0, 1, 2, 3].map(() => loose(ball(G, '#7fd8ff', 0.055, 0, 0, 0, 0.8, 1.3, 0.8)));
  const heart = grp(G); for (const s of [-1, 1]) ball(heart, '#ff6a8a', 0.09, s * 0.07, 0, 0); add(heart, new THREE.ConeGeometry(0.15, 0.17, 12), '#ff6a8a', 0, -0.11, 0).rotation.z = PI;
  const go = (t, pts) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const a = pts[i - 1], b = pts[i], k = S(0, 1, (t - a[0]) / (b[0] - a[0])); return [mix(a[1], b[1], k), mix(a[2], b[2], k)]; } return pts[pts.length - 1].slice(1); };
  // [u, x, z]
  const DP = [[0, 0.2, 0.45], [0.45, 0.2, 0.45], [0.6, 0.85, 0.5], [0.66, 0.85, 0.5], [0.76, 0.8, -0.3], [0.82, 0.8, -0.4]];
  const MP = [[0, -0.62, -0.32], [0.07, -0.62, -0.32], [0.21, -1.5, -0.7], [0.83, -1.5, -0.7], [0.97, -0.62, -0.32], [1, -0.62, -0.32]];
  const dk = (t) => (t < 0.835 ? go(t, DP) : go(t - 0.01, [[0.82, -1.15, -0.25], [0.825, -1.15, -0.25], [0.915, -0.18, -0.02], [0.985, 0.2, 0.45]]));
  // distance walked up to each moment, leaving out the unseen move from the house to behind the bush
  const odo = (pos) => { const t = [0]; let q = pos(0); for (let i = 1; i <= 1000; i++) { const n = pos(i / 1000), d = Math.hypot(n[0] - q[0], n[1] - q[1]); t.push(t[i - 1] + (d < 0.1 ? d : 0)); q = n; } return (u) => { const k = min(999, floor(u * 1000)); return mix(t[k], t[k + 1], u * 1000 - k); }; };
  const dOdo = odo(dk), mOdo = odo((t) => go(t, MP));
  const step = (o, pos, far, u, stride) => { const [x, z] = pos(u), a = pos(max(0, u - 0.004)), b = pos(min(1, u + 0.004)), sp = Math.hypot(b[0] - a[0], b[1] - a[1]); o.D.position.x = x; o.D.position.z = z; o.waddle(far(u) / o.D.scale.x, stride, sp > 0.1 ? 0 : min(1, sp / 0.012)); };
  return { G, tick(u) {
    step(d, dk, dOdo, u, 0.36); step(mum, (t) => go(t, MP), mOdo, u, 0.5);
    // the parent turns away and goes behind the bush; a new one brings the next duckling out
    const away = S(0.05, 0.1, u) - S(0.81, 0.83, u); mum.D.rotation.y = head(-1, -0.35) * away + 0.0;
    if (u > 0.83) mum.D.rotation.y = 0;
    mum.H.rotation.z = -0.2 * (1 - away) * (1 - S(0.05, 0.1, u)) ; mum.blink(blink(u, [0.03, 0.14, 0.93], 0.022));
    const lost = S(0.2, 0.24, u) - S(0.45, 0.48, u), watch = S(0.07, 0.12, u) - S(0.2, 0.24, u), inward = S(0.66, 0.7, u) - S(0.83, 0.835, u);
    d.D.rotation.y = (u < 0.66 ? PI * watch + lost * 1.5 * sin(TAU * S(0.23, 0.45, u) * 1.5) : 0) + (PI / 2) * inward;
    d.D.position.y = 0.14 * hump(0.45, 0.49, u);
    d.peep(lost * max(0, sin(u * TAU * 17)) ** 2); d.H.rotation.z = 0.3 * lost * (0.3 - 1) - 0.25 * S(0.62, 0.66, u) * (1 - S(0.8, 0.82, u));
    d.wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (0.9 * hump(0.44, 0.5, u) + 0.3 * lost * sin(u * TAU * 17)); });
    d.blink(blink(u, [0.02, 0.3, 0.55, 0.92], 0.022) * (1 - 0.55 * lost));
    const [x, z] = dk(u);
    const q = lost * S(0.23, 0.27, u); ask.scale.setScalar(max(0.001, q * (1.15 + 0.12 * sin(u * TAU * 9)))); ask.position.set(x, 1.05, z); ask.rotation.y = 0.45;
    tears.forEach((t, i) => { const k = mod1(u * 14 + i / 4), sd = i % 2 ? 1 : -1; t.scale.setScalar(max(0.001, q * sin(PI * k))); t.position.set(x + sd * (0.16 + 0.22 * k), 0.53 - 0.45 * k * k, z + 0.14); });
    // the door opens and the keeper comes out to the sill, puts a wing round the little one and takes it in
    const open = S(0.4, 0.46, u) - S(0.77, 0.82, u); leaves.forEach(({ g, sd }) => { g.rotation.y = -sd * 1.55 * open; });
    const out = S(0.43, 0.52, u) - S(0.66, 0.76, u);
    old.D.position.set(0.99, 0, mix(-0.95, -0.22, out)); old.D.rotation.y = -PI / 2 + 0.3 * out * S(0.55, 0.6, u) * -1;
    old.waddle(1.6 * out, 0.4, min(1, hump(0.43, 0.52, u) + hump(0.66, 0.76, u))); old.peep(hump(0.49, 0.58, u) * max(0, sin(u * TAU * 22))); old.H.rotation.z = -0.25 * S(0.6, 0.64, u) * (1 - S(0.7, 0.74, u)); old.blink(blink(u, [0.53, 0.64], 0.022));
    const reach = S(0.57, 0.63, u) * (1 - S(0.75, 0.79, u));
    const a = [old.D.position.x - 0.2, 0.46, old.D.position.z + 0.12], b = [x - 0.14, 0.34, z + 0.22], tip = a.map((v, i) => mix(v, b[i], reach));
    wing(a, tip); wingTip.position.set(...tip); wingTip.scale.setScalar(max(0.001, reach));
    const h = S(0.62, 0.74, u); heart.scale.setScalar(max(0.001, S(0.62, 0.66, u) * (1 - S(0.74, 0.79, u)))); heart.position.set(x, 0.9 + 0.3 * h, z + 0.1);
  } };
}
function microDucks() {
  const G = new THREE.Group(), R = 1.3, AT = 1.85; // AT: where the twig lies, front and centre
  loose(add(G, new THREE.CylinderGeometry(1.6, 1.6, 0.06, 40), '#3a1f45', 0, -0.04, 0));
  add(G, new THREE.CylinderGeometry(0.5, 0.6, 0.22, 24), '#7a4a8c', 0, 0.11, 0); ball(G, '#ff8ae0', 0.4, 0, 0.24, 0, 1, 0.55, 1); add(G, new THREE.TorusGeometry(0.48, 0.05, 8, 28), '#d9a8e8', 0, 0.25, 0).rotation.x = PI / 2;
  // the one thing they all have to get over: a log across the path
  const log = loose(grp(G)); rod(log, '#a86a34', [cos(AT) * 0.86, 0.13, sin(AT) * 0.86], [cos(AT) * 1.68, 0.13, sin(AT) * 1.68], 0.14); for (const r of [0.86, 1.68]) { ball(log, '#e8bb72', 0.125, cos(AT) * r, 0.13, sin(AT) * r); ball(log, '#8a5a30', 0.05, cos(AT) * (r + (r > 1 ? 0.11 : -0.11)), 0.13, sin(AT) * (r + (r > 1 ? 0.11 : -0.11))); }
  const mum = duck(G, '#f4f0e6', '#b9b0c8', 1.1); const kids = [0, 1, 2, 3].map(() => duck(G, '#ffd84a', '#d8a820', 0.62));
  const shadows = [0.4, 0.24, 0.24, 0.24, 0.24].map((r) => loose(add(G, new THREE.CylinderGeometry(r, r, 0.012, 20), '#12071a'))); // left on the floor, so a hop shows
  const put = (d, a, h) => { const near = mod1((a - AT) / TAU + 0.5) * TAU - PI, w = 0.4, j = Math.abs(near) < w ? cos(near / w * PI / 2) : 0; d.D.position.set(R * cos(a), h * j, R * sin(a)); d.D.rotation.y = head(-sin(a), cos(a)); d.D.rotation.order = 'YXZ'; d.R.rotation.z = -0.3 * sin(PI * near / w) * (j > 0 ? 1 : 0); return j; };
  return { G, tick(u) {
    const a0 = u * TAU + 1.0, lap = TAU * R;
    const all = [[mum, 0, 1.1, 0.7], ...kids.map((k, i) => [k, 0.9 + i * 0.6, 0.62, 0.72])];
    all.forEach(([d, back, k, h], i) => {
      const j = put(d, a0 - back, h); shadows[i].position.set(d.D.position.x, 0.001, d.D.position.z); shadows[i].scale.setScalar(1 - 0.3 * j); d.waddle(u * lap / k, lap / k / (i ? 30 : 20), 1 - min(1, j * 3));
      d.wings.forEach((w, n) => { w.rotation.x = (n ? -1 : 1) * 1.3 * j * (0.7 + 0.3 * sin(u * TAU * 40)); }); d.peep(i ? 0 : max(0, sin(u * TAU * 7)) ** 2 * 0.5);
      d.H.rotation.z = 0.07 * sin(u * TAU * 32 - i);
      d.blink(blink(u, [0.2 + i * 0.09, 0.7 + i * 0.04], 0.02));
    });
  } };
}

// ---- index owl: sits on a stack of books, swings its head right round to search, and one book slides out to it
function owl() {
  const G = new THREE.Group(), A = '#7f93c4', B = '#4f619a', C = '#efe6d0', Y = '#ffd23f';
  loose(bx(G, '#3a2a40', 3.0, 0.06, 1.4, 0.1, -0.03, 0));
  const stack = [['#2f7a62', 1.0, 0], ['#c4567c', 0.9, 0.09], ['#e0a03a', 0.96, -0.05]]; stack.forEach(([c, w, t], i) => { const g = grp(G, -0.62, 0.09 + i * 0.18, 0); g.rotation.y = t; bx(g, c, w, 0.18, 0.72, 0, 0, 0); bx(g, C, w - 0.02, 0.11, 0.74, 0.04, 0, 0); });
  // the shelf it searches
  bx(G, '#5a3426', 1.1, 0.1, 0.55, 0.57, 0.05, -0.25); const cols = ['#c8404a', '#2f5a48', '#6a3f86', '#9a5a22', '#2f4a7a'];
  const books = cols.map((c, i) => { const g = grp(G, 0.16 + i * 0.205, 0.1, -0.25), h = [0.76, 0.66, 0.7, 0.62, 0.68][i]; bx(g, c, 0.19, h, 0.45, 0, h / 2, 0); bx(g, '#e8c868', 0.2, 0.05, 0.47, 0, h - 0.14, 0); return g; });
  const O = grp(G, -0.62, 0.54, 0), Bd = grp(O);
  ball(Bd, A, 0.38, 0, 0.42, 0, 0.95, 1.15, 0.95); ball(Bd, C, 0.28, 0.14, 0.36, 0, 0.9, 1.15, 1.05); for (const [y, z] of [[0.42, -0.1], [0.42, 0.1], [0.28, 0], [0.3, -0.18], [0.3, 0.18]]) ball(Bd, B, 0.035, 0.39 - Math.abs(z) * 0.3, y, z, 0.5, 1, 1);
  const wings = [-1, 1].map((s) => { const w = grp(Bd, -0.02, 0.6, s * 0.33); ball(w, B, 0.22, -0.04, -0.2, s * 0.02, 0.9, 1.35, 0.4); return w; });
  rod(Bd, B, [-0.25, 0.2, 0], [-0.45, 0.08, 0], 0.14, 0.06);
  for (const s of [-1, 1]) for (const k of [-1, 0, 1]) rod(O, '#f08a2a', [0.14, 0.05, s * 0.13], [0.31, 0.015, s * 0.13 + k * 0.06], 0.035, 0.012);
  const H = grp(Bd, 0.02, 0.98, 0); ball(H, A, 0.33, 0, 0, 0, 0.95, 0.92, 1.1);
  const eyes = [-1, 1].map((s) => { ball(H, C, 0.19, 0.2, 0.01, s * 0.14, 0.7, 1, 1); const g = grp(H, 0.31, 0.03, s * 0.14); ball(g, Y, 0.115, 0, 0, 0, 0.6, 1, 1); const q = ball(g, INK, 0.07, 0.055, 0, 0, 0.6, 1, 1); return { g, q }; });
  add(H, new THREE.ConeGeometry(0.06, 0.16, 8), '#f08a2a', 0.36, -0.1, 0).rotation.z = PI;
  const tufts = [-1, 1].map((s) => { const g = grp(H, 0.02, 0.23, s * 0.24); add(g, new THREE.ConeGeometry(0.09, 0.26, 8), B, 0, 0.09, 0); g.rotation.x = s * 0.45; return g; });
  const V = new THREE.Vector3(), Q = new THREE.Quaternion(), DOWN = new THREE.Vector3(0, -1, 0);
  return { G, tick(u) {
    // swing right round one way, then the other; reach over, hook the book out with a wing tip, read, push it back
    const look = -2.7 * (S(0.05, 0.17, u) - S(0.2, 0.36, u)) + 2.3 * (S(0.2, 0.36, u) - S(0.38, 0.46, u));
    const reach = S(0.47, 0.55, u) * (1 - S(0.85, 0.91, u)), out = S(0.56, 0.66, u) - S(0.76, 0.85, u), read = S(0.64, 0.68, u) - S(0.76, 0.8, u), breathe = sin(u * TAU * 4);
    H.rotation.y = look - 0.2 * reach; H.rotation.z = -0.3 * reach - 0.12 * read + 0.12 * hump(0.89, 0.98, u); H.rotation.x = 0.2 * hump(0.89, 0.98, u);
    Bd.scale.set(1 + 0.015 * breathe, 1 - 0.012 * breathe, 1 + 0.015 * breathe); Bd.rotation.z = -0.24 * reach + 0.06 * out;
    books[0].position.z = -0.25 + 0.34 * out; books[0].rotation.x = 0.12 * out;
    G.updateMatrixWorld(true);
    // the wing tip rests on the top front edge of the book
    const tip = books[0].localToWorld(V.set(0, 0.77, 0.16)); Bd.worldToLocal(tip);
    const w = wings[1], to = tip.clone().sub(w.position), len = to.length(); Q.setFromUnitVectors(DOWN, to.normalize());
    w.quaternion.identity().slerp(Q, reach); w.scale.set(1 - 0.25 * reach, mix(1, len / 0.47, reach), 1);
    wings[0].rotation.x = 0.06 * hump(0.05, 0.4, u);
    eyes.forEach(({ g, q }) => { const wide = 1 + 0.22 * hump(0.4, 0.56, u); g.scale.set(1, wide * blink(u, [0.03, 0.44, 0.74, 0.94], 0.022), wide); q.position.z = 0.035 * sin(TAU * S(0.66, 0.77, u)); });
    tufts.forEach((t, i) => { t.rotation.z = 0.25 * hump(0.4, 0.56, u) - 0.12 * sin(TAU * S(0.08, 0.4, u)); });
  } };
}

sketch('silverfish-libraries', silverfish, 1.45, 0.66, 1, 7);
sketch('ant-libraries', ant, 1.55, 0.82, 0, 7);
sketch('kangaroo-libraries', kangaroo, 1.45, 1.12, 0, 8);
sketch('cuckoo-linker', cuckoo, 1.6, 1.15, 0, 10);
sketch('missing-piece-linker', piece, 1.5, 0.82, 1, 8);
sketch('mole-linker', moleLinker, 1.6, 0.55, 0, 9);
sketch('mole-ept', moleEpt, 1.65, 0.4, 0, 8);
sketch('duck-userspace', orphan, 1.68, 0.8, 0, 9);
sketch('duck-microcode', microDucks, 1.6, 0.45, 0, 8);
sketch('owl-libraries', owl, 1.48, 0.8, 0, 7);
