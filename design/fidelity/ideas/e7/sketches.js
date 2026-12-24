// Set e7: kernel-entry and kernel-vfs, mended after the owner's picks and the reviewers' verdicts, plus two new ones. Helpers copied from d5.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, bolt, outline, tick as tickSign, arrow, pop as popK, show as showK } from '../lib/signs.js';
// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eased path through keys [u, value or [x,y,z]] */
const kf = (u, keys) => { let i = 0; while (i < keys.length - 2 && u >= keys[i + 1][0]) i++; const [a, va] = keys[i], [b, vb] = keys[i + 1], k = S(a, b, u); return Array.isArray(va) ? va.map((v, j) => L(v, vb[j], k)) : L(va, vb, k); };
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const pop = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o; };
const C = (c) => new THREE.Color(c);
const loose = (g) => { g.userData.detached = true; return g; };
const stage = (yaw = -0.4) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return [G, R]; };
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0); const q = ball(e, INK, r * 0.52, 0, 0, r * 0.66); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.55, dy * r * 0.55, r * 0.68); return e; };
/** an eye that looks along +x */
const sideEye = (p, x, y, z, r) => { const w = grp(p, x, y, z); w.rotation.y = Math.PI / 2; return eye(w, 0, 0, 0, r); };
const PI = Math.PI, CAM = 0.55, PITCH = 0.32;
/** a group inside something turned by `yaw` that faces the viewer squarely */
const front = (p, x, y, z, yaw) => { const g = grp(p, x, y, z); g.rotation.set(-PITCH, CAM - yaw, 0, 'YXZ'); return g; };
const FONT = { l: '1 1 1 1 1', o: '000 111 101 101 111', s: '000 111 110 011 111', '+': '000 010 111 010 000', f: '011 010 111 010 010', u: '000 101 101 101 111', n: '000 111 101 101 101', d: '001 111 101 101 111', 0: '111 101 101 101 111', 1: '010 110 010 010 111', 2: '111 001 111 100 111', 3: '111 001 111 001 111', 4: '101 101 111 001 001', 5: '111 100 111 001 111', '-': '000 000 111 000 000', ' ': '0 0 0 0 0', B: '110 101 110 101 110', '#': '01010 11111 01010 11111 01010', ':': '0 1 0 1 0', '.': '0 0 0 0 1', a: '000 011 101 101 011', b: '100 110 101 101 110', e: '010 101 111 100 011', t: '010 111 010 010 011', x: '000 101 010 010 101', N: '1001 1101 1011 1001 1001', T: '111 010 010 010 010', F: '111 100 110 100 100', S: '111 100 111 001 111' };
/** letters built of blocks, middle at (x, y); userData.write(k) shows the first k of it, left to right */
function text(p, str, c, s, x = 0, y = 0, z = 0) {
  const g = grp(p, x, y, z), rows = [...str].map((ch) => FONT[ch].split(' ')), w = rows.reduce((n, r) => n + r[0].length + 1, -1), bits = []; let at = -w / 2;
  for (const r of rows) { r.forEach((line, j) => [...line].forEach((b, i) => { if (b === '1') bits.push([at + i, bx(g, c, s * 1.02, s * 1.02, 0.03, (at + i + 0.5) * s, (2 - j) * s, 0)]); })); at += r[0].length + 1; }
  bits.sort((a, b) => a[0] - b[0]); g.userData.write = (k) => bits.forEach(([, o], i) => { o.visible = i < k * bits.length; }); return g;
}
/** a folder standing on its bottom edge, w wide */
const folderOf = (p, back, frontC, w) => { const g = grp(p); g.scale.setScalar(w / 0.48); bx(g, back, 0.46, 0.34, 0.07, 0, 0.17, -0.04); bx(g, back, 0.2, 0.08, 0.07, -0.13, 0.37, -0.04); bx(g, '#fffdf2', 0.38, 0.28, 0.03, 0.01, 0.2, 0.01); bx(g, frontC, 0.48, 0.28, 0.06, 0, 0.14, 0.05); return g; };

// ================= kernel entry: the post box that says which no
function slipGiver() {
  const YAW = 0.15, [G, R] = stage(YAW), RED = '#e0483c', DK = '#8c2a2a', X0 = -0.45;
  const box = loose(grp(R, X0, 0, 0)), trunk = grp(box, 0, 0.12, 0);
  rod(box, INK, [0, 0, 0], [0, 0.18, 0], 0.46); rod(trunk, RED, [0, 0.05, 0], [0, 1.15, 0], 0.43);
  rod(trunk, DK, [0, 1.15, 0], [0, 1.25, 0], 0.54); ball(trunk, RED, 0.45, 0, 1.24, 0, 1, 0.42, 1);
  const fr = grp(trunk, 0.06, 0, 0.39), dial = grp(fr, 0, 0.9, 0.04); rod(dial, '#ffd84a', [0, 0, -0.04], [0, 0, 0.05], 0.2); const de = eye(dial, 0, 0, 0.04, 0.15);
  bx(fr, INK, 0.5, 0.15, 0.06, 0, 0.55, 0.03); const flap = grp(fr, 0, 0.64, 0.07); bx(flap, DK, 0.56, 0.11, 0.07, 0, -0.055, 0); const lip = grp(fr, 0, 0.47, 0.06); bx(lip, DK, 0.56, 0.06, 0.07, 0, 0, 0);
  const arms = [-1, 1].map((k) => { const g = loose(grp(R)); return { k, a: link(g, DK, 0.05), b: link(g, DK, 0.042), e: ball(g, DK, 0.07, 0, 0, 0), h: ball(g, '#f4eee0', 0.11, 0, 0, 0) }; });
  const ask = loose(front(R, 0, 0, 0, YAW)); bx(ask, '#fbf8ee', 0.62, 0.44, 0.03, 0, 0, 0); for (const [y, w] of [[0.1, 0.44], [0, 0.44], [-0.1, 0.28]]) bx(ask, '#5a78c8', w, 0.045, 0.03, (w - 0.44) / 2, y, 0.012);
  const slips = ['-2', '-13'].map((n) => { const g = loose(front(R, 0, 0, 0, YAW)); bx(g, '#ffd84a', 0.8, 0.46, 0.03, 0, 0, 0); text(g, n, '#8c1420', 0.058, 0, 0, 0.02); return g; });
  const FAR = [1.25, 1.62, 0.6], MOUTH = [X0 + 0.06, 0.67, 0.6], HOLD = [0.52, 0.78, 0.8];
  return { G, tick(u) {
    const n = u < 0.5 ? 0 : 1, v = (u * 2) % 1, br = sin(u * TAU * 6);
    const inn = S(0.03, 0.24, v), chew = env(v, 0.25, 0.29, 0.39, 0.43), out = S(0.45, 0.55, v), off = S(0.77, 0.95, v), give = env(v, 0.44, 0.54, 0.84, 0.95), wig = sin(v * TAU * 14) * chew;
    trunk.rotation.z = 0.05 * wig - 0.06 * give; trunk.scale.set(1 + 0.04 * Math.abs(wig) - 0.012 * br, 1 + 0.012 * br - 0.04 * Math.abs(wig), 1);
    dial.rotation.y = 0.3 * env(v, 0.02, 0.06, 0.2, 0.26) + 0.35 * give; de.userData.look(0.8 * env(v, 0, 0.05, 0.16, 0.25) + 0.8 * give, 0.7 * env(v, 0, 0.05, 0.1, 0.22) - 0.3 * give + 0.9 * off * give); de.scale.y = 1 - 0.7 * chew;
    const open = env(v, 0.14, 0.2, 0.24, 0.28) + env(v, 0.42, 0.46, 0.52, 0.57) + 0.35 * Math.abs(wig); flap.rotation.x = -1.1 * open; lip.position.y = 0.47 - 0.05 * open;
    const path = (k) => { const p = L3(FAR, MOUTH, k); p[1] += 0.16 * sin(PI * k); return p; };
    ask.position.set(...path(inn)); ask.position.z -= 0.22 * S(0.2, 0.26, v); showK(ask, S(0.0, 0.05, v) * (1 - S(0.19, 0.26, v)));
    let p = L3([MOUTH[0], MOUTH[1], 0.45], HOLD, out); p = L3(p, FAR, off); p[1] += 0.1 * sin(PI * off);
    slips.forEach((s, i) => { s.position.set(...p); s.rotation.z = 0.05 * sin(v * TAU * 5) * give; showK(s, i === n ? S(0.45, 0.52, v) * (1 - S(0.92, 0.99, v)) : 0); });
    arms.forEach((c) => {
      const shp = [X0 + c.k * 0.4, 0.72, 0.18]; let h = [X0 + c.k * 0.68, 0.42 + 0.025 * br, 0.3];
      if (c.k === 1) h = L3(h, [min(p[0], HOLD[0] + 0.2) - 0.3, min(p[1], HOLD[1] + 0.2) - 0.18, HOLD[2] - 0.06], env(v, 0.47, 0.55, 0.8, 0.95));
      const e = L3(shp, h, 0.5); e[0] += c.k * 0.12; e[1] -= 0.1; place(c.a, shp, e); place(c.b, e, h); c.e.position.set(...e); c.h.position.set(...h);
    });
  } };
}
sketch('slip-mouth-kernel-entry--rev', slipGiver, 1.15, 0.86, 0, 7);

