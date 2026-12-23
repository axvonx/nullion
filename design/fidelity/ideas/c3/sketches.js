// Set c3: simple critters for memory management, the block layer, the scheduler and interrupts.
// The "--simple" sketches start from the models in ideas/b4 and ideas/a5, with the extras taken away.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const key = (u, K) => { if (u <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (u <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], u)); return K[K.length - 1][1]; };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const hop = (u, a, b) => sin(PI * min(1, max(0, (u - a) / (b - a))));
const frac = (v) => v - floor(v);
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const stage = (turn = 0.55, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.012; };
const free = (o) => { o.userData.detached = true; return o; };
const tread = (d, stride, phase, duty = 0.6) => { const c = d / stride + phase, f = c - floor(c); if (f < duty) return { x: stride * (duty / 2 - f), y: 0 }; const k = (f - duty) / (1 - duty); return { x: stride * duty * (-0.5 + S(0, 1, k)) - stride * (1 - duty) * k * (1 - k) * (1 - 2 * k), y: sin(PI * k) ** 2 }; };
const eye = (p, x, y, z, r, dx = 1, dz = 0.6) => { const e = grp(p, x, y, z), n = Math.hypot(dx, dz); ball(e, '#ffffff', r, 0, 0, 0); const q = ball(e, INK, r * 0.55, dx / n * r * 0.62, 0, dz / n * r * 0.62); return { e, q, shut: (k) => { e.scale.y = max(0.12, 1 - 0.88 * k); } }; };

// ==================== memory management ====================

// The loose floor, without the post: it sneezes itself apart.
function tiles() {
  const { G, R } = stage(0.55, -0.05), T = 0.36, N = 16, list = [];
  const jit = [0.06, -0.09, 0.02, 0.1, -0.05, 0.08, -0.1, 0.03, 0.09, -0.02, 0.05, -0.08, -0.04, 0.07, -0.06, 0.04];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const i = r * 4 + c, o = free(grp(R));
    const face = bx(o, '#f3e3b5', T, T, 0.12, 0, 0, 0), trim = bx(o, '#c99a55', T * 0.72, T * 0.72, 0.02, 0, 0, 0.061), inner = bx(o, '#f3e3b5', T * 0.62, T * 0.62, 0.03, 0, 0, 0.062);
    const lamp = free(ball(R, '#46e6d0', 0.065, 0, 0, 0));
    const feet = [-1, 1].map((k) => ({ leg: rod(o, '#8a5a2a', [k * 0.09, -T / 2 + 0.02, 0], [k * 0.1, -T / 2 - 0.09, 0.02], 0.028), foot: ball(o, '#8a5a2a', 0.05, k * 0.11, -T / 2 - 0.09, 0.04, 1.2, 0.7, 1.3) }));
    const home = [(c - 1.5) * 0.72 + (r % 2 ? 0.3 : -0.12) + jit[i] * 0.6, T / 2 + 0.13, 0.85 - r * 0.5 + jit[(i + 5) % 16]];
    const slot = [(c - 1.5) * T, T / 2 + 0.16 + r * T, 0];
    list.push({ o, face, trim, inner, lamp, feet, home, slot, r, c, i });
  }
  const big = free(ball(R, '#46e6d0', 0.3, 0, 0, 0)), glint = free(ball(R, '#ffffff', 0.08, 0, 0, 0)), dark = free(ball(R, '#0b3b45', 0.13, 0, 0, 0));
  const cy = 0.16 + 2 * T;
  return { G, tick(u) {
    const merge = env(u, 0.42, 0.49, 0.75, 0.78), flush = env(u, 0.38, 0.48, 0.74, 0.77);
    const look = sin(TAU * S(0.48, 0.64, u)) * 0.24;
    const breath = S(0.66, 0.75, u) * (1 - S(0.755, 0.775, u)); // the slab draws in a big breath
    const lean = 0.2 * breath - 0.16 * bump(u, 0.755, 0.83);
    const turn = (x, y) => [x * cos(lean) - (y - 0.16) * sin(lean), 0.16 + x * sin(lean) + (y - 0.16) * cos(lean)];
    for (const t of list) {
      const go = S(0.08 + t.r * 0.065 + t.c * 0.008, 0.2 + t.r * 0.065 + t.c * 0.008, u);
      const back = S(0.765 + (3 - t.r) * 0.004, 0.87 + t.c * 0.005, u);
      const k = go * (1 - back);
      const [sx, sy] = turn(t.slot[0] * (1 + 0.1 * breath), t.slot[1] + (t.slot[1] - 0.16) * 0.1 * breath);
      const x = L(t.home[0], sx, k), z = L(t.home[2], t.slot[2], k * k);
      const blown = back > 0 && back < 1 ? sin(PI * back) : 0;
      let y = L(t.home[1], sy, 1 - (1 - k) * (1 - k)) + (go < 1 ? 0.28 * sin(PI * go) : 0) + blown * (0.25 + 0.1 * t.r);
      const mill = (1 - env(u, 0.04, 0.09, 0.9, 0.95)) * max(0, sin(TAU * (u * 9 + t.i * 0.37))) * 0.09;
      y += mill;
      const px = x + blown * (t.c - 1.5) * 0.22;
      t.o.position.set(px, y, z);
      t.o.rotation.set(0, 0, lean * k + blown * (t.c - 1.5) * 0.5);
      const s = L(0.82, 1, flush);
      t.face.scale.set(s, s, 1);
      const seam = 1 - flush;
      t.trim.scale.set(s * max(0.01, seam), s * max(0.01, seam), 1); t.trim.visible = t.inner.visible = seam > 0.05; t.inner.scale.copy(t.trim.scale);
      for (const f of t.feet) { const fk = 1 - k * (t.r > 0 ? 1 : 0); f.leg.scale.setScalar(max(0.001, fk)); f.leg.position.y = -T / 2 - 0.035 * fk; f.foot.position.y = -T / 2 - 0.09 * fk + 0.02 * (1 - fk); size(f.foot, fk); f.leg.visible = fk > 0.02; }
      const [mx, my] = turn(look, cy);
      t.lamp.position.set(L(px, mx, merge), L(y + 0.02, my, merge), L(z + 0.1, 0.12, merge));
      size(t.lamp, 1 - S(0.7, 1, merge));
    }
    const [mx, my] = turn(look, cy);
    const shut = max(S(0.68, 0.73, u) * (1 - S(0.755, 0.77, u)), bump(u, 0.55, 0.58));
    big.position.set(mx, my, 0.12); dark.position.set(mx + look * 0.45, my, 0.37); glint.position.set(mx - 0.1 + look * 0.3, my + 0.12, 0.43);
    const b = S(0.45, 0.51, u) * (1 - S(0.75, 0.775, u));
    size(big, b); size(dark, b * (1 - shut * 0.9)); size(glint, b * (1 - shut));
    big.scale.y *= 1 - 0.8 * shut;
  } };
}
sketch('mm-tiles-kernel-mm--simple', tiles, 1.4, 0.82, 0, 7);

// The squeeze-box, without the shelf: the page lies on the floor.
function press() {
  const { G, R } = stage(0.5, -0.3);
  const B = grp(R), WOOD = '#e2a654', EDGE = '#9c6428', STEEL = '#c8d2e0', NUT = '#35c4b0';
  const low = grp(B); bx(low, WOOD, 1.1, 0.14, 0.72, 0, 0, 0); bx(low, EDGE, 1.12, 0.04, 0.74, 0, -0.05, 0);
  const top = grp(B); bx(top, WOOD, 1.1, 0.14, 0.72, 0, 0, 0); bx(top, EDGE, 1.12, 0.04, 0.74, 0, 0.05, 0);
  const e = grp(top, 0.5, 0.22, 0.14); rod(top, STEEL, [0.48, 0.05, 0.14], [0.5, 0.2, 0.14], 0.035); ball(e, PALE, 0.15, 0, 0, 0); const pup = ball(e, INK, 0.075, 0.11, 0, 0.06);
  const posts = [-0.26, 0.26].map((z) => { const post = link(B, STEEL, 0.045), n = grp(B); rod(n, NUT, [-0.16, 0, 0], [0.16, 0, 0], 0.045); ball(n, NUT, 0.075, -0.17, 0.02, 0); ball(n, NUT, 0.075, 0.17, 0.02, 0); ball(n, NUT, 0.085, 0, 0, 0); return { z, post, n }; });
  const legs = [[-0.34, 0.3, 0], [0.3, 0.3, 0.5], [-0.34, -0.3, 0.5], [0.3, -0.3, 0]].map(([x, z, ph]) => ({ x, z, ph, leg: link(R, EDGE, 0.06), foot: ball(R, EDGE, 0.095, 0, 0, 0, 1.3, 0.65, 1.1) }));
  const PX = 1.02;
  const page = free(grp(R)), sheet = grp(page); bx(sheet, '#fff6dc', 0.56, 0.4, 0.46, 0, 0.2, 0); for (const y of [0.09, 0.2, 0.31]) bx(sheet, '#c8b98e', 0.565, 0.018, 0.465, 0, y, 0); bx(sheet, '#e8489a', 0.09, 0.405, 0.01, 0.12, 0.2, 0.236); bx(sheet, '#e8489a', 0.09, 0.012, 0.47, 0.12, 0.403, 0);
  return { G, tick(u) {
    const x = key(u, [[0, -0.4], [0.08, -0.4], [0.3, 0.96], [0.42, 0.96], [0.66, -0.4], [1, -0.4]]);
    const crouch = env(u, 0.05, 0.11, 0.3, 0.37);
    const gap = key(u, [[0, 0.22], [0.04, 0.16], [0.12, 0.66], [0.3, 0.66], [0.33, 0.7], [0.42, 0.075], [0.45, 0.1], [0.71, 0.085], [0.74, 0.05], [0.79, 0.78], [0.84, 0.62], [0.94, 0.22], [1, 0.22]]);
    const walk = env(u, 0.08, 0.11, 0.27, 0.3) + env(u, 0.43, 0.46, 0.63, 0.66);
    const rock = 0.07 * sin(u * TAU * 18) * walk * (1 - crouch * 0.7);
    const by = L(0.4, 0.17, crouch) + 0.015 * sin(u * TAU * 6) * (1 - crouch) + 0.03 * walk * Math.abs(sin(u * TAU * 18)) + 0.1 * bump(u, 0.75, 0.84);
    B.position.set(x, by, 0);
    B.rotation.z = rock - 0.07 * bump(u, 0.76, 0.87) * (1 - crouch);
    const shudder = 0.02 * sin(u * TAU * 40) * env(u, 0.34, 0.37, 0.42, 0.45);
    const h = 0.14 + gap;
    top.position.set(shudder, h, 0); top.rotation.z = 0.05 * bump(u, 0.04, 0.14) - 0.03 * sin(u * TAU * 18) * walk;
    posts.forEach((p) => { place(p.post, [-0.45, 0, p.z], [-0.45, max(h + 0.14, 0.34), p.z]); p.n.position.set(-0.45, h + 0.14, p.z); p.n.rotation.y = -TAU * 4 * S(0.33, 0.44, u) + TAU * 4 * S(0.73, 0.82, u) + p.z * 3; });
    pup.position.set(0.11, key(u, [[0, -0.06], [0.2, -0.07], [0.35, 0.05], [0.55, 0], [0.8, 0.05], [0.9, -0.04], [1, -0.06]]), 0.07);
    e.scale.y = 1 - 0.85 * max(bump(u, 0.41, 0.48), bump(u, 0.95, 0.99));
    for (const l of legs) { const f = tread(x + 0.4, 0.34, l.ph), hip = [x + l.x, by - 0.03 + l.x * rock, l.z], foot = [x + l.x + f.x * walk, 0.06 + 0.1 * f.y * walk, l.z + Math.sign(l.z) * (0.04 + 0.12 * crouch)]; place(l.leg, hip, foot); l.foot.position.set(...foot); }
    const lift = S(0.17, 0.24, u), out = S(0.77, 0.89, u), inside = [x + 0.06, by + 0.075, 0];
    let p = L3([PX, 0, 0], inside, lift * (1 - out));
    p[1] += 0.7 * sin(PI * out) + 0.05 * bump(u, 0.89, 0.93) + 0.12 * hop(u, 0.17, 0.24);
    page.position.set(...p); page.rotation.z = -0.25 * bump(u, 0.77, 0.89) + rock * env(u, 0.4, 0.44, 0.72, 0.77);
    const flat = L(1, max(0.18, min(1, gap / 0.42)), env(u, 0.31, 0.35, 0.76, 0.8));
    sheet.scale.set(1 + 0.1 * (1 - flat), flat, 1);
  } };
}
sketch('mm-squeeze-kernel-mm--simple', press, 1.2, 0.68, 0, 8);

