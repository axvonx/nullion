// copied from ideas/b7 (window, moving house), then given their signs
// Set b7: living objects and places for SMRAM, ring -3 and the two MINIX layers. Each stage is turned so that local x is screen right and z is toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as Sg from '../lib/signs.js';

// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
/** a bendy limb: rods with ball joints, moved every picture */
function limb(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const bez = (a, b, c, t) => [0, 1, 2].map((i) => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * b[i] + t * t * c[i]);
const curve = (a, b, c, n) => Array.from({ length: n + 1 }, (_, i) => bez(a, b, c, i / n));
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const own = (o, c) => { o.material = o.material.clone(); if (c) o.material.color.set(c); return o; };
const A_ = new THREE.Color(), B_ = new THREE.Color();
const tint = (o, a, b, k) => o.material.color.copy(A_.set(a)).lerp(B_.set(b), k);
const torus = (p, c, r, t, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(r, t, 8, 28), c, x, y, z);
const cone = (p, c, r0, r1, h, x = 0, y = 0, z = 0) => add(p, new THREE.CylinderGeometry(r1, r0, h, 16), c, x, y, z);
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0, 1, 1, 0.6); const pu = ball(e, INK, r * 0.48, 0, 0, r * 0.55, 1, 1, 0.6); return { e, look(dx, dy) { pu.position.set(dx * r * 0.5, dy * r * 0.5, r * 0.55); } }; };
/** a gloved hand that reaches in from outside; tip = where the fingers are */
function outsider(p, c = '#9aa6d6') { const g = grp(p); g.userData.detached = true; const arm = link(g, c, 0.07), h = grp(g); ball(h, c, 0.12, 0, 0, 0, 1.2, 1, 0.8); const f = []; for (const k of [-1, 0, 1]) f.push(rod(h, c, [0.06, k * 0.06, 0], [0.24, k * 0.09, 0], 0.035)); return { g, h, set(from, tip, a = 0, s = 1) { h.position.set(...tip); h.rotation.z = a; const end = [tip[0] - cos(a) * 0.1 * s, tip[1] - sin(a) * 0.1 * s, tip[2]]; place(arm, L3(end, from, max(0.001, s)), end); arm.scale.x = arm.scale.z = max(0.01, s); h.scale.setScalar(max(0.01, s)); g.visible = s > 0.02; } }; }


