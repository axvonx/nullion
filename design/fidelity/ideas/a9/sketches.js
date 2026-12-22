// Agent 9, round 2: the dormouse (five forms), the stowaway cricket, the rendezvous monkeys, the undocumented coelacanth.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const window_ = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));

// ---- the dormouse. Constant in every form: ginger coat, dark mask round the eyes, pink round ears, fat striped tail with a white tip.
const D = { fur: '#e08a3c', dark: '#5a2a1c', belly: '#ffe6bd', pink: '#f08ca0', stripe: '#a9521f', white: '#fff8ea' };
function dormouse() {
  const G = new THREE.Group(), body = grp(G), haunch = ball(body, D.fur, 0.36, 0, 0, 0), chest = ball(body, D.belly, 0.24, 0, 0, 0);
  const H = grp(G); ball(H, D.fur, 0.25, 0, 0, 0, 1.05, 0.95, 1); ball(H, D.belly, 0.13, 0.19, -0.08, 0, 1.1, 0.8, 1.1); ball(H, D.pink, 0.05, 0.32, -0.04, 0);
  const eyes = [-1, 1].map((s) => {
    ball(H, D.dark, 0.105, 0.145, 0.055, s * 0.15, 0.85, 1, 0.8);
    const open = grp(H, 0.2, 0.065, s * 0.185); ball(open, '#ffffff', 0.082, 0, 0, 0); ball(open, INK, 0.056, 0.045, 0, s * 0.028);
    const shut = tube(H, D.white, [[0.17, 0.08, s * 0.25], [0.235, 0.035, s * 0.215], [0.255, 0.075, s * 0.15]], 0.018);
    return { open, shut };
  });
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.2, s * 0.16); ball(e, D.fur, 0.11, 0, 0.04, 0, 0.55, 1, 1); ball(e, D.pink, 0.072, 0.045, 0.04, 0, 0.45, 1, 1); return e; });
  for (const s of [-1, 1]) for (const k of [-0.04, 0.04]) rod(H, D.white, [0.26, -0.07 + k / 3, s * 0.08], [0.34, -0.09 + k, s * 0.32], 0.007);
  const paws = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => { const p = grp(G); ball(p, D.pink, 0.075, 0.03, 0, 0, 1.4, 0.7, 1); return { p, f, s }; });
  const tail = []; for (let i = 0; i < 13; i++) { const tip = i > 9; tail.push(ball(G, tip ? D.white : i % 3 === 2 ? D.stripe : D.fur, i > 10 ? 0.13 - (i - 10) * 0.025 : 0.085 + 0.065 * sin((Math.PI * i) / 12), 0, 0, 0)); }
  // k 1 = curled asleep, 0 = up on its feet. eye = [near, far] openness. walk = step phase or null.
  function pose(k, { eye = [0, 0], walk = null, breathe = 0, stretch = 0, ear = [0, 0], peek = 0 } = {}) {
    const b = 1 + 0.07 * breathe;
    haunch.position.set(L(-0.14 - 0.1 * stretch, -0.02, k), L(0.42, 0.4 * b, k) - 0.08 * stretch, 0); haunch.scale.set(L(1.05 + 0.3 * stretch, 1.08, k), L(0.85 - 0.2 * stretch, 0.98 * b, k), L(0.85, 1.02 * b, k));
    chest.position.set(L(0.2 + 0.15 * stretch, 0.18, k), L(0.42, 0.27, k) - 0.08 * stretch, 0.05 * k); chest.scale.set(1.1, 0.95, 0.95);
    H.position.set(L(0.45 + 0.3 * stretch, 0.34, k), L(0.64, 0.36 + 0.035 * breathe, k) - 0.2 * stretch + 0.2 * peek, L(0, 0.17, k));
    H.rotation.set(0, L(0, -0.45, k), L(0.05, -0.16, k) + 0.3 * stretch);
    eyes.forEach((e, i) => { const o = eye[i === 1 ? 0 : 1]; e.open.visible = o > 0.08; e.open.scale.y = max(o, 0.1); e.shut.visible = !e.open.visible; });
    ears.forEach((e, i) => { e.scale.y = 1 + 0.5 * ear[i === 1 ? 0 : 1]; });
    paws.forEach(({ p, f, s }) => { const ph = walk === null ? 0 : walk * TAU + (f * s > 0 ? 0 : Math.PI); p.position.set(L((f > 0 ? 0.32 + 0.45 * stretch : -0.3 - 0.25 * stretch) + (walk === null ? 0 : 0.13 * cos(ph)), f > 0 ? 0.4 : 0.14, k), 0.06 + (walk === null ? 0 : 0.13 * max(0, sin(ph))), s * L(0.19, f > 0 ? 0.3 : 0.34, k)); if (k < 0.6) { p.visible = true; } });
    tail.forEach((t, i) => {
      const f = i / 12, a = L(Math.PI * 1.08, -0.02 * Math.PI, f), curled = [0.5 * cos(a) + 0.04, 0.13 + 0.05 * sin(f * Math.PI), 0.45 * sin(a) + 0.04 * f];
      const up = [-0.44 - 0.62 * f - 0.15 * stretch, 0.42 + 0.55 * sin(f * 2.2) + (walk === null ? 0 : 0.06 * sin(walk * TAU - i * 0.6)), 0];
      t.position.set(...L3(up, curled, k));
    });
  }
  return { G, pose };
}

