// Agent 8's critters: rough models. Creatures face +x.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
// an eye: white ball, dark pupil looking forward and out on side s; returns a setter for open (1) or shut (0)
function eye(p, x, y, z, r, s = Math.sign(z) || 1) {
  const g = grp(p, x, y, z), open = grp(g); ball(open, '#fff6d8', r, 0, 0, 0); ball(open, INK, r * 0.58, r * 0.45, 0.01, s * r * 0.62);
  const shut = grp(g); tube(shut, INK, [[-r, 0.01, s * r * 0.75], [0, -r * 0.5, s * r * 1.05], [r, 0.01, s * r * 0.75]], r * 0.24); shut.visible = false;
  return (o) => { open.visible = o > 0.5; shut.visible = !open.visible; };
}
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };

// ---- meerkats: four pop up one by one, wait for the last, all duck
function meerkat(p, k) {
  const g = grp(p), a = '#d99b52', b = '#f3ddaa', d = '#4a2a1c', parts = [];
  const part = (y) => { const q = grp(g); parts.push([q, y]); return q; };
  const low = part(0.14); ball(low, a, 0.17, 0, 0.14, 0, 1, 1.2, 1);
  const mid = part(0.36); ball(mid, a, 0.15, 0, 0.36, 0, 1, 1.5, 0.95); ball(mid, b, 0.11, 0.08, 0.34, 0, 0.8, 1.7, 0.9);
  const sh = part(0.55); for (const s of [-1, 1]) { seg(sh, a, [0.04, 0.56, s * 0.13], [0.17, 0.42, s * 0.1], 0.045, 0.035); ball(sh, d, 0.042, 0.18, 0.4, s * 0.09); }
  const hp = part(0.76), H = grp(hp, 0.02, 0.76, 0); ball(H, a, 0.16, 0, 0, 0, 1.05, 0.95, 1); ball(H, b, 0.09, 0.14, -0.04, 0, 1.6, 0.8, 0.9); ball(H, INK, 0.04, 0.29, -0.02, 0);
  for (const s of [-1, 1]) { ball(H, d, 0.085, 0.085, 0.035, s * 0.105); eye(H, 0.11, 0.04, s * 0.135, 0.05, s); ball(H, d, 0.055, -0.05, 0.11, s * 0.13, 0.7, 1, 1); }
  const tl = part(0.12); tube(tl, a, [[-0.1, 0.12, 0], [-0.3, 0.05, 0.02], [-0.42, 0.12, 0.05]], 0.035); ball(tl, d, 0.055, -0.43, 0.13, 0.05);
  return { g, H, set(r, turn) { g.position.y = -(1 - r) * 0.95; parts.forEach(([q, y]) => { q.visible = y + g.position.y > 0.03; }); H.rotation.y = turn; } };
}
function meerkats() {
  const G = new THREE.Group(), at = [[-1.14, 0], [-0.38, 0], [0.38, 0], [1.14, 0]];
  const K = at.map(([x, z], k) => { const h = add(G, new THREE.TorusGeometry(0.22, 0.065, 8, 18), '#8b8b98', x, 0.02, z); h.rotation.x = Math.PI / 2; const o = add(G, new THREE.CylinderGeometry(0.21, 0.21, 0.02, 18), INK, x, 0.005, z); const M = meerkat(G, k); M.g.position.set(x, 0, z); return M; });
  return { G, tick(u) { K.forEach((M, k) => {
    const t = 0.02 + k * 0.15, r = S(t, t + 0.09, u) * (1 - S(0.84, 0.9, u)), all = u > 0.6 && u < 0.84;
    M.set(r, all ? -0.9 * S(0.62, 0.66, u) + 0.9 * S(0.76, 0.8, u) : -0.15);
    M.g.position.y += 0.12 * sin(Math.PI * S(t + 0.06, t + 0.13, u));
  }); } };
}