// The two-headed tile cow, without the screens: one lick, one patch turns orange, on that side only.
function cow() {
  const HIDE = '#f4efe2', SPOT = '#1d1a24', PINK = '#f29ab0', HORN = '#f0c04a', SEAM = '#8a7a80';
  const { G, R } = stage(0.3);
  const W = grp(R), body = grp(W);
  bx(body, SEAM, 1.44, 0.68, 0.54, 0, 0.78, 0);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) bx(body, HIDE, 0.34, 0.34, 0.6, -0.555 + c * 0.37, 0.6 + r * 0.37, 0);
  const patch = (c, r, z) => bx(body, SPOT, 0.34, 0.34, 0.04, -0.555 + c * 0.37, 0.6 + r * 0.37, z);
  patch(0, 1, 0.31); patch(3, 0, 0.31); const licked = patch(1, 0, 0.31); licked.scale.set(1, 1, 1.3);
  licked.material = licked.material.clone(); patch(0, 0, -0.31); patch(2, 1, -0.31); patch(3, 0, -0.31);
  const head = () => { const H = grp(W), K = grp(H); bx(K, HIDE, 0.42, 0.42, 0.42, 0, 0, 0); bx(K, PINK, 0.18, 0.24, 0.48, 0.26, -0.09, 0); for (const s of [-1, 1]) bx(K, INK, 0.04, 0.06, 0.06, 0.35, -0.07, s * 0.12);
    const eyes = [-1, 1].map((s) => eye(K, 0.19, 0.1, s * 0.21, 0.095, 0.7, s));
    const ears = [-1, 1].map((s) => { const e = grp(K, -0.1, 0.1, s * 0.2); bx(e, SPOT, 0.13, 0.1, 0.18, 0, 0, s * 0.08); bx(K, HORN, 0.09, 0.2, 0.09, 0, 0.29, s * 0.13); return e; });
    const neck = Array.from({ length: 7 }, () => bx(W, HIDE, 0.24, 0.24, 0.24, 0, 0, 0)); return { H, K, ears, neck, shut: (k) => eyes.forEach((e) => e.shut(k)) }; };
  const A = head(), B = head();
  const tongue = bx(W, '#e8557a', 1, 0.11, 0.18, 0, 0, 0);
  const legs = [[-0.55, 0.2, 0], [0.55, 0.2, 0.5], [-0.55, -0.2, 0.5], [0.55, -0.2, 0]].map(([x, z, ph]) => ({ x, z, ph, leg: link(W, HIDE, 0.085), hoof: bx(W, SPOT, 0.2, 0.12, 0.2, 0, 0, 0) }));
  const lay = (list, a, b, up) => list.forEach((o, i) => { const t = i / (list.length - 1); o.position.set(L(a[0], b[0], t), L(a[1], b[1], t) + up * sin(PI * t), L(a[2], b[2], t)); });
  const BLACK = new THREE.Color(SPOT), ORANGE = new THREE.Color('#ff8a1e');
  return { G, tick(u) {
    const x = key(u, [[0, -0.2], [0.06, -0.2], [0.3, 0.2], [0.68, 0.2], [0.94, -0.2], [1, -0.2]]);
    const walk = env(u, 0.05, 0.09, 0.27, 0.31) + env(u, 0.67, 0.71, 0.91, 0.95);
    const lick = env(u, 0.3, 0.4, 0.57, 0.66), stroke = env(u, 0.38, 0.41, 0.55, 0.58) * (0.5 - 0.5 * cos(TAU * (u - 0.4) * 14));
    W.position.x = x; body.position.y = 0.025 * walk * Math.abs(sin(TAU * u * 14));
    const nod = 0.09 * sin(TAU * u * 14) * walk + 0.015 * sin(TAU * u * 4);
    const by = body.position.y;
    for (const l of legs) { const f = tread(x + 0.2, 0.28, l.ph), foot = [l.x + f.x * walk, 0.06 + 0.1 * f.y * walk, l.z]; place(l.leg, [l.x, 0.5 + by, l.z], foot); l.hoof.position.set(...foot); }
    const restB = [-1.2, 1.55 + nod, 0.05], atPatch = [-0.72, 0.74 + 0.08 * stroke, 0.66];
    const pb = L3(restB, atPatch, lick); pb[0] -= 0.3 * hop(u, 0.3, 0.4) + 0.3 * hop(u, 0.57, 0.66); pb[2] += 0.1 * hop(u, 0.3, 0.4);
    B.H.position.set(...pb); B.H.rotation.y = L(PI + 0.35, 2 * PI + 0.5, lick); B.K.rotation.z = -0.25 * lick + 0.2 * stroke + 0.3 * nod;
    const pa = [1.2, 1.55 + nod + 0.06 * bump(u, 0.55, 0.68), 0.05];
    A.H.position.set(...pa); A.H.rotation.y = -0.35; A.K.rotation.z = 0.3 * nod + 0.22 * bump(u, 0.56, 0.68);
    lay(A.neck, [0.66, 0.98 + by, 0], [pa[0] - 0.12, pa[1] - 0.14, pa[2]], 0.04);
    lay(B.neck, [-0.66, 0.98 + by, 0], [pb[0] - 0.02 + 0.14 * (1 - lick), pb[1] - 0.13, pb[2] - 0.08 * lick], 0.08 + 0.2 * lick);
    const t = max(0.001, stroke * 0.28); tongue.visible = stroke > 0.03; tongue.scale.set(t, 1, 1); tongue.position.set(pb[0] + 0.26 + t / 2, pb[1] - 0.16, pb[2] - 0.2); tongue.rotation.y = 0.5;
    licked.material.color.copy(BLACK).lerp(ORANGE, S(0.41, 0.54, u) * (1 - S(0.88, 0.97, u)));
    licked.scale.set(1 + 0.18 * bump(u, 0.52, 0.62), 1 + 0.18 * bump(u, 0.52, 0.62), 1.3);
    B.shut(max(lick * 0.55, bump(u, 0.12, 0.16))); A.shut(max(bump(u, 0.2, 0.24), bump(u, 0.8, 0.84)));
    [A, B].forEach((c, j) => c.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * (0.2 * sin(u * TAU * 5 + j * 2) + 0.35 * (j ? bump(u, 0.6, 0.72) : bump(u, 0.55, 0.68))); }));
  } };
}
sketch('cow-kernel-mm--simple', cow, 1.53, 0.92, 0, 8);

// The buddies: two halves that hop in step and only ever fit each other.
function buddies() {
  const { G, R } = stage(0.3);
  const make = (side) => {
    const g = free(grp(R)), b = grp(g);
    bx(b, '#ffc23c', 0.42, 0.82, 0.42, 0, 0, 0); bx(b, '#19c8d8', 0.07, 0.83, 0.43, -side * 0.19, 0, 0);
    const c = add(b, new THREE.CylinderGeometry(0.13, 0.13, 0.42, 16), '#ffc23c', side * 0.2, 0, 0); c.rotation.x = PI / 2; c.scale.set(1, 1, 3.1);
    const e = eye(b, side * 0.07, 0.14, 0.24, 0.13, 0, 1);
    const mouth = bx(b, INK, 0.16, 0.035, 0.02, -side * 0.01, -0.14, 0.215);
    const feet = [-1, 1].map((k) => ({ k, leg: link(g, '#c9781a', 0.045), foot: ball(g, '#c9781a', 0.09, 0, 0, 0, 1.25, 0.65, 1.2) }));
    return { g, b, e, mouth, feet, side };
  };
  const A = make(-1), B = make(1);
  return { G, tick(u) {
    // three hops right, together, rest, apart, three hops left
    const X = key(u, [[0, -0.42], [0.04, -0.42], [0.12, -0.14], [0.15, -0.14], [0.23, 0.14], [0.26, 0.14], [0.34, 0.42], [0.58, 0.42], [0.66, 0.14], [0.69, 0.14], [0.77, -0.14], [0.8, -0.14], [0.88, -0.42], [1, -0.42]]);
    const hops = [[0.04, 0.12], [0.15, 0.23], [0.26, 0.34], [0.58, 0.66], [0.69, 0.77], [0.8, 0.88]];
    const air = hops.reduce((s, [a, b]) => s + hop(u, a, b), 0), crouch = hops.reduce((s, [a, b]) => s + bump(u, a - 0.025, a + 0.01) + bump(u, b - 0.008, b + 0.03), 0);
    const join = S(0.385, 0.42, u) * (1 - S(0.53, 0.56, u)), ready = bump(u, 0.35, 0.39), snap = bump(u, 0.418, 0.46), pop = hop(u, 0.53, 0.575);
    const gap = 0.36 + 0.08 * ready + 0.06 * pop - 0.15 * join;
    const dir = u < 0.45 || u > 0.93 ? 1 : -1;
    const look = key(u, [[0, 1], [0.34, 1], [0.38, 0], [0.54, 0], [0.57, -1], [0.9, -1], [0.95, 1]]);
    for (const s of [A, B]) {
      const x = X + s.side * gap, y = 0.33 * air + 0.16 * pop + 0.04 * ready;
      const q = 0.14 * min(1, crouch) - 0.1 * air + 0.16 * snap - 0.02 * sin(TAU * u * 8) * join;
      s.g.position.set(x, 0, 0);
      s.b.position.set(0, 0.57 * (1 - q) + 0.04 + y + 0.08 * q, 0); s.b.scale.set(1 + 0.5 * q * (1 - join), 1 - q, 1);
      s.b.rotation.z = -0.09 * look * air + s.side * 0.12 * ready;
      for (const f of s.feet) { const foot = [f.k * 0.11, 0.06 + y * 1.05, 0.06]; place(f.leg, [f.k * 0.11, s.b.position.y - 0.36 * (1 - q), 0.04], foot); f.foot.position.set(...foot); }
      const content = S(0.43, 0.46, u) * (1 - S(0.51, 0.53, u));
      s.e.shut(max(content, bump(u, 0.92, 0.95)));
      s.e.q.position.set(0.075 * (join > 0.5 ? -s.side : look), 0, 0.085);
      s.mouth.scale.set(1 + content * 0.3, 1 + 1.4 * content + 1.2 * air, 1);
    }
  } };
}
sketch('buddy-pair-kernel-mm', buddies, 1.08, 0.7, 0, 7);

