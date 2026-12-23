// Set d9: signs for the Firmware and Virtual devices critters. The base-*.js files are copies of the critters' own code; the symbols are added here.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { face, sun, moon, tick as tickMark, cross, bolt, star, heart, arrow, zed, reload, lock, outline, pop, show, burst } from '../lib/signs.js';
import { REG as c4 } from './base-c4.js';
import { REG as c5 } from './base-c5.js';
import { REG as c11 } from './base-c11.js';
import { REG as a0 } from './base-a0.js';
import { REG as a10 } from './base-a10.js';

const PI = Math.PI;
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const L = (a, b, k) => a + (b - a) * k;
/** a place given as the picture shows it: sx to the right, y up, d toward the eye */
const at = (sx, y, d = 0) => [sx * cos(0.55) + d * sin(0.55), y, -sx * sin(0.55) + d * cos(0.55)];
/** a symbol holder at that place, turned to the eye */
const spot = (G, sx, y, d = 0.6) => face(G, ...at(sx, y, d));
const move = (g, sx, y, d = 0.6) => g.position.set(...at(sx, y, d));
/** wrap a critter: build it, add the signs, run both */
const signed = (make, extra) => () => { const o = make(), t = extra(o.G, o); return { G: o.G, tick(u) { o.tick(u); t(u); } }; };
const drop = (p, c = '#7fd8ff', s = 1) => outline(p, c, [[0, 0.5], [0.22, 0.02], [0.27, -0.18], [0.18, -0.36], [0, -0.43], [-0.18, -0.36], [-0.27, -0.18], [-0.22, 0.02]], s);

// ---- the wren: a tick for each wing it checks, a note for its one chirp
const note = (p, c, s) => { const g = grp(p); g.userData.detached = true; outline(g, c, Array.from({ length: 14 }, (_, i) => [cos(i / 14 * TAU) * 0.22, sin(i / 14 * TAU) * 0.16]), s, -0.1 * s, -0.3 * s); outline(g, c, [[0.04, -0.3], [0.13, -0.3], [0.13, 0.48], [0.04, 0.48]], s); outline(g, c, [[0.13, 0.48], [0.44, 0.22], [0.4, -0.04], [0.32, 0.16], [0.13, 0.26]], s); return g; };
sketch('beep-wren-firmware--sign', signed(c4['beep-wren-firmware'], (G) => {
  const t1 = tickMark(spot(G, -0.72, 1.35), '#ffffff', 0.55), t2 = tickMark(spot(G, -0.15, 1.6), '#ffffff', 0.55);
  const nh = spot(G, 0.75, 1.1, 0.8), n = note(nh, '#ffd23e', 0.6);
  return (u) => {
    show(t1, pop(0.33, 0.73, u)); show(t2, pop(0.48, 0.73, u));
    show(n, pop(0.62, 0.9, u)); const k = S(0.62, 0.88, u); move(nh, 0.62 + 0.36 * k, 0.95 + 0.5 * k, 0.8); n.rotation.z = 0.2 * sin(k * TAU * 1.5);
  };
}), 1.04, 0.78, 0, 6);

// ---- the beetle: the sun wipes the spots away, a cloud lets them come back
const cloud = (p) => { const g = grp(p); g.userData.detached = true; for (const [x, y, r] of [[-0.3, -0.06, 0.22], [0, 0.07, 0.3], [0.32, -0.04, 0.23], [0.02, -0.12, 0.23]]) ball(g, '#aebbd6', r, x, y, 0, 1, 1, 0.5); return g; };
sketch('sun-beetle-firmware--sign', signed(c4['sun-beetle-firmware'], (G) => {
  const sh = spot(G, 0.0, 1.66, 0.3), su = sun(sh, '#ffd23e', 0.85);
  const ch = spot(G, 0.6, 1.6, 0.9), cl = cloud(ch);
  const motes = [-0.45, -0.05, 0.4].map((x, i) => { const h = spot(G, x, 1.1, 0.75); return { h, x, i, g: star(h, '#ffd23e', 0.3, 0, 0, 4, 0.13) }; });
  return (u) => {
    show(su, pop(0.17, 0.9, u, 0.07)); su.rotation.z = u * TAU / 2;
    const c = S(0.6, 0.7, u); show(cl, pop(0.6, 0.97, u, 0.06)); move(ch, L(1.15, 0.12, c), 1.6, 0.9);
    motes.forEach(({ h, x, i, g }) => { const a = 0.29 + i * 0.05, k = S(a, a + 0.14, u); show(g, k <= 0 || k >= 1 ? 0 : sin(PI * k) * 1.1); move(h, x + 0.03, 1.02 + 0.36 * k, 0.75); });
  };
}), 1.3, 0.8, 0, 7);

