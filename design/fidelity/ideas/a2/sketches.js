// Agent 2's critters. Faces +x, floor y 0, u 0..1 loops.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI;
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)); // rises a..b, falls c..d
function eye(p, x, y, z, r = 0.08) { const g = grp(p, x, y, z), s = z < 0 ? -1 : 1; ball(g, '#fff8e0', r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.55, 0.005, s * r * 0.5); return g; }
function leg(p, c, hip, knee, foot, r = 0.07) { const g = grp(p, ...hip); rod(g, c, [0, 0, 0], knee, r, r * 0.8); rod(g, c, knee, foot, r * 0.8, r * 0.65); ball(g, c, r * 1.1, foot[0] + r * 0.6, foot[1], foot[2], 1.5, 0.7, 1.1); return g; }

// ---- newt: walks the boards, slips into the mill race, swims
function newt() {
  const G = new THREE.Group(), a = '#2fb3a6', b = '#ffa53a', d = '#176a72';
  bx(G, '#8a5a3a', 1.2, 0.3, 1.0, -0.7, 0.15, 0); bx(G, '#3f78d8', 1.35, 0.16, 1.0, 0.575, 0.08, 0);
  const ripples = [0, 1, 2].map(() => add(G, new THREE.TorusGeometry(0.2, 0.025, 6, 20), '#bfe2ff', 0, 0.17, 0)); ripples.forEach((r) => r.rotation.x = PI / 2);
  const N = grp(G); const body = [], n = 11;
  for (let i = 0; i < n; i++) { const g = grp(N), r = i < 5 ? 0.17 - Math.abs(i - 2) * 0.012 : 0.135 * (1 - (i - 5) / 13); ball(g, a, r, 0, 0, 0, 1.25, 0.85, 1); ball(g, b, r * 0.8, 0, -r * 0.4, 0, 1.25, 0.7, 1); if (i >= 5) ball(g, d, r, 0, r * 0.7, 0, 0.9, 1.5, 0.22); else if (i % 2) ball(g, b, 0.04, 0, r * 0.8, 0); body.push(g); }
  const H = grp(N); ball(H, a, 0.23, 0, 0, 0, 1.25, 0.8, 1.05); ball(H, b, 0.18, 0.04, -0.08, 0, 1.25, 0.6, 1); for (const s of [-1, 1]) eye(H, 0.08, 0.17, s * 0.15, 0.09);
  const legs = [[1, 1], [1, -1], [4, 1], [4, -1]].map(([i, s]) => ({ i, s, g: leg(N, d, [0, 0, 0], [0.03, -0.02, s * 0.24], [0.1, -0.2, s * 0.34], 0.06) }));
  return { G, tick(u) {
    // walk right off the boards, plop, swim round, climb back
    const x = u < 0.38 ? -0.45 + 0.6 * (u / 0.38) : u < 0.52 ? 0.15 + 0.5 * S(0.38, 0.52, u) : u < 0.68 ? 0.65 + 0.12 * sin(PI * (u - 0.52) / 0.16) : 0.65 - 1.1 * S(0.68, 1, u);
    const back = u > 0.6 && u < 0.985, swim = win(0.42, 0.5, 0.78, 0.86, u), jump = win(0.36, 0.42, 0.42, 0.5, u), turn = S(0.56, 0.66, u) - S(0.96, 1, u);
    N.position.set(x, 0, 0.35 * sin(PI * S(0.5, 0.74, u))); N.rotation.y = PI * turn;
    const dir = cos(PI * turn) >= 0 ? 1 : -1;
    const lift = (px) => { const wx = x + px * dir, ground = wx < -0.1 ? 0.52 : 0.52 - 0.36 * S(-0.1, 0.35, wx); return ground + 0.55 * jump; };
    const wig = (k) => (0.05 + 0.15 * swim * (k / n)) * sin(u * TAU * 7 - k * 0.7) * (1 + 0.3 * (k > 5));
    body.forEach((g, i) => { const px = 0.18 - i * 0.11; g.position.set(px, lift(px) + (i > 5 ? 0.06 * swim : 0), wig(i)); g.scale.y = i > 5 ? 1 + 0.5 * swim : 1; });
    H.position.set(0.45, lift(0.45) + 0.05, wig(0) * 0.5);
    legs.forEach((l) => { const b0 = body[l.i].position; l.g.position.set(b0.x, b0.y, b0.z + l.s * 0.08); l.g.rotation.y = swim > 0.5 ? l.s * 1.2 : 0.6 * sin(u * TAU * 8 + (l.i > 2 ? PI : 0) + (l.s > 0 ? 0 : PI)); l.g.scale.setScalar(1 - 0.3 * swim); });
    ripples.forEach((r, i) => { const k = (u * 4 + i / 3) % 1; r.visible = swim > 0.3; r.position.set(x - 0.2, 0.17, N.position.z); r.scale.set(1 + k * 2.2, 1 + k * 2.2, 1); });
  } };
}

