// Set f6: drivers, bus fabric and extended page tables, cut down to one beat each. Bodies from d8, e10 and e6. x is screen right in a stage, z toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { bang, cross, tick as tickSign, pop as popAt, show } from '../lib/signs.js';
const PI = Math.PI, CY = '#55ffff', CY2 = '#1f9db0', MG = '#ff55ff', MG2 = '#a8309e', WH = '#f4f6ff', GR = '#5a6277', DK = '#2b3044';
const L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const lin = (t, a, b) => min(1, max(0, (t - a) / (b - a)));
const wrap = (v, lo, w) => ((v - lo) % w + w) % w + lo;
/** eyelid: 1 open, shutting for 0.3 s round each time */
const blink = (t, ...at) => 1 - 0.88 * max(0, ...at.map((a) => 1 - Math.abs(t - a) / 0.15));
/** key frames [[t, value], ...], eased between neighbours */
const keys = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], t)); return K[K.length - 1][1]; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const own = (o) => { o.material = o.material.clone(); return o; };
const free = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.03; };
const C1 = new THREE.Color(), C2 = new THREE.Color(), mix = (o, a, b, k) => o.material.color.copy(C1.set(a)).lerp(C2.set(b), k);
const stage = () => { const Root = new THREE.Group(), G = grp(Root); G.rotation.y = 0.55; return { Root, G }; };
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0, 1, 1, 0.7); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.5, 1, 1, 0.7); return { e, look(dx, dy, open = 1) { q.position.set(dx * r * 0.5, dy * r * 0.5, r * 0.5); e.scale.y = open; } }; };
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 28), c, x, y, z); o.rotation.x = PI / 2; return o; };
const shape = (p, c, pts, depth, x = 0, y = 0, z = 0) => add(p, new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false }), c, x, y, z);
/** a symbol's holder in a stage: turned to the viewer */
const sg = (p, x, y, z) => { const g = free(grp(p, x, y, z)); g.rotation.x = -0.32; return g; };
// one square of floor: a dark socket that stays, and the tile lying in it
const SOCK = '#1b2036', TILE = '#7f8fc4';
function square(p, w, dp = w, c = TILE) { const g = free(grp(p)); bx(g, SOCK, w, 0.05, dp, 0, 0.025, 0); const lid = grp(g), top = own(bx(lid, c, w * 0.9, 0.08, dp * 0.9, 0, 0.07, 0)); return { g, lid, top }; }