// The low-water sweeper: asleep until the floor fills up.
function sweeper() {
  const { G, R } = stage(0.3);
  const W = grp(R), b = grp(W); W.scale.setScalar(1.2);
  ball(b, '#7fa8d8', 0.55, 0, 0.42, 0, 1, 1.05, 1); add(b, new THREE.CylinderGeometry(0.57, 0.57, 0.14, 24), '#4c6690', 0, 0.4, 0);
  const lampMat = ball(b, '#3a4a6a', 0.14, 0, 1.06, 0); lampMat.material = lampMat.material.clone(); rod(b, '#4c6690', [0, 0.94, 0], [0, 1.02, 0], 0.08);
  const eyes = [-1, 1].map((s) => eye(b, s * 0.19, 0.64, 0.5, 0.11, 0, 1));
  const lids = [-1, 1].map((s) => bx(b, INK, 0.17, 0.028, 0.02, s * 0.19, 0.63, 0.615));
  const skirt = grp(W, 0, 0.36, 0); const bristles = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * TAU, o = grp(skirt, cos(a) * 0.5, 0, sin(a) * 0.5); o.rotation.y = -a; const q = grp(o); rod(q, i % 2 ? '#e8b84a' : '#c98f2a', [0, 0, 0], [0.19, -0.33, 0], 0.065, 0.045); return { q, a }; });
  const crumbs = [[-1.1, 0.25], [-0.88, -0.2], [-0.76, 0.55], [0.8, 0.45], [0.95, -0.15], [1.14, 0.2], [-1.24, -0.1], [1.26, -0.05]].map(([x, z], i) => ({ x, z, i, o: free(bx(R, ['#ff6a8a', '#8ee04a', '#fff0b0'][i % 3], 0.17, 0.17, 0.17, 0, 0, 0)) }));
  const path = (u) => key(u, [[0, 0], [0.34, 0], [0.44, -0.48], [0.62, 0.5], [0.72, -0.2], [0.8, 0], [1, 0]]);
  // each crumb is taken at the moment the skirt's edge reaches it
  for (const c of crumbs) { let t = 0.36; while (Math.hypot(path(t) - c.x, c.z) > 0.9) { t += 0.002; if (t > 0.76) throw new Error('the sweeper never reaches crumb ' + c.i); } c.when = t; }
  const AMBER = new THREE.Color('#ffb21e'), DIM = new THREE.Color('#3a4a6a');
  return { G, tick(u) {
    const wake = env(u, 0.24, 0.31, 0.82, 0.9), amber = env(u, 0.22, 0.27, 0.82, 0.9);
    const x = path(u);
    const sweeping = env(u, 0.33, 0.37, 0.76, 0.8), wag = sin(TAU * u * 24) * sweeping;
    W.position.set(x, 0, 0);
    b.position.y = -0.1 * (1 - wake) + 0.018 * sin(TAU * u * 4) * (1 - wake) + 0.05 * Math.abs(wag);
    b.scale.set(1 + 0.04 * (1 - wake), 1 - 0.04 * (1 - wake) + 0.1 * bump(u, 0.27, 0.34), 1);
    b.rotation.z = 0.13 * wag; b.rotation.y = 0.2 * wag;
    skirt.position.y = 0.36 - 0.02 * (1 - wake); skirt.rotation.y = 0.35 * wag;
    for (const br of bristles) br.q.rotation.z = 0.18 * (1 - wake) - 0.02 + 0.22 * sweeping * sin(TAU * u * 24 + br.a * 2);
    lampMat.material.color.copy(DIM).lerp(AMBER, amber); lampMat.scale.setScalar(1 + 0.45 * amber + 0.25 * bump(u, 0.24, 0.3));
    const shut = 1 - wake;
    eyes.forEach((e) => size(e.e, S(0.05, 0.4, wake))); eyes.forEach((e) => e.shut(max(shut, bump(u, 0.56, 0.59))));
    lids.forEach((l) => size(l, 1 - S(0.1, 0.4, wake)));
    for (const c of crumbs) {
      const start = 0.012 + c.i * 0.018, fall = min(1, max(0, (u - start) / 0.065)), land = start + 0.065;
      const take = S(c.when, c.when + 0.07, u);
      // dropped from above, gathering speed, one small bounce; later dragged along the floor, gone only once under the dome
      c.o.position.set(L(c.x, x, take), L(1.52, 0.086, fall * fall) + 0.13 * hop(u, land, land + 0.03), L(c.z, 0, take));
      c.o.rotation.set(0, c.i + 2 * take, 2.5 * (1 - fall) * (c.i % 2 ? 1 : -1));
      size(c.o, S(start, start + 0.008, u) * (1 - S(0.75, 1, take)));
    }
  } };
}
sketch('night-sweeper-kernel-mm', sweeper, 1.15, 0.72, 0, 8);

// ==================== block layer ====================

// The four that are one, without the swinging crate: one die pops like a bubble and grows back.
function parity() {
  const { G, R } = stage(0.5);
  const Q = grp(R, 0, 0.98, 0), s = 0.5, d = 0.36, dy = 0.42;
  const PIPS = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 6: [[-1, 1.1], [1, 1.1], [-1, 0], [1, 0], [-1, -1.1], [1, -1.1]] };
  const cube = (n, body, dot) => { const o = free(grp(Q)); bx(o, body, s, s, s, 0, 0, 0); const pips = PIPS[n].map(([x, y]) => ball(o, dot, n === 6 ? 0.064 : 0.082, x * 0.145, y * 0.145, s / 2 + 0.005, 1, 1, 0.5)); return { o, pips }; };
  const C = [cube(2, '#f4f8ff', '#20305e'), cube(3, '#f4f8ff', '#20305e'), cube(1, '#f4f8ff', '#20305e'), cube(6, '#8ff0ff', '#c2187a')];
  const AT = [[-d, dy], [d, dy], [-d, -dy], [d, -dy]];
  const drops = Array.from({ length: 10 }, (_, i) => ({ o: free(ball(R, '#cfefff', 0.07, 0, 0, 0)), a: i / 10 * TAU }));
  return { G, tick(u) {
    const hit = 0.34;
    const lean = env(u, 0.4, 0.5, 0.72, 0.82), turn = env(u, 0.36, 0.46, 0.72, 0.82);
    Q.position.set(0.24 * sin(TAU * u), 0.98 + 0.08 * sin(u * TAU * 3), 0); Q.rotation.z = 0.06 * sin(u * TAU * 2) + 0.14 * bump(u, hit, 0.46);
    Q.rotation.y = 0.12 * sin(TAU * u * 2);
    const gone = S(hit - 0.005, hit + 0.02, u) * (1 - S(0.52, 0.68, u));
    const swell = S(0.2, hit, u) * (1 - S(hit, hit + 0.02, u));
    C.forEach((c, i) => {
      const [x, y] = AT[i], ph = TAU * (u * 5 + i * 0.27), near = i === 1 ? 0 : 0.14 * lean;
      c.o.position.set(x * (1 - near) - 0.07 * (i !== 1) * bump(u, hit, 0.46) + 0.02 * cos(ph), y * (1 - near) + 0.045 * sin(ph), 0);
      c.o.rotation.set(i !== 1 && y < 0 ? -0.3 * turn : 0, i !== 1 && x < 0 ? 0.45 * turn : 0, 0.07 * sin(ph) + (i !== 1 ? -0.22 * lean * (i === 3 ? -0.6 : 1) : 0));
      c.o.scale.setScalar(1 + 0.12 * bump(u, 0.62 + 0.02 * i, 0.74 + 0.02 * i));
    });
    size(C[1].o, (1 - gone) * (1 + 0.34 * swell + 0.18 * bump(u, 0.66, 0.76)));
    C[1].o.rotation.z += 0.09 * sin(TAU * u * 40) * swell;
    C[1].pips.forEach((p, k) => size(p, u < 0.5 ? 1 : S(0.66 + k * 0.035, 0.7 + k * 0.035, u)));
    const t = S(hit, hit + 0.13, u), show = S(hit, hit + 0.015, u) * (1 - S(hit + 0.06, hit + 0.13, u));
    for (const b of drops) { size(b.o, show); b.o.position.set(Q.position.x + d + cos(b.a) * (0.2 + 0.55 * t), Q.position.y + dy + sin(b.a) * (0.2 + 0.55 * t) - 0.25 * t * t, 0.15); }
  } };
}
sketch('blk-parity-kernel-block--simple', parity, 1.15, 0.98, 0, 7);