// kernel-sched: asleep in a teacup; an envelope drops in, both eyes pop, one lap round the saucer, back in the cup.
function dmSched() {
  const G = new THREE.Group(), cup = '#5fb8d8', rim = '#eaf8ff';
  add(G, new THREE.CylinderGeometry(1.05, 0.9, 0.07, 32), rim, 0, 0.035, 0); add(G, new THREE.TorusGeometry(1.0, 0.035, 8, 32), cup, 0, 0.08, 0).rotation.x = Math.PI / 2;
  const C = grp(G); add(C, new THREE.CylinderGeometry(0.62, 0.42, 0.42, 28, 1, true), cup, 0, 0.29, 0); add(C, new THREE.TorusGeometry(0.62, 0.04, 8, 32), rim, 0, 0.5, 0).rotation.x = Math.PI / 2;
  add(C, new THREE.TorusGeometry(0.17, 0.05, 8, 16), cup, -0.69, 0.3, 0);
  const d = dormouse(); G.add(d.G);
  const E = grp(G); bx(E, PALE, 0.5, 0.32, 0.05, 0, 0, 0); rod(E, '#c0392b', [-0.24, 0.15, 0.035], [0, -0.02, 0.035], 0.016); rod(E, '#c0392b', [0.24, 0.15, 0.035], [0, -0.02, 0.035], 0.016); ball(E, '#c0392b', 0.05, 0, -0.01, 0.04);
  const zs = [0, 1, 2].map(() => { const z = grp(G), c = '#cfe0ff'; rod(z, c, [-0.09, 0.09, 0], [0.09, 0.09, 0], 0.028); rod(z, c, [0.09, 0.09, 0], [-0.09, -0.09, 0], 0.028); rod(z, c, [-0.09, -0.09, 0], [0.09, -0.09, 0], 0.028); z.rotation.y = 0.55; return z; });
  return { G, tick(u) {
    const fall = S(0.16, 0.3, u), wake = window_(u, 0.29, 0.32, 0.8, 0.86), out = window_(u, 0.34, 0.42, 0.72, 0.8), run = S(0.42, 0.72, u);
    E.visible = u > 0.14 && u < 0.6; E.position.set(0.15, L(1.62, 0.98, fall) + 0.25 * sin(Math.PI * S(0.3, 0.38, u)), 0.2); E.rotation.z = 0.35 * sin(u * TAU * 5) * (1 - fall) + 0.3 * S(0.3, 0.4, u);
    E.scale.setScalar(1 - S(0.5, 0.6, u) || 1e-3);
    const a = Math.PI / 2 - run * TAU, R = 0.86;
    d.G.position.set(out * R * cos(a), L(0.33, 0.09, out) + 0.55 * window_(run, 0.62, 0.72, 0.78, 0.88) + 0.55 * sin(Math.PI * S(0.34, 0.44, u)) + 0.55 * sin(Math.PI * S(0.71, 0.81, u)), out * R * sin(a));
    d.G.rotation.y = out * (-a - Math.PI / 2); d.G.scale.setScalar(L(0.86, 0.68, out));
    d.pose(1 - out, { eye: [wake, wake], walk: out > 0.9 ? u * 16 : null, breathe: (1 - wake) * 1.6 * sin(u * TAU * 3), ear: [wake, wake] });
    zs.forEach((z, i) => { const f = (u * 6 + i / 3) % 1; z.visible = u < 0.27 || u > 0.88; z.position.set(0.45 + 0.35 * f + 0.1 * i, 0.95 + 0.6 * f, 0.1); z.scale.setScalar(sin(Math.PI * f) * 1.1 || 1e-3); });
  } };
}
// firmware: a ball with a little lamp breathing on its back; one eye opens, a long low stretch, curls up where it was.
function dmFirmware() {
  const G = new THREE.Group(), d = dormouse(); G.add(d.G);
  const lamp = grp(G); add(lamp, new THREE.CylinderGeometry(0.1, 0.12, 0.08, 12), '#59648c', 0, 0, 0);
  const glow = ['#2f6b4a', '#4dbf78', '#c9ffd9'].map((c, i) => ball(lamp, c, 0.1 + i * 0.015, 0, 0.1, 0));
  const halo = grp(lamp, 0, 0.1, 0); for (let i = 0; i < 5; i++) { const a = (i / 4) * Math.PI; rod(halo, '#c9ffd9', [0.2 * cos(a), 0.2 * sin(a), 0], [0.34 * cos(a), 0.34 * sin(a), 0], 0.025); }
  return { G, tick(u) {
    const eye = window_(u, 0.36, 0.42, 0.82, 0.9), up = window_(u, 0.45, 0.55, 0.74, 0.86), st = window_(u, 0.54, 0.62, 0.68, 0.76), br = sin(u * TAU * 3);
    d.pose(1 - up, { eye: [eye, st > 0.3 ? 0 : eye * up], stretch: st, breathe: (1 - up) * 1.7 * br, ear: [eye, 0] });
    lamp.position.set(-0.12 - 0.1 * st, L(0.82 + 0.05 * br, 0.74, up) - 0.12 * st, 0);
    const lv = up > 0.2 ? 2 : br > 0.4 ? 2 : br > -0.4 ? 1 : 0; glow.forEach((g, i) => { g.visible = i === lv; }); halo.visible = lv === 2; halo.rotation.y = 0.55;
  } };
}
// kernel: written down and packed away. In a tin full of acorns, only nose and tail out; the lid shuts, all is still, the lid
// lifts and it is exactly as it was.
function dmKernel() {
  const G = new THREE.Group(), tin = '#7d8fa8', edge = '#c8d4e6';
  add(G, new THREE.CylinderGeometry(0.82, 0.82, 0.06, 32), tin, 0, 0.03, 0);
  add(G, new THREE.CylinderGeometry(0.82, 0.82, 0.14, 32, 1, true), tin, 0, 0.1, 0); add(G, new THREE.TorusGeometry(0.825, 0.035, 8, 36), edge, 0, 0.17, 0).rotation.x = Math.PI / 2;
  add(G, new THREE.CylinderGeometry(0.82, 0.82, 0.68, 32, 1, true, 1.55, TAU - 2.0), tin, 0, 0.4, 0); const top = add(G, new THREE.TorusGeometry(0.825, 0.035, 8, 36, TAU - 2.0), edge, 0, 0.75, 0); top.rotation.set(Math.PI / 2, 0, 2.02);
  const d = dormouse(); G.add(d.G); d.G.position.set(0, 0.07, 0); d.G.scale.set(1, 0.84, 1);
  const sc = '#3fb8a8', scarf = grp(d.G, 0.24, 0.36, 0.14); add(scarf, new THREE.TorusGeometry(0.23, 0.075, 8, 20), sc, 0, 0, 0).rotation.set(0.15, Math.PI / 2 - 0.45, 0); tube(scarf, sc, [[0, -0.14, 0.17], [-0.02, -0.22, 0.36], [-0.22, -0.24, 0.46], [-0.42, -0.2, 0.5]], 0.065);
  const acorn = (x, y, z, r) => { const a = grp(G, x, y, z); a.rotation.z = r; ball(a, '#c99a4a', 0.12, 0, 0, 0, 1, 1.25, 1); ball(a, '#6b4a22', 0.125, 0, 0.09, 0, 1.05, 0.55, 1.05); rod(a, '#6b4a22', [0, 0.13, 0], [0.03, 0.21, 0], 0.022); };
  [[-0.5, 0.42, 0.42, 0.5], [-0.2, 0.4, 0.6, -0.4], [0.12, 0.38, 0.65, 0.3], [0.66, 0.42, -0.14, -0.6], [-0.66, 0.42, -0.2, 0.2], [-0.3, 0.5, -0.5, 0.8], [0.2, 0.45, -0.6, -0.3]].forEach((a) => acorn(...a));
  // the notes it wrote everything down on, tucked against the tin
  for (let i = 0; i < 3; i++) { const p = grp(G, -0.95 + i * 0.03, 0.04 + i * 0.045, 0.55); p.rotation.y = i * 0.25; bx(p, PALE, 0.42, 0.035, 0.52, 0, 0, 0); if (i === 2) for (const z of [-0.14, 0, 0.14]) bx(p, '#59648c', 0.28, 0.02, 0.04, 0, 0.026, z); }
  const lid = grp(G); add(lid, new THREE.CylinderGeometry(0.86, 0.86, 0.14, 32), tin, 0, 0, 0); add(lid, new THREE.TorusGeometry(0.86, 0.04, 8, 36), edge, 0, -0.06, 0).rotation.x = Math.PI / 2; ball(lid, edge, 0.13, 0, 0.14, 0);
  return { G, tick(u) {
    const shut = window_(u, 0.14, 0.36, 0.62, 0.84);
    lid.position.set(L(-0.75, 0, shut), L(1.55, 1.3, shut) - 0.45 * S(0.65, 1, shut), L(-0.55, 0, shut)); lid.rotation.z = 0.6 * (1 - shut); lid.rotation.x = -0.35 * (1 - shut);
    d.pose(1, { eye: [0, 0] });
  } };
}
// ring-1: asleep in a socket. Tongs lift it to a shelf, another guest takes the socket, then it is put back, still asleep.
function dmRing() {
  const G = new THREE.Group();
  const socket = (x, y) => { const s = grp(G, x, y, 0); bx(s, '#2f3650', 1.25, 0.1, 1.15, 0, 0.05, 0); for (const a of [-1, 1]) { bx(s, '#8d9ac0', 1.25, 0.14, 0.09, 0, 0.16, a * 0.56); bx(s, '#8d9ac0', 0.09, 0.14, 1.15, a * 0.62, 0.16, 0); for (let i = -2; i <= 2; i++) { bx(s, '#e6c14a', 0.07, 0.07, 0.17, i * 0.23, 0.05, a * 0.68); } } };
  socket(-0.75, 0);
  bx(G, '#59648c', 1.35, 0.09, 1.0, 0.95, 0.9, -0.1); for (const x of [0.4, 1.5]) rod(G, '#3c4566', [x, 0, -0.45], [x, 0.9, -0.45], 0.05);
  const d = dormouse(); G.add(d.G);
  const cap = grp(d.G, 0.25, 0.56, 0.2); tube(cap, '#c04a78', [[0, 0, 0], [-0.06, 0.2, 0], [-0.24, 0.3, 0], [-0.46, 0.2, 0.04]], 0.09); add(cap, new THREE.TorusGeometry(0.15, 0.05, 8, 18), '#fff8ea', 0, 0.01, 0).rotation.x = Math.PI / 2; ball(cap, '#fff8ea', 0.11, -0.5, 0.17, 0.04);
  const tray = grp(G); bx(tray, '#5fd3c4', 1.0, 0.07, 0.85, 0, 0, 0); for (const z of [-0.45, 0.45]) { rod(tray, '#c8fff4', [0, 0, z], [0, 1.0, z * 0.4], 0.028); } rod(tray, '#c8fff4', [0, 1.0, -0.18], [0, 1.0, 0.18], 0.04);
  const guest = grp(G); ball(guest, '#8fd06a', 0.33, 0, 0.36, 0, 1, 1.05, 1); for (const s of [-1, 1]) { ball(guest, '#ffffff', 0.11, 0.24, 0.48, s * 0.13); ball(guest, INK, 0.06, 0.34, 0.48, s * 0.14); rod(guest, '#8fd06a', [0, 0.65, s * 0.08], [0.02, 0.9, s * 0.2], 0.025); ball(guest, '#f5e663', 0.06, 0.02, 0.9, s * 0.2); ball(guest, '#4f8a3a', 0.1, 0.05, 0.06, s * 0.18, 1.4, 0.7, 1); }
  return { G, tick(u) {
    const go = S(0.1, 0.3, u), back = S(0.68, 0.88, u), k = go - back, arc = sin(Math.PI * go) + sin(Math.PI * back);
    const x = L(-0.75, 0.95, k), y = L(0.14, 0.97, k) + 0.5 * arc;
    d.G.position.set(x, y, 0); d.G.scale.setScalar(0.82); d.pose(1, { breathe: sin(u * TAU * 4) });
    tray.visible = (u > 0.06 && u < 0.34) || (u > 0.64 && u < 0.92); tray.position.set(x, y - 0.03, 0);
    const gin = S(0.3, 0.42, u), gout = S(0.54, 0.66, u);
    guest.visible = u > 0.3 && u < 0.66; guest.position.set(L(-1.65, -0.75, gin) - 0.9 * gout, 0.12 + 0.55 * (sin(Math.PI * gin) + sin(Math.PI * gout)) + 0.14 * max(0, sin(u * TAU * 10)) * (gin - gout), 0.05);
  } };
}
// me-minix-user: one ear up, one eye open, on a warm patch; now and then it gets up and pads to the other one.
function dmMinix() {
  const G = new THREE.Group(), d = dormouse(); G.add(d.G);
  const spots = [-0.95, 0.95].map((x) => { const s = grp(G, x, 0, 0); add(s, new THREE.CylinderGeometry(0.68, 0.68, 0.035, 32), '#8a3a4c', 0, 0.018, 0); add(s, new THREE.CylinderGeometry(0.47, 0.47, 0.045, 32), '#d9605a', 0, 0.022, 0); const w = [-1, 0, 1].map((i) => { const g = grp(s, i * 0.3, 0, -0.5); tube(g, '#ffd9b0', [[0, 0, 0], [0.07, 0.13, 0], [-0.06, 0.26, 0], [0.02, 0.4, 0]], 0.022); return g; }); return w; });
  return { G, tick(u) {
    const h = (u * 2) % 1, leg = u < 0.5 ? 1 : -1, up = window_(h, 0.42, 0.52, 0.86, 0.96), go = S(0.5, 0.88, h);
    const from = -0.95 * leg; d.G.position.set(from * (1 - 2 * go), 0.05, 0.05); d.G.scale.setScalar(0.9);
    // it curls facing us; going left it turns round to walk and turns back to lie down
    d.G.rotation.y = leg > 0 ? 0 : Math.PI * up;
    d.pose(1 - up, { eye: [1, up > 0.4 ? 1 : 0], ear: [1.5, up], peek: 1 - up, walk: up > 0.8 ? u * 14 : null, breathe: (1 - up) * sin(u * TAU * 6) });
    spots.forEach((w, k) => w.forEach((g, i) => { g.position.y = 0.06 + ((u * 4 + i * 0.33 + k * 0.5) % 1) * 0.35; g.scale.setScalar(sin(Math.PI * ((u * 4 + i * 0.33 + k * 0.5) % 1)) || 1e-3); }));
  } };
}