// ---- the moth taped into the logbook: it flaps and tugs, the tape holds, it gives you a look
function moth() {
  const { Root, G } = stage(), SEC = 2.8;
  const BR = '#c99a45', BR2 = '#8a6428', PB = '#ecd9a6', PAGE = '#cdd8f2', INKB = '#3b4a8c';
  const K = grp(G, 0, 0.03, 0.35); K.rotation.x = -0.42; // the page leans back on a stand
  bx(K, '#7b2f3c', 2.12, 1.74, 0.08, 0, 0.87, -0.06); bx(K, PAGE, 2.0, 1.62, 0.06, 0.02, 0.87, 0.0);
  rod(K, GR, [0, 1.2, -0.08], [0, 0.42, -1.0], 0.05);
  for (let i = 0; i < 6; i++) { const y = 0.22 + i * 0.26, r = add(K, new THREE.TorusGeometry(0.085, 0.024, 6, 16), '#c7cede', -0.99, y, 0.0); r.rotation.x = PI / 2; }
  for (let i = 0; i < 6; i++) bx(K, '#93a8dc', 1.74, 0.018, 0.01, 0.06, 0.2 + i * 0.22, 0.034);
  // the date at the top of the page, 9/9, and a line of writing at the foot
  for (const x of [-0.8, -0.5]) { add(K, new THREE.TorusGeometry(0.058, 0.021, 6, 18), INKB, x, 1.54, 0.04); tube(K, INKB, [[x + 0.058, 1.55, 0.04], [x + 0.055, 1.46, 0.04], [x + 0.0, 1.39, 0.04]], 0.021); }
  rod(K, INKB, [-0.7, 1.38, 0.04], [-0.6, 1.61, 0.04], 0.02);
  tube(K, INKB, Array.from({ length: 19 }, (_, i) => [-0.8 + i * 0.05, 0.2 + (i % 2 ? 0.04 : -0.025), 0.04]), 0.017);
  const body = grp(K), CYY = 0.8, basis = new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0));
  const still = grp(K, 0.14, CYY, 0.05); still.quaternion.setFromRotationMatrix(basis);
  const flat = (p, c, s, pts, y) => { const o = shape(p, c, pts.map(([x, z]) => [s * x, z]), 0.035, 0, y, 0); o.rotation.x = PI / 2; return o; };
  // the hind wings lie flat on the page, under the tape
  for (const s of [-1, 1]) flat(still, BR2, s, [[0, 0.02], [0.52, 0.02], [0.66, -0.26], [0.4, -0.5], [0.04, -0.3]], 0.05);
  const tilt = grp(body); tilt.quaternion.setFromRotationMatrix(basis);
  ball(tilt, BR, 0.19, 0, 0, -0.08, 0.95, 0.8, 1.95); ball(tilt, PB, 0.21, 0, 0.03, 0.29);
  const eyes = [-1, 1].map((s) => { const q = eye(tilt, s * 0.115, 0.2, 0.33, 0.105, WH); q.e.rotation.x = -PI / 2; return q; });
  for (const s of [-1, 1]) { tube(tilt, BR2, [[s * 0.07, 0.07, 0.42], [s * 0.15, 0.09, 0.6], [s * 0.3, 0.09, 0.7]], 0.028); for (const [x, z] of [[0.13, 0.56], [0.2, 0.64], [0.27, 0.69]]) rod(tilt, BR2, [s * (x - 0.07), 0.09, z + 0.035], [s * (x + 0.07), 0.09, z - 0.035], 0.022); }
  const wings = [-1, 1].map((s) => { const g = grp(tilt, s * 0.1, 0.05, 0.05); flat(g, BR, s, [[0, 0.2], [0.42, 0.44], [0.68, 0.36], [0.66, 0.08], [0.36, 0], [0, 0]], 0.02); ball(g, PB, 0.085, s * 0.46, 0.035, 0.22, 1.1, 0.25, 1.1); return { g, s }; });
  // the tape: a strip that goes up over the belly and down to the page on both sides
  const TW = 1.34, geo = new THREE.PlaneGeometry(TW, 0.25, 32, 1), tape = add(K, geo, '#fdfbe8', 0.14, 0.63, 0); tape.rotation.z = 0.07; tape.material = tape.material.clone(); tape.material.transparent = true; tape.material.opacity = 0.8;
  const P = geo.attributes.position;
  return { G: Root, tick(u) {
    const t = u * SEC, pull = env(t, 0.05, 0.3, 1.15, 1.4), flap = 0.5 - 0.5 * cos(TAU * u * 17);
    body.position.set(0.14 + 0.015 * pull * sin(TAU * u * 14), CYY + 0.055 * pull, 0.2 + 0.05 * pull); body.rotation.z = 0.09 * pull * sin(TAU * u * 7);
    wings.forEach(({ g, s }) => { g.rotation.z = s * (0.04 + pull * flap * 1.3 + 0.1 * bump(t, 1.4, 1.9)); });
    for (let i = 0; i < P.count; i++) { const x = Math.abs(P.getX(i)); P.setZ(i, L(0.4 + 0.05 * pull, 0.125, S(0.13, 0.4, x)) - 0.075 * S(0.5, 0.66, x)); } P.needsUpdate = true; geo.computeVertexNormals();
    eyes.forEach((e, i) => e.look(0, L(-0.1, 0.8, pull), blink(t, 2.05) * (1 - 0.3 * env(t, 1.35, 1.6, 2.55, 2.8))));
  } };
}
sketch('relay-moth-drivers--quick', moth, 1.06, 0.83, 0, 2.8);

