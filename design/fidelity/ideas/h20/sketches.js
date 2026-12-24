// Set h20: the tower everything rests on, and the tiny block that holds up one end of it. The owner's idea, after a famous comic; the arrangement of blocks is our own.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, INK, sketch } from '../lib/kit.js';
import { face, heart, cross, pop, show } from '../lib/signs.js';
import { halo, move } from '../lib/fx.js';
import { FALL } from './fall.js';
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k, env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const key = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], t)); return K.at(-1)[1]; };
const PX = 0.0327, NIL = ['0110', '1001', '1001', '1001', '1001', '0110'];
const dots = (p, rows, x0, y0, c, z, px = PX) => rows.forEach((q, j) => [...q].forEach((b, i) => b === '1' && bx(p, c, px, px, 0.02, x0 + i * px, y0 - j * px, z)));
const own = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide });

// ---- the times of the story, in seconds
const T = 9.4, TIP = 1.75, DOWN = 2.3, DROP = 2.75, REST = 4.65, HEAVE = 5.95, UP = 7.25, IN = 7.45;
const D = 0.42, LANE = 0.42, HOME = 0.38, w = 0.18, h = 0.27, PIV = [-0.54, 0.27];
//       w     h     edge       front      dark front
const B = [[0.34, 0.27, '#3b4566', '#5a688f', '#525c7e'], [1.02, 0.15, '#46527a', '#7485b5', '#5a6488'], [0.66, 0.48, '#4a5c94', '#7d93d2', '#66719a'], [0.4, 0.25, '#2f6a70', '#4fb0a8', '#535d7c'], [0.42, 0.25, '#5a4a92', '#9280d6', '#5b6084'], [0.54, 0.22, '#3a6a9c', '#5fa8dc', '#526080'], [0.24, 0.19, '#465488', '#8193cc', '#5b6588']];