// ================= kernel entry: a lizard that walks round after its own tail, half on each side of the gate
function ringLizard() {
  const YAW = 0.22, [G, W] = stage(YAW), TAN = '#d9b36c', BROWN = '#8a5a3b', LEG = '#b98d50', BLUE = '#57b8ff', GRN = '#63e06a', RR = 0.88, BY = 0.4;
  for (const z of [-1.5, 1.5]) { rod(W, '#7b86b5', [0, 0, z], [0, 1.5, z], 0.075); bx(W, '#5d6796', 0.28, 0.08, 0.28, 0, 0.04, z); } rod(W, '#7b86b5', [0, 1.5, -1.58], [0, 1.5, 1.58], 0.085); bx(W, '#ffd23a', 0.09, 0.02, 2.8, 0, 0.01, 0);
  const ringG = loose(grp(W)), N = 72, HL = 0.34, thick = (k) => k < 0.3 ? L(0.15, 0.2, S(0, 0.2, k)) : L(0.2, 0.07, S(0.4, 1, k)), on = (a, r, y) => [cos(a) * r, y, sin(a) * r];
  for (let i = 0; i < N; i++) { const k = i / (N - 1), a = 0.12 + k * (TAU - 0.12 - HL); ball(ringG, floor(i / 3) % 3 === 2 ? BROWN : TAN, thick(k), ...on(a, RR, BY - 0.12 * S(0.5, 1, k))); }
  const H = grp(ringG, ...on(0, RR, BY + 0.03)); H.rotation.y = PI / 2; H.scale.setScalar(1.2); // looks the way it walks
  ball(H, TAN, 0.2, 0.02, 0.04, 0, 1.15, 0.85, 1.1); ball(H, TAN, 0.15, 0.21, 0.02, 0, 1.25, 0.62, 1.05); ball(H, '#f1dfb0', 0.13, 0.2, -0.1, 0, 1.25, 0.45, 1); ball(H, INK, 0.1, 0.27, -0.045, 0, 1.2, 0.35, 1.05);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.08, 0.15, s * 0.14); ball(e, PALE, 0.092, 0, 0, 0); ball(e, INK, 0.055, 0.035, 0.012, s * 0.045); return e; });
  const legs = [[0.55, 0], [2.7, 0.5]].flatMap(([a, ph]) => [-1, 1].map((s) => ({ a, s, ph: ph + (s > 0 ? 0.5 : 0), u: link(ringG, LEG, 0.075, 0.06), d: link(ringG, LEG, 0.058, 0.05), kn: ball(ringG, LEG, 0.07, 0, 0, 0), f: ball(ringG, '#f1dfb0', 0.1, 0, 0, 0, 1.2, 0.4, 1.2) })));
  const SEATS = [1.25, 1.25 + TAU / 3, 1.25 + TAU * 2 / 3], mk = (c) => SEATS.map(() => loose(ball(W, c, 0.15, 0, 0, 0))), blue = mk(BLUE), green = mk(GRN), A0 = 135 / 360, RIDE = 0.25, kOf = (a) => (a - 0.12) / (TAU - 0.12 - HL), topAt = (a) => BY - 0.12 * S(0.5, 1, kOf(a)) + thick(kOf(a)) + 0.12;
  return { G, tick(u) {
    ringG.rotation.y = TAU * u; ringG.position.y = 0;
    eyes.forEach((e) => { e.scale.y = blink(u, 6, 0.3, 0.78); });
    legs.forEach((l) => { const q = (((u * 10 + l.ph) % 1) + 1) % 1, st = 0.13, [along, up] = q < 0.5 ? [st * (1 - 4 * q), 0] : [st * (-1 + 2 * S(0, 1, (q - 0.5) * 2)), 0.12 * sin(PI * (q - 0.5) * 2)]; // the leg goes forward (+along), its foot stays down on the way back
      const a = l.a - along / RR, hip = on(l.a, RR + l.s * 0.12, BY - 0.03), foot = on(a, RR + l.s * 0.44, 0.045 + up), kn = on(l.a - along / RR * 0.5, RR + l.s * 0.36, 0.38 + up * 0.5); place(l.u, hip, kn); place(l.d, kn, foot); l.kn.position.set(...kn); l.f.position.set(...foot); });
    const ride = (b, i, flip) => { // one trip: rolls in, hops on, rides through the gate, hops off, rolls away
      const seat = (SEATS[i] + (flip ? TAU / 12 : 0)) % TAU, f = seat / TAU - u + (flip ? 0.5 : 0), t = (((A0 - f) % 1) + 1) % 1, seatY = topAt(seat); let p, k = 1;
      const pt = (a) => [cos(a) * RR, seatY - 0.02, sin(a) * RR], A = pt(A0 * TAU), B = pt((A0 - RIDE) * TAU);
      const roll = (P, sx, d) => { const h = min(1, d / 0.075), r = max(0, (d - 0.075) / 0.12), at = [sx * 1.12, 0.15, 0.95], q = h < 1 ? L3(P, at, h) : L3(at, [sx > 0 ? 1.85 : -1.42, 0.15, 1.0], r); if (h < 1) q[1] += 0.3 * sin(PI * h); k = 1 - S(0.75, 1, r); return q; };
      if (t < RIDE) p = pt((A0 - t) * TAU); else if (t < 0.5) p = roll(B, 1, t - RIDE); else p = roll(A, -1, 1 - t);
      const s = flip ? -1 : 1; b.position.set(s * p[0], p[1], s * p[2]); showK(b, k); };
    blue.forEach((b, i) => ride(b, i, false)); green.forEach((b, i) => ride(b, i, true));
  } };
}
sketch('ring-lizard-kernel-entry--rev', ringLizard, 1.5, 0.7, 0, 6);