// ---- stowaway cricket: out from under a matchbox lid, a high hop to a roof, chirps, hops home and the lid shuts.
function cricket() {
  const G = new THREE.Group(), a = '#63b95a', b = '#2f6e3c', c = '#c6ee8c';
  const box = grp(G, -0.95, 0, 0); bx(box, '#d9b26a', 0.95, 0.06, 0.75, 0, 0.03, 0); for (const z of [-0.37, 0.37]) bx(box, '#c24a3a', 0.95, 0.3, 0.05, 0, 0.18, z); for (const x of [-0.47, 0.47]) bx(box, '#d9b26a', 0.05, 0.3, 0.75, x, 0.18, 0);
  const lid = grp(box, -0.47, 0.34, 0); bx(lid, '#c24a3a', 1.0, 0.09, 0.8, 0.5, 0.03, 0); bx(lid, PALE, 0.55, 0.1, 0.45, 0.5, 0.035, 0);
  const house = grp(G, 0.95, 0, 0); bx(house, '#7a6a8c', 0.75, 0.55, 0.65, 0, 0.27, 0); bx(house, '#ffe58a', 0.17, 0.2, 0.67, 0.12, 0.28, 0); bx(house, '#9a5a78', 0.95, 0.12, 0.85, 0, 0.61, 0);
  const C = grp(G), B = grp(C, 0, 0.27, 0);
  ball(B, a, 0.17, -0.08, 0, 0, 1.8, 0.85, 0.95); for (const s of [-1, 1]) ball(B, b, 0.12, -0.17, 0.08, s * 0.05, 2.3, 0.5, 0.8);
  const H = grp(B, 0.27, 0.08, 0); ball(H, a, 0.17, 0, 0, 0); ball(H, c, 0.08, 0.11, -0.08, 0);
  for (const s of [-1, 1]) { ball(H, '#ffffff', 0.11, 0.08, 0.08, s * 0.13); ball(H, INK, 0.066, 0.16, 0.09, s * 0.16); }
  const feel = [-1, 1].map((s) => { const f = grp(H, 0.04, 0.16, s * 0.07); tube(f, c, [[0, 0, 0], [0.16, 0.3, s * 0.07], [0.02, 0.5, s * 0.2], [-0.3, 0.5, s * 0.32]], 0.018); return f; });
  const hind = [-1, 1].map((s) => { const g = grp(B, -0.08, 0, s * 0.17), thigh = grp(g); rod(thigh, c, [0, 0, 0], [-0.28, 0.3, s * 0.1], 0.075, 0.03); const shin = grp(thigh, -0.28, 0.3, s * 0.1); rod(shin, b, [0, 0, 0], [0.05, -0.55, s * 0.04], 0.03); rod(shin, b, [0.05, -0.55, s * 0.04], [0.18, -0.56, s * 0.05], 0.025); return { thigh, shin, s }; });
  for (const s of [-1, 1]) for (const x of [0.03, 0.2]) { rod(B, b, [x, -0.05, s * 0.12], [x + 0.08, -0.12, s * 0.27], 0.028); rod(B, b, [x + 0.08, -0.12, s * 0.27], [x + 0.12, -0.26, s * 0.3], 0.022); }
  const notes = [0, 1, 2].map(() => { const n = grp(G); ball(n, '#ffe58a', 0.07, 0, 0, 0, 1.3, 1, 1); rod(n, '#ffe58a', [0.07, 0, 0], [0.07, 0.25, 0], 0.022); rod(n, '#ffe58a', [0.07, 0.25, 0], [0.17, 0.17, 0], 0.022); return n; });
  return { G, tick(u) {
    const open = window_(u, 0.06, 0.16, 0.9, 0.98), peep = window_(u, 0.12, 0.2, 0.86, 0.92), go = S(0.3, 0.42, u), back = S(0.72, 0.84, u), k = go - back, air = sin(Math.PI * go) + sin(Math.PI * back), chirp = window_(u, 0.44, 0.47, 0.68, 0.71);
    lid.rotation.z = 1.9 * open;
    C.position.set(L(-0.95, 0.95, k), L(L(-0.08, 0.1, peep), 0.67, k) + 0.75 * air, 0.05); C.scale.setScalar(L(0.8, 1, max(peep, k))); C.visible = u > 0.08 && u < 0.95;
    C.rotation.y = Math.PI * (S(0.66, 0.72, u) - S(0.86, 0.92, u)); B.rotation.z = 0.35 * air * (u < 0.55 ? 1 : 1) + 0.18 * chirp;
    hind.forEach(({ thigh, shin }) => { thigh.rotation.z = 0.7 * air + 0.22 * chirp * sin(u * TAU * 22); shin.rotation.z = -1.2 * air; });
    feel.forEach((f, i) => { f.rotation.z = 0.2 * sin(u * TAU * 3 + i * 2); });
    notes.forEach((n, i) => { const f = ((u - 0.46) * 9 + i / 3) % 1; n.visible = chirp > 0.5; n.position.set(0.55 - 0.55 * f + i * 0.28, 1.25 + 0.45 * f, 0.1); n.scale.setScalar(sin(Math.PI * max(0, f)) * 1.1 || 1e-3); });
  } };
}