// ---- hounds: one family. Same white blaze, big black nose, cream coat with a slate saddle.
const FUR = '#efe3c4', SADDLE = '#4d5fa8', EAR = '#a8552f', WHITE = '#ffffff';
function houndHead(p, ears, k = 1) {
  const H = grp(p); H.scale.setScalar(k); ball(H, FUR, 0.23, 0, 0, 0, 1, 0.95, 0.95); ball(H, FUR, 0.14, 0.23, -0.07, 0, 1.35, 0.85, 1); ball(H, INK, 0.085, 0.43, -0.03, 0); ball(H, WHITE, 0.09, 0.14, 0.11, 0, 1.6, 0.9, 0.5);
  for (const s of [-1, 1]) { eye(H, 0.15, 0.06, s * 0.15, 0.065); bx(H, EAR, 0.11, 0.035, 0.05, 0.16, 0.14, s * 0.17).rotation.z = -0.25; }
  const E = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.14, s * 0.2); if (ears === 'up') { const c = add(e, new THREE.ConeGeometry(0.11, 0.38, 8), EAR, 0, 0.18, 0); c.scale.z = 0.55; e.rotation.x = s * 0.25; } else { ball(e, EAR, 0.13, 0, -0.22, s * 0.03, 0.9, 2.0, 0.45); e.rotation.x = -s * 0.15; } return e; });
  return { H, E };
}
function tailUp(p, len, white = true) { const T = grp(p); rod(T, FUR, [0, 0, 0], [-0.16, len, 0], 0.07, 0.045); if (white) ball(T, WHITE, 0.07, -0.18, len + 0.04, 0); return T; }
function basset() {
  const G = new THREE.Group(), tiles = grp(G);
  const T = []; for (let i = 0; i < 6; i++) { const t = grp(tiles, -1.0 + i * 0.42, 0.03, 0.05); bx(t, '#e8e0f5', 0.36, 0.06, 0.5, 0, 0, 0); const mark = bx(t, '#7a6a9a', 0.2, 0.07, 0.08, 0, 0.01, 0); const ok = grp(t); rod(ok, '#2fbf5a', [-0.11, 0.06, 0.02], [-0.02, 0.06, 0.13], 0.045); rod(ok, '#2fbf5a', [-0.02, 0.06, 0.13], [0.13, 0.06, -0.13], 0.045); T.push({ t, ok, mark }); }
  const D = grp(G, -0.2, 0, 0), B = grp(D, 0, 0.56, 0);
  ball(B, FUR, 0.27, 0, 0, 0, 2.2, 1, 1); ball(B, SADDLE, 0.26, -0.1, 0.07, 0, 1.6, 0.95, 1.05);
  const legs = [[0.38, 1], [0.38, -1], [-0.42, 1], [-0.42, -1]].map(([x, s]) => leg(B, FUR, [x, -0.12, s * 0.21], [0.06, -0.2, s * 0.03], [0, -0.39, s * 0.02], 0.09));
  const tail = tailUp(grp(B, -0.55, 0.08, 0), 0.5);
  const { H, E } = houndHead(B, 'down', 1.15);
  return { G, tick(u) {
    const sit = win(0.62, 0.72, 0.9, 1, u), walk = 1 - sit, sniffs = u * TAU * 8;
    B.rotation.z = 0.6 * sit; B.position.y = 0.56 - 0.08 * sit + 0.04 * Math.abs(sin(u * TAU * 6)) * walk;
    D.position.x = -0.65 + 0.85 * S(0, 0.6, u) - 0.85 * S(0.9, 1, u);
    H.position.set(0.66, (-0.14 + 0.14 * sin(sniffs)) * walk + 0.38 * sit, 0); H.rotation.z = -0.3 * walk - 0.35 * sit + 0.12 * sin(sniffs) * walk;
    E.forEach((e, i) => { e.rotation.z = 0.25 * sin(sniffs + i) * walk; });
    legs.forEach((l, i) => { l.rotation.z = walk * 0.6 * sin(u * TAU * 6 + (i % 3 ? PI : 0)); if (i > 1) l.rotation.z -= 0.9 * sit; });
    tail.rotation.z = 0.2 + 0.4 * sin(u * TAU * 10) * sit; tail.rotation.x = 0.3 * sin(u * TAU * 5);
    T.forEach(({ t, ok, mark }) => { const passed = t.position.x < D.position.x + (sit > 0.5 ? 1.6 : 0.75) && u < 0.96; ok.visible = passed; mark.visible = !passed; });
  } };
}
function gate() {
  const G = new THREE.Group(); bx(G, '#8b8fa3', 0.14, 1.0, 0.14, -1.25, 0.5, -0.2); ball(G, '#c9cfe6', 0.11, -1.25, 1.02, -0.2);
  const chain = grp(G), D = grp(G), B = grp(D, 0, 0.92, 0);
  ball(B, FUR, 0.27, 0.05, 0, 0, 1.7, 1.15, 0.95); ball(B, SADDLE, 0.25, -0.1, 0.09, 0, 1.4, 1, 1.02);
  const legs = [[0.36, 1], [0.36, -1], [-0.34, 1], [-0.34, -1]].map(([x, s]) => leg(B, FUR, [x, -0.14, s * 0.18], [x > 0 ? 0.02 : -0.14, -0.36, s * 0.04], [x > 0 ? 0 : -0.02, -0.72, s * 0.05], 0.085));
  rod(B, FUR, [0.34, 0.08, 0], [0.55, 0.45, 0], 0.17, 0.13);
  const col = add(B, new THREE.TorusGeometry(0.17, 0.07, 8, 16), '#d23b4e', 0.46, 0.28, 0); col.rotation.set(PI / 2, -0.55, 0, 'YXZ'); col.rotation.set(PI / 2, -0.55, 0);
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; ball(col, '#f4f4ff', 0.05, cos(an) * 0.23, sin(an) * 0.23, 0); }
  const tail = tailUp(grp(B, -0.45, 0.12, 0), 0.45), { H, E } = houndHead(B, 'up', 1.15); 
  return { G, tick(u) {
    // runs round in a loop-sniffing circle; the chain pulls him up short
    const go = S(0.05, 0.4, u) - S(0.62, 0.92, u), yank = win(0.36, 0.42, 0.52, 0.62, u), run = sin(PI * S(0.05, 0.4, u)) + sin(PI * S(0.62, 0.92, u));
    D.position.x = -0.35 + 0.75 * go - 0.1 * yank; B.rotation.z = 0.45 * yank;
    H.position.set(0.66, 0.58 - 0.28 * win(0.04, 0.12, 0.28, 0.36, u), 0); H.rotation.z = -0.45 * win(0.04, 0.12, 0.28, 0.36, u) + 0.25 * yank * sin(u * TAU * 12);
    legs.forEach((l, i) => { l.rotation.z = 0.5 * run * sin(u * TAU * 9 + (i % 3 ? PI : 0)) + (i < 2 ? 0.7 * yank : -0.45 * yank); });
    tail.rotation.z = 0.3 - 0.9 * win(0.4, 0.5, 0.6, 0.7, u); E.forEach((e, i) => { e.rotation.z = 0.15 * sin(u * TAU * 4 + i) - 0.5 * win(0.5, 0.6, 0.7, 0.8, u); });
    chain.clear(); const a = [-1.25, 0.95, -0.2], b = [D.position.x + 0.3, 1.08 + 0.3 * yank, 0.05], taut = min(1, max(0, go)); for (let i = 0; i <= 11; i++) { const f = i / 11, q = add(chain, new THREE.TorusGeometry(0.065, 0.022, 6, 10), '#d9deef', a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - (1 - taut) * 0.7 * sin(PI * f), a[2] + (b[2] - a[2]) * f); if (i % 2) q.rotation.x = PI / 2; }
  } };
}
function guard() {
  const G = new THREE.Group(), D = grp(G), R = grp(D, 0, 0.72, 0);
  ball(R, FUR, 0.4, -0.05, 0, 0, 1.55, 1.1, 1.1); ball(R, SADDLE, 0.38, -0.22, 0.13, 0, 1.3, 1, 1.12);
  for (let i = 0; i < 16; i++) { const an = i * 2.4, x = -0.55 + (i % 8) * 0.15; ball(R, i % 3 ? FUR : WHITE, 0.14, x, sin(an) * 0.3 - 0.06, cos(an) * 0.36); }
  for (let i = 0; i < 9; i++) ball(R, WHITE, 0.17, 0.42 + 0.05 * sin(i * 1.7), 0.12 + 0.25 * cos(i * TAU / 9), 0.28 * sin(i * TAU / 9));
  const legs = [[0.38, 1], [0.38, -1], [-0.45, 1], [-0.45, -1]].map(([x, s]) => leg(R, FUR, [x, -0.2, s * 0.27], [0.03, -0.25, s * 0.02], [0, -0.45, s * 0.02], 0.14));
  const tail = tailUp(grp(R, -0.65, 0.15, 0), 0.55); tail.scale.setScalar(1.3);
  const { H, E } = houndHead(R, 'down', 1.55); const tongue = ball(H, '#ff6f91', 0.08, 0.3, -0.19, 0.04, 1.4, 0.5, 1);
  const Q = grp(G, 1.35, 1.75, 0); ball(Q, '#f4f4ff', 0.34, 0, 0, 0, 1.35, 0.85, 0.3); rod(Q, '#f4f4ff', [-0.1, -0.2, 0], [0.15, -0.55, 0], 0.09, 0.01);
  const txt = grp(Q, 0, 0, 0.11); for (let i = 0; i < 8; i++) bx(txt, ['#d23b4e', '#2a2f5e', '#c07a1f'][i % 3], 0.1, 0.1 + 0.05 * (i % 2), 0.04, -0.25 + (i % 4) * 0.17, i < 4 ? 0.08 : -0.09, 0.01);
  return { G, tick(u) {
    const mad = win(0.02, 0.1, 0.4, 0.46, u), roll = win(0.48, 0.62, 0.82, 0.94, u), bark = max(0, sin(u * TAU * 10)) * mad;
    txt.visible = u < 0.44 || u > 0.96; Q.scale.setScalar(u > 0.44 && u < 0.5 ? 0.6 + 0.4 * S(0.44, 0.5, u) : 1 + 0.08 * bark);
    D.position.set(-0.45 + 0.38 * bark + 0.1 * mad - 0.25 * roll, 0, -0.45 * roll);
    R.rotation.x = -PI * roll; R.position.y = 0.72 - 0.08 * roll + 0.22 * bark; R.rotation.z = -0.12 * mad;
    H.position.set(0.72, 0.38 - 0.25 * mad + 0.08 * bark - 0.3 * roll, 0); H.rotation.x = PI * roll; H.rotation.z = 0.1 * mad + 0.4 * bark; tongue.visible = roll > 0.5;
    E.forEach((e, i) => { e.rotation.z = 0.5 * bark; });
    legs.forEach((l, i) => { l.rotation.z = 0.7 * roll * sin(u * TAU * 9 + i * 1.7); l.scale.setScalar(1 + 0.45 * roll); });
    tail.rotation.z = -0.3 * mad + 0.2; tail.rotation.x = 0.8 * sin(u * TAU * 9) * roll;
  } };
}