// ================= kernel entry: the inspector checks, looks away, and stamps something else
function inspector() {
  const YAW = -0.15, [G, R] = stage(YAW), ROBE = '#2f8f9d', DX = 0.62, CZ = 0.12;
  const desk = loose(grp(R, DX, 0, 0.1)); bx(desk, '#8a6248', 0.66, 0.46, 0.42, 0, 0.23, 0); bx(desk, '#a87a52', 0.78, 0.08, 0.56, 0, 0.49, 0); bx(desk, '#6e4c38', 0.5, 0.28, 0.02, 0, 0.22, 0.215);
  const card = loose(grp(R, DX, 0.9, CZ)); bx(card, '#fffdf2', 0.62, 0.72, 0.05, 0, 0, 0);
  const cup = grp(card, 0, 0, 0.04); bx(cup, '#2f7fe0', 0.29, 0.28, 0.03, -0.04, -0.05, 0); ring(cup, '#2f7fe0', 0.1, 0.032, 0.13, -0.05, 0); for (const x of [-0.11, 0.03]) rod(cup, '#2f7fe0', [x, 0.14, 0], [x + 0.04, 0.27, 0], 0.026);
  const back = grp(card, 0, 0, -0.04); back.rotation.y = PI; ball(back, INK, 0.22, 0, -0.07, 0, 1, 1, 0.18); rod(back, INK, [0.09, 0.09, 0], [0.17, 0.21, 0], 0.045); ball(back, '#ff5a3a', 0.085, 0.2, 0.25, 0, 1, 1, 0.3);
  const insp = loose(grp(R, -0.42, 0, 0.1)); rod(insp, ROBE, [0, 0, 0], [0, 1.15, 0], 0.36, 0.12);
  const head = grp(insp, 0, 1.4, 0), skin = own(ball(head, '#f6f3ff', 0.29, 0, 0, 0, 1, 1.1, 0.9));
  const ie = [-0.1, 0.11].map((x) => ball(head, INK, 0.05, x, 0.03, 0.245, 1, 1.2, 0.5)); ring(head, '#ffd84a', 0.1, 0.022, 0.11, 0.03, 0.26); const mo = bx(head, INK, 0.11, 0.03, 0.03, 0, -0.14, 0.24);
  rod(head, INK, [0, 0.27, 0], [0, 0.46, 0], 0.2, 0.18); rod(head, INK, [0, 0.27, 0], [0, 0.31, 0], 0.33);
  const arm = loose(grp(R)), i1 = link(arm, '#f6f3ff', 0.045), stamp = grp(arm); ball(stamp, '#f6f3ff', 0.09, 0, 0, 0); rod(stamp, '#a8402c', [0, 0, 0], [0, -0.14, 0], 0.05); rod(stamp, '#e0483c', [0, -0.13, 0], [0, -0.23, 0], 0.14);
  // the hand that swaps it: up from behind the desk, over the card's top edge
  const thief = loose(grp(R)), SL = '#7a4fb0', t1 = link(thief, SL, 0.075), t2 = link(thief, SL, 0.065), tj = ball(thief, SL, 0.075, 0, 0, 0), glove = grp(thief); ball(glove, '#ffffff', 0.115, 0, 0, 0); for (const x of [-0.055, 0.055]) rod(glove, '#ffffff', [x, 0, 0.05], [x, -0.1, 0.1], 0.042); 
  const boom = loose(grp(R, DX - 0.05, 0.95, 0.5)); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; ball(boom, i % 2 ? '#ff9a3a' : '#ffd84a', 0.21, cos(a) * 0.36, sin(a) * 0.32, 0); } ball(boom, '#fff6d0', 0.34, 0, 0, 0.05);
  const smoke = [0, 1, 2].map(() => loose(ball(R, '#8a8498', 0.16, 0, 0, 0)));
  const ok = face(G, 0, 0, 0); tickSign(ok, '#6fdc6a', 0.62);
  return { G, tick(u) {
    const br = sin(u * TAU * 5), read = env(u, 0.02, 0.07, 0.2, 0.26), nod = bump(u, 0.11, 0.18), away = env(u, 0.2, 0.27, 0.68, 0.72);
    const HIT = 0.7, hurt = env(u, HIT, HIT + 0.03, 0.82, 0.9), soot = env(u, HIT, HIT + 0.03, 0.86, 0.94), jump = bump(u, HIT, HIT + 0.1);
    skin.material.color.copy(C('#f6f3ff')).lerp(C('#6a6478'), soot);
    insp.position.set(-0.42 - 0.2 * hurt, 0.24 * jump, 0.1); insp.rotation.z = -0.13 * read + 0.06 * away + 0.26 * hurt + 0.015 * br;
    head.rotation.y = 0.45 + 0.85 * read - 0.95 * away; head.rotation.z = -0.16 * nod; head.position.y = 1.4 + 0.012 * br;
    ie.forEach((e) => e.scale.set(1 + 0.8 * hurt, 1.2 * (1 + 0.6 * hurt) * blink(u, 7, 0.0, 0.42, 0.95), 0.5)); mo.scale.set(1 - 0.35 * hurt, 1 + 4 * hurt, 1);
    const flip = S(0.375, 0.45, u); card.rotation.y = u > 0.8 ? 0 : -PI * flip; card.position.y = 0.9 + (u > 0.8 ? 0.35 * (1 - S(0.9, 0.96, u)) : 0); pop(card, u < 0.8 ? 1 - S(HIT + 0.01, HIT + 0.03, u) : S(0.89, 0.95, u));
    const up = env(u, 0.27, 0.35, 0.47, 0.55), g = [DX + 0.02, L(0.25, 1.38, up), L(-0.4, 0.0, S(0.75, 1, up))], j = [DX + 0.02, L(0.15, 1.2, up), -0.36], b = [DX + 0.02, 0.1, -0.36]; thief.visible = up > 0.02;
    place(t1, b, j); place(t2, j, g); tj.position.set(...j); glove.position.set(...g); glove.rotation.y = -0.5 * sin(PI * flip);
    // the stamp: held up and admired while the card is swapped, then brought down without a look
    let hp = [-0.92, 0.82 + 0.015 * br, 0.4]; const adm = env(u, 0.22, 0.29, 0.58, 0.65), press = S(0.6, HIT, u) * (1 - S(HIT + 0.02, HIT + 0.08, u));
    hp = L3(hp, [-1.12, 1.42 + 0.02 * sin(u * TAU * 9), 0.45], adm); hp = L3(hp, [0.46, 1.02, 0.42], press); hp[1] += 0.35 * sin(PI * press); hp = L3(hp, [-1.2, 1.35, 0.4], hurt * (1 - press));
    place(i1, [insp.position.x - 0.1, 0.98 + insp.position.y, 0.32], hp); stamp.position.set(...hp); stamp.rotation.x = PI / 2 * press;
    pop(boom, env(u, HIT, HIT + 0.03, HIT + 0.07, HIT + 0.12) * 1.1); boom.rotation.z = u * 6;
    smoke.forEach((s, i) => { const k = S(HIT + 0.05 + 0.02 * i, 0.88 + 0.02 * i, u); s.position.set(DX + 0.24 * (i - 1), 0.75 + 0.9 * k, 0.3); pop(s, sin(PI * k)); });
    R.updateMatrixWorld(true); ok.position.copy(R.localToWorld(new THREE.Vector3(DX + 0.02, 1.68, 0.1))); showK(ok, popK(0.13, 0.27, u));
  } };
}
sketch('card-swapper-kernel-entry--rev', inspector, 1.3, 1.02, 0, 7);