// ---- magpie: plucks a minute mark off the dial and hides it under a wing
function magpie() {
  const G = new THREE.Group(), k = '#1b1d30', blue = '#2f6fd0', w = '#f4f1e6', gold = '#ffb628';
  // the dial behind: an open half rim with marks and one hand
  add(G, new THREE.TorusGeometry(1.0, 0.045, 8, 40, Math.PI), '#8c8c96', 0.15, 0.02, -0.56); bx(G, '#8c8c96', 2.05, 0.08, 0.08, 0.15, 0.04, -0.56); rod(G, '#c8c8d2', [0.15, 0.04, -0.56], [0.55, 0.68, -0.56], 0.028);
  const marks = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.04 + 0.92 * i / 8), q = bx(G, gold, 0.17, 0.055, 0.05, 0.15 + cos(a) * 0.85, 0.02 + sin(a) * 0.85, -0.54); q.rotation.z = a; marks.push(q); }
  const P = grp(G), B = grp(P, 0, 0.5, 0);
  ball(B, k, 0.27, 0, 0, 0, 1.35, 0.95, 0.9); ball(B, w, 0.22, 0.06, -0.08, 0, 1.3, 0.85, 1.08);
  const tail = grp(B, -0.3, 0.05, 0); seg(tail, k, [0, 0, 0], [-0.35, 0.16, 0], 0.09, 0.075); seg(tail, blue, [-0.35, 0.16, 0], [-0.68, 0.34, 0], 0.085, 0.045);
  const H = grp(B, 0.3, 0.2, 0); ball(H, k, 0.19, 0, 0, 0); rod(H, '#444a5c', [0.14, 0, 0], [0.42, -0.04, 0], 0.075, 0.01);
  for (const s of [-1, 1]) eye(H, 0.09, 0.05, s * 0.15, 0.07, s);
  const held = bx(H, gold, 0.06, 0.2, 0.07, 0.4, -0.05, 0);
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.1, 0.08, s * 0.25); ball(g, blue, 0.2, -0.17, -0.03, 0, 1.55, 0.7, 0.28); ball(g, w, 0.1, -0.02, 0.0, s * 0.03, 1.5, 0.9, 0.35); ball(g, k, 0.1, -0.42, -0.06, 0, 1.6, 0.5, 0.3); return g; });
  const tucked = bx(B, gold, 0.2, 0.06, 0.05, -0.05, -0.03, 0.29);
  const legs = [-1, 1].map((s) => { const g = grp(P, -0.02, 0.36, s * 0.11); rod(g, '#6a6470', [0, 0, 0], [0, -0.34, 0], 0.03); rod(g, '#6a6470', [-0.04, -0.34, 0], [0.13, -0.34, 0], 0.03); return g; });
  return { G, tick(u) {
    // walk in, peck back at the dial, lift a wing and stow it, strut back
    const go = S(0, 0.3, u), back = S(0.74, 0.98, u), walking = u < 0.3 || (u > 0.74 && u < 0.98);
    P.position.x = -0.75 + 1.1 * go - 1.1 * back;
    const turnBack = S(0.3, 0.37, u) * (1 - S(0.55, 0.61, u)), about = S(0.69, 0.74, u) * (1 - S(0.96, 1, u));
    P.rotation.y = 1.9 * turnBack + Math.PI * about;
    const w2 = walking ? sin(u * TAU * 12) : 0; legs.forEach((l, i) => { l.rotation.z = 0.55 * w2 * (i ? 1 : -1); });
    B.position.y = 0.5 + 0.06 * Math.abs(w2);
    const peck = S(0.38, 0.45, u) * (1 - S(0.5, 0.55, u)); B.rotation.z = 0.35 * peck; H.position.set(0.3 + 0.05 * peck + (walking ? 0.07 * sin(u * TAU * 12) : 0), 0.2 + 0.22 * peck, 0);
    const lift = S(0.55, 0.61, u) * (1 - S(0.67, 0.72, u)); wings.forEach((g, i) => { g.rotation.x = (i ? -1 : 1) * 1.25 * lift; g.rotation.z = -0.5 * lift; });
    H.rotation.y = 0; H.rotation.z = -1.0 * S(0.57, 0.62, u) * (1 - S(0.67, 0.72, u));
    held.visible = u > 0.46 && u < 0.63; tucked.visible = u >= 0.63 && u < 0.97;
    marks[6].visible = u < 0.46 || u > 0.97; marks.forEach((q) => q.scale.setScalar(1)); if (u > 0.38 && u < 0.46) marks[6].scale.setScalar(1.6);
  } };
}

