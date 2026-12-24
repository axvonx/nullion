// Agent 1: twelve forms. One thing is kept constant per creature (a face), bodies change per layer.
// Everything moves on eased curves; things arrive and leave by travelling or growing; nothing is switched on or off while it can be seen.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI;
// ---- motion ----------------------------------------------------------------------------------------------------------
const lerp = (a, b, k) => a + (b - a) * k;
const win = (a, b, u, e = 0.04) => S(a, a + e, u) * (1 - S(b - e, b, u));
const hump = (a, b, u) => (u <= a || u >= b ? 0 : sin(PI * (u - a) / (b - a)) ** 2);   // 0 -> 1 -> 0, at rest at both ends
const settle = (a, b, u) => { const k = min(1, max(0, (u - a) / (b - a))); return 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; }; // overshoots, then rests
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.014, c + 0.014, u)), 0);
const show = (o, k) => { o.visible = k > 0.004; o.scale.setScalar(max(k, 1e-3)); };
const away = (o, v) => { o.userData.detached = v; };                                // meant to be apart just now
// ---- shared parts ----------------------------------------------------------------------------------------------------
const eye = (p, x, y, z, r, look = 0.3) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * look, 0, s * r * 0.55); return g; };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 8), c, x, y, z);
// the possum face: white face, black eye patches, black round ears, pink pointed nose
function possumHead(p, x, y, z, k = 1) {
  const H = grp(p, x, y, z); H.scale.setScalar(k);
  ball(H, '#f4f1ea', 0.26, 0, 0, 0, 1.05, 0.95, 1); const sn = cone(H, '#f4f1ea', 0.17, 0.36, 0.33, -0.06, 0); sn.rotation.z = -PI / 2; ball(H, '#f08ca8', 0.065, 0.5, -0.06, 0);
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.07, 0.2, s * 0.17); ball(e, '#24212c', 0.12, -0.01, 0.04, s * 0.02, 0.6, 1, 1); ball(e, '#f08ca8', 0.06, 0.03, 0.04, s * 0.03, 0.6, 1, 1); return e; });
  for (const s of [-1, 1]) ball(H, '#3a3544', 0.1, 0.17, 0.06, s * 0.18, 1.2, 0.85, 0.7);
  return { H, ears, eyes: [-1, 1].map((s) => eye(H, 0.22, 0.07, s * 0.245, 0.065)) };
}
const pinkTail = (p, pts, r = 0.055) => tube(p, '#f08ca8', pts, r);
// the dog face: golden head, floppy brown ears, one brown patch over the right eye, black nose
function dogHead(p, x, y, z, k = 1) {
  const H = grp(p, x, y, z); H.scale.setScalar(k); const gold = '#e8a84a', brown = '#8a4b26';
  ball(H, gold, 0.25, 0, 0, 0); ball(H, '#f6d9a0', 0.15, 0.22, -0.07, 0, 1.35, 0.85, 1); ball(H, INK, 0.065, 0.42, -0.02, 0); ball(H, brown, 0.13, 0.13, 0.07, 0.15, 1, 1.1, 0.75);
  const eyes = [-1, 1].map((s) => eye(H, 0.19, 0.09, s * 0.22, 0.07));
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.07, 0.15, s * 0.17); ball(e, brown, 0.13, -0.02, -0.13, s * 0.045, 0.85, 1.7, 0.55); return e; });
  const tongue = grp(H, 0.25, -0.17, 0); ball(tongue, '#f0607a', 0.07, 0.03, -0.03, 0, 1.1, 0.45, 0.8);
  return { H, ears, eyes, tongue };
}
// a dog: body shape differs per layer, the head is the same. Feet rest on y 0.
function dog({ len = 0.62, girth = 0.25, leg = 0.34, head = 1, fur = '#e8a84a', fluff = true, waist = false }) {
  const D = new THREE.Group(), I = grp(D, 0, 0.062 - girth * 0.05, 0), B = grp(I, 0, leg + girth * 0.6, 0);
  if (waist) { ball(B, fur, girth * 1.25, len * 0.28, 0.02, 0, 1.1, 1.05, 0.85); ball(B, fur, girth * 0.6, -len * 0.08, 0.06, 0, 2.4, 0.8, 0.8); ball(B, fur, girth * 0.85, -len * 0.45, 0.05, 0, 1, 1, 0.85); }
  else ball(B, fur, girth, 0, 0, 0, len / girth / 1.55, 1, 0.92);
  const hx = len * 0.55 + (waist ? 0.08 : 0), hy = girth + (waist ? 0.24 : 0.14);
  rod(B, fur, [len * 0.3, girth * 0.3, 0], [hx, hy, 0], girth * 0.55, girth * 0.42);
  const h = dogHead(B, hx + 0.03, hy + 0.06, 0, head);
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => { const g = grp(I, f * len * 0.34, leg + girth * 0.35, s * girth * 0.6); rod(g, fur, [0, 0.02, 0], [0.02, -leg - girth * 0.3, 0], waist ? 0.065 : 0.09, waist ? 0.04 : 0.07); ball(g, '#f6d9a0', 0.08, 0.06, -leg - girth * 0.3, 0, 1.3, 0.75, 1); return { g, f, z: s * girth * 0.6, ph: f * s > 0 ? 0 : PI, y: leg + girth * 0.35 }; });
  const tail = grp(B, -len * (waist ? 0.55 : 0.5), girth * 0.2, 0); if (fluff) { tube(tail, fur, [[0, 0, 0], [-0.2, 0.1, 0], [-0.3, 0.34, 0]], 0.08); ball(tail, '#f6d9a0', 0.1, -0.31, 0.36, 0); } else tube(tail, fur, [[0, 0, 0], [-0.24, -0.02, 0], [-0.36, 0.2, 0]], 0.04);
  const stride = 2 * (leg + girth * 0.3); // ground covered by half a gait cycle = stride * sin(amp)
  return { D, B, h, legs, tail, stride, gait(dist, amp = 0.55, k = 1) { const p = PI * dist / (stride * sin(amp)); legs.forEach((l) => { l.g.rotation.z = amp * k * sin(p * 0.5 * 2 + l.ph); l.g.position.y = l.y + 0.05 * k * max(0, cos(p + l.ph)); }); return p; } };
}
// the hoop snake's head (all three snakes share it): big jaw, big amber-rimmed eyes standing up on both sides, red forked tongue
function snakeHead(p, col) {
  const H = grp(p); ball(H, col, 0.19, 0.04, 0, 0, 1.4, 0.9, 1.05); ball(H, '#f7e27a', 0.12, 0.08, -0.08, 0, 1.6, 0.6, 1.1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.13, s * 0.13); ball(e, '#ffb02e', 0.095, 0, 0, 0); ball(e, PALE, 0.07, 0.015, 0.005, s * 0.045); ball(e, INK, 0.043, 0.035, 0.005, s * 0.095); return e; });
  const tg = grp(H, 0.28, -0.03, 0); for (const s of [-1, 1]) rod(tg, '#e8415e', [-0.04, 0, 0], [0.15, 0, s * 0.06], 0.018);
  return { H, eyes, tg };
}
const chain = (p, n, c1, c2, r) => Array.from({ length: n }, (_, i) => ball(p, floor(i / 3) % 2 ? c2 : c1, r * (i > n - 9 ? 0.45 + 0.55 * (n - 1 - i) / 8 : 1), 0, 0, 0));

