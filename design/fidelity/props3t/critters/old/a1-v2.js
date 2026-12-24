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
// ---- key poses -------------------------------------------------------------------------------------------------------
// kf(u, [t, v], [t, v], ...): eased from each value to the next; holds before the first and after the last.
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh; };
const puffBall = (G, n, c1, c2, r) => { const g = grp(G); away(g, true); const L = Array.from({ length: n }, (_, i) => ball(g, i % 2 ? c1 : c2, r, 0, 0, 0)); return { g, set(x, y, k, spread) { g.position.set(x, y, 0); L.forEach((p, i) => { const a = i / n * TAU; p.position.set(cos(a) * spread * (i % 3 ? 1 : 0.4), sin(a) * spread * (i % 3 ? 1 : 0.4), 0.12 * sin(a * 3)); show(p, k); }); show(g, k > 0.004 ? 1 : 0); } }; };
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
  const H = grp(p); ball(H, col, 0.17, -0.01, 0, 0, 1.15, 0.95, 1.05);
  ball(H, col, 0.13, 0.17, 0.115, 0, 1.5, 0.55, 1.15); ball(H, '#f7e27a', 0.12, 0.16, -0.125, 0, 1.5, 0.48, 1.1); // upper and lower jaw, open around what it holds
  ball(H, '#7a1830', 0.08, 0.1, 0, 0, 0.8, 1, 1.3); for (const s of [-1, 1]) for (const t of [-1, 1]) cone(H, '#ffffff', 0.025, 0.07, 0.29, t * 0.055, s * 0.08).rotation.x = t > 0 ? PI : 0;
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.13, s * 0.13); ball(e, '#ffb02e', 0.095, 0, 0, 0); ball(e, PALE, 0.07, 0.015, 0.005, s * 0.045); ball(e, INK, 0.043, 0.035, 0.005, s * 0.095); return e; });
  const tg = grp(H, 0.26, -0.02, 0); for (const s of [-1, 1]) rod(tg, '#e8415e', [-0.04, 0, 0], [0.15, 0, s * 0.06], 0.018);
  return { H, eyes, tg };
}
const chain = (p, n, c1, c2, r) => Array.from({ length: n }, (_, i) => ball(p, floor(i / 3) % 2 ? c2 : c1, r * (i > n - 9 ? 0.45 + 0.55 * (n - 1 - i) / 8 : 1), 0, 0, 0));