// ---- sloths: one face (pale disc, dark eye stripes), two ways of hanging
const SL = '#b59a78', SLD = '#7d6350', FACE = '#f6ead0', MASK = '#4a2f2a';
function slothHead(p) {
  const H = grp(p); ball(H, SL, 0.27, 0, 0, 0); ball(H, FACE, 0.23, 0.09, -0.01, 0, 0.8, 0.95, 1.05); ball(H, INK, 0.055, 0.28, -0.04, 0, 1, 0.8, 1.4); bx(H, MASK, 0.02, 0.025, 0.13, 0.27, -0.13, 0);
  const eyes = [-1, 1].map((s) => { const m = ball(H, MASK, 0.09, 0.22, 0.03, s * 0.13, 0.6, 0.8, 1.35); m.rotation.x = s * 0.5; const open = grp(H, 0.28, 0.05, s * 0.11); ball(open, '#fff8e0', 0.055, 0, 0, 0); ball(open, INK, 0.03, 0.045, 0, 0); const shut = bx(H, FACE, 0.02, 0.022, 0.09, 0.295, 0.04, s * 0.11); return { open, shut }; });
  return { H, look(i, o) { const e = eyes[i]; e.open.visible = o > 0.1; e.open.scale.y = max(0.1, o); e.shut.visible = o <= 0.1; } };
}
function arm(p, pts, r = 0.085) { const g = grp(p); tube(g, SL, pts, r); const e = pts[pts.length - 1]; ball(g, SL, r, ...e); for (const k of [-1, 0, 1]) tube(g, FACE, [e, [e[0] + 0.05, e[1] + 0.13, e[2] + k * 0.06], [e[0] + 0.17, e[1] + 0.07, e[2] + k * 0.08]], 0.024); return g; }
function appSloth() {
  const G = new THREE.Group();
  bx(G, '#e8edf5', 2.3, 1.6, 0.08, 0, 1.1, -0.42); bx(G, '#2f5597', 2.3, 0.26, 0.5, 0, 1.96, -0.2); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(G, c, 0.075, -0.98 + i * 0.2, 1.96, 0.07);
  const btn = bx(G, '#6cc06a', 0.55, 0.3, 0.2, 0.72, 0.62, -0.3);
  const evs = [0, 1, 2, 3, 4].map(() => ball(G, '#e04fa8', 0.09, 0, 0, 0));
  const P = grp(G, -0.12, 1.86, 0.1), B = grp(P);
  ball(B, SL, 0.3, 0, -0.78, 0, 0.95, 1.35, 0.9); ball(B, SLD, 0.24, -0.08, -0.75, -0.06, 0.95, 1.4, 0.95);
  const L = arm(B, [[-0.18, -0.55, 0.05], [-0.42, -0.25, 0.08], [-0.34, 0.02, 0.08]]);
  const Rg = grp(B, 0.2, -0.55, 0.05), up = arm(Rg, [[0, 0, 0], [0.26, 0.3, 0.03], [0.16, 0.56, 0.03]]);
  for (const s of [-1, 1]) arm(B, [[s * 0.12, -1.05, 0.1], [s * 0.3, -1.22, 0.24], [s * 0.2, -1.42, 0.22]], 0.09);
  const h = slothHead(B); h.H.position.set(0.04, -0.34, 0.22); h.H.rotation.y = -1.15;
  return { G, tick(u) {
    const busy = u < 0.5, reach = win(0.68, 0.76, 0.9, 0.96, u), press = win(0.76, 0.79, 0.84, 0.88, u);
    evs.forEach((e, i) => { const k = (u * 8 + i * 0.21) % 1; e.visible = busy && u * 8 + i * 0.21 < 4; e.position.set(0.55 + 0.11 * i, 1.75 - 1.25 * k, 0.05); });
    P.rotation.z = busy ? 0.09 * sin(u * TAU * 4) : 0.09 * sin(u * TAU * 4) * (1 - S(0.5, 0.58, u));
    Rg.rotation.z = -2.1 * reach - 0.25 * press; Rg.scale.setScalar(1 + 0.15 * reach); h.H.rotation.z = -0.25 * reach;
    const o = win(0.56, 0.64, 0.92, 0.97, u); h.look(0, o); h.look(1, o);
    btn.scale.y = 1 - 0.45 * press; btn.position.z = -0.3 - 0.05 * press;
  } };
}
function nopSloth() {
  const G = new THREE.Group(); bx(G, '#8a5a3a', 2.6, 0.22, 0.3, 0, 1.62, 0); for (const x of [-1.2, 1.2]) bx(G, '#6b4028', 0.14, 1.7, 0.2, x, 0.85, -0.1);
  const P = grp(G, 0, 1.5, 0), B = grp(P);
  ball(B, SL, 0.3, -0.02, -0.55, 0, 1.75, 0.95, 1); ball(B, SLD, 0.26, -0.08, -0.67, 0, 1.7, 0.85, 1.02);
  const limb = (x, ex, z) => { const g = grp(B, x, -0.52, z); arm(g, [[0, 0, 0], [(ex - x) * 0.6, 0.28, 0.06 * Math.sign(z)], [ex - x, 0.6, 0]]); return g; };
  const limbs = [limb(0.3, 0.5, 0.2), limb(0.2, 0.3, -0.2), limb(-0.42, -0.68, 0.2), limb(-0.3, -0.4, -0.2)];
  const h = slothHead(B); h.H.position.set(0.58, -0.62, 0.16); h.H.rotation.set(0, -1.05, 0);
  const zs = [0, 1, 2].map(() => { const z = grp(G); for (const [a, b] of [[[-0.08, 0.08], [0.08, 0.08]], [[0.08, 0.08], [-0.08, -0.08]], [[-0.08, -0.08], [0.08, -0.08]]]) rod(z, '#fff6a8', [...a, 0], [...b, 0], 0.028); return z; });
  return { G, tick(u) {
    const wake = win(0.4, 0.48, 0.62, 0.68, u), shift = win(0.56, 0.66, 0.74, 0.84, u);
    P.rotation.x = 0.2 * sin(u * TAU * 2); P.rotation.z = 0.13 * sin(u * TAU); B.position.y = 0.035 * sin(u * TAU * 3);
    h.look(0, 0); h.look(1, wake); h.H.rotation.z = 0.25 * (1 - wake); h.H.position.y = -0.68 + 0.14 * wake;
    limbs[0].rotation.z = -1.9 * shift; limbs[0].position.x = 0.3 + 0.12 * shift;
    zs.forEach((z, i) => { const k = (u * 3 + i / 3) % 1; z.visible = wake < 0.3 && shift < 0.3; z.position.set(0.85 + 0.35 * k, 0.95 + 0.45 * k, 0.4); z.scale.setScalar(0.6 + k); });
  } };
}