// The open chest, without stamp, bell, hatch or floor: proud, drops it, picks it up.
function chest() {
  const { G, R } = stage(0.4);
  const B = grp(R), STEEL = '#8fd6ea', w = 0.5, y0 = 0.5, y1 = 1.3, dz = 0.3;
  const C = grp(B);
  for (const x of [-w, w]) for (const z of [-dz, dz]) { rod(C, STEEL, [x, y0, z], [x, y1, z], 0.05); ball(C, STEEL, 0.07, x, y1, z); }
  for (const z of [-dz, dz]) rod(C, STEEL, [-w, y1, z], [w, y1, z], 0.05); for (const x of [-w, w]) { rod(C, STEEL, [x, y1, -dz], [x, y1, dz], 0.05); for (const z of [-dz, dz]) ball(C, STEEL, 0.07, x, y0, z); } // open underneath: nothing for the crate to pass through
  const eyes = [-1, 1].map((s) => eye(C, s * 0.17, y1 + 0.09, dz, 0.14, 0.2, 1));
  const legs = [-1, 1].flatMap((i) => [-1, 1].map((j) => ({ i, j, leg: link(R, STEEL, 0.055), foot: ball(R, STEEL, 0.095, 0, 0, 0, 1.3, 0.6, 1.2) })));
  const crate = free(grp(R)); bx(crate, '#ffd05a', 0.4, 0.4, 0.4, 0, 0, 0); bx(crate, '#a5701e', 0.42, 0.08, 0.42, 0, 0, 0);
  return { G, tick(u) {
    // proud (.0-.2), the crate slips out (.23), looks down (.3-.46), squats over it (.5-.66), stands again (.7-.84), proud
    const squat = env(u, 0.48, 0.6, 0.68, 0.82);
    const proud = max(1 - S(0.19, 0.23, u), S(0.82, 0.9, u)), look = env(u, 0.28, 0.34, 0.5, 0.58);
    const rise = -0.38 * squat + 0.08 * proud + 0.012 * sin(u * TAU * 8) * (1 - squat) + 0.12 * bump(u, 0.22, 0.3);
    B.position.y = rise; B.scale.set(1 + 0.05 * proud, 1 + 0.04 * proud, 1);
    C.rotation.z = -0.06 * look * sin(TAU * u * 9) * 0.6;
    C.rotation.x = 0.22 * look; C.position.z = -0.2 * look;
    for (const l of legs) { const hip = [l.i * w * 0.9, y0 + rise, l.j * dz * 0.85 - 0.02 * look], foot = [l.i * (w + 0.1 + 0.18 * squat), 0.06, l.j * (dz + 0.08 + 0.1 * squat)]; place(l.leg, hip, foot); l.foot.position.set(...foot); }
    const inside = y0 + rise + 0.23;
    let y;
    if (u < 0.23) y = inside;
    else if (u < 0.62) { const fall = S(0.23, 0.3, u); y = L(inside, 0.2, fall * fall) + 0.14 * bump(u, 0.3, 0.36) + 0.04 * bump(u, 0.36, 0.39); }
    else y = L(0.2, inside, S(0.64, 0.7, u));
    crate.position.set(0, y, 0); crate.rotation.z = 0.12 * bump(u, 0.3, 0.37);
    eyes.forEach((e) => { e.q.position.set(0.02, -0.085 * look, 0.085 - 0.02 * look); e.shut(max(0.75 * env(u, 0.02, 0.06, 0.16, 0.2), 0.75 * env(u, 0.86, 0.9, 0.98, 1), bump(u, 0.4, 0.44))); e.e.scale.x = 1 + 0.2 * bump(u, 0.24, 0.34); });
  } };
}
sketch('blk-flush-kernel-block--simple', chest, 1.15, 0.8, 0, 8);

// The reel on two legs, without glass, well or crate: three casts, nothing, and it sits down.
function reel() {
  const { G, R } = stage(0.3);
  const B = grp(R, -0.5, 0, 0), body = grp(B), drum = grp(body);
  for (const z of [-0.16, 0.16]) add(drum, new THREE.CylinderGeometry(0.47, 0.47, 0.09, 24), '#ff8a5a', 0, 0, z).rotation.x = PI / 2;
  add(drum, new THREE.CylinderGeometry(0.3, 0.3, 0.3, 18), '#f3e3b5', 0, 0, 0).rotation.x = PI / 2;
  for (let i = 0; i < 4; i++) bx(drum, '#7a2e22', 0.86, 0.07, 0.02, 0, 0, 0.215).rotation.z = i * PI / 4;
  ball(drum, '#ffd84a', 0.11, 0, 0, 0.22); rod(drum, '#ffd84a', [0.24, 0.24, 0.22], [0.24, 0.24, 0.36], 0.06);
  const eyes = [-1, 1].map((s) => eye(body, 0.05 + s * 0.17, 0.52, 0.14, 0.15, 0.7, 0.8));
  const legs = [-1, 1].map((k) => ({ k, leg: link(B, '#b9c0cd', 0.07), foot: ball(B, '#b9c0cd', 0.13, 0, 0, 0, 1.4, 0.55, 1.2) }));
  const arm = link(B, '#9fd8e8', 0.07, 0.035), tipB = ball(B, '#9fd8e8', 0.07, 0, 0, 0), line = free(link(R, '#ffffff', 0.02));
  const hook = free(grp(R)); add(hook, new THREE.TorusGeometry(0.1, 0.032, 6, 16, PI * 1.5), '#ffd84a', 0, -0.1, 0).rotation.z = PI; ball(hook, '#ff3355', 0.08, 0, 0.04, 0);
  return { G, tick(u) {
    const T = [0.02, 0.27, 0.52];
    let out = 0, back = 0, fwd = 0, tap = 0;
    for (const t of T) { out += env(u, t + 0.05, t + 0.1, t + 0.19, t + 0.24); back += bump(u, t, t + 0.07); fwd += bump(u, t + 0.05, t + 0.12); tap += env(u, t + 0.11, t + 0.13, t + 0.17, t + 0.19); }
    const sit = env(u, 0.76, 0.83, 0.93, 1.0);
    const by = 0.82 - 0.3 * sit + 0.04 * hop(u, 0.95, 1) + 0.012 * sin(u * TAU * 8);
    body.position.set(0, by, 0); body.rotation.z = 0.2 * back - 0.16 * fwd + 0.2 * sit;
    drum.rotation.z = -out * 7;
    for (const l of legs) {
      const tapping = l.k > 0 ? tap * Math.abs(sin(TAU * u * 36)) : 0;
      const foot = [L(l.k * 0.34, 0.62, sit), 0.07 + 0.13 * tapping, L(l.k * 0.18, l.k * 0.34, sit)];
      place(l.leg, [l.k * 0.2 * (1 - sit), by - 0.34, l.k * 0.1], foot); l.foot.position.set(...foot); l.foot.rotation.z = 0.4 * tapping + 0.6 * sit;
    }
    const a = key(u, [[0, 0.6], [0.05, 1.9], [0.11, 0.5], [0.22, 0.75], [0.25, 0.6], [0.3, 1.9], [0.36, 0.5], [0.47, 0.75], [0.5, 0.6], [0.55, 1.9], [0.61, 0.5], [0.72, 0.75], [0.83, 0.05], [0.93, 0.05], [1, 0.6]]) - body.rotation.z * 0.3;
    const root = [0.3, by + 0.22, 0], tip = [root[0] + 1.15 * cos(a), root[1] + 1.15 * sin(a), 0];
    place(arm, root, tip); tipB.position.set(...tip);
    const dangle = 0.3 + 0.1 * sit;
    const hx = L(tip[0] + 0.05 * sin(TAU * u * 10), 1.62, min(1, out)) - 0.5 * back;
    const hy = L(tip[1] - dangle, 0.24, min(1, out)) + 0.4 * fwd * (1 - out);
    hook.position.set(B.position.x + hx, max(0.24, hy), 0); place(line, [B.position.x + tip[0], tip[1], 0], [hook.position.x, hook.position.y + 0.06, 0]);
    eyes.forEach((e) => { e.q.position.set(0.075, -0.05 * min(1, out) - 0.04 * sit, 0.075); e.shut(max(bump(u, 0.22, 0.25), bump(u, 0.47, 0.5), 0.6 * sit)); });
  } };
}
sketch('blk-retry-kernel-block--simple', reel, 1.3, 0.98, 0, 9);

// The mirrored pair: two copies walking in step; one stops to sit, then hurries to copy the other again.
function ducks() {
  const { G, R } = stage(0.25);
  const make = () => {
    const g = free(grp(R)), b = grp(g), T = '#2fd0c0', T2 = '#1b9a98';
    ball(b, T, 0.34, 0, 0, 0, 1.25, 0.95, 1); ball(b, T, 0.14, -0.4, 0.1, 0, 1.3, 0.8, 0.8); for (const s of [-1, 1]) ball(b, T2, 0.2, -0.05, 0.02, s * 0.28, 1.3, 0.75, 0.45);
    const h = grp(b, 0.28, 0.36, 0); ball(h, T, 0.23, 0, 0, 0); rod(b, T, [0.2, 0.08, 0], [0.28, 0.3, 0], 0.14, 0.13); ball(h, '#ffb21e', 0.12, 0.24, -0.05, 0, 1.4, 0.55, 1.1);
    const eyes = [-1, 1].map((s) => eye(h, 0.11, 0.06, s * 0.18, 0.08, 0.7, s));
    const feet = [-1, 1].map((k) => ({ k, leg: link(g, '#ffb21e', 0.045), foot: ball(g, '#ffb21e', 0.11, 0, 0, 0, 1.35, 0.4, 1) }));
    return { g, b, h, eyes, feet };
  };
  const A = make(), B = make();
  const RAD = 0.27, LAPS = 2;
  const pose = (d, cx, u) => {
    const a = TAU * u * LAPS, dist = a * RAD;
    d.g.position.set(cx + RAD * sin(a), 0, RAD * cos(a)); d.g.rotation.y = a;
    const st = dist / 0.26;
    d.b.position.y = 0.52 + 0.04 * Math.abs(sin(PI * st * 2)); d.b.rotation.x = 0.17 * sin(TAU * st); d.b.rotation.z = 0.04 * sin(TAU * st * 2); d.b.scale.y = 1;
    d.h.position.x = 0.28 + 0.05 * sin(TAU * st * 2); d.h.rotation.set(0, 0, 0);
    for (const f of d.feet) { const t = tread(dist, 0.26, f.k > 0 ? 0 : 0.5); f.at = [t.x, 0.045 + 0.11 * t.y, f.k * 0.17]; }
  };
  const legs = (d) => { for (const f of d.feet) { place(f.leg, [0, d.b.position.y - 0.22, f.k * 0.14], f.at); f.foot.position.set(f.at[0] + 0.05, f.at[1], f.at[2]); } };
  // the second duck's own clock: it dawdles to a stop, sits, then runs until it is back in step
  const N = 1000, slow = (u) => env(u, 0.24, 0.29, 0.53, 0.56), rush = (u) => env(u, 0.56, 0.6, 0.69, 0.74);
  let lost = 0, made = 0; for (let i = 0; i < N; i++) { lost += slow((i + 0.5) / N); made += rush((i + 0.5) / N); }
  const T = [0]; for (let i = 0; i < N; i++) { const v = (i + 0.5) / N; T.push(T[i] + (1 - slow(v) + (lost / made) * rush(v)) / N); }
  const clock = (u) => { const x = u * N, i = min(N - 1, floor(x)); return L(T[i], T[i + 1], x - i); };
  const CA = -0.66, CB = 0.68;
  return { G, tick(u) {
    pose(A, CA, u); pose(B, CB, clock(u));
    const sit = env(u, 0.28, 0.33, 0.51, 0.55), dream = env(u, 0.32, 0.37, 0.45, 0.48), seen = env(u, 0.47, 0.5, 0.57, 0.62), run = rush(u);
    B.b.position.y += -0.2 * sit + 0.22 * hop(u, 0.5, 0.56); B.b.rotation.x *= 1 - sit; B.b.scale.y = 1 - 0.14 * bump(u, 0.31, 0.36);
    B.b.rotation.z += -0.22 * run; // leaning into the dash
    // sitting with its head in the air, looking the wrong way; then it sees the other has gone on
    B.h.rotation.y = -1.25 * dream + 0.55 * seen; B.h.rotation.z = 0.3 * dream;
    for (const f of B.feet) f.at = L3(f.at, [0.3, 0.045, f.k * 0.2], sit);
    legs(A); legs(B);
    A.eyes.forEach((e) => e.shut(max(bump(u, 0.1, 0.13), bump(u, 0.86, 0.89))));
    B.eyes.forEach((e) => { e.shut(max(bump(u, 0.1, 0.13), bump(u, 0.86, 0.89), 0.85 * dream)); e.e.scale.setScalar(1 + 0.55 * seen); e.e.scale.y *= 1 - 0.88 * max(bump(u, 0.1, 0.13), bump(u, 0.86, 0.89), 0.85 * dream); });
  } };
}
sketch('mirror-ducks-kernel-block', ducks, 1.22, 0.66, 0, 8);