// ---- the pup: nods off, and is restarted
sketch('watch-pup-firmware--sign', signed(c4['watch-pup-firmware'], (G) => {
  const z = [0, 1].map((i) => { const h = spot(G, 0.6, 1.3); return { h, g: zed(h, '#cfe3ff', 0.34 + i * 0.14) }; });
  const rh = spot(G, 0.82, 1.62, 0.5), re = reload(rh, '#7fd8ff', 0.88);
  return (u) => {
    z.forEach(({ h, g }, i) => { const a = 0.55 + i * 0.07; show(g, pop(a, 0.775, u)); const k = S(a, 0.775, u); move(h, 0.56 + i * 0.3 + 0.1 * k, 1.22 + i * 0.3 + 0.16 * k); });
    show(re, pop(0.775, 0.99, u, 0.04)); re.rotation.z = -TAU * S(0.775, 0.93, u);
  };
}), 1.3, 0.92, 0, 7);

// ---- the fast shadow (rebuilt from the pictures): a slow chip, and its copy that races ahead
function shadow() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55;
  const DK = '#3f6e50', DK2 = '#2b4d38', PL = '#b4f5c4', PL2 = '#5fd087', PIN = '#c9ddd0';
  const floorY = 0;
  const pads = [-0.02, 0.45, 0.92].map((x) => { const o = bx(R, '#173a27', 0.36, 0.1, 0.4, x, 0.05, 0.1); o.material = o.material.clone(); o.userData.detached = true; return o; });
  const C = grp(R, -0.8, 0, 0), body = grp(C);
  bx(body, DK, 0.6, 0.66, 0.3, 0, 0.56, 0); bx(body, DK2, 0.26, 0.07, 0.31, -0.08, 0.83, 0);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) bx(body, PIN, 0.13, 0.07, 0.14, s * 0.36, 0.36 + i * 0.2, 0);
  const eyes = [-0.12, 0.13].map((x) => { const e = grp(body, x, 0.6, 0.16); ball(e, '#d4ecdc', 0.085, 0, 0, 0, 1, 1, 0.4); const q = ball(e, INK, 0.042, 0.02, -0.02, 0.035); bx(e, DK2, 0.19, 0.07, 0.05, 0, 0.06, 0.045); return { e, q }; });
  bx(body, INK, 0.13, 0.03, 0.02, 0.01, 0.41, 0.16);
  for (const x of [-0.16, 0.16]) bx(C, PIN, 0.09, 0.22, 0.12, x, 0.13, 0);
  // the copy: the same block, pale, wide-eyed, on two green feet
  const W = grp(R), wb = grp(W);
  bx(wb, PL, 0.54, 0.56, 0.26, 0, 0.5, 0);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) bx(wb, PL2, 0.1, 0.06, 0.12, s * 0.31, 0.32 + i * 0.18, 0);
  const we = [-0.11, 0.13].map((x) => { const e = grp(wb, x, 0.58, 0.14); ball(e, '#ffffff', 0.115, 0, 0, 0, 1, 1, 0.45); ball(e, INK, 0.055, 0.035, 0, 0.05); return e; });
  const feet = [-0.16, 0.18].map((x) => ball(W, PL2, 0.1, x, 0.17, 0.05, 1.4, 0.7, 1.1));
  return { G, tick(u) {
    const strain = env(u, 0.3, 0.36, 0.62, 0.68), lift = env(u, 0.3, 0.4, 0.64, 0.7);
    const cx = -0.8 + 0.2 * (S(0.36, 0.66, u) - S(0.88, 0.98, u));
    C.position.set(cx + 0.012 * sin(u * TAU * 40) * strain, 0.05 * lift, 0); C.rotation.z = -0.13 * lift;
    eyes.forEach(({ e, q }) => { e.scale.y = 1 - 0.45 * strain - 0.8 * max(0, 1 - Math.abs(u - 0.1) / 0.015); q.position.x = 0.02 + 0.02 * env(u, 0.18, 0.24, 0.8, 0.86); });
    // peel off, dash, wait, whip back
    const off = S(0.12, 0.22, u) - S(0.84, 0.9, u), run = S(0.27, 0.37, u) - S(0.74, 0.84, u);
    const x = L(cx + 0.4 * off, 0.96, run), hop = 0.2 * bump(u, 0.13, 0.23);
    W.position.set(x, -0.1 + hop + 0.12 * (bump(u, 0.27, 0.37) + bump(u, 0.74, 0.84)) + 0.03 * off * (1 - bump(u, 0.45, 0.7)), -0.3); // stays behind the chip, as a shadow does
    W.scale.setScalar(L(0.86, 1, off));
    const fast = bump(u, 0.27, 0.37) - bump(u, 0.74, 0.84); W.rotation.z = -0.3 * fast;
    feet.forEach((f, i) => { f.position.y = 0.17 + (i ? 1 : -1) * 0.04 * fast * sin(u * TAU * 30) + 0.05 * env(u, 0.48, 0.5, 0.64, 0.66) * i * Math.abs(sin(u * TAU * 16)); });
    we.forEach((e) => { e.scale.y = 1 - 0.85 * max(0, 1 - Math.abs(u - 0.57) / 0.015); });
    pads.forEach((p, i) => { const lit = env(u, 0.3 + i * 0.022, 0.325 + i * 0.022, 0.78, 0.86); p.material.color.set('#173a27').lerp(new THREE.Color('#eaff7a'), lit); });
  } };
}
sketch('quick-shadow-firmware--sign', signed(shadow, (G) => {
  const bh = spot(G, 0.5, 1.45), bo = bolt(bh, '#ffe14a', 0.72);
  const lines = [0, 1, 2].map((i) => { const h = spot(G, 0, 0.3 + i * 0.22, 0.6); return { h, i, g: outline(h, '#ffffff', [[-0.3, -0.035], [0.3, -0.035], [0.3, 0.035], [-0.3, 0.035]], 1) }; });
  const sw = [0, 1].map((i) => { const h = spot(G, -1, 1); return { h, i, g: drop(h, '#7fd8ff', 0.3) }; });
  return (u) => {
    const run = S(0.27, 0.37, u) - S(0.74, 0.84, u), x = L(-0.34, 0.96, run);
    show(bo, pop(0.28, 0.68, u)); move(bh, x, 1.37, 0.6);
    lines.forEach(({ h, i, g }) => { const k = bump(u, 0.29 + i * 0.008, 0.42 + i * 0.008); show(g, k); g.scale.x = max(0.001, k * (i === 1 ? 1.2 : 0.85)); move(h, x - 0.6, 0.32 + i * 0.22, 0.6); });
    const strain = env(u, 0.3, 0.36, 0.62, 0.68);
    sw.forEach(({ h, i, g }) => { const p = (u * 9 + i / 2) % 1, s = i ? 1 : -1; show(g, strain * sin(PI * p) * 1.1); move(h, -0.72 + s * (0.44 + 0.14 * p), 1.04 - 0.28 * p, 0.6); g.rotation.z = -s * 0.5; });
  };
}), 1.08, 0.72, 0, 6);

