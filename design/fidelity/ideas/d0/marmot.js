// Agent 1: twelve forms. One thing is kept constant per creature (a face), bodies change per layer.
// Everything moves on eased curves; things arrive and leave by travelling or growing; nothing is switched on or off while it can be seen.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline } from '../lib/signs.js';
const PI = Math.PI;
// ---- motion ----------------------------------------------------------------------------------------------------------
const lerp = (a, b, k) => a + (b - a) * k;
const win = (a, b, u, e = 0.04) => S(a, a + e, u) * (1 - S(b - e, b, u));
const hump = (a, b, u) => (u <= a || u >= b ? 0 : sin(PI * (u - a) / (b - a)) ** 2);   // 0 -> 1 -> 0, at rest at both ends
const settle = (a, b, u) => { const k = min(1, max(0, (u - a) / (b - a))); return 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; }; // overshoots, then rests
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.014, c + 0.014, u)), 0);
const show = (o, k) => { o.visible = k > 0.004; o.scale.setScalar(max(k, 1e-3)); };
const away = (o, v) => { o.userData.detached = v; };                                // meant to be apart just now
// ---- key poses -------------------------------------------------------------------------------------------------------
// kf(u, [t, v], [t, v], ...): eased from each value to the next; holds before the first and after the last.
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh; };
const puffBall = (G, n, c1, c2, r) => { const g = grp(G); away(g, true); const L = Array.from({ length: n }, (_, i) => ball(g, i % 2 ? c1 : c2, r, 0, 0, 0)); return { g, set(x, y, k, spread) { g.position.set(x, y, 0); L.forEach((p, i) => { const a = i / n * TAU; p.position.set(cos(a) * spread * (i % 3 ? 1 : 0.4), sin(a) * spread * (i % 3 ? 1 : 0.4), 0.12 * sin(a * 3)); show(p, k); }); show(g, k > 0.004 ? 1 : 0); } }; };
// ---- shared parts ----------------------------------------------------------------------------------------------------
const eye = (p, x, y, z, r, look = 0.3) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * look, 0, s * r * 0.55); return g; };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 8), c, x, y, z);
function marmot() {
  const G = new THREE.Group(), fur = '#b06a34', cream = '#f0cf98';
  bx(G, '#59648c', 2.5, 0.62, 0.85, 0, 0.11, 0); bx(G, '#e9f1fa', 2.54, 0.09, 0.89, 0, 0.44, 0);
  for (const s of [-1, 1]) { ball(G, INK, 0.34, s * 0.68, 0.49, 0, 1, 0.06, 1); const rim = add(G, new THREE.TorusGeometry(0.35, 0.065, 8, 20), '#8a6a50', s * 0.68, 0.49, 0); rim.rotation.x = PI / 2; }
  const mk = (band) => { const R = grp(G), L = grp(R); ball(L, fur, 0.25, 0, 0.24, 0, 0.95, 1.45, 0.95); ball(L, cream, 0.18, 0.09, 0.22, 0, 0.9, 1.4, 1); ball(L, band, 0.2, 0.01, 0.5, 0, 1.1, 0.3, 1.1);
    const H = grp(L, 0.05, 0.72, 0); ball(H, fur, 0.23, 0, 0, 0, 1.05, 0.95, 1.05); ball(H, cream, 0.14, 0.16, -0.06, 0, 1, 0.8, 1.2); ball(H, '#3a2418', 0.06, 0.3, -0.01, 0); bx(H, '#ffffff', 0.04, 0.1, 0.1, 0.26, -0.16, 0);
    const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.17, s * 0.16); ball(e, '#7a4522', 0.08, 0, 0.02, s * 0.01); return e; }), eyes = [-1, 1].map((s) => eye(H, 0.16, 0.07, s * 0.18, 0.065));
    const arms = [-1, 1].map((s) => { const a = grp(L, 0.1, 0.36, s * 0.19); rod(a, fur, [0, 0, 0], [0.19, -0.07, -s * 0.08], 0.065, 0.045); return a; });
    return { R, L, H, ears, eyes, arms }; };
  const A = mk('#e8415e'), B = mk('#2fb6e8');
  const star = grp(G, 0, 1.38, 0.1); away(star, true); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, g = grp(star); g.rotation.z = a; cone(g, '#ffe14a', 0.06, 0.24, 0, 0.18, 0); } ball(star, '#ffffff', 0.1, 0, 0, 0);
  const glass = face(G, 0, 1.12, 0.1), hg = grp(glass);
  const tri = (c, pts, z) => { const o = outline(hg, c, pts); o.position.z = z; return o; };
  tri('#cfeffa', [[-0.29, 0.4], [0.29, 0.4], [0.05, 0]], 0); tri('#cfeffa', [[-0.29, -0.4], [0.05, 0], [0.29, -0.4]], 0); tri('#cfeffa', [[-0.05, 0], [0.29, 0.4], [0.05, 0]], 0); tri('#cfeffa', [[-0.29, -0.4], [-0.05, 0], [0.05, 0]], 0);
  for (const y of [-0.45, 0.45]) { const bar = bx(hg, '#c9803c', 0.72, 0.11, 0.2, 0, y, 0); bar.userData.detached = true; }
  const top = grp(hg, 0, 0, 0.09), bot = grp(hg, 0, -0.37, 0.09); outline(top, '#ffb018', [[0, 0], [0.23, 0.33], [-0.23, 0.33]]); outline(bot, '#ffb018', [[-0.24, 0], [0.24, 0], [0, 0.3]]);
  const stream = bx(hg, '#ffb018', 0.035, 0.36, 0.02, 0, -0.18, 0.09);
  // the three waits: when each shows, and how big it is
  const waits = [[0.125, 0.205, 0.55], [0.295, 0.43, 0.8], [0.525, 0.705, 1.08]];
  // three clashes: the wait underground doubles. Then red gets through alone, and blue after.
  const up = (u, a, b) => settle(a, a + 0.08, u) * (1 - S(b, b + 0.1, u)) - 0.06 * hump(b - 0.02, b + 0.015, u);
  const AT = [[0.02, 0.085], [0.19, 0.255], [0.42, 0.485]];
  return { G, tick(u) {
    const clash = AT.map(([a]) => a + 0.055);
    const a = max(0, ...AT.map(([x, y]) => up(u, x, y)), up(u, 0.69, 0.82)), b = max(0, ...AT.map(([x, y]) => up(u, x, y)), up(u, 0.83, 0.895));
    const bonk = clash.reduce((v, t) => max(v, hump(t - 0.012, t + 0.05, u)), 0), lean = clash.reduce((v, t) => max(v, hump(t - 0.04, t + 0.035, u)), 0);
    [[A, a, -1], [B, b, 1]].forEach(([q, p, s], k) => { const near = min(1, max(0, p)); q.R.position.set(s * 0.68, 0.46 - 0.62 * (1 - p), 0); show(q.R, 1.15 * S(0, 0.35, near)); q.R.rotation.y = s < 0 ? -0.55 : PI + 0.55;
      const both = k === 0 || u < 0.6 ? lean : 0; q.L.rotation.z = -0.36 * both + 0.13 * bonk; q.L.scale.set(1 - 0.06 * (p - min(p, 1)), 1 + 0.5 * (p - min(p, 1)), 1);
      q.H.rotation.z = 0.2 * bonk * sin(u * TAU * 40) * 0.6 - 0.12 * both + 0.05 * sin(u * TAU * 9 + k); q.H.rotation.y = 0.35 * sin(u * TAU * 7 + k * 2) * win(0.71, 0.82, u);
      q.ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * (0.15 + 0.5 * bonk); }); q.eyes.forEach((e) => { e.scale.y = min(blink(u, 0.77, 0.89), 1 - 0.85 * bonk); }); q.arms.forEach((m2, i) => { m2.rotation.z = 0.5 * bonk + 0.6 * win(0.73, 0.82, u) * (k === 0 ? 1 : 0) * (i ? 1 : 0.6) * (1 + sin(u * TAU * 22)) * 0.5; }); });
    let on = 0;
    for (const [a, b, size] of waits) { if (u < a || u > b) continue; on = size * settle(a, a + 0.035, u) * (1 - S(b - 0.02, b, u));
      const f = 1 - S(a + 0.025, b - 0.02, u), t = max(0.001, f), l = max(0.001, 1 - f);
      top.scale.set(t, t, 1); bot.scale.set(1, l, 1); stream.visible = f > 0.02 && f < 0.99; hg.rotation.z = PI * (1 - S(a, a + 0.03, u));
      top.visible = f > 0.03; bot.visible = f < 0.97; }
    show(glass, on); glass.position.y = 1.12 + 0.02 * sin(u * TAU * 8);
    show(star, bonk); star.rotation.z = u * TAU * 3;
  } };
}
sketch('marmot-internet--sign', marmot, 1.2, 0.66, 0, 8);