// ==================== scheduler ====================

// The polite screens, without the passage.
function screens() {
  const { G, R } = stage(0.42);
  R.rotation.order = 'YXZ'; R.rotation.x = 0.28;
  const LANE = 0.36;
  const make = (c, c2, c3) => { // the middle leaf is darker, so the fold shows
    const g = free(grp(R)), top = grp(g); g.scale.setScalar(1.35);
    const panels = [0, 1, 2].map((n) => { const p = grp(top), leaf = n === 1 ? c3 : c; bx(p, leaf, 0.27, 0.6, 0.05, 0, 0, 0); bx(p, c2, 0.16, 0.26, 0.06, 0, -0.14, 0); add(p, new THREE.CylinderGeometry(0.135, 0.135, 0.052, 16), leaf, 0, 0.3, 0).rotation.x = PI / 2; return p; });
    const hinges = [0, 1, 2, 3].map(() => ({ post: link(top, '#f3e3b5', 0.028), foot: ball(g, '#f3e3b5', 0.07, 0, 0, 0, 1.1, 0.75, 1) }));
    const eyes = [-1, 1].map((s) => { const e = grp(top, s * 0.12, 0.2, 0.17); ball(e, '#ffffff', 0.12, 0, 0, 0, 1, 1.1, 0.5); const p = ball(e, INK, 0.062, 0, 0, 0.058); return { e, p, s }; });
    return { g, top, panels, hinges, eyes };
  };
  const A = make('#ff9a2e', '#ffd07a', '#c25f10'), B = make('#8f4fe0', '#c9a0ff', '#5a2a9c');
  const sweat = [0, 1, 2, 3].map(() => free(ball(R, '#9fe0ff', 0.08, 0, 0, 0, 0.8, 1.4, 0.8)));
  const pose = (s, x, z, o) => {
    const { fold, walk, u, sit, face, shut } = o;
    s.g.position.set(x, 0, z);
    const w = 0.27, ang = [fold, -fold, fold], P = [[0, 0]];
    for (const a of ang) { const [px, pz] = P[P.length - 1]; P.push([px + w * cos(a), pz + w * sin(a)]); }
    const ox = (P[0][0] + P[3][0]) / 2, oz = (P[0][1] + P[3][1]) / 2;
    const lift = (i) => max(0, sin(TAU * u * 30 + i * PI)) * 0.09 * walk, tall = 1 - 0.12 * sit;
    s.top.scale.y = tall; s.top.position.y = 0.38 - 0.11 * sit + 0.4 * (lift(0) + lift(1)) + 0.008 * sin(TAU * u * 11);
    s.panels.forEach((p, i) => { p.position.set((P[i][0] + P[i + 1][0]) / 2 - ox, 0, (P[i][1] + P[i + 1][1]) / 2 - oz); p.rotation.y = -ang[i]; });
    s.hinges.forEach((h, i) => { const hx = P[i][0] - ox, hz = P[i][1] - oz; place(h.post, [hx, -0.3, hz], [hx, 0.3, hz]); h.foot.position.set(hx, 0.05 + lift(i), hz + (i === 0 || i === 3 ? 0.2 * sit : 0)); h.foot.scale.set(1.1 + 0.7 * sit, 0.75 + 0.3 * sit, 1 + 0.6 * sit); });
    s.eyes.forEach((e) => { e.e.position.set(e.s * 0.125 + face * 0.07, 0.17, 0.18); e.e.scale.y = shut; e.p.position.set(face * 0.05, -0.01, 0.058); });
  };
  // one half: they meet, mirror each other three times, one sits, the other goes by; then both walk on and turn back
  const lanes = [[0, -1], [0.2, -1], [0.27, 1], [0.33, 1], [0.39, -1], [0.43, -1], [0.48, 1], [0.51, 1], [0.55, -1], [0.58, -1]];
  const hops = [[0.2, 0.27], [0.33, 0.39], [0.43, 0.48], [0.51, 0.55]];
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = u * 2 - half;
    const P = half ? B : A, Q = half ? A : B; // P passes and Q waits; they swap places, so next time they swap parts
    const lane = key(h, lanes);
    const jump = hops.reduce((s, [p, q]) => s + hop(h, p, q), 0);
    const sit = S(0.6, 0.66, h) * (1 - S(0.86, 0.92, h));
    const aside = S(0.66, 0.73, h) * (1 - S(0.88, 0.96, h));
    const px = key(h, [[0, -0.62], [0.04, -0.62], [0.18, -0.47], [0.72, -0.47], [0.88, 0.62], [1, 0.62]]);
    const qx = key(h, [[0, 0.62], [0.04, 0.62], [0.18, 0.47], [0.89, 0.47], [0.99, -0.62], [1, -0.62]]);
    const walkIn = env(h, 0.02, 0.05, 0.16, 0.19);
    const turn = S(0.91, 1.0, h); // faces swing round after passing, ready for the next meeting
    pose(P, px, lane * LANE + 2 * LANE * aside, { fold: 0.55 + 0.25 * jump, walk: walkIn + jump + env(h, 0.72, 0.74, 0.86, 0.89) + bump(h, 0.66, 0.73), u, sit: 0, face: L(1, -1, turn), shut: 1 - 0.85 * bump(h, 0.62, 0.645) });
    pose(Q, qx, lane * LANE, { fold: 0.55 + 0.25 * jump, walk: walkIn + jump + env(h, 0.89, 0.91, 0.97, 0.99), u, sit, face: L(-1, 1, turn), shut: max(0.14, 1 - 0.8 * env(h, 0.63, 0.67, 0.72, 0.76)) });
    sweat.forEach((w, i) => { const right = i % 2 ? 1 : -1, k = frac(u * 34 + i * 0.29); w.position.set(right * (0.72 + 0.18 * k), 1.02 + 0.2 * sin(PI * k) - 0.15 * k, lane * LANE + (i > 1 ? 0.15 : -0.1)); size(w, env(h, 0.36, 0.42, 0.58, 0.63) * sin(PI * k)); });
  } };
}
sketch('sch-livelock-kernel-sched--simple', screens, 1.04, 0.6, 0, 10);

// The long sofa, without the door: big, with eyes; it steps aside and the one cube zips past.
function sofa() {
  const { G, R } = stage(0);
  const S0 = free(grp(R)), P = '#9c3f86', P2 = '#c45aa8', W = '#e6c079';
  const body = grp(S0);
  bx(body, P, 0.98, 0.2, 0.52, 0, 0.34, 0); bx(body, P, 0.98, 0.46, 0.14, 0, 0.62, -0.19);
  for (const x of [-0.235, 0.235]) bx(body, P2, 0.44, 0.13, 0.4, x, 0.49, 0.05);
  for (const k of [-1, 1]) { const a = grp(body, k * 0.49, 0.42, 0); bx(a, P, 0.16, 0.26, 0.56, 0, 0.02, 0); add(a, new THREE.CylinderGeometry(0.12, 0.12, 0.58, 14), P2, k * 0.02, 0.17, 0).rotation.x = PI / 2; }
  const eyes = [-1, 1].map((k) => eye(body, k * 0.19, 0.92, -0.17, 0.15, 0, 1));
  const lids = eyes.map((e, i) => bx(body, P2, 0.29, 0.1, 0.29, (i ? 1 : -1) * 0.19, 1.05, -0.17));
  const legs = []; [-0.42, -0.14, 0.14, 0.42].forEach((x, i) => [-0.2, 0.2].forEach((z, j) => legs.push({ x, z, ph: (i + j) % 2 ? 0.5 : 0, leg: link(S0, W, 0.05), foot: ball(S0, W, 0.075, 0, 0, 0, 1.2, 0.7, 1.1) })));
  const cube = free(grp(R)), b = grp(cube); bx(b, '#ffd21e', 0.32, 0.32, 0.32, 0, 0, 0);
  const ce = [-1, 1].map((k) => eye(b, k * 0.08, 0.04, 0.17, 0.065, 0, 1));
  rod(b, '#e8eef8', [0, 0.14, 0], [0, 0.25, 0], 0.028); const kk = grp(b, 0, 0.27, 0); for (const k of [-1, 1]) add(kk, new THREE.TorusGeometry(0.07, 0.026, 6, 12), '#e8eef8', k * 0.085, 0, 0);
  const C = 0.98;
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = u * 2 - half, dir = half ? -1 : 1;
    // inch, inch; notice; step back out of the way; the cube zips past; step forward again
    const x = key(h, [[0, -0.2], [0.06, -0.2], [0.22, -0.07], [0.3, -0.07], [0.46, 0.08], [0.86, 0.08], [0.97, 0.2], [1, 0.2]]) * dir;
    const side = env(h, 0.56, 0.68, 0.85, 0.95), sz = -0.55 * side;
    const walk = env(h, 0.05, 0.09, 0.19, 0.23) + env(h, 0.29, 0.33, 0.43, 0.47) + bump(h, 0.55, 0.69) + bump(h, 0.84, 0.97);
    body.position.set(x, 0.035 * walk * Math.abs(sin(TAU * u * 30)) + 0.008 * sin(TAU * u * 10), sz);
    for (const l of legs) { const f = tread(x * dir + 0.2 + side * 0.3, 0.26, l.ph), hx = x + l.x, w = min(1, walk); const foot = [hx + f.x * dir * w, 0.053 + 0.1 * f.y * w, l.z + sz]; place(l.leg, [hx, 0.3 + body.position.y, l.z + sz], foot); l.foot.position.set(...foot); }
    const go = S(0.74, 0.85, h), fast = sin(PI * go), ready = bump(h, 0.69, 0.76);
    const imp = env(h, 0.06, 0.14, 0.52, 0.6), bounce = Math.abs(sin(TAU * h * 6)) * 0.24 * imp;
    cube.position.set(L(-C * dir, C * dir, go) - 0.06 * ready * dir, 0.17 + bounce + 0.04 * fast, 0.08 + 0.24 * fast);
    b.scale.set(1 + 0.6 * fast + 0.15 * ready, 1 - 0.3 * fast - 0.22 * ready - 0.12 * max(0, 1 - bounce * 14) * imp, 1);
    b.rotation.z = -dir * 0.28 * fast;
    kk.rotation.y = TAU * u * 10;
    ce.forEach((e) => { e.q.position.set(0.028 * dir, 0, 0.038); e.shut(max(bump(h, 0.93, 0.96), 0.3 * ready)); });
    // the sofa: half asleep, then it sees who is behind it, wide awake, and watches it go by
    const seen = env(h, 0.47, 0.53, 0.86, 0.93);
    const gaze = key(h, [[0, -1], [0.07, 1], [0.47, 1], [0.53, -1], [0.76, -1], [0.83, 1], [1, 1]]) * dir;
    const look = gaze;
    eyes.forEach((e) => { e.q.position.set(0.07 * look, 0, 0.09); e.shut(bump(h, 0.36, 0.39)); e.e.scale.x = 1 + 0.12 * seen; });
    lids.forEach((l, i) => { const k = 1 - seen; l.position.y = 1.075 - 0.075 * k; size(l, S(0, 0.4, k)); });
  } };
}
sketch('sch-sofa-kernel-sched--simple', sofa, 1.0, 0.62, 0, 9);