// ---- the boot: it hoists itself up
sketch('boot--sign', signed(a0['boot'], (G) => {
  const ar = [-1, 1].flatMap((s) => [0, 1].map((i) => { const h = spot(G, 0, 1, 0.3); const g = arrow(h, '#6fdc6a', 0.62); g.rotation.z = PI / 2; return { h, g, s, i }; }));
  const puff = [-1, 1].map((s) => { const h = spot(G, s * 0.55 + 0.1, 0.1, 0.6); const b = burst(h, 4, (g) => ball(g, '#d8d2c4', 0.15, 0, 0, 0), 0.5, 0.05, s > 0 ? -0.15 : PI - 0.7, s > 0 ? 0.85 : PI + 0.15); return b; });
  return (u) => {
    ar.forEach(({ h, g, s, i }) => { const a = 0.27 + i * 0.17, k = S(a, a + 0.24, u); show(g, k <= 0 || k >= 1 ? 0 : min(1, k * 5) * (1 - S(0.75, 1, k))); move(h, s * 1.08 + 0.08, 0.55 + 1.35 * k, 0.3); });
    puff.forEach((f) => f(S(0.755, 0.89, u)));
  };
}), 1.72, 1.3, 0, 6);

// ---- the tortoise: an update comes down, breaks, and leaves a dead brick
sketch('tortoise-firmware--sign', signed(a10['tortoise-firmware'], (G) => {
  const dh = spot(G, 0, 1.4), dn = arrow(dh, '#7fd8ff', 0.66); dn.rotation.z = -PI / 2;
  const tray = outline(dh, '#7fd8ff', [[-0.32, -0.38], [-0.2, -0.38], [-0.2, -0.5], [0.2, -0.5], [0.2, -0.38], [0.32, -0.38], [0.32, -0.62], [-0.32, -0.62]], 0.9);
  const xh = spot(G, 0, 1.38), xx = cross(xh, '#ff3b30', 0.82);
  const ph = spot(G, 0, 0.62, 0.8), puff = burst(ph, 9, (g, i) => ball(g, i % 2 ? '#cfd3e6' : '#9aa1bd', 0.13 + 0.04 * (i % 3), 0.2 * cos(i * 2.4), 0.14 * sin(i * 2.4), 0), 0.42, 0);
  return (u) => {
    const k = pop(0.08, 0.5, u); show(dn, k); show(tray, k); move(dh, 0, 1.68, 0.6); dn.position.y = -0.07 * sin(u * TAU * 14);
    show(xx, pop(0.52, 0.85, u)); xx.position.x = 0.04 * sin(u * TAU * 30) * env(u, 0.52, 0.53, 0.58, 0.61);
    puff(S(0.825, 0.94, u)); ph.scale.setScalar(max(0.001, S(0.825, 0.86, u)));
  };
}), 1.3, 0.78, 0, 7);