function window_() {
  const { G, R } = stage(0.35); const WD = '#e3d9c4', SH = '#5a86a8';
  const pic = (p, s) => { const g = grp(p); bx(g, '#7fc8f0', 0.66 * s, 0.5 * s, 0.02, 0, 0, 0); ball(g, '#ffd23c', 0.11 * s, -0.17 * s, 0.09 * s, 0.02, 1, 1, 0.25); const t = grp(g, 0.1 * s, -0.04 * s, 0.03); cone(t, '#e0483c', 0.21 * s, 0.005, 0.3 * s, 0, 0, 0).scale.z = 0.15; bx(g, '#3f9e5a', 0.66 * s, 0.13 * s, 0.03, 0, -0.19 * s, 0.015); return g; };
  const pc = grp(R, -0.55, 0, 0.45); pc.userData.detached = true; bx(pc, '#6b5a48', 1.05, 0.1, 0.55, 0, 0.05, 0); bx(pc, '#cfc6b0', 0.82, 0.66, 0.3, 0, 0.56, -0.02); rod(pc, '#cfc6b0', [0, 0.1, 0], [0, 0.26, 0], 0.09); pic(grp(pc, 0, 0.56, 0.14), 1.05);
  const W = grp(R); const fr = grp(W); for (const x of [-0.5, 0.5]) bx(fr, WD, 0.13, 1.0, 0.17, x, 0, 0); for (const y of [-0.46, 0.46]) bx(fr, WD, 1.13, 0.13, 0.17, 0, y, 0); bx(fr, WD, 1.34, 0.1, 0.3, 0, -0.57, 0.04);
  const back = bx(fr, '#1a1f30', 0.9, 0.82, 0.03, 0, 0, -0.06); const inner = grp(fr, 0, 0, 0); inner.userData.detached = true; pic(inner, 1.33);
  const shut = [-1, 1].map((k) => { const h = grp(W, k * 0.47, 0, 0.09); rod(h, WD, [0, -0.32, 0], [0, 0.32, 0], 0.05); bx(h, SH, 0.45, 0.84, 0.07, -k * 0.225, 0, 0); for (let i = -2; i <= 2; i++) bx(h, '#33536c', 0.33, 0.05, 0.02, -k * 0.225, i * 0.14, 0.045); return h; });
  const stalk = limb(W, WD, 0.04, 2), lens = grp(W); torus(lens, '#d9a441', 0.19, 0.045); ball(lens, '#e9f6ff', 0.17, 0, 0, 0, 1, 1, 0.6); const pu = grp(lens, 0, 0, 0.1); ball(pu, INK, 0.08, 0, 0, 0, 1, 1, 0.5); ball(pu, '#ffffff', 0.028, 0.03, 0.04, 0.035);
  const copy = grp(R); copy.userData.detached = true; bx(copy, '#ffffff', 0.82, 0.66, 0.015, 0, 0, -0.015); pic(copy, 1.05);
  return { G, tick(u) {
    const fl = S(0.47, 0.63, u), arrived = S(0.6, 0.66, u);
    const come = S(0.08, 0.34, u), leave = S(0.76, 0.96, u), there = come * (1 - leave), open = S(0.42, 0.5, u) * (1 - S(0.7, 0.76, u)), glance = env(u, 0.34, 0.37, 0.41, 0.43);
    const bob = wave(u, 4);
    const at = L3([0.85, 1.15, -0.25], [0.15, 1.32, -0.3], there);
    W.position.set(at[0], at[1] + 0.05 * bob + 0.1 * bump(u, 0.4, 0.46), at[2]); W.rotation.z = -0.09 * (come * (1 - S(0.26, 0.4, u))) + 0.09 * (leave * (1 - S(0.9, 0.99, u))) + 0.025 * wave(u, 3); W.rotation.y = 0.45 * sin(TAU * S(0.33, 0.43, u)) - 0.25 * (1 - there);
    shut.forEach((h, i) => (h.rotation.y = (i ? 1 : -1) * (2.35 * open + 0.3 * bump(u, 0.12, 0.16) + 0.3 * bump(u, 0.19, 0.23))));
    const p = arrived * (1 - S(0.76, 0.8, u)); inner.scale.setScalar(max(0.01, p)); inner.position.set(0, 0, 0); inner.visible = p > 0.02;
    const lz = [0, 0.82 + 0.07 * wave(u, 3, 0.2), 0.12]; const look = [L(-0.9, 0.9 * sin(TAU * S(0.33, 0.43, u)), S(0.3, 0.34, u)), -0.7];
    lens.position.set(lz[0] - 0.14 * there, lz[1], lz[2]); lens.rotation.set(0.25 * there, -0.3 * there, 0); pu.position.set(look[0] * 0.07, look[1] * 0.07, 0.11); lens.scale.set(1, blink(u, 8, 0.06, 0.66), 1);
    const q = 1 - fl; copy.position.set(...[0, 1, 2].map((i) => q * q * [-0.55, 0.62, 0.66][i] + 2 * q * fl * [-1.2, 1.75, 0.6][i] + fl * fl * [at[0], at[1], at[2] + 0.14][i]));
    copy.rotation.z = 0.28 * sin(Math.PI * fl); copy.rotation.y = -0.35; const ks = S(0.47, 0.5, u) * (1 - S(0.635, 0.68, u)) * (1 + 0.12 * fl); copy.scale.setScalar(max(0.001, ks)); copy.visible = ks > 0.02;
    stalk([[0, 0.5, 0.02], [0.14, 0.7, 0.04], [lens.position.x, lens.position.y - 0.12, 0.08]]);
  } };
}
function rehouse() {
  const { G, R } = stage(0.42); const WA = ['#d9892e', '#f5cf72'], RO = ['#8e3b1c', '#7a2f62'], LEG = '#8a5a2a';
  const legs = [-0.4, 0.4].map((x) => ({ x, draw: limb(R, LEG, 0.085, 2), foot: ball(R, LEG, 0.16, 0, 0, 0, 1.3, 0.55, 1.2) }));
  const H = grp(R); bx(H, LEG, 1.0, 0.1, 0.62, 0, 0, 0); rod(H, LEG, [-0.14, 0, -0.16], [-0.14, 0.98, -0.16], 0.05);
  const lamp = grp(H, 0, 0, 0); rod(lamp, LEG, [0, 0.05, 0], [0, 0.2, 0], 0.04); const bulb = ball(lamp, '#fff6bf', 0.15, 0, 0.33, 0); own(bulb);
  /** one wall with a window hole; its pivot is at the edge it swings about, dir = +1 stands up from the pivot, -1 hangs from it */
  const wall = (p, w, h, dir, hole) => { const g = grp(p), parts = []; const piece = (pw, ph, x, y) => parts.push(own(bx(g, WA[0], pw, ph, 0.06, x, y * dir, 0)));
    if (hole) { const a = (w - 0.46) / 2; piece(a, h, -(0.23 + a / 2), h / 2); piece(a, h, 0.23 + a / 2, h / 2); piece(0.46, 0.14, 0, 0.07); piece(0.46, h - 0.56, 0, 0.56 + (h - 0.56) / 2); if (dir < 0) { parts[2].position.y = -(h - 0.07); parts[3].position.y = -(h - 0.56) / 2; } }
    else piece(w, h, 0, h / 2); return { g, parts }; };
  const shell = (s, dir, y) => [0, 1, 2, 3].map((i) => { const turn = grp(H, 0, y, 0); turn.rotation.y = (i * Math.PI) / 2; const side = i % 2, w = side ? 0.62 * s : 1.0 * s + 0.06, out = side ? 0.5 * s : 0.31 * s; const hinge = grp(turn, 0, 0, out); const wl = wall(hinge, w, 0.66 * s, dir, i === 0); return { hinge, ...wl }; });
  const old = shell(1, 1, 0.05), neu = shell(1.14, -1, 0.05 + 0.66 * 1.14); [...old, ...neu].forEach((w) => (w.g.userData.detached = true));
  const roof = (s, y) => { const g = grp(H, 0, y, 0); const m = []; for (const k of [-1, 1]) { const b = own(bx(g, RO[0], 0.72 * s, 0.11, 0.82 * s, k * 0.28 * s, 0.17 * s, 0)); b.rotation.z = -k * 0.55; m.push(b); } const mid = own(bx(g, RO[0], 0.5 * s, 0.16, 0.6 * s, 0, 0.1 * s, 0)); const seam = own(ball(g, '#fff1a0', 0.09, 0, 0.4 * s, 0, 0.9, 0.7, 4.2 * s)); m.push(mid); rod(g, LEG, [0.3 * s, 0.2, -0.1], [0.3 * s, 0.56 * s, -0.1], 0.08); return { g, m, seam }; };
  const rf = roof(1, 0.71), pack = grp(H, -0.05, 1.12, -0.1); const slabs = [0, 1, 2].map((i) => own(bx(pack, WA[1], 0.52, 0.07, 0.4, -0.04 * i, i * 0.09, 0)));
  const upd = Sg.face(G, 0, 0, 0); const dot = add(upd, new THREE.CylinderGeometry(0.3, 0.3, 0.08, 28), '#2f9a4a', 0, 0, 0); dot.rotation.x = Math.PI / 2; Sg.arrow(upd, '#ffffff', 0.46, 0, 0).rotation.z = TAU / 4; upd.children.at(-1).position.z = 0.08;
  return { G, tick(u) {
    const vv = (u * 2) % 1, rk = S(0.54, 0.84, vv); upd.position.set(0.82, 1.6 + 0.62 * rk, 0.3); Sg.show(upd, Sg.pop(0.54, 0.92, vv, 0.06) * 1.05);
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, from = half, to = 1 - half;
    const rise = env(v, 0.06, 0.18, 0.78, 0.92), grow = S(0.2, 0.36, v), fall = S(0.38, 0.56, v), close = S(0.54, 0.7, v), settle = S(0.72, 0.86, v), gone = S(0.56, 0.64, v), peek = env(v, 0, 0.04, 0.1, 0.14);
    const br = wave(u, 8), y = 0.42 + 0.3 * rise + 0.012 * br - 0.1 * bump(v, 0.02, 0.12) - 0.07 * bump(v, 0.86, 0.98);
    H.position.set(0.02 * wave(u, 40) * env(v, 0.15, 0.2, 0.3, 0.36), y, 0); H.rotation.z = 0.06 * peek * sin(TAU * v * 8);
    legs.forEach((l) => { l.foot.position.set(l.x * 1.25, 0.08, 0.05); l.draw([[l.x, y - 0.03, 0], [l.x * 1.75, y * 0.52, 0.12], [l.x * 1.25, 0.1, 0.04]]); });
    const sc = 1.14 - 0.14 * settle;
    neu.forEach((w, i) => { const len = S(0, 0.5, grow); const ang = (1 - close) * (1.62 + 0.12 * sin(Math.PI * S(0.2, 0.42, v))); w.hinge.rotation.x = -ang; const live = v > 0.2 && v < 0.999; const s = live ? max(0.001, len) : 0.001; w.g.scale.set(1, s, 1); const k = L(1, 1 / 1.14, settle); w.hinge.position.z = (i % 2 ? 0.57 : 0.3534) * k + 0.004; w.hinge.parent.position.y = 0.05 + 0.66 * 1.14 * k; w.g.scale.set(k, s * k, 1); w.g.visible = s > 0.02;
      w.parts.forEach((p) => p.material.color.set(WA[to])); });
    old.forEach((w, i) => { const swapped = v >= 0.86; const col = swapped ? WA[to] : WA[from]; w.parts.forEach((p) => p.material.color.set(col));
      const f = swapped ? 0 : fall; w.hinge.rotation.x = 1.75 * f * f + 0.12 * sin(Math.PI * S(0.36, 0.4, v)) * (1 - f); const s = swapped ? 1 : 1 - gone; w.g.scale.setScalar(max(0.001, s)); w.g.position.y = swapped ? 0 : -0.5 * S(0.5, 0.62, v); w.g.visible = s > 0.02; });
    // at v 0.86 the settled new walls are exactly where the old ones stand: hand over
    if (v >= 0.86) neu.forEach((w) => (w.g.visible = false));
    rf.m.forEach((p) => tint(p, RO[from], RO[to], S(0.3, 0.6, v))); rf.g.position.y = 0.71 + 0.14 * sin(Math.PI * S(0.3, 0.72, v)); rf.g.scale.setScalar(1 + 0.12 * env(v, 0.22, 0.34, 0.6, 0.76));
    const have = v < 0.2 ? 1 : max(1 - S(0.2, 0.34, v), S(0.88, 0.99, v)); pack.scale.setScalar(max(0.001, have)); pack.visible = have > 0.02; pack.position.y = 1.16 + 0.03 * br; slabs.forEach((p) => p.material.color.set(v > 0.5 ? WA[from] : WA[to]));
    bulb.scale.setScalar(1 + 0.08 * br + 0.2 * env(v, 0.36, 0.44, 0.54, 0.64)); rf.seam.scale.x = 0.9 * (1 + 0.5 * max(0, wave(u, 6)));
  } };
}

export { window_, rehouse };