// ---- rendezvous monkeys: one hangs still with a parcel; nothing moves it until the other swings in. They clasp, it changes
// hands, the other swings off with it, comes back with the answer and hands that over.
function monkey(fur) {
  const G = new THREE.Group(), face = '#ffe2bf', d = '#1d4a52';
  // origin is the grip on the rail; the monkey hangs below, facing +x
  tube(G, fur, [[0.07, -0.02, 0], [0, 0.09, 0], [-0.09, -0.01, 0], [-0.02, -0.25, 0], [-0.2, -0.5, 0], [-0.14, -0.72, 0]], 0.05);
  ball(G, fur, 0.22, -0.1, -0.88, 0, 0.95, 1.2, 0.9); ball(G, face, 0.14, 0.04, -0.9, 0, 0.8, 1.25, 0.95);
  const H = grp(G, 0.02, -1.36, 0); ball(H, fur, 0.26, 0, 0, 0); ball(H, face, 0.19, 0.13, -0.03, 0, 0.8, 1, 1.15);
  for (const s of [-1, 1]) { ball(H, fur, 0.11, -0.04, 0.02, s * 0.29, 0.6, 1, 1); ball(H, '#f08ca0', 0.065, 0.02, 0.02, s * 0.3, 0.6, 1, 1); ball(H, '#ffffff', 0.082, 0.24, 0.05, s * 0.1); ball(H, INK, 0.05, 0.31, 0.05, s * 0.11); }
  tube(H, d, [[0.27, -0.11, -0.06], [0.285, -0.14, 0], [0.27, -0.11, 0.06]], 0.015);
  const arms = [-1, 1].map((s) => { const g = grp(G, -0.02, -0.82, s * 0.2); rod(g, fur, [0, 0, 0], [0.42, 0, 0], 0.062, 0.048); ball(g, face, 0.075, 0.45, 0, 0); return g; });
  for (const s of [-1, 1]) { rod(G, fur, [-0.14, -1.0, s * 0.14], [0.14, -0.9, s * 0.3], 0.07, 0.05); rod(G, fur, [0.14, -0.9, s * 0.3], [0.14, -1.15, s * 0.26], 0.05, 0.04); ball(G, face, 0.065, 0.18, -1.17, s * 0.26, 1.3, 0.8, 1); }
  return { G, arms, H };
}
function monkeys() {
  const G = new THREE.Group(); rod(G, '#c9cfe6', [-1.45, 2.15, 0], [1.6, 2.15, 0], 0.06);
  for (const x of [-1.45, 1.6]) ball(G, '#59648c', 0.11, x, 2.15, 0);
  const A = monkey('#2f9aa6'), B = monkey('#7a5fc0'); const hA = grp(G, -0.62, 2.15, 0), hB = grp(G, 0.62, 2.15, 0); hA.add(A.G); hB.add(B.G); B.G.rotation.y = Math.PI; A.H.rotation.y = -0.7; B.H.rotation.y = 1.15; A.H.scale.setScalar(1.12); B.H.scale.setScalar(1.12);
  const parcel = (ribbon) => { const p = grp(G); bx(p, '#e8b24a', 0.27, 0.27, 0.34, 0, 0, 0); bx(p, ribbon, 0.29, 0.07, 0.36, 0, 0, 0); bx(p, ribbon, 0.07, 0.29, 0.36, 0, 0, 0); return p; };
  const ask = parcel('#c0392b'), reply = parcel('#2e7d4f');
  const hand = (h, side) => { const ang = h.rotation.z, x = side * 0.34, y = -0.82; return [h.position.x + x * cos(ang) - y * sin(ang), h.position.y + x * sin(ang) + y * cos(ang), 0]; };
  return { G, tick(u) {
    const meet = window_(u, 0.14, 0.26, 0.34, 0.44) + window_(u, 0.64, 0.76, 0.84, 0.94);
    const far = 1 - min(1, meet); // B swings out wide between meetings; A barely stirs, waiting
    hB.position.x = L(0.62, 0.98, far); hB.rotation.z = 0.62 * far * (1 + 0.15 * sin(u * TAU * 4)); hA.rotation.z = 0.05 * sin(u * TAU * 2) * far + 0.1 * (1 - far); hB.rotation.z -= 0.1 * (1 - far);
    A.arms.forEach((a) => { a.rotation.z = L(-0.1, -0.02, meet); }); B.arms.forEach((a) => { a.rotation.z = meet < 0.1 ? L(0.9, 0, meet * 10) * (0.5 + 0.5 * sin(u * TAU * 4)) : 0; });
    const pa = hand(hA, 1), pb = hand(hB, -1), give = S(0.27, 0.33, u), ret = S(0.77, 0.83, u);
    ask.visible = u < 0.5 || u > 0.94; ask.position.set(...L3(pa, pb, u > 0.94 ? 0 : give)); ask.scale.setScalar(u > 0.94 ? S(0.94, 1, u) || 1e-3 : u < 0.5 && u > 0.44 ? 1 - S(0.44, 0.5, u) || 1e-3 : 1);
    reply.visible = u > 0.5 && u < 0.96; reply.position.set(...L3(pb, pa, ret)); reply.scale.setScalar((S(0.5, 0.56, u) * (1 - S(0.9, 0.96, u))) || 1e-3);
  } };
}