// ================= virtual file system: the link that still points
function dangling() {
  const YAW = -0.3, [G, R] = stage(YAW), SH = '#6f8cf5', SQ = 0.72;
  const chalk = loose(grp(R, SQ, 0.012, 0.05)); for (const z of [-0.26, 0.26]) bx(chalk, PALE, 0.6, 0.02, 0.05, 0, 0, z); for (const x of [-0.3, 0.3]) bx(chalk, PALE, 0.05, 0.02, 0.52, x, 0, 0);
  const W = loose(grp(R, -0.2, 0, 0)), feet = [-0.15, 0.15].map((z) => ball(W, SH, 0.13, 0.05, 0.075, z, 1.35, 0.6, 0.9)), legs = feet.map(() => link(W, SH, 0.05)), hip = ball(W, SH, 0.13, 0, 0.35, 0);
  const N = 10, segs = Array.from({ length: N }, () => link(W, SH, 0.09)), joints = Array.from({ length: N + 1 }, () => ball(W, SH, 0.09, 0, 0, 0));
  const head = grp(W), hand = grp(head, 0.12, 0, 0); ball(hand, '#ffffff', 0.18, 0, 0, 0, 1, 1, 0.8); rod(hand, '#ffffff', [0.08, 0.04, 0], [0.48, 0.04, 0], 0.072); ball(hand, '#ffffff', 0.072, 0.48, 0.04, 0);
  for (const y of [-0.05, -0.13]) ball(hand, '#dcdce8', 0.074, 0.12 + y * 0.3, y, 0.03); ball(hand, '#ffffff', 0.064, 0.02, 0.16, 0.02, 1, 1.35, 1); ring(hand, '#c8c8d8', 0.11, 0.035, -0.14, 0, 0).rotation.y = PI / 2;
  const fo = loose(grp(R)); fo.rotation.y = 0.85; const f = folderOf(fo, '#d8942a', '#ffc94a', 0.56); f.position.y = 0.12; const ff = [-0.13, 0.13].map((x) => { const g = grp(fo, x, 0.14, 0); rod(g, '#8a5a2a', [0, 0.03, 0], [0, -0.09, 0], 0.03); ball(g, '#8a5a2a', 0.06, 0.02, -0.1, 0.02, 1.3, 0.6, 1.1); return g; });
  const q = face(G, 0, 0, 0); { const c = '#ffd23e'; q.userData.in = grp(q); tube(q.userData.in, c, [[-0.2, 0.22, 0], [-0.14, 0.42, 0], [0.04, 0.48, 0], [0.21, 0.38, 0], [0.2, 0.2, 0], [0.04, 0.07, 0], [0, -0.14, 0]], 0.09); for (const [x, y] of [[-0.2, 0.22], [0, -0.14]]) ball(q.userData.in, c, 0.09, x, y, 0); ball(q.userData.in, c, 0.115, 0, -0.42, 0); }
  return { G, tick(u) {
    const br = sin(u * TAU * 4), miss = bump(u, 0.47, 0.55) + bump(u, 0.55, 0.63), tap = 0.22 * (bump(u, 0.03, 0.1) + bump(u, 0.1, 0.17)) + miss, puzzle = env(u, 0.65, 0.69, 0.8, 0.85);
    hip.position.y = 0.34 + 0.01 * br; legs.forEach((l, i) => place(l, [0, hip.position.y, 0], [0.04, 0.09, i ? 0.15 : -0.15]));
    const hx = 0.36 + 0.24 * tap, hy = 1.14 + 0.02 * br - 0.55 * tap + 0.05 * puzzle, p = [[0, 0.34, 0], [-0.5 + 0.1 * tap, 1.15, 0], [-0.05 + 0.1 * tap, hy + 0.34, 0], [hx, hy, 0]];
    const at = (t) => [0, 1, 2].map((i) => (1 - t) ** 3 * p[0][i] + 3 * (1 - t) ** 2 * t * p[1][i] + 3 * (1 - t) * t * t * p[2][i] + t ** 3 * p[3][i]);
    for (let i = 0; i <= N; i++) { joints[i].position.set(...at(i / N)); if (i < N) place(segs[i], at(i / N), at((i + 1) / N)); }
    head.position.set(hx, hy, 0); head.rotation.z = -0.95 - 0.3 * tap + 0.12 * puzzle * sin(u * TAU * 14);
    // the folder walks off the square, and at the end walks back on
    const go = S(0.2, 0.42, u) - S(0.86, 0.98, u), step = sin((u < 0.6 ? go : -go) * 5 * PI) * (go > 0.001 && go < 0.999 ? 1 : 0);
    fo.position.set(SQ + 0.78 * go, 0.03 + 0.05 * Math.abs(step), 0.05 + 0.1 * go); fo.rotation.z = 0.09 * step; ff.forEach((g, i) => { g.rotation.z = (i ? 0.6 : -0.6) * step; }); showK(fo, 1 - S(0.8, 1, go));
    R.updateMatrixWorld(true); q.position.copy(R.localToWorld(new THREE.Vector3(SQ + 0.42, 0.84 + 0.02 * sin(u * TAU * 8), 0.1))); q.userData.in.scale.setScalar(0.7); showK(q, popK(0.65, 0.84, u));
  } };
}
sketch('dangling-shadow-userspace--rev', dangling, 1.12, 0.78, 0, 6.5);

// ================= virtual file system: one trolley, two makes of track
function trolley() {
  const YAW = -0.55, [G, R] = stage(YAW), OR = '#ff8a2a', OD = '#c05a1a'; R.position.x = 0.14;
  const NZ = -0.68, WZ = 0.66, NG = 0.3, WG = 0.62, K = 1.35, KIND = [[NZ, NG, '#ffd23a', '#8a6420', 'ext4'], [WZ, WG, '#4a9cff', '#2a4a8a', 'NTFS']];
  for (const [z, g, c, , name] of KIND) { for (const s of [-1, 1]) bx(R, c, 1.95, 0.08, 0.09, 0, 0.08, z + s * g);
    const b = loose(front(R, 1.2, 0.26, z, YAW)); bx(b, c, 0.92, 0.36, 0.05, 0, 0, 0); text(b, name, '#151a30', 0.0495, 0, 0, 0.03); }
  const sleepers = KIND.flatMap(([z, g, , d]) => Array.from({ length: 6 }, (_, i) => ({ i, o: loose(bx(R, d, 0.13, 0.04, g * 2 + 0.24, 0, 0.02, z)) })));
  const P = loose(grp(R)); P.scale.setScalar(K);
  const body = grp(P, 0, 0.42, 0); bx(body, OR, 0.86, 0.36, 0.42, 0, 0.14, 0); bx(body, OD, 0.9, 0.08, 0.46, 0, -0.04, 0); bx(body, '#20303c', 0.04, 0.17, 0.36, 0.44, 0.17, 0);
  const es = [-0.11, 0.11].map((z) => sideEye(body, 0.47, 0.19, z, 0.095));
  const axles = [-0.3, 0.3].map((x) => { const rodg = link(P, '#d8dce8', 0.065), strut = link(P, '#d8dce8', 0.06), wheels = [-1, 1].map((s) => { const w = grp(P), spin = grp(w); add(spin, new THREE.CylinderGeometry(0.2, 0.2, 0.1, 18), '#343844').rotation.x = PI / 2; bx(spin, '#d8dce8', 0.27, 0.05, 0.12, 0, 0, 0); return { w, spin, s }; }); return { x, rodg, strut, wheels }; });
  const sizers = [-1, 1].map((s) => { const g = loose(grp(R)), a = loose(grp(g)); a.rotation.y = -s * PI / 2; arrow(a, '#7dfce8', 0.56); return { g, a, s }; });
  return { G, tick(u) {
    const a = S(0.2, 0.34, u), b = S(0.68, 0.82, u), over = a - b, z = L(NZ, WZ, over), hop = 0.75 * (sin(PI * a) + sin(PI * b));
    const gauge = L(NG / K, WG / K, S(0.27, 0.35, u) - S(0.75, 0.83, u)), click = bump(u, 0.32, 0.4) + bump(u, 0.8, 0.88), crouch = bump(u, 0.14, 0.22) + bump(u, 0.33, 0.39) + bump(u, 0.62, 0.7) + bump(u, 0.81, 0.87);
    P.position.set(0.12, max(0, hop) * 0.75 - 0.03, z);
    body.position.y = 0.42 - 0.08 * crouch + 0.012 * sin(u * TAU * 20); body.rotation.x = 0.06 * click * sin(u * TAU * 30);
    axles.forEach((ax) => { place(ax.rodg, [ax.x, 0.31, -gauge], [ax.x, 0.31, gauge]); place(ax.strut, [ax.x, 0.31, 0], [ax.x, body.position.y, 0]); ax.wheels.forEach((w) => { w.w.position.set(ax.x, 0.31, w.s * gauge); w.spin.rotation.z = -u * TAU * 8; }); });
    sleepers.forEach(({ i, o }) => { const x = (((i * 0.36 - u * 0.36 * 18) % 2.16) + 2.16) % 2.16 - 1.08; o.position.x = x; pop(o, min(1, max(0, (0.96 - Math.abs(x)) * 6))); });
    es.forEach((e) => { e.scale.y = blink(u, 7, 0.1, 0.56); e.userData.look(0, -0.6 * (sin(PI * a) + sin(PI * b))); });
    const wide = popK(0.24, 0.46, u), slim = popK(0.72, 0.94, u), go = wide ? S(0.27, 0.38, u) : S(0.75, 0.86, u);
    sizers.forEach(({ g, a: q, s }) => { g.position.set(0.12, P.position.y + 1.42, z + s * (wide ? L(0.3, 0.58, go) : L(0.62, 0.34, go))); q.rotation.y = (wide ? -s : s) * PI / 2; showK(g, wide || slim); });
  } };
}
sketch('gauge-crab-kernel-vfs--rev', trolley, 1.48, 0.86, 0, 7);