// ---- water bears. Constant: mint body, pink snout ring, big eyes, eight stubby legs
const MINT = '#66d9b8', MINT2 = '#3fae96', SNOUT = '#f08fae';
function bear(p, n, r, step) {
  const g = grp(p), body = grp(g, 0, r + 0.12, 0), legs = [];
  for (let i = 0; i < n; i++) ball(body, i % 2 ? MINT2 : MINT, r * (i === 1 || i === 2 ? 1.06 : 0.95), -i * step, 0, 0, 0.95, 1, 1);
  const H = grp(body, r * 0.95, 0.02, 0); ball(H, MINT, r * 0.82, 0, 0, 0); rod(H, MINT, [r * 0.5, -r * 0.1, 0], [r * 1.05, -r * 0.18, 0], r * 0.38, r * 0.3);
  const lip = add(H, new THREE.TorusGeometry(r * 0.25, r * 0.11, 8, 14), SNOUT, r * 1.07, -r * 0.19, 0); lip.rotation.y = Math.PI / 2; ball(H, INK, r * 0.14, r * 1.06, -r * 0.19, 0);
  const eyes = [-1, 1].map((s) => eye(H, r * 0.34, r * 0.34, s * r * 0.68, r * 0.25, s));
  const L = [0, 1, 2, 3].map((i) => -(i / 3) * step * (n - 1));
  L.forEach((x, i) => { for (const s of [-1, 1]) { const q = grp(body, x, -r * 0.55, s * r * 0.7); seg(q, MINT2, [0, 0, 0], [0.02, -r * 0.62, s * r * 0.28], r * 0.24, r * 0.19); for (const d of [-1, 0, 1]) ball(q, PALE, r * 0.07, 0.02 + r * 0.17, -r * 0.75, s * r * 0.28 + d * r * 0.1); legs.push([q, i + (s > 0 ? 1 : 0)]); } });
  return { g, body, H, eyes, walk(t, amp = 0.45) { legs.forEach(([q, ph]) => { q.rotation.z = amp * sin(t + ph * Math.PI); }); } };
}
function barrel(p, r) {
  const g = grp(p); for (let i = 0; i < 4; i++) ball(g, i % 2 ? MINT2 : MINT, r, (i - 1.5) * r * 0.36, 0, 0, 0.42, i === 0 || i === 3 ? 0.88 : 1, i === 0 || i === 3 ? 0.88 : 1);
  for (const s of [-1, 1]) tube(g, INK, [[r * 0.5, r * 0.28, s * r * 0.86], [r * 0.34, r * 0.16, s * r * 0.98], [r * 0.18, r * 0.28, s * r * 0.97]], r * 0.06);
  const lip = add(g, new THREE.TorusGeometry(r * 0.2, r * 0.09, 8, 14), SNOUT, r * 0.82, -r * 0.12, 0); lip.rotation.y = Math.PI / 2;
  return g;
}
function bearSmram() {
  const G = new THREE.Group(), B = bear(G, 4, 0.27, 0.23), R = barrel(G, 0.32);
  // an open drawer in a small cabinet at the right
  const D = grp(G, 0.95, 0, 0), wood = '#9a5a30', dark = '#6a3a22';
  bx(D, wood, 0.72, 0.06, 0.72, 0, 0.03, 0); for (const z of [-0.33, 0.33]) bx(D, wood, 0.72, 0.3, 0.06, 0, 0.19, z); bx(D, wood, 0.06, 0.3, 0.6, -0.33, 0.19, 0); bx(D, dark, 0.07, 0.34, 0.74, 0.35, 0.2, 0); ball(D, '#e8c868', 0.07, 0.42, 0.22, 0);
  const lid = bx(D, dark, 0.72, 0.08, 0.72, 0, 0.4, 0);
  return { G, tick(u) {
    const walk = S(0, 0.22, u), curl = S(0.24, 0.3, u), un = S(0.76, 0.82, u), rolled = curl > 0.5 && un < 0.5;
    const x0 = -0.75 + 0.55 * walk + (u > 0.82 ? 0 : 0) + 0.0;
    B.g.visible = !rolled; R.visible = rolled;
    const sq = rolled ? 0 : u < 0.5 ? curl * 2 : (1 - un) * 2; B.g.scale.set(1 - 0.42 * sq, 1 + 0.12 * sq, 1); B.g.position.x = u < 0.5 ? x0 : -0.2 - 0.55 * S(0.84, 1, u);
    B.walk(u < 0.24 ? u * TAU * 13 : u > 0.84 ? u * TAU * 13 : 1.2, 0.5);
    // the barrel rolls over, hops into the drawer, waits under the lid, hops back
    const inn = S(0.33, 0.46, u), out = S(0.62, 0.74, u), f = inn - out;
    R.position.set(-0.3 + 1.25 * f, 0.36 - 0.16 * f + 0.75 * sin(Math.PI * f), 0); R.rotation.z = -TAU * f;
    const shut = S(0.47, 0.5, u) * (1 - S(0.58, 0.62, u)); lid.position.set(-0.55 * (1 - shut), 0.4 + 0.0 * shut, -0.0); lid.visible = shut > 0.02; R.visible = rolled && shut < 0.95;
  } };
}
function bearKern() {
  const G = new THREE.Group(), B = bear(G, 2, 0.23, 0.22), R = barrel(G, 0.27);
  // a brass bell on a post, much bigger than the bear
  bx(G, '#6c7088', 0.09, 1.45, 0.09, 0.95, 0.72, -0.12); bx(G, '#6c7088', 0.55, 0.08, 0.09, 0.72, 1.42, -0.12);
  const bell = grp(G, 0.5, 1.4, -0.12); add(bell, new THREE.CylinderGeometry(0.11, 0.3, 0.38, 18), '#f0b73a', 0, -0.25, 0); ball(bell, '#f0b73a', 0.12, 0, -0.07, 0); add(bell, new THREE.CylinderGeometry(0.34, 0.34, 0.06, 18), '#c98a22', 0, -0.45, 0); ball(bell, '#7a5018', 0.08, 0, -0.52, 0);
  const rings = [0, 1].map((i) => { const t = add(G, new THREE.TorusGeometry(0.42, 0.025, 6, 30), '#ffe58a', 0.5, 1.05, 0.0); return t; });
  return { G, tick(u) {
    const ring = S(0.36, 0.4, u) * (1 - S(0.62, 0.7, u)), curl = u > 0.4 && u < 0.76;
    bell.rotation.z = 0.7 * ring * sin((u - 0.36) * TAU * 9);
    rings.forEach((t, i) => { const f = ((u - 0.38) * 5 + i * 0.5) % 1; t.visible = ring > 0.5 && u > 0.38; t.scale.setScalar(0.7 + 0.8 * f); });
    B.g.visible = !curl; R.visible = curl;
    const x = -0.85 + 0.75 * S(0, 0.38, u) - 0.75 * S(0.86, 1, u); // backs home at the end
    B.g.position.x = x; B.walk(u < 0.38 || u > 0.8 ? u * TAU * 14 : 0, 0.6);
    const shock = curl ? Math.abs(sin((u - 0.4) * TAU * 7)) * (1 - S(0.46, 0.72, u)) : 0;
    R.position.set(-0.2, 0.25 + 0.55 * shock, 0); R.rotation.z = shock * 0.8;
  } };
}