// The stuck pair, without the clock and hatch: one dozes off and lets go.
function tongs() {
  const { G, R } = stage(0.35);
  const make = (dir, col, col2) => {
    const g = free(grp(R));
    const legs = [-1, 1].map((k) => ({ k, leg: link(g, col, 0.08), foot: ball(g, col2, 0.11, 0, 0, 0, 1.3, 0.7, 1.1) }));
    const piv = grp(g); add(piv, new THREE.CylinderGeometry(0.23, 0.23, 0.2, 20), col2).rotation.x = PI / 2;
    const white = ball(piv, PALE, 0.17, 0, 0, 0.09, 1, 1, 0.5), pup = ball(piv, INK, 0.085, 0, 0, 0.19, 1, 1, 0.5), lid = bx(piv, INK, 0.24, 0.035, 0.04, 0, 0, 0.19);
    const arms = [0, 1].map(() => ({ a: link(g, col, 0.08), b: link(g, col, 0.07), el: ball(g, col, 0.1, 0, 0, 0), claw: [-1, 1].map((k) => ({ k, p: link(g, col2, 0.045), q: link(g, col2, 0.04) })), wrist: ball(g, col2, 0.09, 0, 0, 0) }));
    return { g, dir, legs, piv, pup, white, lid, arms };
  };
  const A = make(1, '#ff7a3a', '#ffc08a'), B = make(-1, '#35b6ff', '#a5e2ff');
  const red = free(ball(R, '#ff3355', 0.18, 0, 0, 0)), gold = free(ball(R, '#ffe23a', 0.18, 0, 0, 0));
  const pose = (T, x, y, lean, hands, grips, look, sleep, sag) => {
    const P = [x + lean * T.dir * -1, 0.68 + y - sag, 0];
    T.piv.position.set(...P); T.piv.rotation.z = -T.dir * 0.0 + (sleep ? 0.3 * sleep * T.dir * -1 : 0);
    for (const l of T.legs) { const foot = [x + l.k * (0.27 + sag * 0.5), 0.07 + max(0, y), l.k * 0.08]; place(l.leg, [P[0] - l.k * 0.06, P[1], P[2]], foot); l.foot.position.set(...foot); }
    T.pup.position.set(look[0] * 0.08, look[1] * 0.08, 0.18);
    T.white.scale.y = max(0.08, 1 - sleep); T.pup.scale.y = max(0.05, 1 - 1.3 * sleep); size(T.lid, S(0.4, 1, sleep));
    T.arms.forEach((arm, i) => {
      const H = hands[i], z = (i ? -0.04 : 0.1) * T.dir + 0.06;
      const e = [(P[0] + H[0]) / 2 - T.dir * 0.12 * (i ? 0.3 : 1), (P[1] + H[1]) / 2 + (i ? 0.3 : -0.06), z];
      const d = [H[0] - e[0], H[1] - e[1]], n = Math.hypot(...d) || 1, ux = d[0] / n, uy = d[1] / n;
      const Wr = [H[0] - ux * 0.22, H[1] - uy * 0.22, z];
      place(arm.a, P, e); arm.el.position.set(...e); place(arm.b, e, Wr); arm.wrist.position.set(...Wr);
      for (const c of arm.claw) { const open = L(0.29, 0.2, grips[i]); const mm = [H[0] - ux * 0.08 - uy * c.k * open, H[1] - uy * 0.08 + ux * c.k * open, z]; const t = [H[0] + ux * 0.13 - uy * c.k * open * 0.55, H[1] + uy * 0.13 + ux * c.k * open * 0.55, z]; place(c.p, Wr, mm); place(c.q, mm, t); }
    });
  };
  return { G, tick(u) {
    const x = key(u, [[0, 1.05], [0.06, 1.05], [0.18, 0.78], [0.9, 0.78], [0.99, 1.05], [1, 1.05]]);
    const reach = S(0.16, 0.25, u) * (1 - S(0.84, 0.91, u)), pull = env(u, 0.27, 0.34, 0.6, 0.65);
    const strain = pull * (1 - S(0.4, 0.46, u)) * sin(TAU * u * 28) * 0.03, frozen = env(u, 0.4, 0.46, 0.6, 0.65);
    const doze = env(u, 0.48, 0.6, 0.77, 0.8);
    const win = env(u, 0.64, 0.69, 0.75, 0.8);
    const lean = 0.17 * pull + strain;
    const breathe = 0.02 * sin(TAU * u * 6) * (1 - frozen);
    const walk = env(u, 0.06, 0.08, 0.16, 0.19) + env(u, 0.9, 0.92, 0.97, 0.99);
    const step = 0.08 * walk * Math.abs(sin(TAU * u * 22));
    const redAt = [L(-x + 0.3, -0.02, reach), L(1.5, 1.45, reach) + breathe + step, 0.12];
    const goldAt = [L(x - 0.3, 0.02, reach), L(1.5, 0.82, reach) + breathe + step, 0.12];
    const r2 = L3(redAt, [-0.55, 1.78 + 0.07 * sin(TAU * u * 18), 0.12], win), g2 = L3(goldAt, [-0.05, 1.55 + 0.07 * sin(TAU * u * 18 + 2), 0.12], win);
    red.position.set(...r2); gold.position.set(...g2);
    const jolt = bump(u, 0.77, 0.83);
    const aLow = L3([-x + 0.35, 0.85 + breathe, 0.12], [g2[0] - 0.12, g2[1], 0.12], reach);
    pose(A, -x, step, lean, [r2, aLow], [1, env(u, 0.24, 0.27, 0.86, 0.9)], u < 0.25 ? [1, 0] : [1, key(u, [[0.25, 0], [0.42, 0.2], [0.55, -0.3], [0.66, 0.8], [0.76, 0.8], [0.84, 0], [1, 0]])], 0, 0);
    const letGo = S(0.56, 0.62, u), rk = reach * (1 - letGo);
    const bLow = L3([x - 0.35, 0.85 + breathe - 0.3 * doze, 0.12], [r2[0] + 0.12, r2[1], 0.12], rk);
    const bHold = L3([goldAt[0], goldAt[1], 0.12], [x - 0.34, 0.62, 0.12], letGo * (1 - S(0.79, 0.86, u)));
    pose(B, x, step + 0.14 * jolt, lean * (1 - doze), [bLow, bHold], [env(u, 0.24, 0.27, 0.57, 0.6), 1 - env(u, 0.56, 0.6, 0.84, 0.87)], [-1, 0], doze, 0.16 * doze + 0.012 * sin(TAU * u * 14) * doze);
  } };
}
sketch('sch-tongs-kernel-sched--simple', tongs, 1.3, 1.02, 0, 9);

// The three-legged fair walker: the leg that is furthest behind goes next.
function tripod() {
  const { G, R } = stage(-0.2);
  const drum = grp(R);
  add(drum, new THREE.CylinderGeometry(0.42, 0.42, 0.5, 24), '#f4f6ff', 0, 0, 0);
  for (const y of [-0.26, 0.26]) add(drum, new THREE.CylinderGeometry(0.45, 0.45, 0.08, 24), '#8fa0c8', 0, y, 0);
  const eyes = [eye(drum, 0.34, 0.03, 0.27, 0.19, 0.75, 0.65)];
  const legs = [['#ff4a5a', 0.56, 0], ['#ffc81e', 0, 1 / 3], ['#2fb8ff', -0.56, 2 / 3]].map(([c, z, ph]) => ({ z, ph, a: link(R, c, 0.07), b: link(R, c, 0.06), k: ball(R, c, 0.095, 0, 0, 0), f: ball(R, c, 0.14, 0, 0, 0, 1.4, 0.55, 1.1) }));
  const STR = 0.62;
  return { G, tick(u) {
    const x = key(u, [[0, -0.62], [0.05, -0.62], [0.43, 0.62], [0.55, 0.62], [0.93, -0.62], [1, -0.62]]);
    const dist = key(u, [[0, 0], [0.05, 0], [0.43, 1.24], [0.55, 1.24], [0.93, 2.48], [1, 2.48]]);
    const way = u < 0.49 ? 1 : -1;
    const walk = env(u, 0.04, 0.09, 0.4, 0.45) + env(u, 0.54, 0.59, 0.9, 0.95);
    let lean = 0, lift = 0;
    const F = legs.map((l) => { const t = tread(dist, STR, l.ph, 2 / 3); const fx = x + way * t.x * walk, fy = 0.08 + 0.34 * t.y * walk; lean += t.y * walk * l.z; lift += t.y * walk; return [fx, fy, l.z]; });
    const even = env(u, 0.43, 0.46, 0.52, 0.55) + env(u, 0.93, 0.96, 0.99, 1);
    drum.position.set(x, 1.15 - 0.1 * lift + 0.015 * sin(TAU * u * 6) + 0.07 * bump(u, 0.46, 0.52), 0);
    drum.rotation.x = -0.3 * lean; drum.rotation.z = -0.1 * way * lift + 0.06 * even * sin(TAU * u * 30);
    legs.forEach((l, i) => { const f = F[i], hip = [x, drum.position.y - 0.27, l.z * 0.45], knee = [(hip[0] + f[0]) / 2 - 0.16 * way * walk, (hip[1] + f[1]) / 2 + 0.06, (hip[2] + f[2]) / 2 + l.z * 0.15]; place(l.a, hip, knee); place(l.b, knee, f); l.k.position.set(...knee); l.f.position.set(...f); });
    eyes[0].q.position.set(0.09, -0.11 * even, 0.08); eyes[0].shut(max(bump(u, 0.2, 0.23), bump(u, 0.7, 0.73)));
    eyes[0].e.position.x = 0.34;
  } };
}
sketch('furthest-behind-kernel-sched', tripod, 1.15, 0.72, 0, 8);