// ================= virtual file system: the lost property box
function lostBox() {
  const YAW = 0.42, [G, R] = stage(YAW), WD = '#c08a50', WD2 = '#8f6236', CX = -0.62, TOP = 1.1, BW = 1.94; R.position.x = 0.07;
  const box = loose(grp(R, CX, 0, 0)); bx(box, WD, BW, 0.92, 0.07, 0, 0.64, 0.36); bx(box, WD2, BW, 0.92, 0.07, 0, 0.64, -0.36); for (const k of [-1, 1]) bx(box, WD2, 0.07, 0.92, 0.72, k * (BW / 2 - 0.035), 0.64, 0); bx(box, '#4a3224', BW - 0.1, 0.06, 0.7, 0, 0.22, 0); bx(box, WD2, BW + 0.06, 0.07, 0.12, 0, TOP - 0.02, 0.37);
  for (const x of [-0.55, 0.55]) { rod(box, WD2, [x, 0.06, 0.1], [x, 0.22, 0.1], 0.08); ball(box, '#5a3c26', 0.14, x, 0.07, 0.16, 1.2, 0.5, 1.4); }
  const es = [-0.17, 0.17].map((x) => eye(box, x, 0.86, 0.4, 0.135)); bx(box, '#f4eee0', 1.8, 0.35, 0.03, 0, 0.45, 0.405); text(box, 'lost+found', '#1c2140', 0.045, 0, 0.45, 0.425);
  const pageOf = () => { const g = loose(front(R, 0, 0, 0, YAW)); bx(g, '#fbf8ee', 0.76, 0.84, 0.03, 0, 0, 0); for (const y of [-0.06, -0.17, -0.28]) bx(g, '#a9b4d0', 0.54, 0.04, 0.04, 0, y, 0); return g; };
  const label = (p, str, w, y = 0) => { const g = grp(p, 0, y, 0.035); bx(g, '#ffd84a', w, 0.31, 0.03, 0, 0, 0); text(g, str, '#1c2140', 0.045, 0, 0, 0.025); return g; };
  const old = pageOf(); label(old, '#11', 0.62, 0.23); old.position.set(CX - 0.45, TOP - 0.03, -0.08);
  const pg = pageOf(), gap = grp(pg); for (const y of [0.09, 0.35]) bx(gap, '#7d86a6', 0.6, 0.025, 0.04, 0, y, 0); for (const x of [-0.3, 0.3]) bx(gap, '#7d86a6', 0.025, 0.285, 0.04, x, 0.22, 0);
  const name = loose(front(R, 0, 0, 0, YAW)); label(name, 'a.txt', 0.86); const num = loose(front(R, 0, 0, 0, YAW)); label(num, '#12', 0.62);
  const zap = face(G, 0, 0, 0); bolt(zap, '#fff06a', 0.8);
  const arm = loose(grp(R)), a1 = link(arm, WD2, 0.06), a2 = link(arm, WD2, 0.052), el = ball(arm, WD2, 0.07, 0, 0, 0), mitt = ball(arm, '#f4eee0', 0.105, 0, 0, 0), v = new THREE.Vector3();
  return { G, tick(u) {
    const br = sin(u * TAU * 4), HIT = 0.13, FL = [1.0, 0.44, 0.25], SLOT = [CX + 0.42, TOP - 0.03, -0.02];
    let p = kf(u, [[0, FL], [0.47, FL], [0.56, [0.9, 1.72, 0.1]], [0.64, [SLOT[0], 1.72, SLOT[2]]], [0.72, SLOT], [0.85, SLOT], [0.9, [SLOT[0], TOP - 0.45, SLOT[2]]]]); const fresh = u > 0.905; if (fresh) p = [FL[0], FL[1] + 1.1 * (1 - S(0.91, 0.99, u)), FL[2]];
    pg.position.set(...p); pg.rotation.z = 0.07 * sin(u * 180) * env(u, HIT, HIT + 0.01, HIT + 0.02, HIT + 0.08); showK(pg, fresh ? S(0.91, 0.95, u) : u < 0.902 ? 1 : 0); R.updateMatrixWorld(true);
    const spot = (y, z) => { pg.localToWorld(v.set(0, y, z)); R.worldToLocal(v); return [v.x, v.y, v.z]; }, on = spot(0.23, 0.01), size = pg.scale.x;
    // lightning knocks the name off; it falls away and is gone
    const f = fresh ? 0 : min(1, max(0, (u - HIT) / 0.14)); name.position.set(on[0] + 0.12 * f, on[1] + 0.5 * sin(PI * min(1, f * 0.9)) * (1 - f) - 0.55 * f * f, on[2] + 0.35 * f); name.rotation.z = -1.3 * f; showK(name, fresh ? size : 1 - S(0.65, 1, f));
    R.updateMatrixWorld(true); zap.position.copy(R.localToWorld(v.set(1.02, 1.32, 0.45))); showK(zap, popK(0.085, 0.2, u, 0.03));
    // the hand fetches a number out of the box, sticks it where the name was, and drops the page in
    const IN = [0.02, 0.92, 0.05], UPP = [0.1, 1.5, 0.15], go = S(0.36, 0.43, u), carry = L3(L3(IN, UPP, S(0.3, 0.36, u)), on, go); if (go < 1) carry[2] += 0.15 * sin(PI * go);
    num.position.set(...(go < 1 ? carry : on)); showK(num, u > 0.28 && u < 0.902 ? 1 : 0);
    const grip = [p[0] + 0.2, p[1] + 0.45, p[2] - 0.2], rest = [0.47, 0.46 + 0.02 * br, 0.2]; let h = L3(rest, UPP, S(0.2, 0.25, u)); h = L3(h, IN, S(0.25, 0.29, u)); if (u >= 0.3) h = [carry[0] - 0.3, carry[1] - 0.12, carry[2] + 0.06];
    h = L3(h, grip, S(0.44, 0.475, u)); h = L3(h, [0.42, 1.55, 0.3], S(0.74, 0.8, u)); h = L3(h, rest, S(0.8, 0.88, u));
    const sh = [CX + BW / 2 + 0.02, 0.78, 0.1], e = L3(sh, h, 0.5); e[0] += 0.18 * S(0.7, 0, Math.abs(h[0] - 0.4)); e[1] += 0.06; e[2] -= 0.12 * S(0.43, 0.475, u) * (1 - S(0.8, 0.88, u)); place(a1, sh, e); place(a2, e, h); el.position.set(...e); mitt.position.set(...h);
    es.forEach((q) => { const near = p[0] > 0.6 ? 1 : 0; q.userData.look(near ? 0.8 : L(0.8, 0.1, S(0.56, 0.64, u)), near ? -0.25 : 0.8 * env(u, 0.55, 0.6, 0.86, 0.9)); q.scale.y = blink(u, 7, 0.05, 0.78) * (1 + 0.18 * env(u, HIT, HIT + 0.02, 0.2, 0.25)); });
  } };
}
sketch('lost-found-sack-kernel-vfs--rev', lostBox, 1.35, 1.0, 0, 7);