// ---- the bead beetle: an arrow sweeps round with every nudge of the ring
sketch('bead-roller-vmm--sign', signed(c5['bead-roller-vmm'], (G) => {
  const R = grp(G); R.rotation.y = 0.55; const N = 14, RR = 1.1, A0 = -1.15, A1 = 1.0;
  const root = grp(R); root.userData.detached = true;
  const seg = Array.from({ length: N }, (_, i) => { const a = L(A0, A1, i / N), b = L(A0, A1, (i + 1.15) / N); return tube(root, '#59e8ff', [a, (a + b) / 2, b].map((q) => [RR * sin(q), 0.07, RR * cos(q)]), 0.06); });
  const head = grp(root), tip = add(head, new THREE.ConeGeometry(0.19, 0.34, 3), '#59e8ff'); tip.rotation.z = -PI / 2; tip.scale.set(1, 1, 0.5);
  return (u) => {
    const t = u * 10; let on = 0, k = 0, h = 0;
    for (let s = 0; s < 2; s++) for (let i = 0; i < 3; i++) { const a = s * 5 + 2.3 + i * 0.8; if (t > a - 0.05 && t < a + 0.74) { k = S(a - 0.05, a + 0.4, t); on = S(a + 0.46, a + 0.72, t); h = s; } }
    const x = (h ? -1 : 1) * 0.45; root.position.x = x;
    seg.forEach((o, i) => { o.visible = i < k * N && i >= on * N; }); // wiped away from the tail
    const q = L(A0, A1, k) + 0.1; head.position.set(RR * sin(q), 0.07, RR * cos(q)); head.rotation.y = q; show(head, min(1, k * 4) * (1 - S(0.6, 1, on)));
  };
}), 1.25, 0.72, 0, 7);

// ---- the glass sponge: strain while stuck, a heart at the comforting
sketch('glass-sponge-vmm--sign', signed(c11['glass-sponge-vmm'], (G) => {
  const hh = face(G, 1.05, 1.35, 0.7), he = heart(hh, '#ff3b5c', 0.55);
  const d = [0, 1, 2].map((i) => { const h = face(G, 1, 1.1, 0.5); return { h, i, g: drop(h, '#7fd8ff', 0.3) }; });
  return (u) => {
    show(he, pop(0.775, 0.95, u)); const k = S(0.775, 0.95, u); move(hh, 1.18 + 0.02 * sin(u * TAU * 12), 1.46 + 0.18 * k, 0.7); he.scale.multiplyScalar(1 + 0.1 * sin(u * TAU * 16));
    const tug = env(u, 0.33, 0.36, 0.55, 0.58);
    d.forEach(({ h, i, g }) => { const p = (u * 16 + i / 3) % 1, a = 0.75 - i * 0.75; show(g, tug * sin(PI * p) * 1.2); move(h, 1.03 + cos(a) * 0.3 * (0.5 + p), 1.14 + sin(a) * 0.4 * (0.5 + p), 0.6); g.rotation.z = a - PI / 2; });
  };
}), 1.27, 0.93, 0, 7);