// The four-hop robin: four hops, wind, four hops.
function robin() {
  const { G, R } = stage(0.2);
  const B = grp(R), b = grp(B);
  ball(b, '#8a5a3c', 0.42, 0, 0, 0, 1.08, 1, 1); ball(b, '#ff6a3a', 0.34, 0.16, -0.05, 0, 1, 1, 1.02);
  const h = grp(b, 0.22, 0.36, 0); ball(h, '#8a5a3c', 0.27, 0, 0, 0); ball(h, '#ff6a3a', 0.19, 0.11, -0.08, 0);
  add(h, new THREE.ConeGeometry(0.09, 0.22, 10), '#ffcc2a', 0.34, -0.02, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(h, 0.14, 0.06, s * 0.21, 0.09, 0.7, s));
  const wings = [-1, 1].map((s) => { const w = grp(b, -0.02, 0.06, s * 0.4); ball(w, '#5e3a28', 0.22, -0.12, -0.06, 0, 1.35, 0.7, 0.35); return { w, s }; });
  const tail = grp(b, -0.38, 0.06, 0); bx(tail, '#5e3a28', 0.4, 0.08, 0.24, -0.17, 0.08, 0).rotation.z = -0.45;
  const k = grp(b, -0.14, 0.38, 0); rod(k, '#d8dee8', [0, -0.03, 0], [-0.04, 0.2, 0], 0.045); const wing = grp(k, -0.05, 0.29, 0); for (const s of [-1, 1]) add(wing, new THREE.TorusGeometry(0.11, 0.04, 8, 18), '#d8dee8', s * 0.13, 0, 0);
  const legs = [-1, 1].map((s) => ({ s, leg: link(B, '#ffb21e', 0.035), foot: ball(B, '#ffb21e', 0.09, 0, 0, 0, 1.5, 0.45, 1) }));
  const RAD = 0.56;
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = u * 2 - half;
    let step = half * 4, air = 0, crouch = 0;
    for (let i = 0; i < 4; i++) { const t = 0.03 + i * 0.14; step += S(t, t + 0.095, v); air += hop(v, t, t + 0.095); crouch += bump(v, t - 0.035, t + 0.012) + bump(v, t + 0.085, t + 0.13); }
    const a = TAU * step / 8 - 0.6;
    B.position.set(RAD * sin(a), 0, RAD * cos(a)); B.rotation.y = a;
    const wind = env(v, 0.63, 0.67, 0.93, 0.97);
    const y = 0.34 * air;
    b.position.y = 0.66 + y - 0.1 * min(1, crouch) - 0.06 * wind; b.rotation.z = 0.16 * air - 0.06 * min(1, crouch);
    b.scale.set(1 + 0.05 * min(1, crouch), 1 - 0.07 * min(1, crouch), 1);
    h.position.y = 0.36 - 0.04 * min(1, crouch); h.rotation.z = -0.25 * wind; h.rotation.y = 0.5 * wind * sin(PI * S(0.66, 0.96, v));
    for (const w of wings) w.w.rotation.x = -w.s * (0.95 * air);
    tail.rotation.z = -0.25 * min(1, crouch) + 0.2 * air + 0.04 * sin(TAU * u * 12);
    // wound by four clicks, then it spins down as the next hops go
    let turn = half * TAU * 2; for (let i = 0; i < 4; i++) turn += (TAU / 2) * S(0.66 + i * 0.07, 0.695 + i * 0.07, v);
    wing.rotation.y = turn; k.scale.setScalar(1 + 0.2 * wind);
    for (const l of legs) { const foot = [0.04 - 0.06 * air, 0.045 + y * 1.05, l.s * 0.17]; place(l.leg, [0, b.position.y - 0.3, l.s * 0.14], foot); l.foot.position.set(foot[0] + 0.05, foot[1], foot[2]); }
    eyes.forEach((e) => e.shut(max(0.85 * wind, bump(v, 0.585, 0.615))));
  } };
}
sketch('round-robin-kernel-sched', robin, 1.15, 0.9, 0, 8);

// ==================== interrupts ====================

// The bookmark face, without caller or blank: away mid-blink, a hop aside, and it finishes the blink.
function mosaic() {
  const { G, R } = stage();
  const s = 0.38, g = 0.41, FX = 0.3, FY = 1.0, PX = -0.6;
  const COL = ['#ff5fa2', '#ff5fa2', '#ff5fa2', '#35d6c0', '#ffd23a', '#35d6c0', '#1c1f33', '#7fc8ff', '#1c1f33'];
  const HOME = [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]].map(([c, r]) => [FX + c * g, FY + r * g, 0]);
  const cubes = COL.map((c, i) => { const o = free(grp(R)); bx(o, c, s, s, s, 0, 0, 0); const e = i === 6 || i === 8; const white = e ? ball(o, '#ffffff', 0.095, 0, -0.01, s / 2 + 0.01, 1, 1, 0.5) : null, pup = e ? ball(o, INK, 0.045, 0, -0.01, s / 2 + 0.05, 1, 1, 0.6) : null; const lid = e ? bx(o, '#7fc8ff', s + 0.02, 0.22, 0.09, 0, 0.14, s / 2 + 0.045) : null; return { o, lid, pup, i }; });
  return { G, tick(u) {
    const blink = key(u, [[0, 0], [0.08, 0], [0.14, 0.55], [0.82, 0.55], [0.88, 1.08], [0.95, 0], [1, 0]]);
    const aside = env(u, 0.45, 0.5, 0.55, 0.6);
    cubes.forEach((c, i) => {
      const go = S(0.16 + i * 0.022, 0.24 + i * 0.022, u), back = S(0.62 + (8 - i) * 0.022, 0.7 + (8 - i) * 0.022, u);
      const k = go * (1 - back);
      const lag = i * 0.004;
      const hopY = 0.14 * (hop(u, 0.45 + lag, 0.51 + lag) + hop(u, 0.54 + lag, 0.6 + lag));
      const h = HOME[i], slot = [PX - 0.45 * (S(0.45 + lag, 0.51 + lag, u) - S(0.54 + lag, 0.6 + lag, u)), 0.19 + i * 0.232 + hopY, 0];
      const p = L3(h, slot, k); p[1] += (i < 3 ? 0.2 : 0.1) * sin(PI * k);
      p[1] += 0.016 * sin(TAU * u * 6) * (1 - k); p[2] += 0.25 * sin(PI * k) * (i % 2 ? 0.4 : 1);
      c.o.position.set(...p); c.o.scale.set(L(1, 0.9, k), L(1, 0.61, k), 1);
      if (c.lid) { c.pup.position.x = 0.04 * sin(TAU * u * 2) * (1 - env(u, 0.1, 0.16, 0.8, 0.9)); const d = max(0.05, blink * 1.7); c.lid.scale.y = d; c.lid.position.y = s / 2 - 0.11 * d; size(c.pup, 1 - S(0.7, 1.05, blink)); c.lid.visible = blink > 0.04; }
    });
  } };
}
sketch('arch-mosaic-kernel-arch--simple', mosaic, 1.38, 1.18, 0, 8);

// The ear trumpet: hums along, claps its shutter to while something knocks, then opens and listens.
function ear() {
  const { G, R } = stage(0.5);
  const BR = '#e8b04a', BR2 = '#a9741f', AX = new THREE.Vector3(0.74, 0.02, 0.67).normalize();
  const HX = -0.3, HY = 1.14, HZ = -0.2;
  const head = grp(R, HX, HY, HZ);
  const H = grp(head); H.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), AX);
  const cone = add(H, new THREE.CylinderGeometry(0.62, 0.12, 0.86, 28, 1, true), BR, 0.3, 0, 0); cone.rotation.z = -PI / 2;
  add(H, new THREE.TorusGeometry(0.62, 0.055, 8, 32), BR2, 0.73, 0, 0).rotation.y = PI / 2;
  add(H, new THREE.CylinderGeometry(0.02, 0.4, 0.48, 20), '#5a3c10', 0.19, 0, 0).rotation.z = PI / 2;
  ball(H, BR2, 0.17, -0.13, 0, 0); tube(H, BR2, [[-0.16, 0, 0], [-0.35, -0.02, 0], [-0.43, 0.15, 0], [-0.34, 0.28, 0]], 0.07); ball(H, BR2, 0.11, -0.33, 0.29, 0);
  const lid = grp(H, 0.77, 0.64, 0); add(lid, new THREE.CylinderGeometry(0.65, 0.65, 0.08, 28), '#e0443a', 0, -0.64, 0).rotation.z = PI / 2; bx(lid, '#ffffff', 0.05, 0.2, 0.9, 0.05, -0.64, 0);
  ball(H, BR2, 0.09, 0.76, 0.66, 0);
  const tri = [[0.45, 0.32], [-0.43, 0.24], [-0.02, -0.48]].map(([x, z]) => ({ x, z, leg: link(R, '#b9c0cd', 0.055), foot: ball(R, '#b9c0cd', 0.1, 0, 0, 0, 1.2, 0.6, 1.2) }));
  const hub = ball(R, '#b9c0cd', 0.15, 0, 0, 0), stem = link(R, '#b9c0cd', 0.08);
  const marks = [0, 1, 2].map((i) => { const g = free(grp(R)); for (let k = 0; k < 7; k++) { const a = k * TAU / 7 + i * 0.5; rod(g, '#ffffff', [cos(a) * 0.14, sin(a) * 0.14, 0], [cos(a) * 0.32, sin(a) * 0.32, 0], 0.032); } return g; });
  const KNOCK = [0.37, 0.49, 0.61];
  return { G, tick(u) {
    const shut = key(u, [[0, 0], [0.24, 0], [0.27, -0.06], [0.31, 1.04], [0.33, 1], [0.69, 1], [0.72, 1.03], [0.78, -0.08], [0.81, 0], [1, 0]]);
    lid.rotation.z = 2.2 * (1 - shut);
    const flinch = KNOCK.reduce((s, t) => s + bump(u, t - 0.012, t + 0.06), 0);
    const hum = 1 - env(u, 0.22, 0.28, 0.78, 0.84), listen = env(u, 0.79, 0.85, 0.93, 0.99);
    const beat = sin(TAU * u * 10) * hum * (1 - listen);
    head.position.set(HX - AX.x * (0.14 * flinch - 0.04 * listen), HY + 0.06 * Math.abs(beat) - 0.04 * flinch, HZ - AX.z * (0.14 * flinch - 0.04 * listen));
    head.rotation.set(0, 0.28 * beat + 0.3 * listen * sin(PI * S(0.8, 0.98, u) * 2), 0.14 * beat - 0.06 * flinch - 0.16 * listen);
    head.scale.setScalar(1 + 0.1 * listen);
    const hp = [HX - 0.05 + 0.08 * beat, 0.56, HZ]; hub.position.set(...hp);
    tri.forEach((t, i) => { const tap = i === 0 ? max(0, sin(TAU * u * 20)) * hum * (1 - listen) : 0; const foot = [HX + t.x, 0.06 + 0.13 * tap, HZ + t.z]; place(t.leg, hp, foot); t.foot.position.set(...foot); });
    place(stem, hp, [head.position.x, head.position.y - 0.14, head.position.z]);
    const front = new THREE.Vector3(0.85, 0, 0).applyQuaternion(H.quaternion).add(head.position);
    marks.forEach((m_, i) => { const t = KNOCK[i]; m_.position.set(front.x + 0.14, front.y + [0.3, -0.22, 0.04][i], front.z + 0.18); size(m_, bump(u, t - 0.025, t + 0.07) * 1.15); });
  } };
}
sketch('arch-shutter-kernel-arch--simple', ear, 1.52, 1.3, 0, 8);