// ---- undocumented coelacanth: rows slowly through the air in front of the glazing; you only see its colours while the beam
// is on it. Lobed fins on stalks, a three-part tail, pale flecks, one glowing eye.
function coelacanth() {
  const G = new THREE.Group(), F = grp(G);
  const wall = grp(G); for (let i = -2; i <= 2; i++) rod(wall, '#6a3566', [i * 0.65, -0.1, -0.95], [i * 0.65, 2.0, -0.95], 0.025); for (const y of [-0.05, 1.95]) rod(wall, '#6a3566', [-1.55, y, -0.95], [1.55, y, -0.95], 0.035);
  const beam = bx(G, '#f4c8ee', 0.42, 2.0, 0.02, 0, 0.95, -0.9);
  const lit = [], mat = (o) => { o.material = o.material.clone(); lit.push([o, o.material.color.clone()]); return o; };
  const blue = '#3f6fd0', deep = '#27479a', fin = '#5f95e8', fleck = '#e6f0ff';
  const Y = 0.95, b = (p, c, ...a) => mat(ball(p, c, ...a));
  b(F, blue, 0.42, 0.05, Y, 0, 1.75, 0.95, 0.66); b(F, blue, 0.34, 0.55, Y, 0, 1.25, 1, 0.75); b(F, deep, 0.2, -0.68, Y, 0, 1.8, 0.9, 0.6);
  for (const [x, y] of [[-0.35, 0.12], [-0.08, -0.14], [0.18, 0.16], [0.32, -0.08], [-0.55, -0.02], [0.02, 0.24], [-0.22, -0.02]]) for (const s of [-1, 1]) b(F, fleck, 0.042, x, Y + y, s * (0.27 - Math.abs(y) * 0.3), 1.3, 1, 0.5);
  tube(F, INK, [[0.98, Y - 0.06, 0.05], [0.88, Y - 0.13, 0.19], [0.66, Y - 0.15, 0.27]], 0.022);
  const eyes = [-1, 1].map((s) => { ball(F, '#ffe36a', 0.13, 0.7, Y + 0.09, s * 0.22, 1, 1, 0.6); ball(F, INK, 0.062, 0.74, Y + 0.09, s * 0.3, 1, 1, 0.5); ball(F, '#ffffff', 0.025, 0.77, Y + 0.12, s * 0.335); return 0; });
  const lobe = (x, y, z, dir, s) => { const g = grp(F, x, y, z); mat(rod(g, deep, [0, 0, 0], [dir[0], dir[1], s * 0.14], 0.085, 0.06)); const p = grp(g, dir[0], dir[1], s * 0.14); const q = b(p, fin, 0.17, dir[0] * 0.6, dir[1] * 0.6, 0, 1.4, 0.7, 0.25); q.rotation.z = Math.atan2(dir[1], dir[0]); return g; };
  const fins = [lobe(0.3, Y - 0.28, 0.2, [-0.05, -0.27], 1), lobe(0.3, Y - 0.28, -0.2, [-0.05, -0.27], -1), lobe(-0.3, Y - 0.3, 0.14, [-0.13, -0.22], 1), lobe(-0.3, Y - 0.3, -0.14, [-0.13, -0.22], -1)];
  const top = [lobe(-0.35, Y + 0.33, 0, [-0.13, 0.22], 0), lobe(-0.42, Y - 0.25, 0, [-0.18, -0.2], 0)];
  const spines = grp(F, 0.12, Y + 0.36, 0); for (let i = 0; i < 4; i++) mat(rod(spines, fin, [-i * 0.09, 0, 0], [-0.1 - i * 0.12, 0.3 - i * 0.035, 0], 0.035, 0.008));
  const tail = grp(F, -0.95, Y, 0); b(tail, fin, 0.22, -0.14, 0.17, 0, 1.3, 0.95, 0.2); b(tail, fin, 0.22, -0.14, -0.17, 0, 1.3, 0.95, 0.2); mat(rod(tail, deep, [0, 0, 0], [-0.46, 0, 0], 0.1, 0.05)); b(tail, fin, 0.11, -0.52, 0, 0, 1.3, 1, 0.3);
  const dim = new THREE.Color('#241a44');
  return { G, tick(u) {
    const w = u * TAU, x = 0.3 * sin(w); F.position.set(x, 0.09 * sin(w * 2), 0); F.rotation.z = 0.06 * cos(w * 2);
    fins.forEach((f, i) => { const ph = (i === 0 || i === 3) ? 0 : Math.PI; f.rotation.z = 0.75 * sin(w * 3 + ph); });
    top.forEach((f, i) => { f.rotation.x = 0.4 * sin(w * 3 + i * 2); }); tail.rotation.y = 0.5 * sin(w * 3); spines.scale.y = 0.85 + 0.25 * sin(w * 2);
    const bxp = -2.0 + 4.0 * ((u + 0.15) % 1); beam.position.x = bxp; beam.visible = bxp > -1.8 && bxp < 1.2;
    const l = 1 - S(0.65, 1.35, Math.abs(bxp - x));
    for (const [o, c] of lit) o.material.color.copy(dim).lerp(c, 0.2 + 0.8 * l);
  } };
}

sketch('dormouse-kernel-sched', dmSched, 1.25, 0.72);
sketch('dormouse-firmware', dmFirmware, 1.05, 0.55);
sketch('dormouse-kernel', dmKernel, 1.5, 0.8);
sketch('dormouse-ring-1', dmRing, 1.5, 0.8);
sketch('dormouse-me-minix-user', dmMinix, 1.45, 0.45);
sketch('cricket-me-minix-user', cricket, 1.45, 0.75);
sketch('monkeys-me-minix-kern', monkeys, 1.56, 1.2);
sketch('coelacanth-microcode', coelacanth, 1.65, 0.95);