// ---- 1. hop mayfly -------------------------------------------------------------------------------------------------
function mayfly() {
  const G = new THREE.Group(), F = grp(G), body = '#e8b83c', dk = '#7a5418';
  const fly = grp(F); ball(fly, body, 0.2, 0, 0, 0, 1.25, 1, 1); const hd = grp(fly, 0.3, 0.05, 0); ball(hd, body, 0.17, 0, 0, 0); const eyes = [-1, 1].map((s) => eye(hd, 0.08, 0.06, s * 0.13, 0.095));
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.08, 0.14]) { const g = grp(fly, x, -0.1, s * 0.08); tube(g, dk, [[0, 0, 0], [0.08, -0.15, s * 0.08], [0.16, -0.26, s * 0.06]], 0.022); legs.push(g); }
  const shape = new THREE.Shape(); shape.moveTo(0.1, 0); shape.quadraticCurveTo(0.22, 0.6, -0.14, 0.8); shape.quadraticCurveTo(-0.42, 0.55, -0.2, 0); shape.lineTo(0.1, 0);
  const wings = [-1, 1].map((s) => { const w = grp(fly, 0.03, 0.14, s * 0.07); add(w, new THREE.ShapeGeometry(shape), '#bfe8f4'); for (const e of [[-0.14, 0.76], [-0.3, 0.45], [0.06, 0.45]]) rod(w, '#4a93b8', [0, 0, s * 0.006], [e[0], e[1], s * 0.006], 0.012); return { w, s }; });
  const beads = Array.from({ length: 4 }, (_, i) => ball(F, i % 2 ? '#e0508c' : '#ff7a3c', 0.135 - i * 0.012, 0, 0, 0));
  const fil = grp(F); for (const s of [-1, 1]) tube(fil, dk, [[0, 0, 0], [-0.28, 0.08, s * 0.09], [-0.54, 0.24, s * 0.18]], 0.018);
  const mast = () => { const g = grp(G); rod(g, '#8d97b8', [0, 0, 0], [0, 0.27, 0], 0.045, 0.03); bx(g, '#59648c', 0.3, 0.07, 0.3, 0, 0.035, 0); const lamp = ball(g, '#57d6a0', 0.11, 0, 0.33, 0); lamp.material = lamp.material.clone(); const hoop = add(g, new THREE.TorusGeometry(0.16, 0.028, 6, 20), '#57d6a0', 0, 0.33, 0); hoop.rotation.y = 0.7; return { g, lamp }; };
  const masts = [mast(), mast()], green = new THREE.Color('#57d6a0'), white = new THREE.Color('#eafff6');
  const bpos = (i) => [-0.29 - i * 0.2, 0.01 + 0.028 * i * i], T = [0.13, 0.31, 0.49, 0.67];
  return { G, tick(u) {
    const old = u < 0.885, gone = S(0.8, 0.885, u), born = S(0.885, 0.99, u);
    let n = 4; if (old) for (const t of T) n -= S(t, t + 0.07, u);
    const flap = TAU * 26 * u, y = 1.02 + 0.09 * sin(u * TAU * 4) + 0.025 * sin(flap) + (old ? T.reduce((v, t) => v + 0.17 * hump(t - 0.02, t + 0.11, u), 0) - 0.3 * gone : -0.45 * (1 - born));
    const x = 0.1 + (old ? -0.45 * gone : 0.25 * (1 - born));
    F.position.set(x, y, 0); show(F, old ? 1 - gone : born); fly.rotation.z = 0.08 * sin(u * TAU * 4 + 1.4) - (old ? 0.3 * gone : 0.25 * (1 - born));
    wings.forEach(({ w, s }) => { w.rotation.x = s * (0.3 + 0.55 * sin(flap)); });
    legs.forEach((l, i) => { l.rotation.z = 0.18 * sin(u * TAU * 4 - 0.8 + i * 0.3); }); hd.rotation.z = 0.1 * sin(u * TAU * 4 + 2); eyes.forEach((e) => { e.scale.y = blink(u, 0.24, 0.76); });
    beads.forEach((b, i) => { const t = T[3 - i], k = old ? S(t, t + 0.15, u) : 0, [bx0, by0] = bpos(i), w = 0.045 * sin(u * TAU * 4 - 0.7 * (i + 1));
      // a dropped bead swings down on an arc, lands on the floor and shrinks away
      const fx = -0.3 * k, fy = -(y + by0 - 0.12) * k * k + 0.18 * sin(PI * min(1, k * 2)); b.position.set(bx0 + fx, by0 + w * (1 - k) + fy, 0);
      away(b, k > 0.02); b.scale.setScalar(max(1e-3, 1 - (old ? S(t + 0.15, t + 0.21, u) : 0))); b.visible = b.scale.x > 0.01; });
    const j = max(0, n - 1), lo = floor(j), [ax, ay] = bpos(lo), [cx, cy] = bpos(min(3, lo + 1)), fr = j - lo;
    fil.position.set(lerp(-0.1, lerp(ax, cx, fr) - 0.08, S(0, 1, n)), lerp(0, lerp(ay, cy, fr), S(0, 1, n)) + 0.045 * sin(u * TAU * 4 - 0.7 * (j + 1)), 0); fil.rotation.z = 0.14 * sin(u * TAU * 4 - 3.4);
    masts.forEach((q, i) => { const p = (u * 3 + i * 0.5) % 1; q.g.position.set(1.2 - 2.4 * p, 0, 0); show(q.g, S(0, 0.16, p) * (1 - S(0.84, 1, p))); q.lamp.material.color.lerpColors(green, white, max(0, 1 - Math.abs(q.g.position.x + 0.1) / 0.45)); });
  } };
}
// ---- 2. masquerade possum ------------------------------------------------------------------------------------------
function possumNat() {
  const G = new THREE.Group(), M = grp(G, -0.3, 0, 0), grey = '#8e8a9c';
  const body = grp(M, 0, 0.44, 0); ball(body, grey, 0.36, -0.02, 0, 0, 1.65, 0.92, 0.95);
  for (const s of [-1, 1]) for (const x of [-0.34, 0.28]) { rod(M, grey, [x, 0.36, s * 0.22], [x + 0.03, 0.05, s * 0.25], 0.085, 0.055); ball(M, '#f08ca8', 0.065, x + 0.07, 0.048, s * 0.25, 1.4, 0.7, 1); }
  const tail = grp(body, -0.55, 0, 0); pinkTail(tail, [[0, 0, 0], [-0.26, -0.14, 0.08], [-0.34, 0.16, 0.14], [-0.14, 0.24, 0.14]]);
  const neck = grp(M, 0.56, 0.5, 0); const h = possumHead(neck, 0.24, -0.02, 0, 1.08);
  const mask = grp(h.H); for (const s of [-1, 1]) { ball(mask, '#7b3fd0', 0.16, 0.18, 0.08, s * 0.2, 1.1, 0.9, 0.55); for (const [k, c] of ['#2fd0b0', '#f2c13c', '#ff5f9e'].entries()) { const f = ball(mask, c, 0.05, 0.14 - k * 0.11, 0.29 + 0.03 * k, s * 0.26, 0.7, 2.6, 0.6); f.rotation.z = 0.3 + k * 0.4; } tube(mask, '#7b3fd0', [[0.22, 0.09, s * 0.28], [0.02, 0.1, s * 0.29], [-0.2, 0.05, s * 0.18]], 0.022); }
  rod(mask, '#7b3fd0', [0.34, 0.1, -0.2], [0.34, 0.1, 0.2], 0.04); h.eyes.forEach((e, i) => { e.position.set(0.25, 0.08, (i ? 1 : -1) * 0.27); });
  const joey = (col) => { const j = grp(G); j.rotation.y = -1.05; const b = grp(j); ball(b, grey, 0.115, 0, 0.11, 0, 1.05, 1, 1); ball(b, col, 0.085, 0.04, 0.175, 0, 1.35, 0.5, 1.35); const jh = possumHead(b, 0.07, 0.27, 0, 0.5); pinkTail(b, [[-0.08, 0.08, 0], [-0.19, 0.1, 0], [-0.19, 0.22, 0]], 0.028); return { j, b, jh }; };
  const cols = ['#e8574a', '#2fb6e8', '#6cc85a'], seat = [[-0.02, 0.73], [-0.46, 0.66], [0.42, 0.68]];
  const J = cols.map(joey);
  const parcel = grp(G); away(parcel, true); bx(parcel, '#d9a860', 0.24, 0.2, 0.22, 0, 0, 0); bx(parcel, '#2fb6e8', 0.25, 0.21, 0.065, 0, 0, 0); bx(parcel, '#2fb6e8', 0.065, 0.21, 0.23, 0, 0, 0);
  return { G, tick(u) {
    const br = sin(u * TAU * 3); body.scale.set(1, 1 + 0.025 * br, 1 + 0.02 * br); tail.rotation.x = 0.25 * sin(u * TAU * 2); tail.rotation.z = 0.12 * sin(u * TAU * 2 - 1);
    h.eyes.forEach((e) => { e.scale.y = blink(u, 0.3, 0.86); });
    J.forEach(({ j, b, jh }, i) => { const [x, y] = seat[i]; j.position.set(M.position.x + x, y + 0.012 * br, 0); j.rotation.y = -1.05; b.rotation.z = 0.08 * sin(u * TAU * 3 - 1 - i * 1.7); jh.H.rotation.set(0, 0.35 * sin(u * TAU * 2 + i * 2.2), 0.12 * sin(u * TAU * 3 + i)); jh.eyes.forEach((e) => { e.scale.y = blink(u, 0.12 + i * 0.23, 0.66 + i * 0.11); }); show(j, 1); away(j, false); });
    // the blue joey dips, leaps off, scampers out; a blue parcel flies in; she takes it on her nose and tosses it back; the joey is there again
    const { j, b } = J[1], [x0, y0] = seat[1], sx = M.position.x + x0;
    const dip = hump(0.05, 0.11, u), a = S(0.09, 0.22, u), run = S(0.22, 0.37, u);
    if (u < 0.6) { j.position.set(lerp(sx, 0.98, a) + 0.45 * run, y0 * (1 - a) + 0.75 * sin(PI * a) + 0.09 * Math.abs(sin(run * PI * 3)) - 0.05 * dip, 0.45 * a); j.rotation.y = -1.05 * (1 - S(0.08, 0.2, u)); show(j, 1 - S(0.31, 0.38, u)); b.scale.set(1, 1 - 0.3 * dip + 0.15 * hump(0.1, 0.17, u), 1); away(j, a > 0.02); }
    else { const k = settle(0.72, 0.84, u); show(j, u < 0.72 ? 0 : max(0, k)); b.scale.set(1, 1 - 0.2 * hump(0.8, 0.88, u), 1); }
    const inK = S(0.4, 0.55, u), toss = S(0.61, 0.76, u), nose = [M.position.x + 1.4, 0.44];
    if (u < 0.61) { parcel.position.set(lerp(1.5, nose[0], inK), lerp(0.75, nose[1], inK) + 0.25 * sin(PI * inK), 0.02); parcel.rotation.z = 0.5 * (1 - inK); }
    else { parcel.position.set(lerp(nose[0], sx, toss), lerp(nose[1], y0 + 0.12, toss) + 0.55 * sin(PI * toss), 0.02); parcel.rotation.z = toss * TAU; }
    show(parcel, S(0.4, 0.46, u) * (1 - S(0.73, 0.81, u)));
    neck.rotation.z = 0.22 * hump(0.45, 0.6, u) * -1 + 0.4 * hump(0.57, 0.72, u) + 0.05 * sin(u * TAU * 2);
  } };
}
// ---- 3. zombie possum ----------------------------------------------------------------------------------------------
function possumZombie() {
  const G = new THREE.Group(), Z = grp(G, 0.42, 0, 0), grey = '#8e8a9c';
  const B = grp(Z); const belly = grp(B, 0, 0.25, 0); ball(belly, grey, 0.32, 0, 0, 0, 1.4, 0.75, 1); ball(belly, '#d9d4e0', 0.25, 0, 0.11, 0, 1.35, 0.55, 0.95);
  const paws = []; for (const s of [-1, 1]) for (const x of [-0.22, 0.2]) { const g = grp(B, x, 0.4, s * 0.19); rod(g, grey, [0, 0, 0], [x > 0 ? 0.04 : -0.04, 0.38, s * 0.04], 0.07, 0.045); ball(g, '#f08ca8', 0.075, x > 0 ? 0.04 : -0.04, 0.4, s * 0.04, 1, 0.8, 1); paws.push(g); }
  const tail = grp(B, -0.4, 0.2, 0); pinkTail(tail, [[0, 0, 0], [-0.3, -0.13, 0.14], [-0.44, -0.135, -0.05]]);
  const h = possumHead(B, 0.54, 0.32, 0.04, 1.05); h.H.rotation.set(-0.25, -0.5, 0.3);
  const lids = [-1, 1].map((s) => rod(h.H, INK, [0.17, 0.07, s * 0.305], [0.32, 0.06, s * 0.3], 0.022));
  const tongue = grp(h.H, 0.35, -0.13, 0.05); ball(tongue, '#f0607a', 0.06, 0.02, -0.07, 0.01, 0.8, 1.5, 0.7);
  const tag = grp(G); bx(tag, '#ffe9a8', 0.26, 0.34, 0.05, 0, -0.2, 0); for (const y of [-0.13, -0.21, -0.29]) bx(tag, '#7a5418', 0.17, 0.035, 0.07, 0, y, 0); rod(tag, '#e8415e', [0, 0.02, 0], [0, -0.05, 0], 0.016); away(tag, true);
  const P = grp(G); const pb = grp(P); ball(pb, grey, 0.22, 0, 0.55, 0, 0.95, 1.35, 0.95);
  const plegs = [-1, 1].map((s) => { const g = grp(P, 0, 0.4, s * 0.11); rod(g, grey, [0, 0, 0], [0.03, -0.35, 0.01 * s], 0.08, 0.055); ball(g, '#f08ca8', 0.06, 0.08, -0.355, 0.01 * s, 1.5, 0.7, 1); return g; });
  const arms = [-1, 1].map((s) => { const g = grp(pb, 0.08, 0.66, s * 0.18); rod(g, grey, [0, 0, 0], [0.25, -0.1, -s * 0.05], 0.055, 0.04); ball(g, '#f08ca8', 0.055, 0.26, -0.105, -s * 0.05); return g; });
  const ph = possumHead(pb, 0.04, 1.02, 0, 0.95); const tie = grp(pb, 0.19, 0.74, 0); rod(tie, '#e8415e', [0, 0, 0], [0.05, -0.28, 0.02], 0.05, 0.015); const ptail = grp(pb, -0.14, 0.36, 0); pinkTail(ptail, [[0, 0, 0], [-0.25, -0.2, 0], [-0.25, 0.05, 0]]);
  const puffs = Array.from({ length: 9 }, (_, i) => { const p = ball(G, i % 2 ? '#d9d4e0' : '#b4aec6', 0.16, 0, 0, 0); away(p, true); return p; });
  return { G, tick(u) {
    const peek = win(0.13, 0.25, u, 0.03) + win(0.31, 0.39, u, 0.025), up = S(0.6, 0.73, u), crouch = hump(0.56, 0.64, u), gone = S(0.69, 0.77, u), back = settle(0.91, 0.995, u), here = u < 0.9;
    const br = sin(u * TAU * 4); belly.scale.set(1, 1 + 0.035 * br, 1 + 0.02 * br);
    const shut = here ? 1 - S(0.54, 0.59, u) : 1; lids.forEach((l, i) => { const open = i ? max(peek, 1 - shut) : 1 - shut; h.eyes[i].scale.set(1 + 0.45 * (i ? peek : 0), max(0.06, open * (1 + 0.45 * (i ? peek : 0))), 1 + 0.45 * (i ? peek : 0)); l.scale.y = 1; l.position.y = 0.065 + 0.075 * open; l.visible = open < 0.97; l.scale.x = l.scale.z = max(0.05, 1 - open); });
    tongue.scale.setScalar(max(0.01, shut)); h.H.rotation.z = 0.3 + 0.03 * br;
    paws.forEach((p, i) => { p.rotation.z = 0.22 * peek * sin(u * TAU * 16 + i * 2) * (i === 1 ? 1 : 0.3) + 0.025 * br; p.rotation.x = 0.04 * sin(u * TAU * 4 + i * 1.6); });
    tail.rotation.y = 0.14 * sin(u * TAU * 3);
    Z.position.y = here ? 0.8 * sin(up * PI * 0.5) : 0; B.scale.set(1 + 0.12 * crouch - 0.06 * hump(0.6, 0.7, u), 1 - 0.18 * crouch + 0.1 * hump(0.6, 0.7, u), 1); B.rotation.z = here ? 0.3 * up : 0; B.rotation.x = here ? -0.35 * up : 0;
    show(Z, here ? 1 - gone : max(0, back)); if (u < 0.9 && u < 0.69) Z.scale.setScalar(1);
    const come = S(0.34, 0.53, u), leave = S(0.76, 0.91, u), px = -1.38 + 0.58 * come - 0.58 * leave, walking = come * (1 - come) + leave * (1 - leave);
    P.position.set(px, 0.05 * Math.abs(sin((come + leave) * PI * 3)) * min(1, walking * 6), 0.2); show(P, S(0.33, 0.43, u) * (1 - S(0.84, 0.93, u)));
    plegs.forEach((l, i) => { l.rotation.z = 0.45 * sin((come - leave) * PI * 3 + i * PI) * min(1, walking * 6); });
    pb.rotation.z = -0.06 * walking + 0.02 * sin(u * TAU * 4 + 2); tie.rotation.x = 0.25 * sin(u * TAU * 5); ptail.rotation.x = 0.3 * sin(u * TAU * 3 + 1);
    ph.eyes.forEach((e) => { e.scale.y = blink(u, 0.57, 0.8); }); ph.H.rotation.set(0, -0.45 + 0.15 * sin(u * TAU * 2), -0.3 * hump(0.52, 0.66, u) + 0.35 * hump(0.66, 0.78, u));
    const reach = win(0.47, 0.9, u, 0.08); arms.forEach((a, i) => { a.rotation.z = -0.9 * (1 - reach) + 0.05 * sin(u * TAU * 4 + i) + 0.25 * reach; });
    P.updateMatrixWorld(true); const hand = arms[1].localToWorld(new THREE.Vector3(0.26, -0.1, -0.05));
    Z.updateMatrixWorld(true); const toe = paws[0].localToWorld(new THREE.Vector3(-0.04, 0.36, -0.06)); // tied to a hind toe
    const take = here ? S(0.53, 0.61, u) : 0; tag.position.lerpVectors(toe, hand, take); tag.position.y += 0.22 * sin(PI * take); tag.rotation.z = (1 - take) * 0.16 * sin(u * TAU * 3) + 0.1 * take * sin(u * TAU * 6);
    show(tag, here ? 1 - S(0.84, 0.91, u) : max(0, back));
    const pf = S(0.69, 0.88, u); puffs.forEach((p, i) => { const a = (i / 9) * TAU; p.position.set(0.35 + cos(a) * 0.62 * settle(0.69, 0.88, u), 0.82 + sin(a) * 0.52 * pf + 0.1 * pf, 0.12 * sin(a * 2)); show(p, hump(0.69, 0.89, u)); });
  } };
}
// ---- 4. backoff marmot ---------------------------------------------------------------------------------------------
function marmot() {
  const G = new THREE.Group(), fur = '#b06a34', cream = '#f0cf98';
  bx(G, '#59648c', 2.5, 0.62, 0.85, 0, 0.11, 0); bx(G, '#e9f1fa', 2.54, 0.09, 0.89, 0, 0.44, 0);
  for (const s of [-1, 1]) { ball(G, INK, 0.34, s * 0.68, 0.49, 0, 1, 0.06, 1); const rim = add(G, new THREE.TorusGeometry(0.35, 0.065, 8, 20), '#8a6a50', s * 0.68, 0.49, 0); rim.rotation.x = PI / 2; }
  const mk = (band) => { const R = grp(G), L = grp(R); ball(L, fur, 0.25, 0, 0.24, 0, 0.95, 1.45, 0.95); ball(L, cream, 0.18, 0.09, 0.22, 0, 0.9, 1.4, 1); ball(L, band, 0.2, 0.01, 0.5, 0, 1.1, 0.3, 1.1);
    const H = grp(L, 0.05, 0.72, 0); ball(H, fur, 0.23, 0, 0, 0, 1.05, 0.95, 1.05); ball(H, cream, 0.14, 0.16, -0.06, 0, 1, 0.8, 1.2); ball(H, '#3a2418', 0.06, 0.3, -0.01, 0); bx(H, '#ffffff', 0.04, 0.1, 0.1, 0.26, -0.16, 0);
    const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.17, s * 0.16); ball(e, '#7a4522', 0.08, 0, 0.02, s * 0.01); return e; }), eyes = [-1, 1].map((s) => eye(H, 0.16, 0.07, s * 0.18, 0.065));
    const arms = [-1, 1].map((s) => { const a = grp(L, 0.1, 0.36, s * 0.19); rod(a, fur, [0, 0, 0], [0.19, -0.07, -s * 0.08], 0.065, 0.045); return a; });
    return { R, L, H, ears, eyes, arms }; };
  const A = mk('#e8415e'), B = mk('#2fb6e8');
  const star = grp(G, 0, 1.38, 0.1); away(star, true); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, g = grp(star); g.rotation.z = a; cone(g, '#ffe14a', 0.06, 0.24, 0, 0.18, 0); } ball(star, '#ffffff', 0.1, 0, 0, 0);
  const waits = [[0.1, 0.17, 1], [0.27, 0.39, 2], [0.5, 0.67, 4]].map(([a, b, k]) => ({ a, b, dots: Array.from({ length: k }, (_, i) => { const d = ball(G, '#ffe14a', 0.085, (i - (k - 1) / 2) * 0.24, 1.05, 0.1); away(d, true); return d; }) }));
  // three clashes: the wait underground doubles. Then red gets through alone, and blue after.
  const up = (u, a, b) => settle(a, a + 0.065, u) * (1 - S(b, b + 0.05, u)) - 0.06 * hump(b - 0.02, b + 0.015, u);
  const AT = [[0.02, 0.085], [0.18, 0.245], [0.405, 0.47]];
  return { G, tick(u) {
    const clash = AT.map(([a]) => a + 0.055);
    const a = max(0, ...AT.map(([x, y]) => up(u, x, y)), up(u, 0.69, 0.82)), b = max(0, ...AT.map(([x, y]) => up(u, x, y)), up(u, 0.85, 0.93));
    const bonk = clash.reduce((v, t) => max(v, hump(t - 0.012, t + 0.05, u)), 0), lean = clash.reduce((v, t) => max(v, hump(t - 0.04, t + 0.035, u)), 0);
    [[A, a, -1], [B, b, 1]].forEach(([q, p, s], k) => { const near = min(1, max(0, p)); q.R.position.set(s * 0.68, 0.46 - 0.62 * (1 - p), 0); show(q.R, 1.15 * S(0, 0.35, near)); q.R.rotation.y = s < 0 ? -0.55 : PI + 0.55;
      const both = k === 0 || u < 0.6 ? lean : 0; q.L.rotation.z = -0.36 * both + 0.13 * bonk; q.L.scale.set(1 - 0.06 * (p - min(p, 1)), 1 + 0.5 * (p - min(p, 1)), 1);
      q.H.rotation.z = 0.2 * bonk * sin(u * TAU * 40) * 0.6 - 0.12 * both + 0.05 * sin(u * TAU * 9 + k); q.H.rotation.y = 0.35 * sin(u * TAU * 7 + k * 2) * win(0.71, 0.82, u);
      q.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * (0.15 + 0.5 * bonk); }); q.eyes.forEach((e) => { e.scale.y = min(blink(u, 0.77, 0.89), 1 - 0.85 * bonk); }); q.arms.forEach((m2, i) => { m2.rotation.z = 0.5 * bonk + 0.6 * win(0.73, 0.82, u) * (k === 0 ? 1 : 0) * (i ? 1 : 0.6) * (1 + sin(u * TAU * 22)) * 0.5; }); });
    waits.forEach((w) => w.dots.forEach((d, i) => { const at = w.a + (w.b - w.a) * (i / w.dots.length) * 0.75; d.position.y = 1.02 + 0.07 * sin(u * TAU * 18 - i * 0.9); show(d, settle(at, at + 0.05, u) * (1 - S(w.b, w.b + 0.03, u)) * (u > at ? 1 : 0)); }));
    show(star, bonk); star.rotation.z = u * TAU * 3;
  } };
}
// ---- 5. prefetch retriever -----------------------------------------------------------------------------------------
const page = (p) => { const g = grp(p); bx(g, '#f6f6ff', 0.46, 0.56, 0.05, 0, 0, 0); bx(g, '#3f6fd8', 0.46, 0.13, 0.07, 0, 0.22, 0); ball(g, '#ffd24a', 0.035, -0.15, 0.22, 0.04); bx(g, '#59c08a', 0.34, 0.14, 0.07, 0, 0.03, 0); for (const y of [-0.11, -0.19]) bx(g, '#8d97b8', 0.34, 0.035, 0.07, 0, y, 0); return g; };
function retriever() {
  const G = new THREE.Group(), d = dog({ len: 0.72, girth: 0.28, leg: 0.3 }); G.add(d.D);
  const stand = grp(G, 1.45, 0, 0.05); rod(stand, '#59648c', [0, 0, 0], [0, 0.4, 0], 0.035); bx(stand, '#59648c', 0.3, 0.06, 0.3, 0, 0.03, 0);
  const pg = page(G), X0 = -0.72, X1 = 0.32, X2 = -0.12, home = new THREE.Vector3(1.45, 0.68, 0.05);
  return { G, tick(u) {
    const out = S(0.07, 0.26, u), turn = S(0.29, 0.37, u), back = S(0.37, 0.55, u), face = S(0.55, 0.63, u), sit = S(0.63, 0.71, u) * (1 - S(0.84, 0.9, u)), rew = S(0.89, 0.99, u);
    const x = lerp(lerp(lerp(X0, X1, out), X2, back), X0, rew), dist = (X1 - X0) * out + (X1 - X2) * back + (X2 - X0) * rew * -1;
    const moving = min(1, 5 * max(out * (1 - out), back * (1 - back), rew * (1 - rew), turn * (1 - turn), face * (1 - face)));
    const hop = Math.abs(sin(PI * dist / (d.stride * sin(0.6)))) * 0.07 * moving, crouch = hump(0.01, 0.09, u);
    d.D.position.set(x, hop, 0.05); d.D.rotation.y = PI * turn - PI * face;
    d.gait(dist + (turn + face) * 0.35, 0.6, moving);
    d.B.position.y = 0.468 - 0.11 * sit - 0.07 * crouch + 0.012 * sin(u * TAU * 8) * (1 - moving); d.B.rotation.z = 0.36 * sit - 0.16 * crouch + 0.05 * moving * sin(TAU * dist / d.stride);
    d.legs.forEach((l) => { if (l.f < 0) { l.g.rotation.z = lerp(l.g.rotation.z, 1.4, sit); l.g.position.y = lerp(l.g.position.y, 0.13, sit); } l.g.position.z = l.z * (l.f < 0 ? 1 + 0.6 * sit : 1); });
    d.tail.rotation.x = 0.7 * sin(u * TAU * 12) * (0.35 + 0.65 * sit); d.tail.rotation.z = -0.55 * sit + 0.25 * moving * sin(u * TAU * 16 - 1);
    d.h.ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * (0.08 + 0.6 * moving * (0.5 + 0.5 * sin(u * TAU * 20 - 1.2))); });
    const grab = hump(0.24, 0.33, u), put = S(0.69, 0.75, u) * (1 - S(0.77, 0.83, u)), hope = win(0.76, 0.87, u, 0.04);
    d.h.H.rotation.z = -0.3 * sit - 0.12 * grab - 0.3 * put + 0.05 * sin(u * TAU * 8 - 0.6); d.h.H.rotation.x = 0.4 * hope * sin(u * TAU * 9); d.h.H.rotation.y = 0.2 * win(0.0, 0.07, u, 0.03);
    d.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.04, 0.73, 0.87); }); d.h.tongue.scale.set(1, max(0.05, S(0.55, 0.64, u) * (1 - S(0.9, 0.98, u))) * (1 + 0.3 * sin(u * TAU * 22)), 1); d.h.tongue.visible = u > 0.55 && u < 0.98;
    d.D.updateMatrixWorld(true); const mouth = d.h.H.localToWorld(new THREE.Vector3(0.44, -0.12, 0)), hold = d.h.H.localToWorld(new THREE.Vector3(0.66, -0.2, 0));
    const taken = S(0.255, 0.3, u), lay = S(0.73, 0.8, u);
    pg.position.lerpVectors(home, hold, taken); pg.rotation.set(0, d.D.rotation.y * taken, 0.08 * sin(u * TAU * 10) * moving);
    if (u > 0.73) { const flat = new THREE.Vector3(0.78, 0.285, 0.42); pg.position.lerpVectors(hold, flat, lay); pg.rotation.set(-0.1 * lay, 0.35 * lay, 0); }
    away(pg, u < 0.27 || u > 0.73); show(pg, 1 - S(0.82, 0.89, u));
    if (u > 0.89) { pg.position.copy(home); pg.rotation.set(0, 0, 0); show(pg, settle(0.91, 0.99, u) * S(0.9, 0.93, u)); }
  } };
}
// ---- 6. eager dog (guesses the throw) ------------------------------------------------------------------------------
function eager() {
  const G = new THREE.Group(), wood = '#6b4a3a', wood2 = '#8a6248';
  const plank = (ax, az, cx, cz) => { const n = 6, a = Math.atan2(cz - az, cx - ax), L = Math.hypot(cx - ax, cz - az); for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, p = bx(G, i % 2 ? wood : wood2, L / n * 0.9, 0.08, 0.55, ax + (cx - ax) * f, -0.041 - (cz < 0 ? 0.001 : cz > 0 ? 0.002 : 0), az + (cz - az) * f); p.rotation.y = -a; } };
  plank(-1.5, 0, -0.35, 0); plank(-0.45, 0, 1.45, 0.85); plank(-0.45, 0, 1.45, -0.85);
  const d = dog({ len: 0.7, girth: 0.17, leg: 0.5, waist: true, fluff: false, head: 1 }); G.add(d.D); d.D.scale.setScalar(1.18);
  const post = grp(G, -1.68, 0, -0.42); rod(post, '#8d97b8', [0, 0, 0], [0, 0.82, 0], 0.05); ball(post, '#ffd24a', 0.08, 0, 0.84, 0);
  const stick = grp(G); stick.scale.setScalar(1.45); rod(stick, '#c08a50', [-0.24, 0, 0], [0.24, 0, 0], 0.045); rod(stick, '#c08a50', [0.06, 0, 0], [0.16, 0.13, 0], 0.028);
  const ang = Math.atan2(0.85, 1.9);
  const prints = Array.from({ length: 10 }, (_, i) => { const f = 0.08 + i * 0.085, g = grp(G, -0.45 + 1.9 * f, 0.012, 0.85 * f + (i % 2 ? 0.12 : -0.12)); away(g, true); g.rotation.y = -ang; ball(g, '#5ef2ff', 0.075, 0, 0, 0, 1.2, 0.2, 1); for (const s of [-1, 0, 1]) ball(g, '#5ef2ff', 0.028, 0.11 - Math.abs(s) * 0.02, 0, s * 0.055, 1, 0.3, 1); return { g, f }; });
  return { G, tick(u) {
    const go = S(0.11, 0.31, u), skid = S(0.29, 0.4, u), turn = S(0.45, 0.55, u), ret = S(0.54, 0.8, u), face = S(0.79, 0.9, u);
    const f = 0.76 * go + 0.12 * skid, ox = -0.75 + 1.95 * f, oz = 0.85 * f * S(0, 0.3, f);
    const x = lerp(ox, -0.75, ret), z = oz * (1 - ret), dist = 2.1 * (f + 0.88 * ret);
    const run = min(1, 4 * go * (1 - go)), walk = min(1, 5 * max(ret * (1 - ret), turn * (1 - turn), face * (1 - face))), crouch = hump(0.04, 0.14, u), sk = hump(0.29, 0.46, u);
    d.D.position.set(x, 0.18 * Math.abs(sin(go * PI * 3)) * run + 0.03 * Math.abs(sin(ret * PI * 7)) * walk, z);
    d.D.rotation.y = -ang * S(0.1, 0.17, u) + (PI) * turn + (PI + ang) * face;
    if (u < 0.45) d.gait(dist, 0.8, run); else d.gait(dist + turn * 0.3 + face * 0.3, 0.45, walk);
    d.legs.forEach((l) => { if (l.f > 0) l.g.rotation.z += 0.55 * sk; else l.g.rotation.z -= 0.35 * crouch; });
    d.B.position.y = 0.602 - 0.1 * crouch - 0.05 * sk + 0.012 * sin(u * TAU * 9) * (1 - walk - run); d.B.rotation.z = 0.24 * sk - 0.2 * crouch - 0.07 * run;
    d.h.ears.forEach((e, i) => { e.rotation.z = -0.9 * run + 0.35 * sk + 0.12 * walk * sin(u * TAU * 16); e.rotation.x = (i ? -1 : 1) * (0.06 + 0.25 * run); });
    d.h.H.rotation.y = 0.85 * hump(0.38, 0.5, u) - 0.5 * win(0.0, 0.09, u, 0.035); d.h.H.rotation.z = 0.15 * hump(0.84, 0.99, u); d.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.07, 0.6, 0.93); });
    d.tail.rotation.x = 0.55 * sin(u * TAU * 11) * (1 - 0.7 * run); d.tail.rotation.z = -0.4 * sk; const tg = S(0.52, 0.6, u) * (1 - S(0.9, 0.97, u)); d.h.tongue.visible = tg > 0.03; d.h.tongue.scale.set(tg, tg * (1 + 0.3 * sin(u * TAU * 26)), tg);
    // the stick is thrown only after the dog has gone, and down the other arm
    const th = S(0.23, 0.5, u), rest = new THREE.Vector3(-1.68, 0.97, -0.42), land = new THREE.Vector3(1.1, 0.07, -0.66);
    stick.position.lerpVectors(rest, land, th); stick.position.y += 0.75 * sin(PI * th); stick.rotation.set(0, 0.45 * th, th * TAU * 2 + 0.2 * hump(0.13, 0.23, u));
    away(stick, th > 0.02); stick.scale.setScalar(1.45 * max(0.001, 1 - S(0.86, 0.92, u))); if (u >= 0.92) { stick.position.copy(rest); stick.rotation.set(0, 0, 0); stick.scale.setScalar(1.45 * max(0.001, settle(0.92, 0.99, u))); away(stick, false); }
    prints.forEach((p) => { const born = 0.11 + 0.2 * (p.f / 0.86); show(p.g, settle(born, born + 0.04, u) * S(born, born + 0.012, u) * (1 - S(0.84 + 0.1 * p.f, 0.9 + 0.1 * p.f, u))); });
  } };
}
// ---- 7. spinlock pup -----------------------------------------------------------------------------------------------
function pup() {
  const G = new THREE.Group(), d = dog({ len: 0.46, girth: 0.25, leg: 0.17, head: 1.2 }); const P = grp(G); P.add(d.D);
  const ring = grp(G, -0.55, 0.06, 0); away(ring, true); const t1 = add(ring, new THREE.TorusGeometry(0.62, 0.045, 8, 48), '#f6d9a0'); t1.rotation.x = PI / 2; for (let i = 0; i < 5; i++) { const a = add(ring, new THREE.TorusGeometry(0.74, 0.03, 6, 14, 0.7), '#ffb02e'); a.rotation.set(PI / 2, 0, i / 5 * TAU); }
  const bn = grp(G); rod(bn, '#fbf5e2', [-0.2, 0, 0], [0.2, 0, 0], 0.06); for (const s of [-1, 1]) for (const t of [-1, 1]) ball(bn, '#fbf5e2', 0.08, s * 0.21, t * 0.06, 0); away(bn, true);
  const dock = grp(G, 1.02, 0, 0); bx(dock, '#59648c', 0.55, 0.13, 0.45, 0, 0.065, 0);
  const cage = grp(dock); away(cage, true); for (const x of [-0.27, -0.09, 0.09, 0.27]) for (const z of [-0.18, 0.18]) rod(cage, '#aab4d8', [x, 0.13, z], [x, 0.56, z], 0.018); bx(cage, '#59648c', 0.6, 0.07, 0.45, 0, 0.57, 0); const lamp = ball(cage, '#ff4a5e', 0.085, 0, 0.66, 0); lamp.material = lamp.material.clone();
  const red = new THREE.Color('#ff4a5e'), green = new THREE.Color('#57e08a');
  // spin speed: from rest, faster and faster, then down to rest; the angle is its running total, scaled to whole turns
  const speed = (u) => S(0.02, 0.42, u) * (1 - S(0.46, 0.585, u)), sum = [0]; for (let i = 1; i <= 1000; i++) sum.push(sum[i - 1] + speed(i / 1000));
  const angle = (u) => { const i = min(999, floor(u * 1000)); return TAU * 7 * lerp(sum[i], sum[i + 1], u * 1000 - i) / sum[1000]; };
  return { G, tick(u) {
    const sp = speed(u), lift = settle(0.53, 0.63, u) * (1 - S(0.9, 0.98, u));
    cage.position.y = 1.02 * lift; lamp.material.color.lerpColors(red, green, S(0.5, 0.56, u) * (1 - S(0.9, 0.96, u)));
    show(ring, S(0.35, 0.95, sp)); ring.rotation.y = angle(u) * 0.6;
    const go = S(0.62, 0.71, u), turn = S(0.74, 0.8, u), ret = S(0.77, 0.89, u), face = S(0.89, 0.95, u);
    const x = -0.55 + 0.7 * go - 0.7 * ret, moving = min(1, 5 * max(go * (1 - go), ret * (1 - ret), turn * (1 - turn), face * (1 - face)));
    const bend = S(0.685, 0.725, u) * (1 - S(0.735, 0.775, u));
    P.position.set(x, 0.1 * Math.abs(sin((go + ret) * PI * 3)) * min(1, 4 * max(go * (1 - go), ret * (1 - ret))) + 0.07 * sp * Math.abs(sin(angle(u) * 0.5)), 0);
    P.rotation.y = angle(u) + PI * turn + PI * face;
    d.h.H.rotation.set(0, -0.9 * sp, -0.5 * bend + 0.06 * sin(u * TAU * 9)); d.tail.rotation.set((1 - sp) * 0.8 * sin(u * TAU * 14) * (0.4 + 0.6 * S(0.7, 0.76, u)), -1.1 * sp, 0);
    d.B.rotation.z = -0.28 * bend; d.B.position.y = 0.32 - 0.06 * bend + 0.012 * sin(u * TAU * 7);
    d.legs.forEach((l) => { l.g.rotation.z = 0.75 * sp * sin(angle(u) * 2 + l.ph) + 0.7 * moving * sin((go + ret) * PI * 4 + (turn + face) * PI * 2 + l.ph); });
    d.h.ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * (1.1 * sp + 0.3 * moving * (0.5 + 0.5 * sin(u * TAU * 22))); }); d.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.6, 0.965); }); d.h.tongue.scale.set(1, 1 + 0.35 * sin(u * TAU * 20), 1);
    P.updateMatrixWorld(true); const jaws = d.h.H.localToWorld(new THREE.Vector3(0.42, -0.15, 0)), seat = new THREE.Vector3(1.02, 0.27, 0);
    const grab = S(0.71, 0.745, u); bn.position.lerpVectors(seat, jaws, grab); bn.rotation.y = lerp(0, P.rotation.y - angle(u) + PI / 2, grab); bn.scale.setScalar(max(0.001, 1 - S(0.89, 0.94, u)));
    if (u > 0.94) { bn.position.copy(seat); bn.rotation.y = 0; bn.scale.setScalar(max(0.001, settle(0.94, 0.995, u))); }
  } };
}
// ---- 8. phishing angler --------------------------------------------------------------------------------------------
function angler() {
  const G = new THREE.Group(), A = grp(G, -0.35, 0.95, 0), skin = '#4b2f73', belly = '#6a4596';
  const hemi = (p, c, r, top, sx, sy, sz) => { const o = add(p, new THREE.SphereGeometry(r, 24, 12, 0, TAU, top ? 0 : PI / 2, PI / 2), c); o.scale.set(sx, sy, sz); return o; };
  const Up = grp(A, -0.45, 0, 0); hemi(Up, skin, 0.6, 1, 1.05, 0.95, 0.85).position.x = 0.45;
  const Lo = grp(A, -0.45, 0, 0); hemi(Lo, belly, 0.6, 0, 1.12, 0.85, 0.86).position.x = 0.47;
  for (const [g, y] of [[Up, 0.005], [Lo, -0.005]]) { const q = add(g, new THREE.CircleGeometry(0.58, 24), '#160a1c', 0.45, y, 0); q.rotation.x = PI / 2; q.scale.set(1.04, 0.83, 1); }
  for (let i = -5; i <= 5; i++) { const a = i * 0.26, x = 0.45 + 0.6 * cos(a), z = 0.49 * sin(a), h = i % 2 ? 0.2 : 0.13; cone(Up, '#fbf7e8', 0.045, h, x, -h / 2, z).rotation.x = PI; if (i < 5) { const b = a + 0.13; cone(Lo, '#fbf7e8', 0.045, h + 0.03, 0.47 + 0.64 * cos(b), h / 2, 0.49 * sin(b)); } }
  const eyes = [-1, 1].map((s) => { const e = grp(Up, 0.73, 0.32, s * 0.38); ball(e, '#d8ff6a', 0.135, 0, 0, 0); ball(e, INK, 0.065, 0.07, -0.01, s * 0.09); return e; }), brows = [-1, 1].map((s) => rod(Up, skin, [0.59, 0.49, s * 0.4], [0.87, 0.4, s * 0.43], 0.045));
  const dors = Array.from({ length: 5 }, (_, i) => { const g = grp(Up, 0.36 - i * 0.14, 0.53 - i * i * 0.012, 0); rod(g, '#c85ad0', [0, -0.03, 0], [-0.15, 0.27 - i * 0.02, 0], 0.04, 0.012); return g; });
  const tail = grp(A, -0.5, 0, 0); ball(tail, skin, 0.22, -0.07, 0, 0, 1.4, 0.8, 0.6); const fin = grp(tail, -0.3, 0, 0); for (const y of [-0.3, -0.1, 0.1, 0.3]) rod(fin, '#c85ad0', [0, 0, 0], [-0.3, y, 0], 0.055, 0.02);
  const fins = [-1, 1].map((s) => { const f = grp(A, -0.1, -0.2, s * 0.46); for (const d of [-0.16, 0, 0.14]) rod(f, '#c85ad0', [0, 0, 0], [-0.28, d - 0.05, s * 0.14], 0.045, 0.015); return { f, s }; });
  const stalk = grp(G), lure = grp(G); ball(lure, '#ffd83a', 0.12, 0, 0, 0, 1.25, 1.05, 0.9); add(lure, new THREE.TorusGeometry(0.085, 0.028, 8, 16, PI), '#fff2b0', 0, 0.1, 0); ball(lure, INK, 0.03, 0.02, 0.015, 0.11); rod(lure, INK, [0.02, 0.01, 0.11], [0.02, -0.055, 0.11], 0.014);
  const rays = grp(lure); away(rays, true); for (let i = 0; i < 6; i++) { const g = grp(rays); g.rotation.z = (i / 6) * TAU; rod(g, '#ffe98a', [0, 0.24, 0], [0, 0.3, 0], 0.018); }
  const cur = grp(G); away(cur, true); const sp = new THREE.Shape(); sp.moveTo(0, 0); sp.lineTo(0, -0.36); sp.lineTo(0.09, -0.27); sp.lineTo(0.15, -0.4); sp.lineTo(0.22, -0.37); sp.lineTo(0.16, -0.24); sp.lineTo(0.27, -0.23); sp.lineTo(0, 0); add(cur, new THREE.ExtrudeGeometry(sp, { depth: 0.06, bevelEnabled: false }), '#ffffff');
  return { G, tick(u) {
    const come = S(0.08, 0.45, u), open = S(0.42, 0.56, u) * (1 - S(0.62, 0.66, u)), back = hump(0.45, 0.58, u), lunge = S(0.56, 0.635, u) * (1 - S(0.7, 0.92, u)), flee = S(0.55, 0.74, u), chew = hump(0.68, 0.74, u) + hump(0.75, 0.81, u);
    const y = 0.95 + 0.08 * sin(u * TAU * 3); A.position.set(-0.45 - 0.14 * back + 0.4 * lunge, y, 0); A.rotation.z = 0.05 * sin(u * TAU * 3 + 1) + 0.09 * back - 0.08 * lunge;
    Up.rotation.z = 0.1 + 0.3 * open + 0.02 * sin(u * TAU * 6); Lo.rotation.z = -0.1 - 0.5 * open - 0.12 * chew - 0.02 * sin(u * TAU * 6);
    tail.rotation.y = 0.45 * sin(u * TAU * 6); fin.rotation.y = 0.4 * sin(u * TAU * 6 - 1); fins.forEach(({ f, s }) => { f.rotation.x = s * 0.4 * sin(u * TAU * 9 - 0.5); f.rotation.y = s * 0.15 * sin(u * TAU * 6 - 2); });
    dors.forEach((g, i) => { g.rotation.z = 0.14 * sin(u * TAU * 6 - 1.6 - i * 0.5) - 0.3 * lunge; });
    eyes.forEach((e) => { e.scale.y = blink(u, 0.2, 0.9) * (1 - 0.45 * S(0.3, 0.45, u) * (1 - open) * (1 - S(0.56, 0.6, u))); });
    const lx = 0.72 + 0.05 * sin(u * TAU * 4) + 0.1 * lunge - 0.14 * back, ly = y + 0.28 + 0.07 * sin(u * TAU * 7) + 0.42 * open; lure.position.set(lx, ly, 0); lure.rotation.z = 0.25 * sin(u * TAU * 4 - 1.2); rays.rotation.z = u * TAU; show(rays, 0.85 + 0.15 * sin(u * TAU * 12));
    A.updateMatrixWorld(true); const root = Up.localToWorld(new THREE.Vector3(0.66, 0.5, 0)), tip = new THREE.Vector3(lx, ly + 0.17, 0);
    stalk.clear(); tube(stalk, '#c85ad0', [root.toArray(), [root.x + 0.2, root.y + 0.45 + 0.15 * open, 0], [lx - 0.1, ly + 0.44, 0], tip.toArray()], 0.028);
    const nib = [lx + 0.15, ly - 0.07]; cur.position.set(lerp(1.3, nib[0], come) + 0.02 * sin(u * TAU * 8) + 0.34 * flee, lerp(0.5, nib[1], come) - 0.55 * flee + 0.12 * sin(PI * come) + 0.25 * sin(PI * flee), 0.16); cur.rotation.z = -flee * TAU * 1.5;
    show(cur, u < 0.9 ? S(0.03, 0.12, u) * (1 - S(0.76, 0.84, u)) : 0);
  } };
}
// ---- 9. redirect hoop snake: one snake, rolls, lets go, sits dizzy -------------------------------------------------
function hoop() {
  const G = new THREE.Group(), n = 54, seg = chain(G, n, '#3fbf5a', '#f7e27a', 0.13), h = snakeHead(G, '#3fbf5a');
  const stars = grp(G); away(stars, true); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; const s = grp(stars, cos(a) * 0.34, 0, sin(a) * 0.34); ball(s, '#ffe14a', 0.075, 0, 0, 0); for (const k of [0, 1]) rod(s, '#ffe14a', k ? [0, -0.12, 0] : [-0.12, 0, 0], k ? [0, 0.12, 0] : [0.12, 0, 0], 0.022); }
  const R = 0.66, cy = R + 0.14;
  return { G, tick(u) {
    // rolls out and back without slipping, wobbles, lets go, flops, weaves about, then curls up again
    const go = S(0.02, 0.52, u), roll = 0.5 * sin(go * TAU), open = S(0.58, 0.72, u) * (1 - S(0.86, 0.985, u)), wob = hump(0.5, 0.64, u) * sin(u * TAU * 16), a0 = 0.55 - roll / R + 0.18 * wob;
    const flat = (f, i) => { const sway = 0.07 * sin(u * TAU * 9) * win(0.7, 0.88, u);
      return f < 0.2 ? [0.55 - f * 0.8 + sway * (1 - f / 0.2), 0.13 + 0.7 * (1 - f / 0.2), 0] : [0.39 - (f - 0.2) * 1.8, 0.13, 0.34 * sin((f - 0.2) * 11 + 0.5 * sin(u * TAU * 6)) * S(0.2, 0.32, f)]; };
    const pos = (i) => { const f = i / (n - 1), a = a0 - f * (TAU - 0.34), k = S(0, 1, open * 1.5 - 0.5 * f), c = [roll + R * cos(a), cy + R * sin(a), 0], g = flat(f, i); return [lerp(c[0], g[0], k), lerp(c[1], g[1], k), g[2] * k]; };
    seg.forEach((s, i) => s.position.set(...pos(i + 1.6)));
    const p = pos(0), q = pos(2.5); h.H.position.set(...p); const ang = Math.atan2(p[1] - q[1], p[0] - q[0]), tau = ((ang % TAU) + TAU + PI) % TAU - PI;
    h.H.quaternion.setFromEuler(new THREE.Euler(0, 0, ang)).slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.35 + 0.4 * sin(u * TAU * 8), 0.2 * sin(u * TAU * 11))), S(0.2, 0.9, open)); h.H.scale.setScalar(1.15);
    const out = S(0.5, 1, open); show(h.tg, out * (1 + 0.25 * sin(u * TAU * 30))); h.tg.scale.z = max(0.001, out); h.eyes.forEach((e, i) => { e.scale.y = min(blink(u, 0.14, 0.4), 1 - 0.45 * out * (0.5 + 0.5 * sin(u * TAU * 10 + i * PI))); });
    show(stars, settle(0.71, 0.76, u) * S(0.71, 0.73, u) * (1 - S(0.84, 0.89, u))); stars.position.set(p[0], p[1] + 0.42, 0); stars.rotation.y = u * TAU * 7;
  } };
}
// ---- 10. two snakes, each holding the other's tail, along the gallery ----------------------------------------------
function twins() {
  const G = new THREE.Group(), R = 0.66, cy = R + 0.15, n = 26;
  for (let i = -6; i <= 6; i++) bx(G, i % 2 ? '#4a4f78' : '#666ca0', 0.22, 0.09, 0.6, i * 0.22, -0.05, 0);
  for (let i = -3; i <= 3; i++) rod(G, '#8d97b8', [i * 0.45, 0, -0.42], [i * 0.45, 0.5, -0.42], 0.025); rod(G, '#8d97b8', [-1.4, 0.5, -0.42], [1.4, 0.5, -0.42], 0.03);
  const two = [['#3fbf5a', '#f7e27a'], ['#e0489a', '#8fe8ff']].map(([c1, c2]) => ({ seg: chain(G, n, c1, c2, 0.135), h: snakeHead(G, c1) }));
  return { G, tick(u) {
    const x = 0.56 * sin(u * TAU), a0 = -x / R;
    two.forEach((t, k) => { const base = a0 + k * PI; const pos = (a) => { const squash = 0.05 * cos(u * TAU * 2) ** 2 * sin(a) , r = R; return [x + r * cos(a) * (1 + 0.04 * sin(u * TAU * 4)), cy + r * sin(a) * (1 - 0.04 * sin(u * TAU * 4)), 0]; };
      t.seg.forEach((s, i) => { const f = (i + 1.5) / (n + 0.5), p = pos(base - f * (PI - 0.02)); p[2] = 0.035 * sin(u * TAU * 6 - f * 5 + k * PI) * sin(PI * f); s.position.set(...p); });
      const p = pos(base); t.h.H.position.set(...p); t.h.H.rotation.z = base + PI / 2 + 0.08 * sin(u * TAU * 8 + k * 2); t.h.H.scale.setScalar(1.2); t.h.tg.visible = false; t.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.2 + k * 0.13, 0.7 + k * 0.09); }); });
  } };
}
// ---- 11. long haul giraffe -----------------------------------------------------------------------------------------
function giraffe() {
  const G = new THREE.Group(), tan = '#f0b23e', spot = '#9a5320', cream = '#fbe2ac';
  const B = grp(G, -0.45, 0, 0); const trunk = grp(B, 0, 0.92, 0); ball(trunk, tan, 0.3, 0, 0, 0, 1.45, 0.95, 0.85); ball(trunk, tan, 0.23, 0.24, 0.07, 0, 1, 1.05, 0.95);
  for (const s of [-1, 1]) for (const [x, y, r] of [[-0.24, 0.05, 0.11], [0.0, -0.08, 0.1], [0.02, 0.14, 0.085], [0.25, -0.04, 0.095]]) ball(trunk, spot, r, x, y, s * (0.232 - Math.abs(x) * 0.07), 1.1, 1, 0.3);
  const legs = []; for (const s of [-1, 1]) for (const [x, i] of [[-0.3, 0], [0.28, 1]]) { rod(B, tan, [x, 0.9, s * 0.15], [x + (i ? 0.05 : -0.05), 0.09, s * 0.19], 0.085, 0.045); ball(B, '#5a3418', 0.068, x + (i ? 0.06 : -0.04), 0.055, s * 0.19, 1.1, 0.8, 1); ball(B, spot, 0.05, x, 0.62, s * 0.2, 1, 1.4, 0.7); }
  const tail = grp(trunk, -0.42, 0.04, 0); tube(tail, tan, [[0, 0, 0], [-0.12, -0.12, 0], [-0.14, -0.38, 0]], 0.035); ball(tail, '#5a3418', 0.075, -0.14, -0.42, 0, 0.9, 1.4, 0.9);
  const N = 22, neck = Array.from({ length: N }, (_, i) => ball(G, tan, 0.155 - 0.06 * i / (N - 1), 0, 0, 0)), patches = [], mane = [];
  for (const i of [3, 7, 11, 15, 18]) for (const s of [-1, 1]) patches.push([ball(G, spot, 0.07 - i * 0.0014, 0, 0, 0, 1, 1.1, 0.45), i, s]);
  for (let i = 2; i < N - 2; i += 2) mane.push([ball(G, '#7a3c18', 0.05, 0, 0, 0), i]);
  const H = grp(G); ball(H, tan, 0.19, 0.02, 0, 0, 1.15, 0.95, 0.95); ball(H, cream, 0.13, 0.22, -0.05, 0, 1.3, 0.9, 1); for (const s of [-1, 1]) ball(H, '#5a3418', 0.028, 0.37, -0.01, s * 0.06);
  const horns = [-1, 1].map((s) => { const g = grp(H, -0.03, 0.14, s * 0.08); rod(g, tan, [0, 0, 0], [-0.02, 0.17, s * 0.02], 0.033); ball(g, '#4a2a12', 0.055, -0.02, 0.19, s * 0.02); return g; });
  const ears = [-1, 1].map((s) => { const g = grp(H, -0.1, 0.08, s * 0.14); ball(g, tan, 0.08, -0.04, 0.01, s * 0.08, 0.8, 0.6, 1.7); return g; });
  const eyes = [-1, 1].map((s) => eye(H, 0.1, 0.07, s * 0.165, 0.068));
  const jaw = grp(H, 0.12, -0.11, 0); ball(jaw, cream, 0.085, 0.1, -0.01, 0, 1.6, 0.55, 1);
  const tree = grp(G, 1.52, 0, 0); rod(tree, '#6b4a3a', [0, 0, 0], [0, 1.45, 0], 0.07, 0.045); bx(tree, '#59648c', 0.42, 0.09, 0.42, 0, 0.045, 0);
  const crown = grp(tree, 0, 1.55, 0); for (const [x, y, z, r] of [[0, 0, 0, 0.22], [-0.17, -0.06, 0.06, 0.14], [0.14, 0.06, -0.05, 0.15], [0.02, 0.18, 0.04, 0.13]]) ball(crown, '#3faa6a', r, x, y, z);
  const lumps = Array.from({ length: 4 }, () => { const g = grp(G); ball(g, '#3faa6a', 0.155, 0, 0, 0); ball(g, '#7fe0a0', 0.07, 0, 0.07, 0.11); away(g, true); return g; });
  const ack = grp(G); away(ack, true); for (const s of [-1, 1]) ball(ack, '#ff5f8e', 0.085, s * 0.06, 0.03, 0, 1, 1, 0.7); const pt = cone(ack, '#ff5f8e', 0.135, 0.16, 0, -0.06, 0); pt.rotation.x = PI; pt.scale.z = 0.55;
  const T = [0.1, 0.19, 0.28, 0.37];
  return { G, tick(u) {
    // four bites go up the neck's road one after another; only when the first one arrives does word come back
    const eating = win(0.05, 0.46, u, 0.07), happy = win(0.66, 0.9, u, 0.07);
    const br = sin(u * TAU * 4); trunk.scale.set(1, 1 + 0.02 * br, 1 + 0.015 * br);
    const snap = T.reduce((v, t) => max(v, hump(t - 0.045, t + 0.035, u)), 0);
    const hx = lerp(0.3, 0.72, eating) + 0.14 * snap + 0.04 * sin(u * TAU * 2), hy = lerp(1.98, 1.7, eating) - 0.04 * snap + 0.03 * sin(u * TAU * 4) + 0.12 * happy;
    const a = [-0.17, 1.0], c = [hx - 0.1, hy - 0.04], mid = [lerp(a[0], c[0], 0.45) - 0.08 + 0.12 * eating, lerp(a[1], c[1], 0.55) + 0.14 * eating + 0.02 * sin(u * TAU * 4 - 1)];
    const at = (f) => [0, 1].map((k) => (1 - f) * (1 - f) * a[k] + 2 * f * (1 - f) * mid[k] + f * f * c[k]);
    neck.forEach((s, i) => s.position.set(...at(i / (N - 1)), 0));
    patches.forEach(([p, i, s]) => { const q = at(i / (N - 1)), r = 0.155 - 0.06 * i / (N - 1); p.position.set(q[0] + 0.02, q[1], s * r * 0.82); });
    mane.forEach(([p, i]) => { const q = at(i / (N - 1)), o = at((i + 1) / (N - 1)), dx = o[0] - q[0], dy = o[1] - q[1], l = Math.hypot(dx, dy), r = 0.155 - 0.06 * i / (N - 1); p.position.set(q[0] - dy / l * r, q[1] + dx / l * r, 0); });
    H.position.set(hx, hy, 0); H.rotation.set(0.22 * happy * sin(u * TAU * 7), -0.35 * happy + 0.1 * sin(u * TAU * 2), 0.1 * snap - 0.12 * eating + 0.05 * sin(u * TAU * 4 - 0.8));
    jaw.rotation.z = -0.4 * snap - 0.12 * win(0.42, 0.62, u) * (0.5 + 0.5 * sin(u * TAU * 22));
    horns.forEach((g, i) => { g.rotation.z = 0.12 * sin(u * TAU * 4 - 1.6 + i); }); ears.forEach((g, i) => { g.rotation.x = (i ? -1 : 1) * (0.1 + 0.35 * hump(0.5, 0.6, u) * sin(u * TAU * 30) + 0.12 * sin(u * TAU * 4 - 1.2) - 0.25 * happy); });
    eyes.forEach((e) => { e.scale.y = min(blink(u, 0.55, 0.96), 1 - 0.6 * happy); }); tail.rotation.x = 0.45 * sin(u * TAU * 3); tail.rotation.z = 0.2 * sin(u * TAU * 2);
    crown.rotation.z = -0.1 * snap * sin(u * TAU * 25); crown.scale.setScalar(1 - 0.05 * snap);
    lumps.forEach((g, i) => { const t = T[i], k = S(t, t + 0.3, u), f = 1 - k, q = at(max(0.02, f)); g.position.set(q[0], q[1], 0); show(g, S(t, t + 0.035, u) * (1 - S(t + 0.28, t + 0.33, u))); });
    const r = S(0.41, 0.66, u), q = at(S(0, 1, r)); ack.position.set(q[0] - 0.1 * sin(PI * r), q[1] + 0.28, 0.26); show(ack, settle(0.4, 0.45, u) * S(0.4, 0.42, u) * (1 - S(0.67, 0.75, u)));
  } };
}
// ---- 12. web worker bee --------------------------------------------------------------------------------------------
function bee() {
  const G = new THREE.Group(), gold = '#ffc22e', dk = '#2a2030';
  // the page: a little window whose button keeps bouncing however busy the bee is
  const W2 = grp(G, 0.95, 0, 0); W2.rotation.y = -0.35; bx(W2, '#e8edf5', 0.82, 0.92, 0.07, 0, 0.62, 0); bx(W2, '#3f6fd8', 0.82, 0.16, 0.09, 0, 1.0, 0); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(W2, c, 0.032, -0.32 + i * 0.09, 1.0, 0.055); for (const s of [-1, 1]) rod(W2, '#59648c', [s * 0.28, 0, 0], [s * 0.28, 0.18, 0], 0.04);
  const btn = grp(W2, 0, 0.66, 0.08); ball(btn, '#ff6a9a', 0.14, 0, 0, 0, 1, 1, 0.6); for (const s of [-1, 1]) ball(btn, INK, 0.028, s * 0.05, 0.02, 0.085);
  const tray = bx(W2, '#59648c', 0.5, 0.06, 0.26, -0.1, 0.22, 0.15);
  // the workshop behind: a honeycomb that the bee fills
  const comb = grp(G, -1.18, 0, -0.05); comb.rotation.y = 1.0; rod(comb, '#6b4a3a', [-0.35, 0, -0.05], [-0.35, 1.5, -0.05], 0.05); rod(comb, '#6b4a3a', [-0.35, 1.45, -0.05], [0.3, 1.45, -0.05], 0.045);
  const cells = [[-0.11, 1.26], [0.19, 1.26], [-0.26, 1.0], [0.04, 1.0], [0.34, 1.0], [-0.11, 0.74], [0.19, 0.74]].map(([x, y]) => { const c = add(comb, new THREE.CylinderGeometry(0.17, 0.17, 0.12, 6), '#e8a020', x, y, 0); c.rotation.x = PI / 2; const f = add(comb, new THREE.CylinderGeometry(0.11, 0.11, 0.05, 6), '#fff0a8', x, y, 0.07); f.rotation.x = PI / 2; return f; });
  const Bz = grp(G); const B = grp(Bz);
  const abd = grp(B, -0.14, -0.02, 0); ball(abd, gold, 0.23, -0.14, 0, 0, 1.25, 1, 1); for (const [x, r] of [[-0.06, 0.232], [-0.24, 0.212]]) { const t = add(abd, new THREE.TorusGeometry(r, 0.042, 8, 24), dk, x, 0, 0); t.rotation.y = PI / 2; } const sting = cone(abd, dk, 0.05, 0.13, -0.46, 0, 0); sting.rotation.z = PI / 2;
  ball(B, '#c98a2a', 0.19, 0, 0.02, 0);
  const hd = grp(B, 0.24, 0.07, 0); ball(hd, gold, 0.17, 0, 0, 0); const eyes = [-1, 1].map((s) => { const e = grp(hd, 0.08, 0.04, s * 0.13); ball(e, dk, 0.095, 0, 0, 0, 0.9, 1.15, 0.8); ball(e, '#ffffff', 0.032, 0.05, 0.045, s * 0.06); return e; });
  const ants = [-1, 1].map((s) => { const g = grp(hd, 0.03, 0.14, s * 0.07); tube(g, dk, [[0, 0, 0], [0.06, 0.16, s * 0.04], [0.18, 0.19, s * 0.07]], 0.018); ball(g, dk, 0.035, 0.18, 0.19, s * 0.07); return g; });
  const wings = []; for (const s of [-1, 1]) for (const [x, k] of [[0.03, 1], [-0.1, 0.7]]) { const g = grp(B, x, 0.15, s * 0.08); ball(g, '#cfeffa', 0.17 * k, -0.08 * k, 0.17 * k, s * 0.05, 0.7, 1.35, 0.14); wings.push([g, s, k]); }
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.1, 0.02, 0.13]) { const g = grp(B, x, -0.12, s * 0.1); tube(g, dk, [[0, 0, 0], [0.02, -0.12, s * 0.07], [0.07, -0.19, s * 0.06]], 0.022); legs.push(g); }
  ball(legs[0], '#ff8a1e', 0.07, 0.03, -0.11, -0.08); ball(legs[3], '#ff8a1e', 0.07, 0.03, -0.11, 0.08);
  const note = grp(G); away(note, true); bx(note, '#fbf7e8', 0.3, 0.2, 0.05, 0, 0, 0); rod(note, '#e8415e', [-0.14, 0.09, 0.03], [0, -0.01, 0.03], 0.015); rod(note, '#e8415e', [0.14, 0.09, 0.03], [0, -0.01, 0.03], 0.015);
  const P = [[-0.55, 0.72, 0.36], [-0.8, 1.2, 0.39], [-0.64, 1.2, 0.11], [0.17, 0.92, 0.34]].map((p) => new THREE.Vector3(...p));
  return { G, tick(u) {
    // fill two cells, take a note to the page's tray, come back; the page's button never misses a beat
    const to1 = S(0.04, 0.18, u), to2 = S(0.27, 0.4, u), post = S(0.5, 0.68, u), home = S(0.76, 0.98, u);
    const p = P[0].clone().lerp(P[1], to1).lerp(P[2], to2).lerp(P[3], post).lerp(P[0], home);
    p.y += 0.16 * sin(PI * to1) - 0.1 * sin(PI * to2) + 0.3 * sin(PI * post) + 0.34 * sin(PI * home) + 0.045 * sin(u * TAU * 12); Bz.position.copy(p);
    const face = S(0.46, 0.53, u) * (1 - S(0.73, 0.8, u)); Bz.rotation.y = lerp(PI + 0.25, TAU + 0.05, face); // at the comb it faces the wall; off to the page it faces the page
    const work = win(0.17, 0.27, u) + win(0.39, 0.49, u);
    B.rotation.z = -0.2 * sin(PI * post) - 0.15 * sin(PI * home) + 0.08 * sin(u * TAU * 12 - 1) + 0.1 * work * sin(u * TAU * 30); abd.rotation.z = 0.18 * sin(u * TAU * 12 - 2) + 0.2 * work * sin(u * TAU * 24);
    hd.rotation.z = -0.12 * work * (1 + sin(u * TAU * 30)); eyes.forEach((e) => { e.scale.y = blink(u, 0.12, 0.72, 0.9); });
    wings.forEach(([g, s, k], i) => { g.rotation.x = s * (0.55 + 0.5 * sin(u * TAU * 48 - (k < 1 ? 0.9 : 0))); g.rotation.z = 0.15 * sin(u * TAU * 48 + 1); });
    ants.forEach((g, i) => { g.rotation.z = 0.2 * sin(u * TAU * 12 - 2 - i * 0.4); }); legs.forEach((g, i) => { g.rotation.z = 0.22 * sin(u * TAU * 12 - 2.4 - (i % 3) * 0.7) + 0.45 * work * sin(u * TAU * 30 + i); });
    cells.forEach((c, i) => { const t = i === 0 ? 0.19 : i === 1 ? 0.4 : -1; const k = t < 0 ? 1 : S(t, t + 0.09, u) * (1 - S(0.86, 0.95, u)); c.scale.setScalar(max(0.001, k)); c.visible = k > 0.01; });
    const hop = Math.abs(sin(u * TAU * 5)); btn.position.y = 0.56 + 0.2 * hop; btn.scale.set(1 + 0.18 * (1 - hop) ** 4, 1 - 0.2 * (1 - hop) ** 4, 1);
    Bz.updateMatrixWorld(true); W2.updateMatrixWorld(true); const held = B.localToWorld(new THREE.Vector3(0.14, -0.3, 0)), slot = W2.localToWorld(new THREE.Vector3(-0.1, 0.35, 0.17));
    const drop = S(0.68, 0.75, u); note.position.lerpVectors(held, slot, drop); note.rotation.y = lerp(0, -0.35, drop); show(note, settle(0.44, 0.5, u) * S(0.44, 0.46, u) * (1 - S(0.86, 0.94, u)));
  } };
}
sketch('mayfly-internet', mayfly, 1.34, 0.97, 0, 6);
sketch('possum-internet', possumNat, 1.25, 0.65, 0, 7);
sketch('possum-userspace', possumZombie, 1.3, 0.72, 0, 7);
sketch('marmot-internet', marmot, 1.2, 0.62, 0, 7);
sketch('fetch-dog-browser', retriever, 1.38, 0.6, 0, 7);
sketch('fetch-dog-uarch', eager, 1.5, 0.6, 0, 7);
sketch('fetch-dog-kernel-arch', pup, 1.3, 0.65, 0, 7);
sketch('angler-browser', angler, 1.27, 1.05, 0, 6);
sketch('hoop-snake-browser', hoop, 1.12, 0.8, 0, 7);
sketch('hoop-snake-runtime', twins, 1.18, 0.75, 0, 6);
sketch('giraffe-internet', giraffe, 1.46, 1.08, 0, 7);
sketch('bee-browser', bee, 1.3, 0.8, 0, 7);