// The flip sign, without the camera: caught mid-flip it is half of each number.
function sign() {
  const { G, R } = stage(0.3);
  const FONT = { '1': ['0110', '0010', '0010', '0010', '0010', '0111'], '2': ['1110', '0001', '0001', '0110', '1000', '1111'], '7': ['1111', '0001', '0010', '0010', '0100', '0100'], '4': ['1001', '1001', '1111', '0001', '0001', '0001'] };
  const halfDigit = (p, n, top, c, z = 0.03) => { const g = grp(p, 0, 0, z), u = 0.1; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) if (FONT[n][r + (top ? 0 : 3)][k] === '1') bx(g, c, u, u, 0.02, (k - 1.5) * u, top ? (2.5 - r) * u : -(r + 0.5) * u, 0); return g; };
  const B = grp(R), h = 0.36, w = 0.54, BOARD = '#232838', WHITE = '#fff6dc';
  const frame = grp(B, 0, 1.14, 0);
  bx(frame, '#35d6c0', 1.28, 0.09, 0.2, 0, h + 0.06, 0); bx(frame, '#35d6c0', 1.28, 0.09, 0.2, 0, -h - 0.06, 0); for (const x of [-0.6, 0, 0.6]) bx(frame, '#35d6c0', 0.09, 0.8, 0.2, x, 0, 0);
  const cols = [-0.3, 0.3].map((x, i) => {
    const c = grp(frame, x, 0, 0), sides = [['1', '2'], ['7', '4']][i];
    const up = sides.map((n) => { const g = grp(c); bx(g, BOARD, w - 0.03, h - 0.02, 0.03, 0, h / 2, 0); halfDigit(g, n, true, WHITE); return g; });
    const dn = sides.map((n) => { const g = grp(c); bx(g, BOARD, w - 0.03, h - 0.02, 0.03, 0, -h / 2, 0); halfDigit(g, n, false, WHITE); return g; });
    const flap = grp(c, 0, 0, 0.06); bx(flap, '#3a415a', w - 0.03, h - 0.02, 0.025, 0, h / 2, 0);
    const front = sides.map((n) => halfDigit(flap, n, true, WHITE, 0.022)), rear = sides.map((n) => { const g = grp(flap); g.rotation.x = PI; halfDigit(g, n, false, WHITE, 0.022); return g; });
    return { up, dn, flap, front, rear, i };
  });
  const eyes = [-1, 1].map((s) => eye(frame, s * 0.22, h + 0.23, 0.02, 0.135, 0.15, 1));
  const posts = [-0.36, 0.36].map((x, i) => ({ x, i, a: link(B, '#b9c0cd', 0.06), b: link(B, '#b9c0cd', 0.06), k: ball(B, '#35d6c0', 0.1, 0, 0, 0), f: ball(B, '#b9c0cd', 0.13, 0, 0, 0, 1.4, 0.5, 1.3) }));
  return { G, tick(u) {
    // 17 flips to 24 and sticks halfway while it is looked at; later 24 flips back, unwatched and clean
    const f1 = key(u, [[0, 0], [0.24, 0], [0.3, 0.5], [0.54, 0.5], [0.6, 1], [1, 1]]);
    const f2 = S(0.86, 0.96, u);
    const prog = u < 0.75 ? f1 : f2, from = u < 0.75 ? 0 : 1, to = 1 - from;
    for (const c of cols) {
      const k = min(1, max(0, prog));
      const moving = k > 0.001 && k < 0.999;
      const shownUp = k > 0.001 ? to : from, shownDn = k < 0.999 ? from : to;
      c.up.forEach((g, n) => (g.visible = n === shownUp)); c.dn.forEach((g, n) => (g.visible = n === shownDn));
      // while it is stuck the turning card draws in, so that the two halves behind it read
      c.flap.visible = moving; c.flap.rotation.x = PI * k; c.flap.scale.y = 1 - 0.88 * env(u, 0.28, 0.33, 0.51, 0.56);
      c.front.forEach((g, n) => (g.visible = n === from && k < 0.5)); c.rear.forEach((g, n) => (g.visible = n === to && k >= 0.5));
    }
    const x = key(u, [[0, -0.34], [0.03, -0.34], [0.22, 0.34], [0.66, 0.34], [0.86, -0.34], [1, -0.34]]);
    const walk = env(u, 0.02, 0.05, 0.19, 0.23) + env(u, 0.65, 0.68, 0.83, 0.87);
    const caught = env(u, 0.3, 0.33, 0.46, 0.5), shake = env(u, 0.48, 0.5, 0.55, 0.58) * sin(TAU * u * 40);
    B.position.x = x;
    frame.position.set(0.07 * shake, 1.14 + 0.05 * walk * Math.abs(sin(TAU * u * 12)) - 0.06 * caught + 0.01 * sin(TAU * u * 7), 0);
    frame.rotation.z = 0.06 * walk * sin(TAU * u * 12) + 0.08 * shake; frame.rotation.y = -0.22 * caught;
    for (const p of posts) { const f = tread(x + 0.34, 0.3, p.i * 0.5), ft = [p.x + f.x * walk, 0.07 + 0.11 * f.y * walk, 0], top = [p.x + 0.07 * shake, frame.position.y - h - 0.09, 0], knee = [p.x * 1.3 + (ft[0] - p.x) * 0.5, 0.4 - 0.03 * caught, 0.05]; place(p.a, top, knee); place(p.b, knee, ft); p.k.position.set(...knee); p.f.position.set(...ft); }
    eyes.forEach((e) => { e.e.scale.setScalar(1 + 0.35 * caught); e.q.position.set(0.012, 0, 0.085); e.e.scale.y *= 1 - 0.85 * max(bump(u, 0.62, 0.66), bump(u, 0.12, 0.15)); });
  } };
}
sketch('arch-sign-kernel-arch--simple', sign, 1.2, 0.85, 0, 8);

// The quick-then-slow beetle: a dash for the spark, a long stroll home.
function beetle() {
  const { G, R } = stage(0.2, -0.07);
  const B = grp(R), b = grp(B), BK = '#26243a';
  ball(b, BK, 0.36, -0.05, 0, 0, 1.35, 0.6, 1); ball(b, '#ff3b30', 0.35, -0.1, 0.07, 0, 1.3, 0.8, 1.02); bx(b, BK, 0.72, 0.03, 0.035, -0.12, 0.345, 0);
  const h = grp(b, 0.44, 0.03, 0); ball(h, BK, 0.23, 0, 0, 0);
  const eyes = [-1, 1].map((s) => eye(h, 0.11, 0.09, s * 0.17, 0.095, 0.8, s * 0.7));
  const feel = [-1, 1].map((s) => { const f = grp(h, 0.08, 0.17, s * 0.09); tube(f, '#8a86b0', [[0, 0, 0], [0.14, 0.28, s * 0.07], [0.42, 0.34, s * 0.16]], 0.032); ball(f, '#ffcf3a', 0.065, 0.42, 0.34, s * 0.16); return { f, s }; });
  const legs = [-1, 1].flatMap((s) => [0.26, -0.04, -0.34].map((x, i) => ({ s, x, ph: (i + (s > 0 ? 1 : 0)) % 2 ? 0.5 : 0, a: link(B, '#6a668c', 0.04), bb: link(B, '#6a668c', 0.033), f: ball(B, '#6a668c', 0.05, 0, 0, 0) })));
  const spark = free(grp(R)); ball(spark, '#fff36a', 0.15, 0, 0, 0); for (let i = 0; i < 4; i++) { const a = i * PI / 4; rod(spark, '#ffb21e', [-cos(a) * 0.26, -sin(a) * 0.26, 0], [cos(a) * 0.26, sin(a) * 0.26, 0], 0.028); }
  const HOME = -0.3, HIT = 0.14;
  return { G, tick(u) {
    const x = key(u, [[0, HOME], [0.18, HOME], [0.205, HOME - 0.07], [0.25, HIT], [0.33, HIT], [0.68, HOME], [1, HOME]]);
    const dist = key(u, [[0, 0], [0.2, 0], [0.25, 0.44], [0.34, 0.44], [0.66, 0.88], [0.9, 0.88], [0.96, 1.18], [1, 1.18]]);
    const yaw = key(u, [[0, 0], [0.29, 0], [0.37, PI], [0.66, PI], [0.73, 0], [1, 0]]);
    const walk = env(u, 0.2, 0.21, 0.24, 0.26) + env(u, 0.29, 0.32, 0.65, 0.69) + env(u, 0.66, 0.68, 0.72, 0.74);
    const nib = env(u, 0.72, 0.76, 0.93, 0.96), chew = nib * max(0, sin(TAU * u * 30));
    B.position.set(x, 0, 0); B.rotation.y = yaw;
    const dash = env(u, 0.195, 0.215, 0.24, 0.27);
    b.position.y = 0.43 + 0.02 * sin(TAU * u * 9) - 0.07 * bump(u, 0.17, 0.21) + 0.03 * walk * Math.abs(sin(TAU * u * 20));
    b.scale.x = 1 + 0.22 * dash; b.rotation.z = -0.08 * dash + 0.06 * bump(u, 0.25, 0.3) + 0.12 * nib;
    h.rotation.z = -0.55 * bump(u, 0.235, 0.29) - 0.22 * nib - 0.12 * chew;
    for (const l of legs) { const t = tread(dist, dash > 0.4 ? 0.34 : 0.26, l.ph, 0.55), foot = [l.x * 1.25 + t.x * min(1, walk), 0.05 + 0.13 * t.y * min(1, walk), l.s * 0.54], hip = [l.x * 0.8, b.position.y - 0.1, l.s * 0.24], knee = [(hip[0] + foot[0]) / 2, b.position.y + 0.06, l.s * 0.48]; place(l.a, hip, knee); place(l.bb, knee, foot); l.f.position.set(...foot); }
    for (const f of feel) { f.f.rotation.z = 0.12 * sin(TAU * u * 4 + f.s) + 0.4 * env(u, 0.1, 0.15, 0.19, 0.22) - 0.25 * dash + 0.25 * nib * sin(TAU * u * 6); }
    // the spark drops in, is snatched, carried home in the jaws and eaten
    const fall = S(0.06, 0.18, u), held = S(0.245, 0.27, u), eaten = S(0.74, 0.93, u);
    const jaw = [x + 0.76 * cos(yaw), b.position.y - 0.08 + 0.06 * nib, -0.76 * sin(yaw)];
    const loose_ = [HIT + 0.76, L(1.45, 0.3, fall * fall) + 0.14 * bump(u, 0.18, 0.215), 0];
    spark.position.set(...L3(loose_, jaw, held));
    spark.rotation.z = u * TAU * 3;
    size(spark, S(0.06, 0.1, u) * (1 - eaten) * (0.85 + 0.15 * sin(TAU * u * 24)));
    eyes.forEach((e) => e.shut(max(0.8 * nib, bump(u, 0.02, 0.05))));
  } };
}
sketch('two-step-beetle-kernel-arch', beetle, 1.22, 0.65, 0, 8);