// ================= virtual file system: a little tree of folders that joins a big one
function treePot() {
  const YAW = 0.35, [G, R] = stage(YAW), CLAY = '#d8784a', CD = '#a8502c', BARK = '#8a6248', B2 = '#7a5540', SX = 0.05, SY = 0.62; R.position.x = -0.07;
  // the big tree: trunk, crown of yellow folders, and one low branch sawn off flat
  const big = grp(R, 1.2, 0, -0.25); rod(big, B2, [0, 0, 0], [0.02, 1.7, 0], 0.24, 0.13); rod(big, B2, [0, 0, 0], [0, 0.16, 0], 0.36, 0.23);
  tube(big, B2, [[0, 0.3, 0.02], [-0.45, 0.34, 0.12], [-0.95, 0.36, 0.22], [-1.15, 0.46, 0.25]], 0.13); rod(R, B2, [SX, 0.36, 0], [SX, SY - 0.03, 0], 0.2, 0.27); rod(R, '#e2c490', [SX, SY - 0.03, 0], [SX, SY, 0], 0.27);
  const leaf = (p, x, y, z, a, b, w) => { const g = front(p, x, y, z, YAW); const f = folderOf(g, a, b, w); f.position.y = -w * 0.38; return g; };
  const crown = [[-0.36, 1.66, 0.1], [-0.36, 2.2, 0.0], [0.08, 2.42, 0.05], [0.46, 2.1, 0], [0.42, 1.62, 0.12], [0.02, 1.98, 0.2]].map(([x, y, z]) => { rod(big, B2, [0.02, 1.45, 0], [x, y, z - 0.06], 0.06, 0.035); return leaf(big, x, y, z, '#d8942a', '#ffc94a', 0.42); });
  const P = loose(grp(R)), feet = [-0.15, 0.15].map((x) => ball(P, '#5a3424', 0.115, x, 0.065, 0.08, 1.15, 0.55, 1.3)), pot = grp(P, 0, 0.12, 0);
  add(pot, new THREE.CylinderGeometry(0.36, 0.26, 0.46, 18), CLAY, 0, 0.23, 0); rod(pot, CD, [0, 0.44, 0], [0, 0.54, 0], 0.41); rod(pot, '#4a3024', [0, 0.53, 0], [0, 0.555, 0], 0.34);
  const eyes = [-0.13, 0.13].map((x) => eye(pot, x, 0.24, 0.28, 0.1)), trunk = grp(pot, 0, 0.54, 0); rod(trunk, BARK, [0, 0, 0], [0, 0.6, 0], 0.07, 0.05);
  const branches = [[-1, 0.2, 1.15, 0.5], [1, 0.26, 1.1, 0.48], [-1, 0.44, 0.6, 0.52], [1, 0.5, 0.55, 0.5]].map(([k, y, tilt, len], i) => { const g = grp(trunk, 0, y, 0); const wood = rod(g, BARK, [0, 0, 0], [0, len, 0], 0.035, 0.028); const tip = grp(g, 0, len, 0.05 + 0.02 * i), sq = grp(tip); sq.rotation.set(-PITCH, CAM - YAW, 0, 'YXZ'); const f = folderOf(sq, '#2f7fe0', '#5cb0ff', 0.4); f.position.y = -0.15; return { g, k, tilt, tip, len, wood }; });
  return { G, tick(u) {
    const br = sin(u * TAU * 5), x = kf(u, [[0, -1.25], [0.03, -1.25], [0.17, -0.72], [0.2, -0.72], [0.31, SX], [0.74, SX], [0.84, -0.72], [0.87, -0.72], [0.98, -1.25], [1, -1.25]]);
    const walk = env(u, 0.02, 0.05, 0.15, 0.18) + env(u, 0.86, 0.89, 0.96, 0.99), step = sin(u * TAU * 18) * walk, up = S(0.2, 0.31, u), dn = S(0.74, 0.84, u), y = SY * (up - dn) + 0.34 * (sin(PI * up) + sin(PI * dn));
    const squat = bump(u, 0.16, 0.22) + bump(u, 0.3, 0.36) + bump(u, 0.7, 0.76) + bump(u, 0.83, 0.89);
    P.position.set(x, y, 0); feet.forEach((f, i) => { f.position.y = 0.065 + 0.12 * max(0, i ? step : -step); });
    pot.position.y = 0.12 + 0.04 * Math.abs(step) - 0.05 * env(u, 0.33, 0.37, 0.68, 0.72); pot.rotation.z = 0.08 * step; pot.scale.set(1 + 0.08 * squat, 1 - 0.1 * squat + 0.01 * br, 1 + 0.08 * squat);
    trunk.rotation.z = -0.06 * step; crown.forEach((c, i) => { c.rotation.z = 0.05 * sin(u * TAU * 2 + i) + 0.16 * bump(u, 0.31, 0.4) * sin(u * TAU * 20 + i); }); // the big tree feels it land
    branches.forEach((b, i) => { const o = S(0.37 + 0.025 * i, 0.47 + 0.025 * i, u) * (1 - S(0.61, 0.69, u)), len = L(0.5, 1, o); b.g.rotation.z = -b.k * L(0.12, b.tilt, o); b.wood.scale.y = len; b.wood.position.y = b.len * len / 2; b.tip.position.y = b.len * len; b.tip.rotation.z = -b.g.rotation.z + 0.04 * sin(u * TAU * 3 + i); b.tip.scale.setScalar(L(0.42, 1, o) + 0.12 * bump(u, 0.46 + 0.02 * i, 0.55 + 0.02 * i)); });
    eyes.forEach((e) => { const happy = env(u, 0.5, 0.54, 0.6, 0.64); e.scale.y = blink(u, 7, 0.1, 0.8) * (1 - 0.8 * happy); e.userData.look(0.7 * env(u, 0.03, 0.07, 0.28, 0.33) - 0.7 * env(u, 0.72, 0.76, 0.94, 0.98), 0.6 * env(u, 0.36, 0.4, 0.46, 0.5)); });
  } };
}
sketch('mount-pot-kernel-vfs--rev', treePot, 1.52, 1.34, 0, 7);

// ================= virtual file system: the book that is written while you look
function emptyBook() {
  const YAW = 0.45, [G, R] = stage(YAW), COV = '#2f8f7a', PAGE = '#fbf5e2', WOOD = '#c98a4a', MO = '#7a6cc0', BK = 0.46;
  const me = loose(grp(R, BK, 0, 0)), legs = [-0.26, 0.26].map((x) => ({ x, a: link(me, WOOD, 0.06), f: ball(me, '#8a5a2a', 0.13, 0, 0, 0, 1.4, 0.55, 1.2) }));
  const top = grp(me); rod(top, WOOD, [0, 0, -0.05], [0, 0.42, -0.05], 0.085); bx(top, WOOD, 0.8, 0.09, 0.4, 0, 0.45, 0);
  const book = grp(top, 0, 1.03, 0); bx(book, '#1f5f52', 1.16, 1.1, 0.08, 0, 0, -0.11); bx(book, PAGE, 1.06, 1.04, 0.14, 0, 0, -0.01);
  const covers = [-1, 1].map((k) => { const h = grp(book, k * 0.56, 0, 0.085); bx(h, COV, 0.56, 1.0, 0.05, -k * 0.28, 0, 0); const o = grp(h, -k * 0.3, 0.12, 0.04); tube(o, '#ffd84a', [[0.12, 0.07, 0], [0.05, -0.01, 0], [-0.05, -0.01, 0], [-0.12, 0.07, 0]], 0.032); return { h, k, o }; });
  const zero = grp(book, 0, -0.24, 0.17); bx(zero, '#1f5f52', 0.6, 0.38, 0.03, 0, 0, 0); text(zero, '0 B', '#ffd84a', 0.052, 0, 0, 0.03);
  // the drawing: one line of ink round the visitor, its eyes and legs, then the hour
  const pic = grp(book, 0, 0.2, 0.075), line = (pts) => { const o = tube(pic, '#4a3f98', pts, 0.026), n = o.geometry.index.count; return (k) => { o.visible = k > 0.01; o.geometry.setDrawRange(0, floor(n / 36 * min(1, k)) * 36); }; };
  const round = line(Array.from({ length: 17 }, (_, i) => { const a = -PI / 2 + i / 16 * TAU; return [cos(a) * 0.19, sin(a) * 0.19 + 0.03, 0]; })), lg = [-0.07, 0.07].map((x) => line([[x, -0.15, 0], [x, -0.2, 0], [x, -0.27, 0]])), dots = [-0.07, 0.07].map((x) => ball(pic, '#4a3f98', 0.042, x - 0.02, 0.06, 0, 1, 1.2, 0.3));
  const hours = ['3:15', '4:05'].map((h) => text(book, h, '#c0392b', 0.052, 0, -0.3, 0.075));
  const v = loose(grp(R)), vb = grp(v, 0, 0.36, 0); ball(vb, MO, 0.22, 0, 0, 0); const ve = [-0.085, 0.085].map((x) => eye(vb, x, 0.04, 0.19, 0.078)), vl = [-0.09, 0.09].map((x) => { const l = grp(v, x, 0.22, 0); rod(l, MO, [0, 0.02, 0], [0, -0.17, 0], 0.03); ball(l, MO, 0.055, 0.02, -0.18, 0.02, 1.3, 0.7, 1.1); return l; });
  return { G, tick(u) {
    const n = u < 0.5 ? 0 : 1, w = (u * 2) % 1, br = sin(u * TAU * 4), x = kf(w, [[0, -1.14], [0.02, -1.14], [0.16, -0.7], [0.82, -0.7], [0.96, -1.14], [1, -1.14]]), moving = env(w, 0.02, 0.05, 0.13, 0.16) + env(w, 0.82, 0.86, 0.92, 0.96), s = sin(w * TAU * 9) * moving;
    const turn = kf(w, [[0, -1], [0.04, 1], [0.8, 1], [0.86, -1], [1, -1]]); v.position.set(x, 0, 0.42); vl.forEach((l, i) => { l.rotation.z = (i ? -0.6 : 0.6) * s; }); vb.position.y = 0.37 + 0.03 * Math.abs(s) + 0.006 * br; vb.rotation.y = 0.85 * turn; ve.forEach((e) => { e.userData.look(0.6 * turn, 0.5 * env(w, 0.15, 0.2, 0.78, 0.82)); e.scale.y = blink(u, 7, 0.02, 0.52); });
    const open = env(w, 0.15, 0.25, 0.8, 0.9), near = env(w, 0.12, 0.2, 0.8, 0.9);
    top.position.y = 0.58 + 0.012 * br + 0.04 * open; legs.forEach((l) => { const ft = [l.x * 1.15, 0.07, 0.08]; place(l.a, [l.x * 0.2, top.position.y + 0.03, -0.05], ft); l.f.position.set(...ft); });
    book.rotation.z = 0.05 * near + 0.008 * br; covers.forEach((c) => { c.h.rotation.y = c.k * (2.35 * open + 0.02 * (br + 1)); c.o.visible = open < 0.5; }); pop(zero, 1 - S(0, 0.2, open));
    // blank for a beat; then drawn; then it fades while the book is still open
    const off = 1 - S(0.7, 0.77, w), dr = (a, b) => (w < 0.77 ? min(1, max(0, (w - a) / (b - a))) : 0);
    round(dr(0.36, 0.46)); lg.forEach((l, i) => l(dr(0.46 + 0.015 * i, 0.475 + 0.015 * i))); dots.forEach((d, i) => { d.visible = dr(0.49 + 0.015 * i, 0.5 + 0.015 * i) >= 1; }); pic.scale.set(1, 1, 1);
    const ink = (o) => o.traverse((q) => { if (q.isMesh) { if (!q.userData.own) { q.material = q.material.clone(); q.userData.own = q.material.color.clone(); } q.material.color.copy(q.userData.own).lerp(C(PAGE), 1 - off); } }); ink(pic);
    hours.forEach((h, i) => { h.visible = i === n && w < 0.77; h.userData.write(dr(0.52, 0.6)); ink(h); });
  } };
}
sketch('made-on-look-kernel-vfs--rev', emptyBook, 1.3, 1.0, 0, 7);