// ---- chameleon: climbs, then squares itself to match what passed
function chameleon() {
  const G = new THREE.Group(), a = '#6fd83f', b = '#2f9a4a', y = '#ffe23a';
  rod(G, '#c9a46a', [-0.2, 0, -0.1], [-0.2, 0.75, -0.1], 0.09); rod(G, '#c9a46a', [-1.1, 0.75, -0.1], [0.7, 0.75, -0.1], 0.075);
  const liz = grp(G), B = grp(liz, -0.2, 1.08, 0);
  ball(B, a, 0.28, 0, 0, 0, 1.5, 1.05, 0.7); for (let i = 0; i < 7; i++) add(B, new THREE.ConeGeometry(0.07, 0.15, 6), b, -0.33 + i * 0.11, 0.3 - Math.abs(i - 3) * 0.022, 0);
  for (const x of [-0.2, 0.05, 0.28]) rod(B, y, [x, 0.2, 0.19], [x - 0.07, -0.18, 0.19], 0.035);
  const H = grp(B, 0.46, 0.08, 0); ball(H, a, 0.2, 0, 0, 0, 1.2, 0.95, 0.8); add(H, new THREE.ConeGeometry(0.15, 0.32, 8), b, -0.06, 0.2, 0).rotation.z = 0.5;
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.04, 0.05, s * 0.17); ball(e, y, 0.12, 0, 0, 0); ball(e, INK, 0.045, 0, 0, s * 0.11); return e; });
  const tongue = grp(H, 0.2, -0.07, 0);
  const tail = grp(B, -0.4, -0.02, 0); const pts = []; for (let i = 0; i <= 24; i++) { const f = i / 24, an = 1.55 + f * 7.2, r = 0.3 * (1 - f * 0.75); pts.push([-0.04 + cos(an) * r, -0.3 + sin(an) * r, 0]); } tube(tail, a, pts, 0.065);
  const legs = [[0.25, 1], [0.25, -1], [-0.25, 1], [-0.25, -1]].map(([x, s]) => leg(B, b, [x, -0.12, s * 0.14], [x > 0 ? 0.12 : -0.12, -0.04, s * 0.14], [x > 0 ? 0.04 : -0.04, -0.27, -0.06 + s * 0.05], 0.06));
  const blk = grp(G, -0.2, 1.12, 0); bx(blk, a, 0.72, 0.68, 0.45, 0, 0, 0); bx(blk, y, 0.1, 0.7, 0.47, -0.16, 0, 0); bx(blk, y, 0.1, 0.7, 0.47, 0.06, 0, 0); for (const s of [-1, 1]) { ball(blk, y, 0.11, 0.24, 0.12, s * 0.23); ball(blk, INK, 0.05, 0.27, 0.12, s * 0.32); } tube(blk, a, pts.map((p) => [p[0] - 0.42, p[1] + 0.05, 0]), 0.06);
  const cube = grp(G); bx(cube, '#ff8b3d', 0.42, 0.42, 0.42, 0, 0, 0); const orb = ball(G, '#e04fa8', 0.24, 0, 0, 0);
  return { G, tick(u) {
    const sq = win(0.26, 0.34, 0.6, 0.64, u); // a square thing passes; he becomes square; a round one surprises him
    cube.visible = u < 0.3; cube.position.set(1.05 - 2.2 * (u / 0.3), 0.22, 0.35);
    orb.visible = u > 0.52 && u < 0.86; orb.position.set(1.15 - 2.3 * S(0.52, 0.86, u), 0.25 + 0.3 * Math.abs(sin(u * TAU * 8)), 0.35);
    liz.visible = sq < 0.5; blk.visible = !liz.visible; const k = liz.visible ? sq : 1 - sq;
    liz.scale.set(1 - 0.2 * k, 1 + 0.25 * k, 1); liz.position.set(-0.04 * k, -0.25 * k, 0); blk.scale.setScalar(0.75 + 0.25 * sq);
    const step = win(0, 0.04, 0.2, 0.26, u); B.position.x = -0.5 + 0.3 * S(0, 0.25, u) - 0.3 * S(0.9, 1, u); B.position.y = 1.08 + 0.05 * sin(u * TAU * 8) * step;
    legs.forEach((l, i) => { l.rotation.z = 0.4 * sin(u * TAU * 8 + (i % 3 ? PI : 0)) * step; });
    const startle = win(0.62, 0.66, 0.72, 0.8, u); B.position.y += 0.35 * startle; B.rotation.z = 0.25 * startle;
    eyes.forEach((e, i) => { e.rotation.y = 0.9 * sin(u * TAU * 3 + i * 2); e.scale.setScalar(1 + 0.3 * startle); });
    const lick = win(0.82, 0.85, 0.87, 0.91, u); tongue.clear(); if (lick > 0.05) { rod(tongue, '#ff6f91', [0, 0, 0], [0.8 * lick, -0.1 * lick, 0], 0.035); ball(tongue, '#ff6f91', 0.08, 0.8 * lick, -0.1 * lick, 0); }
    tail.rotation.z = 0.12 * sin(u * TAU * 2) - 0.6 * startle;
  } };
}