// ---- latch clam: hasped shut, eyes peeking, clamps when something comes near
function shellHalf(up) {
  const geo = new THREE.SphereGeometry(0.72, 48, 16, 0, TAU, 0, Math.PI / 2), P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x + 0.72), rib = 1 + 0.1 * cos(a * 16) * min(1, (x + 0.72) / 0.6); P.setXYZ(i, x * rib, y * 0.62 * rib + 0.05 * cos(a * 16) * (1 - y / 0.72), z * rib); }
  geo.computeVertexNormals(); if (!up) geo.scale(1, -0.7, 1); return geo;
}
function clam() {
  const G = new THREE.Group(), C = grp(G, -0.15, 0.34, 0), shell = '#8f6ad6', lip = '#e8c8ff', iron = '#8d98a8';
  const hinge = grp(C, -0.72, 0, 0), top = grp(hinge, 0.72, 0, 0), bot = grp(C);
  add(bot, shellHalf(false), shell); add(top, shellHalf(true), shell);
  const rim = (p) => { const pts = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU; pts.push([cos(a) * 0.72, 0.035 * sin(a * 9), sin(a) * 0.72]); } tube(p, lip, pts, 0.045); }; rim(top); rim(bot);
  const inside = add(bot, new THREE.CylinderGeometry(0.66, 0.66, 0.03, 32), '#2a1440', 0, -0.01, 0);
  const pearl = ball(bot, '#fffbe8', 0.14, -0.15, 0.1, 0);
  const eyes = [-1, 1].map((s) => { const g = grp(bot, 0.5, 0, s * 0.3); rod(g, '#e88aa0', [0, 0, 0], [0.12, 0.13, s * 0.03], 0.05); const e = grp(g, 0.14, 0.17, s * 0.035); ball(e, '#fff6d8', 0.115, 0, 0, 0); ball(e, INK, 0.065, 0.07, 0, s * 0.04); return g; });
  // the hasp: a plate on the lower shell, a staple and strap over the lip
  bx(bot, iron, 0.09, 0.24, 0.2, 0.8, -0.1, 0); const strap = grp(top, 0.77, 0.05, 0); bx(strap, iron, 0.07, 0.22, 0.14, 0.02, -0.02, 0); const lock = add(bot, new THREE.TorusGeometry(0.09, 0.028, 8, 16), '#e8c868', 0.88, -0.14, 0); lock.rotation.y = Math.PI / 2; bx(bot, '#e8c868', 0.1, 0.16, 0.2, 0.89, -0.27, 0);
  // a curious probe that comes too near
  const probe = grp(G); rod(probe, '#f0b35a', [0, 0, 0], [0.5, 0.45, 0], 0.045); ball(probe, '#ffdf9a', 0.11, 0, 0, 0);
  return { G, tick(u) {
    const peek = S(0.08, 0.2, u) * (1 - S(0.56, 0.6, u)) + S(0.8, 0.86, u) * (1 - S(0.95, 0.99, u)); const open = peek + 0.0;
    hinge.rotation.z = 0.04 + 0.34 * open;
    const look = sin(u * TAU * 4); eyes.forEach((g, i) => { g.visible = true; const k = max(0.02, S(0.12, 0.24, u) * (1 - S(0.52, 0.55, u)) + S(0.82, 0.86, u) * (1 - S(0.93, 0.96, u))); g.scale.set(k, k, k); g.rotation.y = 0.5 * look * S(0.24, 0.3, u); });
    const near = S(0.34, 0.54, u) * (1 - S(0.7, 0.86, u)); probe.position.set(1.3 - 0.24 * near, 0.62 - 0.2 * near, 0.1); probe.visible = u > 0.3 && u < 0.86;
    const slam = S(0.57, 0.6, u) * (1 - S(0.6, 0.72, u)); C.position.y = 0.34 + 0.12 * slam * Math.abs(sin(u * TAU * 12)); C.rotation.z = 0.05 * slam * sin(u * TAU * 16); strap.visible = true;
    pearl.visible = open > 0.3;
  } };
}

