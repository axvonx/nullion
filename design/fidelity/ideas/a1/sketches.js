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
const loose = (o) => { o.userData.detached = true; return o; };
const L = (a, b, k) => a + (b - a) * k;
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
// the count is the body: an abdomen of three lit glass segments, and each ring keeps one
function mayfly() {
  const G = new THREE.Group(), body = '#e8a02c', dk = '#7a5418', grey = new THREE.Color('#77748a'), K = 0.72;
  const fly = grp(G), skin = [];
  const paint = (mesh, col) => { own(mesh); skin.push([mesh, new THREE.Color(col)]); return mesh; };
  paint(ball(fly, body, 0.18, 0, 0.01, 0, 1.1, 1.05, 0.9), body);
  const hd = grp(fly, 0.24, 0.05, 0); paint(ball(hd, body, 0.14, 0, 0, 0), body); const eyes = [-1, 1].map((s) => eye(hd, 0.07, 0.05, s * 0.11, 0.09));
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.04, 0.12]) { const g = grp(fly, x, -0.1, s * 0.07); tube(g, dk, [[0, 0, 0], [0.09, -0.13, s * 0.07], [0.2, -0.2, s * 0.06]], 0.018); legs.push(g); }
  const shape = new THREE.Shape(); shape.moveTo(0.12, 0); shape.quadraticCurveTo(0.14, 0.55, -0.1, 0.92); shape.quadraticCurveTo(-0.3, 0.7, -0.4, 0.3); shape.quadraticCurveTo(-0.3, 0.08, -0.12, 0); shape.lineTo(0.12, 0);
  const wings = [-1, 1].map((s) => { const w = grp(fly, 0.02, 0.12, s * 0.06); paint(add(w, new THREE.ShapeGeometry(shape), '#cdeef8'), '#cdeef8'); for (const e of [[-0.1, 0.86], [-0.28, 0.6], [-0.34, 0.3]]) rod(w, '#4a93b8', [0, 0, s * 0.006], [e[0], e[1], s * 0.006], 0.012); return { w, s }; });
  const SX = [-0.33, -0.65, -0.97], SY = [0.0, 0.035, 0.11];
  const lit = new THREE.Color('#fff06a'), lit2 = new THREE.Color('#ffffff'), off = new THREE.Color('#55506a');
  const segs = SX.map(() => { const g = grp(G); const glass = add(g, new THREE.SphereGeometry(0.2, 20, 14), '#fff06a'); glass.material = new THREE.MeshBasicMaterial({ color: lit }); glass.scale.set(0.92, 1, 1);
    const core = add(g, new THREE.SphereGeometry(0.075, 12, 8), '#ffffff', 0.02, 0.05, 0.155); core.material = new THREE.MeshBasicMaterial({ color: lit2 });
    for (const x of [-0.165, 0.165]) { const c = add(g, new THREE.CylinderGeometry(0.155, 0.155, 0.06, 16), dk, x, 0, 0); c.rotation.z = PI / 2; }
    return { g, glass, core }; });
  // two fine tail threads on whatever is now its hind end
  const th = grp(fly); for (const s of [-1, 1]) tube(th, dk, [[0, 0, 0], [-0.18, 0.04, s * 0.05], [-0.34, 0.14, s * 0.11]], 0.018);
  const RX = [-0.62, 0.06, 0.74], RY = 1.05, green = new THREE.Color('#57d6a0'), white = new THREE.Color('#ffffff');
  const rings = RX.map((x) => { const g = grp(G, x, 0, 0); rod(g, '#8d97b8', [0, 0, 0], [0, RY - 0.6, 0], 0.045); bx(g, '#59648c', 0.22, 0.07, 0.4, 0, 0.035, 0); const h = grp(g, 0, RY, 0); const t = own(add(h, new THREE.TorusGeometry(0.64, 0.035, 8, 36), '#57d6a0')); t.rotation.y = PI / 2; return { h, t }; });
  const SN = [0.2, 0.38, 0.56], at = (k) => RX[k] - K * SX[2 - k];
  const X = (u) => kf(u, [0.05, -0.42], [SN[0], at(0)], [0.26, at(0) + 0.14], [SN[1], at(1)], [0.44, at(1) + 0.14], [SN[2], at(2)], [0.68, at(2) + 0.14]);
  const pa = puffBall(G, 9, '#d9d4e0', '#b4aec6', 0.13), pb = puffBall(G, 9, '#ffffff', '#cfeffa', 0.15);
  return { G, tick(u) {
    const old = u < 0.9, die = old ? S(0.6, 0.66, u) : 0, born = old ? 1 : S(0.92, 0.985, u);
    const flap = TAU * 30 * u, x = old ? X(u) : -0.42, drop = old ? S(0.66, 0.76, u) : 0, y = 0.86 + 0.04 * sin(u * TAU * 6) - 0.66 * drop * drop;
    const vis = old ? 1 - S(0.79, 0.85, u) : born; fly.position.set(x, y, 0); fly.visible = vis > 0.004; fly.scale.setScalar(max(0.001, K * vis)); fly.rotation.z = 0.04 * sin(u * TAU * 6 + 1.4) - 0.35 * die;
    skin.forEach(([o, c]) => o.material.color.copy(c).lerp(grey, die));
    wings.forEach(({ w, s }) => { w.rotation.x = s * (0.3 + 0.3 * sin(flap) * (1 - die) + 0.9 * drop); });
    legs.forEach((l, i) => { l.rotation.z = 0.18 * sin(u * TAU * 6 - 0.8 + i * 0.3) * (1 - die); }); eyes.forEach((e) => { e.scale.y = min(blink(u, 0.14, 0.48), 1 - 0.85 * die); });
    const gone = [0, 1, 2].map((k) => (old ? S(SN[k], SN[k] + 0.06, u) : 0));
    let end = lerp(-1.12, -0.8, gone[0]); end = lerp(end, -0.48, gone[1]); end = lerp(end, -0.14, gone[2]);
    th.position.set(end, lerp(0.11, 0.0, gone[1]), 0); th.rotation.z = 0.12 * sin(u * TAU * 6 - 2) * (1 - die);
    segs.forEach((q, i) => { const k = 2 - i, L = gone[k];
      const fx = X(u), px = (old ? fx : -0.42) + K * SX[i] * vis, py = (old ? 0.86 + 0.04 * sin(u * TAU * 6) : y) + K * SY[i] * vis;
      if (L > 0) { const snap = X(SN[k]) + K * SX[i]; q.g.position.set(lerp(snap, RX[k], L), lerp(0.86 + K * SY[i], 0.54, L * L) + 0.06 * sin(PI * L), 0); q.g.rotation.z = 0.25 * sin(PI * 3 * S(SN[k], SN[k] + 0.14, u)); const sc = K * (1 - S(0.84 + 0.02 * k, 0.9 + 0.02 * k, u)); q.g.scale.setScalar(max(0.001, sc)); q.g.visible = sc > 0.01; }
      else { q.g.position.set(px, py, 0); q.g.rotation.z = -0.12 * i; q.g.scale.setScalar(max(0.001, K * vis)); q.g.visible = vis > 0.004; }
      away(q.g, L > 0.02);
      const dim = L > 0 ? S(0.74 + 0.03 * k, 0.82 + 0.03 * k, u) : 0; q.glass.material.color.copy(lit).lerp(off, dim); q.core.material.color.copy(lit2).lerp(off, dim); });
    rings.forEach((r, k) => { const z = hump(SN[k] - 0.02, SN[k] + 0.08, u); r.t.material.color.lerpColors(green, white, z); r.h.scale.set(1, 1 - 0.07 * z, 1 - 0.07 * z); });
    pa.set(at(2) + 0.14, 0.3, hump(0.75, 0.88, u), 0.08 + 0.2 * S(0.75, 0.88, u)); pb.set(-0.5, 0.96, hump(0.9, 0.99, u), 0.08 + 0.3 * S(0.9, 0.99, u));
  } };
}
// ---- 2. masquerade possum ------------------------------------------------------------------------------------------
// her side is a block of numbered pigeonholes where the young ride, behind one mouth
function numeral(p, n, x, y, z) { const g = grp(p, x, y, z), D = { 1: [[0, 0, 1, 1, 1]], 2: [[0, 1, 1, 0, 0], [0.5, 0.5, 0, 1, 0], [0, 0, 1, 0, 0], [-0.5, -0.5, 0, 1, 0], [0, -1, 1, 0, 0]], 3: [[0, 1, 1, 0, 0], [0.5, 0.5, 0, 1, 0], [0, 0, 1, 0, 0], [0.5, -0.5, 0, 1, 0], [0, -1, 1, 0, 0]] }[n];
  for (const [a, b, h, v, one] of D) bx(g, INK, one ? 0.035 : h ? 0.11 : 0.035, one ? 0.17 : v ? 0.1 : 0.035, 0.02, a * 0.075, b * 0.075, 0); return g; }