// ---- the washing machine with one short side: it bangs about, a doorstop slides under the short leg and lifts it level, and all is calm
function washer() {
  const { Root, G } = stage(), SEC = 3.2, HIP = 0.38, LONG = 0.42, GAP = 0.27, SLOPE = 0.4;
  const B = grp(G, -HIP - 0.42, 0, 0), D = 0.66, X = HIP; // B turns on the bottom of the long feet
  bx(B, WH, 1.0, 1.0, D, X, LONG + 0.5, 0); bx(B, CY2, 1.05, 0.07, D + 0.05, X, LONG + 1.02, 0);
  bx(B, '#c9d0e4', 0.92, 0.17, 0.02, X, LONG + 0.89, D / 2 + 0.005); bx(B, WH, 0.3, 0.1, 0.03, X - 0.27, LONG + 0.89, D / 2 + 0.015); const knob = grp(B, X + 0.3, LONG + 0.89, D / 2 + 0.02); disc(knob, CY2, 0.066, 0.06, 0, 0, 0.02); bx(knob, WH, 0.02, 0.06, 0.02, 0, 0.03, 0.055);
  const eyes = [-1, 1].map((s) => eye(B, X + s * 0.17, LONG + 0.68, D / 2 + 0.02, 0.105));
  const door = grp(B, X, LONG + 0.31, D / 2); add(door, new THREE.TorusGeometry(0.235, 0.045, 8, 30), CY2, 0, 0, 0.02); disc(door, '#1a2350', 0.23, 0.03, 0, 0, 0.005);
  const water = grp(door, 0, 0, 0.022); { const h = new THREE.Shape(); h.absarc(0, 0, 0.205, PI + 0.0, TAU, false); add(water, new THREE.ExtrudeGeometry(h, { depth: 0.012, bevelEnabled: false, curveSegments: 14 }), '#46b4ff'); }
  const sock = grp(door, 0, 0, 0.03); ball(sock, MG, 0.065, 0.1, 0, 0, 1.2, 0.8, 0.3); ball(sock, '#ffe14a', 0.05, -0.1, 0.02, 0, 1, 1, 0.3);
  const smiles = [-1, 1].map((k) => tube(B, INK, [[X + k * 0.17 - 0.085, LONG + 0.65, D / 2 + 0.05], [X + k * 0.17, LONG + 0.725, D / 2 + 0.05], [X + k * 0.17 + 0.085, LONG + 0.65, D / 2 + 0.05]], 0.022));
  const shorts = [-0.22, 0.22].map((z) => { rod(B, MG, [0, LONG + 0.02, z], [0, 0.07, z], 0.07); ball(B, CY, 0.1, 0, 0.065, z, 1.2, 0.65, 1.1); rod(B, MG, [2 * HIP, LONG + 0.02, z], [2 * HIP, GAP + 0.06, z], 0.07); return ball(B, CY, 0.1, 2 * HIP, GAP + 0.065, z, 1.2, 0.65, 1.1); });
  // a rubber doorstop: thin edge first
  const W = free(grp(G)); shape(W, '#ffc62e', [[-0.5, 0], [0.36, 0], [0.36, 0.86 * SLOPE]], 0.68, 0, 0, -0.34);
  // shake lines beside the top corners, only while it bangs about
  const shake = [-1, 1].map((k) => { const g = sg(G, 0, 0, 0.1); for (const i of [0, 1]) { const o = add(g, new THREE.TorusGeometry(0.17 + i * 0.13, 0.024, 6, 12, 1.3), '#ffe14a'); o.rotation.z = (k > 0 ? 0 : PI) - 0.65; } return { g, k }; });
  const a1 = link(G, MG, 0.055), a2 = link(G, MG, 0.055), elbow = ball(G, MG, 0.07, 0, 0, 0), hand = ball(G, MG, 0.095, 0, 0, 0);
  const LOW = -Math.asin(GAP / (2 * HIP));
  return { G: Root, tick(u) {
    const t = u * SEC, XF = B.position.x + 2 * HIP * 0.975, wx = XF + keys(t, [[0, 0.72], [0.84, 0.76], [1.2, -0.175], [2.6, -0.175], [2.84, 0.72], [3.2, 0.72]]);
    const bang_ = keys(t, [[0, 1], [0.15, -0.1], [0.3, 1], [0.45, -0.1], [0.6, 1], [0.72, 0.35], [0.84, 1], [2.86, 1], [3.03, -0.1], [3.2, 1]]), ramp = min(1, max(0, (XF - wx + 0.5) * SLOPE / GAP));
    const lean = min(bang_, 1 - ramp), th = -Math.asin(GAP / (2 * HIP)) * lean, calm = env(t, 1.0, 1.25, 2.55, 2.75);
    B.rotation.z = th; const c = cos(th), s = sin(th), at = (x, y, z) => [B.position.x + x * c - y * s, x * s + y * c, z];
    W.position.set(wx, 0, 0); shorts.forEach((o) => { o.rotation.z = ramp * Math.atan(SLOPE) - th; });
    const sh = at(X + 0.5, LONG + 0.45, 0.1), h = [wx + 0.42, 0.15, 0.1], k = [max(sh[0], h[0]) + 0.1, (sh[1] + h[1]) / 2 + 0.1, 0.14]; place(a1, sh, k); place(a2, k, h); elbow.position.set(...k); hand.position.set(...h);
    water.rotation.z = -th + 0.2 * sin(TAU * u * 10) * (1 - calm); sock.rotation.z = -TAU * keys(t, [[0, 0], [1.1, 1.6], [2.7, 2.1], [3.2, 3]]); knob.rotation.z = -TAU * u;
    const on = t < 2 ? 1 - S(0.86, 1.0, t) : S(2.8, 2.92, t); shake.forEach(({ g, k: d }) => { const p = at(X + d * 0.62, LONG + 0.98, 0); g.position.set(p[0], p[1], 0.1); show(g, on * (0.8 + 0.3 * lean)); });
    const glad = calm > 0.5; smiles.forEach((o) => { o.visible = glad; }); eyes.forEach(({ e, look }) => { e.visible = !glad; look(0.8, -0.7, 1.15 - 0.8 * S(0.2, 0.5, calm)); });
  } };
}
sketch('shim-bot-drivers--quick', washer, 1.14, 0.8, 0, 3.2);