// ================= virtual file system: the cloakroom crow
function cloakCrow() {
  const YAW = 0.4, [G, R] = stage(YAW), BODY = '#4a5580', WING = '#343d62', WOODC = '#a87a52', PX = (i) => -1.42 + 0.37 * i, PY = 1.3, PZ = 0.1;
  for (const x of [-1.62, 0.26]) { rod(R, '#7a5540', [x, 0, 0], [x, 1.75, 0], 0.05); bx(R, '#7a5540', 0.12, 0.06, 0.5, x, 0.03, 0); } bx(R, WOODC, 1.98, 0.34, 0.06, -0.68, 1.58, 0);
  for (let i = 0; i < 5; i++) { text(R, String(i), '#fff6d8', 0.046, PX(i), 1.6, 0.045); rod(R, '#d8dce8', [PX(i), PY + 0.06, 0], [PX(i), PY + 0.03, 0.16], 0.028); bx(R, WOODC, 0.1, 0.12, 0.05, PX(i), PY + 0.08, 0); }
  ['#7d8aa8', '#8f7f9e', '#7f9a90'].forEach((c, i) => { const g = loose(grp(R, PX(i), PY - 0.02, PZ)); add(g, new THREE.CylinderGeometry(0.07, 0.17, 0.62, 12), c, 0, -0.33, 0).scale.z = 0.55; for (const s of [-1, 1]) rod(g, c, [s * 0.06, -0.09, 0], [s * 0.165, -0.45, 0.02], 0.045); for (const y of [-0.25, -0.38]) ball(g, PALE, 0.022, 0, y, 0.085); }); // three coats that never leave
  const tagOf = (n) => { const g = loose(grp(R)); bx(g, '#ffd84a', 0.3, 0.4, 0.03, 0, -0.27, 0); rod(g, '#d8dce8', [0, 0, 0], [0, -0.09, 0], 0.018); text(g, n, '#1c2140', 0.06, 0, -0.27, 0.025); return g; };
  const t3 = tagOf('3'), t4 = tagOf('4'); t4.position.set(PX(4), PY + 0.03, PZ + 0.02);
  const sheet = loose(grp(R)); bx(sheet, '#fbf8ee', 0.36, 0.48, 0.03, 0, -0.26, 0); for (const y of [-0.14, -0.24, -0.34]) bx(sheet, '#5a78c8', 0.24, 0.04, 0.04, 0, y, 0);
  const cr = loose(grp(R)), b = grp(cr, 0, 0.62, 0); ball(b, BODY, 0.33, 0, 0, 0, 1.25, 0.95, 0.9).rotation.z = 0.5; const tail = rod(b, WING, [-0.25, -0.12, 0], [-0.66, -0.34, 0], 0.12, 0.14); tail.scale.z = 0.4;
  const wings = [-1, 1].map((s) => { const g = grp(b, 0.02, 0.1, s * 0.27), o = ball(g, WING, 0.27, -0.12, -0.12, 0, 1.25, 0.72, 0.25); o.rotation.z = 0.55; return { g, s }; });
  const hd = grp(b, 0.24, 0.34, 0); ball(hd, BODY, 0.23, 0, 0.05, 0); const bk = rod(hd, '#c9cede', [0.15, 0.04, 0], [0.5, -0.03, 0], 0.095, 0.02); bk.scale.z = 0.8; const es = [-1, 1].map((s) => { const e = grp(hd, 0.1, 0.1, s * 0.16); ball(e, PALE, 0.08, 0, 0, 0); ball(e, INK, 0.045, 0.03, 0, s * 0.045); return e; });
  const lg = [-1, 1].map((s) => { const g = grp(cr, 0.02, 0.38, s * 0.13); rod(g, '#c9cede', [0, 0.02, 0], [0, -0.34, 0], 0.03); for (const d of [-0.6, 0, 0.6]) rod(g, '#c9cede', [0, -0.35, 0], [0.13 * cos(d), -0.355, 0.13 * sin(d)], 0.022); rod(g, '#c9cede', [0, -0.35, 0], [-0.09, -0.355, 0], 0.022); return g; });
  R.position.x = 0.07;
  const HOME = 0.72, NEAR = PX(3) + 0.76, Z = 0.62, v = new THREE.Vector3();
  return { G, tick(u) {
    const at = env(u, 0.15, 0.24, 0.35, 0.43) + env(u, 0.66, 0.74, 0.84, 0.91), left = env(u, 0.09, 0.15, 0.29, 0.35) + env(u, 0.61, 0.67, 0.79, 0.85), mv = [[0.15, 0.24], [0.35, 0.43], [0.66, 0.74], [0.84, 0.91]].reduce((n, [a, c]) => n + bump(u, a, c), 0);
    const up = bump(u, 0.22, 0.31) + bump(u, 0.72, 0.81), br = sin(u * TAU * 5), take = bump(u, 0.02, 0.1) + bump(u, 0.42, 0.52) + bump(u, 0.54, 0.62) + bump(u, 0.91, 1);
    cr.position.set(L(HOME, NEAR, at), 0.16 * mv + 0.12 * up, Z); cr.rotation.y = -PI * left * 0.93; b.position.y = 0.62 + 0.008 * br; b.rotation.z = 0.18 * up - 0.12 * take; hd.rotation.z = 0.12 * up; wings.forEach((w) => { w.g.rotation.x = -w.s * (0.9 * up * Math.abs(sin(u * TAU * 16)) + 0.4 * mv); });
    lg.forEach((g, i) => { g.rotation.z = (i ? 0.3 : -0.3) * mv; }); es.forEach((e) => { e.scale.y = blink(u, 7, 0.33, 0.57); });
    G.updateMatrixWorld(true); hd.localToWorld(v.set(0.44, -0.01, 0)); R.worldToLocal(v); const beak = [v.x, v.y, v.z], peg = [PX(3), PY + 0.03, PZ + 0.03], out = [1.55, 0.95, Z];
    // sheet: handed over, carried, hung on 3, later fetched and given back. The tag makes the same trip the other way.
    const seg = (keys) => { let q = keys[0][1]; for (const [a, p, c] of keys.slice(1)) q = L3(q, p, S(a, c, u)); return q; };
    sheet.position.set(...seg([[0, out], [0.0, beak, 0.06], [0.265, peg, 0.295], [0.765, beak, 0.795], [0.94, out, 0.99]])); showK(sheet, S(0.0, 0.03, u) * (1 - S(0.965, 0.995, u)));
    const tp = seg([[0, peg], [0.275, beak, 0.305], [0.46, out, 0.51], [0.54, beak, 0.59], [0.775, peg, 0.805]]); tp[2] += 0.12 * (bump(u, 0.27, 0.31) + bump(u, 0.77, 0.81)); t3.position.set(...tp); showK(t3, 1 - S(0.485, 0.51, u) + S(0.54, 0.565, u));
    t3.rotation.y = sheet.rotation.y = 0;
  } };
}
sketch('cloakroom-crow-kernel-vfs', cloakCrow, 1.42, 0.98, 0, 7);