// ---- dolphin: two arcs a loop, the near eye shut on one and open on the next
function dolphin() {
  const G = new THREE.Group(), a = '#4fa8d8', b = '#d8eef8';
  bx(G, '#27364f', 2.7, 0.1, 1.0, 0, -0.05, 0);
  const foam = [-0.85, 0.85].map((x) => { const t = add(G, new THREE.TorusGeometry(0.2, 0.04, 6, 20), PALE, x, 0.01, 0); t.rotation.x = Math.PI / 2; return t; });
  const D = grp(G), body = grp(D);
  const prof = (x) => [x, 0.06 - 0.3 * x * x];
  for (let i = 0; i <= 14; i++) { const x = -0.6 + i * 0.075, r = 0.06 + 0.2 * Math.pow(sin(Math.PI * min(0.93, (i + 1.6) / 16.5)), 1.3); const [px, py] = prof(x); ball(body, a, r, px, py, 0, 1.2, 1, 0.85); if (i > 3 && i < 13) ball(body, b, r * 0.82, px, py - r * 0.34, 0, 1.2, 0.85, 0.98); }
  ball(body, a, 0.19, 0.46, 0.02, 0); rod(body, a, [0.56, -0.03, 0], [0.82, -0.12, 0], 0.085, 0.045); ball(body, a, 0.045, 0.82, -0.12, 0);
  const fin = add(body, new THREE.ConeGeometry(0.15, 0.34, 4), a, -0.08, 0.34, 0); fin.rotation.z = 0.55; fin.scale.z = 0.25;
  for (const s of [-1, 1]) { const f = ball(body, a, 0.14, 0.18, -0.2, s * 0.24, 0.6, 1.5, 0.25); f.rotation.z = -0.7; f.rotation.x = -s * 0.5; }
  const fl = grp(body, -0.64, -0.08, 0); for (const s of [-1, 1]) { const q = ball(fl, a, 0.13, -0.08, 0, s * 0.14, 0.8, 0.3, 1.5); q.rotation.y = -s * 0.5; }
  const eyes = [-1, 1].map((s) => eye(body, 0.5, 0.07, s * 0.175, 0.075, s));
  const zz = grp(G); const Z = (p, s) => { for (const y of [0.5, -0.5]) bx(p, PALE, s, s * 0.22, 0.03, 0, y * s, 0); const d = bx(p, PALE, s * 1.25, s * 0.22, 0.03, 0, 0, 0); d.rotation.z = 0.75; }; const z1 = grp(zz); Z(z1, 0.13); const z2 = grp(zz, 0.2, 0.18, 0); Z(z2, 0.09);
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, f = (u * 2) % 1, g = S(0, 1, f) * 0.5 + f * 0.5;
    const x = -0.75 + 1.5 * g, y = -0.45 + 1.4 * sin(Math.PI * f);
    D.position.set(x, y, 0); D.rotation.z = Math.atan2(1.4 * Math.PI * cos(Math.PI * f), 2.4) * 0.85; D.scale.setScalar(0.92);
    fl.rotation.z = 0.4 * sin(u * TAU * 8);
    D.updateMatrixWorld(true); const wp = new THREE.Vector3(); body.traverse((o) => { if (o.isMesh) o.visible = o.getWorldPosition(wp).y > 0.04; }); eyes.forEach((set, i) => set(i === 1 ? (half ? 1 : 0) : (half ? 0 : 1)));
    foam.forEach((t, i) => { const near = i === 0 ? f < 0.3 : f > 0.7; t.visible = near; t.scale.setScalar(0.6 + (i === 0 ? f : f - 0.7) * 3); });
    zz.visible = half === 0 && f > 0.25 && f < 0.75; zz.position.set(x + 0.15, y + 0.55, 0.2);
  } };
}