// ---- the reel: one parcel arrives broken, so the copy on its head goes down the line
function reel() {
  const { Root, G } = stage(), SEC = 3.2, AX = -0.86, AY = 0.86, TW = -0.4, LY = 0.62, BXX = 1.12;
  const drum = grp(G), ax = grp(drum); ax.rotation.y = TW;
  disc(ax, '#cdd3e6', 0.47, 0.09, 0, 0, -0.25); disc(ax, '#2fb5b0', 0.33, 0.42, 0, 0, 0); for (const z of [-0.14, -0.05, 0.05, 0.14]) add(ax, new THREE.TorusGeometry(0.335, 0.026, 6, 32), '#8ff5e8', 0, 0, z); disc(ax, WH, 0.47, 0.09, 0, 0, 0.25);
  const eyes = [-0.16, 0.16].map((x) => { const g = grp(ax, x, 0.1, 0.3); ball(g, INK, 0.085, 0, 0, 0, 1, 1.25, 0.4); ball(g, '#ffffff', 0.03, 0.025, 0.045, 0.03, 1, 1, 0.5); return g; });
  const mouth = grp(ax, 0, -0.14, 0.305); tube(mouth, INK, [[-0.13, 0.04, 0], [0, -0.05, 0], [0.13, 0.04, 0]], 0.026);
  const legs = [-1, 1].map((s) => ({ s, r: link(G, MG, 0.065), f: ball(G, WH, 0.12, 0, 0, 0, 1.4, 0.65, 1) }));
  // the far end: a box on a post with a hole the parcels go into
  const E = free(grp(G, BXX, 0, 0)); rod(E, GR, [0.05, 0, 0], [0.05, 0.4, 0], 0.06); bx(E, GR, 0.4, 0.05, 0.4, 0.05, 0.025, 0); bx(E, CY2, 0.46, 0.5, 0.5, 0.05, LY, 0); bx(E, INK, 0.02, 0.4, 0.4, -0.185, LY, 0);
  const cord = free(grp(G)), line = link(cord, '#3fe0d0', 0.026);
  const parcel = () => { const g = free(grp(G)); const a = own(bx(g, MG, 0.34, 0.3, 0.3, 0, 0, 0)); bx(g, WH, 0.36, 0.07, 0.32, 0, 0, 0); bx(g, WH, 0.08, 0.32, 0.32, 0, 0, 0); return { g, a }; };
  const one = parcel(), two = parcel(), crack = grp(one.g, 0, 0, 0.165); for (const [a, b] of [[[0.05, 0.17], [-0.07, 0.04]], [[-0.07, 0.04], [0.07, -0.04]], [[0.07, -0.04], [-0.03, -0.17]]]) rod(crack, INK, [...a, 0], [...b, 0], 0.036);
  const h = sg(G, BXX, 1.2, 0.1), no = cross(h, '#ff5a52', 0.58), yes = tickSign(h, '#6fdc6a', 0.62);
  const S0 = AX + 0.52, STOP = BXX - 0.4, HEAD = 0.62;
  return { G: Root, tick(u) {
    const t = u * SEC, nod = bump(t, 0.72, 1.0), toss = bump(t, 0.92, 1.2), joy = bump(t, 1.95, 2.3), y = AY - 0.07 * nod + 0.05 * toss + 0.1 * joy + 0.012 * sin(TAU * u * 3);
    drum.position.set(AX, y, 0); drum.rotation.z = -0.1 * toss;
    legs.forEach(({ s, r, f }) => { const p = [AX + s * 0.2, 0.07 + 0.09 * joy, 0.05]; place(r, [AX + s * 0.16, y - 0.36, 0.02], p); f.position.set(p[0] + 0.03, p[1], p[2]); });
    place(line, [AX + 0.12, y - 0.28, 0], [BXX - 0.1, LY, 0]);
    const on = (k) => [L(S0, STOP, k), L(y - 0.27, LY, L(0.15, 0.95, k)), 0];
    // the first one comes off the reel, breaks at the far end and falls away
    const o1 = lin(t, 0.05, 0.6) ** 1.3, dr = lin(t, 0.72, 0.98), a = on(o1), f1 = dr * dr;
    one.g.position.set(a[0] - 0.12 * dr, L(a[1], 0.17, f1), 0.32 * S(0, 0.6, dr)); one.g.rotation.z = 0.5 * dr; size(one.g, S(0, 0.16, t) * (1 - S(1.1, 1.35, t)));
    const hurt = S(0.57, 0.63, t); mix(one.a, MG, '#6d5474', hurt); size(crack, hurt);
    // the copy: off the head, onto the line, into the box
    const hop = lin(t, 0.95, 1.28), k2 = lin(t, 1.24, 1.72), seat = [AX, y + HEAD, 0]; let q = seat; if (t < 2.2 && hop > 0) { q = L3(seat, on(0.12), S(0, 1, hop)); q[1] += 0.2 * sin(PI * hop); q[2] += 0.34 * sin(PI * hop); if (hop >= 1) { q = on(L(0.12, 1, k2)); q[0] += 0.42 * S(1.72, 1.92, t); q[1] = L(q[1], LY, S(1.7, 1.8, t)); } }
    two.g.position.set(...q); size(two.g, t < 2 ? 1 : S(2.3, 2.6, t) * (1 + 0.18 * bump(t, 2.4, 2.8))); if (t >= 1.95 && t < 2.3) two.g.visible = false;
    show(no, popAt(0.6, 1.2, t, 0.12)); show(yes, popAt(1.85, 2.95, t, 0.14));
    const oh = env(t, 0.6, 0.7, 1.15, 1.35); mouth.scale.y = 1 - 1.7 * oh; eyes.forEach((e) => { e.scale.y = (1 + 0.15 * oh) * blink(t, 2.75); });
  } };
}
sketch('replay-reel-bus-fabric--quick', reel, 1.3, 0.86, 0, 3.2);