// ================= virtual file system: the page with two names
function twoNames() {
  const YAW = 0.45, [G, R] = stage(YAW), RY = 2.28, AX = 0.6, TY = 1.76, LINE = '#c9b48a', PH = 0.86;
  for (const s of [-1, 1]) { rod(R, '#7a5540', [s * 1.4, 0, -0.1], [s * 1.4, RY, -0.1], 0.06); bx(R, '#7a5540', 0.16, 0.07, 0.6, s * 1.4, 0.035, -0.1); } rod(R, '#a87a52', [-1.5, RY, -0.1], [1.5, RY, -0.1], 0.07);
  const tags = [-1, 1].map((s) => { const g = loose(grp(R)), up = link(g, LINE, 0.022), dn = link(g, LINE, 0.022), t = grp(g); bx(t, '#ffd84a', 0.96, 0.36, 0.04, 0, 0, 0); text(t, s < 0 ? 'a.txt' : 'b.txt', '#1c2140', 0.0467, 0, 0, 0.03); const stub = loose(rod(R, LINE, [s * AX, RY, 0], [s * AX, RY - 0.14, 0], 0.022)); return { s, g, up, dn, t, stub }; });
  const pg = loose(grp(R)), sw = grp(pg); bx(sw, '#fbf8ee', 0.78, PH, 0.05, 0, -PH / 2 - 0.02, 0); bx(sw, '#8a90a8', 0.2, 0.1, 0.1, 0, -0.02, 0); const es = [-0.15, 0.15].map((x) => eye(sw, x, -0.36, 0.04, 0.11)); const mouth = tube(sw, INK, [[-0.09, -0.54, 0.035], [0, -0.58, 0.035], [0.09, -0.54, 0.035]], 0.02); for (const y of [-0.68, -0.77]) bx(sw, '#a9b4d0', 0.5, 0.035, 0.03, 0, y, 0.02);
  const sc = loose(grp(R)), blades = [-1, 1].map((k) => { const g = grp(sc, 0, 0, 0.02 * k); const bl = outline(g, '#dfe5f2', [[-0.06, 0.045], [0.42, 0.02], [0.46, -0.02], [-0.06, -0.045]], 1); bl.scale.y = -k; rod(g, '#e0483c', [-0.04, 0, 0], [-0.2, k * 0.07, 0], 0.035); ring(g, '#e0483c', 0.11, 0.036, -0.3, k * 0.12, 0); return { g, k }; }); ball(sc, '#8a90a8', 0.04, 0, 0, 0.05);
  const puffs = [0, 1, 2, 3, 4].map(() => loose(ball(R, '#cfd3e2', 0.1, 0, 0, 0)));
  const T1 = 0.2, T2 = 0.6, LEN = Math.hypot(AX, TY - 0.18 - 1.24), A0 = Math.atan2(AX, TY - 0.18 - 1.24);
  return { G, tick(u) {
    const fresh = u > 0.8, inn = fresh ? S(0.82, 0.93, u) : 1, br = sin(u * TAU * 3) * 0.02 * (u < T1 || fresh ? 1 : 0);
    // the pull of the first cut: it swings under the name that is left, and settles
    const t = max(0, u - T1) / (T2 - T1), swing = u > T1 && !fresh ? A0 * Math.exp(-3.6 * t) * cos(t * TAU * 2.1) : 0;
    let clip = [br, 1.24, 0.06], tilt = 0; if (u > T1 && !fresh) { clip = [AX - LEN * sin(swing), TY - 0.18 - LEN * cos(swing), 0.06]; tilt = -swing * 0.55 * S(0, 0.06, t); }
    const drop = fresh ? 0 : S(T2, T2 + 0.12, u) ** 1.3; clip[1] -= 0.55 * drop; const low = (y) => L(RY - 0.14, y, inn); if (fresh) clip[1] = low(clip[1]); // a new page is let down from the rail
    pg.position.set(...clip); sw.rotation.z = tilt; showK(pg, fresh ? inn : 1 - S(T2 + 0.05, T2 + 0.12, u));
    tags.forEach(({ s, g, up, dn, t: tg, stub }) => { const cut = s < 0 ? T1 : T2, f = fresh ? 0 : min(1, max(0, (u - cut) / 0.13)), fall = f * f; const x = s * AX + s * 0.25 * f, y = fresh ? low(TY) : TY - 1.1 * fall, z = 0.06 + 0.3 * f; tg.position.set(x, y, z); tg.rotation.z = -s * 0.9 * f;
      const gone = f > 0; up.visible = !gone && inn > 0.05; dn.visible = !gone && inn > 0.05; const hh = 0.17 * inn; stub.visible = true; place(up, [s * AX, RY, 0], [s * AX, y + hh, z]); place(dn, [s * AX, y - hh, z], clip); showK(tg, fresh ? inn : 1 - S(0.7, 1, f)); g.visible = true; });
    es.forEach((e, i) => { const fear = env(u, 0.12, 0.17, 0.3, 0.38) + env(u, 0.52, 0.56, 0.75, 0.78); e.userData.look(u < T1 + 0.05 ? -0.7 * fear : 0.6 * fear, 0.8 * fear); e.scale.y = blink(u, 6.5, 0.05, 0.42, 0.47) * (1 + 0.12 * fear); }); mouth.scale.y = 1;
    const vis = env(u, 0.07, 0.11, 0.26, 0.31) + env(u, 0.47, 0.51, 0.67, 0.72), sd = u < 0.4 ? -1 : 1, near = env(u, 0.07, 0.17, 0.23, 0.31) + env(u, 0.47, 0.57, 0.63, 0.72), snip = bump(u, T1 - 0.05, T1 + 0.03) + bump(u, T2 - 0.05, T2 + 0.03), cx = sd * AX;
    const shut = u < 0.4 ? S(T1 - 0.02, T1, u) : S(T2 - 0.02, T2, u); sc.position.set(cx + sd * L(0.72, 0.28, near), 2.06, 0.12); sc.rotation.y = sd < 0 ? 0 : PI; blades.forEach(({ g, k }) => { g.rotation.z = -k * L(0.5, 0.03, shut); }); showK(sc, vis);
    puffs.forEach((p, i) => { const k = min(1, max(0, (u - T2 - 0.09) / 0.12)), a = i / 5 * TAU + 0.3; p.position.set(clip[0] + cos(a) * 0.4 * k, 0.45 + sin(a) * 0.3 * k, 0.1); showK(p, k > 0 && k < 1 && !fresh ? sin(PI * k) : 0); });
  } };
}
sketch('two-name-page-kernel-vfs', twoNames, 1.4, 1.18, 0, 6.5);
