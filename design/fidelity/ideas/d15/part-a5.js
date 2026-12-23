// Copied from the critter's own code (see list.json); decorated in sketches.js.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, moon, zed, show } from '../lib/signs.js';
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
  bulb.userData.detached = true;
  const night = moon(face(G, -1.05, 1.65, 0), '#cfe0ff', 0.92);
  const zs = [0, 1, 2].map(() => zed(face(G, 0, 0, 0.3), '#ffffff', 0.56));
  return { G, tick(u) {
    // lamp dark: stands tall; lamp lights: down goes the head; dark again: up it springs
    const on = S(0.24, 0.29, u) * (1 - S(0.66, 0.71, u));
    show(night, 1 - on); size(bulb, on > 0.02 ? on : 0);
    zs.forEach((z, i) => { const k = (u - 0.36 - i * 0.075) / 0.17, k1 = max(0, min(1, k)); z.parent.position.set(0.95 - 0.4 * k1 + 0.1 * sin(k1 * 6), 0.85 + 0.95 * k1, 0.35); show(z, k > 0 && k < 1 ? (0.7 + 0.5 * k1) * sin(PI * min(0.92, max(0.08, k1))) * (1 - S(0.68, 0.71, u)) : 0); });
    mix(lamp, '#4a4660', '#fff27a', on); rays.forEach((r, i) => size(r, on * (1 + 0.15 * sin(u * TAU * 8 + i)))); if (on > 0.02) bulb.scale.setScalar(on * (1 + 0.15 * hump(0.23, 0.33, u)));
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
export { ostrich };