// ---- 1. hop mayfly -------------------------------------------------------------------------------------------------
function mayfly() {
  const G = new THREE.Group(), body = '#e8b83c', dk = '#7a5418', grey = new THREE.Color('#8b8796');
  const F = grp(G), fly = grp(F); F.scale.setScalar(0.72);
  const skin = [own(ball(fly, body, 0.2, 0, 0, 0, 1.25, 1, 1))]; const hd = grp(fly, 0.3, 0.05, 0); skin.push(own(ball(hd, body, 0.17, 0, 0, 0))); const eyes = [-1, 1].map((s) => eye(hd, 0.08, 0.06, s * 0.13, 0.095));
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.08, 0.14]) { const g = grp(fly, x, -0.1, s * 0.08); tube(g, dk, [[0, 0, 0], [0.08, -0.15, s * 0.08], [0.16, -0.26, s * 0.06]], 0.022); legs.push(g); }
  const shape = new THREE.Shape(); shape.moveTo(0.1, 0); shape.quadraticCurveTo(0.2, 0.46, -0.12, 0.62); shape.quadraticCurveTo(-0.4, 0.42, -0.2, 0); shape.lineTo(0.1, 0);
  const wings = [-1, 1].map((s) => { const w = grp(fly, 0.03, 0.14, s * 0.07); skin.push(own(add(w, new THREE.ShapeGeometry(shape), '#bfe8f4'))); for (const e of [[-0.12, 0.58], [-0.28, 0.35], [0.05, 0.34]]) rod(w, '#4a93b8', [0, 0, s * 0.006], [e[0], e[1], s * 0.006], 0.012); return { w, s }; });
  const bx0 = [-0.32, -0.6, -0.88], cols = ['#ff7a3c', '#e0508c', '#ffd83a'];
  const beads = bx0.map((x, i) => { const b = ball(G, cols[i], 0.165, 0, 0, 0); away(b, false); return b; });
  const fil = grp(F); for (const s of [-1, 1]) tube(fil, dk, [[0, 0, 0], [-0.14, 0.06, s * 0.08], [-0.26, 0.2, s * 0.16]], 0.018);
  const RX = [-0.65, 0.2, 1.05], RY = 1.0, green = new THREE.Color('#57d6a0'), white = new THREE.Color('#ffffff');
  const rings = RX.map((x) => { const g = grp(G, x, 0, 0); rod(g, '#8d97b8', [0, 0, 0], [0, RY - 0.52, 0], 0.045); bx(g, '#59648c', 0.22, 0.07, 0.4, 0, 0.035, 0); const h = grp(g, 0, RY, 0); const t = own(add(h, new THREE.TorusGeometry(0.54, 0.038, 8, 36), '#57d6a0')); t.rotation.y = PI / 2; return { h, t }; });
  // when the last bead on the tail passes a ring, the ring takes it
  const SN = [0.2, 0.38, 0.56], X = (u) => kf(u, [0.06, -1.02], [0.12, -0.92], [0.2, 0.06], [0.27, 0.2], [0.38, 0.69], [0.45, 0.82], [0.56, 1.32], [0.66, 1.42]);
  const pa = puffBall(G, 9, '#d9d4e0', '#b4aec6', 0.13), pb = puffBall(G, 9, '#ffffff', '#cfeffa', 0.15);
  return { G, tick(u) {
    const old = u < 0.9, die = old ? S(0.58, 0.66, u) : 0, born = old ? 1 : S(0.925, 0.98, u);
    const flap = TAU * 34 * u * 1, x = old ? X(u) : -1.02, y = 0.9 + 0.05 * sin(u * TAU * 6) - 0.18 * die;
    F.position.set(x, y, 0); const vis = old ? 1 - S(0.67, 0.72, u) : born; F.visible = vis > 0.004; F.scale.setScalar(max(0.001, 0.72 * vis)); fly.rotation.z = 0.06 * sin(u * TAU * 6 + 1.4) - 0.35 * die;
    skin.forEach((o, i) => o.material.color.set(i > 1 ? '#bfe8f4' : body).lerp(grey, die));
    wings.forEach(({ w, s }) => { w.rotation.x = s * (0.35 + 0.45 * sin(flap) * (1 - die)); });
    legs.forEach((l, i) => { l.rotation.z = 0.18 * sin(u * TAU * 6 - 0.8 + i * 0.3); }); eyes.forEach((e) => { e.scale.y = min(blink(u, 0.3, 0.5), 1 - 0.8 * die); });
    beads.forEach((b, i) => { const t = SN[2 - i], L = old ? S(t, t + 0.11, u) : 0, wob = 0.03 * sin(u * TAU * 6 - 0.8 * (i + 1)), sc = max(0.001, 0.72 * vis);
      // taken at the ring: it drops to the floor and stays there
      if (L > 0) { const fade = 1 - S(0.82 + 0.02 * i, 0.89 + 0.02 * i, u); b.position.set(lerp(x + 0.72 * bx0[i], X(t + 0.11) + 0.72 * (bx0[i] - 0.1), L), lerp(y + 0.72 * wob, 0.12, L * L) + 0.18 * sin(PI * L), 0.02); b.scale.setScalar(max(0.001, 0.72 * fade)); b.visible = fade > 0.01; }
      else { b.position.set(x + sc * bx0[i], y + sc * wob, 0); b.scale.setScalar(sc); b.visible = vis > 0.004; }
      away(b, L > 0.02); });
    const n = [0, 1, 2].filter((i) => !(old && u >= SN[2 - i])).length; const tailX = n ? bx0[n - 1] - 0.1 : -0.2; const prev = old ? (u >= SN[0] ? S(SN[2 - n] ?? 0, (SN[2 - n] ?? 0) + 0.05, u) : 1) : 1;
    fil.position.set(n === 3 ? tailX : lerp(bx0[min(2, n)] - 0.1, tailX, prev), 0.02 * sin(u * TAU * 6 - 3), 0); fil.rotation.z = 0.14 * sin(u * TAU * 6 - 3.4);
    rings.forEach((r, k) => { const z = hump(SN[k] - 0.025, SN[k] + 0.075, u); r.t.material.color.lerpColors(green, white, z); r.h.scale.set(1, 1 - 0.22 * z, 1 - 0.22 * z); });
    pa.set(1.42, 0.72, hump(0.65, 0.8, u), 0.1 + 0.25 * S(0.65, 0.8, u)); pb.set(-1.05, 0.92, hump(0.9, 0.99, u), 0.08 + 0.3 * S(0.9, 0.99, u));
  } };
}
// ---- 2. masquerade possum ------------------------------------------------------------------------------------------
function possumNat() {
  const G = new THREE.Group(), grey = '#8e8a9c'; G.rotation.y = 0.3; const M = grp(G, -0.7, 0, 0);
  const body = grp(M, 0, 0.42, 0); ball(body, grey, 0.33, -0.02, 0, 0, 1.55, 0.92, 0.95);
  for (const s of [-1, 1]) for (const x of [-0.32, 0.24]) { rod(M, grey, [x, 0.34, s * 0.2], [x + 0.03, 0.05, s * 0.23], 0.08, 0.052); ball(M, '#f08ca8', 0.062, x + 0.07, 0.048, s * 0.23, 1.4, 0.7, 1); }
  const tail = grp(body, -0.48, 0, 0); pinkTail(tail, [[0, 0, 0], [-0.24, -0.14, 0.08], [-0.3, 0.16, 0.14], [-0.12, 0.24, 0.14]]);
  // her own face, big and clear of her back, with a small mask over the eyes only
  const neck = grp(M, 0.42, 0.52, 0.04); rod(neck, grey, [-0.05, 0, 0], [0.3, 0.06, 0], 0.17, 0.14); const h = possumHead(neck, 0.47, 0.08, 0, 1.18);
  const mask = grp(h.H); for (const s of [-1, 1]) { ball(mask, '#9a4fe0', 0.125, 0.2, 0.075, s * 0.25, 1.35, 0.85, 0.5); tube(mask, '#9a4fe0', [[0.09, 0.09, s * 0.29], [-0.03, 0.11, s * 0.28], [-0.15, 0.1, s * 0.22]], 0.022); }
  tube(mask, '#9a4fe0', [[0.3, 0.1, -0.26], [0.36, 0.15, 0], [0.3, 0.1, 0.26]], 0.045); h.eyes.forEach((e, i) => { e.position.set(0.24, 0.075, (i ? 1 : -1) * 0.3); });
  const joey = (col) => { const j = grp(G), b = grp(j); ball(b, grey, 0.13, 0, 0.12, 0, 1.05, 1, 1); ball(b, col, 0.095, 0.035, 0.19, 0, 1.35, 0.55, 1.4); const jh = possumHead(b, 0.07, 0.31, 0, 0.56); pinkTail(b, [[-0.09, 0.08, 0], [-0.2, 0.1, 0], [-0.2, 0.22, 0]], 0.028); return { j, b, jh }; };
  const seat = [[-0.42, 0.66], [-0.08, 0.69], [0.27, 0.66]], J = ['#e8574a', '#6cc85a', '#2fb6e8'].map(joey);
  // the outside world: a post box
  const box = grp(G, 1.3, 0, 0); rod(box, '#6b4a3a', [0, 0, 0], [0, 0.42, 0], 0.05); bx(box, '#3f6fd8', 0.46, 0.2, 0.28, 0, 0.5, 0); const top = add(box, new THREE.CylinderGeometry(0.14, 0.14, 0.46, 16), '#3f6fd8', 0, 0.6, 0); top.rotation.z = PI / 2; bx(box, INK, 0.02, 0.2, 0.18, -0.235, 0.55, 0);
  const lid = grp(box, 0.08, 0.56, 0.16); rod(lid, '#e8415e', [0, 0, 0], [0, 0.34, 0], 0.028); bx(lid, '#e8415e', 0.16, 0.11, 0.04, 0.07, 0.29, 0);
  const letter = grp(G); away(letter, true); bx(letter, '#fbf7e8', 0.22, 0.15, 0.04, 0, 0, 0); bx(letter, '#2fb6e8', 0.23, 0.05, 0.05, 0, 0, 0);
  const parcel = grp(G); away(parcel, true); bx(parcel, '#d9a860', 0.26, 0.22, 0.22, 0, 0, 0); bx(parcel, '#2fb6e8', 0.27, 0.23, 0.08, 0, 0, 0); bx(parcel, '#2fb6e8', 0.08, 0.23, 0.23, 0, 0, 0); for (const s of [-1, 1]) ball(parcel, '#2fb6e8', 0.06, s * 0.06, 0.15, 0, 1.3, 0.8, 0.8);
  return { G, tick(u) {
    const br = sin(u * TAU * 3); body.scale.set(1, 1 + 0.025 * br, 1 + 0.02 * br); tail.rotation.x = 0.25 * sin(u * TAU * 2); tail.rotation.z = 0.12 * sin(u * TAU * 2 - 1);
    h.eyes.forEach((e) => { e.scale.y = blink(u, 0.33, 0.93); });
    J.forEach(({ j, b, jh }, i) => { const [x, y] = seat[i]; j.position.set(-0.7 + x, y + 0.012 * br, 0); j.rotation.y = -0.7; b.rotation.z = 0.07 * sin(u * TAU * 3 - 1 - i * 1.7); b.scale.set(1, 1, 1); jh.H.rotation.set(0, 0.3 * sin(u * TAU * 2 + i * 2.2), 0.1 * sin(u * TAU * 3 + i)); jh.eyes.forEach((e) => { e.scale.y = blink(u, 0.12 + i * 0.23, 0.66 + i * 0.11); }); });
    // the blue one climbs down, walks to the post box, posts a letter, walks back and climbs up
    const { j, b, jh } = J[2], sx = -0.7 + seat[2][0], sy = seat[2][1], out = S(0.05, 0.17, u), ret = S(0.28, 0.4, u), away1 = out * (1 - ret);
    j.position.set(lerp(sx, 0.94, away1), lerp(sy, 0, away1) + 0.62 * sin(PI * out) * (1 - ret) + 0.62 * sin(PI * ret) + 0.07 * Math.abs(sin((out + ret) * PI * 4)) * away1, 0.55 * sin(PI * out * 0.5) * (1 - ret) + 0.04 * away1);
    j.rotation.y = kf(u, [0.04, -0.7], [0.08, 0], [0.25, 0], [0.29, -PI], [0.39, -PI], [0.43, -0.7 - TAU * 0]);
    away(j, away1 > 0.02); b.scale.set(1, 1 - 0.3 * hump(0.02, 0.08, u) - 0.25 * hump(0.39, 0.45, u), 1);
    const give = S(0.18, 0.26, u); letter.position.set(lerp(j.position.x, 1.14, give), lerp(j.position.y + 0.62, 0.58, give) + 0.18 * sin(PI * give), lerp(j.position.z + 0.1, 0.0, give)); letter.scale.setScalar(1.25); show(letter, 1.25 * S(0.07, 0.11, u) * (1 - S(0.245, 0.275, u)));
    box.rotation.z = 0.09 * hump(0.25, 0.32, u) * sin(u * TAU * 30); lid.rotation.z = -1.5 * (1 - win(0.41, 0.58, u, 0.04));
    // the answer comes back to HER; she looks along her back and passes it to the blue one
    const fly1 = S(0.44, 0.54, u), toss = S(0.63, 0.72, u), eat = 1 - 0.34 * S(0.79, 0.81, u) - 0.33 * S(0.84, 0.86, u) - 0.33 * S(0.89, 0.91, u);
    neck.rotation.y = 0; neck.rotation.z = kf(u, [0.5, 0], [0.55, -0.12], [0.6, 0.1], [0.64, -0.15], [0.69, 0.45], [0.76, 0]) + 0.04 * sin(u * TAU * 2);
    h.H.rotation.y = kf(u, [0.55, 0], [0.59, -0.9], [0.66, -0.9], [0.72, 0]);
    M.updateMatrixWorld(true); G.updateMatrixWorld(true); const nose = G.worldToLocal(h.H.localToWorld(new THREE.Vector3(0.56, 0.08, 0)));
    const hold = new THREE.Vector3(sx + 0.02, sy + 0.56, 0.02);
    if (u < 0.63) { parcel.position.set(lerp(1.3, nose.x, fly1), lerp(0.5, nose.y + 0.06, fly1) + 0.55 * sin(PI * fly1), lerp(0, nose.z, fly1)); parcel.rotation.z = TAU * fly1; }
    else { parcel.position.lerpVectors(nose, hold, toss); parcel.position.y += 0.35 * sin(PI * toss) + 0.06 * (1 - toss); parcel.position.y -= 0.09 * S(0.78, 0.8, u); parcel.rotation.z = TAU * toss; }
    if (u > 0.7) { const joy = hump(0.71, 0.79, u); j.position.y = sy + 0.14 * joy; parcel.position.y += 0.14 * joy; jh.H.rotation.set(0, 0, 0.5 * win(0.7, 0.93, u) - 0.35 * (hump(0.78, 0.83, u) + hump(0.83, 0.88, u) + hump(0.88, 0.93, u))); }
    show(parcel, S(0.44, 0.47, u) * max(0, eat));
  } };
}
// ---- 3. zombie possum ----------------------------------------------------------------------------------------------
function possumZombie() {
  const G = new THREE.Group(), grey = '#8e8a9c', PIV = 0.25, K = 0.84; G.rotation.y = 0.3;
  // the little one: on its back, paws up; R rolls it over onto its feet
  const Z = grp(G, 0.8, 0, 0.1); const Zs = grp(Z); const R = grp(Zs, 0, PIV, 0); const B = grp(R, 0, -PIV, 0); const belly = grp(B, 0, 0.25, 0); ball(belly, grey, 0.32, 0, 0, 0, 1.4, 0.75, 1); ball(belly, '#d9d4e0', 0.25, 0, 0.11, 0, 1.35, 0.55, 0.95);
  const paws = []; for (const s of [-1, 1]) for (const x of [-0.22, 0.2]) { const g = grp(B, x, 0.4, s * 0.19); rod(g, grey, [0, 0, 0], [x > 0 ? 0.04 : -0.04, 0.34, s * 0.04], 0.075, 0.05); ball(g, '#f08ca8', 0.08, x > 0 ? 0.04 : -0.04, 0.36, s * 0.04, 1, 0.8, 1); paws.push(g); }
  const tail = grp(B, -0.4, 0.2, 0); pinkTail(tail, [[0, 0, 0], [-0.24, -0.06, 0.1], [-0.36, 0.02, -0.04]]);
  const h = possumHead(B, 0.54, 0.32, 0.04, 1.25);
  const lids = [-1, 1].map((s) => rod(h.H, INK, [0.17, 0.07, s * 0.31], [0.33, 0.06, s * 0.3], 0.028));
  const tongue = grp(h.H, 0.35, -0.13, 0.05); ball(tongue, '#f0607a', 0.075, 0.02, -0.07, 0.01, 0.8, 1.5, 0.7);
  // the ticket
  const tag = grp(G); bx(tag, '#ffe9a8', 0.27, 0.34, 0.05, 0, -0.2, 0); for (const y of [-0.13, -0.21, -0.29]) bx(tag, '#7a5418', 0.17, 0.035, 0.07, 0, y, 0); rod(tag, '#e8415e', [0, 0.02, 0], [0, -0.05, 0], 0.016); away(tag, true);
  // the parent: far bigger
  const P = grp(G); const Ps = grp(P); Ps.scale.setScalar(1.3); const pb = grp(Ps); ball(pb, grey, 0.24, 0, 0.57, 0, 1, 1.35, 1);
  const plegs = [-1, 1].map((s) => { const g = grp(Ps, 0, 0.4, s * 0.12); rod(g, grey, [0, 0, 0], [0.03, -0.35, 0.01 * s], 0.085, 0.06); ball(g, '#f08ca8', 0.065, 0.08, -0.355, 0.01 * s, 1.5, 0.7, 1); return g; });
  const arms = [-1, 1].map((s) => { const g = grp(pb, 0.08, 0.66, s * 0.19); rod(g, grey, [0, 0, 0], [0.27, -0.1, -s * 0.05], 0.06, 0.042); ball(g, '#f08ca8', 0.06, 0.28, -0.105, -s * 0.05); return g; });
  const ph = possumHead(pb, 0.04, 1.06, 0, 1.0); const tie = grp(pb, 0.2, 0.76, 0); rod(tie, '#e8415e', [0, 0, 0], [0.05, -0.28, 0.02], 0.05, 0.015); const ptail = grp(pb, -0.14, 0.36, 0); pinkTail(ptail, [[0, 0, 0], [-0.22, -0.22, 0], [-0.2, 0.0, 0]]);
  // a tree trunk to come from behind
  const tr = grp(G, -0.98, 0, 0.0); add(tr, new THREE.CylinderGeometry(0.43, 0.47, 1.86, 14), '#6b4a3a', 0, 0.93, 0); add(tr, new THREE.CylinderGeometry(0.36, 0.36, 0.03, 14), '#c08a50', 0, 1.87, 0); for (const [x, z] of [[-0.15, 0.45], [0.2, 0.4]]) bx(tr, '#4a3226', 0.05, 0.6, 0.05, x, 0.7 + x, z);
  const puff = puffBall(G, 10, '#ffffff', '#d9d4e0', 0.12), stars = puffBall(G, 7, '#ffe14a', '#ffe14a', 0.06);
  return { G, tick(u) {
    const old = u < 0.83;
    // peeks twice with one huge eye, then stares; rolls over, jumps and is gone; a new one trots out and flops down
    const peek = win(0.1, 0.19, u, 0.02) + win(0.25, 0.34, u, 0.02), stare = old ? S(0.47, 0.5, u) : 0;
    const roll = old ? S(0.53, 0.61, u) : 1 - S(0.935, 0.975, u), crouch = hump(0.6, 0.68, u), leap = old ? S(0.66, 0.75, u) : 0;
    const walk = old ? 0 : S(0.84, 0.935, u);
    R.rotation.x = PI * roll; R.position.y = lerp(PIV, 0.56, roll) + 0.45 * hump(0.53, 0.61, u) + (old ? 0 : 0.3 * hump(0.93, 0.975, u));
    h.H.position.y = lerp(0.32, -0.02, roll); h.H.rotation.set(-PI * roll - 0.2 * (1 - roll), -0.5 * (1 - roll) * (old ? 1 : 1), 0.28 * (1 - roll));
    if (old) Z.position.set(0.8 + 0.12 * leap, 0.95 * sin(leap * PI * 0.5), 0.1); else Z.position.set(lerp(-1.22, 0.8, walk), 0.06 * Math.abs(sin(walk * PI * 6)), lerp(-1.0, 0.1, S(0.5, 1, walk))); Z.rotation.y = old ? 0 : lerp(1.45, 0, S(0.15, 0.55, walk)); if (old) Z.rotation.y = 0;
    Zs.scale.set(K * (1 + 0.14 * crouch - 0.05 * leap), K * (1 - 0.2 * crouch + 0.14 * hump(0.65, 0.73, u)), K);
    show(Z, old ? 1 - S(0.74, 0.775, u) : S(0.832, 0.842, u));
    const br = sin(u * TAU * 4); belly.scale.set(1, 1 + 0.035 * br, 1 + 0.02 * br);
    const dead = old ? 1 - S(0.47, 0.5, u) : S(0.96, 0.99, u);
    lids.forEach((l, i) => { const open = i ? max(peek, 1 - dead) : 1 - dead, big = 1 + 0.75 * max(i ? peek : 0, stare); h.eyes[i].scale.set(big, max(0.06, open * big), big); l.position.y = 0.065 + 0.075 * open; l.visible = open < 0.97; l.scale.x = l.scale.z = max(0.05, 1 - open); });
    show(tongue, dead);
    paws.forEach((p, i) => { p.rotation.z = 0.03 * br + (old ? 0 : 0.5 * sin(walk * PI * 12 + i * PI) * walk * (1 - walk) * 4); p.rotation.x = 0.04 * sin(u * TAU * 4 + i * 1.6); });
    tail.rotation.y = 0.14 * sin(u * TAU * 3);
    // the parent
    const come = S(0.15, 0.38, u), leave = S(0.76, 0.9, u), there = come * (1 - leave);
    P.position.set(kf(there, [0, -1.34], [0.55, -0.08], [1, -0.16]), -0.3 * (1 - S(0, 0.3, there)) + 0.06 * Math.abs(sin((come + leave) * PI * 3)) * min(1, 6 * (come * (1 - come) + leave * (1 - leave))), lerp(-1.04, 0.34, S(0.55, 1, there)));
    P.rotation.y = kf(u, [0.19, 1.45], [0.3, 0], [0.76, 0], [0.8, PI], [0.89, PI], [0.95, 1.45]);
    const moving = min(1, 6 * (come * (1 - come) + leave * (1 - leave)));
    plegs.forEach((l, i) => { l.rotation.z = 0.5 * sin((come + leave) * PI * 6 + i * PI) * moving; });
    pb.rotation.z = -0.22 * win(0.36, 0.47, u) + 0.02 * sin(u * TAU * 4 + 2); tie.rotation.x = 0.25 * sin(u * TAU * 5); ptail.rotation.x = 0.3 * sin(u * TAU * 3 + 1);
    ph.eyes.forEach((e) => { e.scale.y = blink(u, 0.36, 0.57); }); ph.H.rotation.set(0, -0.35, kf(u, [0.36, 0], [0.4, -0.3], [0.46, -0.3], [0.52, 0.05], [0.62, -0.15], [0.68, 0.45], [0.76, 0]));
    const reach = kf(u, [0.34, 0], [0.4, 1], [0.44, 1], [0.49, 2], [0.76, 2], [0.8, 0.4], [0.9, 0]);
    arms.forEach((a, i) => { a.rotation.z = -0.9 + 0.9 * min(1, reach) + 0.55 * max(0, reach - 1) + 0.04 * sin(u * TAU * 4 + i); });
    G.updateMatrixWorld(true); const hand = G.worldToLocal(arms[1].localToWorld(new THREE.Vector3(0.3, -0.08, 0.02))); const toe = G.worldToLocal(paws[3].localToWorld(new THREE.Vector3(0.04, 0.34, 0.14)));
    const take = S(0.41, 0.45, u);
    if (u < 0.45) { tag.position.lerpVectors(toe, hand, take); tag.position.y += 0.2 * sin(PI * take); }
    else if (u < 0.88) tag.position.copy(hand);
    else { const carried = new THREE.Vector3(Z.position.x - 0.05, 0.98 + Z.position.y, Z.position.z + 0.05), down = S(0.945, 0.985, u); tag.position.lerpVectors(carried, toe, down); }
    tag.rotation.z = 0.1 * sin(u * TAU * 3);
    puff.set(0.93, 1.0, hump(0.73, 0.84, u), 0.12 + 0.3 * S(0.73, 0.84, u)); stars.set(0.93, 1.05, hump(0.745, 0.87, u), 0.2 + 0.45 * S(0.74, 0.87, u));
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
  const waits = [[0.13, 0.18, 1], [0.31, 0.4, 2], [0.54, 0.68, 4]].map(([a, b, k]) => ({ a, b, dots: Array.from({ length: k }, (_, i) => { const d = ball(G, '#ffe14a', 0.085, (i - (k - 1) / 2) * 0.24, 1.05, 0.1); away(d, true); return d; }) }));
  // three clashes: the wait underground doubles. Then red gets through alone, and blue after.
  const up = (u, a, b) => settle(a, a + 0.08, u) * (1 - S(b, b + 0.1, u)) - 0.06 * hump(b - 0.02, b + 0.015, u);
  const AT = [[0.02, 0.085], [0.19, 0.255], [0.42, 0.485]];
  return { G, tick(u) {
    const clash = AT.map(([a]) => a + 0.055);
    const a = max(0, ...AT.map(([x, y]) => up(u, x, y)), up(u, 0.69, 0.82)), b = max(0, ...AT.map(([x, y]) => up(u, x, y)), up(u, 0.83, 0.895));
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
const DIG = { 1: [[0, 0, 0.06, 0.24], [-0.04, 0.09, 0.08, 0.06], [0, -0.13, 0.18, 0.05]], 2: [[0, 0.12, 0.2, 0.055], [0.075, 0.062, 0.055, 0.09], [0, 0.0, 0.2, 0.055], [-0.075, -0.062, 0.055, 0.09], [0, -0.12, 0.2, 0.055]] };
const numbered = (p, n) => { const g = grp(p); bx(g, '#f6f6ff', 0.46, 0.56, 0.05, 0, 0, 0); bx(g, '#3f6fd8', 0.46, 0.1, 0.07, 0, 0.235, 0); for (const z of [-1, 1]) for (const [x, y, w, h] of DIG[n]) bx(g, INK, w * 1.15, h * 1.15, 0.02, x * 1.15, y * 1.15 - 0.05, z * 0.035); return g; };
function retriever() {
  const G = new THREE.Group(), skin = '#f2c49a', shirt = '#3f8f8a'; G.rotation.y = 0.3;
  const d = dog({ len: 0.72, girth: 0.28, leg: 0.3 }); const Ds = grp(G); Ds.add(d.D); d.D.scale.setScalar(0.82);
  // the reader, on a swivel stool, holding page 1
  const R = grp(G, 1.5, 0, -0.05); rod(R, '#59648c', [0, 0, 0], [0, 0.4, 0], 0.06); bx(R, '#59648c', 0.34, 0.06, 0.34, 0, 0.03, 0); const T = grp(R, 0, 0.44, 0); add(T, new THREE.CylinderGeometry(0.2, 0.2, 0.07, 12), '#8a4b26', 0, 0, 0);
  for (const s of [-1, 1]) { rod(T, '#3a3f66', [0.04, 0.09, s * 0.1], [-0.3, 0.09, s * 0.1], 0.075); rod(T, '#3a3f66', [-0.3, 0.09, s * 0.1], [-0.3, -0.38, s * 0.1], 0.065); ball(T, INK, 0.085, -0.35, -0.39, s * 0.1, 1.4, 0.7, 1); }
  const torso = grp(T, 0.04, 0.08, 0); rod(torso, shirt, [0, 0, 0], [0, 0.46, 0], 0.17, 0.15); ball(torso, shirt, 0.16, 0, 0.45, 0);
  const head = grp(torso, -0.02, 0.76, 0); ball(head, skin, 0.2, 0, 0, 0); ball(head, '#5a3418', 0.21, 0.05, 0.05, 0, 1, 1, 1.04); ball(head, skin, 0.05, -0.2, -0.02, 0); const reyes = [-1, 1].map((s) => { ball(head, skin, 0.05, -0.15, 0.02, s * 0.1); return ball(head, INK, 0.035, -0.19, 0.03, s * 0.09); });
  for (const s of [-1, 1]) { tube(torso, shirt, [[0, 0.4, s * 0.17], [-0.12, 0.2, s * 0.22], [-0.3, 0.3, s * 0.14]], 0.055); ball(torso, skin, 0.06, -0.32, 0.3, s * 0.14); }
  const p1 = numbered(torso, 1); p1.position.set(-0.36, 0.36, 0.14); p1.rotation.y = -0.35; p1.scale.setScalar(0.9);
  // the rack page 2 waits in, and the bin
  const rack = grp(G, -1.42, 0, 0); bx(rack, '#59648c', 0.52, 0.6, 0.24, 0, 0.3, 0); bx(rack, '#8d97b8', 0.56, 0.06, 0.28, 0, 0.6, 0);
  const bin = grp(G, 0.84, 0, 0.36); bx(bin, '#8d97b8', 0.46, 0.5, 0.2, 0, 0.25, 0); bx(bin, '#aab4d8', 0.5, 0.05, 0.24, 0, 0.5, 0); bx(bin, INK, 0.42, 0.02, 0.16, 0, 0.525, 0); for (const x of [-0.13, 0, 0.13]) bx(bin, '#59648c', 0.04, 0.34, 0.02, x, 0.24, 0.11);
  const p2 = numbered(G, 2); p2.scale.setScalar(0.85); const nxt = numbered(G, 2); nxt.scale.setScalar(0.85);
  const bang = grp(G); away(bang, true); bx(bang, '#ffd83a', 0.09, 0.24, 0.09, 0, 0.11, 0); bx(bang, '#ffd83a', 0.09, 0.08, 0.09, 0, -0.1, 0);
  const rackPos = new THREE.Vector3(-1.42, 0.84, 0), H0 = 0.08, H1 = -0.82;
  return { G, tick(u) {
    // reading; the dog is off before anyone asks; back with page 2 held up; the reader turns their back; the page goes in the bin
    const perk = win(0.07, 0.17, u, 0.03), out = S(0.13, 0.27, u), back = S(0.34, 0.5, u);
    const x = H0 + (H1 - H0) * out * (1 - back), run = min(1, 5 * max(out * (1 - out), back * (1 - back)));
    const sit = kf(u, [0.08, 1], [0.13, 0], [0.49, 0], [0.55, 1]), sad = S(0.66, 0.73, u) * (1 - S(0.9, 0.96, u));
    const turn = kf(u, [0.11, 0], [0.15, PI], [0.31, PI], [0.36, TAU]);
    const hop = 0.16 * Math.abs(sin((out + back) * PI * 3)) * run;
    d.D.position.set(x, hop, 0.02); d.D.rotation.y = turn;
    const moving = max(run, hump(0.11, 0.15, u), hump(0.31, 0.36, u));
    d.gait((out + back) * 2.6, 0.75, moving);
    d.B.position.y = 0.468 - 0.11 * sit - 0.07 * hump(0.07, 0.13, u) - 0.06 * sad + 0.012 * sin(u * TAU * 8) * (1 - moving); d.B.rotation.z = 0.36 * sit - 0.1 * run * sin((out + back) * PI * 6);
    d.legs.forEach((l) => { if (l.f < 0) { l.g.rotation.z = lerp(l.g.rotation.z, 1.4, sit); l.g.position.y = lerp(l.g.position.y, 0.13, sit); } l.g.position.z = l.z * (l.f < 0 ? 1 + 0.6 * sit : 1); });
    const happy = win(0.5, 0.66, u);
    d.tail.rotation.x = 0.8 * sin(u * TAU * 20) * happy + 0.2 * sin(u * TAU * 8) * (1 - sad); d.tail.rotation.z = -0.45 * sit + 0.85 * sad;
    d.h.ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * (0.08 + 0.7 * perk + 0.6 * run - 0.1 * sad); e.rotation.z = -0.5 * sad; });
    d.h.H.rotation.z = 0.22 * happy - 0.55 * sad + 0.2 * perk + 0.03 * sin(u * TAU * 8); d.h.H.rotation.y = 0.5 * win(0.77, 0.92, u) * 0.6;
    d.h.eyes.forEach((e) => { e.scale.y = min(blink(u, 0.04, 0.61, 0.95), 1 - 0.55 * sad); }); d.h.tongue.scale.set(1, max(0.02, happy) * (1 + 0.3 * sin(u * TAU * 26)), 1); d.h.tongue.visible = happy > 0.05;
    // the reader
    const away2 = S(0.62, 0.69, u) * (1 - S(0.89, 0.96, u));
    T.rotation.y = -2.0 * away2; head.rotation.z = -0.1 * (1 - away2) + 0.05 * sin(u * TAU * 3); head.rotation.y = 0.16 * sin(u * TAU * 5) * (1 - away2); reyes.forEach((e) => { e.scale.y = blink(u, 0.2, 0.42, 0.94); });
    bang.position.set(d.D.position.x + 0.15, 1.5, 0); show(bang, win(0.075, 0.16, u, 0.025));
    G.updateMatrixWorld(true); const jaw = G.worldToLocal(d.h.H.localToWorld(new THREE.Vector3(0.55, -0.18, 0)));
    const grab = S(0.285, 0.33, u), drop = S(0.74, 0.8, u), sink = S(0.8, 0.86, u);
    if (u < 0.74) { p2.position.lerpVectors(rackPos, jaw, grab); p2.position.y += 0.2 * sin(PI * grab) + 0.14 * win(0.53, 0.66, u, 0.04); p2.rotation.set(0, turn * grab, 0.06 * sin(u * TAU * 10) * run); }
    else { p2.position.lerpVectors(jaw, new THREE.Vector3(0.84, 0.74, 0.36), drop); p2.position.y += 0.12 * sin(PI * drop) - 0.5 * sink; p2.rotation.set(0, 0, -0.25 * sin(PI * drop)); }
    away(p2, u < 0.33 || u > 0.73); p2.visible = u < 0.865;
    nxt.position.set(-1.42, lerp(0.3, 0.84, S(0.87, 0.98, u)), 0); nxt.visible = u > 0.865;
  } };
}
// ---- 6. eager dog (guesses the throw) ------------------------------------------------------------------------------
function eager() {
  const G = new THREE.Group(), wood = '#6b4a3a', wood2 = '#8a6248', skin = '#f2c49a';
  const plank = (ax, az, cx, cz) => { const n = 6, a = Math.atan2(cz - az, cx - ax), L = Math.hypot(cx - ax, cz - az); for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, p = bx(G, i % 2 ? wood : wood2, L / n * 0.9, 0.08, 0.55, ax + (cx - ax) * f, -0.041 - (cz < 0 ? 0.001 : cz > 0 ? 0.002 : 0), az + (cz - az) * f); p.rotation.y = -a; } };
  plank(-1.75, 0, -0.35, 0); plank(-0.45, 0, 1.45, 0.85); plank(-0.45, 0, 1.45, -0.85);
  const d = dog({ len: 0.62, girth: 0.17, leg: 0.42, waist: true, fluff: false, head: 1 }); G.add(d.D); const DS = 0.95; d.D.scale.setScalar(DS);
  // the thrower
  const M = grp(G, -1.42, 0, -0.08); for (const s of [-1, 1]) { rod(M, '#3a3f66', [0, 0.6, s * 0.1], [s * 0.03, 0.04, s * 0.13], 0.085, 0.065); ball(M, INK, 0.085, s * 0.03 + 0.05, 0.05, s * 0.13, 1.4, 0.7, 1); }
  const tor = grp(M, 0, 0.58, 0); rod(tor, '#c8504a', [0, 0, 0], [0, 0.5, 0], 0.16, 0.18); ball(tor, '#c8504a', 0.18, 0, 0.5, 0);
  const hd = grp(tor, 0.02, 0.82, 0); ball(hd, skin, 0.19, 0, 0, 0); ball(hd, '#3a2418', 0.2, -0.05, 0.06, 0); for (const s of [-1, 1]) ball(hd, INK, 0.033, 0.18, 0.02, s * 0.08);
  rod(tor, '#c8504a', [0, 0.46, -0.18], [0.05, 0.05, -0.24], 0.055); ball(tor, skin, 0.06, 0.05, 0.03, -0.24);
  const arm = grp(tor, 0, 0.47, 0.2); rod(arm, '#c8504a', [0, 0, 0], [0.45, 0, 0], 0.065, 0.05); const fist = ball(arm, skin, 0.085, 0.49, 0, 0);
  const stick = grp(G); rod(stick, '#e0a860', [-0.32, 0, 0], [0.32, 0, 0], 0.06); rod(stick, '#e0a860', [0.08, 0, 0], [0.2, 0.17, 0], 0.035); away(stick, true);
  const ang = Math.atan2(0.85, 1.9), FORK = [-0.45, 0], at = (f, s) => [FORK[0] + 1.9 * f, FORK[1] + s * 0.85 * f];
  const prints = Array.from({ length: 10 }, (_, i) => { const f = 0.1 + i * 0.08, g = grp(G, -0.45 + 1.9 * f, 0.012, 0.85 * f + (i % 2 ? 0.12 : -0.12)); away(g, true); g.rotation.y = -ang; ball(g, '#5ef2ff', 0.085, 0, 0, 0, 1.2, 0.2, 1); for (const s of [-1, 0, 1]) ball(g, '#5ef2ff', 0.032, 0.12 - Math.abs(s) * 0.02, 0, s * 0.06, 1, 0.3, 1); return { g, f }; });
  // the dog's way: along (x, z) key poses; heading follows each leg of it
  const T = [0.1, 0.3, 0.44, 0.55, 0.59, 0.69, 0.735, 0.865];
  const PX = [[0.1, -0.55], [0.3, at(0.66, 1)[0]], [0.44, at(0.66, 1)[0]], [0.55, -0.55], [0.59, -0.55], [0.69, at(0.54, -1)[0]], [0.735, at(0.54, -1)[0]], [0.865, -0.1], [0.955, -0.55]];
  const PZ = [[0.1, 0], [0.16, 0.1], [0.3, at(0.66, 1)[1]], [0.44, at(0.66, 1)[1]], [0.55, 0], [0.59, 0], [0.69, at(0.54, -1)[1]], [0.735, at(0.54, -1)[1]], [0.83, 0.02], [0.865, 0]];
  return { G, tick(u) {
    const x = kf(u, ...PX), z = kf(u, ...PZ);
    const legs = [[0.1, 0.3], [0.44, 0.55], [0.59, 0.69], [0.735, 0.865]], moving = legs.reduce((v, [a, b]) => { const k = S(a, b, u); return max(v, min(1, 6 * k * (1 - k))); }, 0);
    const turning = max(hump(0.38, 0.45, u), hump(0.55, 0.6, u), hump(0.7, 0.75, u), hump(0.9, 0.96, u));
    const dist = legs.reduce((v, [a, b]) => v + 2.0 * S(a, b, u), 0);
    const crouch = hump(0.04, 0.13, u), sk = hump(0.27, 0.4, u);
    d.D.position.set(x, 0.14 * Math.abs(sin(dist * PI * 1.5)) * moving + 0.08 * turning, z);
    d.D.rotation.y = kf(u, [0.09, 0], [0.14, -ang], [0.39, -ang], [0.45, PI - ang], [0.545, PI - ang], [0.6, ang], [0.695, ang], [0.74, PI + ang], [0.89, PI + ang], [0.955, TAU]);
    d.gait(dist + turning * 0.5, 0.75, max(moving, turning));
    d.legs.forEach((l) => { if (l.f > 0) l.g.rotation.z += 0.55 * sk; else l.g.rotation.z -= 0.4 * crouch; });
    d.B.position.y = 0.522 - 0.11 * crouch - 0.05 * sk + 0.012 * sin(u * TAU * 9) * (1 - moving); d.B.rotation.z = 0.24 * sk - 0.22 * crouch - 0.07 * moving;
    d.h.ears.forEach((e, i) => { e.rotation.z = -0.9 * moving + 0.35 * sk; e.rotation.x = (i ? -1 : 1) * (0.06 + 0.25 * moving); });
    // it glances across at where the stick really went
    d.h.H.rotation.y = kf(u, [0.31, 0], [0.35, 1.0], [0.39, 1.0], [0.43, 0]) - 0.4 * win(0.0, 0.08, u, 0.03); d.h.H.rotation.z = -0.45 * hump(0.68, 0.74, u) + 0.1 * sin(u * TAU * 3);
    d.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.06, 0.34, 0.97); }); d.tail.rotation.x = 0.55 * sin(u * TAU * 16) * (1 - 0.7 * moving); d.tail.rotation.z = -0.3 * sk;
    const tg = win(0.93, 1.0, u, 0.03) + win(0.0, 0.05, u, 0.02); d.h.tongue.visible = tg > 0.03; d.h.tongue.scale.set(min(1, tg), max(0.001, min(1, tg)), 1);
    // arm: held up, wound right back, whipped forward; later it takes the stick again and lifts it
    arm.rotation.z = kf(u, [0.02, -0.15], [0.15, 2.15], [0.18, 2.15], [0.215, 0.35], [0.34, 0.1], [0.5, -0.5], [0.84, -0.5], [0.865, -0.1], [0.89, -0.15]);
    tor.rotation.z = kf(u, [0.02, 0], [0.16, 0.3], [0.18, 0.3], [0.22, -0.25], [0.34, 0], [0.82, 0], [0.87, -0.2], [0.94, 0]);
    hd.rotation.y = kf(u, [0.3, 0], [0.34, 0.3], [0.5, 0]);
    G.updateMatrixWorld(true); const hand = G.worldToLocal(fist.getWorldPosition(new THREE.Vector3())); const jaw = G.worldToLocal(d.h.H.localToWorld(new THREE.Vector3(0.44, -0.14, 0)));
    const land = new THREE.Vector3(at(0.88, -1)[0], 0.07, at(0.88, -1)[1]), th = S(0.195, 0.37, u), pick = S(0.69, 0.725, u), give = S(0.868, 0.895, u);
    if (u < 0.195) { stick.position.copy(hand); stick.rotation.set(0, 0, arm.rotation.z + 1.2); }
    else if (u < 0.69) { stick.position.lerpVectors(hand, land, th); stick.position.y += 0.8 * sin(PI * th); stick.rotation.set(0, 0.4 * th, (1 - th) * 3 - th * TAU); }
    else if (u < 0.868) { stick.position.lerpVectors(land, jaw, pick); stick.rotation.set(0, lerp(0.4, d.D.rotation.y + PI / 2 - TAU, pick), 0); }
    else { stick.position.lerpVectors(jaw, hand, give); stick.rotation.set(0, lerp(d.D.rotation.y + PI / 2 - TAU, 0, give), (arm.rotation.z + 1.2) * give); }
    // the wrong way leaves glowing prints; they linger long after
    prints.forEach((p) => { const born = 0.12 + 0.17 * (p.f / 0.82); show(p.g, settle(born, born + 0.035, u) * S(born, born + 0.012, u) * (1 - S(0.9, 0.99, u))); });
  } };
}
// ---- 7. spinlock pup -----------------------------------------------------------------------------------------------
function pup() {
  const G = new THREE.Group(), d = dog({ len: 0.46, girth: 0.25, leg: 0.17, head: 1.2, fluff: false }); const P = grp(G); P.add(d.D);
  const ring = grp(G, -0.55, 0.06, 0); away(ring, true); const t1 = add(ring, new THREE.TorusGeometry(0.62, 0.045, 8, 48), '#f6d9a0'); t1.rotation.x = PI / 2; for (let i = 0; i < 5; i++) { const a = add(ring, new THREE.TorusGeometry(0.74, 0.03, 6, 14, 0.7), '#ffb02e'); a.rotation.set(PI / 2, 0, i / 5 * TAU); }
  const bn = grp(G); rod(bn, '#fbf5e2', [-0.2, 0, 0], [0.2, 0, 0], 0.06); for (const s of [-1, 1]) for (const t of [-1, 1]) ball(bn, '#fbf5e2', 0.08, s * 0.21, t * 0.06, 0); away(bn, true);
  const dock = grp(G, 1.02, 0, 0); bx(dock, '#59648c', 0.55, 0.3, 0.45, 0, 0.15, 0);
  const cage = grp(dock); away(cage, true); for (const x of [-0.27, -0.09, 0.09, 0.27]) for (const z of [-0.18, 0.18]) rod(cage, '#aab4d8', [x, 0.3, z], [x, 0.72, z], 0.018); bx(cage, '#59648c', 0.6, 0.07, 0.45, 0, 0.73, 0); const lamp = ball(cage, '#ff4a5e', 0.085, 0, 0.82, 0); lamp.material = lamp.material.clone();
  const red = new THREE.Color('#ff4a5e'), green = new THREE.Color('#57e08a');
  // spin speed: from rest, faster and faster, then down to rest; the angle is its running total, scaled to whole turns
  const speed = (u) => S(0.02, 0.42, u) * (1 - S(0.46, 0.585, u)), sum = [0]; for (let i = 1; i <= 1000; i++) sum.push(sum[i - 1] + speed(i / 1000));
  const angle = (u) => { const i = min(999, floor(u * 1000)); return TAU * 7 * lerp(sum[i], sum[i + 1], u * 1000 - i) / sum[1000]; };
  return { G, tick(u) {
    const sp = speed(u), lift = S(0.5, 0.69, u) * (1 - S(0.79, 0.92, u));
    cage.position.y = 0.82 * lift; lamp.material.color.lerpColors(red, green, S(0.5, 0.56, u) * (1 - S(0.88, 0.94, u)));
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
    P.updateMatrixWorld(true); const jaws = d.h.H.localToWorld(new THREE.Vector3(0.42, -0.15, 0)), seat = new THREE.Vector3(1.02, 0.44, 0);
    const grab = S(0.71, 0.745, u); bn.position.lerpVectors(seat, jaws, grab); bn.rotation.y = lerp(0, P.rotation.y - angle(u) + PI / 2, grab); bn.scale.setScalar(max(0.001, 1 - 0.34 * S(0.885, 0.9, u) - 0.33 * S(0.91, 0.925, u) - 0.33 * S(0.935, 0.95, u)));
    d.h.H.rotation.z += -0.25 * (hump(0.875, 0.905, u) + hump(0.9, 0.93, u) + hump(0.925, 0.955, u)); d.tail.rotation.z = 0.55 - 0.9 * sp;
    if (u > 0.952) { const k = S(0.952, 0.995, u); bn.position.set(1.02, lerp(0.14, 0.44, k), 0); bn.rotation.y = 0; bn.scale.setScalar(lerp(0.5, 1, k)); }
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
  const P0 = new THREE.Vector3(1.22, 0.62, 0.16), BAIT = new THREE.Vector3(0.74, 1.02, 0.16);
  return { G, tick(u) {
    // the pointer comes to the padlock; the fish opens wide, lunges, gets it, chews, and spits it out again
    const come = S(0.07, 0.36, u), open = S(0.42, 0.53, u) * (1 - S(0.615, 0.655, u)), back = hump(0.42, 0.56, u), lunge = S(0.53, 0.62, u) * (1 - S(0.69, 0.84, u));
    const chew = hump(0.68, 0.73, u) + hump(0.74, 0.79, u), spit = S(0.845, 0.875, u) * (1 - S(0.9, 0.95, u));
    const y = 0.95 + 0.07 * sin(u * TAU * 3); A.position.set(-0.45 - 0.14 * back + 0.92 * lunge - 0.12 * spit, y, 0); A.rotation.z = 0.05 * sin(u * TAU * 3 + 1) + 0.09 * back;
    Up.rotation.z = 0.1 + 0.42 * max(open, 0.6 * spit) + 0.02 * sin(u * TAU * 6); Lo.rotation.z = -0.1 - 0.62 * max(open, 0.6 * spit) - 0.2 * chew - 0.02 * sin(u * TAU * 6);
    tail.rotation.y = 0.45 * sin(u * TAU * 6); fin.rotation.y = 0.4 * sin(u * TAU * 6 - 1); fins.forEach(({ f, s }) => { f.rotation.x = s * 0.4 * sin(u * TAU * 9 - 0.5); f.rotation.y = s * 0.15 * sin(u * TAU * 6 - 2); });
    dors.forEach((g, i) => { g.rotation.z = 0.14 * sin(u * TAU * 6 - 1.6 - i * 0.5) - 0.3 * lunge; });
    eyes.forEach((e) => { e.scale.y = blink(u, 0.2, 0.9) * (1 - 0.6 * win(0.66, 0.82, u)) * (1 - 0.45 * S(0.3, 0.42, u) * (1 - S(0.42, 0.48, u))); });
    // the lure is whisked up out of the way of the bite
    const whisk = S(0.44, 0.54, u) * (1 - S(0.72, 0.86, u));
    const lx = 0.78 + 0.05 * sin(u * TAU * 4) + 0.3 * whisk, ly = y + 0.36 + 0.06 * sin(u * TAU * 7) + 0.52 * whisk; lure.position.set(lx, ly, 0); lure.rotation.z = 0.25 * sin(u * TAU * 4 - 1.2); rays.rotation.z = u * TAU; show(rays, 0.85 + 0.15 * sin(u * TAU * 12));
    A.updateMatrixWorld(true); const root = Up.localToWorld(new THREE.Vector3(0.66, 0.5, 0)), tip = new THREE.Vector3(lx, ly + 0.17, 0);
    stalk.clear(); tube(stalk, '#c85ad0', [root.toArray(), [root.x + 0.12, root.y + 0.42, 0], [lx - 0.08, ly + 0.4, 0], tip.toArray()], 0.028);
    const mouth = new THREE.Vector3(A.position.x + 0.16, A.position.y + 0.04, 0.12), caught = S(0.575, 0.625, u), out = S(0.855, 0.945, u);
    if (u < 0.575) { cur.position.lerpVectors(P0, BAIT, come); cur.position.y += 0.02 * sin(u * TAU * 8) - 0.05 * hump(0.37, 0.41, u); cur.rotation.z = 0; }
    else if (u < 0.855) { cur.position.lerpVectors(BAIT, mouth, caught); cur.rotation.z = 0.9 * caught; }
    else { cur.position.lerpVectors(mouth, P0, out); cur.position.y += 0.35 * sin(PI * out); cur.rotation.z = 0.9 * (1 - out) - TAU * out; }
    cur.scale.setScalar(1 - 0.35 * caught * (1 - out));
  } };
}
// ---- 9. redirect hoop snake: one snake, rolls, lets go, sits dizzy -------------------------------------------------
function hoop() {
  const G = new THREE.Group(), n = 54, seg = chain(G, n, '#3fbf5a', '#f7e27a', 0.13), h = snakeHead(G, '#3fbf5a');
  const stars = grp(G); away(stars, true); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; const s = grp(stars, cos(a) * 0.34, 0, sin(a) * 0.34); ball(s, '#ffe14a', 0.075, 0, 0, 0); for (const k of [0, 1]) rod(s, '#ffe14a', k ? [0, -0.12, 0] : [-0.12, 0, 0], k ? [0, 0.12, 0] : [0.12, 0, 0], 0.022); }
  const R = 0.66, cy = R + 0.14;
  return { G, tick(u) {
    // rolls out and back without slipping, wobbles, lets go, flops, weaves about, then curls up again
    const go = S(0.02, 0.52, u), roll = 0.5 * sin(go * TAU), open = S(0.46, 0.82, u) * (1 - S(0.86, 0.998, u)), wob = hump(0.43, 0.57, u) * sin(u * TAU * 16), a0 = 0.55 - roll / R + 0.18 * wob;
    const flat = (f, i) => { const sway = 0.07 * sin(u * TAU * 9) * win(0.7, 0.88, u);
      return f < 0.2 ? [0.55 - f * 0.8 + sway * (1 - f / 0.2), 0.13 + 0.7 * (1 - f / 0.2), 0] : [0.39 - (f - 0.2) * 1.8, 0.13, 0.34 * sin((f - 0.2) * 11 + 0.5 * sin(u * TAU * 6)) * S(0.2, 0.32, f)]; };
    const pos = (i) => { const f = i / (n - 1), a = a0 - f * (TAU - 0.34), k = S(0, 1, open * 1.5 - 0.5 * f), c = [roll + R * cos(a), cy + R * sin(a), 0], g = flat(f, i); return [lerp(c[0], g[0], k), lerp(c[1], g[1], k), g[2] * k]; };
    seg.forEach((s, i) => s.position.set(...pos((i + 1.6) * (n - 1) / (n + 0.6))));
    const p = pos(0), q = pos(2.5); h.H.position.set(...p); const ang = Math.atan2(p[1] - q[1], p[0] - q[0]), tau = ((ang % TAU) + TAU + PI) % TAU - PI;
    h.H.quaternion.setFromEuler(new THREE.Euler(0, 0, ang)).slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.35 + 0.4 * sin(u * TAU * 8), 0.2 * sin(u * TAU * 11))), S(0.2, 0.9, open)); h.H.scale.setScalar(1.15);
    const out = S(0.5, 1, open); show(h.tg, out * (1 + 0.25 * sin(u * TAU * 30))); h.tg.scale.z = max(0.001, out); h.eyes.forEach((e, i) => { e.scale.y = min(blink(u, 0.14, 0.4), 1 - 0.45 * out * (0.5 + 0.5 * sin(u * TAU * 10 + i * PI))); });
    show(stars, settle(0.77, 0.82, u) * S(0.77, 0.79, u) * (1 - S(0.86, 0.91, u))); stars.position.set(p[0], p[1] + 0.42, 0); stars.rotation.y = u * TAU * 7;
  } };
}
// ---- 10. two snakes, each holding the other's tail, along the gallery ----------------------------------------------
function twins() {
  const G = new THREE.Group(), R = 0.66, cy = R + 0.15, n = 26;
  for (let i = -6; i <= 6; i++) bx(G, i % 2 ? '#4a4f78' : '#666ca0', 0.22, 0.09, 0.6, i * 0.22, -0.05, 0);
  for (let i = -3; i <= 3; i++) rod(G, '#8d97b8', [i * 0.45, 0, -0.42], [i * 0.45, 0.5, -0.42], 0.025); rod(G, '#8d97b8', [-1.4, 0.5, -0.42], [1.4, 0.5, -0.42], 0.03);
  const two = [['#3fbf5a', '#f7e27a'], ['#e0489a', '#8fe8ff']].map(([c1, c2]) => ({ seg: chain(G, n, c1, c2, 0.135), h: snakeHead(G, c1) }));
  const shadow = ball(G, '#1d2140', 0.5, 0, 0.0, 0, 1.15, 0.02, 0.5); away(shadow, true);
  return { G, tick(u) {
    const x = 0.56 * sin(u * TAU), a0 = -x / R; shadow.position.x = x;
    two.forEach((t, k) => { const base = a0 + k * PI; const pos = (a) => { const squash = 0.05 * cos(u * TAU * 2) ** 2 * sin(a) , r = R; return [x + r * cos(a) * (1 + 0.04 * sin(u * TAU * 4)), cy + r * sin(a) * (1 - 0.04 * sin(u * TAU * 4)), 0]; };
      t.seg.forEach((s, i) => { const f = (i + 1.5) / (n + 0.5), p = pos(base - f * (PI - 0.27)); p[2] = 0.035 * sin(u * TAU * 6 - f * 5 + k * PI) * sin(PI * f); s.position.set(...p); });
      const p = pos(base); t.h.H.position.set(...p); t.h.H.rotation.z = base + PI / 2 + 0.08 * sin(u * TAU * 8 + k * 2); t.h.H.scale.setScalar(1.2); t.h.tg.visible = false; t.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.2 + k * 0.13, 0.7 + k * 0.09); }); });
  } };
}
// ---- 11. long haul giraffe -----------------------------------------------------------------------------------------
function giraffe() {
  const G = new THREE.Group(), tan = '#f0b23e', spot = '#9a5320', cream = '#fbe2ac';
  const B = grp(G, -0.55, 0, 0); const trunk = grp(B, 0, 0.92, 0); ball(trunk, tan, 0.3, 0, 0, 0, 1.45, 0.95, 0.85); ball(trunk, tan, 0.23, 0.24, 0.07, 0, 1, 1.05, 0.95);
  for (const s of [-1, 1]) for (const [x, y, r] of [[-0.24, 0.05, 0.11], [0.0, -0.08, 0.1], [0.02, 0.14, 0.085], [0.25, -0.04, 0.095]]) ball(trunk, spot, r, x, y, s * (0.232 - Math.abs(x) * 0.07), 1.1, 1, 0.3);
  for (const s of [-1, 1]) for (const [x, i] of [[-0.3, 0], [0.28, 1]]) { rod(B, tan, [x, 0.9, s * 0.15], [x + (i ? 0.05 : -0.05), 0.09, s * 0.19], 0.085, 0.045); ball(B, '#5a3418', 0.068, x + (i ? 0.06 : -0.04), 0.055, s * 0.19, 1.1, 0.8, 1); ball(B, spot, 0.05, x, 0.62, s * 0.2, 1, 1.4, 0.7); }
  const tail = grp(trunk, -0.42, 0.04, 0); tube(tail, tan, [[0, 0, 0], [-0.12, -0.12, 0], [-0.14, -0.38, 0]], 0.035); ball(tail, '#5a3418', 0.075, -0.14, -0.42, 0, 0.9, 1.4, 0.9);
  const N = 36, rad = (i) => 0.13 - 0.045 * i / (N - 1), neck = Array.from({ length: N }, (_, i) => own(ball(G, tan, rad(i), 0, 0, 0))), patches = [], mane = [];
  const at0 = (i) => i / (N - 1);
  for (const i of [5, 11, 18, 25, 30]) for (const s of [-1, 1]) patches.push([ball(G, spot, 0.055 - i * 0.0007, 0, 0, 0, 1, 1.1, 0.45), i, s]);
  for (let i = 3; i < N - 3; i += 3) mane.push([ball(G, '#7a3c18', 0.05, 0, 0, 0), i]);
  const H = grp(G); ball(H, tan, 0.19, 0.02, 0, 0, 1.15, 0.95, 0.95); ball(H, cream, 0.13, 0.22, -0.05, 0, 1.3, 0.9, 1); for (const s of [-1, 1]) ball(H, '#5a3418', 0.028, 0.37, -0.01, s * 0.06);
  const horns = [-1, 1].map((s) => { const g = grp(H, -0.03, 0.14, s * 0.08); rod(g, tan, [0, 0, 0], [-0.02, 0.17, s * 0.02], 0.033); ball(g, '#4a2a12', 0.055, -0.02, 0.19, s * 0.02); return g; });
  const ears = [-1, 1].map((s) => { const g = grp(H, -0.1, 0.08, s * 0.14); ball(g, tan, 0.08, -0.04, 0.01, s * 0.08, 0.8, 0.6, 1.7); return g; });
  const eyes = [-1, 1].map((s) => eye(H, 0.1, 0.07, s * 0.165, 0.068));
  const jaw = grp(H, 0.12, -0.11, 0); ball(jaw, cream, 0.085, 0.1, -0.01, 0, 1.6, 0.55, 1);
  // a tree with four bunches of leaves on bare branches: each bite takes one whole bunch
  const tree = grp(G, 1.68, 0, -0.2); rod(tree, '#6b4a3a', [0, 0, 0], [0, 1.6, 0], 0.09, 0.055);
  const AT = [[1.2, 1.93], [1.18, 1.47], [1.5, 2.1], [1.5, 1.66]];
  const leaves = AT.map(([x, y], i) => { rod(G, '#6b4a3a', [1.68, y - 0.22, -0.2], [x + 0.03, y, -0.13], 0.035, 0.022); const g = grp(G, x, y, 0); for (const [a, b, c, r] of [[0, 0, 0, 0.15], [-0.08, 0.06, 0.07, 0.09], [0.08, 0.04, -0.05, 0.09], [0, -0.07, 0.06, 0.08]]) ball(g, i % 2 ? '#3faa6a' : '#57c47c', r, a, b, c); away(g, true); return g; });
  const tick = grp(G); away(tick, true); const disc = add(tick, new THREE.CylinderGeometry(0.19, 0.19, 0.06, 24), '#ffffff'); disc.rotation.x = PI / 2; rod(tick, '#1f9e4a', [-0.11, 0.01, 0.05], [-0.03, -0.08, 0.05], 0.035); rod(tick, '#1f9e4a', [-0.04, -0.08, 0.05], [0.12, 0.1, 0.05], 0.035);
  const T = [0.1, 0.19, 0.28, 0.37], LEN = 0.37, tanC = new THREE.Color(tan), lumpC = new THREE.Color('#9fd25a');
  return { G, tick(u) {
    const eating = win(0.02, 0.43, u, 0.07), happy = win(0.66, 0.84, u, 0.05);
    const gulp = T.reduce((v, t) => max(v, hump(t - 0.01, t + 0.06, u)), 0), arrive = T.reduce((v, t) => v + hump(t + LEN - 0.02, t + LEN + 0.05, u), 0);
    const br = sin(u * TAU * 4); trunk.scale.set(1 + 0.05 * arrive, 1 + 0.02 * br + 0.14 * arrive, 1 + 0.015 * br + 0.1 * arrive);
    // head goes to each bunch in turn
    const hxy = [0, 1].map((k) => kf(u, [0.0, [0.25, 1.98][k]], [0.02, [0.25, 1.98][k]], ...T.flatMap((t, i) => [[t - 0.01, AT[i][k] - (k ? -0.03 : 0.36)], [t + 0.015, AT[i][k] - (k ? -0.03 : 0.36)]]), [0.48, [0.3, 1.98][k]], [1, [0.25, 1.98][k]]));
    const hx = hxy[0], hy = hxy[1] + 0.02 * sin(u * TAU * 4) + 0.1 * happy + 0.09 * hump(0.7, 0.76, u);
    const a = [-0.27, 1.0], c = [hx - 0.1, hy - 0.04], mid = [lerp(a[0], c[0], 0.45) - 0.08 + 0.12 * eating, lerp(a[1], c[1], 0.55) + 0.12 * eating];
    const at = (f) => [0, 1].map((k) => (1 - f) * (1 - f) * a[k] + 2 * f * (1 - f) * mid[k] + f * f * c[k]);
    // each mouthful is a bulge INSIDE the neck, sliding down
    const bulge = (f) => T.reduce((v, t) => { if (u < t || u > t + LEN + 0.03) return v; const p = 1 - (u - t) / LEN; return max(v, max(0, 1 - ((f - p) / 0.058) ** 2) * S(t, t + 0.04, u)); }, 0);
    neck.forEach((s, i) => { const b = bulge(at0(i)); s.position.set(...at(at0(i)), 0); s.scale.setScalar(1 + 0.9 * b); s.material.color.lerpColors(tanC, lumpC, b * 0.4); });
    patches.forEach(([p, i, s]) => { const q = at(at0(i)), r = rad(i) * (1 + 0.9 * bulge(at0(i))); p.position.set(q[0] + 0.02, q[1], s * r * 0.86); });
    mane.forEach(([p, i]) => { const q = at(at0(i)), o = at(at0(i + 1)), dx = o[0] - q[0], dy = o[1] - q[1], l = Math.hypot(dx, dy), r = rad(i) * (1 + 0.9 * bulge(at0(i))); p.position.set(q[0] - dy / l * r, q[1] + dx / l * r, 0); });
    H.position.set(hx, hy, 0); H.rotation.set(0.2 * happy * sin(u * TAU * 9), -0.3 * happy, 0.12 * gulp - 0.08 * eating + 0.04 * sin(u * TAU * 4 - 0.8) + 0.3 * hump(0.6, 0.68, u));
    jaw.rotation.z = -0.5 * gulp - 0.12 * win(0.4, 0.48, u) * (0.5 + 0.5 * sin(u * TAU * 22));
    horns.forEach((g, i) => { g.rotation.z = 0.12 * sin(u * TAU * 4 - 1.6 + i); }); ears.forEach((g, i) => { g.rotation.x = (i ? -1 : 1) * (0.1 + 0.12 * sin(u * TAU * 4 - 1.2) - 0.45 * happy); });
    eyes.forEach((e) => { e.scale.y = min(blink(u, 0.55, 0.92), 1 - 0.7 * happy); }); tail.rotation.x = 0.45 * sin(u * TAU * 3) + 0.4 * happy * sin(u * TAU * 14);
    // the leaves: into the mouth at each bite; they grow back at the end
    leaves.forEach((g, i) => { const t = T[i], eat = S(t, t + 0.035, u), grow = S(0.85 + 0.02 * i, 0.93 + 0.02 * i, u), [x, y] = AT[i];
      g.position.set(lerp(x, x - 0.05, eat * (1 - grow)), y, 0); show(g, u < 0.84 ? 1 - eat : grow); });
    // word comes back from the far end, up to its eyes
    const r = S(0.48, 0.64, u), inn = S(0.77, 0.83, u), q = at(S(0, 1, r));
    tick.position.set(lerp(q[0] - 0.16, hx - 0.02, r * r), lerp(q[1] - 0.05, hy + 0.43, r * r) - 0.25 * inn, 0.34 * (1 - inn)); show(tick, settle(0.47, 0.52, u) * S(0.47, 0.49, u) * (1 - inn) * (1 + 0.25 * hump(0.64, 0.7, u)));
  } };
}
// ---- 12. web worker bee --------------------------------------------------------------------------------------------
function bee() {
  const G = new THREE.Group(), gold = '#ffc22e', dk = '#2a2030'; G.rotation.y = 0.4;
  // the page: text that keeps scrolling however busy the bee is, and a tray out in front
  const W2 = grp(G, 1.17, 0, -0.05); bx(W2, '#e8edf5', 0.84, 1.1, 0.09, 0, 0.85, 0); bx(W2, '#3f6fd8', 0.84, 0.17, 0.11, 0, 1.32, 0); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(W2, c, 0.035, -0.32 + i * 0.1, 1.32, 0.07); for (const s of [-1, 1]) rod(W2, '#59648c', [s * 0.28, 0, 0], [s * 0.28, 0.32, 0], 0.045);
  const lines = Array.from({ length: 4 }, (_, i) => bx(W2, '#59648c', i % 2 ? 0.46 : 0.62, 0.07, 0.02, i % 2 ? -0.08 : 0, 0.8, 0.055));
  const tray = grp(G, 0.5, 0.24, 0.32); bx(tray, '#8d97b8', 0.52, 0.05, 0.3, 0, 0, 0); for (const z of [-0.15, 0.15]) bx(tray, '#aab4d8', 0.52, 0.11, 0.03, 0, 0.05, z); bx(tray, '#aab4d8', 0.03, 0.11, 0.3, -0.26, 0.05, 0); rod(tray, '#59648c', [0.2, 0, 0], [0.55, 0.06, -0.33], 0.035);
  const tk = grp(W2, 0, 0.84, 0.1); away(tk, true); const disc = add(tk, new THREE.CylinderGeometry(0.29, 0.29, 0.04, 28), '#3fbf5a'); disc.rotation.x = PI / 2; rod(tk, '#ffffff', [-0.16, 0.0, 0.04], [-0.05, -0.12, 0.04], 0.048); rod(tk, '#ffffff', [-0.06, -0.12, 0.04], [0.17, 0.14, 0.04], 0.048);
  // the comb: three full cells and two empty ones for the bee to fill, out where they can be seen
  const comb = grp(G, -1.08, 0, -0.05); rod(comb, '#6b4a3a', [-0.27, 0, -0.08], [-0.27, 1.95, -0.08], 0.05); rod(comb, '#6b4a3a', [-0.3, 1.93, -0.08], [0.1, 1.93, -0.08], 0.045);
  const hex = (x, y, c, r, z, d) => { const m2 = add(comb, new THREE.CylinderGeometry(r, r, d, 6), c, x, y, z); m2.rotation.x = PI / 2; return m2; };
  for (const [x, y] of [[-0.19, 1.62], [-0.19, 1.14], [-0.19, 0.66]]) { hex(x, y, '#e8a020', 0.27, 0, 0.12); hex(x, y, '#ffd85a', 0.18, 0.05, 0.05); }
  const cells = [[0.23, 1.38], [0.23, 0.9]].map(([x, y]) => { hex(x, y, '#e8a020', 0.27, 0, 0.12); hex(x, y, '#3a2410', 0.205, 0.05, 0.04); const f = grp(comb, x, y, 0.085); const h = add(f, new THREE.CylinderGeometry(0.2, 0.2, 0.03, 6), '#ffd83a'); h.rotation.x = PI / 2; ball(f, '#fff6c0', 0.05, -0.06, 0.06, 0.025, 1, 1, 0.4); return f; });
  const Bz = grp(G); const B = grp(Bz); Bz.scale.setScalar(0.82);
  const abd = grp(B, -0.14, -0.02, 0); ball(abd, gold, 0.23, -0.14, 0, 0, 1.25, 1, 1); for (const [x, r] of [[-0.06, 0.232], [-0.24, 0.212]]) { const t = add(abd, new THREE.TorusGeometry(r, 0.042, 8, 24), dk, x, 0, 0); t.rotation.y = PI / 2; } const sting = cone(abd, dk, 0.05, 0.13, -0.46, 0, 0); sting.rotation.z = PI / 2;
  ball(B, '#c98a2a', 0.19, 0, 0.02, 0);
  const hd = grp(B, 0.24, 0.07, 0); ball(hd, gold, 0.17, 0, 0, 0); const eyes = [-1, 1].map((s) => { const e = grp(hd, 0.08, 0.04, s * 0.13); ball(e, dk, 0.095, 0, 0, 0, 0.9, 1.15, 0.8); ball(e, '#ffffff', 0.032, 0.05, 0.045, s * 0.06); return e; });
  const ants = [-1, 1].map((s) => { const g = grp(hd, 0.03, 0.14, s * 0.07); tube(g, dk, [[0, 0, 0], [0.06, 0.16, s * 0.04], [0.18, 0.19, s * 0.07]], 0.018); ball(g, dk, 0.035, 0.18, 0.19, s * 0.07); return g; });
  const wings = []; for (const s of [-1, 1]) for (const [x, k] of [[0.03, 1], [-0.1, 0.7]]) { const g = grp(B, x, 0.15, s * 0.08); ball(g, '#cfeffa', 0.17 * k, -0.08 * k, 0.17 * k, s * 0.05, 0.7, 1.35, 0.14); wings.push([g, s, k]); }
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.1, 0.02, 0.13]) { const g = grp(B, x, -0.12, s * 0.1); tube(g, dk, [[0, 0, 0], [0.02, -0.12, s * 0.07], [0.07, -0.19, s * 0.06]], 0.022); legs.push(g); }
  const drop = grp(G); away(drop, true); ball(drop, '#ffd83a', 0.12, 0, 0, 0); ball(drop, '#fff6c0', 0.035, -0.04, 0.05, 0.09);
  const note = grp(G); away(note, true); bx(note, '#fbf7e8', 0.38, 0.25, 0.04, 0, 0, 0); rod(note, '#e8415e', [-0.18, 0.11, 0.025], [0, -0.01, 0.025], 0.018); rod(note, '#e8415e', [0.18, 0.11, 0.025], [0, -0.01, 0.025], 0.018); ball(note, '#e8415e', 0.045, 0, -0.02, 0.03, 1, 1, 0.5);
  // where the bee is: home, first cell, second cell, above the tray
  const HOME = [-0.2, 1.15], C1 = [-0.36, 1.42], C2 = [-0.36, 0.94], TR = [0.3, 0.82];
  const way = [[0.04, HOME], [0.12, C1], [0.24, C1], [0.33, C2], [0.45, C2], [0.53, HOME], [0.65, TR], [0.73, TR], [0.86, HOME]];
  return { G, tick(u) {
    const x = kf(u, ...way.map(([t, p]) => [t, p[0]])), y = kf(u, ...way.map(([t, p]) => [t, p[1]]));
    Bz.position.set(x, y + 0.14 * hump(0.53, 0.65, u) + 0.12 * hump(0.73, 0.86, u) + 0.03 * sin(u * TAU * 12), 0.28);
    const face = S(0.48, 0.54, u) * (1 - S(0.72, 0.78, u)); Bz.rotation.y = lerp(-PI - 0.0, 0, face); // facing the comb, or the page
    const work = win(0.13, 0.23, u, 0.03) + win(0.34, 0.44, u, 0.03);
    B.rotation.z = 0.06 * sin(u * TAU * 12 - 1) - 0.12 * work + 0.05 * work * sin(u * TAU * 30) - 0.15 * hump(0.53, 0.65, u); abd.rotation.z = 0.16 * sin(u * TAU * 12 - 2);
    hd.rotation.z = -0.1 * work * (1 + sin(u * TAU * 30)); eyes.forEach((e) => { e.scale.y = blink(u, 0.09, 0.77, 0.93); });
    wings.forEach(([g, s, k]) => { g.rotation.x = s * (0.55 + 0.5 * sin(u * TAU * 56 - (k < 1 ? 0.9 : 0))); g.rotation.z = 0.15 * sin(u * TAU * 56 + 1); });
    ants.forEach((g, i) => { g.rotation.z = 0.2 * sin(u * TAU * 12 - 2 - i * 0.4); }); legs.forEach((g, i) => { g.rotation.z = 0.2 * sin(u * TAU * 12 - 2.4 - (i % 3) * 0.7) + 0.35 * work * sin(u * TAU * 30 + i); });
    G.updateMatrixWorld(true);
    // a drop of honey each time, carried to the cell and pressed in
    const first = u < 0.27, push = first ? S(0.13, 0.19, u) : S(0.34, 0.4, u), born = first ? S(0.01, 0.06, u) : S(0.27, 0.31, u), gone = first ? S(0.17, 0.2, u) : S(0.38, 0.41, u);
    const nose = G.worldToLocal(B.localToWorld(new THREE.Vector3(0.5, -0.1, 0))), cell = new THREE.Vector3(-1.08 + 0.23, first ? 1.38 : 0.9, 0.1);
    drop.position.lerpVectors(nose, cell, push); show(drop, born * (1 - gone));
    cells.forEach((c, i) => { const t = i ? 0.385 : 0.175, k = S(t, t + 0.07, u) * (1 - S(0.9, 0.98, u)); c.scale.set(max(0.001, settle(t, t + 0.09, u) * (k > 0 ? 1 : 0) * (1 - S(0.9, 0.98, u))), max(0.001, k), 1); c.position.y = (i ? 0.9 : 1.38) - 0.17 * (1 - k); c.visible = k > 0.01; });
    // the letter: out of the full comb, to the tray; the page takes it in and shows a tick
    const held = G.worldToLocal(B.localToWorld(new THREE.Vector3(0.22, -0.34, 0))), let1 = S(0.65, 0.71, u), take = S(0.75, 0.81, u);
    const inTray = new THREE.Vector3(0.52, 0.4, 0.32), inPage = new THREE.Vector3(1.17, 0.55, -0.05);
    note.position.lerpVectors(held, inTray, let1); note.position.lerp(inPage, take); note.rotation.y = -0.4 * (1 - take) * (1 - let1); note.rotation.z = -0.1 * hump(0.7, 0.76, u);
    show(note, settle(0.48, 0.53, u) * S(0.48, 0.5, u) * (1 - S(0.79, 0.805, u)));
    tray.position.y = 0.24 - 0.04 * hump(0.7, 0.75, u);
    W2.position.y = 0.05 * hump(0.79, 0.87, u);
    show(tk, settle(0.79, 0.85, u) * S(0.79, 0.81, u) * (1 - S(0.93, 0.99, u)));
    lines.forEach((l, i) => { const p = (i / 4 + u * 4) % 1; l.position.y = 0.45 + 0.72 * p; l.scale.x = max(0.001, S(0, 0.15, p) * (1 - S(0.85, 1, p))); });
  } };
}
sketch('mayfly-internet', mayfly, 1.4, 0.85, 0, 8);
sketch('possum-internet', possumNat, 1.42, 0.72, 0, 9);
sketch('possum-userspace', possumZombie, 1.58, 0.76, 0, 9);
sketch('marmot-internet', marmot, 1.2, 0.62, 0, 8);
sketch('fetch-dog-browser', retriever, 1.6, 0.64, 0, 8);
sketch('fetch-dog-uarch', eager, 1.7, 0.62, 0, 9);
sketch('fetch-dog-kernel-arch', pup, 1.3, 0.65, 0, 7);
sketch('angler-browser', angler, 1.34, 1.02, 0, 7);
sketch('hoop-snake-browser', hoop, 1.12, 0.8, 0, 8);
sketch('hoop-snake-runtime', twins, 1.18, 0.75, 0, 6);
sketch('giraffe-internet', giraffe, 1.55, 1.12, 0, 8);
sketch('bee-browser', bee, 1.38, 0.92, 0, 8);