// ---- the swift: a letter into every box it passes, never slowing down
function swift() {
  const { Root, G } = stage(), T = '#1d7d8a', T2 = '#12545e', SP = 1.9, YB = 1.8;
  const B = grp(G), bird = grp(B); bird.scale.setScalar(1.12);
  ball(bird, T, 0.25, 0, 0, 0, 1.6, 0.95, 0.9); ball(bird, T, 0.2, 0.33, 0.07, 0); ball(bird, WH, 0.16, 0.05, -0.1, 0.05, 1.8, 0.6, 0.9); ball(bird, MG, 0.13, 0.4, -0.03, 0.06, 1, 0.8, 1);
  const e = eye(bird, 0.4, 0.13, 0.165, 0.08, WH); add(bird, new THREE.ConeGeometry(0.06, 0.2, 8), '#ffd45c', 0.58, 0.05, 0).rotation.z = -PI / 2;
  for (const s of [-1, 1]) shape(bird, T2, [[-0.3, -0.03], [-0.86, s * 0.2], [-0.62, s * 0.03], [-0.3, 0.05]], 0.05, 0, 0, s * 0.04);
  const wings = [1, -1].map((s) => { const g = grp(bird, 0.03, 0.1, s * 0.16); const w = shape(g, T2, [[0.16, 0], [-0.02, s * 0.52], [-0.42, s * 0.92], [-0.62, s * 0.96], [-0.36, s * 0.55], [-0.2, 0]], 0.035); w.rotation.x = PI / 2; return { g, s }; });
  // a post bag under the belly, letters sticking out of the top
  const bag = grp(bird, 0, -0.54, 0.04); bx(bag, '#c4703a', 0.42, 0.26, 0.2, 0, 0, 0); bx(bag, '#8a4722', 0.44, 0.05, 0.22, 0, 0.11, 0); for (const x of [-0.17, 0.17]) rod(bag, '#8a4722', [x, 0.1, 0], [x * 0.9, 0.44, 0], 0.028); for (const [x, r] of [[-0.07, 0.12], [0.08, -0.1]]) bx(bag, WH, 0.17, 0.16, 0.04, x, 0.18, 0.05).rotation.z = r;
  const boxes = [0, 1, 2].map((i) => { const g = free(grp(G)), v = grp(g); rod(v, GR, [0, 0, 0], [0, 0.32, 0], 0.06); bx(v, '#d8434e', 0.52, 0.42, 0.4, 0, 0.51, 0); bx(v, '#8f2632', 0.58, 0.06, 0.46, 0, 0.74, 0); bx(v, INK, 0.4, 0.02, 0.16, 0, 0.772, 0); bx(v, WH, 0.24, 0.16, 0.02, 0, 0.5, 0.205); for (const s of [-1, 1]) rod(v, MG2, [s * 0.11, 0.56, 0.22], [0, 0.49, 0.22], 0.014); return { g, v, i }; });
  const letter = free(grp(G)); bx(letter, WH, 0.32, 0.22, 0.04, 0, 0, 0); for (const s of [-1, 1]) rod(letter, MG, [s * 0.15, 0.1, 0.028], [0, -0.01, 0.028], 0.017);
  const LANDS = 0.62, XL = -0.3, OUT = 0.12;
  return { G: Root, tick(u) {
    const bob = 0.05 * sin(TAU * u * 2), y = YB + bob; B.position.set(0.14, y, 0); bird.rotation.z = 0.05 + 0.04 * cos(TAU * u * 2);
    const f = sin(TAU * u * 6); wings.forEach(({ g, s }) => { g.rotation.x = -s * (f * 0.55 + 0.18); });
    e.look(0.9, 0, blink(u * 2.2, 1.9));
    boxes.forEach(({ g, v, i }) => { const x = wrap(XL - SP * (u - LANDS) + i * SP, -SP * 1.5, SP * 3); g.position.x = x; size(g, S(-1.62, -1.3, x) * (1 - S(1.3, 1.62, x))); const gulp = i === 0 ? bump(u, LANDS + 0.04, LANDS + 0.2) : 0; v.scale.set(1 + 0.12 * gulp, 1 - 0.14 * gulp, 1 + 0.12 * gulp); });
    // out of the bag, down, and in at the top of the box going by
    const k = lin(u, OUT, LANDS), bx0 = XL - SP * (u - LANDS), out = S(0, 0.3, k), end = 0.8;
    letter.position.set(L(0.12, bx0, S(0.1, 0.95, k)), k < 1 ? L(y - 0.46, end + 0.1, k * k) + 0.16 * sin(PI * min(1, k * 1.6)) * (k < 0.625 ? 1 : 0) : L(end + 0.1, 0.5, lin(u, LANDS, LANDS + 0.07)), 0.05 + 0.34 * out * (1 - S(0.6, 0.98, k)) - 0.05 * S(0.6, 1, k));
    letter.rotation.z = 0.35 * sin(TAU * k) * (1 - S(0.8, 1, k)); size(letter, u > OUT && u < LANDS + 0.07 ? L(0.6, 1.1, S(0, 0.2, k)) : 0);
  } };
}
sketch('posted-swift-bus-fabric--quick', swift, 1.55, 1.42, 0, 2.2);