function possumNat() {
  const G = new THREE.Group(), grey = '#8e8a9c'; G.rotation.y = 0.45; const M = grp(G, -0.58, 0, 0);
  const COL = ['#e8574a', '#6cc85a', '#2fb6e8'], HX = [-0.5, 0, 0.5];
  const body = grp(M, 0, 0.62, 0);
  bx(body, grey, 1.56, 0.72, 0.56, 0, 0, 0); for (const s of [-1, 1]) ball(body, grey, 0.29, s * 0.76, 0, 0, 0.7, 1.13, 0.96);
  const flags = HX.map((x, i) => { bx(body, COL[i], 0.46, 0.48, 0.03, x, -0.09, 0.29); bx(body, INK, 0.38, 0.4, 0.02, x, -0.09, 0.3125); bx(body, '#fbf7e8', 0.2, 0.2, 0.03, x, 0.24, 0.3); numeral(body, i + 1, x, 0.24, 0.325);
    const f = grp(body, x - 0.1, 0.32, 0.12); rod(f, '#d9d4e0', [0, 0, 0], [0, 0.36, 0], 0.022); bx(f, COL[i], 0.24, 0.16, 0.04, 0.13, 0.28, 0); return f; });
  for (const s of [-1, 1]) for (const x of [-0.6, 0.55]) { rod(M, grey, [x, 0.34, s * 0.18], [x + 0.03, 0.05, s * 0.21], 0.09, 0.06); ball(M, '#f08ca8', 0.07, x + 0.07, 0.055, s * 0.21, 1.4, 0.7, 1); }
  const tail = grp(body, -0.92, 0.02, 0); pinkTail(tail, [[0, 0, 0], [-0.24, -0.14, 0.08], [-0.3, 0.16, 0.14], [-0.12, 0.24, 0.14]]);
  const neck = grp(M, 0.82, 0.62, 0.02); rod(neck, grey, [-0.05, 0, 0], [0.2, 0.06, 0], 0.2, 0.17); const h = possumHead(neck, 0.34, 0.09, 0, 1.3);
  const mask = grp(h.H); for (const s of [-1, 1]) ball(mask, '#9a4fe0', 0.125, 0.2, 0.075, s * 0.25, 1.35, 0.85, 0.5); tube(mask, '#9a4fe0', [[0.3, 0.1, -0.26], [0.36, 0.15, 0], [0.3, 0.1, 0.26]], 0.045); h.eyes.forEach((e, i) => { e.position.set(0.24, 0.075, (i ? 1 : -1) * 0.3); });
  const J = COL.map((col, i) => { const j = grp(body, HX[i], -0.14, 0.34); ball(j, col, 0.11, 0, -0.06, 0.02, 1.25, 0.65, 0.8); const jh = possumHead(j, -0.01, 0.06, 0.04, 0.68); jh.H.rotation.y = -1.0; return { j, jh }; });
  const box = grp(G, 1.45, 0, 0); rod(box, '#6b4a3a', [0, 0, 0], [0, 0.52, 0], 0.05); bx(box, '#3f6fd8', 0.4, 0.22, 0.28, 0, 0.62, 0); const top = add(box, new THREE.CylinderGeometry(0.14, 0.14, 0.4, 16), '#3f6fd8', 0, 0.73, 0); top.rotation.z = PI / 2;
  const lid = grp(box, 0.06, 0.68, 0.16); rod(lid, '#e8415e', [0, 0, 0], [0, 0.34, 0], 0.028); bx(lid, '#e8415e', 0.16, 0.11, 0.04, 0.07, 0.29, 0);
  const letter = grp(G); away(letter, true); bx(letter, '#fbf7e8', 0.3, 0.2, 0.04, 0, 0, 0); bx(letter, COL[1], 0.31, 0.07, 0.05, 0, 0, 0);
  const parcel = grp(G); away(parcel, true); bx(parcel, '#d9a860', 0.29, 0.25, 0.24, 0, 0, 0); bx(parcel, COL[1], 0.3, 0.26, 0.09, 0, 0, 0); bx(parcel, COL[1], 0.09, 0.26, 0.25, 0, 0, 0);
  const jaw = grp(h.H, 0.22, -0.13, 0); ball(jaw, '#7a1830', 0.09, 0.08, 0, 0, 1.4, 0.4, 1.2);
  return { G, tick(u) {
    const br = sin(u * TAU * 3); body.scale.set(1, 1 + 0.015 * br, 1 + 0.012 * br); tail.rotation.x = 0.25 * sin(u * TAU * 2); tail.rotation.z = 0.12 * sin(u * TAU * 2 - 1);
    h.eyes.forEach((e) => { e.scale.y = blink(u, 0.33, 0.95); });
    const give = win(0.05, 0.17, u, 0.04), joy = hump(0.74, 0.82, u) + hump(0.82, 0.9, u);
    J.forEach(({ j, jh }, i) => { const me = i === 1; j.position.y = -0.14 + 0.012 * br + (me ? 0.06 * joy + 0.03 * give : 0); j.position.z = 0.34 + (me ? 0.08 * give + 0.06 * win(0.72, 0.93, u) : 0); jh.H.rotation.set(0, -1.0 + 0.25 * sin(u * TAU * 2 + i * 2.2) * (me ? 0 : 1), 0.1 * sin(u * TAU * 3 + i) + (me ? 0.3 * win(0.62, 0.74, u) : -0.15 * win(0.64, 0.8, u) * (i - 1))); jh.eyes.forEach((e) => { e.scale.y = blink(u, 0.12 + i * 0.23, 0.66 + i * 0.11); }); });
    const open = max(win(0.14, 0.25, u, 0.03), win(0.45, 0.56, u, 0.03));
    jaw.scale.setScalar(0.3 + 0.9 * open); jaw.position.y = -0.13 - 0.04 * open;
    neck.rotation.z = -0.1 * hump(0.17, 0.25, u) + 0.16 * win(0.43, 0.55, u, 0.04) - 0.22 * hump(0.54, 0.6, u) + 0.03 * sin(u * TAU * 2);
    G.updateMatrixWorld(true);
    const at = (o, x, y, z) => G.worldToLocal(o.localToWorld(new THREE.Vector3(x, y, z)));
    const mouth = at(h.H, 0.46, -0.14, 0), paw = at(body, HX[1], -0.02, 0.6), slot = new THREE.Vector3(1.3, 0.72, 0.02);
    // the letter goes in over the young one's hole, comes out of HER mouth, and is posted
    const a = S(0.08, 0.14, u), b = S(0.22, 0.32, u);
    if (u < 0.17) { letter.position.lerpVectors(paw, at(body, HX[1], 0.2, 0.34), a); show(letter, 1.5 * S(0.04, 0.08, u) * (1 - S(0.11, 0.145, u))); }
    else { letter.position.lerpVectors(mouth, slot, b); letter.position.y += 0.36 * sin(PI * b); show(letter, 1.5 * S(0.17, 0.22, u) * (1 - S(0.29, 0.33, u))); }
    box.rotation.z = 0.09 * hump(0.31, 0.38, u) * sin(u * TAU * 30); lid.rotation.z = -1.5 * (1 - win(0.34, 0.52, u, 0.04));
    // the reply comes to her mouth; flag 2 pops; it drops in from above that hole
    const fly1 = S(0.39, 0.5, u), drop = S(0.64, 0.73, u);
    if (u < 0.57) { parcel.position.lerpVectors(slot, mouth, fly1); parcel.position.y += 0.55 * sin(PI * fly1); parcel.rotation.z = TAU * fly1; show(parcel, S(0.38, 0.42, u) * (1 - S(0.51, 0.55, u))); }
    else { const above = at(body, HX[1], 0.7, 0.42), in_ = at(body, HX[1], -0.14, 0.56); parcel.position.lerpVectors(above, in_, drop * drop); parcel.rotation.z = 0.2 * sin(PI * 2 * drop); show(parcel, S(0.58, 0.64, u) * (1 - S(0.86, 0.93, u))); }
    flags.forEach((f, i) => { const k = i === 1 ? settle(0.55, 0.62, u) * S(0.55, 0.57, u) * (1 - S(0.88, 0.95, u)) : 0; f.rotation.z = lerp(-PI / 2 - 0.02, 0, k); f.position.y = 0.33 + 0.03 * k; });
  } };
}
// ---- 3. zombie possum ----------------------------------------------------------------------------------------------
// inflatable possums: seams and a valve. The finished one lies empty under its cloakroom token until the parent, who wears the twin, takes it
function possumZombie() {
  const G = new THREE.Group(), vinyl = '#9b95bd', seam = '#e9e4ff', red = '#ff4a5e', PK = 1.35, LX = 0.72; G.rotation.y = 0.3; G.position.x = 0.11;
  const ring = (p, r, x, y, z, rx = 0, ry = 0, sx = 1, sy = 1) => { const o = add(p, new THREE.TorusGeometry(r, 0.02, 6, 36), seam, x, y, z); o.rotation.set(rx, ry, 0); o.scale.set(sx, sy, 1); return o; };
  const shine = (p, x, y, z, r) => ball(p, '#ffffff', r, x, y, z, 0.6, 1.3, 0.35);
  // the valve: a fat red neck, and its stopper
  const valve = (p, x, y, z) => { const g = grp(p, x, y, z); const n = add(g, new THREE.CylinderGeometry(0.075, 0.095, 0.11, 14), red, 0, 0, 0.04); n.rotation.x = PI / 2; const stop = grp(g, 0, 0, 0.12); const c = add(stop, new THREE.CylinderGeometry(0.1, 0.1, 0.07, 14), '#ffd83a'); c.rotation.x = PI / 2; return { g, stop }; };
  const toy = () => { const kid = grp(G), kb = grp(kid); ball(kb, vinyl, 0.34, 0, 0.38, 0, 1.08, 1.02, 0.95); ring(kb, 0.343, 0, 0.38, 0, 0, 0, 1.08, 1.02);
    for (const s of [-1, 1]) { ball(kb, vinyl, 0.13, 0.12, 0.11, s * 0.22, 1.35, 0.85, 1); ball(kb, vinyl, 0.11, 0.3, 0.45, s * 0.24, 1.5, 0.85, 0.85); }
    ball(kb, vinyl, 0.11, -0.4, 0.3, 0, 1.6, 1, 1); ball(kb, vinyl, 0.085, -0.56, 0.42, 0, 1, 1.5, 1);
    shine(kb, -0.14, 0.52, 0.29, 0.055);
    const head = grp(kb, 0.14, 0.82, 0.02), kh = possumHead(head, 0, 0, 0, 1.12); ring(kh.H, 0.262, 0, 0, 0, 0, 0, 1.06, 0.96);
    const v = valve(kb, -0.02, 0.36, 0.31); v.g.scale.setScalar(1.45); return { kid, kb, head, kh, v }; };
  const A = toy(); A.v.g.visible = false;
  // what it was holding, and the open bin it gives it back to
  const loot = ['#e8574a', '#2fb6e8'].map((c) => { const b = bx(G, c, 0.2, 0.2, 0.2, 0, 0, 0); away(b, true); return b; });
  const BX = 1.38, BZ = -0.7, bin = grp(G, BX, 0, BZ); bx(bin, '#6b4a3a', 0.46, 0.05, 0.46, 0, 0.025, 0); for (const s of [-1, 1]) { bx(bin, '#8a5a3a', 0.46, 0.4, 0.05, 0, 0.22, s * 0.21); bx(bin, '#8a5a3a', 0.05, 0.4, 0.38, s * 0.205, 0.22, 0); }
  // the empty skin, tipped up a little so it can be seen
  const skin = grp(G), sk = grp(skin); sk.rotation.x = 0.62; const flat = (c, r, x, z, sx, sz, y = 0) => ball(sk, c, r, x, y, z, sx, 0.08, sz);
  flat(vinyl, 0.4, -0.08, 0, 1.3, 1.02); const rim = add(sk, new THREE.TorusGeometry(0.4, 0.02, 6, 40), seam, -0.08, 0.012, 0); rim.rotation.x = PI / 2; rim.scale.set(1.3, 1.02, 1);
  for (const [x, z, a] of [[-0.46, 0.34, 0.8], [-0.46, -0.34, -0.8], [0.28, 0.36, -0.7], [0.28, -0.36, 0.7]]) { const g = grp(sk, x, -0.008, z); g.rotation.y = a; ball(g, vinyl, 0.15, 0, 0, 0, 1.6, 0.16, 0.85); }
  flat(vinyl, 0.12, -0.66, 0.04, 2.0, 0.8);
  flat(vinyl, 0.26, 0.52, 0, 1.15, 1, 0.012); flat(vinyl, 0.12, 0.82, 0, 1.6, 0.8, 0.012); flat('#f4f1ea', 0.2, 0.55, 0, 1.15, 1, 0.026); ball(sk, '#f08ca8', 0.055, 0.98, 0.022, 0, 1, 0.5, 1);
  for (const s of [-1, 1]) { ball(sk, '#24212c', 0.11, 0.4, 0.02, s * 0.25, 1, 0.22, 1); for (const a of [-0.7, 0.7]) { const l = bx(sk, INK, 0.13, 0.015, 0.03, 0.6, 0.05, s * 0.11); l.rotation.y = a; } }
  // its number: a brass cloakroom token, on a stand; the parent wears the twin of it
  const token = (p, r) => { const g = grp(p), d = add(g, new THREE.CylinderGeometry(r, r, 0.07, 28), '#ffc83a'); d.rotation.x = PI / 2; add(g, new THREE.TorusGeometry(r, r * 0.11, 8, 28), '#8a5a1a'); ball(g, INK, r * 0.11, 0, r * 0.74, 0.03);
    rod(g, INK, [-r * 0.36, r * 0.34, 0.055], [r * 0.36, r * 0.34, 0.055], r * 0.11); rod(g, INK, [r * 0.36, r * 0.34, 0.055], [-r * 0.1, -r * 0.52, 0.055], r * 0.11); return g; };
  const mkCard = () => { const g = grp(G); g.rotation.y = 0.25; const post = rod(g, '#d9d4e0', [0, 0.04, 0], [0, 1.26, 0], 0.032); const base = add(g, new THREE.CylinderGeometry(0.15, 0.17, 0.06, 16), '#d9d4e0', 0, 0.03, 0); const t = token(g, 0.34); t.position.y = 1.58; away(g, true); g.userData.fold = (k) => { base.scale.setScalar(max(0.001, 1 - 2.5 * k)); post.visible = k < 0.9; post.scale.y = max(0.05, 1 - k); post.position.y = 0.04 + 0.61 * (1 - k); t.position.y = 1.58 - 1.22 * k; }; return g; };
  const card = mkCard();
  const own7 = token(G, 0.19); own7.rotation.y = 0.25; away(own7, true); const cord = [-1, 1].map(() => { const o = rod(G, '#d9d4e0', [0, 0, 0], [0, 1, 0], 0.018); away(o, true); return o; });
  const tie = (o, a, b) => { const d = b.clone().sub(a), l = max(1e-3, d.length()); o.position.copy(a).addScaledVector(d, 0.5); o.scale.set(1, l, 1); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  // the parent: the same, bigger, in a blue apron, busy with a book
  const P = grp(G), Ps = grp(P); Ps.scale.setScalar(PK); const pb = grp(Ps); ball(pb, vinyl, 0.3, 0, 0.6, 0, 1, 1.25, 1); ring(pb, 0.303, 0, 0.6, 0, 0, 0, 1, 1.25); shine(pb, -0.12, 0.76, 0.25, 0.04);
  const plegs = [-1, 1].map((s) => { const g = grp(Ps, 0, 0.32, s * 0.15); ball(g, vinyl, 0.11, 0.02, -0.14, 0, 1, 1.5, 1); ball(g, vinyl, 0.09, 0.09, -0.26, 0, 1.5, 0.75, 1); return g; });
  const arms = [-1, 1].map((s) => { const g = grp(pb, 0.04, 0.72, s * 0.29); ball(g, vinyl, 0.085, 0.15, -0.04, -s * 0.01, 2.2, 0.9, 0.9); ball(g, '#f08ca8', 0.065, 0.33, -0.08, -s * 0.03); return g; });
  const ph = possumHead(pb, 0.04, 1.14, 0, 1.05); ring(ph.H, 0.262, 0, 0, 0, 0, 0, 1.06, 0.96);
  const pv = valve(pb, -0.05, 0.62, 0.3); pv.g.visible = false;
  const ptail = grp(pb, -0.28, 0.38, 0); ball(ptail, vinyl, 0.09, -0.08, -0.02, 0, 1.6, 1, 1); ball(ptail, vinyl, 0.07, -0.22, 0.06, 0, 1, 1.5, 1);
  const book = grp(G); away(book, true); for (const s of [-1, 1]) { const h = grp(book); h.rotation.x = s * 0.35; bx(h, '#c8504a', 0.3, 0.03, 0.26, 0, 0, s * 0.13); bx(h, '#fbf7e8', 0.26, 0.025, 0.22, 0, 0.022, s * 0.13); }
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    // the parent sits busy with its back to the little one; long after, it looks round, walks over and takes the token
    const come = S(0.64, 0.72, u), leave = S(0.88, 0.94, u), there = come * (1 - leave), moving = min(1, 6 * (come * (1 - come) + leave * (1 - leave)));
    P.position.set(lerp(-1.22, -0.78, there), 0.07 * Math.abs(sin((come + leave) * PI * 3)) * moving, 0);
    P.rotation.y = kf(u, [0.57, PI + 0.45], [0.63, -0.25], [0.875, -0.25], [0.915, PI + 0.45]);
    plegs.forEach((l, i) => { l.rotation.z = 0.5 * sin((come + leave) * PI * 6 + i * PI) * moving; });
    const reading = 1 - S(0.56, 0.6, u) + S(0.93, 0.97, u);
    pb.rotation.z = -0.3 * win(0.71, 0.79, u, 0.03) + 0.015 * sin(u * TAU * 4 + 2); ptail.rotation.x = 0.3 * sin(u * TAU * 3 + 1);
    ph.H.rotation.set(0, -0.15 * (1 - reading), -0.42 * reading + 0.25 * hump(0.58, 0.68, u)); ph.eyes.forEach((e) => { e.scale.y = blink(u, 0.07, 0.36, 0.5) * (1 + 0.5 * win(0.6, 0.7, u, 0.02)); });
    const reach = kf(u, [0.71, 0], [0.75, 1], [0.79, 1], [0.82, 1.5], [0.88, 1.5], [0.91, 0]);
    arms.forEach((a, i) => { a.rotation.z = -0.9 + 1.0 * reading + (i ? 1 : 0) * (0.85 * min(1, reach) + 0.6 * max(0, reach - 1)) + 0.03 * sin(u * TAU * 4 + i); });
    G.updateMatrixWorld(true);
    const at = (o, x, y, z) => G.worldToLocal(o.localToWorld(new THREE.Vector3(x, y, z)));
    book.position.copy(at(pb, 0.42, 0.7, 0)); book.rotation.y = P.rotation.y; show(book, min(1, reading));
    // the parent's own token hangs on its chest, turned to us
    const front = new THREE.Vector3(sin(0.25), 0, cos(0.25)), chest = at(pb, 0.08, 0.55, 0).addScaledVector(front, 0.48); own7.position.copy(chest);
    cord.forEach((o, i) => tie(o, at(pb, 0.05, 0.92, (i ? 1 : -1) * 0.24), chest.clone().add(new THREE.Vector3(0, 0.15, 0))));
    // the little one: full, gives its two things back, goes flat
    const gone = S(0.26, 0.37, u), born = u > 0.6, grow = S(0.945, 0.985, u);
    A.kid.position.set(LX, 0, 0.05);
    const full = born ? 1 : 1 - gone, over = born ? 0.14 * hump(0.965, 1.0, u) : 0;
    A.kid.scale.set(max(0.001, (born ? grow : 1) * (1 + 0.2 * (1 - full) * S(0.26, 0.31, u)) + over), max(0.001, born ? grow * (1 + 0.012 * br) + over : 0.08 + 0.92 * full + 0.012 * br), max(0.001, born ? grow + over : 1));
    A.kid.visible = born ? u > 0.945 : u < 0.365;
    A.kb.rotation.z = born ? 0 : 0.09 * sin(u * TAU * 22) * win(0.25, 0.35, u, 0.02) + 0.02 * br;
    A.head.rotation.z = born ? 0 : -0.7 * S(0.26, 0.34, u); A.head.position.x = 0.14 + (born ? 0 : 0.16 * S(0.27, 0.35, u));
    A.kh.eyes.forEach((e) => { e.scale.y = born ? 1 : blink(u, 0.04) * (1 - 0.85 * S(0.24, 0.3, u)); });
    loot.forEach((b, i) => { const t = 0.08 + i * 0.08, k = S(t, t + 0.08, u), hold = new THREE.Vector3(LX + 0.46, 0.34 + i * 0.22, 0.12), inside = new THREE.Vector3(BX + (i ? 0.05 : -0.05), 0.15 + i * 0.1, BZ);
      if (u > 0.945) { b.position.copy(hold); b.rotation.set(0, 0, 0); show(b, grow); } else { b.position.lerpVectors(hold, inside, k); b.position.y += 0.75 * sin(PI * k); b.rotation.set(0, 0, -TAU * k); show(b, 1 - S(0.9, 0.94, u)); } });
    // the skin: lies under the token until the parent has taken it
    const s = S(0.29, 0.37, u) * (1 - S(0.81, 0.86, u)); skin.position.set(LX, 0.25, 0.05); skin.visible = s > 0.01; skin.scale.setScalar(max(0.001, s)); away(skin, true);
    // the token on its stand: planted, then in the parent's hand, then filed away
    const home = new THREE.Vector3(LX - 0.55, 0, -0.1), hand = at(arms[1], 0.34, -0.08, -0.03), held = hand.clone().add(new THREE.Vector3(0.52, -0.12, 0.3)), take = S(0.75, 0.8, u);
    if (u < 0.75 || u > 0.945) card.position.copy(home); else { card.position.lerpVectors(home, held, take); card.position.y += 0.28 * sin(PI * take); }
    card.userData.fold(u > 0.945 ? 0 : take);
    card.rotation.z = -0.07 * hump(0.37, 0.43, u) + 0.04 * sin(u * TAU * 16) * win(0.37, 0.45, u);
    show(card, u > 0.945 ? grow : 1 - S(0.9, 0.935, u));
  } };
}
// ---- 4. backoff marmot ---------------------------------------------------------------------------------------------
// each head is an egg timer, and every clash makes it bigger
function marmot() {
  const G = new THREE.Group(), fur = '#b06a34', cream = '#f0cf98', wood = '#8a4b26', glass = '#cfeffa', sand = '#ffb018';
  bx(G, '#59648c', 2.6, 0.62, 0.85, 0, 0.11, 0); bx(G, '#e9f1fa', 2.64, 0.09, 0.89, 0, 0.44, 0);
  for (const s of [-1, 1]) { ball(G, INK, 0.34, s * 0.68, 0.49, 0, 1, 0.06, 1); const rim = add(G, new THREE.TorusGeometry(0.35, 0.065, 8, 20), '#8a6a50', s * 0.68, 0.49, 0); rim.rotation.x = PI / 2; }
  const GR = 0.17, GH = 0.2;
  const mk = (band) => { const R = grp(G), L = grp(R); ball(L, fur, 0.25, 0, 0.24, 0, 0.95, 1.45, 0.95); ball(L, cream, 0.18, 0.09, 0.22, 0, 0.9, 1.4, 1); ball(L, band, 0.2, 0.01, 0.52, 0, 1.1, 0.3, 1.1);
    const arms = [-1, 1].map((s) => { const a = grp(L, 0.1, 0.36, s * 0.19); rod(a, fur, [0, 0, 0], [0.19, -0.07, -s * 0.08], 0.065, 0.045); return a; });
    const T = grp(R), Hc = grp(T, 0, 0.26, 0), In = grp(Hc);
    add(Hc, new THREE.CylinderGeometry(0.21, 0.21, 0.08, 20), wood, 0, -0.23, 0); ball(Hc, fur, 0.23, 0.01, 0.29, 0, 1.05, 0.68, 1.05);
    for (const s of [-1, 1]) rod(Hc, wood, [-0.12, -0.23, s * 0.16], [-0.12, 0.23, s * 0.16], 0.026);
    const tg = cone(In, glass, GR, GH, 0, GH / 2, 0); tg.rotation.x = PI; cone(In, glass, GR, GH, 0, -GH / 2, 0);
    const ts = cone(In, sand, GR * 1.07, GH, 0, 0, 0); ts.rotation.x = PI; const bs = cone(In, sand, GR * 1.07, GH, 0, 0, 0);
    const stream = rod(In, sand, [0, 0.01, 0.02], [0, -0.19, 0.02], 0.02);
    const ears = [-1, 1].map((s) => { const e = grp(Hc, -0.04, 0.4, s * 0.17); ball(e, '#7a4522', 0.09, 0, 0.04, 0); ball(e, cream, 0.048, 0.048, 0.045, 0); return e; });
    const eyes = [-1, 1].map((s) => eye(Hc, 0.18, 0.34, s * 0.11, 0.08));
    ball(Hc, cream, 0.11, 0.22, 0.23, 0, 1, 0.72, 1.4); ball(Hc, '#3a2418', 0.05, 0.33, 0.27, 0); bx(Hc, '#ffffff', 0.05, 0.1, 0.11, 0.28, 0.13, 0);
    return { R, L, T, Hc, In, ts, bs, stream, ears, eyes, arms }; };
  const A = mk('#e8415e'), B = mk('#2fb6e8');
  const fill = (q, f, run) => { const t = max(0.001, f), b = max(0.001, 1 - f); q.ts.scale.set(t, t, t); q.ts.position.y = GH * t / 2; q.bs.scale.set(Math.cbrt(b), b, Math.cbrt(b)); q.bs.position.y = -GH + GH * b / 2; q.ts.visible = f > 0.01; q.bs.visible = f < 0.99; q.stream.visible = run; };
  const star = grp(G, 0, 1.38, 0.2); away(star, true); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, g = grp(star); g.rotation.z = a; cone(g, '#ffe14a', 0.075, 0.3, 0, 0.22, 0); } ball(star, '#ffffff', 0.12, 0, 0, 0);
  // [start, end] of every wait underground, per marmot; the last one runs out at different times
  const W1 = [0.15, 0.27], CL = [0.075, 0.335];
  const up = (u, a, b) => settle(a, a + 0.07, u) * (1 - S(b, b + 0.06, u));
  return { G, tick(u) {
    const size = kf(u, [0.13, 0.8], [0.2, 1.25], [0.39, 1.25], [0.47, 1.75], [0.9, 1.75], [0.97, 0.8]);
    const bonk = CL.reduce((v, t) => max(v, hump(t - 0.01, t + 0.05, u)), 0);
    const lean = CL.reduce((v, t) => max(v, S(t - 0.045, t, u) * (1 - S(t + 0.01, t + 0.06, u))), 0);
    [[A, -1, 0.66, 0.73], [B, 1, 0.82, 0.86]].forEach(([q, s, end, rise], k) => {
      const p = max(up(u, 0.01, 0.1), up(u, 0.27, 0.36), up(u, rise, rise + 0.09));
      q.R.position.set(s * 0.68, 0.46, 0); q.R.rotation.y = s < 0 ? -0.3 : PI + 0.75;
      const r = 0.3 * size, h = 0.6 + 0.26 * size, th = Math.asin(min(0.9, max(0, (0.66 - r) / h))) * lean;
      const body = min(1, max(0, p));
      q.L.position.y = -0.6 * (1 - p); q.L.scale.setScalar(max(0.001, S(0, 0.4, body))); q.L.visible = body > 0.01; q.L.rotation.z = -th;
      // the timer rides on the neck; with the body down it rests on the hole
      const nk = 0.6 * body; q.T.position.set(nk * sin(th), max(0.02 * size, nk * cos(th) - 0.6 * (1 - body) * 0.1), 0); q.T.rotation.z = -th + 0.18 * bonk * sin(u * TAU * 40); q.T.scale.setScalar(size);
      // flip, then run
      let flip = 0, f = 0, run = false;
      for (const [a, b] of [W1, [0.39, end]]) { const fl = S(a - 0.04, a, u); if (u >= a - 0.04 && u < a) flip = fl * PI; if (u >= a) { f = 1 - min(1, (u - a) / (b - a)); run = f > 0.02; } }
      q.In.rotation.z = flip; fill(q, f, run);
      const waiting = run ? 1 : 0;
      q.eyes.forEach((e) => { e.scale.y = min(blink(u, 0.04, 0.7 + k * 0.1), 1 - 0.85 * bonk, 1 - 0.45 * waiting * (p < 0.5 ? 1 : 0)); }); q.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * (0.6 * bonk + 0.08 * sin(u * TAU * 7 + k)); });
      const cheer = win(rise + 0.03, rise + 0.09, u, 0.02); q.arms.forEach((m2, i) => { m2.rotation.z = 0.5 * bonk + cheer * (0.9 + 0.3 * sin(u * TAU * 22)) * (i ? 1 : 0.7); });
      q.T.position.y += 0.05 * cheer * Math.abs(sin(u * TAU * 12)); q.L.position.y += 0.05 * cheer * Math.abs(sin(u * TAU * 12));
    });
    show(star, bonk * (0.8 + 0.3 * size)); star.rotation.z = u * TAU * 3; star.position.y = 0.46 + 0.6 + 0.26 * size;
  } };
}
// ---- 5. prefetch retriever -----------------------------------------------------------------------------------------
const DIG = { 1: [[0, 0, 0.06, 0.24], [-0.04, 0.09, 0.08, 0.06], [0, -0.13, 0.18, 0.05]], 2: [[0, 0.12, 0.2, 0.055], [0.075, 0.062, 0.055, 0.09], [0, 0.0, 0.2, 0.055], [-0.075, -0.062, 0.055, 0.09], [0, -0.12, 0.2, 0.055]] };
const numbered = (p, n) => { const g = grp(p); bx(g, '#f6f6ff', 0.46, 0.56, 0.05, 0, 0, 0); bx(g, '#3f6fd8', 0.46, 0.1, 0.07, 0, 0.235, 0); for (const z of [-1, 1]) for (const [x, y, w, h] of DIG[n]) bx(g, INK, w * 1.15, h * 1.15, 0.02, x * 1.15, y * 1.15 - 0.05, z * 0.035); return g; };
function retriever() {
  const G = new THREE.Group(), skin = '#f2c49a', shirt = '#3f8f8a', pants = '#3a3f66', gold = '#e8a84a', cream = '#f6d9a0', tape = '#fff04a'; G.rotation.y = 0.55; G.position.x = 0.12;
  const HOME = -0.9, FAR = -1.36, REAR = -0.02, PILE = -1.93, BOOK = 0.76, BY = 1.24;
  // back half: stays beside the reader; the round case is its middle
  const rear = grp(G, REAR, 0, 0); ball(rear, gold, 0.27, 0.08, 0.38, 0, 1.05, 1, 0.95);
  for (const s of [-1, 1]) { ball(rear, gold, 0.15, 0.14, 0.27, s * 0.2, 1, 1.15, 0.7); rod(rear, gold, [0.16, 0.25, s * 0.2], [0.1, 0.06, s * 0.21], 0.085, 0.07); ball(rear, cream, 0.085, 0.05, 0.062, s * 0.21, 1.4, 0.7, 1); }
  const tail = grp(rear, 0.3, 0.5, 0); tube(tail, gold, [[0, 0, 0], [0.18, 0.1, 0], [0.24, 0.34, 0]], 0.075); ball(tail, cream, 0.095, 0.25, 0.36, 0);
  const cs = grp(rear, -0.14, 0.42, 0); const dsc = (r, c, d) => { const o = add(cs, new THREE.CylinderGeometry(r, r, d, 24), c); o.rotation.x = PI / 2; return o; }; dsc(0.3, '#d8434e', 0.42); dsc(0.19, '#f6f6ff', 0.45); const spin = grp(cs, 0, 0, 0.235); for (let i = 0; i < 3; i++) { const g = grp(spin); g.rotation.z = i * TAU / 3; bx(g, '#59648c', 0.05, 0.17, 0.03, 0, 0.085, 0); } ball(spin, '#59648c', 0.05, 0, 0, 0);
  // front half
  const front = grp(G); ball(front, gold, 0.22, 0, 0.42, 0, 0.95, 1.05, 0.95);
  const legs = [-1, 1].map((s) => { const g = grp(front, -0.02, 0.36, s * 0.17); rod(g, gold, [0, 0.02, 0], [-0.03, -0.3, 0], 0.08, 0.065); ball(g, cream, 0.085, -0.04, -0.3, 0, 1.4, 0.7, 1); return g; });
  const h = dogHead(front, -0.06, 0.78, 0, 1.18); rod(front, gold, [0, 0.5, 0], [-0.05, 0.72, 0], 0.14, 0.12);
  // the tape between them, marked off from the front end
  const tp = grp(G); const band = bx(tp, tape, 1, 0.22, 0.09, 0, 0, 0); const marks = Array.from({ length: 18 }, (_, i) => bx(tp, INK, 0.025, i % 4 === 3 ? 0.15 : 0.08, 0.11, 0, 0.11 - (i % 4 === 3 ? 0.075 : 0.04), 0));
  // the pages: one has a sun, the other a tree
  const page = (kind) => {
    const g = loose(grp(G)); bx(g, '#3f6fd8', 0.86, 1.04, 0.035, 0, 0, -0.012); bx(g, '#fbf8ee', 0.78, 0.96, 0.05, 0, 0, 0);
    const disc = (r, c, y, z, n = 24) => { const o = add(g, new THREE.CylinderGeometry(r, r, 0.02, n), c, 0, y, z); o.rotation.x = PI / 2; return o; };
    if (kind === 0) { disc(0.19, '#f2702a', 0.13, 0.03); for (let k = 0; k < 8; k++) { const a = k * TAU / 8; rod(g, '#f2702a', [0.23 * cos(a), 0.13 + 0.23 * sin(a), 0.035], [0.31 * cos(a), 0.13 + 0.31 * sin(a), 0.035], 0.028); } }
    else { rod(g, '#8a4b26', [0, -0.12, 0.035], [0, 0.08, 0.035], 0.055); for (const [x, y, r] of [[0, 0.24, 0.2], [-0.15, 0.13, 0.13], [0.15, 0.13, 0.13]]) ball(g, '#2f9a4a', r, x, y, 0.03, 1, 1, 0.12); }
    for (const [y, w] of [[-0.24, 0.6], [-0.36, 0.45]]) bx(g, '#59648c', w, 0.045, 0.02, -(0.6 - w) / 2, y, 0.035);
    return g;
  };
  const P = [page(0), page(1)];
  // the reading stand and, far off, the box the next page waits in
  const stand = loose(grp(G, BOOK, 0, -0.1)); rod(stand, '#8a5a3a', [0, 0, 0], [0, 0.72, 0], 0.07); bx(stand, '#8a5a3a', 0.62, 0.07, 0.4, 0, 0.035, 0); bx(stand, '#8a5a3a', 0.98, 0.08, 0.22, 0, 0.69, 0.05);
  const box = loose(grp(G, PILE, 0, -0.05)); bx(box, '#59648c', 0.62, 0.56, 0.34, 0, 0.28, 0); bx(box, '#8d97b8', 0.7, 0.08, 0.4, 0, 0.56, 0);
  // the reader
  const R = grp(G, 1.66, 0, 0.05); loose(R); rod(R, '#59648c', [0.05, 0, 0], [0.05, 0.4, 0], 0.06); add(R, new THREE.CylinderGeometry(0.2, 0.2, 0.08, 12), '#8a4b26', 0.05, 0.43, 0);
  const hips = grp(R, 0, 0.52, 0); for (const s of [-1, 1]) { rod(hips, pants, [0, 0, s * 0.11], [-0.3, 0, s * 0.11], 0.075); rod(hips, pants, [-0.3, 0, s * 0.11], [-0.3, -0.44, s * 0.11], 0.065); ball(hips, pants, 0.07, -0.3, 0, s * 0.11); ball(hips, INK, 0.085, -0.34, -0.45, s * 0.11, 1.4, 0.7, 1); }
  const torso = grp(hips, 0, 0.02, 0); rod(torso, shirt, [0, 0, 0], [0, 0.4, 0], 0.17, 0.15); ball(torso, shirt, 0.16, 0, 0.39, 0); ball(torso, pants, 0.165, 0, 0, 0);
  const head = grp(torso, 0, 0.66, 0), face = grp(head); face.rotation.y = 0.55; ball(face, skin, 0.24, 0, 0, 0); ball(face, '#5a3418', 0.25, 0.06, 0.07, -0.02, 1, 0.95, 1.04);
  const reyes = [-1, 1].map((s) => ball(face, INK, 0.042, -0.21, 0.04, 0.02 + s * 0.11)); const mouth = ball(face, '#7a2a30', 0.06, -0.21, -0.1, 0.03, 0.5, 0.6, 1.2);
  const arms = [-1, 1].map((s) => { const g = grp(torso, -0.02, 0.33, s * 0.19); rod(g, shirt, [0, 0, 0], [-0.34, 0, s * 0.03], 0.065, 0.055); ball(g, skin, 0.07, -0.37, 0, s * 0.03); return { g, s }; });
  // the line being read, and the joy when the next page is simply there
  const mark = loose(grp(G)); bx(mark, '#ffd23a', 0.86, 0.06, 0.02, 0, 0, 0);
  const sparks = [0, 1, 2, 3, 4, 5].map((k) => { const g = loose(grp(G, BOOK, BY, 0.25)); g.rotation.z = [0.35, 0.95, 1.57, 2.2, 2.8, -0.35][k]; rod(g, '#fff6a8', [0.62, 0, 0], [0.82, 0, 0], 0.04); return g; });
  const V = () => new THREE.Vector3();
  return { G, tick(u) {
    // the same five seconds twice, with the two pages changing places: read; dog looks, reaches, brings; waits; turned, and it is there
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, now = P[half], next = P[1 - half];
    const out = S(0.14, 0.28, v), home = S(0.33, 0.48, v), x = HOME + (FAR - HOME) * out * (1 - home) - 0.03 * hump(0.1, 0.16, v), run = min(1, 4 * (out * (1 - out) + home * (1 - home)));
    front.position.set(x, 0.05 * Math.abs(sin((out + home) * PI * 3)) * run, 0);
    legs.forEach((l, i) => { l.rotation.z = 0.6 * sin((out + home) * PI * 5 + i * PI) * run; });
    const a = x + 0.2, b = REAR - 0.14, len = max(0.001, b - a); tp.position.set(0, 0.42, 0); band.scale.x = len; band.position.x = a + len / 2;
    marks.forEach((q, i) => { const at = a + 0.08 + i * 0.1; q.position.x = at; q.visible = at < b - 0.26; });
    spin.rotation.z = (x - HOME) * 6;
    // the head watches the reader, swings to the far box, swings back with the page
    const left = S(0.09, 0.16, v) * (1 - S(0.3, 0.38, v)), joy = S(0.73, 0.78, v) * (1 - S(0.93, 0.98, v)), holding = S(0.28, 0.32, v) * (1 - S(0.69, 0.73, v));
    h.H.rotation.y = -PI * left; h.H.rotation.z = 0.12 * holding + 0.18 * hump(0.04, 0.1, v) + 0.1 * joy * sin(u * TAU * 20);
    h.ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * (0.08 + 0.6 * run + 0.5 * hump(0.04, 0.12, v)); });
    h.eyes.forEach((e) => { e.scale.y = blink(v, 0.03, 0.57) * (1 - 0.6 * joy); e.scale.x = e.scale.z = 1 + 0.25 * hump(0.04, 0.13, v); });
    h.tongue.visible = true; h.tongue.scale.set(1, max(0.05, joy + 0.6 * S(0.5, 0.55, v) * (1 - S(0.68, 0.72, v))), 1);
    tail.rotation.x = 0.7 * sin(u * TAU * 34) * S(0.46, 0.52, v) + 0.12 * sin(u * TAU * 10);
    // pages: the next one stands in the box, travels in the dog's mouth, waits, then takes the old one's place at once
    G.updateMatrixWorld(true); const held = G.worldToLocal(h.H.localToWorld(V().set(0.43, -0.06, 0))).add(V().set(0, 0.45, 0.02));
    const grab = S(0.27, 0.32, v), put = S(0.7, 0.745, v), fold = S(0.69, 0.75, v);
    const inBox = V().set(PILE, 0.92, -0.05), onStand = V().set(BOOK, BY, -0.06);
    next.position.lerpVectors(inBox, held, grab); next.position.lerp(onStand, put); next.position.y += 0.22 * sin(PI * put);
    const k = L(L(0.66, 0.72, grab), 1, put); next.scale.set(k, k, k); next.rotation.set(0, 0, 0.05 * sin(u * TAU * 24) * run); next.visible = true;
    // the read page swings shut and drops behind the stand; then it comes up again in the far box
    const rise = S(0.8, 0.94, v);
    if (v < 0.78) { now.position.set(BOOK + 0.3 * fold, BY - 0.55 * fold, -0.06 - 0.12 * fold); now.scale.set(max(0.001, 1 - fold), 1 - 0.5 * fold, 1); now.visible = fold < 0.98; }
    else { now.position.set(PILE, L(0.3, 0.92, rise), -0.05); now.scale.setScalar(0.66 * max(0.001, S(0.8, 0.86, v))); now.visible = rise > 0.02; }
    now.rotation.set(0, 0, 0);
    // the reading line creeps down the page; at the bottom the page is turned
    const read = S(0.0, 0.66, v); mark.position.set(BOOK, L(BY + 0.4, BY - 0.38, read), 0.075); mark.scale.setScalar(max(0.001, S(0.0, 0.04, v) * (1 - S(0.67, 0.71, v)) + S(0.95, 1, v) * 0)); mark.visible = v < 0.71;
    const flick = hump(0.66, 0.76, v), glee = S(0.74, 0.79, v) * (1 - S(0.92, 0.99, v));
    arms.forEach(({ g, s }) => { g.rotation.z = -2.2 * glee * 1 + 0.25 - 0.55 * flick * (s > 0 ? 1 : 0); g.rotation.x = -s * 0.25 * glee; });
    head.rotation.z = L(0.05, 0.32, read) * (1 - glee) - 0.2 * glee; hips.position.y = 0.52 + 0.1 * glee * Math.abs(sin(v * TAU * 7));
    reyes.forEach((e) => { e.scale.y = blink(v, 0.2, 0.5) * (1 - 0.65 * glee); }); mouth.scale.set(0.5, 0.25 + 1.0 * glee, 1.2);
    sparks.forEach((g, i) => { const q = S(0.73, 0.77, v) * (1 - S(0.86, 0.92, v)); g.scale.setScalar(max(0.001, q * (1 + 0.15 * sin(u * TAU * 30 + i)))); g.visible = q > 0.02; });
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
// a flat painted stall front: shutters for jaws, nothing behind it
function angler() {
  const G = new THREE.Group(), A = grp(G, -0.3, 0, 0), skin = '#4b2f73', belly = '#6a4596', D = 0.05;
  const flat = (p, pts, c, z, d = D) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return add(p, new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), c, 0, 0, z - d / 2); };
  // the front, in four boards round the hatch
  bx(A, skin, 1.4, 0.62, D, 0, 1.43, 0); bx(A, skin, 1.4, 0.34, D, 0, 0.29, 0); for (const s of [-1, 1]) bx(A, skin, 0.18, 0.66, D, s * 0.61, 0.79, 0);
  bx(A, '#160a1c', 1.04, 0.66, 0.015, 0, 0.79, -0.018);
  for (const s of [-1, 1]) for (const y of [0.46, 1.12]) ball(A, '#efe9d6', 0.05, s * 0.52, y, 0.04);
  // scalloped awning edge and legs
  for (let i = 0; i < 7; i++) { const x = -0.6 + i * 0.2, c = i % 2 ? '#c85ad0' : '#efe9d6'; bx(A, c, 0.2, 0.17, D, x, 1.82, 0); const h = add(A, new THREE.CylinderGeometry(0.1, 0.1, D, 16), c, x, 1.735, 0.004); h.rotation.x = PI / 2; }
  for (const s of [-1, 1]) bx(A, '#6b4a3a', 0.09, 0.3, D, s * 0.56, 0.08, 0);
  for (const y of [0.2, 0.36]) bx(A, belly, 1.3, 0.045, D, 0, y, 0.012);
  const eyes = [-1, 1].map((s) => { const e = grp(A, s * 0.34, 1.42, 0.04); const disc = (r, c, x, y, z) => { const o = add(e, new THREE.CylinderGeometry(r, r, 0.012, 24), c, x, y, z); o.rotation.x = PI / 2; return o; }; disc(0.19, '#d8ff6a', 0, 0, 0); disc(0.09, INK, 0.05, -0.02, 0.012); disc(0.03, '#ffffff', 0.08, 0.02, 0.02); return e; });
  // the shutters: the top one lifts into an awning, the bottom one drops like a counter
  const jawUp = grp(A, 0, 1.12, 0.06), jawLo = grp(A, 0, 0.46, 0.06);
  for (const [g, dir] of [[jawUp, -1], [jawLo, 1]]) { bx(g, dir < 0 ? belly : '#7d55ad', 1.06, 0.33, D, 0, dir * 0.165, 0); for (let i = 0; i < 6; i++) { const x = -0.44 + i * 0.176 + (dir > 0 ? 0.044 : -0.044); flat(g, [[x - 0.075, dir * 0.31], [x + 0.075, dir * 0.31], [x, dir * 0.47]], '#fbf7e8', 0.028 + (dir > 0 ? 0.004 : 0), 0.02); } }
  // the pole and the padlock
  const lure = grp(G), lk = grp(lure); tube(A, '#c85ad0', [[0.45, 1.84, 0], [0.75, 2.22, 0], [1.14, 2.05, 0.02]], 0.035);
  const cord = rod(G, '#c85ad0', [0, 0, 0], [0, 1, 0], 0.018);
  bx(lk, '#ffc31e', 0.48, 0.38, 0.12, 0, -0.1, 0); bx(lk, '#ffe27a', 0.48, 0.06, 0.14, 0, 0.07, 0); for (const s of [-1, 1]) rod(lk, '#dfe6f8', [s * 0.14, 0.07, 0], [s * 0.14, 0.25, 0], 0.046); add(lk, new THREE.TorusGeometry(0.14, 0.046, 8, 20, PI), '#dfe6f8', 0, 0.25, 0); ball(lk, INK, 0.06, 0, -0.07, 0.065, 1, 1, 0.4); bx(lk, INK, 0.046, 0.12, 0.03, 0, -0.155, 0.068);
  const cur = grp(G); away(cur, true); const ci = grp(cur, -0.11, 0.2, 0); flat(ci, [[0, 0], [0, -0.36], [0.09, -0.27], [0.15, -0.4], [0.22, -0.37], [0.16, -0.24], [0.27, -0.23]], '#ffffff', 0, 0.06);
  const click = grp(G); away(click, true); for (const an of [1.6, 2.5, 3.4]) rod(click, '#fff6c0', [0.13 * cos(an), 0.13 * sin(an), 0], [0.28 * cos(an), 0.28 * sin(an), 0], 0.028);
  const FACE = 0.42, EDGE = 0.55 - PI / 2, P0 = new THREE.Vector3(1.35, 0.38, 0.5), BAIT = new THREE.Vector3(0.93, 1.22, 0.3), M = new THREE.Vector3();
  return { G, tick(u) {
    const come = S(0.06, 0.25, u), tap = hump(0.27, 0.32, u) + hump(0.32, 0.37, u);
    const open = settle(0.37, 0.43, u) * S(0.37, 0.39, u) * (1 - S(0.54, 0.575, u));
    const chew = hump(0.62, 0.66, u) + hump(0.66, 0.7, u);
    const turn = S(0.71, 0.79, u) * (1 - S(0.86, 0.94, u));
    G.rotation.y = lerp(FACE, EDGE, turn);
    A.rotation.z = 0.025 * sin(u * TAU * 3) + 0.06 * hump(0.55, 0.61, u) * sin(u * TAU * 30); A.scale.y = 1 + 0.02 * sin(u * TAU * 4) + 0.05 * chew;
    jawUp.rotation.x = -1.95 * open - 0.14 * chew; jawLo.rotation.x = 1.95 * open + 0.14 * chew;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.17, 0.97) * (1 - 0.8 * win(0.6, 0.71, u, 0.02)); e.position.x = Math.sign(e.position.x) * 0.34; });
    const lx = 1.14, ly = 1.45 + 0.02 * sin(u * TAU * 4) - 0.05 * tap; lure.position.set(lx - 0.3, ly, 0.1); lure.rotation.z = 0.04 * sin(u * TAU * 4 - 1.2) - 0.12 * tap;
    G.updateMatrixWorld(true); const a = G.worldToLocal(A.localToWorld(new THREE.Vector3(1.14, 2.05, 0.02))), b = G.worldToLocal(lk.localToWorld(new THREE.Vector3(0, 0.4, 0)));
    const dv = b.clone().sub(a); cord.position.copy(a).addScaledVector(dv, 0.5); cord.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dv.clone().normalize()); cord.scale.y = dv.length();
    // the pointer: in through the hatch, its tail caught between the teeth, then slurped
    M.set(-0.3, 0.79, 0.12); const in_ = S(0.43, 0.54, u), slurp = S(0.6, 0.66, u), back = S(0.9, 0.99, u);
    if (u < 0.43) { cur.position.lerpVectors(P0, BAIT, come); cur.position.x += 0.04 * tap; cur.position.y += 0.05 * tap; cur.rotation.z = 0; show(cur, 1.35); }
    else if (u < 0.8) { cur.position.lerpVectors(BAIT, M, in_); cur.position.y += 0.2 * sin(PI * in_); cur.position.z += 0.35 * sin(PI * in_); cur.position.z += 0.06 * S(0.54, 0.57, u); cur.position.y -= 0.02 * in_; cur.rotation.z = 2.5 * in_ + 0.35 * sin(u * TAU * 34) * win(0.555, 0.61, u, 0.015); show(cur, 1.35 * (1 - slurp)); }
    else { cur.position.copy(P0); cur.position.x += 0.12 * (1 - back); cur.rotation.z = 0; show(cur, 1.35 * S(0.9, 0.96, u)); }
    click.position.set(BAIT.x - 0.12, BAIT.y + 0.16, 0.42); show(click, win(0.27, 0.39, u, 0.025));
  } };
}
// ---- 9. redirect hoop snake: a ring of arrows, each pointing at the next; a plug goes into its own socket ----------
function hoop() {
  const G = new THREE.Group(), n = 11, COL = ['#3fbf5a', '#f7e27a'];
  const seg = Array.from({ length: n }, (_, i) => { const g = grp(G), c = COL[(i + 1) % 2]; const st = add(g, new THREE.CylinderGeometry(0.062, 0.062, 0.32, 10), c, -0.13, 0, 0); st.rotation.z = -PI / 2; const tip = add(g, new THREE.ConeGeometry(0.2, 0.28, 4), c, 0.07, 0, 0); tip.rotation.z = -PI / 2; tip.scale.z = 0.8; return g; });
  const h = snakeHead(G, '#3fbf5a');
  // the socket it has for a mouth, and the plug it has for a tail
  bx(h.H, '#dfe6f8', 0.09, 0.25, 0.27, 0.29, 0, 0); for (const s of [-1, 1]) bx(h.H, INK, 0.02, 0.11, 0.05, 0.34, 0, s * 0.06);
  const plug = grp(G); bx(plug, '#dfe6f8', 0.16, 0.22, 0.24, -0.04, 0, 0); for (const s of [-1, 1]) bx(plug, '#ffc31e', 0.17, 0.08, 0.04, 0.12, 0, s * 0.06);
  h.tg.visible = false;
  const stars = grp(G); away(stars, true); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; const s = grp(stars, cos(a) * 0.34, 0, sin(a) * 0.34); ball(s, '#ffe14a', 0.075, 0, 0, 0); for (const k of [0, 1]) rod(s, '#ffe14a', k ? [0, -0.12, 0] : [-0.12, 0, 0], k ? [0, 0.12, 0] : [0.12, 0, 0], 0.022); }
  const R = 0.7, cy = R + 0.2;
  return { G, tick(u) {
    const go = S(0.02, 0.52, u), roll = 0.5 * sin(go * TAU), open = S(0.46, 0.8, u) * (1 - S(0.86, 0.998, u)), wob = hump(0.43, 0.57, u) * sin(u * TAU * 16), a0 = 0.55 - roll / R + 0.18 * wob;
    // f: 0 at the head, 1 at the tail
    const flat = (f) => { const sway = 0.07 * sin(u * TAU * 9) * win(0.7, 0.88, u);
      return f < 0.17 ? [0.75 - f * 1.2 + sway * (1 - f / 0.17), 0.17 + 0.65 * (1 - f / 0.17), 0] : [0.55 - (f - 0.17) * 2.45, 0.17, 0.2 * sin((f - 0.17) * 9 + 0.5 * sin(u * TAU * 6)) * S(0.17, 0.3, f)]; };
    const pos = (f) => { const a = a0 - f * (TAU - 0.02), k = S(0, 1, open * 1.15 - 0.15 * f), c = [roll + R * cos(a), cy + R * sin(a), 0], g = flat(f); return [lerp(c[0], g[0], k), lerp(c[1], g[1], k), g[2] * k]; };
    const aim = (o, f) => { const p = pos(f), ahead = pos(f - 0.025), behind = pos(f + 0.025); o.position.set(...p); const t = new THREE.Vector3(ahead[0] - behind[0], ahead[1] - behind[1], ahead[2] - behind[2]).normalize(); o.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), t); return p; };
    seg.forEach((s, i) => aim(s, (i + 1.35) / (n + 1.35)));
    aim(plug, (n + 1.1) / (n + 1.35));
    const p = pos(0.012), q = pos(0.05); h.H.position.set(...p); const ang = Math.atan2(p[1] - q[1], p[0] - q[0]);
    h.H.quaternion.setFromEuler(new THREE.Euler(0, 0, ang)).slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.35 + 0.4 * sin(u * TAU * 8), 0.2 * sin(u * TAU * 11))), S(0.2, 0.9, open)); h.H.scale.setScalar(1.15);
    const out = S(0.5, 1, open); h.eyes.forEach((e, i) => { e.scale.y = min(blink(u, 0.14, 0.4), 1 - 0.45 * out * (0.5 + 0.5 * sin(u * TAU * 10 + i * PI))); });
    away(plug, out > 0.02); seg.forEach((s) => away(s, false));
    show(stars, settle(0.75, 0.8, u) * S(0.75, 0.77, u) * (1 - S(0.85, 0.9, u))); stars.position.set(p[0], p[1] + 0.42, 0); stars.rotation.y = u * TAU * 7;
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
// the neck is a ribbed hose off a drum in its shoulder; mouthfuls are bulges in the hose's own skin
function giraffe() {
  const G = new THREE.Group(), tan = '#f0b23e', spot = '#9a5320', cream = '#fbe2ac';
  const BX = -1.35, B = grp(G, BX, 0, 0); const trunk = grp(B, 0, 0.82, 0); ball(trunk, tan, 0.3, 0, 0, 0, 1.4, 0.95, 0.85);
  for (const s of [-1, 1]) for (const [x, y, r] of [[-0.24, 0.02, 0.11], [0.0, -0.09, 0.1], [0.25, -0.04, 0.095]]) ball(trunk, spot, r, x, y, s * (0.232 - Math.abs(x) * 0.07), 1.1, 1, 0.3);
  for (const s of [-1, 1]) for (const [x, i] of [[-0.29, 0], [0.27, 1]]) { rod(B, tan, [x, 0.8, s * 0.15], [x + (i ? 0.05 : -0.05), 0.09, s * 0.19], 0.085, 0.045); ball(B, '#5a3418', 0.068, x + (i ? 0.06 : -0.04), 0.055, s * 0.19, 1.1, 0.8, 1); }
  const tail = grp(trunk, -0.4, 0.04, 0); tube(tail, tan, [[0, 0, 0], [-0.12, -0.12, 0], [-0.14, -0.38, 0]], 0.035); ball(tail, '#5a3418', 0.075, -0.14, -0.42, 0, 0.9, 1.4, 0.9);
  // the drum in its shoulder: hose colour wound on it, spoked cheeks that turn
  const DR = 0.37, drum = grp(G, BX + 0.14, 1.24, 0); const cyl = (p, r, d, c, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, d, 28), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  const coil = cyl(drum, 0.3, 0.3, tan, 0);
  const cheeks = [-1, 1].map((s) => { const g = grp(drum, 0, 0, s * 0.19); const t = add(g, new THREE.TorusGeometry(DR, 0.045, 8, 32), spot); for (let i = 0; i < 4; i++) { const q = grp(g); q.rotation.z = i * PI / 2; bx(q, cream, 0.06, DR, 0.04, 0, DR / 2, s * 0.012); } cyl(g, DR - 0.02, 0.03, '#b8651f', 0); cyl(g, 0.085, 0.06, cream, 0); return g; });
  const N = 110, R0 = 0.085, neck = Array.from({ length: N }, () => ball(G, tan, R0, 0, 0, 0)), ribs = Array.from({ length: 26 }, () => add(G, new THREE.TorusGeometry(R0, 0.028, 8, 18), spot));
  const H = grp(G); ball(H, tan, 0.21, 0.02, 0, 0, 1.15, 0.95, 0.95); ball(H, cream, 0.14, 0.24, -0.05, 0, 1.3, 0.9, 1); for (const s of [-1, 1]) ball(H, '#5a3418', 0.03, 0.41, -0.01, s * 0.065);
  const horns = [-1, 1].map((s) => { const g = grp(H, -0.03, 0.15, s * 0.09); rod(g, tan, [0, 0, 0], [-0.02, 0.19, s * 0.02], 0.036); ball(g, '#4a2a12', 0.062, -0.02, 0.21, s * 0.02); return g; });
  const ears = [-1, 1].map((s) => { const g = grp(H, -0.1, 0.08, s * 0.16); ball(g, tan, 0.085, -0.04, 0.01, s * 0.08, 0.8, 0.6, 1.7); return g; });
  const eyes = [-1, 1].map((s) => eye(H, 0.11, 0.08, s * 0.18, 0.075));
  const jaw = grp(H, 0.13, -0.12, 0); ball(jaw, cream, 0.09, 0.11, -0.01, 0, 1.6, 0.55, 1);
  rod(G, '#6b4a3a', [1.92, 0, -0.2], [1.92, 2.15, -0.2], 0.09, 0.05);
  const AT = [[1.6, 2.1], [1.68, 1.68], [1.55, 1.28], [1.7, 0.86]];
  const leaves = AT.map(([x, y]) => { rod(G, '#6b4a3a', [1.92, y - 0.2, -0.2], [x + 0.02, y, -0.13], 0.032, 0.02); const g = grp(G, x, y, 0); for (const [a, b, c, r] of [[0, 0, 0, 0.15], [-0.09, 0.05, 0.06, 0.1], [0.09, 0.02, -0.05, 0.1], [0, -0.07, 0.06, 0.09]]) ball(g, '#8fd44a', r, a, b, c); away(g, true); return g; });
  const tick = grp(G); away(tick, true); const disc = add(tick, new THREE.CylinderGeometry(0.27, 0.27, 0.06, 28), '#ffffff'); disc.rotation.x = PI / 2; rod(tick, '#1f9e4a', [-0.16, 0.01, 0.05], [-0.045, -0.11, 0.05], 0.052); rod(tick, '#1f9e4a', [-0.055, -0.11, 0.05], [0.17, 0.14, 0.05], 0.052);
  const T = [0.08, 0.21, 0.34, 0.47], REST = [-0.45, 1.92], HEAD = AT.map(([x, y]) => [x - 0.35, y + 0.03]);
  const keys = (k) => [[0.01, REST[k]], ...T.flatMap((t, i) => [[t - 0.012, HEAD[i][k] - (k ? 0 : 0.16)], [t + 0.01, HEAD[i][k]], [t + 0.03, HEAD[i][k]]]), [0.57, k ? 1.95 : 1.15], [0.86, k ? 1.95 : 1.15], [0.96, REST[k]]];
  const KX = keys(0), KY = keys(1), A0 = new THREE.Vector3(BX + 0.14, 1.53, 0), X = new THREE.Vector3(0, 0, 1);
  return { G, tick(u) {
    const happy = win(0.82, 0.91, u, 0.03), bites = T.reduce((v, t) => max(v, hump(t + 0.008, t + 0.05, u)), 0);
    const hx = kf(u, ...KX), hy = kf(u, ...KY) + 0.012 * sin(u * TAU * 4) - 0.14 * (hump(0.83, 0.865, u) + hump(0.865, 0.9, u));
    const P3 = new THREE.Vector3(hx - 0.1, hy - 0.03, 0), span = max(0.1, P3.x - A0.x);
    const curve = new THREE.CubicBezierCurve3(A0, new THREE.Vector3(A0.x + 0.3 * span, A0.y + 0.42, 0), new THREE.Vector3(P3.x - 0.4 * span, P3.y + 0.2, 0), P3);
    const len = curve.getLength();
    // one long soft swelling per mouthful, from the mouth down into the belly; never more than two on the way
    const TRIP = 0.22;
    let swell = 0;
    const bulge = T.map((t) => { const born = t + 0.012, q = min(1, max(0, (u - born) / TRIP)); const w = S(born, born + 0.035, u) * (1 - S(born + TRIP - 0.01, born + TRIP + 0.012, u)); swell += 0.3 * S(born + TRIP - 0.02, born + TRIP + 0.02, u) * (1 - S(0.8, 0.9, u)) + hump(born + TRIP - 0.035, born + TRIP + 0.055, u); return [q, w]; });
    const fat = (s) => min(1, bulge.reduce((v, [q, w]) => { const at = 0.12 + q * len; return v + w * Math.exp(-(((s - at) / 0.19) ** 2)); }, 0));
    const along = (s) => curve.getPointAt(min(1, max(0, 1 - s / len)));
    neck.forEach((o, i) => { const s = i / (N - 1) * len; o.position.copy(along(s)); o.scale.setScalar(1 + 1.25 * fat(s)); });
    ribs.forEach((o, i) => { const s = 0.17 + i * 0.13; o.visible = s < len - 0.02; o.position.copy(along(s)); o.quaternion.setFromUnitVectors(X, curve.getTangentAt(min(1, max(0, 1 - s / len)))); o.scale.setScalar(S(0, 0.08, len - s)); o.scale.z = 1; });
    const turnAng = -(len - 0.7) / 0.17; cheeks.forEach((c) => { c.rotation.z = turnAng; }); const full = max(0.001, 1 - 0.3 * S(0.6, 2.8, len)); coil.scale.set(full, 1, full);
    const br = sin(u * TAU * 4), sw = min(1.4, swell); trunk.scale.set(1 + 0.12 * sw, 1 + 0.02 * br + 0.32 * sw, 1 + 0.015 * br + 0.25 * sw);
    H.position.set(hx, hy, 0); H.rotation.set(0, -0.3 * happy, -0.1 * bites - 0.4 * (hump(0.83, 0.865, u) + hump(0.865, 0.9, u)) + 0.03 * sin(u * TAU * 4 - 0.8));
    jaw.rotation.z = -0.95 * T.reduce((v, t) => max(v, win(t - 0.033, t + 0.022, u, 0.014)), 0) - 0.14 * win(0.5, 0.58, u) * (0.5 + 0.5 * sin(u * TAU * 22));
    horns.forEach((g, i) => { g.rotation.z = 0.12 * sin(u * TAU * 4 - 1.6 + i); }); ears.forEach((g, i) => { g.rotation.x = (i ? -1 : 1) * (0.1 + 0.12 * sin(u * TAU * 4 - 1.2) - 0.45 * happy); });
    eyes.forEach((e) => { e.scale.y = min(blink(u, 0.63, 0.97), 1 - 0.7 * happy); }); tail.rotation.x = 0.4 * sin(u * TAU * 3) + 0.4 * happy * sin(u * TAU * 14);
    leaves.forEach((g, i) => { const t = T[i], eat = S(t + 0.008, t + 0.032, u), grow = S(0.92 + 0.01 * i, 0.965 + 0.01 * i, u), [x, y] = AT[i];
      g.position.set(lerp(x, x - 0.14, eat * (1 - grow)), y, 0); show(g, u < 0.91 ? 1 - eat : grow); });
    // only when all are down: one tick, from the far end back up the hose to the head
    const r = S(0.73, 0.82, u), q = curve.getPointAt(S(0, 1, r)), sit = S(0.6, 1, r), out = S(0.91, 0.94, u);
    tick.position.set(lerp(q.x, hx - 0.3, sit), lerp(q.y, hy + 0.4, sit), lerp(0.42, 0.15, sit)); show(tick, settle(0.71, 0.745, u) * S(0.71, 0.725, u) * (1 - out) * (1 + 0.15 * hump(0.82, 0.86, u)));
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
sketch('mayfly-internet', mayfly, 1.32, 0.86, 0, 8);
sketch('possum-internet', possumNat, 1.57, 0.75, 0, 9);
sketch('possum-userspace', possumZombie, 1.62, 0.98, 0, 10);
sketch('marmot-internet', marmot, 1.72, 0.98, 0, 9);
sketch('fetch-dog-browser', retriever, 1.8, 0.85, 0, 10);
sketch('fetch-dog-uarch', eager, 1.9, 0.66, 0, 10);
sketch('fetch-dog-kernel-arch', pup, 1.3, 0.65, 0, 9);
sketch('angler-browser', angler, 1.4, 1.1, 0, 9);
sketch('hoop-snake-browser', hoop, 1.3, 0.88, 0, 8);
sketch('hoop-snake-runtime', twins, 1.18, 0.75, 0, 6);
sketch('giraffe-internet', giraffe, 1.7, 1.15, 0, 10);
sketch('bee-browser', bee, 1.38, 0.92, 0, 8);
