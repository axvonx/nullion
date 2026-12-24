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
  const orange = [A.body].flatMap((b) => [1, -1].map((s) => ball(b, '#ee7a22', 0.2, 0.0, 0.17, s * 0.26, 1.2, 0.95, 0.55)));
  const tuft = grp(G, 1.55, 0, 0); ball(tuft, '#3f9a48', 0.12, 0, 0.02, 0, 1.3, 0.5, 1.3); const blades = grp(tuft); for (let k = 0; k < 7; k++) rod(blades, k % 2 ? '#8ae868' : '#4fae4a', [0, 0, 0], [cos(k) * 0.16, 0.34 + 0.06 * (k % 3), sin(k) * 0.16], 0.04, 0.006);
  return { G, tick(u) {
    // 0-.12 one cow chewing; .12-.26 one head goes for the grass; .26-.44 it stretches and tears; .44-.72 two cows; .72-.92 back together
    const split = key(u, [[0, 0], [0.22, 0], [0.27, 0.12], [0.34, 0.34], [0.4, 0.5], [0.47, 1.05], [0.52, 0.94], [0.56, 1], [0.74, 1], [0.9, 0], [1, 0]]);
    const d = 0.5 * split; A.g.position.x = d; B.g.position.x = -d;
    const gap = 2 * d, neckW = 0.3 * clamp(1 - gap / 0.55); size(taffy, neckW > 0.012 ? 1 : 0, 1, 1, 1); taffy.scale.set(neckW || 1e-3, gap + 0.2, neckW || 1e-3);
    for (const c of [A, B]) {
      const open = S(0.08, 0.6, split); c.back.forEach((l, i) => { l.scale.set(0.3 + 0.7 * open, 1, 0.3 + 0.7 * open); l.visible = open > 0.02; }); size(c.tail, open);
      const w = S(0.22, 0.27, u) * (1 - S(0.52, 0.58, u)) + S(0.73, 0.78, u) * (1 - S(0.88, 0.93, u)); walkLegs(c.front, d * c.s, w); walkLegs(c.back, d * c.s, w);
      c.body.scale.x = 1 + 0.18 * hump(0.45, 0.53, u); c.g.position.y = Y + 0.012 * sin(u * TAU * 3 + c.s);
      c.tail.rotation.z = 0.2 * sin(u * TAU * 4 + c.s) + 0.3 * hump(0.45, 0.6, u);
    }
    const graze = key(u, [[0, 0], [0.11, 0], [0.16, 0.14], [0.26, -1.12], [0.3, -0.98], [0.62, -0.98], [0.7, 0], [1, 0]]);
    const chew = S(0.28, 0.34, u) * (1 - S(0.6, 0.64, u)); A.tilt.rotation.z = graze + 0.09 * sin(u * TAU * 16) * chew;
    B.tilt.rotation.z = key(u, [[0, 0], [0.45, 0], [0.51, 0.35], [0.66, 0.2], [0.74, 0], [1, 0]]) + 0.07 * sin(u * TAU * 8) * (1 - hump(0.3, 0.8, u));
    B.neck.rotation.y = PI + 0.5 * S(0.46, 0.55, u) * (1 - S(0.68, 0.76, u));
    A.head.shut(max(chew * 0.8, blink(u, 0.06, 0.9))); B.head.shut(blink(u, 0.04, 0.42, 0.6, 0.95));
    [A, B].forEach((c) => c.head.ears.forEach((e, i) => { e.rotation.x = 0.35 * sin(u * TAU * 5 + i * 2 + c.s) * 0.5 + (i ? 1 : -1) * 0.5 * hump(0.45, 0.6, u); }));
    const wrote = key(u, [[0, 0], [0.3, 0], [0.42, 1.15], [0.47, 1], [0.76, 1], [0.86, 0], [1, 0]]); orange.forEach((o) => size(o, wrote, 1.2, 0.95, 0.55));
    const eaten = key(u, [[0, 1], [0.28, 1], [0.44, 0.45], [0.6, 0.2], [0.86, 0.2], [0.98, 1], [1, 1]]); blades.scale.set(1, eaten, 1);
  } };
}
function cowMerge() {
  const G = new THREE.Group(), A = cowHalf(G, -1), B = cowHalf(G, 1); // A on the right looks left, B on the left looks right
  const C = [{ c: A, side: 1 }, { c: B, side: -1 }];
  C.forEach(({ c }) => { loose(c.head.H.children[1]); });
  const one = grp(G, 0, Y + 0.1, 0.2); const stem = rod(one, HIDE, [0, 0, 0], [0, 0.22, 0.2], 0.17, 0.14); const h = cowHead(one); h.H.position.set(0, 0.3, 0.28); h.H.rotation.y = -PI / 2;
  return { G, tick(u) {
    // two identical cows; noses meet; their heads sink in and one head comes up; one cow with a tail at each end; then apart
    const x = key(u, [[0, 1.36], [0.08, 1.36], [0.24, 1.09], [0.3, 1.14], [0.36, 1.09], [0.52, 0.6], [0.56, 0.63], [0.6, 0.6], [0.76, 0.6], [0.9, 1.36], [1, 1.36]]);
    const sink = clamp((x - 0.6) / 0.49), join = 1 - S(0.6, 0.98, x);
    for (const { c, side } of C) {
      c.g.position.x = side * x; size(c.neck, sink, 1, 1, 1); c.neck.position.x = c.s * (0.2 + 0.25 * sink);
      const w = S(0.08, 0.12, u) * (1 - S(0.21, 0.26, u)) + S(0.36, 0.4, u) * (1 - S(0.49, 0.54, u)) + S(0.76, 0.8, u) * (1 - S(0.87, 0.92, u)); walkLegs([...c.front, ...c.back], 1.36 - x, w, 0.135);
      c.front.forEach((l) => { const k = 1 - join; l.scale.set(max(0.05, k), 1, max(0.05, k)); l.visible = k > 0.02; });
      c.tail.rotation.z = 0.25 * sin(u * TAU * 4) + 1.0 * join * (0.5 + 0.5 * sin(u * TAU * 12)) * S(0.54, 0.58, u);
      c.body.scale.y = 1 - 0.12 * hump(0.52, 0.6, u); c.tilt.rotation.z = 0.2 * hump(0.14, 0.3, u) - 0.12 * hump(0.26, 0.36, u); c.head.shut(max(blink(u, 0.05, 0.95), hump(0.24, 0.32, u)));
    }
    const k = key(u, [[0, 0], [0.505, 0], [0.57, 1.35], [0.61, 1.14], [0.65, 1.25], [0.74, 1.25], [0.8, 0], [1, 0]]); size(one, k); one.position.y = Y + 0.12;
    h.H.rotation.z = 0.22 * sin(u * TAU * 7) * S(0.62, 0.65, u) * (1 - S(0.72, 0.75, u)); h.shut(blink(u, 0.64, 0.71));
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
  const xs = [-0.3, 0.12, 0.54], on = xs.map(crate), lone = crate(); lone.position.set(1.32, 0.15, -0.68);
  const R = 0.5, RS = 0.63, X0 = -1.1, X1 = 0.85;
  return { G, tick(u) {
    // .0-.14 looks at the crates; curls; .2-.45 rolls, crates stick; .45-.56 up onto its back as one block; shows it off; .66 flings it; walks home
    const x = key(u, [[0, X0], [0.14, X0], [0.19, X0 - 0.1], [0.45, X1], [0.72, X1], [0.9, X0], [1, X0]]);
    const curl = key(u, [[0, 0], [0.11, 0], [0.19, 1], [0.44, 1], [0.52, 0], [1, 0]]);
    const turn = key(u, [[0, 0], [0.68, 0], [0.74, 1], [0.89, 1], [0.95, 0], [1, 0]]); P.rotation.y = -PI * turn;
    spin.rotation.z = u < 0.45 ? -(x - X0) / R : lerp(-(X1 - X0) / R, 0, S(0.69, 0.93, u));
    let y = 0.46 - 0.06 * hump(0.08, 0.16, u) + 0.12 * hump(0.66, 0.72, u);
    const line = S(0.45, 0.56, u), fling = S(0.64, 0.74, u);
    const pos = xs.map((cx, i) => {
      const xa = cx - Math.sqrt(RS * RS - 0.31 * 0.31), a0 = Math.atan2(-0.31, cx - xa), got = u > 0.19 && u < 0.8 && (x >= xa || u > 0.45);
      if (!got) return null; const a = a0 - (min(x, X1) - xa) / R; return a;
    });
    pos.forEach((a) => { if (a !== null) y = lerp(max(y, 0.17 - sin(a) * RS), y, line); });
    P.position.set(x, y, 0);
    size(F, 1 - curl * 0.999); F.position.set(0.3 - 0.2 * curl, -0.1, 0); eyes.forEach((e) => e.shut(max(curl, blink(u, 0.04, 0.6, 0.97))));
    Fr.rotation.z = 0.35 * hump(0.02, 0.1, u) + 0.4 * S(0.54, 0.58, u) * (1 - S(0.62, 0.66, u)) - 0.3 * hump(0.63, 0.7, u);
    const walked = u > 0.7 && u < 0.92 ? X1 - x : 0; feet.forEach(({ o, x: fx, s }, i) => { const [dx, up] = gait(walked, 0.16, i === 0 || i === 3 ? 0 : 0.5), w = S(0.72, 0.76, u) * (1 - S(0.88, 0.91, u)); size(o, 1 - curl * 0.999, 1.3, 0.8, 1); o.position.set((fx + dx * w) * (1 - 0.5 * curl), -0.34 * (1 - 0.3 * curl) + 0.08 * up * w, s * 0.2); });
    on.forEach((c, i) => {
      const a = pos[i];
      if (a === null) { const k = u >= 0.8 ? S(0.9, 0.97, u) : u > 0.19 ? 1 : 1; c.position.set(xs[i], 0.15, 0); c.rotation.set(0, 0, 0); size(c, u >= 0.8 ? k : 1); return; }
      const top = -1.5 * PI + (1 - i) * 0.36, aa = lerp(a, top, line), rr = lerp(RS, 0.66, line);
      const wx = x + cos(aa) * rr, wy = y + sin(aa) * rr, rz = lerp(a - Math.atan2(-0.31, Math.sqrt(RS * RS - 0.31 * 0.31)), 0, line);
      const tx = lerp(wx, x + (i - 1) * 0.285, S(0.5, 0.58, u)), ty = lerp(wy, y + 0.68, S(0.5, 0.58, u));
      c.position.set(tx + 0.55 * fling, ty + 0.35 * sin(PI * fling * 0.8), (i - 1) * 0.36 * S(0.45, 0.5, u) * (1 - S(0.54, 0.58, u))); c.rotation.set(0, 0, u < 0.45 ? a - Math.atan2(-0.31, Math.sqrt(RS * RS - 0.31 * 0.31)) : lerp(rz, rz > -PI ? 0 : -TAU, line) - 0.6 * fling); size(c, 1 - S(0.68, 0.76, u), 1 + 0.02 * hump(0.57, 0.62, u), 1 + 0.25 * hump(0.57, 0.62, u), 1);
    });
  } };
}
// ---- jumping spider
function spider() {
  const G = new THREE.Group(), c = '#58d65a', d = '#1f7a3a', ledge = '#4a3550', top = '#8a6a80';
  for (const [x, w] of [[-0.9, 0.9], [1.12, 0.6]]) { bx(G, ledge, w, 0.9, 0.7, x, 0.45, 0); bx(G, top, w + 0.04, 0.08, 0.74, x, 0.92, 0); }
  const snack = grp(G, 1.15, 1.08, 0.1); ball(snack, '#ffd23f', 0.13, 0, 0, 0); ball(snack, '#fff4b0', 0.05, 0.04, 0.07, 0.08); rod(snack, '#4fae4a', [0, 0.1, 0], [0.08, 0.24, 0], 0.03);
  const knot = ball(G, '#ffffff', 0.08, -0.72, 0.97, 0.22);
  const t1 = add(G, new THREE.CylinderGeometry(0.022, 0.022, 1, 6), '#eef4ff'), t2 = add(G, new THREE.CylinderGeometry(0.022, 0.022, 1, 6), '#eef4ff');
  const span = (o, a, b) => { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), len = D.length(); o.visible = len > 0.02; o.position.copy(A).addScaledVector(D, 0.5); o.scale.set(1, len || 1e-3, 1); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); };
  const P = grp(G), B = grp(P); const ab = grp(B, -0.2, 0.02, 0); ball(ab, d, 0.22, 0, 0, 0, 1.2, 1, 1); ball(ab, '#f6f04a', 0.08, -0.07, 0.18, 0);
  const H = grp(B, 0.1, 0.03, 0); ball(H, c, 0.21, 0, 0, 0);
  const eyes = [-1, 1].map((s) => eye(H, 0.17, 0.06, s * 0.095, 0.105, [1, 0, s * 0.1])); const jaws = [-1, 1].map((s) => { eye(H, 0.06, 0.17, s * 0.16, 0.045, [0.4, 0.6, s]); const j = grp(H, 0.17, -0.09, s * 0.07); rod(j, '#f6f04a', [0, 0, 0], [0.04, -0.13, s * 0.01], 0.042, 0.025); return j; });
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const g = grp(B, 0.1 - i * 0.11, -0.04, s * 0.15), dx = 0.2 - i * 0.14; rod(g, c, [0, 0, 0], [dx * 0.6, 0.14, s * 0.24], 0.038); const k = grp(g, dx * 0.6, 0.14, s * 0.24); ball(k, c, 0.038, 0, 0, 0); rod(k, d, [0, 0, 0], [dx * 0.4, -0.32, s * 0.14], 0.036, 0.02); legs.push([g, i, s]); }
  const K = [-0.72, 0.98, 0.22], C = [-0.42, 0.99, 0.2];
  return { G, tick(u) {
    // sits and looks; fastens a thread; crouches; leaps for the berry; misses; swings; climbs back up
    const x = key(u, [[0, -0.85], [0.1, -0.85], [0.17, -0.72], [0.25, -0.85], [0.31, -0.93], [0.38, -0.3], [0.44, 0.45], [0.5, 0.24], [0.57, -0.02], [0.63, 0.2], [0.69, 0.02], [0.75, 0.1], [0.88, -0.02], [0.93, -0.55], [1, -0.85]]);
    const y = key(u, [[0, 1.2], [0.1, 1.2], [0.17, 1.2], [0.25, 1.2], [0.31, 1.15], [0.38, 1.8], [0.44, 1.45], [0.52, 0.28], [0.56, 0.45], [0.6, 0.36], [0.72, 0.36], [0.88, 1.2], [0.93, 1.55], [0.97, 1.16], [1, 1.2]]);
    const rz = key(u, [[0, 0], [0.25, 0], [0.31, 0.22], [0.38, 0.35], [0.45, -0.5], [0.53, 1.35], [0.57, 0.9], [0.63, 1.5], [0.69, 1.05], [0.75, 1.25], [0.86, 1.25], [0.93, 0.35], [0.97, -0.08], [1, 0]]);
    P.position.set(x, y, 0.08); B.rotation.z = rz; B.scale.y = 1 - 0.18 * hump(0.25, 0.34, u) - 0.15 * hump(0.95, 1, u) + 0.04 * sin(u * TAU * 6) * (1 - hump(0.2, 0.95, u));
    H.rotation.y = -0.6 - 0.25 * hump(0.01, 0.09, u) + 0.4 * hump(0.78, 0.9, u) * 0; H.rotation.z = 0.25 * hump(0.02, 0.1, u) - 0.3 * hump(0.52, 0.66, u);
    const tie = hump(0.11, 0.25, u); ab.rotation.z = -0.7 * tie; ab.position.y = 0.02 - 0.05 * tie;
    const climbing = S(0.72, 0.76, u) * (1 - S(0.9, 0.93, u)), flying = S(0.34, 0.38, u) * (1 - S(0.5, 0.56, u)), tying = tie, walking = hump(0.91, 1, u);
    legs.forEach(([g, i, s]) => { g.rotation.y = 0.35 * sin(u * TAU * 18 + i * PI + (s > 0 ? 1 : 0)) * (climbing + 0.5 * walking) + (i === 3 ? s * 0.4 * sin(u * TAU * 22) * tying : 0); g.rotation.x = -s * (0.55 * flying - 0.2 * hump(0.27, 0.35, u)); g.rotation.z = (i < 2 ? 0.45 : -0.45) * flying; });
    jaws.forEach((j, i) => { j.rotation.x = (i ? -1 : 1) * 0.35 * hump(0.4, 0.5, u); });
    eyes.forEach((e) => { e.g.scale.setScalar(1 + 0.35 * S(0.43, 0.48, u) * (1 - S(0.6, 0.66, u))); e.shut(blink(u, 0.06, 0.69, 0.985)); });
    const o = [x + cos(rz) * -0.38 - sin(rz) * 0.0, y + sin(rz) * -0.38, 0.1];
    const out = S(0.14, 0.19, u) * (1 - S(0.95, 0.99, u)), tail = [lerp(K[0], o[0], out), lerp(K[1], o[1], out), lerp(K[2], o[2], out)];
    const under = tail[0] > C[0] && lerp(K[1], tail[1], (C[0] - K[0]) / (tail[0] - K[0])) < C[1];
    if (under) { span(t1, K, C); span(t2, C, tail); } else { span(t1, K, tail); t2.visible = false; }
    size(knot, S(0.13, 0.19, u) * (1 - S(0.95, 0.99, u)));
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
  const G = new THREE.Group(), N = ['#fbf6e8', '#f7b8c8', '#b8dcf8', '#f6dc8a', '#cdbcf0'].map((c) => lamb(G, c)), ang = [0, 1, 2, 3, 4].map((i) => 0.55 + (i * TAU) / 5), Z = N.map(() => zees(G, 1, 0.07));
  const tuft = grp(G); ball(tuft, '#4fae4a', 0.1, 0, 0.03, 0, 1.2, 0.6, 1.2); for (let k = 0; k < 7; k++) rod(tuft, k % 2 ? '#8ae860' : '#4fae4a', [0, 0, 0], [cos(k) * 0.14, 0.26 + 0.06 * (k % 3), sin(k) * 0.14], 0.035, 0.006);
  return { G, tick(u) {
    // asleep; a tuft springs up; all five leap and charge; bonk; one eats; four trudge back and drop off again
    N.forEach((n, i) => {
      const win = i === 0, a = ang[i], lag = i * 0.006;
      const r = win ? key(u, [[0, 1.2], [0.24, 1.2], [0.36, 0.76], [0.41, 0.92], [0.47, 0.58], [0.74, 0.58], [0.9, 1.2], [1, 1.2]]) : key(u, [[0, 1.2], [0.24, 1.2], [0.36 + lag, 0.76], [0.41, 1.05], [0.46, 1.0], [0.52, 1.0], [0.74, 1.2], [1, 1.2]]);
      n.g.position.set(cos(a) * r, 0, sin(a) * r);
      const inward = -(a + PI), rest = -PI / 2 + 0.7 * cos(a); // asleep it faces the viewer; up, it faces the tuft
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
function snakeArch() {
  const G = new THREE.Group(), N = 13, segs = snakeSegs(G, N), h = snakeHead(G), skin = grp(G), rings = [];
  const W = 1.8, RR = 0.5, L = 2 * W + TAU * RR;
  const path = (s) => { s = ((s % L) + L) % L; if (s < W) return [-W / 2 + s, RR, 1, 0]; s -= W; if (s < PI * RR) { const a = s / RR; return [W / 2 + RR * sin(a), RR * cos(a), cos(a), -sin(a)]; } s -= PI * RR; if (s < W) return [W / 2 - s, -RR, -1, 0]; s -= W; const a = s / RR; return [-W / 2 - RR * sin(a), -RR * cos(a), -cos(a), sin(a)]; };
  for (let i = 0; i < 10; i++) { const g = loose(grp(skin, -0.8 + i * 0.145, 0.19, RR)), r = 0.215 + 0.025 * min(1, i / 4); const t = add(g, new THREE.CylinderGeometry(r, r * 0.95, 0.14, 16, 1, true), i % 2 ? SKIN : '#c4b284'); t.rotation.z = -PI / 2; rings.push(g); }
  const P = ['#ff6fb5', '#56c8ff', '#ffa03c'].map((c) => passenger(G, c));
  const S0 = 1.7;
  return { G, tick(u) {
    // resting in its old skin with three riding on top; slides out and away round; riders hop off; the skin crumples; round it comes into a fresh one
    const s = S0 + L * key(u, [[0, 0], [0.08, 0], [0.34, 0.3], [0.6, 0.62], [0.95, 1], [1, 1]]) ;
    const move = hump(0.06, 0.97, u);
    segs.forEach((g, i) => { const [x, z, tx, tz] = path(s - (i + 1) * 0.12), w = 0.035 * sin((s - i * 0.12) * 9) * move; g.position.set(x - tz * w, 0.18, z + tx * w); g.rotation.y = -Math.atan2(tz, tx); });
    const [hx, hz, tx, tz] = path(s); h.H.position.set(hx, 0.23 + 0.05 * sin(u * TAU * 3), hz); h.H.rotation.y = -Math.atan2(tz, tx) - 0.55 * S(0.0, 0.03, u) * (1 - S(0.08, 0.14, u)) - 0.6 * hump(0.93, 1, u) * 0; h.flick(u); h.shut(blink(u, 0.05, 0.5, 0.97));
    rings.forEach((r, i) => {
      const slump = S(0.57 + (9 - i) * 0.004, 0.62 + (9 - i) * 0.004, u), gone = S(0.61, 0.67, u), born = S(0.9 + i * 0.006, 0.95 + i * 0.006, u);
      const late = u > 0.85; const len = late ? born : 1 - gone; r.visible = len > 0.01;
      const k = late ? 0 : slump; r.scale.set(max(0.001, len), 1 - 0.82 * k, 1 + 0.25 * k * (i % 2)); r.position.set(-0.8 + i * 0.145, 0.19 * (1 - 0.82 * k), RR + 0.07 * k * sin(i * 2.5)); r.rotation.y = 0.5 * k * sin(i * 1.7);
    });
    P.forEach((q, i) => {
      const x0 = -0.62 + i * 0.5, off = S(0.3 + i * 0.09, 0.4 + i * 0.09, u), leave = S(0.44 + i * 0.09, 0.54 + i * 0.09, u), on = S(0.91 + i * 0.015, 0.97 + i * 0.015, u);
      const ride = u > 0.86;
      const y = ride ? lerp(0.16, 0.57, on) + 0.3 * sin(PI * on) : 0.57 - 0.41 * off + 0.5 * sin(PI * off) + 0.1 * hump(0.14 + i * 0.03, 0.2 + i * 0.03, u) + 0.12 * Math.abs(sin(leave * PI * 3));
      const z = ride ? lerp(1.25, RR, on) : RR + 0.65 * off + 0.15 * leave;
      q.g.position.set(x0 - 0.15 * off * (ride ? 0 : 1) - 0.5 * leave * (ride ? 0 : 1), y, z);
      size(q.g, ride ? S(0.87 + i * 0.015, 0.92 + i * 0.015, u) : 1 - S(0.5 + i * 0.09, 0.56 + i * 0.09, u));
      q.body.rotation.z = 0.12 * sin(u * TAU * 6 + i * 2); q.body.scale.y = 1 - 0.2 * hump(0.27 + i * 0.09, 0.32 + i * 0.09, u); q.eyes.forEach((e) => e.shut(blink(u, 0.1 + i * 0.05, 0.99)));
    });
  } };
}
function snakeVfs() {
  const G = new THREE.Group(), wood = '#7a5236', PX = -0.3, PZ = -0.35;
  rod(G, wood, [PX, 0, PZ], [PX, 1.95, PZ], 0.085); ball(G, SN2, 0.11, PX, 1.98, PZ);
  for (const [y, s, c] of [[1.8, 1, '#e8dcc0'], [1.57, -1, '#9fd0e8']]) { bx(G, c, 0.55, 0.18, 0.05, PX + s * 0.36, y, PZ); for (let k = 0; k < 3; k++) bx(G, INK, 0.08, 0.04, 0.06, PX + s * 0.36 - 0.15 + k * 0.14, y, PZ + 0.005); }
  const segs = snakeSegs(G, 30), h = snakeHead(G), xs = [-0.65, 0.12, 0.89], TZ = 0.6;
  const tubes = xs.map((x, i) => { const g = loose(grp(G, x, 0.27, TZ)); const t = add(g, new THREE.CylinderGeometry(0.26, 0.26, 0.36, 18, 1, true), SKIN); t.rotation.z = PI / 2; for (const e of [-0.18, 0.18]) { const r = add(g, new THREE.TorusGeometry(0.26, 0.035, 6, 20), ['#e0604f', '#4a8ce8', '#a45ac0'][i], e, 0, 0); r.rotation.y = PI / 2; } return g; });
  const rd = passenger(G, '#ff6fb5');
  return { G, tick(u) {
    // a reader walks through the three pieces of old skin while the snake watches; once it is gone, they crumple
    const k = key(u, [[0, 0], [0.08, 0], [0.64, 1], [1, 1]]), x = -1.3 + 2.65 * k;
    const climb = 0.16 * sin(u * TAU), at = (i) => { const a = 1.3 - i * 0.55 + 0.25 * sin(u * TAU * 2 - i * 0.18), y = 1.14 + climb - i * 0.033; return [PX + cos(a) * 0.27, max(0.09, y), PZ + sin(a) * 0.27]; };
    segs.forEach((s, i) => s.position.set(...at(i + 1)));
    const p0 = at(0); h.H.position.set(p0[0] + 0.04, p0[1] + 0.13, p0[2] + 0.06);
    const look = Math.atan2(TZ - (p0[2] + 0.06), x - p0[0]), watch = S(0.06, 0.14, u) * (1 - S(0.68, 0.76, u));
    h.H.rotation.order = 'YZX'; h.H.rotation.y = -lerp(1.0, look, watch); h.H.rotation.z = -0.35 * watch + 0.3 * sin(u * TAU * 12) * hump(0.84, 0.94, u); h.flick(u); h.shut(max(blink(u, 0.04, 0.4), hump(0.84, 0.96, u)));
    const bob = Math.abs(sin((x + 1.3) * 11)); rd.g.position.set(x, 0.25 + 0.035 * bob, TZ); size(rd.g, key(u, [[0, 0], [0.01, 0], [0.07, 1.65], [0.64, 1.65], [0.71, 0], [1, 0]]));
    rd.feet.forEach((f, i) => { const [dx, up] = gait(x, 0.09, i * 0.5); f.position.set((i ? 1 : -1) * 0.05 + dx * S(0.07, 0.1, u), -0.13 + 0.03 * up - 0.035 * bob, 0.03); });
    rd.eyes.forEach((e) => e.shut(blink(u, 0.3, 0.52)));
    tubes.forEach((t, i) => {
      const flat = S(0.73 + i * 0.035, 0.79 + i * 0.035, u), gone = S(0.84 + i * 0.02, 0.89 + i * 0.02, u), born = S(0.93 + i * 0.01, 0.99, u), late = u > 0.91, f = late ? 0 : flat;
      size(t, late ? born : 1 - gone); t.scale.y *= 1 - 0.85 * f; t.position.y = 0.27 * (1 - 0.85 * f); t.rotation.y = 0.35 * f * (i - 1); t.rotation.x = 0.06 * sin(u * TAU * 20) * hump(0.69, 0.75, u);
    });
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
function hamJit() {
  const G = new THREE.Group(), cy = 0.98, R = 0.86, W = grp(G, -0.25, cy, 0), parts = [];
  for (const z of [-0.36, 0.36]) parts.push(add(W, new THREE.TorusGeometry(R, 0.04, 8, 40), '#35c8e8', 0, 0, z));
  for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16; parts.push(rod(W, '#35c8e8', [R * cos(a), R * sin(a), -0.36], [R * cos(a), R * sin(a), 0.36], 0.022)); if (i % 2 === 0) parts.push(rod(W, '#35c8e8', [0, 0, -0.38], [R * cos(a), R * sin(a), -0.38], 0.025)); }
  for (const z of [-0.36, 0.36]) ball(W, '#ffe14a', 0.11, 0, R, z);
  const mat = own(parts, '#35c8e8');
  for (const s of [-1, 1]) rod(G, '#9aa0c0', [-0.25 + s * 0.6, 0, -0.46], [-0.25, cy, -0.46], 0.05); rod(G, PALE, [-0.25, cy, -0.48], [-0.25, cy, -0.36], 0.08);
  const h = hamster(G), lines = [0, 1, 2].map((k) => { const l = loose(grp(h.g, -0.55, 0.18 + k * 0.2, 0)); rod(l, '#ffd27a', [-0.4, 0, 0], [0, 0, 0], 0.03); return l; });
  // wheel angle in turns: a jog that winds up to a blur and coasts down again
  const turns = (u) => key(u, [[0, 0], [0.14, 0.45], [0.28, 1.25], [0.42, 2.75], [0.54, 4.9], [0.64, 6.4], [0.8, 7.55], [0.92, 7.85], [1, 8]]);
  const RC = 0.62;
  return { G, tick(u) {
    const t = turns(u); W.rotation.z = -TAU * t;
    mix(mat, '#35c8e8', '#ff8a1e', S(0.34, 0.54, u) * (1 - S(0.86, 0.98, u)));
    const phi = TAU * key(u, [[0, 0], [0.56, 0], [0.64, 0.22], [0.76, 0.68], [0.86, 1], [1, 1]]), out = phi > 0.001 && phi < TAU - 0.001;
    const hop = 0.56 * (phi < 2.5 ? sin((PI * phi) / 2.5) : phi > TAU - 2.5 ? sin((PI * (TAU - phi)) / 2.5) : 0);
    const floorY = cy - R + 0.04, x = -0.25 + RC * sin(phi), z = RC * (1 - cos(phi)), y = floorY * (1 - S(0.3, 0.7, z)) + hop;
    h.g.position.set(x, y, z); h.g.rotation.y = -phi;
    const speed = hump(0.1, 0.7, u), inW = 1 - S(0.55, 0.6, u) + S(0.86, 0.92, u), dist = TAU * t * R * 0.25 + RC * phi;
    h.paws.forEach((q, i) => { const [dx, up] = gait(dist, 0.13, i === 0 || i === 3 ? 0 : 0.5); q.position.set((i < 2 ? 0.2 : -0.2) + dx, 0.12 + 0.07 * up, q.position.z); });
    h.B.position.y = 0.06 * Math.abs(sin(PI * dist / 0.26)); h.g.rotation.z = -0.25 * speed - 0.15 * hump(0.56, 0.72, u); h.H.rotation.z = 0.12 * sin((PI * dist) / 0.26) + 0.25 * hump(0.86, 0.97, u) * sin(u * TAU * 10);
    h.ears.forEach((e) => { e.rotation.z = 0.7 * max(speed, hump(0.56, 0.86, u)); }); h.shut(max(blink(u, 0.05, 0.96), 0.7 * hump(0.34, 0.56, u)));
    lines.forEach((l, i) => size(l, hump(0.55, 0.86, u) * (0.8 + 0.3 * sin(u * TAU * 16 + i * 2))));
  } };
}
function hamMm() {
  const G = new THREE.Group(), h = hamster(G); h.g.position.x = -0.45;
  const page = () => { const g = loose(grp(G)); bx(g, '#e8f4ff', 0.26, 0.24, 0.05, 0, 0, 0); for (const y of [0.06, 0, -0.06]) bx(g, '#3b78c8', 0.18, 0.028, 0.07, 0, y, 0); return g; };
  const Q = [0, 1, 2, 3].map(page), block = loose(grp(G)), roll = grp(block); ball(roll, '#c455d8', 0.22, 0, 0, 0); for (const k of [0, 2, 4]) ball(roll, '#e8a0f4', 0.06, 0.2 * cos(k), 0.2 * sin(k), 0); const beyes = [-1, 1].map((s) => eye(block, -0.13, 0.06, 0.17 + s * 0.07, 0.065, [-0.6, 0, 1]));
  return { G, tick(u) {
    // four pages one after another into the cheeks; fat and pleased; someone rolls up needing room; out it all comes
    const n = [0, 1, 2, 3].reduce((v, i) => v + S(0.1 + i * 0.09, 0.15 + i * 0.09, u), 0), empty = S(0.66, 0.72, u), full = (n / 4) * (1 - empty);
    const push = key(u, [[0, 0], [0.62, 0], [0.66, 1], [0.72, 0.2], [0.8, 0], [1, 0]]);
    h.cheeks.forEach((c, i) => { const s = i ? 1 : -1, k = 1 + 0.72 * full + 0.12 * hump(0.66, 0.7, u); c.scale.setScalar(k); c.position.set(0.05 - 0.03 * full, -0.1 - 0.08 * full, s * (0.16 + 0.09 * full)); });
    h.B.scale.set(1, 1 + 0.02 * sin(u * TAU * 5) - 0.12 * hump(0.63, 0.68, u), 1); const munch = sin(u * TAU * 22) * S(0.1, 0.13, u) * (1 - S(0.42, 0.45, u));
    h.H.rotation.z = 0.12 * munch + 0.22 * S(0.46, 0.52, u) * (1 - S(0.58, 0.62, u)) - 0.3 * hump(0.66, 0.76, u);
    h.g.position.x = -0.45 - 0.2 * push; h.g.position.y = 0.2 * hump(0.66, 0.77, u); h.g.rotation.z = 0.15 * push;
    h.paws.forEach((q, i) => { q.rotation.z = (i < 2 ? 1 : 0) * (0.5 * S(0.1, 0.14, u) * (1 - S(0.4, 0.46, u))); });
    h.shut(max(blink(u, 0.04, 0.9), S(0.46, 0.5, u) * (1 - S(0.57, 0.6, u)), hump(0.65, 0.72, u))); h.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * 0.5 * hump(0.64, 0.8, u); });
    const mouth = [h.g.position.x + 0.43, 0.46 + h.g.position.y, 0.17];
    Q.forEach((q, i) => {
      const t = S(0.04 + (3 - i) * 0.09, 0.14 + (3 - i) * 0.09, u), sx = 0.75, sy = 0.12 + i * 0.24, fly = S(0.66 + i * 0.012, 0.8 + i * 0.012, u), back = S(0.86 + (i) * 0.02, 0.93 + i * 0.02, u);
      q.rotation.set(0, -0.3, 0);
      if (u < 0.66) { q.position.set(lerp(sx, mouth[0], t), lerp(sy, mouth[1], t) + 0.35 * sin(PI * t), 0.17 * t); size(q, 1 - S(0.7, 1, t)); }
      else if (u < 0.85) { q.position.set(lerp(mouth[0], mouth[0] - 0.15 - 0.22 * i, fly), lerp(mouth[1], 0.15, fly) + (0.75 - 0.08 * i) * sin(PI * fly), 0.17 + (0.55 + 0.06 * i) * fly); q.rotation.z = -fly * TAU; size(q, min(1, fly * 4) * (1 - S(0.8, 0.85, u))); }
      else { q.position.set(sx, sy, 0); size(q, back); }
    });
    const bxp = key(u, [[0, 1.4], [0.5, 1.4], [0.62, 0.32], [0.66, 0.36], [0.72, 0.14], [0.86, 0.14], [0.94, 1.4], [1, 1.4]]);
    block.position.set(bxp, 0.22 + 0.12 * Math.abs(sin(bxp * 6)) * (1 - S(0.6, 0.63, u) + S(0.86, 0.9, u)), 0.2); size(block, S(0.46, 0.52, u) * (1 - S(0.9, 0.95, u))); roll.rotation.z = -bxp / 0.22; beyes.forEach((e) => e.shut(blink(u, 0.57, 0.8)));
  } };
}
function hamCmos() {
  const G = new THREE.Group(), h = hamster(G); h.g.position.set(-0.1, 0.1, 0);
  loose(bx(G, '#4a5890', 0.95, 0.1, 0.75, -0.1, 0.05, 0));
  for (let k = -3; k <= 3; k += 2) for (const s of [-1, 1]) rod(G, '#c8d0f0', [-0.1 + k * 0.13, 0.04, s * 0.37], [-0.1 + k * 0.13, 0.04, s * 0.5], 0.025);
  rod(G, '#8890b0', [-0.95, 0, -0.2], [-0.95, 1.3, -0.2], 0.05); const bulb = ball(G, '#fff27a', 0.24, -0.95, 1.46, -0.2), lamp = own([bulb], '#fff27a'), rays = Array.from({ length: 8 }, (_, k) => { const g = grp(G, -0.95, 1.46, -0.2); g.rotation.z = (k * TAU) / 8; rod(g, '#fff27a', [0.31, 0, 0], [0.45, 0, 0], 0.028); return loose(g); });
  const E = [0, 1, 2, 3, 4, 5].map(() => loose(ball(G, '#43f0ff', 0.085, 0, 0, 0)));
  const held = h.cheeks.map((c, i) => { const s = i ? 1 : -1; return [[0.09, 0.03, s * 0.085], [0.05, -0.07, s * 0.1], [0.11, -0.03, s * 0.02]].map((q) => loose(ball(c, '#43f0ff', 0.05, ...q))); });
  const zz = zees(G, 2, 0.09);
  return { G, tick(u) {
    // catches six sparks; the power goes; sleeps, cheeks still glowing; power back; still there; blows them out
    const power = 1 - S(0.4, 0.45, u) + S(0.68, 0.72, u), sleep = S(0.45, 0.52, u) * (1 - S(0.7, 0.75, u));
    mix(lamp, '#4a4660', '#fff27a', power); rays.forEach((r) => size(r, power));
    const mouth = [-0.1 + 0.42, 0.1 + 0.46, 0.18];
    let n = 0; E.forEach((b, i) => {
      const t = S(0.04 + i * 0.05, 0.13 + i * 0.05, u), out = S(0.84 + i * 0.012, 0.94 + i * 0.012, u); n += S(0.11 + i * 0.05, 0.14 + i * 0.05, u) - S(0.84 + i * 0.012, 0.87 + i * 0.012, u);
      const from = [1.05, 0.25 + (i % 3) * 0.4, 0.3];
      if (u < 0.6) { b.position.set(lerp(from[0], mouth[0], t), lerp(from[1], mouth[1], t) + 0.25 * sin(PI * t), lerp(from[2], mouth[2], t)); size(b, S(0, 0.25, t) * (1 - S(0.8, 1, t))); }
      else { b.position.set(lerp(mouth[0], from[0], out), lerp(mouth[1], from[1], out) + 0.3 * sin(PI * out), lerp(mouth[2], from[2], out)); size(b, S(0, 0.2, out) * (1 - S(0.75, 1, out))); }
    });
    const fill = n / 6; h.cheeks.forEach((c, i) => { const s = i ? 1 : -1; c.scale.setScalar(1 + 0.62 * fill + 0.08 * hump(0.76, 0.84, u)); c.position.set(0.05, -0.1 - 0.07 * fill, s * (0.16 + 0.08 * fill)); });
    held.forEach((e, j) => e.forEach((b, k) => size(b, S(k * 0.3, k * 0.3 + 0.4, fill) * (1 + 0.22 * sin(u * TAU * 9 + k * 2 + j)))));
    const catching = S(0.08, 0.12, u) * (1 - S(0.36, 0.4, u));
    h.shut(max(sleep, blink(u, 0.02, 0.8, 0.97), hump(0.84, 0.94, u) * 0.9)); h.H.rotation.z = -0.45 * sleep + 0.2 * sin(u * TAU * 20) * catching + 0.3 * hump(0.74, 0.82, u) - 0.2 * hump(0.82, 0.96, u);
    h.H.rotation.y = -0.6 - 0.35 * hump(0.74, 0.84, u); h.H.position.y = 0.52 - 0.12 * sleep; h.B.scale.set(1 + 0.1 * sleep, 1 - 0.16 * sleep + 0.06 * sin(u * TAU * 8) * sleep, 1); h.g.position.y = 0.1 + 0.2 * hump(0.72, 0.8, u);
    zz(clamp((u - 0.5) / 0.19), 0.45, 0.95, 0.3);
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
    const head = [lerp(0.66 + 0.06 * sway, 1.02, low), lerp(2.0, 0.27, clamp(low)) - min(0, low) * 0.9, 0.04 * sway];
    const c1 = [lerp(base[0] + 0.45, base[0] + 0.55, low), lerp(base[1] + 0.3, base[1] + 0.12, low)], c2 = [lerp(head[0] - 0.55, head[0] - 0.02, low), lerp(head[1] - 0.35, head[1] + 0.5, low)];
    neck.forEach((b, i) => { const t = i / 16, a = 1 - t; b.position.set(a * a * a * base[0] + 3 * a * a * t * c1[0] + 3 * a * t * t * c2[0] + t * t * t * head[0], a * a * a * base[1] + 3 * a * a * t * c1[1] + 3 * a * t * t * c2[1] + t * t * t * head[1], head[2] * t); });
    H.position.set(...head); H.rotation.z = -0.35 * clamp(low) + 0.12 * sway; H.rotation.y = -0.45 - 0.3 * sway * 0.5;
    jaw.rotation.z = -0.5 * hump(0.78, 0.9, u);
    eyes.forEach((e) => { e.g.scale.setScalar(1 + 0.25 * hump(0.23, 0.36, u) + 0.2 * hump(0.7, 0.86, u)); e.shut(max(S(0.45, 0.5, u) * (1 - S(0.66, 0.7, u)), blink(u, 0.08, 0.17, 0.93))); });
    hair.forEach((g, i) => { g.rotation.z = 0.25 * sin(u * TAU * 6 + i) + 0.7 * (hump(0.3, 0.46, u) - hump(0.68, 0.82, u)); });
    wings.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.x = -s * 0.9 * hump(0.7, 0.9, u) * (0.6 + 0.4 * sin(u * TAU * 16)); }); tail.rotation.z = 0.12 * sin(u * TAU * 5) - 0.5 * low + 0.4 * hump(0.7, 0.88, u);
  } };
}
for (const [id, a] of Object.entries({ 'cow-kernel-mm': [cowCow, 1.45, 0.65, 0, 7], 'cow-ept': [cowMerge, 1.4, 0.7, 0, 7], 'hedgehog-kernel-block': [hedgehog, 1.45, 0.7, 0, 7], 'jumping-spider-kernel-block': [spider, 1.35, 0.95, 0, 7], 'sheep-kernel-sched': [sheep, 1.4, 0.45, 0, 7.5], 'moulting-snake-kernel-arch': [snakeArch, 1.6, 0.3, 0, 8], 'moulting-snake-kernel-vfs': [snakeVfs, 1.45, 0.9, 0, 7], 'tick-clock-kernel-arch': [clock, 1.35, 1.0, 0, 7], 'hamster-jit': [hamJit, 1.45, 0.85, 0, 7], 'hamster-kernel-mm': [hamMm, 1.2, 0.65, 0, 7], 'hamster-cmos': [hamCmos, 1.35, 0.85, 0, 7], 'ostrich-cmos': [ostrich, 1.45, 1.08, 0, 6] })) sketch(id, ...a);