// ---- the paint tin: every tile it lands on is marked, the one it jumps over stays clean
function tin() {
  const { Root, G } = stage(), SEC = 2.4, P = 0.62, NT = 9, X = 0.34;
  const TIN = '#d8dde8', PINK = '#ff5aa8', DEEP = '#a81c62';
  const C = grp(G, X, 0.1, 0), B = grp(C, 0, 0.86, 0);
  const legs = [[-0.18, 0.13], [0.18, 0.13], [0, -0.17]].map(([x, z]) => ({ x, z, r: link(C, '#8890a8', 0.05), f: ball(C, PINK, 0.105, 0, 0, 0, 1.2, 0.6, 1.2) }));
  add(B, new THREE.CylinderGeometry(0.4, 0.4, 0.66, 28), TIN, 0, 0, 0); for (const y of [-0.34, 0.33]) add(B, new THREE.CylinderGeometry(0.425, 0.425, 0.055, 28), '#aab2c4', 0, y, 0);
  add(B, new THREE.CylinderGeometry(0.37, 0.37, 0.03, 28), PINK, 0, 0.365, 0);
  // paint that ran over the rim
  for (const [a, len, w] of [[-0.75, 0.36, 0.055], [-0.42, 0.14, 0.045], [0.95, 0.5, 0.055], [2.8, 0.3, 0.05], [4.2, 0.4, 0.05]]) { const x = sin(a) * 0.41, z = cos(a) * 0.41; rod(B, PINK, [x, 0.36, z], [x, 0.34 - len, z], w); ball(B, PINK, w * 1.15, x, 0.34 - len, z); ball(B, PINK, w * 1.05, x, 0.36, z, 1, 0.5, 1); }
  const hd = grp(B, 0, 0.32, 0); add(hd, new THREE.TorusGeometry(0.42, 0.026, 6, 24, PI), '#8890a8', 0, 0, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.135, 0.02, 0.385, 0.125)); const mouth = tube(B, INK, [[-0.07, -0.16, 0.4], [0, -0.195, 0.41], [0.07, -0.16, 0.4]], 0.02);
  const tiles = [...Array(NT)].map((_, i) => { const q = square(G, P, P * 1.1), mark = grp(q.lid); for (const l of legs) add(mark, new THREE.CylinderGeometry(0.08, 0.08, 0.03, 14), DEEP, l.x, 0.105, l.z); return { ...q, mark, i }; });
  const HOPS = [[0.18, 0.68, 0, 1], [1.12, 1.78, 1, 3]];
  return { G: Root, tick(u) {
    const t = u * SEC; let D = 0, up = 0, sq = 0;
    for (const [a, b, i, j] of HOPS) { const k = lin(t, a, b); D += (j - i) * L(k, S(0, 1, k), 0.6); up += 4 * k * (1 - k) * (j - i > 1 ? 0.36 : 0.22); sq += 0.8 * bump(t, a - 0.16, a + 0.06) + bump(t, b - 0.04, b + 0.24); }
    B.position.y = 0.86 + up - 0.09 * sq; B.scale.set(1 + 0.06 * sq, 1 - 0.09 * sq, 1 + 0.06 * sq); B.rotation.z = -0.1 * min(1, up / 0.2) * 0.6;
    legs.forEach((l) => { const p = [l.x, 0.07 + up * 0.88, l.z]; place(l.r, [l.x * 0.9, B.position.y - 0.3, l.z * 0.9], p); l.f.position.set(...p); });
    hd.rotation.x = -0.1 + 0.16 * sin(TAU * u * 2 - 1);
    tiles.forEach((q) => { const r = wrap(q.i - D, -NT / 2, NT), x = X + r * P, hit = q.i % 3 !== 2 && r < 0.03; q.g.position.x = x; size(q.g, S(-1.5, -1.2, x) * (1 - S(1.2, 1.5, x))); mix(q.top, TILE, PINK, hit ? 1 : 0); q.mark.visible = hit; q.lid.position.y = Math.abs(r) < 0.05 ? -0.025 * min(1, sq) : 0; });
    eyes.forEach((e) => e.look(0.8, -0.5 + 0.5 * min(1, up / 0.2), blink(t, 0.95)));
  } };
}
sketch('b6-ept-chalk-ept--quick', tin, 1.36, 0.9, 0, 2.4);