// ---- snails. Constant: butter-yellow foot with a coral stripe, two tall eye stalks with big eyes
const BUTTER = '#e9d85c', CORAL = '#e8705a';
function snailBody(p, soft = 0) {
  const g = grp(p), F = grp(g);
  ball(F, BUTTER, 0.18, 0, 0.11, 0, 3.6, 0.65, 1.15); tube(F, CORAL, [[-0.55, 0.12, 0.19], [0, 0.14, 0.215], [0.5, 0.12, 0.19]], 0.022); tube(F, CORAL, [[-0.55, 0.12, -0.19], [0, 0.14, -0.215], [0.5, 0.12, -0.19]], 0.022);
  const H = grp(F, 0.56, 0.2, 0); ball(H, BUTTER, 0.2, 0, 0, 0, 1, 1.15, 0.95); tube(H, INK, [[0.19, -0.04, -0.07], [0.205, -0.08, 0], [0.19, -0.04, 0.07]], 0.016);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.03, 0.14, s * 0.1); rod(q, BUTTER, [0, 0, 0], [0.09, 0.34, s * 0.08], 0.045, 0.035); eye(q, 0.1, 0.39, s * 0.09, 0.105, s); return q; });
  return { g, F, H, stalks, wave(u, n = 2) { stalks.forEach((q, i) => { q.rotation.z = 0.22 * sin(u * TAU * n + i * 2.2); }); } };
}
function snailJit() {
  const G = new THREE.Group(), W = grp(G), B = snailBody(W);
  const P = grp(W, -0.18, 0.2, 0), soft = grp(P), hard = grp(P);
  const prof = [[0.02, 0], [0.26, 0.02], [0.38, 0.2], [0.36, 0.42], [0.3, 0.52], [0.36, 0.6], [0.3, 0.6], [0.25, 0.52]].map(([x, y]) => new THREE.Vector2(x, y));
  add(soft, new THREE.LatheGeometry(prof, 24), '#f0903a'); add(hard, new THREE.LatheGeometry(prof, 8), '#5a6478');
  for (const y of [0.16, 0.38]) { const t = add(hard, new THREE.TorusGeometry(0.385, 0.035, 6, 8), '#b8c4d8', 0, y, 0); t.rotation.x = Math.PI / 2; t.rotation.z = Math.PI / 8; }
  const melt = add(P, new THREE.CylinderGeometry(0.29, 0.29, 0.04, 24), '#ffe86a', 0, 0.56, 0), bubbles = [0, 1, 2].map((i) => ball(P, '#fff4a8', 0.07, -0.15 + i * 0.14, 0.6, (i - 1) * 0.1));
  const hinge = grp(P, -0.34, 0.62, 0), lid = grp(hinge, 0.34, 0, 0); add(lid, new THREE.CylinderGeometry(0.37, 0.37, 0.08, 16), '#b8c4d8', 0, 0, 0); ball(lid, '#5a6478', 0.09, 0, 0.09, 0);
  const drops = [0, 1, 2].map((i) => ball(G, '#ffc23a', 0.08, 0, 0, 0, 1, 1.5, 1));
  return { G, tick(u) {
    const open = 1 - S(0.42, 0.5, u) + S(0.92, 1, u), filling = open > 0.5;
    hinge.rotation.z = 2.0 * open; soft.visible = filling; hard.visible = !filling; melt.visible = filling; bubbles.forEach((q, i) => { q.visible = filling; q.position.y = 0.58 + 0.08 * Math.abs(sin(u * TAU * 7 + i * 2)); });
    const x = -0.45 + 0.8 * S(0.52, 0.72, u) - 0.8 * S(0.74, 0.92, u); W.position.x = x;
    const crawl = !filling ? sin(u * TAU * 14) : 0; B.F.scale.set(filling ? 1 + 0.04 * sin(u * TAU * 4) : 1 + 0.12 * crawl, filling ? 0.8 : 1.05 - 0.08 * crawl, filling ? 1.15 : 1); B.H.position.y = filling ? 0.17 : 0.24;
    B.wave(u, filling ? 3 : 7); if (filling) B.stalks.forEach((q) => { q.rotation.z += 0.55; });
    drops.forEach((d, i) => { const f = (u * 7 + i / 3) % 1; d.visible = u < 0.4; d.position.set(x - 0.18 + 0.02, 1.55 - 0.75 * f, 0); });
  } };
}
function coil(p, c1, c2, R) { // a flat round spiral shell
  const g = grp(p); ball(g, c1, R, 0, 0, 0, 1, 1, 0.5);
  for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.2, r = R * 0.82 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * (R * 0.5 * Math.sqrt(max(0, 1 - (r / R) ** 2)) + 0.012)]); } tube(g, c2, pts, 0.032); }
  return g;
}
function snailMicro() {
  const G = new THREE.Group();
  // the glazing: a pane in its frame, the snail stuck to its face
  bx(G, '#34506a', 2.1, 2.3, 0.06, 0, 0.0, -0.34); for (const x of [-1.05, 0, 1.05]) bx(G, '#8d9ab0', 0.07, 2.34, 0.08, x, 0, -0.3); for (const y of [-1.15, 1.15]) bx(G, '#8d9ab0', 2.17, 0.07, 0.08, 0, y, -0.3);
  const lamp = grp(G, -0.72, 0.82, -0.2), on = grp(lamp), off = grp(lamp); ball(on, '#fff2a0', 0.19, 0, 0, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; rod(on, '#ffd84a', [cos(a) * 0.23, sin(a) * 0.23, 0], [cos(a) * 0.34, sin(a) * 0.34, 0], 0.025); } ball(off, '#2a2d3c', 0.19, 0, 0, 0);
  const W = grp(G, 0.12, 0, 0), R = grp(W); R.rotation.z = Math.PI / 2; const B = snailBody(R); B.g.position.y = -0.12;
  const sh = coil(R, '#5f7fd8', '#c8d8ff', 0.45); sh.position.set(-0.14, 0.4, 0);
  const crack = grp(sh, 0, 0, 0.245); tube(crack, INK, [[-0.2, 0.28, -0.02], [-0.06, 0.12, 0], [-0.13, 0.02, 0.01], [0.02, -0.14, 0.01], [-0.04, -0.3, -0.03]], 0.025);
  const plaster = grp(G), P = (rz) => { const s = grp(plaster); s.rotation.z = rz; bx(s, '#f2b88a', 0.52, 0.15, 0.04, 0, 0, 0); bx(s, '#fbe3c8', 0.15, 0.13, 0.05, 0, 0, 0); }; P(0.75); P(-0.75);
  return { G, tick(u) {
    const lit = u < 0.5 || u > 0.74; on.visible = lit; off.visible = !lit;
    const climb = S(0.02, 0.48, u), slide = S(0.54, 0.72, u), y = -0.5 + 0.86 * (climb - slide); W.position.y = y;
    B.F.scale.x = 1 + (u < 0.48 ? 0.1 * sin(u * TAU * 10) : 0); B.wave(u, lit ? 5 : 1); if (!lit) B.stalks.forEach((q) => { q.rotation.z -= 0.6; });
    // where the shell's face is, on the pane
    const cx = 0.12 - 0.4, cy = y - 0.14;
    const drop = S(0.5, 0.64, u), fresh = S(0.76, 0.86, u);
    if (u < 0.5) { plaster.position.set(cx, cy, 0.42); plaster.rotation.z = 0; plaster.visible = true; }
    else if (u < 0.66) { plaster.position.set(cx - 0.3 * drop, cy - 1.0 * drop * drop, 0.42 + 0.1 * drop); plaster.rotation.z = 2.4 * drop; plaster.visible = drop < 0.95; }
    else if (u < 0.76) plaster.visible = false;
    else { plaster.visible = true; plaster.position.set(cx + 0.95 * (1 - fresh), cy + 0.35 * (1 - fresh), 0.42 + 0.3 * (1 - fresh)); plaster.rotation.z = -3 * (1 - fresh); }
  } };
}
function snailLandauer() {
  const G = new THREE.Group(), W = grp(G), B = snailBody(W);
  // a tall pointed shell: stacked whorls shrinking to a tip, leaning back
  const sh = grp(W, -0.12, 0.3, 0); sh.rotation.z = 0.7;
  let y = 0; for (let i = 0; i < 6; i++) { const r = 0.29 * Math.pow(0.78, i); const t = add(sh, new THREE.SphereGeometry(r, 16, 12), i % 2 ? '#e35fb0' : '#8a55c8', 0, y, 0); t.scale.set(1.08, 0.72, 1.08); y += r * 0.95; } const tip = add(sh, new THREE.ConeGeometry(0.06, 0.18, 8), '#ffd0ee', 0, y + 0.02, 0);
  const dots = []; for (let i = 0; i < 12; i++) { const q = add(G, new THREE.OctahedronGeometry(0.085), i % 2 ? '#7ff0ff' : '#ffe870', -1.2 + i * 0.13, 0.08, i % 2 ? 0.07 : -0.07); dots.push(q); }
  const answer = ball(G, '#ffffff', 0.13, 0, 0.14, 0.0), rays = grp(G); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(rays, '#ffe870', [cos(a) * 0.18, sin(a) * 0.18, 0], [cos(a) * 0.3, sin(a) * 0.3, 0], 0.022); }
  const X0 = -0.6, X1 = 0.4;
  return { G, tick(u) {
    const out = S(0.02, 0.4, u), rev = S(0.56, 0.94, u), x = X0 + (X1 - X0) * (out - rev); W.position.x = x;
    const moving = (u > 0.02 && u < 0.4) || (u > 0.56 && u < 0.94); B.F.scale.x = 1 + (moving ? 0.09 * sin(u * TAU * 12) : 0); B.wave(u, 4);
    dots.forEach((q) => { const tail = x - 0.62; q.visible = q.position.x < tail && q.position.x > X0 - 0.62; q.rotation.y = u * TAU * 4 + q.position.x * 5; q.scale.setScalar(0.8 + 0.35 * sin(u * TAU * 6 + q.position.x * 9)); });
    const born = S(0.4, 0.46, u); answer.visible = u > 0.4; answer.position.set(1.35, 0.14 + 0.45 * sin(Math.PI * born) + 0.55 * S(0.46, 0.56, u), 0); rays.visible = u > 0.46 && u < 0.96; rays.position.copy(answer.position); rays.rotation.z = u * TAU * 2;
    const k = 1 - S(0.95, 1, u); answer.scale.setScalar(max(0.01, k));
  } };
}