// ---- pack rat: the sack only ever grows
function rat() {
  const G = new THREE.Group(), a = '#a9a4b8', p = '#f29cb0';
  const belt = bx(G, '#3a3d52', 2.5, 0.08, 0.8, 0, 0.04, 0);
  const R = grp(G, 0.42, 0.42, 0); ball(R, a, 0.26, 0, 0, 0, 1.35, 0.95, 0.85); ball(R, '#e9e3ee', 0.2, 0.05, -0.08, 0, 1.3, 0.8, 0.9);
  const H = grp(R, 0.38, 0.13, 0); ball(H, a, 0.18, 0, 0, 0, 1.15, 1, 0.95); add(H, new THREE.ConeGeometry(0.13, 0.28, 10), a, 0.24, -0.04, 0).rotation.z = -PI / 2; ball(H, p, 0.055, 0.39, -0.04, 0);
  for (const s of [-1, 1]) { const e = grp(H, -0.06, 0.2, s * 0.15); ball(e, a, 0.13, 0, 0, 0, 0.45, 1, 1); ball(e, p, 0.085, 0.045, 0, 0, 0.4, 1, 1); eye(H, 0.11, 0.05, s * 0.14, 0.055); for (const y of [-0.04, -0.1]) rod(H, PALE, [0.25, -0.06, s * 0.05], [0.3, y, s * 0.28], 0.01); }
  const legs = [[0.22, 1], [0.22, -1], [-0.22, 1], [-0.22, -1]].map(([x, s]) => leg(R, p, [x, -0.14, s * 0.16], [0.04, -0.06, s * 0.05], [0, -0.22, s * 0.05], 0.05));
  const tail = grp(G);
  const Sk = grp(G, -0.45, 0, 0), bag = ball(Sk, '#d9a441', 0.4, 0, 0.4, 0); const patch = bx(Sk, '#a8602e', 0.22, 0.2, 0.05, 0.05, 0.4, 0.4); const tie = grp(Sk); rod(tie, '#d9a441', [0, 0, 0], [0.14, 0.14, 0], 0.11, 0.06);
  const junk = [['#e04fa8', 0.1], ['#3fb6e0', 0.45], ['#6cc06a', 0.72]].map(([c, x]) => { const j = grp(Sk); bx(j, c, 0.17, 0.17, 0.17, 0, 0, 0); return j; });
  const loot = bx(G, '#e0604f', 0.22, 0.22, 0.22, 0, 0, 0), rope = grp(G);
  return { G, tick(u) {
    const grab = win(0.34, 0.42, 0.44, 0.52, u), toss = S(0.46, 0.64, u), grown = S(0.62, 0.68, u) * (1 - S(0.94, 1, u)), tug = win(0.68, 0.74, 0.9, 0.96, u), heave = max(0, sin(u * TAU * 6)) * tug;
    R.position.x = 0.42 + 0.14 * heave; R.rotation.z = -0.4 * grab + 0.25 * heave; H.rotation.z = -0.35 * grab;
    legs.forEach((l, i) => { l.rotation.z = 0.55 * sin(u * TAU * 8 + (i % 3 ? PI : 0)) * (1 - grab); });
    const s = 0.85 + 0.55 * grown, wob = 0.06 * sin(u * TAU * 12) * tug; Sk.position.x = -0.35 - 0.2 * s - 0.2 + 0.07 * heave; bag.scale.set(s, s * 0.92, s); bag.position.y = 0.38 * s + 0.06; patch.position.set(0.05, 0.4 * s, 0.4 * s); Sk.rotation.z = wob; tie.position.set(0.2 * s, 0.68 * s, 0);
    junk.forEach((j, i) => { const an = [2.2, 1.45, 2.9][i]; j.position.set(cos(an) * 0.36 * s, 0.38 * s + sin(an) * 0.36 * s, 0.14 * (i - 1)); j.rotation.set(i, i * 2, i + 0.5); });
    const from = [1.15 - 0.2 * S(0, 0.38, u), 0.2], mouth = [R.position.x + 0.62, 0.34], end = [Sk.position.x, 0.75 * s]; const held = u > 0.42 && u < 0.47;
    loot.visible = u < 0.64 || u > 0.96; loot.position.set(u < 0.42 || u > 0.96 ? (u > 0.96 ? 1.15 : from[0]) : held ? mouth[0] : mouth[0] + (end[0] - mouth[0]) * toss, u < 0.42 || u > 0.96 ? 0.2 : held ? mouth[1] + 0.15 : mouth[1] + (end[1] - mouth[1]) * toss + 0.9 * sin(PI * toss), 0); loot.rotation.z = -toss * TAU;
    rope.clear(); tube(rope, '#efe9d6', [[Sk.position.x + 0.3 * s, 0.66 * s + 0.05, 0.05], [(Sk.position.x + R.position.x) / 2 + 0.1, 0.6, 0.26], [R.position.x + 0.05, 0.62, 0.05]], 0.03);
    tail.clear(); const x0 = R.position.x - 0.3; tube(tail, p, [[x0, 0.42, 0], [x0 - 0.1, 0.22, 0.36], [x0 - 0.45, 0.14, 0.55 + 0.1 * sin(u * TAU * 4)], [x0 - 0.8, 0.3 + 0.12 * sin(u * TAU * 4), 0.55]], 0.04);
  } };
}