// ---- the hopper: every second tile is missing; it finds the hole, the tile drops in, it hops on
function hopper() {
  const { Root, G } = stage(), SEC = 2.9, FUR = '#ffb13b', BELLY = '#fff0c8', FOOT = '#d8622a', MINT = '#8cffc4', P = 0.78, NT = 8, X = -0.3, F = 0.11;
  const B = grp(G); ball(B, FUR, 0.34, 0, 0.4, 0, 1, 0.96, 1); ball(B, BELLY, 0.22, 0.07, 0.31, 0.15, 1, 0.9, 1);
  const eyes = [-1, 1].map((k) => eye(B, 0.12 + k * 0.115, 0.5, 0.28, 0.11)); const mouth = ball(B, INK, 0.045, 0.15, 0.33, 0.35, 1.2, 0.7, 0.5);
  const ears = [-1, 1].map((k) => { const e = grp(B, k * 0.15 - 0.02, 0.66, 0); ball(e, FUR, 0.1, 0, 0.16, 0, 0.75, 2.2, 0.6); ball(e, '#ff9fae', 0.06, 0, 0.17, 0.035, 0.7, 2.2, 0.5); return e; });
  const feet = [-1, 1].map((k) => ({ k, o: ball(G, FOOT, 0.11, 0, 0, 0, 1.4, 0.6, 1.2) }));
  const row = [...Array(NT)].map((_, i) => ({ ...square(G, P, 0.84), i }));
  const spare = free(grp(G)); bx(spare, MINT, P * 0.9, 0.08, 0.756, 0, 0.07, 0);
  const sign = sg(G, X, 1.52, 0.1), mark = bang(sign, '#ffe14a', 0.55); mark.children.forEach((o) => { o.scale.x *= 1.5; });
  const DROP = 0.75, LAND = 1.2, HOPS = [[1.4, 1.84], [2.0, 2.44]];
  return { G: Root, tick(u) {
    const t = u * SEC; let D = 0, y = 0, sq = 0, k = 0;
    for (const [a, z] of HOPS) { const q = lin(t, a, z); D += S(0, 1, q); y += 0.42 * 4 * q * (1 - q); if (q < 1) k = max(k, q); sq += 0.8 * bump(t, a - 0.16, a + 0.06) + bump(t, z - 0.05, z + 0.22); }
    const feel = env(t, 0.12, 0.34, 0.5, 0.7), stare = env(t, 0.2, 0.4, 1.25, 1.42), jump = 0.08 * bump(t, LAND - 0.02, LAND + 0.2);
    B.position.set(X + 0.1 * feel, F + y + jump, 0); B.rotation.z = -0.2 * feel + 0.06 * env(t, 0.55, 0.75, 1.1, 1.3); B.scale.set(1 + 0.12 * sq, 1 - 0.16 * sq, 1 + 0.1 * sq);
    // one foot feels for the tile that is not there
    feet.forEach(({ k: s, o }) => { const out = s > 0 ? feel : 0; o.position.set(X + 0.03 + s * 0.14 + 0.26 * out, F + 0.07 + y + jump - 0.03 * out, 0.09); o.rotation.z = -0.5 * out; });
    ears.forEach((e, i) => { e.rotation.z = (i ? -0.12 : 0.12) + 0.6 * Math.max(0, sin(TAU * k)) * 0.5 + 0.12 * stare; });
    row.forEach((q) => { const r = wrap(q.i - D, -4, NT), x = X + r * P, first = wrap(q.i, -4, NT); q.g.position.x = x; size(q.g, S(-1.5, -1.15, x) * (1 - S(1.15, 1.5, x))); const hole = q.i % 2; q.lid.visible = !hole || first < 0 || (first === 1 && t >= LAND); mix(q.top, TILE, MINT, hole); });
    const fall = lin(t, DROP, LAND); spare.visible = t > 0.5 && t < LAND; spare.position.set(X + P, 1.42 * (1 - fall * fall), 0); spare.scale.setScalar(max(0.001, S(0.5, 0.72, t)));
    show(mark, popAt(0.34, 1.12, t, 0.12));
    const up = env(t, 0.62, 0.76, 0.95, 1.15); eyes.forEach((e) => e.look(0.8, -0.8 * stare * (1 - up) + 0.7 * up, blink(t, 2.65) * (1 + 0.15 * stare)));
    mouth.scale.set(0.8 + 0.4 * stare, 0.4 + 1.0 * env(t, 0.35, 0.45, 1.15, 1.35), 0.5);
  } };
}
sketch('tile-hopper-ept--quick', hopper, 1.32, 0.88, 0, 2.9);