function tower() {
  const ROOT = new THREE.Group(), G = grp(ROOT, -0.52, 0, 0), blocks = B.map(([W, H, e, f, dk], i) => { const g = grp(G), E = own(e), F = own(f), box = bx(g, e, W, H, D, 0, 0, 0), plate = bx(g, f, W - 0.055, H - 0.055, 0.02, 0, 0, D / 2 + 0.004); box.material = E; plate.material = F; g.userData.detached = i > 0; return { g, E, F, e: new THREE.Color(e), f: new THREE.Color(f), dk: new THREE.Color(dk), de: new THREE.Color(dk).multiplyScalar(0.72), H }; });
  const Z = D / 2 + 0.025, on = {}, off = {}, sign = (i, make) => { on[i] = grp(blocks[i].g, 0, 0, Z); make(on[i]); off[i] = grp(blocks[i].g, 0, 0, Z + 0.01); cross(off[i], '#ff4a4a', i === 6 ? 0.17 : 0.23); };
  sign(3, (g) => { const sh = new THREE.Shape([[-0.055, 0.075], [-0.055, -0.075], [0.08, 0]].map(([x, y]) => new THREE.Vector2(x, y))); add(g, new THREE.ExtrudeGeometry(sh, { depth: 0.015, bevelEnabled: false }), '#ffffff'); });
  sign(4, (g) => { bx(g, '#ffffff', 0.22, 0.135, 0.015, 0, 0, 0); for (const s of [-1, 1]) rod(g, '#5a4a92', [s * 0.1, 0.055, 0.012], [0, -0.015, 0.012], 0.011); });
  sign(5, (g) => { bx(g, '#ffffff', 0.27, 0.1, 0.015, 0, 0.018, 0); bx(g, '#ffffff', 0.05, 0.05, 0.015, -0.075, -0.05, 0); for (const k of [-1, 0, 1]) bx(g, '#24507a', 0.034, 0.034, 0.015, k * 0.07, 0.018, 0.012); });
  sign(6, (g) => ball(g, '#7dff8a', 0.05, 0, 0, 0, 1, 1, 0.4));
  // the big face
  const FC = blocks[2].g, eyes = [-1, 1].map((s) => { const o = grp(FC, s * 0.14, 0.055, Z - 0.01); ball(o, '#ffffff', 0.105, 0, 0, 0, 1, 1.12, 0.35); const q = ball(o, INK, 0.052, 0, 0, 0.032, 1, 1.1, 0.35); return { o, q, s }; });
  const lids = [-1, 1].map((s) => { const o = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.017, 6, 14, PI), m(INK)); o.position.set(s * 0.14, 0.02, Z); FC.add(o); return o; }), smile = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.017, 6, 12, PI), m(INK)), gasp = ball(FC, '#2a1730', 0.05, 0, -0.135, Z - 0.005, 1, 1, 0.3); smile.rotation.z = PI; smile.position.set(0, -0.105, Z); FC.add(smile);
  // the tiny one
  const N = grp(G), Q = grp(N); N.userData.detached = true; const OR = '#ff8a2a', DK = '#a94d10', body = grp(Q, 0, 0.07 + 0.1, 0); bx(body, OR, w, 0.2, 0.16, 0, 0, 0);
  const te = [-1, 1].map((s) => { const o = grp(body, s * 0.043, 0.02, 0.082); ball(o, '#ffffff', 0.04, 0, 0, 0, 1, 1.2, 0.4); const q = ball(o, INK, 0.022, 0, 0, 0.012, 1, 1.1, 0.4); return { o, q, s }; }), squint = [-1, 1].map((s) => bx(body, INK, 0.055, 0.018, 0.02, s * 0.043, 0.02, 0.086));
  const legs = [-1, 1].map((s) => { const g = grp(Q, s * 0.05, 0.08, 0); bx(g, DK, 0.05, 0.08, 0.08, 0, -0.04, 0); return { g, s }; }), arms = [-1, 1].map((s) => { const g = grp(body, s * 0.085, -0.02, 0.03); rod(g, DK, [0, 0, 0], [0, 0.1, 0], 0.019); ball(g, OR, 0.028, 0, 0.105, 0); return { g, s }; });
  // a heart and the number of thanks it gets
  const TH = face(G, 0.86, 0.34, 0.1, 1); const tin = grp(TH); heart(tin, '#ff6f8f', 0.2, -0.085, 0); dots(tin, NIL, 0.055, 2.5 * PX, '#ffffff', 0);
  // dust where things hit the ground: [when, x, how big, which way it drifts]
  const dust = [[3.42, 0.26, 0.12, -1], [3.45, 0.6, 0.15, 1], [3.5, 0.86, 0.1, 1], [3.85, 0.7, 0.12, -1], [3.95, 1.04, 0.18, 1], [3.98, 1.26, 0.13, 0.6], [4.05, 1.4, 0.09, 0.3], [4.0, 0.84, 0.13, -1]].map((q, i) => { const o = grp(G); o.userData.detached = true; ball(o, i % 2 ? '#c9cbd8' : '#aeb2c4', 1, 0, 0, 0); ball(o, '#c9cbd8', 0.7, 0.8, -0.2, 0.1); return { o, q }; });

  const th = (t) => { const a = t < 4 ? 0.07 + 0.36 * S(0.1, 1.4, t) : 0.07 * S(8.3, 9.1, t), q = t < 4 ? t : t - T; return -a * sin(q * TAU * 1.72) * (t < 4 ? 1 - S(1.6, 1.8, t) : 1); };
  const pose = (t, i) => { let f = t < DROP ? 0 : t < HEAVE ? 100 * min(1, (t - DROP) / (REST - DROP)) : 100 * (1 - S(HEAVE, UP, t) ** 1.25); f = max(0, f); const a = min(99, floor(f)), k = f - a; return FALL[a][i].map((v, j) => L(v, FALL[a + 1][i][j], k)); };
  return { G: ROOT, tick(u) {
    const t = u * T;
    // ---- the tiny one: it rocks from edge to edge, tips over the right one, lies there, gets up, goes back
    const fall = S(TIP, DOWN, t) ** 1.6, rise = S(4.75, 5.05, t), out = t > TIP && t < IN + 0.2;
    const a = out ? -PI / 2 * fall * (1 - rise) : th(t), side = a < 0 ? 1 : -1, home = t < TIP || t > IN;
    let px = HOME + side * w / 2, py = 0; // the corner it stands on
    const cx = key(t, [[TIP, HOME], [4.75, HOME], [5.05, HOME + 0.2], [5.4, HOME + 0.2], [5.75, HOME], [T, HOME]]), z = key(t, [[TIP, 0.08], [2.1, 0.3], [DOWN, LANE], [UP + 0.02, LANE], [IN, 0.08], [T, 0.08]]);
    if (out && t > 4.75) px = cx + side * w / 2; const hop = 0.12 * bump(t, 4.72, 5.06) + 0.06 * bump(t, 3.4, 3.62) + 0.04 * bump(t, 3.88, 4.06);
    N.position.set(px, py + hop, z); N.rotation.z = a; Q.position.x = -side * w / 2;
    const walk = env(t, 5.38, 5.45, 5.68, 5.76), crouch = env(t, 5.78, 5.92, 6.0, 6.3) + 0.9 * bump(t, IN, IN + 0.24), sag = env(t, 5.05, 5.15, 5.3, 5.4) + env(t, 8.15, 8.35, 8.75, 9.0), sigh = 1 - 0.1 * sag - 0.2 * crouch + 0.01 * sin(t * 40) * env(t, 5.95, 6.05, 6.9, 7.1);
    const strain = env(t, 0.1, 1.2, 1.7, 1.8); Q.scale.set(2 - sigh, sigh, 1); for (const { g, s } of legs) { g.rotation.z = 0.5 * walk * sin(t * 30) * s + 0.25 * s * strain * Math.abs(sin(t * TAU * 1.72)); }
    const hold = home ? 1 : max(1 - S(TIP, TIP + 0.2, t), S(5.78, 5.95, t)), flail = env(t, TIP, TIP + 0.1, DOWN, DOWN + 0.2); for (const { g, s } of arms) g.rotation.z = -s * L(2.5 - 0.2 * sag, 0.42, hold) + flail * 0.7 * sin(t * 45);
    const shut = max(env(t, DOWN - 0.03, DOWN, 4.3, 4.4), bump(t, 4.45, 4.62), env(t, 5.95, 6.05, 6.9, 7.0), env(t, 1.0, 1.1, 1.3, 1.4), env(t, 8.4, 8.47, 8.72, 8.8));
    for (const { o, q } of te) { o.visible = shut < 0.6; const wd = 1 + 0.25 * env(t, TIP - 0.1, TIP, DOWN, DOWN + 0.02) + 0.15 * env(t, 4.95, 5.05, 5.3, 5.4); o.scale.set(wd, wd, 1); q.position.x = 0.014 * key(t, [[0, -0.6], [1.4, -0.6], [TIP, 1], [4.4, 1], [4.6, -1], [5.75, -1], [7.5, -0.6], [7.7, 1], [8.3, 1], [8.6, -0.6]]); q.position.y = 0.016 * key(t, [[0, 1], [1.7, 1], [4.4, 0], [4.9, 1], [5.1, 1], [5.3, -0.6], [5.7, 1], [7.4, 1], [7.7, 0.3], [8.2, -1], [8.7, -1], [9.1, 1]]); } squint.forEach((o) => { o.visible = shut >= 0.6; });
    // ---- the tower: while the tiny one is in place, its highest corner carries the slab
    const top = h * cos(a) + w * Math.abs(sin(a)), reach = HOME + side * w / 2 - PIV[0] - side * w * cos(a) + h * sin(-a) * 1; let up = t < TIP || t > IN + 0.24 ? (top - h) : 0; if (t >= TIP && t < DROP) up = max(0, top - h) * (1 - S(TIP + 0.1, DOWN, t)); up += 0.075 * env(t, UP - 0.28, UP - 0.03, IN - 0.02, IN + 0.12);
    const psi = Math.atan2(up, max(0.5, reach)), sway = home ? th(t) * -1 : 0, tremor = 0.012 * env(t, DOWN + 0.05, DOWN + 0.2, DROP, DROP + 0.05) * sin(t * 55);
    blocks.forEach((b, i) => { let [x, y, r] = pose(t, i); if (i) { const dx = x - PIV[0], dy = y - PIV[1]; x = PIV[0] + dx * cos(psi) - dy * sin(psi); y = PIV[1] + dx * sin(psi) + dy * cos(psi); r += psi; const lv = [0, 0, 0, 1, 1, 2, 3][i]; x -= 0.1 * sway * lv * 0.5; x += tremor * lv * 0.5; y += [0, 0, 0, 0.03, 0.03, 0.06, 0.09][i] * bump(t, IN + 0.02, IN + 0.3) ; }
      b.g.position.set(x, y, 0); b.g.rotation.z = r;
      const lit = 1 - S(1.95 + 0.06 * i, 2.0 + 0.06 * i, t) * (1 - S(IN + 0.05 + 0.07 * i, IN + 0.12 + 0.07 * i, t)); b.F.color.lerpColors(b.dk, b.f, lit); b.E.color.lerpColors(b.de, b.e, lit); if (on[i]) { on[i].visible = lit > 0.5; show(off[i], lit > 0.5 ? 0 : 1 + 0.35 * bump(t, 2.0 + 0.06 * i, 2.2 + 0.06 * i)); } });
    // its face: pleased with itself, then not, then pleased with itself again
    const smug = 1 - env(t, 1.35, 1.36, 7.98, 7.99), dizzy = env(t, 3.5, 3.6, 5.7, 5.9), fear = env(t, 1.85, 2.05, 3.4, 3.6), open = smug < 0.5;
    for (const { o, q, s } of eyes) { o.visible = open; const wd = 1 + 0.16 * fear, blink = 1 - 0.85 * bump(t, 4.6, 4.8); o.scale.set(wd, wd * blink * (1 - 0.2 * dizzy), 1); const ang = t * 7 * s; q.position.x = L(0.05 * key(t, [[1.3, 0], [1.6, 0.8], [2.6, 0.9], [2.8, 0], [5.8, 0.6], [6.6, 0], [7.3, 0]]), 0.04 * cos(ang), dizzy); q.position.y = L(0.055 * key(t, [[1.3, 0], [1.6, -0.9], [2.45, -1], [2.65, 0.1], [5.8, -0.9], [7.0, -0.7], [7.4, 0]]), 0.045 * sin(ang), dizzy); q.scale.setScalar(1 - 0.25 * fear); q.scale.z = 0.35; }
    lids.forEach((o) => { o.visible = !open; }); smile.visible = !open; gasp.visible = open; gasp.scale.set(0.8 + 0.4 * fear, 0.45 + 0.85 * fear, 0.3);
    // ---- the heart with its nought, and the dust
    show(TH, pop(8.0, 9.05, t, 0.14)); TH.position.y = 0.34 + 0.05 * S(7.95, 8.8, t);
    for (const { o, q: [t0, x, r, d] } of dust) { const k = (t - t0) / 0.75; o.visible = k > 0 && k < 1; const e = 1 - (1 - k) ** 2, s = max(0.01, r * S(0, 0.2, k) * (1 - S(0.45, 1, k))); o.visible = o.visible && s > 0.035; o.scale.setScalar(s); o.position.set(x + d * 0.16 * e, s * 0.75 + 0.1 * e, 0.3); }
  }, post(c, u) { const t = u * T, q = t > 3.42 && t < 4.2 ? Math.round(2.4 * (1 - S(3.42, 3.75, t)) * cos((t - 3.42) * 50) + 1.6 * (t > 3.9 ? (1 - S(3.9, 4.2, t)) * cos((t - 3.9) * 50) : 0)) : 0; if (q) c = move(c, 0, q); const g = env(t, IN + 0.05, IN + 0.18, IN + 0.36, IN + 0.62); return g > 0.03 ? halo(c, '#ffb04a', 3, g) : c; } };
}
sketch('tower-libraries', tower, 0.97, 0.775, 1, T);