// ---- the cuckoo clock: dozes, wakes, and fast-forwards to catch up
const ff = (p, c, s) => { const g = grp(p); g.userData.detached = true; for (const x of [-0.25, 0.25]) outline(g, c, [[-0.24, 0.34], [0.28, 0], [-0.24, -0.34]], s, x * s); return g; };
sketch('b6-vmm-cuckoo-vmm--sign', signed(c5['b6-vmm-cuckoo-vmm--simple'], (G) => {
  const z = [0, 1].map((i) => { const h = spot(G, -0.9, 1.8); return { h, i, g: zed(h, '#cfe3ff', 0.42 + i * 0.18) }; });
  const fh = spot(G, -1.18, 1.25, 0.6), f = ff(fh, '#6fe8ff', 0.88);
  return (u) => {
    z.forEach(({ h, i, g }) => { const v = (u + 0.1) % 1, a = 0.02 + i * 0.1; show(g, pop(a, 0.42, v)); const k = S(a, 0.42, v); move(h, -0.88 - i * 0.34 - 0.1 * k, 1.75 + i * 0.36 + 0.18 * k); });
    show(f, pop(0.42, 0.64, u, 0.04)); move(fh, -1.18 + 0.05 * sin(u * TAU * 21), 1.25, 0.6);
  };
}), 1.45, 1.3, 0, 7);

// ---- grandpa: something fast behind the little door
sketch('b6-vmm-costume-vmm--sign', signed(c5['b6-vmm-costume-vmm--simple'], (G) => {
  const bh = spot(G, 0.72, 2.06, 0.5), bo = bolt(bh, '#ffe14a', 0.7);
  const rays = [[-1, 0.4], [-1, -0.4], [1, 0.4], [1, -0.4]].map(([s, y], i) => { const h = spot(G, 0.7 + s * 0.6, 0.72 + y * 0.8, 0.8); const g = outline(h, '#ffe14a', [[-0.16, -0.045], [0.16, -0.045], [0.16, 0.045], [-0.16, 0.045]], 1); g.rotation.z = s * y > 0 ? 0.55 : -0.55; return { g, i }; });
  return (u) => {
    const k = pop(0.39, 0.6, u, 0.04); show(bo, k); bo.rotation.z = 0.12 * sin(u * TAU * 14);
    rays.forEach(({ g, i }) => show(g, k * (0.75 + 0.35 * ((Math.floor(u * 70) + i) % 2))));
  };
}), 1.3, 1.02, 0, 7);

// ---- the floppy: its glove knocks a padlock open
sketch('b6-vmm-jack-vmm--sign', signed(c5['b6-vmm-jack-vmm--simple'], (G) => {
  const lh = spot(G, 1.4, 2.42, 0.2), lk = lock(lh, '#ffc93e', 0.95);
  const bh = spot(G, 1.28, 2.3, 0.75), st = star(bh, '#ffffff', 0.85, 0, 0, 8, 0.24);
  const bits = burst(bh, 6, (g) => bx(g, '#ffc93e', 0.1, 0.1, 0.05, 0, 0, 0), 0.62, 0.3);
  G.position.set(...at(-0.32, 0, 0));
  return (u) => {
    show(lk, pop(0.22, 0.7, u));
    const hit = S(0.462, 0.5, u), shake = env(u, 0.47, 0.48, 0.53, 0.58);
    move(lh, 1.38 + 0.24 * hit + 0.03 * sin(u * TAU * 25) * shake, 2.4 + 0.22 * hit, 0.2); lk.rotation.z = -0.22 * hit;
    const sk = lk.userData.shackle; sk.position.y = -0.12 * hit + 0.1 * bump(u, 0.462, 0.56); sk.position.x = 0.34 * hit; // swung open: one leg left in the lock
    show(st, pop(0.458, 0.53, u, 0.015)); bits(S(0.465, 0.6, u));
  };
}), 1.64, 1.46, 0, 7);