// ---- a walk for every step: the big one holds its foot up until the little one has walked its whole back
function walkers() {
  const { Root, G } = stage(), SEC = 3.6, CA = '#f28c38', CB = '#ffd9a0', CL = '#a33d2a', N = 7, GAP = 0.285, STEP = 0.5, X0 = -1.2, RR = 0.2, YS = 0.45, BLK = 0.06;
  const segs = [...Array(N)].map((_, i) => { const x = X0 + i * GAP, g = grp(G, x, YS, 0); ball(g, i % 2 ? CB : CA, RR, 0, 0, 0, 0.88, 1, 1); bx(g, TILE, GAP * 0.86, BLK, 0.34, 0, RR + 0.01, 0);
    return { g, x, i, legs: [-1, 1].map((s) => ({ s, a: link(G, CL, 0.045), f: ball(G, CL, 0.06, 0, 0, 0, 1.3, 0.8, 1) })) }; });
  const HX = X0 + N * GAP + 0.03, H = grp(G, HX, 0.55, 0); ball(H, CA, 0.29, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.13, 0.08, s * 0.18); ball(e, '#ffffff', 0.125, 0, 0, 0); const q = ball(e, INK, 0.068, 0, 0, 0); return { e, q, s }; });
  const feel = [-1, 1].map((s) => { const g = grp(H, 0.08, 0.2, s * 0.1); tube(g, CL, [[0, 0, 0], [0.08, 0.2, s * 0.06], [0.22, 0.27, s * 0.12]], 0.03); ball(g, CB, 0.07, 0.22, 0.27, s * 0.12); return g; });
  // the little one, the same animal in blue
  const BIG = 1.2, W = free(grp(G)), M = 5, LA = '#46c8ff', LB = '#e6faff';
  const mini = [...Array(M)].map((_, i) => { const g = grp(W, -0.34 + i * 0.125, 0, 0); ball(g, i % 2 ? LB : LA, 0.092, 0, 0, 0, 0.85, 1, 1); return { g, l: [-1, 1].map((s) => rod(g, '#1f5fae', [0, -0.03, s * 0.05], [0, -0.13, s * 0.11], 0.024)) }; });
  const h = grp(W, 0.31, 0.03, 0); ball(h, LA, 0.135, 0, 0, 0); for (const s of [-1, 1]) { ball(h, '#ffffff', 0.062, 0.06, 0.04, s * 0.085); ball(h, INK, 0.036, 0.075, 0.04, s * 0.125); tube(h, '#1f5fae', [[0.02, 0.1, s * 0.05], [0.05, 0.2, s * 0.07], [0.13, 0.23, s * 0.1]], 0.018); }
  const tiles = [...Array(9)].map(() => square(G, STEP, 0.95));
  const top = (x) => { const f = min(N - 1.001, max(0, (x - X0) / GAP)), i = floor(f), y = (n) => segs[n].g.position.y; return L(y(i), y(i + 1), f - i) + RR + 0.01 + BLK / 2; };
  const RUN = 0.6, XA = X0 + 0.36, XB = X0 + (N - 1) * GAP - 0.44;
  return { G: Root, tick(u) {
    const c = u * 2, n = min(1, floor(c)), k = c - n, back = n % 2, r0 = lin(k, 0.02, RUN), run = L(r0, S(0, 1, r0), 0.6), go = S(RUN + 0.08, 0.9, k), d = (n + go) * STEP;
    const held = 1 - env(k, RUN, RUN + 0.1, 0.88, 1); // the front foot is up in the air until the little one is across
    tiles.forEach((q, i) => { const x = wrap(i * STEP - d, -1.9, 4.5); q.g.position.x = x; size(q.g, S(-1.74, -1.4, x) * (1 - S(1.38, 1.7, x))); });
    segs.forEach((q) => { const a = RUN + 0.08 + 0.1 * (1 - q.i / N), w = S(a, a + 0.2, k), lift = sin(PI * w), fr = q.i === N - 1 ? 1 : 0;
      q.g.position.y = YS + 0.05 * bump(k, a, a + 0.18) + held * (fr ? 0.09 : q.i === N - 2 ? 0.03 : 0);
      q.legs.forEach(({ s, a: rd, f }) => { const foot = [q.x + STEP * (w - go) + fr * held * 0.42, 0.15 + 0.12 * lift + fr * held * (0.27 + 0.03 * sin(TAU * u * 10 + s)), s * 0.32]; place(rd, [q.x, q.g.position.y - 0.06, s * 0.13], foot); f.position.set(...foot); f.rotation.z = fr * held * 0.5; }); });
    H.position.y = 0.55 + 0.16 * held; H.rotation.y = -0.5; H.rotation.z = 0.06 * held;
    eyes.forEach(({ e, q, s }) => { e.scale.y = n ? 1 - 0.88 * bump(k, 0.72, 0.86) : 1; q.position.set(L(0.085, -0.04, held), L(0, 0.05, held), s * L(0.075, 0.1, held)); });
    feel.forEach((f, i) => { f.rotation.z = 0.1 * sin(TAU * u * 5 + i * 2) + 0.12 * held; });
    const x = L(back ? XB : XA, back ? XA : XB, run), turn = S(RUN + 0.1, 0.95, k), hop = bump(k, RUN + 0.08, 0.97), yaw = PI * (n + turn), cyw = cos(yaw), sc = env(k, 0, 0.06, RUN - 0.06, RUN);
    W.position.x = x; W.rotation.y = yaw; W.scale.setScalar(BIG); const seat = (lx) => (top(x + lx * BIG * cyw) + 0.16 * hop) / BIG + 0.132;
    mini.forEach(({ g, l }, i) => { g.position.y = seat(-0.34 + i * 0.125) + 0.012 * sc * sin(TAU * u * 20 - i * 1.3); l.forEach((o, j) => { o.rotation.z = 0.6 * sc * sin(TAU * u * 22 + i * 1.6 + j * PI); }); }); h.position.y = seat(0.31) + 0.03;
  } };
}
sketch('centipede-ept--quick', walkers, 1.42, 0.62, 0, 3.6);