// ---- Lazarus fern: rides in curled and brown, opens, walks off on its roots
function fern() {
  const G = new THREE.Group(), green = '#4fd45a', green2 = '#2c9a52', brown = '#a8743c', brown2 = '#7a4e2a';
  bx(G, '#3a3d52', 2.6, 0.08, 0.8, 0, 0.04, 0); const marks = []; for (let i = 0; i < 8; i++) marks.push(bx(G, '#8b8fa3', 0.06, 0.09, 0.8, 0, 0.05, 0));
  bx(G, '#4a2a26', 0.3, 1.1, 0.9, -1.35, 0.55, 0); bx(G, '#ff9a2e', 0.06, 0.55, 0.6, -1.18, 0.45, 0);
  const F = grp(G), pot = grp(F, 0, 0.5, 0);
  add(pot, new THREE.CylinderGeometry(0.3, 0.21, 0.38, 14), '#e0704a', 0, 0, 0); add(pot, new THREE.CylinderGeometry(0.34, 0.34, 0.09, 14), '#f49b6a', 0, 0.2, 0);
  const eyes = [-1, 1].map((s) => { const g = grp(pot, 0.14 + s * 0.12, 0.0, 0.27 - s * 0.05); ball(g, '#fff8e0', 0.095, 0, 0, 0); ball(g, INK, 0.05, 0.03, 0, 0.075); return g; });
  const lids = [-1, 1].map((s) => bx(pot, '#7a3a2a', 0.15, 0.03, 0.04, 0.14 + s * 0.12, 0, 0.3 - s * 0.05));
  const roots = [0, 1, 2, 3].map((i) => { const g = grp(pot, [0.16, 0.02, -0.14, -0.04][i], -0.18, [0.12, -0.18, 0.08, 0.2][i]); const s = i < 2 ? 1 : -1; tube(g, '#f2dcae', [[0, 0, 0], [s * 0.14, -0.08, 0], [s * 0.1, -0.2, 0], [s * 0.2, -0.27, 0]], 0.045); return g; });
  const fr = grp(pot, 0, 0.24, 0);
  return { G, tick(u) {
    const open = S(0.34, 0.56, u) * (1 - S(0.93, 0.99, u)), walk = win(0.58, 0.62, 0.9, 0.94, u), ride = S(0, 0.34, u);
    F.position.x = u < 0.56 ? 0.65 - 1.1 * ride : -0.45 + 1.1 * S(0.58, 0.94, u); F.visible = u < 0.975;
    marks.forEach((m, i) => { m.position.x = -1.25 + ((i * 0.33 - u * 2.64) % 2.64 + 2.64) % 2.64; });
    pot.position.y = 0.3 + 0.24 * open + 0.06 * Math.abs(sin(u * TAU * 10)) * walk; pot.rotation.z = 0.1 * sin(u * TAU * 10) * walk + 0.16 * sin(u * TAU * 7) * (1 - open);
    roots.forEach((r, i) => { r.scale.setScalar(max(0.15, open)); r.rotation.z = 0.7 * sin(u * TAU * 10 + (i % 2) * PI) * walk; });
    eyes.forEach((e, i) => { e.visible = open > 0.35; lids[i].visible = !e.visible; });
    fr.clear(); const c = open > 0.45 ? green : brown, c2 = open > 0.45 ? green2 : brown2;
    for (let k = 0; k < 7; k++) { const an = k / 7 * TAU + 0.3, dx = cos(an), dz = sin(an), sway = 0.06 * sin(u * TAU * 3 + k);
      const P = (f) => { const curlA = f * 3.6, cr = 0.36 * (1 - 0.3 * S(0.7, 1, f)), tw = an + f * 1.3, ball_ = [cos(tw) * sin(curlA) * cr, 0.36 - cos(curlA) * cr, sin(tw) * sin(curlA) * cr], flat = [dx * f * 0.85, 1.15 * f - 0.95 * f * f + sway * f, dz * f * 0.85]; return ball_.map((v, j) => v + (flat[j] - v) * open); };
      const pts = [0, 0.2, 0.4, 0.6, 0.8, 1].map(P); tube(fr, c2, pts, 0.028);
      for (let i = 1; i < 6; i++) { const q = pts[i], w = 0.11 * (1 - i * 0.11) * (0.5 + 0.5 * open); for (const s of [-1, 1]) ball(fr, c, w, q[0] - dz * s * w * 0.8, q[1], q[2] + dx * s * w * 0.8, 1, 0.45, 1); } }
    if (open < 0.5) ball(fr, '#4a2f1c', 0.25, 0, 0.36, 0); fr.rotation.y = (1 - open) * u * TAU * 3;
  } };
}

