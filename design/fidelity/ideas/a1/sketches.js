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
  const G = new THREE.Group(), body = '#e8b83c', dk = '#7a5418', grey = new THREE.Color('#8b8796'), K = 0.66;
  const F = grp(G), fly = grp(F), skin = [];
  const paint = (mesh, col) => { own(mesh); skin.push([mesh, new THREE.Color(col)]); return mesh; };
  // a mayfly's shape: small head, humped chest, a SLIM abdomen curving up, three very long thread tails, tall sail wings
  paint(ball(fly, body, 0.17, 0, 0.01, 0, 1.15, 1.05, 0.9), body);
  const hd = grp(fly, 0.23, 0.05, 0); paint(ball(hd, body, 0.13, 0, 0, 0), body); const eyes = [-1, 1].map((s) => eye(hd, 0.06, 0.05, s * 0.1, 0.085));
  const AB = (t) => [-0.14 - 0.52 * t, -0.03 + 0.27 * t * t];
  for (let i = 0; i < 12; i++) { const t = i / 11, c = i % 3 === 2 ? dk : body; paint(ball(fly, c, 0.11 - 0.055 * t, ...AB(t), 0), c); }
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.04, 0.12]) { const g = grp(fly, x, -0.1, s * 0.07); tube(g, dk, [[0, 0, 0], [0.09, -0.13, s * 0.07], [0.2, -0.2, s * 0.06]], 0.018); legs.push(g); }
  const shape = new THREE.Shape(); shape.moveTo(0.12, 0); shape.quadraticCurveTo(0.14, 0.55, -0.1, 0.92); shape.quadraticCurveTo(-0.3, 0.7, -0.46, 0.3); shape.quadraticCurveTo(-0.34, 0.08, -0.12, 0); shape.lineTo(0.12, 0);
  const wings = [-1, 1].map((s) => { const w = grp(fly, 0.02, 0.12, s * 0.06); paint(add(w, new THREE.ShapeGeometry(shape), '#cdeef8'), '#cdeef8'); for (const e of [[-0.1, 0.86], [-0.3, 0.6], [-0.4, 0.3]]) rod(w, '#4a93b8', [0, 0, s * 0.006], [e[0], e[1], s * 0.006], 0.012); return { w, s }; });
  // three long tails, each ending in one bright bead: the hops it has left
  const tip = AB(1), END = [[-1.28, 0.2, 0], [-1.15, 0.47, -0.12], [-1.15, -0.07, 0.12]], cols = ['#ffd83a', '#e0508c', '#ff7a3c'];
  const tails = END.map(([x, y, z]) => { const g = grp(fly, tip[0], tip[1], 0), dx = x - tip[0], dy = y - tip[1]; tube(g, dk, [[0, 0, 0], [dx * 0.4, dy * 0.2, z * 0.4], [dx * 0.75, dy * 0.7, z * 0.8], [dx, dy, z]], 0.023); return g; });
  const beads = END.map((e, i) => ball(G, cols[i], 0.11, 0, 0, 0));
  const RX = [-0.8, -0.02, 0.76], RY = 1.0, green = new THREE.Color('#57d6a0'), white = new THREE.Color('#ffffff');
  const rings = RX.map((x) => { const g = grp(G, x, 0, 0); rod(g, '#8d97b8', [0, 0, 0], [0, RY - 0.54, 0], 0.045); bx(g, '#59648c', 0.22, 0.07, 0.4, 0, 0.035, 0); const h = grp(g, 0, RY, 0); const t = own(add(h, new THREE.TorusGeometry(0.56, 0.038, 8, 36), '#57d6a0')); t.rotation.y = PI / 2; return { h, t }; });
  const SN = [0.22, 0.4, 0.58], at = (k) => RX[k] - K * END[k][0];
  const X = (u) => kf(u, [0.06, -1.0], [0.11, -0.9], [SN[0], at(0)], [0.28, at(0) + 0.12], [SN[1], at(1)], [0.46, at(1) + 0.1], [SN[2], at(2)], [0.66, at(2) + 0.04]);
  const pa = puffBall(G, 9, '#d9d4e0', '#b4aec6', 0.13), pb = puffBall(G, 9, '#ffffff', '#cfeffa', 0.15);
  return { G, tick(u) {
    const old = u < 0.9, die = old ? S(0.62, 0.7, u) : 0, born = old ? 1 : S(0.925, 0.98, u);
    const flap = TAU * 30 * u, x = old ? X(u) : -1.0, y = 0.82 + 0.04 * sin(u * TAU * 6) - 0.14 * die;
    const vis = old ? 1 - S(0.71, 0.76, u) : born; F.position.set(x, y, 0); F.visible = vis > 0.004; F.scale.setScalar(max(0.001, K * vis)); fly.rotation.z = 0.04 * sin(u * TAU * 6 + 1.4) - 0.25 * die;
    skin.forEach(([o, c]) => o.material.color.copy(c).lerp(grey, die));
    wings.forEach(({ w, s }) => { w.rotation.x = s * (0.3 + 0.3 * sin(flap) * (1 - die)); });
    legs.forEach((l, i) => { l.rotation.z = 0.18 * sin(u * TAU * 6 - 0.8 + i * 0.3); }); eyes.forEach((e) => { e.scale.y = min(blink(u, 0.3, 0.5), 1 - 0.8 * die); });
    tails.forEach((g, i) => { g.rotation.z = 0.035 * sin(u * TAU * 6 - 2 - i); });
    G.updateMatrixWorld(true);
    beads.forEach((b, k) => { const t = SN[k], L = old ? S(t, t + 0.1, u) : 0, sc = max(0.001, K * vis), g = tails[k];
      const on = (xx, yy) => [xx + K * END[k][0], yy + K * END[k][1], K * END[k][2]];
      if (L > 0) { const fade = 1 - S(0.83 + 0.02 * k, 0.9 + 0.02 * k, u), p = on(X(t), 0.82); b.position.set(lerp(p[0], RX[k] - 0.2, L), lerp(p[1], 0.1, L * L) + 0.14 * sin(PI * L), p[2]); b.scale.setScalar(max(0.001, K * fade)); b.visible = fade > 0.01; }
      else { const dx = END[k][0] - tip[0], dy = END[k][1] - tip[1]; b.position.copy(G.worldToLocal(g.localToWorld(new THREE.Vector3(dx, dy, END[k][2])))); b.scale.setScalar(sc); b.visible = vis > 0.004; }
      away(b, L > 0.02); });
    rings.forEach((r, k) => { const z = hump(SN[k] - 0.025, SN[k] + 0.075, u); r.t.material.color.lerpColors(green, white, z); r.h.scale.set(1, 1 - 0.06 * z, 1 - 0.06 * z); });
    pa.set(at(2) - 0.04, 0.74, hump(0.7, 0.85, u), 0.08 + 0.18 * S(0.7, 0.85, u)); pb.set(-1.05, 0.92, hump(0.9, 0.99, u), 0.08 + 0.3 * S(0.9, 0.99, u));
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
  const G = new THREE.Group(), grey = '#8e8a9c', PIV = 0.25, K = 0.7, PK = 1.6, LX = 0.95; G.rotation.y = 0.3;
  // the little one: on its back, paws up, a note on its belly
  const little = () => {
    const Z = grp(G, LX, 0, 0.1), Zs = grp(Z), R = grp(Zs, 0, PIV, 0), B = grp(R, 0, -PIV, 0), belly = grp(B, 0, 0.25, 0); ball(belly, grey, 0.32, 0, 0, 0, 1.4, 0.75, 1); ball(belly, '#d9d4e0', 0.25, 0, 0.11, 0, 1.35, 0.55, 0.95);
    const paws = []; for (const s of [-1, 1]) for (const x of [-0.22, 0.2]) { const g = grp(B, x, 0.4, s * 0.19); rod(g, grey, [0, 0, 0], [x > 0 ? 0.04 : -0.04, 0.34, s * 0.04], 0.075, 0.05); ball(g, '#f08ca8', 0.08, x > 0 ? 0.04 : -0.04, 0.36, s * 0.04, 1, 0.8, 1); paws.push(g); }
    const tail = grp(B, -0.4, 0.2, 0); pinkTail(tail, [[0, 0, 0], [-0.24, -0.06, 0.1], [-0.36, 0.02, -0.04]]);
    const h = possumHead(B, 0.54, 0.32, 0.04, 1.25);
    const lids = [-1, 1].map((s) => rod(h.H, INK, [0.17, 0.07, s * 0.31], [0.33, 0.06, s * 0.3], 0.028));
    const tongue = grp(h.H, 0.35, -0.13, 0.05); ball(tongue, '#f0607a', 0.075, 0.02, -0.07, 0.01, 0.8, 1.5, 0.7);
    return { Z, Zs, R, belly, paws, tail, h, lids, tongue };
  };
  const A = little(), N = little();
  const ticket = () => { const t = grp(G); bx(t, '#ffe9a8', 0.3, 0.36, 0.05, 0, -0.21, 0); for (const y of [-0.14, -0.22, -0.3]) bx(t, '#7a5418', 0.19, 0.035, 0.07, 0, y, 0); rod(t, '#e8415e', [0, 0.02, 0], [0, -0.05, 0], 0.016); away(t, true); return t; };
  const tag = ticket(), tag2 = ticket();
  // the parent: twice the size, in a blue apron
  const P = grp(G), Ps = grp(P); Ps.scale.setScalar(PK); const pb = grp(Ps); ball(pb, grey, 0.24, 0, 0.57, 0, 1, 1.35, 1);
  const plegs = [-1, 1].map((s) => { const g = grp(Ps, 0, 0.4, s * 0.12); rod(g, grey, [0, 0, 0], [0.03, -0.35, 0.01 * s], 0.085, 0.06); ball(g, '#f08ca8', 0.065, 0.08, -0.355, 0.01 * s, 1.5, 0.7, 1); return g; });
  const arms = [-1, 1].map((s) => { const g = grp(pb, 0.06, 0.68, s * 0.21); rod(g, grey, [0, 0, 0], [0.3, -0.1, -s * 0.04], 0.06, 0.042); ball(g, '#f08ca8', 0.06, 0.31, -0.105, -s * 0.04); return g; });
  const ph = possumHead(pb, 0.04, 1.06, 0, 1.0); ball(pb, '#3f8fe0', 0.2, 0.095, 0.47, 0, 0.82, 1.2, 1.17); bx(pb, '#3f8fe0', 0.07, 0.24, 0.17, 0.21, 0.67, 0); rod(pb, '#3f8fe0', [0.2, 0.78, 0], [0.04, 0.9, 0.12], 0.025); rod(pb, '#3f8fe0', [0.2, 0.78, 0], [0.04, 0.9, -0.12], 0.025);
  const ptail = grp(pb, -0.14, 0.36, 0); pinkTail(ptail, [[0, 0, 0], [-0.22, -0.22, 0], [-0.2, 0.0, 0]]);
  // a tree trunk to come from behind
  const tr = grp(G, -1.26, 0, 0.0); add(tr, new THREE.CylinderGeometry(0.55, 0.6, 2.24, 16), '#6b4a3a', 0, 1.12, 0); add(tr, new THREE.CylinderGeometry(0.47, 0.47, 0.03, 16), '#c08a50', 0, 2.25, 0); for (const [x, z] of [[-0.2, 0.56], [0.22, 0.55]]) bx(tr, '#4a3226', 0.06, 0.8, 0.06, x, 0.9 + x, z);
  const puff = puffBall(G, 10, '#ffffff', '#d9d4e0', 0.14), stars = puffBall(G, 9, '#ffe14a', '#ff7ab0', 0.075), dust = puffBall(G, 8, '#c9b8a0', '#a8957c', 0.09);
  const poseLittle = (q, { up, u, dead, peek, crouch }) => { // up: 0 flat on its back, 1 the right way up
    q.R.rotation.x = PI * up; q.R.position.y = lerp(PIV, 0.56, up);
    q.h.H.position.y = lerp(0.32, -0.02, up); q.h.H.rotation.set(-PI * up - 0.2 * (1 - up), -0.5 * (1 - up), 0.28 * (1 - up));
    q.Zs.scale.set(K * (1 + 0.16 * crouch), K * (1 - 0.22 * crouch), K);
    const br = sin(u * TAU * 4); q.belly.scale.set(1, 1 + 0.02 * br, 1 + 0.015 * br);
    q.lids.forEach((l, i) => { const open = i ? max(peek, 1 - dead) : 1 - dead, big = 1 + 0.75 * (i ? peek : 0); q.h.eyes[i].scale.set(big, max(0.06, open * big), big); l.position.y = 0.065 + 0.075 * open; l.visible = open < 0.97; l.scale.x = l.scale.z = max(0.05, 1 - open); });
    show(q.tongue, dead); away(q.tongue, dead < 0.99);
    q.paws.forEach((p, i) => { p.rotation.z = 0.02 * br + up * 0.3 * (i % 2 ? 1 : -1); p.rotation.x = 0.02 * sin(u * TAU * 4 + i * 1.6); });
    q.tail.rotation.y = 0.1 * sin(u * TAU * 3);
  };
  return { G, tick(u) {
    // it lies stiff and peeks; the parent takes the note; it springs up and bursts where it was; a new one drops into the same place
    const peek = win(0.08, 0.17, u, 0.02) + win(0.24, 0.33, u, 0.02) + win(0.4, 0.5, u, 0.02);
    const crouch = hump(0.48, 0.55, u), jump = S(0.53, 0.62, u), wake = S(0.47, 0.51, u);
    poseLittle(A, { up: S(0.53, 0.6, u), u, dead: 1 - wake, peek: min(1, peek), crouch });
    A.Z.position.set(LX, 0.8 * sin(jump * PI / 2), 0.1); show(A.Z, u < 0.82 ? 1 - S(0.66, 0.69, u) : 0);
    // the new one: falls flat on its back into the empty spot, its own note on its belly
    const fall = S(0.855, 0.925, u), land = hump(0.92, 0.965, u);
    poseLittle(N, { up: 0, u, dead: 1, peek: 0, crouch: land }); N.Z.position.set(LX, 1.55 * (1 - fall * fall), 0.1); show(N.Z, S(0.83, 0.87, u));
    // the parent
    const come = S(0.14, 0.34, u), leave = S(0.8, 0.945, u), there = come * (1 - leave), step = S(0.46, 0.51, u) * (1 - leave);
    const moving = min(1, 6 * (come * (1 - come) + leave * (1 - leave)));
    P.position.set(kf(there, [0, -1.64], [0.6, 0.06], [1, 0.02]) - 0.14 * step, -0.34 * (1 - S(0, 0.3, there)) + 0.07 * Math.abs(sin((come + leave) * PI * 3)) * moving, kf(there, [0, -1.22], [0.55, -1.08], [1, 0.22]));
    P.rotation.y = kf(u, [0.18, 1.5], [0.24, 0.2], [0.31, -0.3], [0.79, -0.3], [0.83, PI / 2], [0.88, PI / 2], [0.91, PI], [0.945, PI], [0.985, 1.5]);
    plegs.forEach((l, i) => { l.rotation.z = 0.5 * sin((come + leave) * PI * 6 + i * PI) * moving; });
    pb.rotation.z = -0.3 * win(0.34, 0.47, u, 0.05) + 0.02 * sin(u * TAU * 4 + 2); ptail.rotation.x = 0.3 * sin(u * TAU * 3 + 1);
    ph.eyes.forEach((e) => { e.scale.y = blink(u, 0.28, 0.77) * (1 + 0.35 * win(0.56, 0.74, u, 0.03)); }); ph.H.rotation.set(0, -0.35, kf(u, [0.33, 0], [0.38, -0.3], [0.44, -0.3], [0.5, 0.1], [0.56, 0.1], [0.62, -0.05], [0.68, -0.3], [0.73, 0]));
    const reach = kf(u, [0.33, 0], [0.38, 1], [0.43, 1], [0.48, 2], [0.8, 2], [0.85, 0.4], [0.94, 0]);
    arms.forEach((a, i) => { a.rotation.z = -0.9 + 0.75 * min(1, reach) + 0.95 * max(0, reach - 1) + 0.03 * sin(u * TAU * 4 + i); });
    G.updateMatrixWorld(true);
    const hand = G.worldToLocal(arms[1].localToWorld(new THREE.Vector3(0.33, -0.08, 0.03)));
    const onBelly = (q) => G.worldToLocal(q.paws[3].localToWorld(new THREE.Vector3(0.04, 0.34, 0.14)));
    const rest = new THREE.Vector3(LX + 0.04, 0.6, 0.34), take = S(0.39, 0.44, u);
    if (u < 0.44) { tag.position.lerpVectors(u < 0.39 ? rest : rest, hand, take); tag.position.y += 0.16 * sin(PI * take); }
    else if (u < 0.955) tag.position.copy(hand);
    else tag.position.copy(rest);
    tag.rotation.z = 0.05 * sin(u * TAU * 3); show(tag, 1);
    tag2.position.copy(rest).y += 1.55 * (1 - fall * fall); show(tag2, u > 0.955 ? 0 : S(0.83, 0.87, u));
    puff.set(LX + 0.02, 1.08, hump(0.645, 0.775, u), 0.14 + 0.36 * S(0.645, 0.765, u)); stars.set(LX + 0.02, 1.1, hump(0.655, 0.805, u), 0.22 + 0.55 * S(0.655, 0.8, u));
    dust.set(LX, 0.46, 0.8 * hump(0.915, 0.995, u), 0.25 + 0.18 * S(0.915, 0.995, u));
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
const DIG = { 1: [[0, 0, 0.06, 0.24], [-0.04, 0.09, 0.08, 0.06], [0, -0.13, 0.18, 0.05]], 2: [[0, 0.12, 0.2, 0.055], [0.075, 0.062, 0.055, 0.09], [0, 0.0, 0.2, 0.055], [-0.075, -0.062, 0.055, 0.09], [0, -0.12, 0.2, 0.055]] };
const numbered = (p, n) => { const g = grp(p); bx(g, '#f6f6ff', 0.46, 0.56, 0.05, 0, 0, 0); bx(g, '#3f6fd8', 0.46, 0.1, 0.07, 0, 0.235, 0); for (const z of [-1, 1]) for (const [x, y, w, h] of DIG[n]) bx(g, INK, w * 1.15, h * 1.15, 0.02, x * 1.15, y * 1.15 - 0.05, z * 0.035); return g; };
function retriever() {
  const G = new THREE.Group(), skin = '#f2c49a', shirt = '#3f8f8a', pants = '#3a3f66'; G.rotation.y = 0.45;
  const d = dog({ len: 0.72, girth: 0.28, leg: 0.3 }); G.add(d.D); d.D.scale.setScalar(0.82);
  const HOME = -0.5, AT = -1.02, BIN = 0.32, SEAT = 1.0, DOOR = 1.74;
  // the reader: sits on a stool reading page 1, later gets up and walks out
  const stool = grp(G, SEAT + 0.04, 0, -0.05); rod(stool, '#59648c', [0, 0, 0], [0, 0.4, 0], 0.06); bx(stool, '#59648c', 0.34, 0.06, 0.34, 0, 0.03, 0); add(stool, new THREE.CylinderGeometry(0.2, 0.2, 0.07, 12), '#8a4b26', 0, 0.42, 0);
  away(stool, true);
  const R = grp(G), hips = grp(R);
  const legs = [-1, 1].map((s) => { const th = grp(hips, 0, 0, s * 0.11); rod(th, pants, [0, 0, 0], [0, -0.32, 0], 0.075); const sh = grp(th, 0, -0.32, 0); ball(sh, pants, 0.07, 0, 0, 0); rod(sh, pants, [0, 0, 0], [0, -0.38, 0], 0.065); ball(sh, INK, 0.085, -0.05, -0.39, 0, 1.4, 0.7, 1); return { th, sh }; });
  const torso = grp(hips, 0, 0.02, 0); rod(torso, shirt, [0, 0, 0], [0, 0.46, 0], 0.17, 0.15); ball(torso, shirt, 0.16, 0, 0.45, 0); ball(torso, pants, 0.165, 0, 0, 0);
  const head = grp(torso, -0.02, 0.74, 0); ball(head, skin, 0.2, 0, 0, 0); ball(head, '#5a3418', 0.21, 0.05, 0.05, 0, 1, 1, 1.04); ball(head, skin, 0.05, -0.2, -0.02, 0); const reyes = [-1, 1].map((s) => { ball(head, skin, 0.05, -0.15, 0.02, s * 0.1); return ball(head, INK, 0.035, -0.19, 0.03, s * 0.09); });
  const arms = [-1, 1].map((s) => { const a = grp(torso, 0, 0.4, s * 0.18); tube(a, shirt, [[0, 0, 0], [-0.1, -0.2, s * 0.03], [-0.3, -0.1, -s * 0.03]], 0.055); ball(a, skin, 0.06, -0.32, -0.09, -s * 0.03); return a; });
  const p1 = numbered(torso, 1); p1.scale.setScalar(0.9);
  // the door the reader leaves by (the reader goes behind it)
  const door = grp(G, DOOR, 0, 0.3); bx(door, '#8a5a3a', 0.66, 2.05, 0.08, 0, 1.025, 0); for (const y of [0.55, 1.45]) bx(door, '#6b4a3a', 0.44, 0.66, 0.11, 0, y, 0); ball(door, '#ffd24a', 0.055, -0.22, 1.0, 0.08); for (const x of [-0.37, 0.37]) bx(door, '#59648c', 0.09, 2.14, 0.14, x, 1.07, 0); bx(door, '#59648c', 0.83, 0.1, 0.14, 0, 2.12, 0);
  // where page 2 waits, and an open bin
  const rack = grp(G, -1.68, 0, 0); bx(rack, '#59648c', 0.52, 0.6, 0.24, 0, 0.3, 0); bx(rack, '#8d97b8', 0.56, 0.06, 0.28, 0, 0.6, 0);
  const bin = grp(G, BIN, 0, 0.06); add(bin, new THREE.CylinderGeometry(0.29, 0.24, 0.44, 20, 1, true), '#aab4d8', 0, 0.22, 0); add(bin, new THREE.CylinderGeometry(0.24, 0.24, 0.02, 20), '#3a3f66', 0, 0.02, 0); const rim = add(bin, new THREE.TorusGeometry(0.29, 0.03, 8, 28), '#59648c', 0, 0.46, 0); rim.position.y = 0.44; rim.rotation.x = PI / 2; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; rod(bin, '#59648c', [0.245 * cos(a), 0.04, 0.245 * sin(a)], [0.29 * cos(a), 0.43, 0.29 * sin(a)], 0.014); }
  const p2 = numbered(G, 2); p2.scale.setScalar(0.85); const nxt = numbered(G, 2); nxt.scale.setScalar(0.85);
  const bang = grp(G); away(bang, true); bx(bang, '#ffd83a', 0.09, 0.24, 0.09, 0, 0.11, 0); bx(bang, '#ffd83a', 0.09, 0.08, 0.09, 0, -0.1, 0);
  const rackPos = new THREE.Vector3(-1.68, 0.84, 0), V = () => new THREE.Vector3();
  return { G, tick(u) {
    // reading; the dog runs off unasked and brings page 2; the reader gets up and leaves; the dog drops page 2 in the bin
    const perk = win(0.06, 0.15, u, 0.03), out = S(0.11, 0.22, u), back = S(0.29, 0.41, u);
    const x = HOME + (AT - HOME) * out * (1 - back), run = min(1, 5 * max(out * (1 - out), back * (1 - back)));
    const sit = kf(u, [0.07, 1], [0.11, 0], [0.4, 0], [0.45, 1]), sad = S(0.62, 0.68, u) * (1 - S(0.9, 0.96, u));
    const turn = kf(u, [0.09, 0], [0.13, PI], [0.27, PI], [0.31, TAU]);
    d.D.position.set(x, 0.14 * Math.abs(sin((out + back) * PI * 3)) * run, 0.02); d.D.rotation.y = turn;
    const moving = max(run, hump(0.09, 0.13, u), hump(0.27, 0.31, u));
    d.gait((out + back) * 2.6, 0.75, moving);
    const nod = hump(0.715, 0.81, u);
    d.B.position.y = 0.468 - 0.11 * sit - 0.07 * hump(0.06, 0.11, u) - 0.03 * sad + 0.01 * sin(u * TAU * 8) * (1 - moving); d.B.rotation.z = 0.36 * sit - 0.1 * run * sin((out + back) * PI * 6) + 0.1 * nod;
    d.legs.forEach((l) => { if (l.f < 0) { l.g.rotation.z = lerp(l.g.rotation.z, 1.4, sit); l.g.position.y = lerp(l.g.position.y, 0.13, sit); } l.g.position.z = l.z * (l.f < 0 ? 1 + 0.6 * sit : 1); });
    const happy = win(0.42, 0.53, u);
    d.tail.rotation.x = 0.8 * sin(u * TAU * 22) * happy + 0.2 * sin(u * TAU * 8) * (1 - sad); d.tail.rotation.z = -0.45 * sit + 0.85 * sad;
    d.h.ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * (0.08 + 0.7 * perk + 0.6 * run); e.rotation.z = -0.6 * sad; });
    const peer = S(0.82, 0.86, u) * (1 - S(0.9, 0.94, u));
    d.h.H.rotation.z = 0.12 * happy + 0.2 * perk - 0.25 * sad * (1 - nod) + 0.6 * nod - 0.7 * peer + 0.03 * sin(u * TAU * 8);
    d.h.eyes.forEach((e) => { e.scale.y = min(blink(u, 0.04, 0.47, 0.95), 1 - 0.45 * sad * (1 - peer)); }); d.h.tongue.scale.set(1, max(0.02, happy) * (1 + 0.3 * sin(u * TAU * 26)), 1); d.h.tongue.visible = happy > 0.05;
    // the reader: stand up, turn, walk out; comes back at the very end
    const up = S(0.5, 0.55, u) * (1 - S(0.965, 0.998, u)), go = S(0.56, 0.69, u), ret = S(0.905, 0.975, u), gone = go * (1 - ret);
    const face = S(0.53, 0.58, u) * (1 - S(0.96, 0.995, u));
    const wk = min(1, 6 * max(go * (1 - go), ret * (1 - ret)));
    R.position.set(lerp(SEAT, DOOR - 0.12, gone), 0.035 * Math.abs(sin((go + ret) * PI * 4)) * wk, lerp(-0.05, -0.42, up));
    R.rotation.y = face * (PI + 0.25) - (ret > 0 ? PI * 0.25 * hump(0.87, 0.97, u) * 0 : 0); hips.position.y = lerp(0.5, 0.79, up);
    legs.forEach((l, i) => { const sw = 0.55 * sin((go + ret) * PI * 4 + i * PI) * wk; l.th.rotation.z = lerp(-PI / 2, 0, up) - sw; l.sh.rotation.z = lerp(PI / 2, 0, up) + max(0, sw) * 0.3; });
    arms.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.z = 1.05 * up + 0.4 * sin((go + ret) * PI * 4 + i * PI) * wk * (i ? 0 : 1); a.rotation.x = -s * 0.12 * up; });
    p1.position.set(lerp(-0.36, 0.02, up), lerp(0.36, 0.06, up), lerp(0.14, 0.27, up)); p1.rotation.y = lerp(-0.35, 0, up);
    head.rotation.z = lerp(0.14, -0.05, up); head.rotation.y = 0.14 * sin(u * TAU * 5) * (1 - up); reyes.forEach((e) => { e.scale.y = blink(u, 0.2, 0.44, 0.98); });
    bang.position.set(d.D.position.x + 0.15, 1.5, 0); show(bang, win(0.065, 0.14, u, 0.025));
    G.updateMatrixWorld(true); const jaw = G.worldToLocal(d.h.H.localToWorld(new THREE.Vector3(0.55, -0.2, 0)));
    // it holds page 2 up by the bottom edge; when the reader has gone it flicks it high, and the page falls into the bin
    const grab = S(0.245, 0.285, u), toss = S(0.73, 0.795, u), fall = S(0.79, 0.895, u);
    const held = jaw.clone().add(V().set(0.04 * Math.cos(turn), 0.17, 0)), high = V().set(BIN, 1.5, 0.06), inBin = V().set(BIN, 0.17, 0.06);
    if (u < 0.73) { p2.position.lerpVectors(rackPos, held, grab); p2.position.y += 0.2 * sin(PI * grab) + 0.06 * win(0.45, 0.55, u, 0.03); p2.rotation.set(0, turn * grab, 0.06 * sin(u * TAU * 10) * run); p2.scale.setScalar(0.85); }
    else if (u < 0.79) { p2.position.lerpVectors(held, high, toss); p2.rotation.set(0, 0, -TAU * toss); p2.scale.setScalar(0.85); }
    else { p2.position.lerpVectors(high, inBin, fall * fall); p2.rotation.set(0, 0, 0.25 * sin(PI * 2 * fall)); p2.scale.setScalar(0.85 * (1 - 0.3 * S(0.6, 0.95, fall))); }
    away(p2, u < 0.29 || u > 0.725); p2.visible = u < 0.897;
    nxt.position.set(-1.68, lerp(0.3, 0.84, S(0.91, 0.99, u)), 0); nxt.visible = u > 0.9;
  } };
}
// ---- 6. eager dog (guesses the throw) ------------------------------------------------------------------------------
function eager() {
  const G = new THREE.Group(), wood = '#6b4a3a', wood2 = '#8a6248', skin = '#f2c49a'; G.rotation.y = 0.55;
  const plank = (ax, az, cx, cz) => { const n = 6, a = Math.atan2(cz - az, cx - ax), L = Math.hypot(cx - ax, cz - az); for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, p = bx(G, i % 2 ? wood : wood2, L / n * 0.9, 0.08, 0.55, ax + (cx - ax) * f, -0.041 - (cz < 0 ? 0.001 : cz > 0 ? 0.002 : 0), az + (cz - az) * f); p.rotation.y = -a; } };
  plank(-1.8, 0, -0.2, 0); plank(-0.3, 0, 1.08, 1.45); plank(-0.3, 0, 2.0, -1.3);
  const d = dog({ len: 0.62, girth: 0.17, leg: 0.42, waist: true, fluff: false, head: 1 }); G.add(d.D); d.D.scale.setScalar(0.95);
  const M = grp(G, -1.45, 0, -0.08); for (const s of [-1, 1]) { rod(M, '#3a3f66', [0, 0.6, s * 0.1], [s * 0.03, 0.04, s * 0.13], 0.085, 0.065); ball(M, INK, 0.085, s * 0.03 + 0.05, 0.05, s * 0.13, 1.4, 0.7, 1); }
  const tor = grp(M, 0, 0.58, 0); rod(tor, '#c8504a', [0, 0, 0], [0, 0.5, 0], 0.16, 0.18); ball(tor, '#c8504a', 0.18, 0, 0.5, 0);
  const hd = grp(tor, 0.02, 0.82, 0); ball(hd, skin, 0.19, 0, 0, 0); ball(hd, '#3a2418', 0.2, -0.05, 0.06, 0); for (const s of [-1, 1]) ball(hd, INK, 0.033, 0.18, 0.02, s * 0.08);
  rod(tor, '#c8504a', [0, 0.46, -0.18], [0.05, 0.05, -0.24], 0.055); ball(tor, skin, 0.06, 0.05, 0.03, -0.24);
  const arm = grp(tor, 0, 0.47, 0.2); rod(arm, '#c8504a', [0, 0, 0], [0.45, 0, 0], 0.065, 0.05); const fist = ball(arm, skin, 0.085, 0.49, 0, 0);
  const stick = grp(G); rod(stick, '#f2bc66', [-0.4, 0, 0], [0.4, 0, 0], 0.065); rod(stick, '#f2bc66', [0.14, 0, 0], [0.28, 0.2, 0], 0.04); away(stick, true);
  const FORK = [-0.3, 0], at = (f, s) => [FORK[0] + (s > 0 ? 1.2 : 2.2) * f, FORK[1] + (s > 0 ? 1.3 : -1.2) * f], ang = Math.atan2(1.3, 1.2), angB = Math.atan2(1.2, 2.2);
  const prints = Array.from({ length: 9 }, (_, i) => { const f = 0.09 + i * 0.09, q = at(f, 1), g = grp(G, q[0] + (i % 2 ? -0.09 : 0.09), 0.012, q[1] + (i % 2 ? 0.08 : -0.08)); away(g, true); g.rotation.y = -ang; ball(g, '#5ef2ff', 0.085, 0, 0, 0, 1.2, 0.2, 1); for (const s of [-1, 0, 1]) ball(g, '#5ef2ff', 0.032, 0.12 - Math.abs(s) * 0.02, 0, s * 0.06, 1, 0.3, 1); return { g, f }; });
  const bang = grp(G); away(bang, true); bx(bang, '#ffd83a', 0.11, 0.3, 0.11, 0, 0.13, 0); bx(bang, '#ffd83a', 0.11, 0.1, 0.11, 0, -0.13, 0);
  const dust = puffBall(G, 8, '#d9c7a8', '#b9a284', 0.08);
  const end = at(0.88, 1), there = at(0.75, -1), mid = at(0.35, -1);
  const PX = [[0.08, -0.1], [0.22, end[0]], [0.62, end[0]], [0.7, FORK[0]], [0.76, there[0]], [0.8, there[0]], [0.855, mid[0]], [0.9, -0.1]];
  const PZ = [[0.08, 0], [0.22, end[1]], [0.62, end[1]], [0.7, FORK[1]], [0.76, there[1]], [0.8, there[1]], [0.855, mid[1]], [0.9, 0]];
  return { G, tick(u) {
    const x = kf(u, ...PX), z = kf(u, ...PZ);
    const runs = [[0.08, 0.22], [0.62, 0.7], [0.7, 0.76], [0.8, 0.855], [0.855, 0.9]], moving = runs.reduce((v, [a, b]) => { const k = S(a, b, u); return max(v, min(1, 6 * k * (1 - k))); }, 0);
    const turning = max(hump(0.585, 0.635, u), hump(0.68, 0.72, u), hump(0.785, 0.815, u), hump(0.93, 0.99, u));
    const dist = runs.reduce((v, [a, b]) => v + 1.6 * S(a, b, u), 0);
    const crouch = hump(0.03, 0.1, u), sit = S(0.23, 0.28, u) * (1 - S(0.57, 0.61, u));
    d.D.position.set(x, 0.14 * Math.abs(sin(dist * PI * 1.5)) * moving + 0.08 * turning, z);
    d.D.rotation.y = kf(u, [0.07, 0], [0.11, -ang], [0.2, -ang], [0.265, -PI - 0.3], [0.59, -PI - 0.3], [0.635, -PI - ang + TAU * 0], [0.68, -PI - ang], [0.72, -TAU + angB], [0.785, -TAU + angB], [0.815, -PI + angB], [0.84, -PI + angB], [0.88, -PI], [0.93, -PI], [0.99, -TAU]);
    d.gait(dist + turning * 0.5, 0.75, max(moving, turning));
    d.legs.forEach((l) => { if (l.f < 0) { l.g.rotation.z = lerp(l.g.rotation.z, 1.45, sit); l.g.position.y = lerp(l.g.position.y, 0.1, sit); l.g.position.z = l.z * (1 + 0.7 * sit); } else l.g.rotation.z -= 0.4 * crouch; });
    const stoop = win(0.755, 0.815, u, 0.022);
    d.B.position.y = 0.522 - 0.11 * crouch - 0.2 * sit - 0.06 * stoop + 0.012 * sin(u * TAU * 9) * (1 - moving); d.B.rotation.z = 0.55 * sit - 0.22 * crouch - 0.07 * moving - 0.32 * stoop;
    d.h.ears.forEach((e, i) => { e.rotation.z = -0.9 * moving; e.rotation.x = (i ? -1 : 1) * (0.06 + 0.25 * moving + 0.55 * win(0.53, 0.61, u, 0.02)); });
    // the double take: a quick look back, away again, then a long hard stare at where the stick really is
    d.h.H.rotation.y = kf(u, [0.475, 0], [0.5, -2.3], [0.515, -0.2], [0.53, -0.2], [0.555, -2.5], [0.59, -2.5], [0.62, 0]);
    d.h.H.rotation.z = 0.22 * sit * (1 - S(0.47, 0.5, u)) - 0.55 * stoop + 0.05 * sin(u * TAU * 3);
    d.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.06, 0.34, 0.97) * (1 + 0.5 * win(0.54, 0.62, u, 0.02)); });
    d.tail.rotation.x = 0.7 * sin(u * TAU * 22) * sit * (1 - S(0.48, 0.52, u)) + 0.25 * sin(u * TAU * 12) * (1 - moving); d.tail.rotation.z = -0.3 * sit;
    const tg = win(0.23, 0.47, u, 0.03) + win(0.93, 1.0, u, 0.03); d.h.tongue.visible = tg > 0.03; d.h.tongue.scale.set(min(1, tg), max(0.001, min(1, tg)), 1);
    // arm: a long wind-up held high, the whip, later takes the stick back and lifts it
    arm.rotation.z = kf(u, [0.05, -0.15], [0.19, 1.9], [0.345, 2.0], [0.385, 0.3], [0.48, 0.0], [0.56, -0.5], [0.87, -0.5], [0.905, -0.1], [0.93, -0.15]);
    tor.rotation.z = kf(u, [0.05, 0], [0.2, 0.3], [0.345, 0.36], [0.39, -0.28], [0.5, 0], [0.87, 0], [0.905, -0.2], [0.95, 0]);
    hd.rotation.y = kf(u, [0.45, 0], [0.5, -0.0]);
    G.updateMatrixWorld(true); const hand = G.worldToLocal(fist.getWorldPosition(new THREE.Vector3())); const jaw = G.worldToLocal(d.h.H.localToWorld(new THREE.Vector3(0.46, -0.17, 0)));
    const L = at(0.94, -1), land = new THREE.Vector3(L[0], 0.08, L[1]), th = S(0.37, 0.47, u), pick = S(0.775, 0.8, u), give = S(0.908, 0.93, u);
    const carry = -0.6 + 0;
    if (u < 0.37) { stick.position.copy(hand); stick.rotation.set(0, 0, arm.rotation.z + 0.5); }
    else if (u < 0.775) { stick.position.lerpVectors(hand, land, th); stick.position.y += 0.9 * sin(PI * th); stick.rotation.set(0, -0.3 * th, (1 - th) * 3.5 - th * TAU); }
    else if (u < 0.908) { stick.position.lerpVectors(land, jaw, pick); stick.rotation.set(0, lerp(-0.3, carry, pick), 0.12 * pick); }
    else { stick.position.lerpVectors(jaw, hand, give); stick.rotation.set(0, lerp(carry, 0, give), lerp(0.12, arm.rotation.z + 0.5, give)); }
    const dk = hump(0.465, 0.54, u); dust.set(land.x, 0.45, dk, 0.15 + 0.22 * S(0.465, 0.54, u)); dust.g.position.z = land.z;
    bang.position.set(x + 0.05, 1.55, z); show(bang, win(0.545, 0.62, u, 0.02));
    prints.forEach((p) => { const born = 0.1 + 0.11 * (p.f / 0.88); show(p.g, settle(born, born + 0.035, u) * S(born, born + 0.012, u) * (1 - S(0.92, 0.99, u))); });
  } };
}
// ---- 7. spinlock pup -----------------------------------------------------------------------------------------------
function pup() {
  const G = new THREE.Group(), fur = '#e8a84a', brown = '#8a4b26', cream = '#f6d9a0', LEN = 0.52, TH = 2.5, RC = LEN / TH + 0.06;
  // a pup whose whole body can bend round into a C: a spine of balls, the head on one end, the tail on the other
  const spin = grp(G, -0.6, 0, 0), D = grp(spin);
  const body = Array.from({ length: 11 }, (_, i) => ball(D, fur, 0.19 - 0.02 * Math.abs(i - 5) / 5, 0, 0, 0));
  const tailB = Array.from({ length: 16 }, (_, i) => ball(D, i > 11 ? cream : i > 8 ? brown : fur, i > 11 ? 0.085 : 0.065, 0, 0, 0));
  const h = dogHead(D, 0, 0, 0, 1.12);
  const legs = [[0.85, 1], [0.85, -1], [0.15, 1], [0.15, -1]].map(([s, side]) => { const g = grp(D); rod(g, fur, [0, 0.03, 0], [0.02, -0.2, 0], 0.085, 0.07); ball(g, cream, 0.085, 0.05, -0.2, 0, 1.3, 0.75, 1); return { g, s, side, ph: (s > 0.5 ? 1 : -1) * side > 0 ? 0 : PI }; });
  // the blur it becomes: a thick ring of fur at body height
  const ring = grp(G, -0.6, 0.37, 0); away(ring, true); const rr = grp(ring); ring.rotation.x = 0.5;
  const arc = (c, r, tube_, from, len, y = 0) => { const a = add(rr, new THREE.TorusGeometry(r, tube_, 10, 30, len), c, 0, y, 0); a.rotation.set(PI / 2, 0, from); return a; };
  arc(fur, 0.52, 0.095, 0, TAU); arc(brown, 0.52, 0.102, 0.4, 0.9); arc(brown, 0.52, 0.102, 3.4, 0.6); arc(cream, 0.52, 0.1, 2.2, 0.45); arc(brown, 0.69, 0.026, 1.0, 1.5, 0.08); arc(cream, 0.7, 0.026, 4.0, 1.3, -0.08);
  const bn = grp(G); rod(bn, '#fbf5e2', [-0.2, 0, 0], [0.2, 0, 0], 0.06); for (const s of [-1, 1]) for (const t of [-1, 1]) ball(bn, '#fbf5e2', 0.08, s * 0.21, t * 0.06, 0); away(bn, true);
  const dock = grp(G, 1.05, 0, 0); bx(dock, '#59648c', 0.55, 0.3, 0.45, 0, 0.15, 0);
  const cage = grp(dock); away(cage, true); for (const x of [-0.27, -0.09, 0.09, 0.27]) for (const z of [-0.18, 0.18]) rod(cage, '#aab4d8', [x, 0.3, z], [x, 0.72, z], 0.018); bx(cage, '#59648c', 0.6, 0.07, 0.45, 0, 0.73, 0); const lamp = own(ball(cage, '#ff4a5e', 0.11, 0, 0.85, 0));
  const stars = grp(G); away(stars, true); const st = [0, 1, 2].map(() => { const g = grp(stars); for (let i = 0; i < 5; i++) { const q = grp(g); q.rotation.z = i / 5 * TAU; cone(q, '#ffe14a', 0.04, 0.12, 0, 0.08, 0); } ball(g, '#ffe14a', 0.05, 0, 0, 0); return g; });
  const dust = puffBall(G, 8, '#d9c7a8', '#b9a284', 0.08);
  const red = new THREE.Color('#ff4a5e'), green = new THREE.Color('#57e08a');
  const speed = (u) => S(0.17, 0.42, u) * (1 - S(0.5, 0.63, u)), sum = [0]; for (let i = 1; i <= 1000; i++) sum.push(sum[i - 1] + speed(i / 1000));
  const angle = (u) => { const i = min(999, floor(u * 1000)); return TAU * 6 * lerp(sum[i], sum[i + 1], u * 1000 - i) / sum[1000]; };
  // where the spine is at s (0 rear .. 1 front) when bent by k; the middle of the bend sits on the turning axis
  const spine = (s, k) => { const th = max(1e-3, TH * k), a = th * (s - 0.5); return { x: sin(a) / th * LEN, z: (1 - cos(a)) / th * LEN - RC * k, a }; };
  return { G, tick(u) {
    const sp = speed(u), a = angle(u), blur = S(0.55, 0.92, sp);
    const look = S(0.08, 0.13, u) * (1 - S(0.19, 0.24, u));                   // head turned back over its shoulder
    const chase = S(0.18, 0.25, u) * (1 - S(0.57, 0.64, u)), k = max(chase, 0.4 * look);
    const lift = S(0.5, 0.57, u) * (1 - S(0.86, 0.93, u));
    cage.position.y = 0.86 * lift; lamp.material.color.lerpColors(red, green, S(0.47, 0.51, u) * (1 - S(0.9, 0.94, u)));
    const go = S(0.72, 0.775, u), turn = S(0.8, 0.84, u), ret = S(0.82, 0.89, u), face = S(0.945, 0.99, u);
    const x = -0.6 + 0.78 * go - 0.78 * ret, moving = min(1, 5 * max(go * (1 - go), ret * (1 - ret), turn * (1 - turn), face * (1 - face)));
    const dizzy = S(0.61, 0.65, u) * (1 - S(0.69, 0.73, u)), sway = dizzy * sin(u * TAU * 22);
    spin.position.set(x, 0.07 * Math.abs(sin((go + ret) * PI * 4)) * moving, 0); spin.rotation.y = a + PI * turn + PI * face; spin.rotation.z = 0.12 * sway;
    const body_ = max(0.001, 1 - 0.85 * blur), Y = 0.37, br = 0.008 * sin(u * TAU * 8);
    body.forEach((o, i) => { const p = spine(i / 10, k); o.position.set(p.x, Y + br, p.z); o.scale.setScalar(body_); o.visible = blur < 0.97; });
    const rear = spine(0, k);
    const wag = (1 - chase) * (1 - look) * 0.35 * sin(u * TAU * 14);
    let tx = rear.x - 0.1, ty = Y + 0.06, tz = rear.z, dirA = rear.a;
    tailB.forEach((o, i) => { const t = (i + 1) / 16; dirA -= k * 2.1 / 16 ; const step = 0.038; tx -= cos(dirA) * step; tz -= sin(dirA) * step - wag * step * t; ty += step * (1.15 - 1.4 * t) * (1 - chase) + step * 0.15 * chase; o.position.set(tx, ty, tz); o.scale.setScalar(body_); o.visible = blur < 0.97; });
    const front = spine(1, k);
    // head: out in front; turned back to look; or nose to the tail while chasing
    const hx = front.x + 0.16 * cos(front.a), hz = front.z + 0.16 * sin(front.a);
    h.H.position.set(hx - 0.1 * look, Y + 0.27 - 0.1 * chase * (1 - blur) - 0.14 * blur + 0.02 * sin(u * TAU * 9), hz + 0.14 * look);
    if (blur > 0) { const p = spine(1, 1); h.H.position.x = lerp(h.H.position.x, 0.02, blur); h.H.position.z = lerp(h.H.position.z, p.z + 0.02 - 0.02, blur); h.H.position.z = lerp(h.H.position.z, -0.52, blur); }
    h.H.scale.setScalar(1.12 - 0.34 * blur);
    h.H.rotation.set(0.25 * sway, -front.a - 1.1 * chase * (1 - blur) - 2.75 * look * (1 - chase) + 0.5 * sway, -0.2 * chase * (1 - blur) + 0.1 * look);
    h.ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * (0.9 * sp + 0.3 * moving * (0.5 + 0.5 * sin(u * TAU * 22))); });
    h.eyes.forEach((e) => { e.scale.y = blink(u, 0.05, 0.775, 0.99) * (1 - 0.65 * dizzy); });
    h.tongue.scale.set(1, 1 + 0.5 * dizzy + 0.3 * sin(u * TAU * 20), 1);
    legs.forEach((l, i) => { const p = spine(l.s, k); l.g.position.set(p.x - sin(p.a) * l.side * 0.12, 0.24, p.z + cos(p.a) * l.side * 0.12); l.g.rotation.set(l.side * -0.35 * dizzy, -p.a, 0.75 * sp * sin(a * 2 + l.ph) + 0.7 * moving * sin((go + ret) * PI * 6 + (turn + face) * PI * 2 + l.ph)); l.g.scale.setScalar(body_); l.g.visible = blur < 0.97; });
    show(ring, blur); rr.rotation.y = a * 1.3;
    for (const o of [...body, ...tailB, ...legs.map((l) => l.g), h.H]) away(o, blur > 0.02);
    st.forEach((g, i) => { const q = u * TAU * 9 + i * TAU / 3; g.position.set(x + 0.1 + 0.36 * cos(q), 1.14 + 0.03 * sin(q * 2), 0.3 * sin(q)); g.rotation.z = q; }); show(stars, 1); st.forEach((g) => show(g, dizzy));
    dust.set(-0.6, 0.6, hump(0.55, 0.66, u), 0.3 + 0.22 * S(0.55, 0.66, u));
    G.updateMatrixWorld(true); const jaws = G.worldToLocal(h.H.localToWorld(new THREE.Vector3(0.42, -0.15, 0))), seat = new THREE.Vector3(1.05, 0.44, 0);
    const grab = S(0.775, 0.8, u); bn.position.lerpVectors(seat, jaws, grab); bn.rotation.y = lerp(0, PI / 2 + spin.rotation.y - a, grab); bn.scale.setScalar(max(0.001, 1 - 0.34 * S(0.905, 0.915, u) - 0.33 * S(0.925, 0.935, u) - 0.33 * S(0.945, 0.955, u)));
    bn.visible = true; h.H.rotation.z += -0.25 * (hump(0.895, 0.92, u) + hump(0.917, 0.94, u) + hump(0.937, 0.96, u));
    if (u > 0.957) { const q = S(0.957, 0.995, u); bn.position.set(1.05, lerp(0.14, 0.44, q), 0); bn.rotation.y = 0; bn.scale.setScalar(lerp(0.4, 1, q)); }
  } };
}
// ---- 8. phishing angler --------------------------------------------------------------------------------------------
function angler() {
  const G = new THREE.Group(), A = grp(G, -0.45, 0.95, 0), skin = '#4b2f73', belly = '#6a4596';
  const hemi = (p, c, r, top, sx, sy, sz) => { const o = add(p, new THREE.SphereGeometry(r, 24, 12, 0, TAU, top ? 0 : PI / 2, PI / 2), c); o.scale.set(sx, sy, sz); return o; };
  const Up = grp(A, -0.45, 0, 0); hemi(Up, skin, 0.6, 1, 1.05, 0.95, 0.85).position.x = 0.45;
  const Lo = grp(A, -0.45, 0, 0); hemi(Lo, belly, 0.6, 0, 1.12, 0.85, 0.86).position.x = 0.47;
  for (const [g, y] of [[Up, 0.005], [Lo, -0.005]]) { const q = add(g, new THREE.CircleGeometry(0.58, 24), '#160a1c', 0.45, y, 0); q.rotation.x = PI / 2; q.scale.set(1.04, 0.83, 1); }
  for (let i = -5; i <= 5; i++) { const a = i * 0.26, x = 0.45 + 0.6 * cos(a), z = 0.49 * sin(a), hh = i % 2 ? 0.2 : 0.13; cone(Up, '#fbf7e8', 0.045, hh, x, -hh / 2, z).rotation.x = PI; if (i < 5) { const b = a + 0.13; cone(Lo, '#fbf7e8', 0.045, hh + 0.03, 0.47 + 0.64 * cos(b), hh / 2, 0.49 * sin(b)); } }
  const eyes = [-1, 1].map((s) => { const e = grp(Up, 0.73, 0.32, s * 0.38); ball(e, '#d8ff6a', 0.135, 0, 0, 0); ball(e, INK, 0.065, 0.07, -0.01, s * 0.09); return e; }); [-1, 1].forEach((s) => rod(Up, skin, [0.59, 0.49, s * 0.4], [0.87, 0.4, s * 0.43], 0.045));
  const dors = Array.from({ length: 5 }, (_, i) => { const g = grp(Up, 0.36 - i * 0.14, 0.53 - i * i * 0.012, 0); rod(g, '#c85ad0', [0, -0.03, 0], [-0.15, 0.27 - i * 0.02, 0], 0.04, 0.012); return g; });
  const tail = grp(A, -0.5, 0, 0); ball(tail, skin, 0.22, -0.07, 0, 0, 1.4, 0.8, 0.6); const fin = grp(tail, -0.3, 0, 0); for (const y of [-0.3, -0.1, 0.1, 0.3]) rod(fin, '#c85ad0', [0, 0, 0], [-0.3, y, 0], 0.055, 0.02);
  const fins = [-1, 1].map((s) => { const f = grp(A, -0.1, -0.2, s * 0.46); for (const d of [-0.16, 0, 0.14]) rod(f, '#c85ad0', [0, 0, 0], [-0.28, d - 0.05, s * 0.14], 0.045, 0.015); return { f, s }; });
  // the lure: a big padlock, gold body, tall grey shackle, keyhole, facing us
  const stalk = grp(G), lure = grp(G), lk = grp(lure); lk.rotation.y = 0.55;
  bx(lk, '#ffc31e', 0.5, 0.4, 0.14, 0, -0.1, 0); bx(lk, '#ffe27a', 0.5, 0.06, 0.16, 0, 0.08, 0);
  for (const s of [-1, 1]) rod(lk, '#dfe6f8', [s * 0.15, 0.08, 0], [s * 0.15, 0.27, 0], 0.048); add(lk, new THREE.TorusGeometry(0.15, 0.048, 8, 20, PI), '#dfe6f8', 0, 0.27, 0);
  ball(lk, INK, 0.062, 0, -0.07, 0.07, 1, 1, 0.4); bx(lk, INK, 0.048, 0.13, 0.03, 0, -0.16, 0.074);
  const cur = grp(G); away(cur, true); const sp = new THREE.Shape(); sp.moveTo(0, 0); sp.lineTo(0, -0.36); sp.lineTo(0.09, -0.27); sp.lineTo(0.15, -0.4); sp.lineTo(0.22, -0.37); sp.lineTo(0.16, -0.24); sp.lineTo(0.27, -0.23); sp.lineTo(0, 0); add(cur, new THREE.ExtrudeGeometry(sp, { depth: 0.06, bevelEnabled: false }), '#ffffff');
  const click = grp(G); away(click, true); for (const an of [1.6, 2.5, 3.4]) rod(click, '#fff6c0', [0.1 * cos(an), 0.1 * sin(an), 0], [0.22 * cos(an), 0.22 * sin(an), 0], 0.025);
  const drops = Array.from({ length: 7 }, () => { const b = ball(G, '#8fe0ff', 0.055, 0, 0, 0); away(b, true); return b; });
  const HANG = [0.92, 1.3], P0 = new THREE.Vector3(1.4, 0.55, 0.22), BAIT = new THREE.Vector3(1.05, 1.17, 0.22);
  return { G, tick(u) {
    // the pointer goes to the padlock and clicks it; the fish gulps the pointer; chews; spits it back out
    const come = S(0.07, 0.27, u), tap = hump(0.29, 0.35, u) + hump(0.35, 0.41, u);
    const open = S(0.41, 0.49, u) * (1 - S(0.575, 0.61, u)), back = hump(0.41, 0.53, u), lunge = S(0.495, 0.575, u) * (1 - S(0.66, 0.76, u));
    const chew = hump(0.63, 0.675, u) + hump(0.68, 0.725, u), spit = S(0.755, 0.795, u) * (1 - S(0.87, 0.92, u)), gag = hump(0.72, 0.775, u);
    const y = 0.95 + 0.05 * sin(u * TAU * 3) + 0.14 * lunge; A.position.set(-0.45 - 0.14 * back + 0.92 * lunge - 0.12 * spit, y, 0); A.rotation.z = 0.04 * sin(u * TAU * 3 + 1) + 0.09 * back + 0.08 * spit; A.scale.set(1 + 0.05 * gag, 1 + 0.1 * gag, 1 + 0.08 * gag);
    Up.rotation.z = 0.06 + 0.46 * max(open, spit) + 0.14 * chew; Lo.rotation.z = -0.06 - 0.66 * max(open, spit) - 0.16 * chew;
    tail.rotation.y = 0.45 * sin(u * TAU * 6); fin.rotation.y = 0.4 * sin(u * TAU * 6 - 1); fins.forEach(({ f, s }) => { f.rotation.x = s * 0.4 * sin(u * TAU * 9 - 0.5); f.rotation.y = s * 0.15 * sin(u * TAU * 6 - 2); });
    dors.forEach((g, i) => { g.rotation.z = 0.14 * sin(u * TAU * 6 - 1.6 - i * 0.5) - 0.3 * lunge; });
    eyes.forEach((e) => { e.scale.y = blink(u, 0.2, 0.96) * (1 - 0.55 * win(0.61, 0.72, u, 0.03)) * (1 + 0.2 * spit); });
    const whisk = S(0.43, 0.53, u) * (1 - S(0.67, 0.8, u));
    const lx = HANG[0] + 0.38 * whisk, ly = HANG[1] + 0.02 * sin(u * TAU * 4) + 0.34 * whisk - 0.04 * tap; lure.position.set(lx, ly, 0); lure.rotation.z = 0.03 * sin(u * TAU * 4 - 1.2) - 0.1 * tap;
    G.updateMatrixWorld(true); const root = G.worldToLocal(Up.localToWorld(new THREE.Vector3(0.66, 0.5, 0))), top = G.worldToLocal(lk.localToWorld(new THREE.Vector3(0, 0.42, 0)));
    stalk.clear(); tube(stalk, '#c85ad0', [root.toArray(), [root.x + 0.05, root.y + 0.42, 0], [lx - 0.14, ly + 0.58, 0], top.toArray()], 0.028);
    const mouth = new THREE.Vector3(A.position.x + 0.14, A.position.y + 0.02, 0.05), caught = S(0.52, 0.585, u), out = S(0.775, 0.915, u);
    if (u < 0.52) { cur.position.lerpVectors(P0, BAIT, come); cur.position.x += 0.04 * tap; cur.position.y += 0.05 * tap; cur.rotation.z = 0; }
    else if (u < 0.775) { cur.position.lerpVectors(BAIT, mouth, caught); cur.rotation.z = 0.9 * caught; }
    else { cur.position.lerpVectors(mouth, P0, out); cur.position.y += 0.3 * sin(PI * out); cur.rotation.z = 0.9 * (1 - out) - TAU * out; }
    const size = 1.3 * (1 - 0.45 * caught * (1 - S(0.0, 0.3, out))); cur.scale.setScalar(size); cur.visible = !(u > 0.6 && u < 0.772);
    click.position.set(BAIT.x - 0.0, BAIT.y + 0.02, 0.3); show(click, win(0.29, 0.43, u, 0.03));
    drops.forEach((b, i) => { const t = 0.775 + i * 0.012, k = S(t, t + 0.12, u); b.position.set(lerp(-0.2, 0.55 + 0.13 * i, k), 0.93 + (0.25 + 0.09 * (i % 4)) * sin(PI * k) - 0.75 * k * k + 0.05 * (i % 3), 0.35); show(b, win(t, t + 0.13, u, 0.02)); });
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
  const B = grp(G, -1.0, 0, 0); const trunk = grp(B, 0, 0.92, 0); ball(trunk, tan, 0.3, 0, 0, 0, 1.45, 0.95, 0.85); ball(trunk, tan, 0.23, 0.24, 0.07, 0, 1, 1.05, 0.95);
  for (const s of [-1, 1]) for (const [x, y, r] of [[-0.24, 0.05, 0.11], [0.0, -0.08, 0.1], [0.02, 0.14, 0.085], [0.25, -0.04, 0.095]]) ball(trunk, spot, r, x, y, s * (0.232 - Math.abs(x) * 0.07), 1.1, 1, 0.3);
  for (const s of [-1, 1]) for (const [x, i] of [[-0.3, 0], [0.28, 1]]) { rod(B, tan, [x, 0.9, s * 0.15], [x + (i ? 0.05 : -0.05), 0.09, s * 0.19], 0.085, 0.045); ball(B, '#5a3418', 0.068, x + (i ? 0.06 : -0.04), 0.055, s * 0.19, 1.1, 0.8, 1); ball(B, spot, 0.05, x, 0.62, s * 0.2, 1, 1.4, 0.7); }
  const tail = grp(trunk, -0.42, 0.04, 0); tube(tail, tan, [[0, 0, 0], [-0.12, -0.12, 0], [-0.14, -0.38, 0]], 0.035); ball(tail, '#5a3418', 0.075, -0.14, -0.42, 0, 0.9, 1.4, 0.9);
  // a thin neck, so that each mouthful stands out on it by itself
  const N = 44, rad = (i) => 0.095 - 0.028 * i / (N - 1), neck = Array.from({ length: N }, (_, i) => ball(G, tan, rad(i), 0, 0, 0)), patches = [];
  for (const i of [5, 16, 27, 38]) for (const s of [-1, 1]) patches.push([ball(G, spot, 0.042, 0, 0, 0, 1, 1.1, 0.45), i, s]);
  const lumps = [0, 1, 2, 3].map(() => ball(G, '#8fd44a', 0.155, 0, 0, 0));
  const H = grp(G); ball(H, tan, 0.19, 0.02, 0, 0, 1.15, 0.95, 0.95); ball(H, cream, 0.13, 0.22, -0.05, 0, 1.3, 0.9, 1); for (const s of [-1, 1]) ball(H, '#5a3418', 0.028, 0.37, -0.01, s * 0.06);
  const horns = [-1, 1].map((s) => { const g = grp(H, -0.03, 0.14, s * 0.08); rod(g, tan, [0, 0, 0], [-0.02, 0.17, s * 0.02], 0.033); ball(g, '#4a2a12', 0.055, -0.02, 0.19, s * 0.02); return g; });
  const ears = [-1, 1].map((s) => { const g = grp(H, -0.1, 0.08, s * 0.14); ball(g, tan, 0.08, -0.04, 0.01, s * 0.08, 0.8, 0.6, 1.7); return g; });
  const eyes = [-1, 1].map((s) => eye(H, 0.1, 0.07, s * 0.165, 0.068));
  const jaw = grp(H, 0.12, -0.11, 0); ball(jaw, cream, 0.085, 0.1, -0.01, 0, 1.6, 0.55, 1);
  // four bunches of leaves, well apart: each snap takes one whole bunch
  rod(G, '#6b4a3a', [1.78, 0, -0.2], [1.78, 2.2, -0.2], 0.09, 0.05);
  const AT = [[1.18, 2.45], [1.6, 2.05], [1.02, 1.68], [1.52, 1.3]];
  const leaves = AT.map(([x, y], i) => { rod(G, '#6b4a3a', [1.78, y - 0.24, -0.2], [x + 0.02, y, -0.13], 0.032, 0.02); const g = grp(G, x, y, 0); for (const [a, b, c, r] of [[0, 0, 0, 0.14], [-0.09, 0.04, 0.06, 0.09], [0.09, 0.02, -0.05, 0.09], [0, -0.06, 0.06, 0.08]]) ball(g, '#8fd44a', r, a, b, c); away(g, true); return g; });
  const tick = grp(G); away(tick, true); const disc = add(tick, new THREE.CylinderGeometry(0.27, 0.27, 0.06, 28), '#ffffff'); disc.rotation.x = PI / 2; rod(tick, '#1f9e4a', [-0.16, 0.01, 0.05], [-0.045, -0.11, 0.05], 0.052); rod(tick, '#1f9e4a', [-0.055, -0.11, 0.05], [0.17, 0.14, 0.05], 0.052);
  const T = [0.08, 0.17, 0.26, 0.35], SLOT = [0.13, 0.37, 0.61, 0.85], REST = [0.34, 2.28];
  const HEAD = AT.map(([x, y]) => [x - 0.33, y + 0.03]);
  const keys = (k) => [[0.01, REST[k]], ...T.flatMap((t, i) => [[t - 0.015, HEAD[i][k] - (k ? 0 : 0.2)], [t + 0.012, HEAD[i][k]], [t + 0.03, HEAD[i][k]], [t + 0.055, HEAD[i][k] - (k ? 0.02 : 0.22)]]), [0.45, REST[k]]];
  const KX = keys(0), KY = keys(1);
  return { G, tick(u) {
    const slide = S(0.49, 0.67, u), happy = win(0.82, 0.92, u, 0.03);
    const bites = T.reduce((v, t) => max(v, hump(t + 0.008, t + 0.05, u)), 0);
    const hx = kf(u, ...KX), hy = kf(u, ...KY) + 0.012 * sin(u * TAU * 4) - 0.2 * (hump(0.83, 0.875, u) + hump(0.875, 0.92, u));
    const a = [-0.72, 1.0], c = [hx - 0.08, hy - 0.04], mid = [lerp(a[0], c[0], 0.3) - 0.02, lerp(a[1], c[1], 0.66) + 0.05];
    const at = (f) => f >= 0 ? [0, 1].map((k) => (1 - f) * (1 - f) * a[k] + 2 * f * (1 - f) * mid[k] + f * f * c[k]) : [a[0] + f * 1.2, a[1] + f * 0.5];
    neck.forEach((s, i) => s.position.set(...at(i / (N - 1)), 0));
    patches.forEach(([p, i, s]) => { const q = at(i / (N - 1)); p.position.set(q[0] + 0.01, q[1], s * rad(i) * 0.86); });
    // lump k appears with bite k at the top; each later bite pushes it one place down; then all travel to the body together
    let swell = 0;
    lumps.forEach((l, k) => {
      let f = 0.97; const born = T[k] + 0.014; f = lerp(f, SLOT[3], S(born, born + 0.045, u)); for (let j = k + 1; j < 4; j++) f = lerp(f, SLOT[3 - (j - k)], S(T[j] + 0.014, T[j] + 0.059, u));
      f -= 0.98 * slide; const q = at(max(f, -0.22)); l.position.set(q[0], q[1], 0); const gone = S(-0.02, -0.18, -(-f)) ; const inside = f < 0 ? S(0, 0.2, -f) : 0;
      l.scale.setScalar(max(0.001, S(born, born + 0.025, u) * (1 - inside))); l.visible = u > born && inside < 0.98; swell += max(0, 1 - Math.abs(f + 0.02) / 0.1) * (u > born ? 1 : 0); away(l, f < 0); });
    const br = sin(u * TAU * 4); trunk.scale.set(1 + 0.08 * min(1, swell), 1 + 0.02 * br + 0.2 * min(1, swell), 1 + 0.015 * br + 0.12 * min(1, swell));
    H.position.set(hx, hy, 0); H.rotation.set(0, -0.25 * happy, -0.1 * bites - 0.5 * (hump(0.83, 0.875, u) + hump(0.875, 0.92, u)) + 0.03 * sin(u * TAU * 4 - 0.8));
    jaw.rotation.z = -0.95 * T.reduce((v, t) => max(v, win(t - 0.035, t + 0.022, u, 0.014)), 0) - 0.14 * win(0.39, 0.48, u) * (0.5 + 0.5 * sin(u * TAU * 22));
    horns.forEach((g, i) => { g.rotation.z = 0.12 * sin(u * TAU * 4 - 1.6 + i); }); ears.forEach((g, i) => { g.rotation.x = (i ? -1 : 1) * (0.1 + 0.12 * sin(u * TAU * 4 - 1.2) - 0.45 * happy); });
    eyes.forEach((e) => { e.scale.y = min(blink(u, 0.44, 0.97), 1 - 0.7 * happy); }); tail.rotation.x = 0.4 * sin(u * TAU * 3) + 0.4 * happy * sin(u * TAU * 14);
    leaves.forEach((g, i) => { const t = T[i], eat = S(t + 0.008, t + 0.032, u), grow = S(0.9 + 0.012 * i, 0.955 + 0.012 * i, u), [x, y] = AT[i];
      g.position.set(lerp(x, x - 0.14, eat * (1 - grow)), y, 0); show(g, u < 0.89 ? 1 - eat : grow); });
    // only now: one tick, from the far end all the way back to the head
    const r = S(0.71, 0.81, u), q = at(S(0, 1, r)), out = S(0.92, 0.945, u);
    const sit = S(0.5, 1, r); tick.position.set(lerp(q[0] - 0.05, hx - 0.34, sit), lerp(q[1], hy + 0.38, sit), lerp(0.42, 0.1, sit)); show(tick, settle(0.68, 0.715, u) * S(0.68, 0.695, u) * (1 - out) * (1 + 0.15 * hump(0.81, 0.85, u)));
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
sketch('possum-userspace', possumZombie, 1.82, 1.04, 0, 10);
sketch('marmot-internet', marmot, 1.2, 0.62, 0, 8);
sketch('fetch-dog-browser', retriever, 1.76, 0.9, 0, 10);
sketch('fetch-dog-uarch', eager, 1.9, 0.66, 0, 10);
sketch('fetch-dog-kernel-arch', pup, 1.3, 0.65, 0, 9);
sketch('angler-browser', angler, 1.34, 1.02, 0, 8);
sketch('hoop-snake-browser', hoop, 1.12, 0.8, 0, 8);
sketch('hoop-snake-runtime', twins, 1.18, 0.75, 0, 6);
sketch('giraffe-internet', giraffe, 1.7, 1.25, 0, 9);
sketch('bee-browser', bee, 1.38, 0.92, 0, 8);
