import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), lerp = (a, b, k) => a + (b - a) * k, hump = (a, b, v) => sin(PI * S(a, b, v));
// ---- motion helpers
// eased keyframes [[u, value], ...]; the first and last value must match for the loop to join
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return lerp(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
// a walking foot from the distance walked: planted (moves back exactly as far as the body moves on), then swung forward
const gait = (dist, stride, off = 0) => { const p = (((dist / (2 * stride) + off) % 1) + 1) % 1; if (p < 0.5) return [stride / 2 - p * 2 * stride, 0]; const k = (p - 0.5) * 2; return [-stride / 2 + S(0, 1, k) * stride, sin(PI * k)]; };
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.018, a + 0.018, u)), 0);
const own = (o, c) => { const mat = m(c).clone(); o.forEach((x) => { x.material = mat; }); return mat; };
const mix = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), clamp(k));
const loose = (o) => { o.userData.detached = true; return o; };
const size = (o, k, x = 1, y = 1, z = 1) => { o.visible = k > 0.001; o.scale.set(x * k, y * k, z * k); };
// ---- shared parts
function eye(p, x, y, z, r, dir, white = '#ffffff') {
  const g = grp(p, x, y, z), l = Math.hypot(...dir), d = dir.map((v) => v / l), o = grp(g);
  ball(o, white, r, 0, 0, 0); ball(o, INK, r * 0.6, d[0] * r * 0.62, d[1] * r * 0.62, d[2] * r * 0.62);
  const lid = bx(g, INK, r * 1.5, r * 0.3, r * 1.5, d[0] * r * 0.4, 0, d[2] * r * 0.4); lid.visible = false;
  return { g, shut(k) { o.scale.y = 1 - 0.88 * clamp(k); size(lid, S(0.35, 1, k)); } };
}
function zees(p, n = 2, r = 0.09) {
  const zs = Array.from({ length: n }, () => { const z = loose(grp(p)); rod(z, '#ffffff', [-r, r, 0], [r, r, 0], 0.025); rod(z, '#ffffff', [r, r, 0], [-r, -r, 0], 0.025); rod(z, '#ffffff', [-r, -r, 0], [r, -r, 0], 0.025); return z; });
  return (k, x, y, zz) => zs.forEach((z, i) => { const q = k * (n * 0.5 + 0.5) - i * 0.5; size(z, q > 0 && q < 1 ? hump(0, 1, q) * 1.2 : 0); z.position.set(x + 0.25 * q + 0.08 * i, y + 0.55 * q, zz); });
}
// ---- cow: always the same cream hide, black patches, pink muzzle, yellow horns
const HIDE = '#f4efe2', SPOT = '#1d1a24', PINK = '#f29ab0', HORN = '#f0c04a';
function cowHead(p) { // nose along +x
  const H = grp(p), eyes = []; ball(H, HIDE, 0.23, 0, 0, 0, 1.1, 1, 1); ball(H, PINK, 0.16, 0.22, -0.08, 0, 0.9, 0.85, 1.15);
  const ears = []; for (const s of [-1, 1]) { ball(H, INK, 0.028, 0.35, -0.06, s * 0.08); ball(H, SPOT, 0.12, 0.09, 0.09, s * 0.14, 1, 1.05, 0.85); eyes.push(eye(H, 0.17, 0.1, s * 0.2, 0.09, [0.6, 0, s])); const e = grp(H, -0.08, 0.08, s * 0.18); ball(e, SPOT, 0.11, -0.02, -0.01, s * 0.08, 0.8, 0.55, 1.1); ears.push(e); rod(H, HORN, [-0.02, 0.17, s * 0.1], [0.03, 0.38, s * 0.19], 0.045, 0.012); }
  return { H, eyes, ears, shut: (k) => eyes.forEach((e) => e.shut(k)) };
}
function cowLeg(p, x, z) { const g = grp(p, x, -0.18, z); rod(g, HIDE, [0, 0, 0], [0, -0.45, 0], 0.085, 0.07); ball(g, SPOT, 0.085, 0, -0.47, 0, 1.1, 0.75, 1.1); return g; } // hoof on the floor at body height 0.71
const patch = (p, x, y, s, r = 0.16) => ball(p, SPOT, r, x, y, s * 0.3, 1.2, 0.9, 0.4);
function cowTail(p) { const g = grp(p); tube(g, HIDE, [[0.04, 0, 0], [-0.14, -0.03, 0.02], [-0.18, -0.3, 0.04]], 0.035); ball(g, SPOT, 0.09, -0.18, -0.36, 0.04, 0.8, 1.3, 0.8); return g; }
const Y = 0.72;
// one end of a cow: body, neck and head pointing s along x, two outer legs, two inner legs that only a whole cow needs
function cowHalf(G, s) {
  const g = grp(G, 0, Y, 0), body = grp(g, s * 0.3, 0, 0); ball(body, HIDE, 0.34, 0, 0, 0, 1.15, 1, 1); patch(body, s * 0.04, 0.1, 1); patch(body, s * 0.04, 0.1, -1); patch(body, -s * 0.16, -0.14, 1, 0.1);
  const neck = grp(g, s * 0.6, 0.1, 0); if (s < 0) neck.rotation.y = PI; const tilt = grp(neck); rod(tilt, HIDE, [-0.08, -0.05, 0], [0.18, 0.12, 0], 0.16, 0.13); const head = cowHead(tilt); head.H.position.set(0.28, 0.18, 0);
  const front = [-1, 1].map((k) => cowLeg(g, s * 0.52, k * 0.2)), back = [-1, 1].map((k) => cowLeg(g, s * 0.1, k * 0.2));
  const tail = cowTail(g); tail.position.set(-s * 0.08, 0.14, 0); if (s < 0) tail.rotation.y = PI;
  return { s, g, body, neck, tilt, head, front, back, tail };
}
const walkLegs = (legs, dist, w, stride = 0.22) => legs.forEach((l, i) => { const [x, up] = gait(dist, stride, i % 2 ? 0.5 : 0); l.rotation.z = Math.atan2(x * w, 0.47); l.position.y = -0.18 + 0.07 * up * w; });
function cowCow() {
  const G = new THREE.Group(), A = cowHalf(G, 1), B = cowHalf(G, -1);
  const taffy = add(G, new THREE.CylinderGeometry(1, 1, 1, 16), HIDE, 0, Y, 0); taffy.rotation.z = PI / 2;
  const spots = A.body.children.slice(1), dye = own(spots, SPOT), was = spots.map((o) => o.scale.clone()); // its own patches, so nothing appears or goes
  const tuft = grp(G, 1.55, 0, 0); ball(tuft, '#3f9a48', 0.12, 0, 0.02, 0, 1.3, 0.5, 1.3); const blades = grp(tuft); for (let k = 0; k < 7; k++) rod(blades, k % 2 ? '#8ae868' : '#4fae4a', [0, 0, 0], [cos(k) * 0.16, 0.34 + 0.06 * (k % 3), sin(k) * 0.16], 0.04, 0.006);
  return { G, tick(u) {
    // 0-.12 one cow chewing; .12-.26 one head goes for the grass; .26-.44 it stretches and tears; .44-.72 two cows; .72-.92 back together
    const split = key(u, [[0, 0], [0.22, 0], [0.27, 0.12], [0.34, 0.34], [0.4, 0.5], [0.47, 1.05], [0.52, 0.94], [0.56, 1], [0.74, 1], [0.9, 0], [1, 0]]);
    const d = 0.5 * split; A.g.position.x = d; B.g.position.x = -d;
    const gap = 2 * d, neckW = 0.3 * clamp(1 - gap / 0.55); size(taffy, neckW > 0.012 ? 1 : 0, 1, 1, 1); taffy.scale.set(neckW || 1e-3, gap + 0.2, neckW || 1e-3);
    for (const c of [A, B]) {
      const open = S(0.08, 0.6, split); c.back.forEach((l) => { l.visible = open > 0.02; l.scale.y = 0.25 + 0.75 * open; }); size(c.tail, open);
      const w = S(0.22, 0.27, u) * (1 - S(0.52, 0.58, u)) + S(0.73, 0.78, u) * (1 - S(0.88, 0.93, u)); walkLegs(c.front, d * c.s, w); walkLegs(c.back, d * c.s, w * S(0.55, 0.95, split)); c.back.forEach((l) => { l.position.y += 0.34 * (1 - open); }); // the inner legs come down out of the belly
      c.body.scale.x = 1 + 0.18 * hump(0.45, 0.53, u); c.g.position.y = Y + 0.012 * sin(u * TAU * 3 + c.s);
      c.tail.rotation.z = 0.2 * sin(u * TAU * 4 + c.s) + 0.3 * hump(0.45, 0.6, u);
    }
    const graze = key(u, [[0, 0], [0.11, 0], [0.16, 0.14], [0.26, -1.12], [0.3, -0.98], [0.62, -0.98], [0.7, 0], [1, 0]]);
    const chew = S(0.28, 0.34, u) * (1 - S(0.6, 0.64, u)); A.tilt.rotation.z = graze + 0.09 * sin(u * TAU * 16) * chew;
    B.tilt.rotation.z = key(u, [[0, 0], [0.45, 0], [0.51, 0.35], [0.66, 0.2], [0.74, 0], [1, 0]]) + 0.07 * sin(u * TAU * 8) * (1 - hump(0.3, 0.8, u));
    B.neck.rotation.y = PI + 0.5 * S(0.46, 0.55, u) * (1 - S(0.68, 0.76, u));
    A.head.shut(max(chew * 0.8, blink(u, 0.06, 0.9))); B.head.shut(blink(u, 0.04, 0.42, 0.6, 0.95));
    [A, B].forEach((c) => c.head.ears.forEach((e, i) => { e.rotation.x = 0.35 * sin(u * TAU * 5 + i * 2 + c.s) * 0.5 + (i ? 1 : -1) * 0.5 * hump(0.45, 0.6, u); }));
    const wrote = key(u, [[0, 0], [0.3, 0], [0.42, 1.15], [0.47, 1], [0.76, 1], [0.86, 0], [1, 0]]); mix(dye, SPOT, '#ee7a22', wrote); spots.forEach((o, i) => o.scale.copy(was[i]).multiplyScalar(1 + 0.45 * wrote));
    const eaten = key(u, [[0, 1], [0.28, 1], [0.44, 0.45], [0.6, 0.2], [0.86, 0.2], [0.98, 1], [1, 1]]); blades.scale.set(1, eaten, 1);
  } };
}
function cowMerge() {
  const G = new THREE.Group(), A = cowHalf(G, -1), B = cowHalf(G, 1); // A on the right looks left, B on the left looks right
  const C = [{ c: A, side: 1 }, { c: B, side: -1 }];
  C.forEach(({ c }) => { loose(c.head.H.children[1]); loose(c.head.H); });
  const spark = Array.from({ length: 8 }, (_, k) => { const g = loose(grp(G, 0, Y + 0.45, 0.45)); g.rotation.z = (k * TAU) / 8 + PI / 8; rod(g, '#fff3a0', [0.42, 0, 0], [0.62, 0, 0], 0.035); return g; });
  return { G, tick(u) {
    // two identical cows meet; both turn their faces to you, cheek to cheek; the two faces slide into one; one cow with a tail at each end; then apart
    const x = key(u, [[0, 1.36], [0.08, 1.36], [0.22, 1.1], [0.38, 1.0], [0.52, 0.6], [0.56, 0.63], [0.6, 0.6], [0.76, 0.6], [0.92, 1.36], [1, 1.36]]);
    const turn = S(0.24, 0.36, u) * (1 - S(0.79, 0.9, u)), one = S(0.4, 0.52, u) * (1 - S(0.74, 0.84, u)), join = 1 - S(0.6, 0.98, x);
    for (const { c, side } of C) {
      c.g.position.x = side * x;
      const w = S(0.08, 0.12, u) * (1 - S(0.19, 0.23, u)) + S(0.38, 0.42, u) * (1 - S(0.49, 0.53, u)) + S(0.77, 0.81, u) * (1 - S(0.89, 0.93, u)); walkLegs(c.back, 1.36 - x, w, 0.135); walkLegs(c.front, 1.36 - x, w * (1 - join), 0.1);
      c.front.forEach((l) => { l.position.y += 0.36 * join; l.scale.y = 1 - 0.75 * join; }); // the inner legs fold up into the belly
      // the neck root and the head, in the cow's own frame, from "looking at the other cow" to "both looking at you from one place"
      const hx = side * lerp(0.27, 0, one); // hx: the shared head's place on the screen
      const world = lerp(side * max(0.38, x - 0.86), hx, turn), hy = lerp(0.28, 0.5, turn), hz = lerp(0, 0.45, turn);
      c.neck.rotation.y = 0; c.neck.position.set(0, 0, 0); c.tilt.position.set(0, 0, 0); c.tilt.rotation.set(0, 0, 0);
      const local = world - side * x; c.head.H.position.set(local, hy - 0.04 * hump(0.5, 0.58, u), hz);
      const from = c.s > 0 ? 0 : PI, to = -PI / 2; c.head.H.rotation.y = lerp(from, to, turn);
      c.head.H.rotation.z = 0.2 * hump(0.14, 0.26, u) + 0.2 * sin(u * TAU * 7) * S(0.58, 0.62, u) * (1 - S(0.7, 0.74, u));
      const stem = c.tilt.children[0], a = new THREE.Vector3(c.s * 0.5, 0.05, 0), b = new THREE.Vector3(local, hy - 0.04, hz), d = b.clone().sub(a);
      c.neck.position.set(0, 0, 0); c.neck.rotation.set(0, 0, 0); stem.position.copy(a).addScaledVector(d, 0.5); stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); stem.scale.set(1, d.length() / 0.354, 1);
      c.tail.rotation.z = 0.25 * sin(u * TAU * 4) + 1.0 * join * (0.5 + 0.5 * sin(u * TAU * 12)) * S(0.54, 0.58, u);
      c.body.scale.y = 1 - 0.12 * hump(0.5, 0.58, u); c.head.shut(max(blink(u, 0.05, 0.95), hump(0.55, 0.62, u), blink(u, 0.68)));
    }
    spark.forEach((g) => { const k = hump(0.5, 0.62, u); size(g, k); g.position.y = Y + 0.55; });
  } };
}
// ---- hedgehog
function hedgehog() {
  const G = new THREE.Group(), sp = '#5a4fb0', sp2 = '#b8b0ff', face = '#f3d9b0';
  const P = grp(G), spin = grp(P); ball(spin, sp, 0.36, 0, 0, 0);
  const n = 70; for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = [cos(a) * r, y, sin(a) * r]; rod(spin, i % 3 ? sp : sp2, d.map((v) => v * 0.3), d.map((v) => v * 0.48), 0.05, 0.006); }
  const F = grp(P, 0.3, -0.1, 0), Fr = grp(F); Fr.rotation.y = -0.5; ball(Fr, face, 0.2, 0.02, 0, 0, 1.2, 1, 1); rod(Fr, face, [0.1, -0.02, 0], [0.42, -0.06, 0], 0.11, 0.04); ball(Fr, INK, 0.06, 0.43, -0.055, 0);
  const eyes = [-1, 1].map((s) => { ball(Fr, '#e79ab0', 0.065, -0.02, 0.17, s * 0.15); return eye(Fr, 0.17, 0.1, s * 0.14, 0.085, [0.7, 0.1, s * 0.6]); });
  const feet = [[0.2, 1], [0.2, -1], [-0.18, 1], [-0.18, -1]].map(([x, s]) => ({ o: ball(P, face, 0.11, x, -0.34, s * 0.2, 1.3, 0.8, 1), x, s }));
  const crate = () => { const c = loose(grp(G)); bx(c, '#2fc4b2', 0.28, 0.3, 0.32, 0, 0, 0); bx(c, '#10655e', 0.29, 0.08, 0.34, 0, 0, 0); bx(c, '#d8fff6', 0.1, 0.09, 0.35, 0, 0.08, 0); return c; };
  const xs = [-0.05, 0.36, 0.77], on = xs.map(crate), lone = crate(); lone.position.set(1.72, 0.15, 0);
  // the strap that makes the three into one load
  const strap = loose(grp(G)); bx(strap, '#ffd23f', 0.9, 0.07, 0.36, 0, 0, 0); for (const s of [-1, 1]) bx(strap, '#ffd23f', 0.05, 0.33, 0.36, s * 0.43, 0, 0);
  // the disk on the left that takes the load, and the chute above that sends new crates
  const FACE = -1.75; bx(G, '#59638c', 0.3, 1.55, 0.6, FACE - 0.15, 0.775, 0); bx(G, '#8f9ac8', 0.34, 0.1, 0.64, FACE - 0.15, 1.6, 0); bx(G, INK, 0.04, 0.44, 0.44, FACE + 0.005, 1.04, 0); const led = ball(G, '#43f0ff', 0.06, FACE - 0.1, 0.45, 0.32), ledm = own([led], '#43f0ff');
  bx(G, '#59638c', 0.14, 0.5, 0.14, FACE - 0.15, 1.85, -0.05); bx(G, '#59638c', -0.2 - (FACE - 0.22), 0.11, 0.14, (-0.2 + FACE - 0.22) / 2, 2.04, -0.05); // the arm that holds the chute
  bx(G, '#59638c', 1.25, 0.16, 0.44, 0.36, 2.02, -0.05); bx(G, INK, 1.12, 0.03, 0.36, 0.36, 1.935, -0.05);
  const R = 0.5, RS = 0.63, X0 = -0.95, X1 = 0.82, TOP = 0.62;
  return { G, tick(u) {
    // looks at the three crates; curls; rolls them up; unrolls wearing them as one strapped load; carries it past the lone crate's side back to the disk
    const x = key(u, [[0, X0], [0.1, X0], [0.14, X0 - 0.06], [0.36, X1], [0.6, X1], [0.76, X0], [1, X0]]);
    const curl = key(u, [[0, 0], [0.07, 0], [0.14, 1], [0.35, 1], [0.43, 0], [1, 0]]);
    const turn = S(0.53, 0.6, u) * (1 - S(0.86, 0.92, u)); P.rotation.y = -PI * turn;
    spin.rotation.z = u < 0.36 ? -(x - X0) / R : lerp(-(X1 - X0) / R, -TAU * Math.round((X1 - X0) / R / TAU), S(0.36, 0.44, u));
    let y = 0.46 - 0.06 * hump(0.04, 0.11, u);
    const line = S(0.36, 0.45, u), feed = S(0.77, 0.86, u);
    const pos = xs.map((cx) => { const xa = cx - Math.sqrt(RS * RS - 0.31 * 0.31), a0 = Math.atan2(-0.31, cx - xa); if (!(u > 0.14 && u < 0.88 && (x >= xa || u > 0.36))) return null; return a0 - (min(x, X1) - xa) / R; });
    pos.forEach((a) => { if (a !== null) y = lerp(max(y, 0.17 - sin(a) * RS), y, line); });
    P.position.set(x, y, 0);
    size(F, 1 - curl * 0.999); F.position.set(0.3 - 0.2 * curl, -0.1, 0); eyes.forEach((e) => e.shut(max(curl, blink(u, 0.03, 0.5, 0.97))));
    Fr.rotation.z = 0.35 * hump(0.01, 0.08, u) + 0.45 * S(0.45, 0.48, u) * (1 - S(0.52, 0.55, u)); // chin up, pleased
    const walked = X1 - x, w = S(0.6, 0.63, u) * (1 - S(0.74, 0.77, u)); feet.forEach(({ o, x: fx, s }, i) => { const [dx, up] = gait(walked, 0.16, i === 0 || i === 3 ? 0 : 0.5); size(o, 1 - curl * 0.999, 1.3, 0.8, 1); o.position.set((fx + dx * w) * (1 - 0.5 * curl), -0.34 * (1 - 0.3 * curl) + 0.08 * up * w, s * 0.2); });
    // the load: its centre rides on the spines, turns with the hedgehog, then slides into the slot (what has gone in is out of sight)
    const cy = y + TOP + 0.03 * Math.abs(sin(walked * 14)) * w, cs = cos(-PI * turn), right = x + 0.43 - 1.25 * feed, k = feed > 0 ? clamp((right - FACE) / 0.86) : 1, mid = feed > 0 ? right - 0.43 * k : x;
    on.forEach((c, i) => {
      const a = pos[i];
      if (a === null) { // waiting in the row; after delivery a new one falls from the chute
        if (u >= 0.88) { const d = S(0.88 + i * 0.02, 0.95 + i * 0.02, u); c.position.set(xs[i], lerp(1.93, 0.15, d * d) + 0.07 * hump(0.95 + i * 0.02, 0.99, u), 0); c.scale.set(1, clamp(d * 4), 1); c.visible = d > 0; }
        else { c.position.set(xs[i], 0.15, 0); c.scale.set(1, 1, 1); c.visible = true; }
        c.rotation.set(0, 0, 0); return; }
      const top = -1.5 * PI + (1 - i) * 0.36, aa = lerp(a, top, line), rr = lerp(RS, TOP + 0.02, line), b = a - Math.atan2(-0.31, Math.sqrt(RS * RS - 0.31 * 0.31));
      const wx = x + cos(aa) * rr, wy = y + sin(aa) * rr, t = S(0.42, 0.47, u), off = (i - 1) * 0.285;
      c.position.set(lerp(wx, mid + off * cs * k, t), lerp(wy, cy, t), lerp(0, -off * sin(-PI * turn), t));
      c.rotation.set(0, -PI * turn * t, u < 0.36 ? b : lerp(b, Math.round(b / TAU) * TAU, line)); c.visible = k > 0.01; c.scale.set(max(0.001, k), 1, 1);
    });
    const tie = S(0.46, 0.5, u) * (u < 0.88 ? 1 : 0); strap.visible = tie > 0 && k > 0.01; strap.scale.set(max(0.001, tie * k), 1 + 0.25 * hump(0.48, 0.54, u), 1 + 0.2 * hump(0.48, 0.54, u)); strap.position.set(mid, cy, 0); strap.rotation.y = -PI * turn;
    mix(ledm, '#2a3050', '#43f0ff', 1 - 0.6 * hump(0.02, 0.7, u) + hump(0.78, 0.9, u));
  } };
}
// ---- jumping spider
function spider() {
  const G = new THREE.Group(), c = '#58d65a', d = '#1f7a3a', ledge = '#4a3550', top = '#8a6a80';
  for (const [x, w] of [[-0.95, 0.9], [1.22, 0.55]]) { bx(G, ledge, w, 0.9, 0.7, x, 0.45, 0); bx(G, top, w + 0.04, 0.08, 0.74, x, 0.92, 0); }
  const snack = grp(G, 1.23, 1.08, 0.1); ball(snack, '#ffd23f', 0.13, 0, 0, 0); ball(snack, '#fff4b0', 0.05, 0.04, 0.07, 0.08); rod(snack, '#4fae4a', [0, 0.1, 0], [0.08, 0.24, 0], 0.03);
  const knot = ball(G, '#ffffff', 0.08, -0.72, 0.97, 0.22);
  const t1 = add(G, new THREE.CylinderGeometry(0.022, 0.022, 1, 6), '#eef4ff'), t2 = add(G, new THREE.CylinderGeometry(0.022, 0.022, 1, 6), '#eef4ff');
  const span = (o, a, b) => { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), len = D.length(); o.visible = len > 0.02; o.position.copy(A).addScaledVector(D, 0.5); o.scale.set(1, len || 1e-3, 1); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); };
  const P = grp(G), B = grp(P); const ab = grp(B, -0.2, 0.02, 0); ball(ab, d, 0.22, 0, 0, 0, 1.2, 1, 1); ball(ab, '#f6f04a', 0.08, -0.07, 0.18, 0);
  const H = grp(B, 0.1, 0.03, 0); ball(H, c, 0.21, 0, 0, 0);
  const eyes = [-1, 1].map((s) => eye(H, 0.17, 0.06, s * 0.095, 0.105, [1, 0, s * 0.1])); const jaws = [-1, 1].map((s) => { eye(H, 0.06, 0.17, s * 0.16, 0.045, [0.4, 0.6, s]); const j = grp(H, 0.17, -0.09, s * 0.07); rod(j, '#f6f04a', [0, 0, 0], [0.04, -0.13, s * 0.01], 0.042, 0.025); return j; });
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const g = grp(B, 0.1 - i * 0.11, -0.04, s * 0.15), dx = 0.2 - i * 0.14; rod(g, c, [0, 0, 0], [dx * 0.6, 0.14, s * 0.24], 0.038); const k = grp(g, dx * 0.6, 0.14, s * 0.24); ball(k, c, 0.038, 0, 0, 0); rod(k, d, [0, 0, 0], [dx * 0.4, -0.32, s * 0.14], 0.036, 0.02); legs.push([g, i, s]); }
  const K = [-0.72, 0.98, 0.22], C = [-0.47, 0.99, 0.2];
  return { G, tick(u) {
    // sits and looks; fastens a thread; crouches; leaps for the berry; misses; swings; climbs back up
    const x = key(u, [[0, -0.85], [0.1, -0.85], [0.17, -0.72], [0.25, -0.85], [0.31, -0.93], [0.38, -0.3], [0.44, 0.45], [0.5, 0.24], [0.57, -0.02], [0.63, 0.3], [0.69, 0.14], [0.75, 0.16], [0.84, 0.1], [0.89, -0.14], [0.95, -0.66], [1, -0.85]]);
    const y = key(u, [[0, 1.2], [0.1, 1.2], [0.17, 1.2], [0.25, 1.2], [0.31, 1.15], [0.38, 1.8], [0.44, 1.45], [0.52, 0.28], [0.56, 0.45], [0.6, 0.36], [0.7, 0.36], [0.84, 1.3], [0.89, 1.62], [0.95, 1.4], [0.98, 1.16], [1, 1.2]]);
    const rz = key(u, [[0, 0], [0.25, 0], [0.31, 0.22], [0.38, 0.35], [0.45, -0.5], [0.53, 1.35], [0.57, 0.9], [0.63, 1.5], [0.69, 1.05], [0.75, 1.25], [0.82, 1.25], [0.9, 0.4], [0.96, -0.08], [1, 0]]);
    P.position.set(x, y, 0.08); B.rotation.z = rz; B.scale.y = 1 - 0.18 * hump(0.25, 0.34, u) - 0.15 * hump(0.95, 1, u) + 0.04 * sin(u * TAU * 6) * (1 - hump(0.2, 0.95, u));
    H.rotation.y = -0.6 - 0.25 * hump(0.01, 0.09, u) + 0.4 * hump(0.78, 0.9, u) * 0; H.rotation.z = 0.25 * hump(0.02, 0.1, u) - 0.3 * hump(0.52, 0.66, u);
    const tie = hump(0.11, 0.25, u); ab.rotation.z = -0.7 * tie; ab.position.y = 0.02 - 0.05 * tie;
    const climbing = S(0.7, 0.74, u) * (1 - S(0.92, 0.95, u)), flying = S(0.34, 0.38, u) * (1 - S(0.5, 0.56, u)), tying = tie, walking = hump(0.91, 1, u);
    legs.forEach(([g, i, s]) => { g.rotation.y = 0.35 * sin(u * TAU * 18 + i * PI + (s > 0 ? 1 : 0)) * (climbing + 0.5 * walking) + (i === 3 ? s * 0.4 * sin(u * TAU * 22) * tying : 0); g.rotation.x = -s * (0.55 * flying - 0.2 * hump(0.27, 0.35, u)); g.rotation.z = (i < 2 ? 0.45 : -0.45) * flying; });
    jaws.forEach((j, i) => { j.rotation.x = (i ? -1 : 1) * 0.35 * hump(0.4, 0.5, u); });
    eyes.forEach((e) => { e.g.scale.setScalar(1 + 0.35 * S(0.43, 0.48, u) * (1 - S(0.6, 0.66, u))); e.shut(blink(u, 0.06, 0.69, 0.985)); });
    const o = [x + cos(rz) * -0.38 - sin(rz) * 0.0, y + sin(rz) * -0.38, 0.1];
    const out = S(0.14, 0.19, u) * (1 - S(0.96, 0.995, u)), tail = [lerp(K[0], o[0], out), lerp(K[1], o[1], out), lerp(K[2], o[2], out)];
    const under = tail[0] > C[0] && lerp(K[1], tail[1], (C[0] - K[0]) / (tail[0] - K[0])) < C[1];
    if (under) { span(t1, K, C); span(t2, C, tail); } else { span(t1, K, tail); t2.visible = false; }
    size(knot, S(0.13, 0.19, u) * (1 - S(0.96, 0.995, u)));
    snack.position.y = 1.08 + 0.02 * sin(u * TAU * 4);
  } };
}
// ---- sheep
function lamb(p, W) {
  const g = grp(p), sc = grp(g), B = grp(sc), K = '#3a2c48'; sc.scale.setScalar(1.22);
  for (const [x, y, z, r] of [[0, 0, 0, 0.2], [0.11, 0.04, 0.08, 0.13], [-0.13, 0.04, 0.07, 0.13], [0.08, 0.07, -0.1, 0.13], [-0.1, 0.08, -0.08, 0.13], [0, 0.14, 0, 0.13], [-0.2, 0, -0.02, 0.11]]) ball(B, W, r, x, y, z);
  const tailg = grp(B, -0.28, 0.04, 0); ball(tailg, W, 0.07, -0.02, 0, 0);
  const H = grp(B, 0.24, 0.06, 0); ball(H, K, 0.12, 0.02, 0, 0, 1.15, 1, 0.95); ball(H, W, 0.08, -0.02, 0.12, 0);
  const ears = []; const eyes = [-1, 1].map((s) => { const e = grp(H, -0.03, 0.05, s * 0.08); ball(e, K, 0.05, 0, -0.01, s * 0.08, 0.7, 0.6, 1.7); ears.push(e); return eye(H, 0.09, 0.035, s * 0.085, 0.058, [0.8, 0, s * 0.6]); });
  const legs = [[0.1, 1], [0.1, -1], [-0.11, 1], [-0.11, -1]].map(([x, s]) => { const l = grp(B, x, -0.12, s * 0.09); rod(l, K, [0, 0, 0], [0, -0.18, 0], 0.038); return l; });
  return { g, B, H, eyes, ears, legs, tailg };
}
function sheep() {
  const G = new THREE.Group(), N = ['#fbf6e8', '#f7b8c8', '#b8dcf8', '#f6dc8a', '#cdbcf0'].map((c) => lamb(G, c)), Z = N.map(() => zees(G, 1, 0.07));
  // places given as (across the screen, towards the viewer), turned into the floor: sheep 0 (the winner) is back middle
  const at = (sx, dp) => [sx * cos(0.55) + dp * sin(0.55), -sx * sin(0.55) + dp * cos(0.55)];
  const REST = [[0, -1.3], [0.78, 1.05], [1.34, -0.95], [-1.34, -0.95], [-0.78, 1.05]].map((p) => at(...p));
  const NEAR = [[0, -0.62], [0.5, 0.72], [0.98, -0.34], [-0.98, -0.34], [-0.5, 0.72]].map((p) => at(...p));
  const tuft = grp(G); ball(tuft, '#4fae4a', 0.1, 0, 0.03, 0, 1.2, 0.6, 1.2); for (let k = 0; k < 7; k++) rod(tuft, k % 2 ? '#8ae860' : '#4fae4a', [0, 0, 0], [cos(k) * 0.14, 0.26 + 0.06 * (k % 3), sin(k) * 0.14], 0.035, 0.006);
  return { G, tick(u) {
    // asleep; a tuft springs up; all five leap and charge; bonk; one eats; four trudge back and drop off again
    N.forEach((n, i) => {
      const win = i === 0, lag = i * 0.006;
      // k: 0 at its sleeping place, 1 crowding the tuft
      const k = win ? key(u, [[0, 0], [0.24, 0], [0.36, 0.9], [0.41, 0.7], [0.47, 1], [0.74, 1], [0.9, 0], [1, 0]]) : key(u, [[0, 0], [0.24, 0], [0.36 + lag, 1], [0.41, 0.6], [0.46, 0.7], [0.52, 0.7], [0.74, 0], [1, 0]]);
      const [rx, rz] = REST[i], [nx, nz] = NEAR[i], r = 1.2 - 0.62 * k;
      n.g.position.set(lerp(rx, nx, k), 0, lerp(rz, nz, k));
      const inward = Math.atan2(rz, -rx), rest = -PI / 2 + 0.55 + (i % 2 ? 0.4 : -0.3); // asleep it faces the viewer; up, it faces the tuft
      const d = (t) => Math.atan2(sin(t), cos(t)), up = win ? key(u, [[0, 0], [0.14, 0], [0.22, 1], [0.76, 1], [0.95, 0], [1, 0]]) : key(u, [[0, 0], [0.14, 0], [0.22, 1], [0.66, 1], [0.86, 0], [1, 0]]);
      const back = win ? S(0.74, 0.8, u) * (1 - S(0.88, 0.94, u)) : S(0.52, 0.58, u) * (1 - S(0.72, 0.8, u));
      n.g.rotation.y = rest + d(inward - rest) * up + PI * back;
      const stand = win ? key(u, [[0, 0], [0.16, 0], [0.22, 1], [0.88, 1], [0.95, 0], [1, 0]]) : key(u, [[0, 0], [0.16, 0], [0.22, 1], [0.74, 1], [0.82, 0], [1, 0]]);
      const walking = (hump(0.24, 0.38, u) > 0.01 || back > 0) ? 1 : 0, dist = 1.2 - r;
      const leap = 0.42 * hump(0.18 + lag, 0.3 + lag, u), bonk = win ? 0 : 0.2 * hump(0.36, 0.46, u), hop = win ? 0.12 * hump(0.4, 0.47, u) : 0;
      n.B.position.y = 0.2 + 0.1 * stand - 0.05 * hump(0.14, 0.2, u) + leap + bonk + hop + 0.02 * sin(u * TAU * 4 + i * 2) * (1 - stand);
      n.B.rotation.z = 0.3 * hump(0.2, 0.3, u) - 0.3 * hump(0.29, 0.38, u) + (win ? 0 : 0.45 * hump(0.36, 0.48, u));
      n.B.scale.setScalar(win ? 1 + 0.14 * S(0.48, 0.66, u) * (1 - S(0.8, 0.94, u)) : 1);
      n.legs.forEach((l, k) => { const [x, lift] = gait(back > 0 ? 1.2 - r : dist, 0.11, k % 3 ? 0.5 : 0), w = walking * stand * (S(0.24, 0.26, u)); l.rotation.z = Math.atan2(x, 0.18) * (back > 0 ? back : hump(0.23, 0.39, u)) + 0.7 * hump(0.18, 0.3, u) * (k < 2 ? 1 : -1); l.scale.y = 0.2 + 0.8 * stand - 0.3 * lift * back; l.scale.x = l.scale.z = 1; });
      const chew = win ? S(0.48, 0.53, u) * (1 - S(0.7, 0.75, u)) : 0, sad = win ? 0 : S(0.48, 0.54, u) * (1 - S(0.72, 0.8, u));
      n.H.position.set(lerp(0.3, 0.24, stand), lerp(0.02, 0.06, stand) - 0.1 * chew, 0); n.H.rotation.z = -0.1 * (1 - stand) - 0.75 * chew + 0.14 * sin(u * TAU * 18) * chew - 0.55 * sad;
      const asleep = 1 - S(0.15, 0.19, u) + (win ? S(0.93, 0.97, u) : S(0.8, 0.85, u)); n.eyes.forEach((e) => e.shut(max(asleep, blink(u, 0.33 + lag, 0.64 + lag), sad * 0.5)));
      n.ears.forEach((e, k) => { e.rotation.x = (k ? 1 : -1) * (0.3 * (1 - stand) - 0.5 * hump(0.2, 0.34, u)); }); n.tailg.rotation.y = 0.6 * sin(u * TAU * 14) * chew;
      const zk = u < 0.14 ? (u + 0.12) / 0.26 : u > 0.88 ? (u - 0.88) / 0.26 : 0; Z[i](i % 2 === 0 ? zk : 0, n.g.position.x, 0.62, n.g.position.z);
    });
    size(tuft, key(u, [[0, 0], [0.12, 0], [0.17, 1.5], [0.21, 1.15], [0.24, 1.25], [0.48, 1.2], [0.68, 0], [1, 0]]));
  } };
}
// ---- snake
const SN = '#3fbf5a', SN2 = '#ffd23f', SKIN = '#e9e0c4';
function snakeHead(p) {
  const H = grp(p); ball(H, SN, 0.21, 0.02, 0, 0, 1.25, 0.85, 1.05); ball(H, SN2, 0.075, -0.04, 0.17, 0, 1.2, 0.6, 1); ball(H, '#d8ef9a', 0.14, 0.09, -0.08, 0, 1.3, 0.6, 1);
  const eyes = [-1, 1].map((s) => eye(H, 0.11, 0.1, s * 0.16, 0.095, [0.4, 0, s], '#ff9a2e'));
  const T = grp(H, 0.24, -0.06, 0); rod(T, '#ff4a5e', [0, 0, 0], [0.16, 0, 0], 0.024); for (const s of [-1, 1]) rod(T, '#ff4a5e', [0.15, 0, 0], [0.27, 0.02, s * 0.08], 0.02, 0.005);
  return { H, T, eyes, flick: (u) => { const k = max(0, sin(u * TAU * 7)) ** 2; T.scale.set(0.25 + 0.9 * k, 1, 1); }, shut: (k) => eyes.forEach((e) => e.shut(k)) };
}
const snakeSegs = (p, n) => Array.from({ length: n }, (_, i) => { const g = grp(p), r = 0.175 * (1 - 0.6 * (i / n) ** 1.5); ball(g, SN, r, 0, 0, 0); if (i % 2) ball(g, SN2, r * 0.55, 0, r * 0.72, 0, 1, 0.6, 1); return g; });
function passenger(p, c) { const g = loose(grp(p)), body = grp(g); ball(body, c, 0.12, 0, 0, 0, 1, 1.1, 1); const eyes = [-1, 1].map((s) => eye(body, 0.03 + 0.045 * s, 0.04, 0.105, 0.04, [0.3, 0, 1])); const feet = [-1, 1].map((s) => ball(g, INK, 0.045, s * 0.06, -0.13, 0.03, 1.3, 0.6, 1.2)); return { g, body, eyes, feet }; }
// the skin: pale paper rings with the same spots along the back, faded
function skinRing(p, i, r, len) { const g = loose(grp(p)); const t = add(g, new THREE.CylinderGeometry(r, r, len, 16, 1, true), i % 2 ? SKIN : '#c4b284'); t.rotation.z = -PI / 2; if (i % 2) ball(g, '#a8905c', 0.085, 0, r, 0, 0.9, 0.3, 1.1); return g; }
// the way round: front straight (where the skin is), right turn, back straight, left turn
const SW = 1.8, SR = 0.55, SL = 2 * SW + TAU * SR;
function snakePath(s) { s = ((s % SL) + SL) % SL; if (s < SW) return [-SW / 2 + s, SR, 1, 0]; s -= SW; if (s < PI * SR) { const a = s / SR; return [SW / 2 + SR * sin(a), SR * cos(a), cos(a), -sin(a)]; } s -= PI * SR; if (s < SW) return [SW / 2 - s, -SR, -1, 0]; s -= SW; const a = s / SR; return [-SW / 2 - SR * sin(a), -SR * cos(a), -cos(a), sin(a)]; }
// head distance along the path: starts poking out of the skin, slides out, waits at the back watching, comes round into the same place
function snakeMove(G, N, [a, b, c, d] = [0.07, 0.27, 0.74, 0.92]) {
  const segs = snakeSegs(G, N), h = snakeHead(G), S0 = 1.75, WAIT = 5.05;
  return (u) => {
    const s = key(u, [[0, S0], [a, S0], [b, WAIT], [c, WAIT], [d, S0 + SL], [1, S0 + SL]]), move = hump(a, b, u) + hump(c, d, u);
    const up = S(b - 0.01, b + 0.06, u) * (1 - S(c - 0.04, c + 0.01, u));
    segs.forEach((g, i) => { const [x, z, tx, tz] = snakePath(s - (i + 1) * 0.12), w = 0.04 * sin((s - i * 0.12) * 9) * move; g.position.set(x - tz * w, 0.18 + up * 0.5 * max(0, 1 - i / 6) ** 1.4, z + tx * w); g.rotation.y = -Math.atan2(tz, tx); });
    const [hx, hz, tx, tz] = snakePath(s); h.H.position.set(hx, 0.23 + 0.55 * up + 0.04 * sin(u * TAU * 5) * up, hz);
    const run = -Math.atan2(tz, tx), look = -1.75; // while waiting it turns round to watch the skin
    h.H.rotation.y = run + Math.atan2(sin(look - run), cos(look - run)) * up - 0.45 * (1 - S(a - 0.02, a + 0.03, u) + S(d - 0.02, d + 0.03, u));
    h.flick(u); h.shut(blink(u, 0.04, 0.45, 0.66));
  };
}
function snakeArch() {
  const G = new THREE.Group(), snake = snakeMove(G, 13), skin = grp(G), rings = Array.from({ length: 10 }, (_, i) => skinRing(skin, i, 0.245, 0.142));
  const P = ['#ff6fb5', '#56c8ff', '#ffa03c'].map((c) => passenger(G, c));
  return { G, tick(u) {
    // in its old skin with three riding on top; slides out and waits; the riders climb down one at a time; only then the empty skin falls in
    snake(u);
    rings.forEach((r, i) => {
      const flat = S(0.62 + (9 - i) * 0.006, 0.68 + (9 - i) * 0.006, u), sink = S(0.74, 0.8, u), born = S(0.9 + i * 0.003, 0.96 + i * 0.003, u), late = u > 0.85;
      const k = late ? 0 : flat, grow = late ? born : 1 - sink;
      r.visible = grow > 0.01; const q = late ? 0.55 + 0.45 * born : 1;
      r.scale.set(late ? max(0.001, clamp(born * 3)) : 1, max(0.001, q * (1 - 0.8 * k) * (late ? 1 : 1 - sink)), q * (1 + 0.3 * k * (i % 2 ? 1 : 0.4)));
      r.position.set(-0.82 + i * 0.14, 0.2 * (late ? 1 : 1 - 0.8 * k) * (late ? 1 : 1 - sink), SR + 0.1 * k * sin(i * 2.5)); r.rotation.y = 0.55 * k * sin(i * 1.7);
    });
    P.forEach((q, i) => {
      const x0 = -0.66 + (2 - i) * 0.0 + i * 0.46, t = 0.31 + i * 0.1, off = S(t, t + 0.08, u), on = S(0.93 + i * 0.012, 0.975 + i * 0.012, u), back = off * (1 - on);
      q.g.position.set(x0 - 0.12 * back, lerp(0.57, 0.16, back) + 0.45 * sin(PI * back) + 0.14 * hump(t - 0.04, t, u), SR + 0.78 * back);
      q.body.rotation.z = 0.12 * sin(u * TAU * 6 + i * 2); q.body.scale.y = 1 - 0.25 * hump(t - 0.05, t - 0.01, u) - 0.25 * hump(t + 0.07, t + 0.12, u); q.eyes.forEach((e) => e.shut(blink(u, 0.1 + i * 0.05, 0.88)));
    });
  } };
}
function snakeVfs() {
  const G = new THREE.Group(), snake = snakeMove(G, 13, [0.08, 0.22, 0.84, 0.97]), xs = [-0.77, 0.06, 0.89], RS = 0.4;
  G.rotation.y = 0.22;
  const worn = [-0.36, -0.02, 0.32], OPEN = 2.0, FRONT = -0.5;
  const lengths = xs.map(() => {
    const g = loose(grp(G)), shell = grp(g), mats = [];
    for (let i = 0; i < 3; i++) { const c = add(shell, new THREE.CylinderGeometry(RS, RS, 0.163, 24, 1, true, FRONT + OPEN / 2, TAU - OPEN), i % 2 ? SKIN : '#c4b284', (i - 1) * 0.16, 0, 0); c.rotation.z = -PI / 2; mats.push(own([c], i % 2 ? SKIN : '#c4b284')); }
    // round mouths at both ends, so each length stays a tube
    for (const q of [-1, 1]) add(shell, new THREE.TorusGeometry(RS, 0.028, 6, 28), '#8f7a48', q * 0.245, 0, 0).rotation.y = PI / 2;
    // a green tick once it has been read
    const tick = loose(grp(G)); rod(tick, '#6dff7a', [-0.14, 0.02, 0], [-0.03, -0.1, 0], 0.05); rod(tick, '#6dff7a', [-0.03, -0.1, 0], [0.17, 0.14, 0], 0.05);
    return { g, shell, mats, tick };
  });
  // the reader: round glasses and an open page
  const rd = loose(grp(G)), body = grp(rd), P = '#ff6fb5';
  ball(body, P, 0.17, 0, 0.29, 0, 1, 1.12, 0.95);
  const lens = [-1, 1].map((q) => { const e = grp(body, q * 0.09, 0.37, 0.17); add(e, new THREE.TorusGeometry(0.082, 0.022, 8, 20), INK, 0, 0, 0.02); ball(e, '#ffffff', 0.072, 0, 0, 0, 1, 1, 0.35); const p = ball(e, INK, 0.032, 0, -0.012, 0.035); return { e, p }; });
  rod(body, INK, [-0.02, 0.38, 0.19], [0.02, 0.38, 0.19], 0.016);
  const page = grp(body, 0, 0.16, 0.22); bx(page, '#ffffff', 0.32, 0.17, 0.02, 0, 0, 0); for (const y of [0.04, -0.03]) bx(page, '#59648c', 0.24, 0.022, 0.03, 0, y, 0.004); for (const q of [-1, 1]) ball(page, P, 0.042, q * 0.17, -0.02, 0.01);
  const feet = [-1, 1].map((q) => ball(rd, INK, 0.055, 0, 0.04, 0, 1.3, 0.7, 1.3));
  const stars = [[0.0, 0.95, -0.2], [-0.75, 0.75, -0.7], [0.55, 0.6, -0.8]].map((p) => { const g = loose(grp(G, ...p)); rod(g, '#fff6a8', [-0.14, 0, 0], [0.14, 0, 0], 0.03); rod(g, '#fff6a8', [0, -0.14, 0], [0, 0.14, 0], 0.03); return g; });
  const READ = [[0.33, 0.42], [0.47, 0.56], [0.61, 0.70]], lit = '#ffe34a';
  return { G, tick(u) {
    snake(u);
    stars.forEach((g, i) => size(g, hump(0.2 + i * 0.025, 0.31 + i * 0.025, u)));
    // the old skin opens into three lengths, their fronts rolling round to the viewer
    const apart = S(0.22, 0.29, u), flat = S(0.775, 0.815, u), gone = S(0.865, 0.905, u), born = S(0.915, 0.975, u), late = u > 0.91;
    lengths.forEach((l, i) => {
      const open = late ? 0 : apart, fl = late ? 0 : flat, wide = lerp(0.72, 1, open), len = lerp(0.69, 1, open);
      const k = late ? max(0.001, born) : max(0.001, 1 - gone);
      l.g.visible = k > 0.01; l.g.position.set(lerp(worn[i], xs[i], open), RS * wide * (1 - 0.86 * fl) * k, SR);
      l.g.scale.set(len * (late ? clamp(born * 2) + 0.001 : 1 - 0.4 * gone), wide * k * (1 - 0.86 * fl), wide * k * (1 + 0.18 * fl));
      l.shell.rotation.x = (PI / 2 - FRONT) * (1 - open);
      const [r0, r1] = READ[i], inside = S(r0 - 0.015, r0 + 0.01, u) * (1 - S(r1 - 0.01, r1 + 0.015, u)), done = S(r1 - 0.035, r1 - 0.01, u) * (1 - S(0.775, 0.805, u));
      l.mats.forEach((mm, j) => mix(mm, j % 2 ? SKIN : '#c4b284', lit, inside));
      size(l.tick, done * (1 + 0.5 * hump(r1 - 0.035, r1 + 0.02, u))); l.tick.position.set(xs[i], 0.98, SR);
    });
    const x = key(u, [[0, -1.42], [0.29, -1.42], [0.33, xs[0]], [0.42, xs[0]], [0.47, xs[1]], [0.56, xs[1]], [0.61, xs[2]], [0.70, xs[2]], [0.765, 1.55], [0.85, 1.55], [0.97, -1.42], [1, -1.42]]);
    const out = S(0.85, 0.885, u) * (1 - S(0.94, 0.975, u));
    const walking = hump(0.29, 0.33, u) + hump(0.42, 0.47, u) + hump(0.56, 0.61, u) + hump(0.70, 0.765, u) + hump(0.85, 0.97, u);
    const step = sin(x * 17);
    rd.position.set(x, 0, SR + 1.0 * out); rd.scale.setScalar(1.08);
    const turn = hump(0.29, 0.33, u) + hump(0.42, 0.47, u) + hump(0.56, 0.61, u) + hump(0.70, 0.765, u) - hump(0.85, 0.97, u);
    body.rotation.y = 0.6 * turn; body.position.y = 0.035 * Math.abs(step) * min(1, walking); body.rotation.z = 0.08 * step * min(1, walking);
    feet.forEach((f, i) => { const q = i ? 1 : -1; f.position.set(q * 0.08 + 0.07 * step * q * min(1, walking), 0.04 + 0.06 * max(0, step * q) * min(1, walking), 0.03); });
    // inside each length the eyes go down the page, line by line
    let rx = 0, ry = 0; READ.forEach(([r0, r1]) => { const w = S(r0, r0 + 0.015, u) * (1 - S(r1 - 0.015, r1, u)), f = clamp((u - r0) / (r1 - r0)); rx += w * 0.03 * sin(f * TAU * 2.5); ry += w; });
    lens.forEach(({ e, p }) => { p.position.set(rx, -0.012 - 0.025 * ry, 0.035); e.scale.y = 1 - 0.85 * max(blink(u, 0.15, 0.8), 0); });
    page.rotation.x = -0.3 * ry;
  } };
}
// ---- alarm clock
function clock() {
  const G = new THREE.Group(), T = '#26b8c8', T2 = '#146a78', brass = '#ffcf4a';
  const R = grp(G); R.rotation.y = 0.35; const B = grp(R, 0, 0.86, 0), body = grp(B);
  const d = add(body, new THREE.CylinderGeometry(0.5, 0.5, 0.34, 28), T); d.rotation.x = PI / 2; const f = add(body, new THREE.CylinderGeometry(0.4, 0.4, 0.04, 28), PALE, 0, 0, 0.18); f.rotation.x = PI / 2;
  for (let k = 0; k < 12; k++) if (k % 11 > 1 || k === 0) ball(body, T2, k % 3 ? 0.022 : 0.04, 0.33 * sin((k * TAU) / 12), 0.33 * cos((k * TAU) / 12), 0.2);
  const eyes = [-1, 1].map((s) => eye(body, s * 0.17, 0.33, 0.23, 0.11, [0, -0.1, 1])); const hand = grp(body, 0, -0.04, 0.22); rod(hand, INK, [0, 0, 0], [0, 0.17, 0], 0.035); const hand2 = grp(body, 0, -0.04, 0.23); rod(hand2, INK, [0, 0, 0], [0, 0.26, 0], 0.02); ball(body, brass, 0.05, 0, -0.04, 0.24);
  const mouth = ball(body, INK, 0.06, 0, -0.39, 0.2, 1, 1, 0.3);
  const bells = [-1, 1].map((s) => { const g = grp(B, s * 0.36, 0.48, 0); rod(g, T2, [-s * 0.08, -0.14, 0], [0, 0, 0], 0.04); ball(g, brass, 0.19, 0, 0, 0, 1, 0.75, 1); ball(g, T2, 0.05, 0, 0.16, 0); return g; }); tube(B, T2, [[-0.4, 0.58, 0], [-0.25, 0.82, 0], [0, 0.9, 0], [0.25, 0.82, 0], [0.4, 0.58, 0]], 0.035); const hammer = grp(B, 0, 0.45, 0); rod(hammer, T2, [0, 0, 0], [0, 0.24, 0], 0.035); ball(hammer, brass, 0.085, 0, 0.26, 0);
  const arms = [-1, 1].map((s) => { const g = grp(B, s * 0.47, -0.02, 0.05); rod(g, T2, [0, 0, 0], [s * 0.4, 0, 0], 0.05); ball(g, PALE, 0.11, s * 0.43, 0, 0); return g; });
  const legs = [-1, 1].map((s) => { const g = grp(R, s * 0.22, 0.46, 0); rod(g, T2, [0, 0, 0], [0, -0.34, 0], 0.085); ball(g, brass, 0.14, 0, -0.37, 0.06, 1.1, 0.65, 1.4); return g; });
  const rays = [-1, 1].flatMap((s) => [0, 1, 2].map((k) => { const g = loose(grp(B, s * 0.62, 0.5 + k * 0.1, 0)); g.rotation.z = s * (k - 0.6) * 0.45; rod(g, '#fff3a0', [s * 0.04, 0, 0], [s * 0.3, 0, 0], 0.03); return g; }));
  const zz = zees(G, 2, 0.1);
  return { G, tick(u) {
    // tick-tock; a squat; RINGS, bouncing and hammering both bells; then sits and dozes; wakes and stands
    const ring = S(0.3, 0.33, u) * (1 - S(0.56, 0.6, u)), sit = key(u, [[0, 0], [0.62, 0], [0.7, 1], [0.9, 1], [0.97, 0], [1, 0]]), calm = 1 - S(0.2, 0.26, u) + S(0.97, 1, u);
    const squat = key(u, [[0, 0], [0.2, 0], [0.28, 1], [0.32, -0.5], [0.36, 0], [1, 0]]);
    const tock = sin(u * TAU * 7);
    const bounce = ring * Math.abs(sin(u * TAU * 12)) * 0.26;
    B.position.set(ring * 0.05 * sin(u * TAU * 36), 0.86 - 0.3 * sit - 0.14 * max(0, squat) + bounce - 0.02 * sin(u * TAU * 5) * sit, 0);
    B.rotation.z = 0.1 * tock * calm + 0.14 * sin(u * TAU * 24) * ring + 0.18 * sit; body.scale.set(1 + 0.08 * squat, 1 - 0.08 * squat, 1);
    legs.forEach((l, i) => { const s = i ? 1 : -1, lift = max(0, s * tock) * calm; l.position.y = 0.46 - 0.26 * sit - 0.06 * max(0, squat) + 0.07 * lift + bounce; l.rotation.x = -1.45 * sit; l.rotation.z = s * 0.4 * sit; });
    arms.forEach((a, i) => { const s = i ? 1 : -1, hit = 0.62 + 0.56 * sin(u * TAU * 24 + (i ? 0 : PI)); a.rotation.z = s * (lerp(-0.35, hit, ring) - 0.5 * sit - 0.4 * max(0, squat) + 0.1 * tock * calm); });
    bells.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = -s * 0.6 + 0.3 * sin(u * TAU * 30 + i * PI) * ring; b.scale.setScalar(1 + 0.18 * ring); }); hammer.rotation.z = 0.48 * sin(u * TAU * 30) * ring;
    rays.forEach((r, i) => size(r, ring * (0.75 + 0.35 * sin(u * TAU * 18 + i * 1.3))));
    hand.rotation.z = -TAU * u - 2; hand2.rotation.z = -TAU * u * 3 + 1;
    size(mouth, max(ring * (0.9 + 0.3 * sin(u * TAU * 24)), hump(0.62, 0.72, u)), 1, 1.2, 0.3); eyes.forEach((e) => { e.g.scale.setScalar(1 + 0.3 * S(0.23, 0.3, u) * (1 - S(0.57, 0.62, u))); e.shut(max(S(0.69, 0.73, u) * (1 - S(0.9, 0.93, u)), blink(u, 0.08, 0.16, 0.945), hump(0.62, 0.72, u) * 0.8)); });
    zz(clamp((u - 0.72) / 0.18), 0.55, 1.0, 0.35);
  } };
}
// ---- hamster: the same ginger-and-cream face everywhere
const HAM = '#ee9a45', CREAM = '#fdf0d4';
function hamster(p) { // feet at y 0, nose along +x, head turned toward the viewer
  const g = grp(p), B = grp(g); ball(B, HAM, 0.3, -0.08, 0.33, 0, 1.15, 1, 1); ball(B, CREAM, 0.24, 0, 0.25, 0.03, 1.1, 0.85, 1.05); const tail = ball(B, CREAM, 0.07, -0.43, 0.3, 0);
  const H = grp(B, 0.2, 0.52, 0); H.rotation.y = -0.6; ball(H, HAM, 0.24, 0, 0, 0); ball(H, CREAM, 0.1, 0.19, -0.07, 0, 0.9, 0.8, 1.2); ball(H, '#ef7f9a', 0.045, 0.28, -0.04, 0); ball(H, CREAM, 0.08, 0.14, 0.14, 0, 0.8, 1.2, 0.55);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.18, 0.06, s * 0.13), o = grp(e); ball(o, INK, 0.064, 0, 0, 0); ball(o, '#ffffff', 0.023, 0.05, 0.028, s * 0.02); const lid = bx(e, INK, 0.06, 0.022, 0.13, 0.035, 0, 0); return { shut(k) { o.scale.y = 1 - 0.88 * clamp(k); size(lid, S(0.35, 1, k)); } }; });
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.19, s * 0.15); ball(e, HAM, 0.095, 0, 0.03, s * 0.02, 0.6, 1, 1); ball(e, '#ef9fb0', 0.055, 0.04, 0.03, s * 0.02, 0.5, 1, 1); return e; });
  const cheeks = [-1, 1].map((s) => { const c = grp(H, 0.06, -0.1, s * 0.16); ball(c, CREAM, 0.12, 0, 0, 0); return c; });
  const paws = [[0.2, 1], [0.2, -1], [-0.2, 1], [-0.2, -1]].map(([x, s]) => { const f = grp(B, x, 0.12, s * 0.16); ball(f, '#f4a8b6', 0.075, 0.03, -0.07, 0, 1.4, 0.8, 1); rod(f, HAM, [0.02, -0.06, 0], [0, 0.17, 0], 0.055, 0.075); return f; });
  return { g, B, H, eyes, ears, cheeks, paws, tail, shut: (k) => eyes.forEach((e) => e.shut(k)) };
}
const stretch = (o, a, b) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = max(d.length(), 1e-3); o.position.copy(A).addScaledVector(d, 0.5); o.scale.y = l; o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
// The hamster runs, a peg on the rim knocks a lever once a lap and a numbered lamp lights; on the third knock the rocket fires.
function hamJit() {
  const G = new THREE.Group(), cy = 0.98, R = 0.86, CX = 0.4, W = grp(G, CX, cy, 0), parts = [];
  G.rotation.y = 0.45; // the wheel is seen almost face on, the runner from the side
  for (const z of [-0.36, 0.36]) parts.push(add(W, new THREE.TorusGeometry(R, 0.045, 8, 48), '#35c8e8', 0, 0, z));
  for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16; parts.push(rod(W, '#35c8e8', [R * cos(a), R * sin(a), -0.36], [R * cos(a), R * sin(a), 0.36], 0.02)); }
  for (let i = 0; i < 4; i++) { const a = PI / 2 + (i * TAU) / 4; parts.push(rod(W, '#35c8e8', [0, 0, -0.38], [R * cos(a), R * sin(a), -0.38], 0.05)); }
  const mat = own(parts, '#35c8e8');
  rod(W, '#ffe14a', [0, R, 0.36], [0, R + 0.17, 0.36], 0.065); ball(W, '#ffe14a', 0.1, 0, R + 0.17, 0.36); // the peg that is counted
  for (const s of [-1, 1]) rod(G, '#9aa0c0', [CX + s * 0.6, 0, -0.46], [CX, cy, -0.46], 0.05); rod(G, PALE, [CX, cy, -0.48], [CX, cy, -0.36], 0.08);
  // the counter over the wheel: the peg knocks its lever, the next number lights
  bx(G, '#59638c', 1.56, 0.5, 0.12, CX, 2.42, 0.2); rod(G, '#9aa0c0', [CX, cy, -0.46], [CX, 2.42, -0.46], 0.035); rod(G, '#9aa0c0', [CX, 2.42, -0.46], [CX, 2.42, 0.16], 0.035);
  const lever = grp(G, CX, 2.2, 0.38); rod(lever, '#ff4a5e', [0, 0, 0], [0, -0.19, 0], 0.04); ball(lever, '#ff4a5e', 0.06, 0, -0.2, 0); ball(G, PALE, 0.07, CX, 2.2, 0.34);
  const GLYPH = [[[-0.05, 0.06, 0.01, 0.12], [0.01, 0.12, 0.01, -0.12]], [[-0.07, 0.08, 0, 0.12], [0, 0.12, 0.07, 0.07], [0.07, 0.07, -0.07, -0.12], [-0.07, -0.12, 0.08, -0.12]], [[-0.07, 0.11, 0.07, 0.11], [0.07, 0.11, -0.01, 0.01], [-0.01, 0.01, 0.07, -0.05], [0.07, -0.05, 0.01, -0.12], [0.01, -0.12, -0.07, -0.09]]];
  const lamps = [0, 1, 2].map((k) => { const g = grp(G, CX - 0.47 + k * 0.47, 2.42, 0.28), o = ball(g, '#2a2e48', 0.21, 0, 0, 0, 1, 1, 0.4), dg = grp(g, 0, 0, 0.11); for (const [x0, y0, x1, y1] of GLYPH[k]) rod(dg, INK, [x0, y0, 0], [x1, y1, 0], 0.028); return { g, dg, mat: own([o], '#2a2e48') }; });
  // the rocket, bolted to the stand behind the wheel
  const rocket = grp(G, -0.92, 0.72, -0.1); rod(rocket, '#e8eef8', [-0.2, 0, 0], [0.22, 0, 0], 0.19); rod(rocket, '#e0453a', [0.22, 0, 0], [0.48, 0, 0], 0.19, 0.01); rod(rocket, '#59638c', [-0.32, 0, 0], [-0.2, 0, 0], 0.18, 0.12); for (const s of [-1, 1]) bx(rocket, '#e0453a', 0.2, 0.16, 0.06, -0.12, s * 0.22, 0);
  rod(G, '#9aa0c0', [-0.92, 0, -0.1], [-0.92, 0.55, -0.1], 0.05);
  const flame = loose(grp(rocket, -0.32, 0, 0)); rod(flame, '#ff8a1e', [0, 0, 0], [-0.55, 0, 0], 0.2, 0.01); rod(flame, '#fff27a', [0, 0, 0.02], [-0.32, 0, 0.02], 0.13, 0.01);
  // the runner: side on, up on four long legs
  const h = hamster(G), floor0 = cy - R + 0.04; h.paws.forEach((q) => { q.visible = false; }); h.H.rotation.y = -0.2;
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => ({ f, s, rod: add(G, new THREE.CylinderGeometry(0.06, 0.085, 1, 8), s > 0 ? '#c9742c' : '#a85e22'), foot: ball(G, '#ff9fb4', 0.085, 0, 0, 0, 1.5, 0.75, 1) }));
  const whirl = Array.from({ length: 10 }, () => loose(ball(G, '#ff9fb4', 0.075, 0, 0, 0, 1.5, 0.75, 1)));
  const lines = [0, 1, 2].map((k) => { const l = loose(grp(G, CX - 0.5, 0.36 + k * 0.22, 0.5)); rod(l, '#ffd27a', [-0.42, 0, 0], [0, 0, 0], 0.035); return l; });
  const arcs = [0, 1, 2, 3].map(() => loose(add(G, new THREE.TorusGeometry(R + 0.13, 0.035, 6, 20, 1.0), '#fff3a0', CX, cy, 0.3)));
  // turns of the wheel: one every second and a half, then the rocket; the loop ends on a whole turn at the starting speed
  const T = 8, base = 1 / 1.5, env = (t) => S(4.6, 5.0, t) * (1 - S(6.6, 7.5, t)), N = 1600, sum = [0];
  for (let i = 1; i <= N; i++) sum.push(sum[i - 1] + env((i - 0.5) * T / N) * T / N);
  const extra = 15 - base * T;
  return { G, tick(u) {
    const t = u * T, q = u * N, i0 = min(N - 1, floor(q)), turns = base * t + (extra * lerp(sum[i0], sum[i0 + 1], q - i0)) / sum[N];
    W.rotation.z = -TAU * turns;
    const boost = S(4.6, 5.0, t) * (1 - S(6.6, 7.2, t));
    mix(mat, '#35c8e8', '#ff8a1e', boost);
    // the peg pushes the lever ahead of it until the tip rides over, then the lever springs back
    const ph0 = turns - Math.round(turns), px = (R + 0.17) * sin(TAU * ph0), rel = Math.asin(0.28 / (R + 0.17)) / TAU;
    lever.rotation.z = Math.abs(ph0) <= rel ? max(0, Math.atan2(px, 0.19) + 0.83) : ph0 > rel ? 1.8 * Math.exp(-(ph0 - rel) * 22) * cos((ph0 - rel) * 40) : 0;
    lamps.forEach((l, i) => { const at = 1.5 * (i + 1), on = S(at - 0.06, at + 0.08, t) * (1 - S(7.3, 7.7, t)), pop = hump(at - 0.05, at + 0.5, t); mix(l.mat, '#2a2e48', '#6dff7a', on); l.g.scale.setScalar(1 + 0.35 * pop); size(l.dg, on); });
    size(flame, boost * (1 + 0.15 * sin(t * 38)));
    rocket.position.x = -0.92 + 0.015 * sin(t * 47) * boost;
    // bounding run: legs flung apart, then gathered under
    const ph = (t / 8) * 22 * TAU, sp = sin(ph), hx = CX - 0.04, air = max(0, sp);
    h.g.position.set(hx, floor0, 0.02); h.g.scale.setScalar(1.08);
    h.B.position.y = 0.16 + 0.09 * air * (1 - boost) + 0.02 * sin(t * 40) * boost; h.B.rotation.z = 0.12 * cos(ph) * (1 - boost) - 0.14 * boost; h.B.scale.set(1 + 0.1 * sp * (1 - boost) + 0.14 * boost, 1 - 0.05 * sp - 0.1 * boost, 1);
    legs.forEach((l) => {
      const lag = l.s > 0 ? 0 : 0.55, a = sin(ph - lag), lift = max(0, cos(ph - lag) * l.f);
      const hip = [hx + (l.f > 0 ? 0.14 : -0.24), floor0 + h.B.position.y + 0.22, l.s * 0.15];
      const foot = [hx + (l.f > 0 ? 0.18 + 0.3 * a : -0.26 - 0.3 * a), floor0 + 0.07 + 0.17 * lift, l.s * 0.2];
      const k = 1 - boost, end = foot.map((v, j) => lerp(hip[j], v, k)); stretch(l.rod, hip, end); l.rod.scale.x = l.rod.scale.z = max(0.01, k); l.rod.visible = k > 0.05; l.foot.position.set(...end); size(l.foot, k, 1.5, 0.75, 1);
    });
    whirl.forEach((o, i) => { const a = (i / 10) * TAU - t * 13.3, back = i % 2; o.position.set(hx - 0.04 + 0.4 * cos(a), floor0 + 0.2 + 0.15 * sin(a), back ? -0.2 : 0.24); size(o, boost, 1.5, 0.75, 1); });
    h.H.rotation.z = 0.09 * cos(ph) * (1 - boost) - 0.1 * boost;
    h.ears.forEach((e) => { e.rotation.z = 0.25 * air + 0.9 * boost; }); h.eyes.forEach((e) => e.shut(max(blink(u, 0.1, 0.95), 0.7 * boost)));
    lines.forEach((l, i) => size(l, boost * (0.9 + 0.3 * sin(t * 20 + i * 2))));
    arcs.forEach((o, i) => { size(o, boost); o.rotation.z = -t * 7 + (i * TAU) / 4; });
  } };
}
function hamMm() {
  const G = new THREE.Group(), h = hamster(G); h.g.position.x = -0.7;
  const page = () => { const g = loose(grp(G)); bx(g, '#e8f4ff', 0.26, 0.24, 0.05, 0, 0, 0); for (const y of [0.06, 0, -0.06]) bx(g, '#3b78c8', 0.18, 0.028, 0.07, 0, y, 0); return g; };
  const Q = [0, 1, 2, 3].map(page), block = loose(grp(G)), roll = grp(block); ball(roll, '#c455d8', 0.22, 0, 0, 0); for (const k of [0, 2, 4]) ball(roll, '#e8a0f4', 0.06, 0.2 * cos(k), 0.2 * sin(k), 0); const beyes = [-1, 1].map((s) => eye(block, -0.13, 0.06, 0.17 + s * 0.07, 0.065, [-0.6, 0, 1]));
  const SX = 0.5, SZ = -0.35, HOME = 1.4;
  return { G, tick(u) {
    // four pages one after another into the cheeks; fat and pleased; someone rolls up needing room and bumps; out they all go, back where they were
    const n = [0, 1, 2, 3].reduce((v, i) => v + S(0.1 + i * 0.08, 0.14 + i * 0.08, u) - S(0.67 + i * 0.03, 0.71 + i * 0.03, u), 0), full = n / 4;
    const push = key(u, [[0, 0], [0.62, 0], [0.66, 1], [0.74, 0.5], [0.86, 0], [1, 0]]);
    h.cheeks.forEach((c, i) => { const s = i ? 1 : -1, k = 1 + 0.72 * full + 0.12 * hump(0.63, 0.68, u); c.scale.setScalar(k); c.position.set(0.05 - 0.03 * full, -0.1 - 0.08 * full, s * (0.16 + 0.09 * full)); });
    h.B.scale.set(1, 1 + 0.02 * sin(u * TAU * 5) - 0.12 * hump(0.62, 0.68, u), 1); const munch = sin(u * TAU * 22) * S(0.1, 0.13, u) * (1 - S(0.4, 0.43, u));
    h.H.rotation.z = 0.12 * munch + 0.22 * S(0.44, 0.5, u) * (1 - S(0.56, 0.6, u)) + 0.22 * S(0.66, 0.7, u) * (1 - S(0.82, 0.86, u));
    h.g.position.x = -0.7 - 0.14 * push; h.g.position.y = 0.16 * hump(0.62, 0.71, u); h.g.rotation.z = 0.12 * push;
    h.paws.forEach((q, i) => { q.rotation.z = (i < 2 ? 1 : 0) * (0.5 * S(0.1, 0.14, u) * (1 - S(0.38, 0.44, u))); });
    h.shut(max(blink(u, 0.04, 0.92), S(0.44, 0.48, u) * (1 - S(0.55, 0.58, u)), hump(0.62, 0.7, u))); h.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * 0.5 * hump(0.62, 0.78, u); });
    const mouth = [h.g.position.x + 0.45, 0.45 + h.g.position.y, 0.2];
    Q.forEach((q, i) => {
      const sy = 0.12 + i * 0.24, j = 3 - i, t = S(0.05 + j * 0.08, 0.14 + j * 0.08, u), back = S(0.67 + i * 0.03, 0.79 + i * 0.03, u), a = t * (1 - back);
      q.position.set(lerp(SX, mouth[0], a), lerp(sy, mouth[1], a) + 0.55 * sin(PI * a), lerp(SZ, mouth[2], a)); q.rotation.set(0, -0.3, back > 0 && back < 1 ? TAU * back : 0);
      const k = 1 - S(0.78, 1, a); q.visible = k > 0.01; q.scale.setScalar(max(0.001, k));
    });
    const bxp = key(u, [[0, HOME], [0.48, HOME], [0.62, 0.17], [0.66, 0.26], [0.72, 0.16], [0.82, 0.16], [0.95, HOME], [1, HOME]]);
    const rolling = S(0.49, 0.52, u) * (1 - S(0.6, 0.63, u)) + S(0.83, 0.86, u) * (1 - S(0.93, 0.96, u));
    block.position.set(bxp, 0.22 + 0.1 * Math.abs(sin(bxp * 7)) * rolling, 0.25); roll.rotation.z = -bxp / 0.22; beyes.forEach((e) => e.shut(blink(u, 0.2, 0.57, 0.8)));
  } };
}
function hamCmos() {
  const G = new THREE.Group(), CX = 0.05;
  // the chip: a black package on a row of silver legs
  loose(bx(G, '#23252f', 1.2, 0.22, 0.85, CX, 0.17, 0)); ball(G, '#6a6e84', 0.05, CX + 0.46, 0.285, 0.28, 1, 0.3, 1);
  for (let k = -2; k <= 2; k++) for (const s of [-1, 1]) { const x = CX + k * 0.24; bx(G, '#d8def4', 0.09, 0.06, 0.2, x, 0.17, s * 0.5); bx(G, '#d8def4', 0.09, 0.17, 0.06, x, 0.085, s * 0.6); }
  // power: a strip on the floor, a plug, a cable to the chip, and the hand that pulls it
  const PX = -1.25; bx(G, '#e8e4d8', 0.55, 0.22, 0.5, PX, 0.11, 0.15); for (const s of [-1, 1]) bx(G, INK, 0.05, 0.02, 0.14, PX + s * 0.09, 0.225, 0.15);
  const plug = loose(grp(G, PX, 0.32, 0.15)); bx(plug, '#e0453a', 0.34, 0.2, 0.3, 0, 0, 0); for (const s of [-1, 1]) bx(plug, '#d8def4', 0.05, 0.2, 0.12, s * 0.09, -0.18, 0);
  const cable = add(G, new THREE.BoxGeometry(0.1, 0.1, 0.1), '#e0453a'); cable.userData.detached = true;
  const hand = loose(grp(G)); ball(hand, '#ffffff', 0.19, 0, 0.3, 0, 1.15, 1, 1); for (const s of [-1, 1]) { rod(hand, '#ffffff', [s * 0.15, 0.3, 0.05], [s * 0.21, 0.02, 0.1], 0.07, 0.055); ball(hand, '#ffffff', 0.06, s * 0.21, 0.02, 0.1); } rod(hand, '#3b78c8', [-0.08, 0.44, 0], [-0.22, 0.66, 0], 0.13, 0.15);
  const h = hamster(G); h.g.position.set(CX, 0.28, 0);
  // the dim copy of every colour, for when the power is off
  const dim = new Map(); G.traverse((o) => { if (!o.isMesh) return; if (!dim.has(o.material)) dim.set(o.material, { mat: o.material.clone(), base: o.material.color.clone() }); o.material = dim.get(o.material).mat; });
  // the charge: cyan lightning bolts
  const shape = new THREE.Shape([[0.04, 0.17], [-0.09, -0.02], [-0.01, -0.01], [-0.05, -0.17], [0.09, 0.03], [0.01, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)));
  const bolt = (p, c) => loose(add(p, new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), c));
  const E = [0, 1, 2, 3].map(() => bolt(G, '#43f0ff'));
  const skin = h.cheeks.map((c) => own([c.children[0]], CREAM));
  const held = h.cheeks.map((c, i) => [0, 1].map((k) => { const b = bolt(c, '#0a9fd8'); b.position.set(0.118, 0.02 - 0.075 * k, (i ? 0.02 : -0.02) + (k ? 0.045 : -0.035)); b.rotation.y = PI / 2 - 0.42; return b; }));
  const zz = zees(G, 2, 0.11);
  const spot = [[1.3, 1.62, 0], [1.55, 1.2, 0], [1.25, 0.8, 0], [1.55, 0.4, 0]];
  return { G, tick(u) {
    // four bolts into the cheeks; a hand pulls the plug and all goes dark; asleep, cheeks still lit; plug back in; the same four come out
    const pull = key(u, [[0, 0], [0.36, 0], [0.41, 1], [0.67, 1], [0.72, 0], [1, 0]]), off = S(0.375, 0.405, u) * (1 - S(0.69, 0.715, u));
    const reach = key(u, [[0, 0], [0.29, 0], [0.355, 1], [0.43, 1], [0.49, 0.35], [0.6, 0.35], [0.66, 1], [0.73, 1], [0.8, 0], [1, 0]]);
    plug.position.set(PX, 0.32 + 0.62 * pull, 0.15); hand.position.set(PX - 0.22 * (1 - reach), 0.32 + 0.55 * pull + 0.55 * (1 - reach) + 0.07 * pull, 0.15);
    const a = new THREE.Vector3(PX + 0.16, plug.position.y, 0.15), b = new THREE.Vector3(CX - 0.6, 0.17, 0.15), m1 = new THREE.Vector3(PX + 0.52, plug.position.y * 0.8, 0.15), m2 = new THREE.Vector3(CX - 0.85, 0.05, 0.15);
    cable.geometry.dispose(); cable.geometry = new THREE.TubeGeometry(new THREE.CubicBezierCurve3(a, m1, m2, b), 20, 0.045, 6);
    dim.forEach(({ mat, base }) => mat.color.copy(base).lerp(new THREE.Color('#14162a'), 0.72 * off));
    const sleep = S(0.42, 0.49, u) * (1 - S(0.72, 0.77, u));
    const mouth = [CX + 0.46, 0.28 + 0.44, 0.24];
    let n = 0; E.forEach((e, i) => {
      const t = S(0.05 + i * 0.055, 0.12 + i * 0.055, u), out = S(0.8 + i * 0.03, 0.87 + i * 0.03, u), k = t * (1 - out); n += S(0.11 + i * 0.055, 0.13 + i * 0.055, u) - S(0.8 + i * 0.03, 0.82 + i * 0.03, u);
      e.position.set(lerp(spot[i][0], mouth[0], k), lerp(spot[i][1], mouth[1], k) + 0.25 * sin(PI * k) + 0.04 * sin(u * TAU * 5 + i) * (1 - k), lerp(spot[i][2], mouth[2], k)); e.rotation.y = 0.55;
      size(e, (1 - S(0.75, 1, k)) * 1.25 * (1 - 0.0 * off));
    });
    const fill = n / 4; h.cheeks.forEach((c, i) => { const s = i ? 1 : -1; c.scale.setScalar(1 + 0.75 * fill + 0.08 * hump(0.76, 0.8, u) + 0.05 * sin(u * TAU * 8) * off); c.position.set(0.06, -0.1 - 0.06 * fill, s * (0.16 + 0.09 * fill)); });
    skin.forEach((mat) => mix(mat, CREAM, '#8ffaff', fill));
    held.forEach((e, j) => e.forEach((b, k) => size(b, S(j * 0.2 + k * 0.4, j * 0.2 + k * 0.4 + 0.25, fill) * 0.62)));
    h.shut(max(sleep, blink(u, 0.02, 0.97), hump(0.33, 0.4, u) * 0, hump(0.8, 0.92, u) * 0.9));
    h.H.rotation.z = -0.4 * sleep - 0.0 + 0.25 * hump(0.74, 0.8, u) - 0.15 * hump(0.79, 0.93, u);
    h.H.rotation.y = -0.6 - 0.9 * hump(0.34, 0.46, u); h.H.position.y = 0.52 - 0.12 * sleep; h.B.scale.set(1 + 0.1 * sleep, 1 - 0.14 * sleep + 0.05 * sin(u * TAU * 8) * sleep, 1);
    zz(clamp((u - 0.48) / 0.19), 0.55, 1.15, 0.3);
  } };
}
// ---- ostrich: always the opposite of the lamp
function ostrich() {
  const G = new THREE.Group(), F = '#8a5a3c', F2 = '#f6ecd8', SKINP = '#f0a8a0', BEAK = '#f29a2e';
  rod(G, '#8890b0', [-1.05, 0, 0], [-1.05, 1.5, 0], 0.06); ball(G, '#8890b0', 0.12, -1.05, 0.03, 0, 1.5, 0.4, 1.5);
  const bulb = ball(G, '#fff27a', 0.27, -1.05, 1.65, 0), lamp = own([bulb], '#fff27a'), rays = Array.from({ length: 8 }, (_, k) => { const g = grp(G, -1.05, 1.65, 0); g.rotation.z = (k * TAU) / 8 + PI / 8; rod(g, '#fff27a', [0.38, 0, 0], [0.56, 0, 0], 0.035); return loose(g); });
  const B = grp(G, 0, 0.92, 0); ball(B, F, 0.36, 0, 0, 0, 1.25, 0.92, 0.95);
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.1, 0.06, s * 0.3); for (const [x, y, r] of [[-0.14, 0, 0.17], [-0.3, -0.02, 0.13], [-0.41, -0.05, 0.09]]) ball(w, F2, r, x, y, s * 0.03, 1.2, 0.75, 0.55); return w; });
  const tail = grp(B, -0.4, 0.08, 0); for (const [y, z] of [[0.08, 0], [0.02, 0.12], [0.02, -0.12], [0.18, 0.05]]) ball(tail, F2, 0.13, -0.08, y, z, 1.3, 0.8, 0.8);
  const legs = [-1, 1].map((s) => { const hip = [0.0, 0.7, s * 0.14], foot = [0.06, 0.05, s * 0.18]; const a = add(G, new THREE.CylinderGeometry(0.05, 0.06, 1, 8), SKINP), b = add(G, new THREE.CylinderGeometry(0.04, 0.05, 1, 8), SKINP), k = ball(G, SKINP, 0.065, 0, 0, 0); ball(G, SKINP, 0.07, foot[0] + 0.06, 0.04, foot[2], 2, 0.6, 1.1); return { hip, foot, a, b, k }; });
  const span = (o, p, q) => { const A = new THREE.Vector3(...p), D = new THREE.Vector3(...q).sub(A), len = D.length(); o.position.copy(A).addScaledVector(D, 0.5); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); };
  const SAND = '#e3bd72', heap = loose(grp(G, 1.08, 0, 0)); add(heap, new THREE.SphereGeometry(0.5, 16, 8, 0, TAU, 0, PI / 2), SAND).scale.set(1, 0.85, 0.9); ball(heap, '#f2d698', 0.2, -0.22, 0.03, 0.32, 1, 0.5, 1);
  const puff = Array.from({ length: 7 }, (_, k) => loose(ball(G, SAND, 0.075, 0, 0, 0)));
  const neck = Array.from({ length: 16 }, (_, i) => ball(G, SKINP, 0.09 - 0.02 * sin((PI * i) / 15), 0, 0, 0));
  const H = grp(G); ball(H, SKINP, 0.17, 0, 0, 0, 1.1, 0.95, 0.95); const up = rod(H, BEAK, [0.13, -0.02, 0], [0.4, -0.06, 0], 0.075, 0.02); const jaw = grp(H, 0.13, -0.07, 0); rod(jaw, BEAK, [0, 0, 0], [0.23, -0.03, 0], 0.05, 0.015);
  const eyes = [-1, 1].map((s) => eye(H, 0.07, 0.08, s * 0.13, 0.085, [0.6, 0, s])); const hair = [0, 1, 2].map((k) => { const g = grp(H, -0.05 - 0.04 * k, 0.13, 0); rod(g, F, [0, 0, 0], [-0.04 - 0.02 * k, 0.14, (k - 1) * 0.05], 0.022, 0.006); return g; });
  return { G, tick(u) {
    // lamp dark: stands tall; lamp lights: down goes the head; dark again: up it springs
    const on = S(0.24, 0.29, u) * (1 - S(0.66, 0.71, u));
    mix(lamp, '#4a4660', '#fff27a', on); rays.forEach((r, i) => size(r, on * (1 + 0.15 * sin(u * TAU * 8 + i)))); bulb.scale.setScalar(1 + 0.15 * hump(0.23, 0.33, u));
    const low = key(u, [[0, 0], [0.27, 0], [0.31, -0.08], [0.44, 1.05], [0.48, 0.96], [0.52, 1], [0.69, 1], [0.79, -0.12], [0.85, 0.03], [0.9, 0], [1, 0]]);
    B.position.y = 0.92 - 0.2 * low + 0.015 * sin(u * TAU * 4); B.rotation.z = -0.32 * low;
    legs.forEach((l, i) => { const hip = [l.hip[0], B.position.y - 0.2, l.hip[2]], knee = [-0.04 - 0.2 * low, (hip[1] + l.foot[1]) * 0.5, (hip[2] + l.foot[2]) / 2]; span(l.a, hip, knee); span(l.b, knee, l.foot); l.k.position.set(...knee); });
    const sway = sin(u * TAU * 3) * (1 - hump(0.25, 0.85, u));
    const c = cos(B.rotation.z), sn = sin(B.rotation.z), base = [0.32 * c - 0.1 * sn, B.position.y + 0.32 * sn + 0.1 * c, 0];
    const head = [lerp(0.66 + 0.06 * sway, 1.08, low), lerp(2.0, 0.23, clamp(low)) - min(0, low) * 0.9, 0.04 * sway];
    const c1 = [lerp(base[0] + 0.45, base[0] + 0.55, low), lerp(base[1] + 0.3, base[1] + 0.12, low)], c2 = [lerp(head[0] - 0.55, head[0] - 0.02, low), lerp(head[1] - 0.35, head[1] + 0.5, low)];
    neck.forEach((b, i) => { const t = i / 16, a = 1 - t; b.position.set(a * a * a * base[0] + 3 * a * a * t * c1[0] + 3 * a * t * t * c2[0] + t * t * t * head[0], a * a * a * base[1] + 3 * a * a * t * c1[1] + 3 * a * t * t * c2[1] + t * t * t * head[1], head[2] * t); });
    H.position.set(...head); H.rotation.z = -0.95 * clamp(low) + 0.12 * sway;
    puff.forEach((p, k) => { const q = k < 4 ? clamp((u - 0.39) / 0.14) : clamp((u - 0.72) / 0.14), a = (k * TAU) / 3.3 + 0.4; size(p, q > 0 && q < 1 ? hump(0, 1, q) * 1.4 : 0); p.position.set(1.08 + cos(a) * (0.3 + 0.35 * q), 0.3 + 0.55 * sin(PI * q) * (0.6 + 0.4 * sin(k)), sin(a) * (0.3 + 0.2 * q)); }); H.rotation.y = -0.45 - 0.3 * sway * 0.5;
    jaw.rotation.z = -0.5 * hump(0.78, 0.9, u);
    eyes.forEach((e) => { e.g.scale.setScalar(1 + 0.25 * hump(0.23, 0.36, u) + 0.2 * hump(0.7, 0.86, u)); e.shut(max(S(0.45, 0.5, u) * (1 - S(0.66, 0.7, u)), blink(u, 0.08, 0.17, 0.93))); });
    hair.forEach((g, i) => { g.rotation.z = 0.25 * sin(u * TAU * 6 + i) + 0.7 * (hump(0.3, 0.46, u) - hump(0.68, 0.82, u)); });
    wings.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.x = -s * 0.9 * hump(0.7, 0.9, u) * (0.6 + 0.4 * sin(u * TAU * 16)); }); tail.rotation.z = 0.12 * sin(u * TAU * 5) - 0.5 * low + 0.4 * hump(0.7, 0.88, u);
  } };
}
for (const [id, a] of Object.entries({ 'cow-kernel-mm': [cowCow, 1.45, 0.65, 0, 7], 'cow-ept': [cowMerge, 1.4, 0.7, 0, 7], 'hedgehog-kernel-block': [hedgehog, 1.6, 0.95, 0, 9], 'jumping-spider-kernel-block': [spider, 1.4, 0.95, 0, 7.5], 'sheep-kernel-sched': [sheep, 1.6, 0.45, 0, 7.5], 'moulting-snake-kernel-arch': [snakeArch, 1.55, 0.35, 0, 9], 'moulting-snake-kernel-vfs': [snakeVfs, 1.68, 0.45, 0, 10], 'tick-clock-kernel-arch': [clock, 1.35, 1.0, 0, 7], 'hamster-jit': [hamJit, 1.56, 1.25, 0, 8], 'hamster-kernel-mm': [hamMm, 1.3, 0.65, 0, 7], 'hamster-cmos': [hamCmos, 1.42, 0.95, 0, 8], 'ostrich-cmos': [ostrich, 1.52, 1.04, 0, 6] })) sketch(id, ...a);