// ---- undo lobster: walks on leaving marks, flicks back, each mark goes, last first
function lobster() {
  const G = new THREE.Group(), a = '#e8452f', b = '#a82a2a', c = '#ff8a5c';
  bx(G, '#e8edf5', 2.6, 0.05, 1.3, 0, 0.0, 0);
  const marks = [0, 1, 2, 3, 4].map((i) => { const g = grp(G, -0.95 + i * 0.3, 0.05, 0.45 + (i % 2) * 0.1); bx(g, '#2f5597', 0.22, 0.06, 0.24, 0, 0, 0); return g; });
  const L = grp(G), K = grp(L), B = grp(K, 0, 0.36, 0); K.scale.setScalar(0.8);
  ball(B, a, 0.23, 0.05, 0, 0, 1.5, 0.95, 0.95); add(B, new THREE.ConeGeometry(0.09, 0.22, 8), b, 0.42, 0.08, 0).rotation.z = -PI / 2;
  for (const s of [-1, 1]) { rod(B, b, [0.3, 0.12, s * 0.09], [0.38, 0.34, s * 0.15], 0.035); ball(B, '#fff8e0', 0.085, 0.38, 0.38, s * 0.15); ball(B, INK, 0.048, 0.43, 0.38, s * 0.18); tube(B, c, [[0.4, 0.1, s * 0.05], [0.6, 0.55, s * 0.2], [0.3, 0.75, s * 0.35], [-0.2, 0.7, s * 0.45]], 0.018); }
  const claws = [-1, 1].map((s) => { const g = grp(B, 0.22, -0.04, s * 0.2); rod(g, b, [0, 0, 0], [0.25, -0.02, s * 0.2], 0.06); const h = grp(g, 0.42, 0.0, s * 0.22); ball(h, a, 0.17, 0, 0, 0, 1.35, 0.8, 0.85); ball(h, c, 0.09, 0.24, 0.07, 0, 1.8, 0.7, 0.8); const j = grp(h, 0.08, -0.07, 0); ball(j, c, 0.07, 0.17, -0.02, 0, 2.1, 0.7, 0.8); return { g, j }; });
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) legs.push(leg(B, b, [0.14 - i * 0.14, -0.1, s * 0.14], [0, 0.04, s * 0.2], [-0.05, -0.28, s * 0.32], 0.035));
  const segs = [0, 1, 2, 3].map((i) => { const g = grp(B); ball(g, i % 2 ? b : a, 0.18 - i * 0.022, 0, 0, 0, 0.9, 0.85, 1.1); return g; });
  const fan = grp(B); for (const k of [-1, 0, 1]) ball(fan, c, 0.14, -0.08, 0, k * 0.15, 1.3, 0.25, 0.75).rotation.y = k * 0.5;
  return { G, tick(u) {
    const fwd = S(0, 0.45, u), walk = win(0, 0.03, 0.42, 0.46, u);
    // three flicks back
    let back = 0, flick = 0; for (let i = 0; i < 3; i++) { const t = 0.55 + i * 0.14; back += S(t, t + 0.07, u) / 3; flick += win(t - 0.04, t, t + 0.04, t + 0.09, u); }
    const x = -0.6 + 1.15 * fwd - 1.15 * back; L.position.set(x, 0.22 * flick, -0.05); B.rotation.z = 0.3 * flick;
    let px = -0.3, py = 0, an = PI; segs.forEach((g, i) => { an += 0.16 * (i > 0) + 0.62 * flick * (i > 0); if (i) { px += cos(an) * 0.16; py += sin(an) * 0.16; } g.position.set(px, py, 0); }); fan.position.set(px + cos(an) * 0.15, py + sin(an) * 0.15, 0); fan.rotation.z = an - PI;
    legs.forEach((l, i) => { l.rotation.y = 0.45 * sin(u * TAU * 9 + i * 2) * walk; });
    claws.forEach(({ g, j }, i) => { g.rotation.z = 0.12 * sin(u * TAU * 5 + i * PI) + 0.25 * flick; j.rotation.z = -0.45 * max(0, sin(u * TAU * 4 + i * 2)); });
    marks.forEach((m, i) => { const at = -0.95 + i * 0.3; m.visible = x > at + 0.42; });
  } };
}

sketch('newt-bytecode', newt, 1.3, 0.5);
sketch('hound-bytecode', basset, 1.25, 0.6);
sketch('hound-kernel-entry', gate, 1.35, 0.95);
sketch('hound-ring-3', guard, 1.5, 1.05);
sketch('sloth-application', appSloth, 1.35, 1.05);
sketch('sloth-bytecode', nopSloth, 1.25, 0.95);
sketch('chameleon-jit', chameleon, 1.25, 0.72);
sketch('pack-rat-runtime', rat, 1.35, 0.55);
sketch('fern-runtime', fern, 1.3, 0.7);
sketch('lobster-application', lobster, 1.25, 0.5);