// ---- goat: a fence goes up, he goes straight through it, both ways
function goat() {
  const G = new THREE.Group(), coat = '#c4673f', dark = '#6e3524', horn = '#ffd060', belly = '#f0d0a8';
  const P = grp(G), B = grp(P, 0, 0.55, 0);
  ball(B, coat, 0.26, -0.02, 0, 0, 1.45, 1, 0.9); ball(B, belly, 0.2, -0.02, -0.08, 0, 1.4, 0.8, 1); const tail = grp(B, -0.38, 0.1, 0); seg(tail, coat, [0, 0, 0], [-0.12, 0.2, 0], 0.07, 0.035);
  const N = grp(B, 0.26, 0.1, 0); seg(N, coat, [0, 0, 0], [0.18, 0.2, 0], 0.13, 0.11);
  const H = grp(N, 0.24, 0.27, 0); ball(H, coat, 0.17, 0, 0, 0); rod(H, coat, [0.05, -0.02, 0], [0.26, -0.11, 0], 0.13, 0.085); ball(H, belly, 0.09, 0.26, -0.11, 0); rod(H, belly, [0.14, -0.18, 0], [0.1, -0.4, 0], 0.07, 0.005);
  for (const s of [-1, 1]) { eye(H, 0.09, 0.05, s * 0.14, 0.072, s); const ear = ball(H, dark, 0.08, -0.08, 0.0, s * 0.24, 0.7, 0.5, 1.7); ear.rotation.x = s * 0.3;
    const pts = []; for (let i = 0; i <= 16; i++) { const a = 0.35 + i / 16 * 4.3, r = 0.23 - i * 0.008; pts.push([-0.2 + cos(a) * r, 0.11 + sin(a) * r, s * (0.1 + i * 0.012)]); } tube(H, horn, pts, 0.055); ball(H, horn, 0.055, ...pts[0]); }
  const legs = [[0.24, 1], [0.24, -1], [-0.27, 1], [-0.27, -1]].map(([x, s]) => { const g = grp(B, x, -0.12, s * 0.14); seg(g, coat, [0, 0, 0], [0.01, -0.22, 0], 0.075, 0.05); rod(g, dark, [0.01, -0.22, 0], [0.01, -0.4, 0], 0.045); bx(g, INK, 0.11, 0.07, 0.1, 0.03, -0.39, 0); return [g, x, s]; });
  // the fence: two posts wide of his path, two boards that burst in the middle
  const planks = []; for (const s of [-1, 1]) { bx(G, '#9aa0b4', 0.09, 0.85, 0.09, 0, 0.42, s * 0.72); for (const y of [0.34, 0.66]) { const h = grp(G, 0, y, s * 0.72), q = bx(h, '#e8e4d8', 0.07, 0.15, 0.7, 0, 0, -s * 0.36); for (const k of [0.16, 0.46]) bx(h, '#d8404a', 0.085, 0.15, 0.13, 0, 0, -s * k); planks.push([h, s, y]); } }
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, f = (u * 2) % 1, dir = half ? -1 : 1;
    const run = S(0.2, 0.62, f), x = -0.92 + 1.84 * run; P.position.x = x * dir;
    P.rotation.y = half ? Math.PI - Math.PI * S(0.86, 1, f) : -Math.PI * 0 + Math.PI * S(0.86, 1, f);
    const running = f > 0.2 && f < 0.62, w = running ? sin(f * TAU * 8) : 0, paw = f < 0.18 ? max(0, sin(f * TAU * 11)) : 0;
    legs.forEach(([g, lx, s]) => { g.rotation.z = 0.75 * w * (lx > 0 ? 1 : -1) + 0.12 * w * s + (lx > 0 && s > 0 ? -0.9 * paw : 0); });
    B.position.y = 0.55 + 0.13 * Math.abs(w) + 0.1 * sin(Math.PI * S(0.64, 0.74, f)); N.rotation.z = -0.55 * S(0.1, 0.22, f) * (1 - S(0.6, 0.66, f)) + 0.3 * sin(Math.PI * S(0.64, 0.84, f)); tail.rotation.z = 0.4 * sin(u * TAU * 12);
    const hit = S(0.25, 0.33, f) * (1 - S(0.72, 0.9, f));
    planks.forEach(([h, s, y]) => { h.rotation.y = -s * dir * 1.45 * hit; h.rotation.x = s * hit * (y > 0.5 ? 0.6 : -0.25); h.position.set(dir * 0.3 * sin(Math.PI * hit * 0.8), y + 0.3 * sin(Math.PI * hit) * (y > 0.5 ? 1 : 0), s * 0.72); });
  } };
}

sketch('meerkats-ring-2', meerkats, 1.3, 0.5);
sketch('magpie-ring-2', magpie, 1.25, 0.6);
sketch('water-bear-smram', bearSmram, 1.3, 0.45);
sketch('water-bear-me-minix-kern', bearKern, 1.15, 0.7);
sketch('clam-smram', clam, 1.4, 0.45);
sketch('dolphin-ring-3', dolphin, 1.4, 0.35);
sketch('snail-jit', snailJit, 1.2, 0.7);
sketch('snail-microcode', snailMicro, 1.45, 0, 1);
sketch('snail-landauer', snailLandauer, 1.3, 0.5);
sketch('goat-ring-2', goat, 1.3, 0.55);
