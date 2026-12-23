// The merged cow, version 1 (a5 at commit 005a9eec4), with an equals sign as the two meet.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK } from '../lib/kit.js';
import { face, pop, show } from '../lib/signs.js';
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
function eye(p, x, y, z, r, dir, white = '#ffffff') {
  const g = grp(p, x, y, z), l = Math.hypot(...dir), d = dir.map((v) => v / l), o = grp(g);
  ball(o, white, r, 0, 0, 0); ball(o, INK, r * 0.6, d[0] * r * 0.62, d[1] * r * 0.62, d[2] * r * 0.62);
  const lid = bx(g, INK, r * 1.5, r * 0.3, r * 1.5, d[0] * r * 0.4, 0, d[2] * r * 0.4); lid.visible = false;
  return { g, shut(k) { o.scale.y = 1 - 0.88 * clamp(k); size(lid, S(0.35, 1, k)); } };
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
function cowMerge() {
  const G = new THREE.Group(), A = cowHalf(G, -1), B = cowHalf(G, 1); // A on the right looks left, B on the left looks right
  const C = [{ c: A, side: 1 }, { c: B, side: -1 }];
  C.forEach(({ c }) => { loose(c.head.H.children[1]); loose(c.head.H); });
  const spark = Array.from({ length: 8 }, (_, k) => { const g = loose(grp(G, 0, Y + 0.45, 0.45)); g.rotation.z = (k * TAU) / 8 + PI / 8; rod(g, '#fff3a0', [0.42, 0, 0], [0.62, 0, 0], 0.035); return g; });
  const same = face(G, 0, Y + 1.22, 0.3); for (const y of [-0.17, 0.17]) { bx(same, INK, 0.72, 0.25, 0.08, 0, y, -0.03); bx(same, '#ffe14a', 0.62, 0.15, 0.1, 0, y, 0.02); }
  return { G, tick(u) {
    show(same, pop(0.13, 0.43, u) * 0.85);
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
export const cowSign = cowMerge;
