// h23: the billboard with eyes. Its eyes shut, the board itself opens like one big eye, and an ad plays; then it looks at you again.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, INK, sketch } from '../lib/kit.js';
import { TEX, U, FLIP, drawA, drawB, drawC } from './ads.js';
const PI = Math.PI, SECS = 10, N = 3, C = SECS / N, env = (s, a, b, c, d) => S(a, b, s) * (1 - S(c, d, s)), px = (v) => Math.round(v / U) * U;
const RED = '#e8694a', LID = '#c04a3a', STEEL = '#5b6480', DARK = '#39405c';
const cap = (p, c, r, a, z = 0) => { const o = add(p, new THREE.SphereGeometry(r, 16, 6, 0, TAU, 0, a), c); o.rotation.x = PI / 2; o.position.z = z; return o; };
function billboard() {
  const G = new THREE.Group(), F = grp(G); F.rotation.set(-0.12, -0.25, 0, 'YXZ'); // F faces the viewer, so one unit is 60 pixels
  for (const x of [-0.55, 0.55]) { rod(F, STEEL, [x, 0.04, -0.3], [x, 0.62, -0.3], 0.055); bx(F, DARK, 0.26, 0.08, 0.26, x, 0.04, -0.3); }
  bx(F, DARK, 1.1, 0.06, 0.05, 0, 0.2, -0.3);
  const B = grp(F, 0, 0.95, 0), W = grp(B); // the board, which bobs and turns on its posts
  bx(W, DARK, 2.13, 1.1, 0.14, 0, 0, -0.09); bx(W, RED, 118 * U, 56 * U, 0.06, 0, 0, -0.03);
  for (const x of [-0.55, 0.55]) bx(W, DARK, 0.2, 0.16, 0.32, x, -0.42, -0.3); // what holds it to the posts
  bx(W, STEEL, 2.0, 0.05, 0.2, 0, -0.55, 0.06); // the walkway in front
  const lamps = [-1, 1].map((k) => { const g = grp(W, k * 0.62, 0.53, -0.08); rod(g, STEEL, [0, 0, 0], [0, 0.17, 0.02], 0.028); rod(g, STEEL, [0, 0.17, 0.02], [0, 0.19, 0.22], 0.028);
    const h = grp(g, 0, 0.18, 0.24); rod(h, DARK, [0, -0.06, 0.03], [0, 0.05, -0.01], 0.13, 0.06); const b = ball(h, '#ffffff', 0.09, 0, -0.07, 0.035, 1, 0.55, 1); b.material = m('#8a8674').clone(); return { h, b, k }; });
  const eyes = [-0.38, 0.38].map((x) => { const e = grp(W, x, 0, 0.0); e.scale.z = 0.5; const R = 0.31, look = grp(e); ball(look, '#ffffff', R, 0, 0, 0); cap(look, INK, R * 1.03, 0.52); const gl = grp(look); gl.rotation.set(-0.3, 0.3, 0); cap(gl, '#ffffff', R * 1.06, 0.14);
    const lid = (c) => { const g = grp(e); add(g, new THREE.SphereGeometry(R * 1.09, 16, 6, 0, TAU, 0, PI / 2), c); const t = add(g, new THREE.TorusGeometry(R * 1.09, 0.026, 6, 24), '#5a1f22'); t.rotation.x = PI / 2; return g; };
    return { e, look, up: lid(LID), low: lid(LID) }; });
  const T = TEX(), scr = grp(W, 0, 0, 0.19), q = add(scr, T.geo, INK); q.material = T.mat; 
  const off = new THREE.Color('#8a8674'), on = new THREE.Color('#ffe9a0'), ADS = [drawA, drawB, drawC];
  return { G, tick(u) {
    const t = u * SECS, n = min(N - 1, floor(t / C + 1e-9)), s = t - n * C;
    const shut = env(s, 0.86, 1.04, 3.12, 3.28), open = env(s, 1.04, 1.24, 2.96, 3.12), ad = env(s, 1.0, 1.15, 3.05, 3.2);
    // what it does while it looks at you: a blink; a look to both sides; a proud lean with half-closed eyes
    const wink = n === 0 ? sin(PI * S(0.36, 0.56, s)) : 0, side = n === 1 ? env(s, 0.02, 0.16, 0.32, 0.5) - env(s, 0.32, 0.5, 0.68, 0.84) : 0, proud = n === 2 ? env(s, 0.05, 0.25, 0.65, 0.84) : 0;
    const duck = env(s, 0.84, 1.0, 1.02, 1.14), jump = sin(PI * S(1.08, 1.36, s)), back = sin(PI * S(3.14, 3.33, s));
    const still = s > 1.0 && s < 3.18; // while an ad plays the board stands square and moves in whole pixels, so the letters stay sharp
    const y = -0.05 * duck + 0.07 * jump + 0.03 * back + 0.02 * proud; B.position.y = 0.95 + (still ? px(y) : y);
    W.rotation.set(still ? 0 : 0.1 * proud, still ? 0 : 0.3 * side, still ? 0 : 0.045 * proud);
    scr.position.z = 0.19 - 0.16 * S(0.1, 0.6, open); const c = max(shut, wink); eyes.forEach(({ e, look, up, low }) => { e.scale.z = 0.5 * max(0.02, 1 - S(0.0, 0.25, open)); e.visible = open < 0.6; look.rotation.set(-0.06 * proud, 0.62 * side, 0); up.rotation.x = -0.95 + 0.72 * proud + (1.95 - 0.72 * proud) * c; low.rotation.x = -PI / 2 - 0.35 + (PI / 2 + 0.35 - (PI - 1.0)) * c - 0; });
    lamps.forEach(({ h, b, k }) => { h.position.y = 0.18 + 0.03 * back; h.rotation.z = k * (0.22 * proud - 0.25 * duck + 0.18 * jump); b.material.color.copy(off).lerp(on, ad); });
    T.draw((g) => ADS[n](g, s - 1.12), open);
  } };
}
sketch('billboard-internet', billboard, 1, 0.86, 1, SECS, FLIP.map((s) => (2 * C + 1.12 + s) / SECS));
