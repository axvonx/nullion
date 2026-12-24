// Set g10: four Rare critters, each with one short effect of its own. Each block is one source's helpers and its critter, copied; only the effect is new.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { sun, face, show, pop, cross, star, arrow, reload, outline, burst } from '../lib/signs.js';

// a see-through copy of a mesh's colour, by dither in whole pixels: the returned .value goes from 1 (solid) to 0 (gone)
function dither(o) {
  const k = { value: 1 }, t = o.material.clone();
  t.onBeforeCompile = (s) => { s.uniforms.uK = k; s.fragmentShader = 'uniform float uK;\nfloat b2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }\n' + s.fragmentShader.replace('void main() {', 'void main() { if (b2(0.5 * gl_FragCoord.xy) * 0.25 + b2(gl_FragCoord.xy) + 0.03 > uK) discard;'); };
  t.customProgramCacheKey = () => 'g10-dither'; o.material = t; return k;
}

{ // ---- hoop snakes: see-through while nothing outside holds them
const PI = Math.PI;
const hump = (a, b, u) => (u <= a || u >= b ? 0 : sin(PI * (u - a) / (b - a)) ** 2);   // 0 -> 1 -> 0, at rest at both ends
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.014, c + 0.014, u)), 0);
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 8), c, x, y, z);
function snakeHead(p, col) {
  const H = grp(p); ball(H, col, 0.17, -0.01, 0, 0, 1.15, 0.95, 1.05);
  ball(H, col, 0.13, 0.17, 0.115, 0, 1.5, 0.55, 1.15); ball(H, '#f7e27a', 0.12, 0.16, -0.125, 0, 1.5, 0.48, 1.1); // upper and lower jaw, open around what it holds
  ball(H, '#7a1830', 0.08, 0.1, 0, 0, 0.8, 1, 1.3); for (const s of [-1, 1]) for (const t of [-1, 1]) cone(H, '#ffffff', 0.025, 0.07, 0.29, t * 0.055, s * 0.08).rotation.x = t > 0 ? PI : 0;
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.13, s * 0.13); ball(e, '#ffb02e', 0.095, 0, 0, 0); ball(e, PALE, 0.07, 0.015, 0.005, s * 0.045); ball(e, INK, 0.043, 0.035, 0.005, s * 0.095); return e; });
  const tg = grp(H, 0.26, -0.02, 0); for (const s of [-1, 1]) rod(tg, '#e8415e', [-0.04, 0, 0], [0.15, 0, s * 0.06], 0.018);
  return { H, eyes, tg };
}

const L = (a, b, k) => a + (b - a) * k;
const DIGIT = { 1: ['..#..', '.##..', '..#..', '..#..', '..#..', '.###.'], 2: ['.###.', '#...#', '...#.', '..#..', '.#...', '#####'] };
// two snakes in a ring, each with the other's tail in its mouth; the number is how many hold that snake. The peg goes, and one still does
function twins() {
  const G = new THREE.Group(), R = 0.64, REST = R + 0.24, n = 30, LEN = PI * R - 0.3, Q = grp(G); Q.rotation.y = 0.38; const W = grp(Q, 0, REST, 0);
  for (let i = -5; i <= 5; i++) bx(Q, i % 2 ? '#4a4f78' : '#666ca0', 0.2, 0.09, 0.9, i * 0.2, -0.05, -0.08);
  bx(Q, '#3c4166', 2.2, 2.12, 0.1, 0, 0.965, -0.5); bx(Q, '#23263f', 0.14, 0.5, 0.02, 0, REST + 0.36, -0.445); // a plain wall with a short slot
  const two = ['#3fbf5a', '#e0489a'].map((c) => { const seg = Array.from({ length: n }, (_, i) => ball(W, c, 0.2 * (0.42 + 0.58 * S(0, 0.45, i / n)), 0, 0, 0)), h = snakeHead(W, c); h.tg.visible = false;
    const tag = grp(W), disc = add(tag, new THREE.CylinderGeometry(0.235, 0.235, 0.06, 20), '#fff6dc', 0, 0, 0); disc.rotation.x = PI / 2;
    const num = [1, 2].map((d) => { const g = grp(tag); DIGIT[d].forEach((row, y) => [...row].forEach((q, x) => { if (q === '#') bx(g, INK, 0.062, 0.062, 0.03, (x - 2) * 0.06, (2.5 - y) * 0.06, 0.035); })); return g; });
    const ghost = [...seg, h.H].flatMap((o) => { const M = []; o.traverse((q) => { if (q.isMesh) M.push(dither(q)); }); return M; });
    return { seg, h, tag, num, ghost }; });
  const lay = (t, [x, y], a, turn, len, at) => { const P = (q) => { const k = turn / len, b = a - k * q; return [x + (sin(a) - sin(b)) / k, y - (cos(a) - cos(b)) / k, 0]; };
    t.seg.forEach((o, i) => { o.position.set(...P(len * i / (n - 1))); }); const e = P(len); t.h.H.position.set(...e); t.h.H.rotation.z = a - turn; t.h.H.scale.setScalar(1.3);
    const c = P(len * at); t.tag.position.set(c[0], c[1], 0.195); return [e[0] + 0.2 * cos(a - turn), e[1] + 0.2 * sin(a - turn)]; };
  // the peg: comes out of the wall under the green one, and slides back in
  const peg = grp(Q); peg.userData.detached = true; const stem = rod(peg, '#e8a23c', [0, 0, 0], [0, 0, 1], 0.12), knob = rod(peg, '#ffd98a', [0, 0, 0], [0, 0, 0.05], 0.125);
  return { G, tick(u) {
    const up = 1 - S(0.12, 0.26, u) + S(0.93, 1, u), slack = S(0.27, 0.31, u) - S(0.89, 0.93, u), off = S(0.31, 0.41, u) - S(0.79, 0.88, u), land = hump(0.25, 0.32, u);
    const roll = 0.07 * sin((u - 0.5) / 0.24 * TAU) * S(0.5, 0.52, u) * (1 - S(0.72, 0.74, u));
    W.position.set(-roll * 0.8, REST + 0.2 * up - 0.02 * land, 0); W.rotation.z = roll; W.scale.set(1 + 0.03 * land, 1 - 0.04 * land, 1);
    const turn = PI - 0.28, held = lay(two[1], [R, -0.06], -PI / 2 - 0.05, turn, LEN, 0.5); lay(two[0], held, PI / 2 - 0.05, turn, LEN, 0.7);
    const len = 0.02 + 0.76 * (1 - off); peg.position.set(0, REST + 0.2 * up + 0.275 - 0.05 * slack, -0.45); stem.scale.y = len; stem.position.z = len / 2; knob.position.z = len + 0.025; peg.visible = off < 0.98;
    // held by nothing outside: nothing can reach them, so they go see-through. The two counts stay solid, at 1
    const lost = S(0.43, 0.52, u) * (1 - S(0.75, 0.82, u)); two.forEach((t) => t.ghost.forEach((k) => { k.value = 1 - 0.56 * lost; }));
    const one = u > 0.4 && u < 0.9, tick = hump(0.4, 0.48, u) + hump(0.9, 0.96, u);
    two.forEach((t, k) => { t.num[0].visible = k === 1 || one; t.num[1].visible = k === 0 && !one; t.tag.rotation.z = -roll; t.tag.scale.set(1 + 0.3 * (k ? 0 : tick), 1 + 0.3 * (k ? 0 : tick), 1); t.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.47 + k * 0.03, 0.7 + k * 0.02); }); });
  } };
}
sketch('hoop-snake-runtime--grand', twins, 1.32, 0.95, 0, 6);
}

{ // ---- the empty promise: see-through until touched
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), L = (a, b, k) => a + (b - a) * k, lerp = L;
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const key3 = (u, k) => [0, 1, 2].map((j) => key(u, k.map(([t, p]) => [t, p[j]])));
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2, hump = (a, b, v) => sin(PI * S(a, b, v));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.018, a + 0.018, u)), 0);
const V = (...a) => new THREE.Vector3(...a), UP = V(0, 1, 0), VA = V(0, 0, 0), VB = V(0, 0, 0);
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k, x = 1, y = 1, z = 1) => { o.visible = k > 0.001; o.scale.set(max(1e-3, x * k), max(1e-3, y * k), max(1e-3, z * k)); };
const stage = (turn = 0.55, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
const put = (g, R, x, y, z) => { R.updateMatrix(); g.position.set(x, y, z).applyMatrix4(R.matrix); }; // a stage place, for a symbol in the unturned root
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0, 1, 1, 0.6); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.42, 1, 1, 0.6); return { e, q, look: (a, b) => q.position.set(a * r, b * r, r * 0.42), shut: (k) => { e.scale.y = max(0.12, 1 - 0.88 * k); } }; };
// a page block with dark edges, so blocks side by side can be counted
const block = (p, c, w, h, d) => { const j = free(grp(p)); bx(j, c, w, h, d, 0, 0, 0); const e = 0.028; for (const a of [-1, 1]) for (const b of [-1, 1]) { bx(j, INK, w + 0.01, e, e, 0, a * h / 2, b * d / 2); bx(j, INK, e, h + 0.01, e, a * w / 2, 0, b * d / 2); bx(j, INK, e, e, d + 0.01, a * w / 2, b * h / 2, 0); } return j; };

function wire() {
  const { G, R } = stage(0.3);
  const B = grp(R), C = grp(B), h = 0.56, w = 0.6, ROD = '#cfe6ff';
  for (const a of [-h, h]) for (const b of [-h, h]) { rod(C, ROD, [a, b, -h], [a, b, h], 0.05); rod(C, ROD, [-h, a, b], [h, a, b], 0.05); rod(C, ROD, [a, -h, b], [a, h, b], 0.05); }
  for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) ball(C, ROD, 0.07, x, y, z);
  bx(C, '#6f8fbd', 2 * h, 0.07, 2 * h, 0, -h, 0);
  const eyes = [-1, 1].map((s) => eye(C, s * 0.2, h + 0.1, h + 0.02, 0.16));
  const legs = [[-h, h], [h, h], [-h, -h], [h, -h]].map(([x, z]) => ({ x, z, leg: link(R, ROD, 0.045), foot: ball(R, ROD, 0.09, x * 1.06, 0.05, z * 1.06, 1.4, 0.6, 1.2) }));
  const BY = -h + 0.045 + w / 2, idea = free(grp(C, 0, BY, -0.05)), real = free(grp(C, 0, BY, -0.05));
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const k of [-0.4, 0, 0.4]) { if (a < 0 && b < 0) continue; const q = w / 2, t = 0.05, n = 0.14; bx(idea, '#ffe08a', n, t, t, k * w, a * q, b * q); bx(idea, '#ffe08a', t, n, t, a * q, k * w, b * q); bx(idea, '#ffe08a', t, t, n, a * q, b * q, k * w); }
  const solid = [bx(real, '#ffc61e', w, w, w, 0, 0, 0), bx(real, '#a5701e', w + 0.015, 0.12, w + 0.015, 0, 0, 0)].map(dither);
  // the promise: the same block, see-through
  const ghost = [bx(idea, '#ffc61e', w - 0.05, w - 0.05, w - 0.05, 0, 0, 0), bx(idea, '#a5701e', w - 0.035, 0.12, w - 0.035, 0, 0, 0)].map(dither);
  const SH = [h, 0.05, h], up = link(C, ROD, 0.05), lo = link(C, ROD, 0.05), el = ball(C, ROD, 0.055, 0, 0, 0), hand = ball(C, '#ffffff', 0.1, 0, 0, 0);
  ball(C, ROD, 0.075, ...SH);
  const spark = face(C, 0, BY + 0.05, 0.4), rays = burst(spark, 8, (g, i) => { const o = bx(g, '#fff3b0', 0.2, 0.06, 0.04, 0, 0, 0); o.rotation.z = i / 8 * TAU; }, 0.72);
  return { G, tick(u) {
    // looks at the outline, reaches in, touches: solid. Later it nods off, and the unused box is taken back
    const TOUCH = 0.34, near = S(0.2, TOUCH, u) * (1 - S(0.42, 0.54, u)), k = S(TOUCH, TOUCH + 0.035, u), gone = S(0.8, 0.93, u);
    const doze = env(u, 0.66, 0.74, 0.93, 0.98), joy = env(u, 0.42, 0.46, 0.56, 0.62), pok = bump(u, TOUCH - 0.02, TOUCH + 0.08);
    const y = 0.34 + h + 0.05 * Math.abs(sin(u * TAU * 10)) * joy - 0.05 * doze + 0.012 * sin(u * TAU * 3) - 0.03 * pok;
    B.position.y = y; C.rotation.z = 0.04 * sin(u * TAU * 10) * joy;
    legs.forEach((l) => place(l.leg, [l.x, y - h, l.z], [l.x * 1.06, 0.05, l.z * 1.06]));
    const H1 = [h + 0.14, -0.38, h + 0.1], H2 = [0.12, BY + 0.06, w / 2 + 0.03], hp = [0, 1, 2].map((j) => L(H1[j], H2[j], near)); hp[2] += 0.32 * sin(PI * near);
    const ep = [(SH[0] + hp[0]) / 2 + 0.17, (SH[1] + hp[1]) / 2 + 0.02, (SH[2] + hp[2]) / 2 + 0.12]; place(up, SH, ep); place(lo, ep, hp); el.position.set(...ep); hand.position.set(...hp);
    eyes.forEach((e) => { e.look(0, -0.3); const c = max(doze, joy * 0.7, blink(u, 0.1)); e.shut(c); e.e.position.y = h + 0.1 - 0.05 * c; });
    const pulse = 1 + 0.03 * sin(u * TAU * 6), there = S(TOUCH, TOUCH + 0.09, u);
      // it wavers while only promised, and fills in from see-through to solid under the hand
      const faint = 0.27 + 0.1 * sin(u * TAU * 7); ghost.forEach((g) => { g.value = faint; }); solid.forEach((g) => { g.value = 0.3 + 0.7 * there; }); size(idea, k > 0.5 && gone < 0.05 ? 0 : (gone >= 0.05 ? 1 : pulse));
    size(real, k < 0.02 ? 0 : (0.8 + 0.2 * k + 0.16 * bump(u, TOUCH, TOUCH + 0.1)) * (1 - S(0.6, 1, gone))); real.position.y = BY + 1.3 * gone;
    rays((u - TOUCH) / 0.13);
  } };
}
sketch('mm-wire-kernel-mm--grand', wire, 1.16, 0.86, 0, 6);
}

{ // ---- the stuck bell: its lid turns see-through, and it is still ringing
const PI = Math.PI;
const CY = '#55ffff', CY2 = '#1f9db0', MG = '#ff55ff', MG2 = '#a8309e', WH = '#f4f6ff', GR = '#5a6277', DK = '#2b3044';
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
/** eased keyframes [[u, value], ...] */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.85 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const own = (o) => { o.material = o.material.clone(); return o; };
const C1 = new THREE.Color(), C2 = new THREE.Color();
const mix = (o, a, b, k) => o.material.color.copy(C1.set(a)).lerp(C2.set(b), k);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const stage = (turn = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; return { G, R }; };
const prop = (p, x = 0, y = 0, z = 0) => { const g = grp(p, x, y, z); g.userData.detached = true; return g; };
/** a jointed leg from a hip to a foot on the floor */
function leg(p, c, shoeC, r = 0.06) {
  const g = grp(p), a = link(g, c, r), b = link(g, c, r), knee = ball(g, c, r * 1.25, 0, 0, 0), shoe = ball(g, shoeC, r * 1.8, 0, 0, 0, 1.45, 0.65, 1);
  return (hip, foot, out = 0.1) => { const at = [foot[0], foot[1] + r * 1.1, foot[2]], k = [(hip[0] + at[0]) / 2 + out, (hip[1] + at[1]) / 2, (hip[2] + at[2]) / 2]; place(a, hip, k); place(b, k, at); knee.position.set(...k); shoe.position.set(at[0] + 0.03, at[1], at[2]); };
}
/** an eye: a white disc that looks along +z, with a pupil that moves */
function eye(p, at, r) { const e = grp(p, ...at); ball(e, WH, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.5, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look(x, y, open = 1) { q.position.set(x * r * 0.45, y * r * 0.45, r * 0.52); e.scale.y = open; } }; }
const shape = (p, c, pts, depth, x = 0, y = 0, z = 0) => add(p, new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false }), c, x, y, z);

function bell() {
  const { G, R } = stage();
  const B = grp(R), body = grp(B), legs = [leg(B, CY, WH, 0.07), leg(B, CY, WH, 0.07)];
  add(body, new THREE.SphereGeometry(0.46, 28, 14, 0, TAU, 0, PI / 2), MG, 0, 0.22, 0);
  add(body, new THREE.CylinderGeometry(0.47, 0.54, 0.24, 28), MG, 0, 0.1, 0);
  add(body, new THREE.CylinderGeometry(0.58, 0.58, 0.07, 28), MG2, 0, -0.02, 0);
  ball(body, WH, 0.07, -0.24, 0.55, 0.3, 1, 1.6, 0.5);
  const dial = eye(body, [0.06, 0.18, 0.5], 0.19);
  const clap = grp(body, 0, 0.66, 0); ball(clap, CY2, 0.1, 0, 0, 0); rod(clap, CY, [0, 0, 0], [0.06, 0.24, 0], 0.045); ball(clap, CY, 0.12, 0.07, 0.27, 0);
  const cup = prop(R);
  add(cup, new THREE.CylinderGeometry(0.62, 0.69, 0.7, 28, 1, true), '#8d97b4', 0, 0.35, 0);
  add(cup, new THREE.CircleGeometry(0.62, 28), '#aab3cc', 0, 0.7, 0).rotation.x = -PI / 2;
  add(cup, new THREE.CylinderGeometry(0.72, 0.72, 0.08, 28, 1, true), CY2, 0, 0.04, 0);
  add(cup, new THREE.TorusGeometry(0.17, 0.045, 8, 18), '#aab3cc', -0.72, 0.38, 0);
  const waves = [-1, 1].map((k) => { const g = prop(R); const arcs = [0, 1].map((i) => { const a = add(g, new THREE.TorusGeometry(0.2 + i * 0.18, 0.035, 6, 16, 1.5), i ? CY : WH); a.rotation.z = k > 0 ? -0.75 : PI - 0.75; return a; }); return { g, arcs, k }; });
  const lid = []; cup.traverse((q) => { if (q.isMesh) lid.push(dither(q)); });
  return { G, tick(u) {
    // loud from before the lid lifts until it lands again, louder as it goes; shut away it rings as hard, unheard
    const ring = 1 - S(0.56, 0.6, u) + S(0.9, 0.95, u), shut = env(u, 0.62, 0.66, 0.82, 0.86), rage = max(ring, shut), beat = u * TAU * 28, hop = max(0, sin(u * TAU * 14)) * 0.17 * env(u, 0.22, 0.42, 0.55, 0.6);
    const down = S(0.55, 0.62, u) * (1 - S(0.86, 0.94, u)), under = env(u, 0.62, 0.66, 0.82, 0.86);
    const x = kf(u, [[0, -0.34], [0.2, 0.12], [0.55, 0], [0.64, 0], [0.73, -0.24], [0.84, -0.04], [0.95, -0.04], [1, -0.34]]);
    const walk = env(u, 0, 0.02, 0.17, 0.21) + under + env(u, 0.93, 0.95, 0.98, 1);
    const y = 0.3 + hop + Math.abs(sin(u * TAU * 12)) * 0.04 * walk - under * 0.07;
    body.position.set(x, y, 0); body.rotation.z = sin(beat) * 0.15 * rage + sin(u * TAU * 12) * 0.05 * walk * (1 - rage); body.scale.set(1, 1 - bump(u, 0.6, 0.66) * 0.12, 1);
    legs.forEach((l, i) => { const k = i ? 1 : -1, step = sin(u * TAU * 12 + i * PI) * walk; l([x + k * 0.2, y, 0.05], [x + k * 0.25 + step * 0.08, max(0, hop - 0.02) + max(0, step) * 0.08, 0.1], k * 0.09); });
    clap.rotation.z = sin(beat) * (0.8 * rage - 0.2 * shut); clap.scale.setScalar(1 - down * 0.25);
    const grow = S(0.5, 0.56, u) * (1 - S(0.93, 0.98, u));
    cup.position.set(x * S(0.55, 0.62, u), L(1.1, 0.36, down) + 0.55 * (1 - grow) + under * (hop + Math.abs(sin(u * TAU * 12)) * 0.05), 0); cup.rotation.z = under * sin(u * TAU * 12) * 0.06 + (1 - down) * -0.12; size(cup, grow); cup.scale.y *= 1 + 0.3 * down; // tall enough for the clapper to swing inside
    lid.forEach((k) => { k.value = 1 - 0.68 * env(u, 0.63, 0.68, 0.82, 0.86); });
    waves.forEach(({ g, arcs, k }) => { g.position.set(x + k * 0.66, y + 0.45, 0.2); arcs.forEach((a, i) => a.scale.setScalar(max(0.001, ring * (1.12 + 0.18 * sin(beat * 0.5 - i * 2))))); g.visible = ring > 0.02; });
    dial.look(kf(u, [[0, 0.7], [0.18, 0.5], [0.24, -0.8], [0.32, 0.8], [0.4, -0.6], [0.5, 0], [0.56, 0], [1, 0.7]]), kf(u, [[0, 0], [0.5, 0], [0.55, 1], [0.64, 0], [1, 0]]), blink(u, 7, 0.1, 0.97));
  } };
}
sketch('stuck-bell-drivers--grand', bell, 1.22, 0.9, 0, 7);
}

{ // ---- the brick tortoise: one last flicker

// ---- shared parts
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
/** eased key frames [[u, value], ...] */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3(), C1 = new THREE.Color(), C2 = new THREE.Color();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const own = (o) => { o.material = o.material.clone(); return o; };
const mix = (o, a, b, k) => o.material.color.copy(C1.set(a)).lerp(C2.set(b), k);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const free = (o) => { o.userData.detached = true; return o; };
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const mark = (p, x, y, z = 0.6) => { const g = free(grp(p, x, y, z)); g.rotation.x = -0.32; return g; }; // holds a symbol, turned to the eye
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 32), c, x, y, z); o.rotation.x = PI / 2; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
/** an eye that looks along +z */
function eye(p, at, r) { const e = grp(p, ...at); ball(e, '#f4f6ff', r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.5, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look(x, y, open = 1) { q.position.set(x * r * 0.45, y * r * 0.45, r * 0.52); e.scale.y = max(0.1, open); } }; }
/** block letters, centred, on a surface that looks along +z */
const GL = { 0: '###|#.#|#.#|#.#|###', 1: '.#.|##.|.#.|.#.|###', 2: '###|..#|###|#..|###', 3: '###|..#|.##|..#|###', C: '###|#..|#..|#..|###', R: '##.|#.#|##.|#.#|#.#', F: '###|#..|##.|#..|#..', N: '#..#|##.#|#.##|#..#|#..#', E: '###|#..|##.|#..|###' };
function text(p, s, c, px, x, y, z, gap = 1) { const g = free(grp(p, x, y, z)), rows = [...s].map((ch) => GL[ch].split('|')), w = rows.reduce((n, r) => n + r[0].length + gap, -gap); let at = -w / 2; for (const r of rows) { r.forEach((line, j) => [...line].forEach((q, i) => { if (q === '#') bx(g, c, px * 1.04, px * 1.04, 0.02, (at + i + 0.5) * px, (2 - j) * px, 0); })); at += r[0].length + gap; } return g; }


const at = (sx, y, d = 0) => [sx * cos(0.55) + d * sin(0.55), y, -sx * sin(0.55) + d * cos(0.55)];
const spot = (G, sx, y, d = 0.7) => { const g = free(grp(G, ...at(sx, y, d))); g.rotation.set(-0.32, 0.55, 0, 'YXZ'); return g; };
const SKIN = '#8cc25a', SKIN2 = '#5f9143';
function bricked(G) {
  const B = free(grp(G)), sh = grp(B, 0, 0.56, 0); bx(sh, '#b4523c', 1.15, 0.54, 0.7, 0, 0, 0); for (const x of [-0.38, 0, 0.38]) bx(sh, '#6a281e', 0.22, 0.02, 0.4, x, 0.273, 0);
  const win = grp(sh, -0.02, 0, 0.355); bx(win, INK, 0.9, 0.25, 0.02, 0, 0, 0); const cells = [...Array(6)].map((_, i) => own(bx(win, '#5be08a', 0.115, 0.17, 0.02, -0.35 + i * 0.14, 0, 0.012)));
  bx(sh, '#3a130d', 0.02, 0.44, 0.52, 0.576, 0, 0); // the hole it looks out of
  const H = grp(B); rod(H, SKIN2, [-0.4, -0.08, 0], [0.02, -0.02, 0], 0.13, 0.13); ball(H, SKIN, 0.235, 0.04, 0, 0, 1.2, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.15, 0.1, s * 0.16); ball(e, PALE, 0.105, 0, 0, 0); ball(e, INK, 0.06, s > 0 ? 0.072 : 0.055, -0.005, s * 0.04); bx(H, SKIN2, 0.19, 0.05, 0.13, 0.16, 0.2, s * 0.16).rotation.z = -0.1; return e; }); rod(H, INK, [0.27, -0.08, -0.1], [0.27, -0.08, 0.1], 0.016);
  const legs = [-1, 1].flatMap((a) => [-1, 1].map((s) => { const g = grp(B, a * 0.37, 0.36, s * 0.26); rod(g, SKIN, [0, 0.02, 0], [0, -0.24, 0], 0.125); ball(g, SKIN2, 0.14, 0.03, -0.28, 0, 1.2, 0.55, 1); return { g, ph: a * s }; }));
  const tail = rod(B, SKIN, [-0.5, 0.42, 0], [-0.82, 0.32, 0], 0.08, 0.02);
  return { B, sh, cells, pose(tuck, walk, ph) { B.position.y = -0.29 * S(0.35, 1, tuck); H.position.set(L(0.8, 0.43, S(0, 0.7, tuck)), 0.58, 0); tail.visible = tuck < 0.5; legs.forEach(({ g, ph: q }) => { g.position.y = 0.36 + 0.26 * tuck; g.visible = tuck < 0.95; g.rotation.z = 0.35 * walk * sin(ph + (q > 0 ? 0 : PI)); }); }, blink(k) { eyes.forEach((e) => { e.scale.y = k; }); } };
}
function tortoise() {
  const G = new THREE.Group(), STEP = 0.43, D = STEP * 4, N = 8;
  const belt = free(grp(G)); bx(belt, '#39406a', N * STEP, 0.14, 1.0, 0, -0.08, 0); const slats = [...Array(N)].map(() => bx(belt, '#59628c', 0.05, 0.02, 0.98, 0, 0, 0));
  const now = bricked(G), next = bricked(G);
  const shell = []; now.sh.traverse((q) => { if (q.isMesh && !now.cells.includes(q)) { own(q); shell.push([q, q.material.color.clone()]); } }); const DEAD = new THREE.Color('#565a66'), DEAD2 = new THREE.Color('#2c2f38');
  const dn = arrow(spot(G, 0, 1.64, 0.5), '#7fd8ff', 0.72); dn.rotation.z = -PI / 2; const xx = cross(spot(G, 0, 1.55, 0.5), '#ff3b30', 0.95);
  return { G, tick(u) {
    const go = S(0.77, 0.97, u);
    slats.forEach((s, i) => { const x = ((i * STEP + go * D + 0.2) % (N * STEP)) - N / 2 * STEP, k = S(0, 0.2, N / 2 * STEP - 0.03 - Math.abs(x)); s.position.x = x; s.scale.set(max(k, 0.001), 1, 1); s.visible = k > 0.05; });
    const tuck = S(0.35, 0.42, u), g1 = 1 - S(0.4, 0.75, go), thud = bump(u, 0.41, 0.47);
    now.pose(tuck, 0, 0); now.B.position.x = go * D; size(now.B, g1); now.B.position.y *= g1; now.B.scale.y *= 1 - 0.1 * thud; now.blink(blink(u, 3.4, 0.12) * (1 + 0.25 * env(u, 0.31, 0.33, 0.36, 0.4)) * (1 - 0.9 * S(0.36, 0.42, u)));
    const n = u < 0.03 ? 0 : min(4, 1 + floor((u - 0.03) / 0.07)), red = u > 0.31; now.cells.forEach((c, i) => { // the last flicker: out, back, out, one spark, and dead
      const lit = u < 0.47 || (u > 0.52 && u < 0.56) || (u > 0.62 && u < 0.66 && i === 0); c.visible = i < n && lit; c.material.color.set(u > 0.62 ? '#fff4e0' : red ? '#ff3b30' : '#5be08a'); });
    const dead = S(0.66, 0.73, u); shell.forEach(([q, was]) => { q.material.color.copy(was).lerp(was.r + was.g + was.b > 0.5 ? DEAD : DEAD2, dead); });
    const g2 = S(0.12, 0.5, go); next.pose(0, bump(u, 0.77, 0.98), u * TAU * 8); next.B.position.x = (go - 1) * D; size(next.B, g2); next.cells.forEach((c) => { c.visible = false; });
    show(dn, pop(0.0, 0.32, u, 0.04)); dn.position.y = -0.08 * sin(u * TAU * 7);
    show(xx, pop(0.31, 0.79, u, 0.04)); xx.position.y = -0.12 * S(0.36, 0.42, u); xx.position.x = 0.05 * sin(u * TAU * 16) * env(u, 0.32, 0.34, 0.42, 0.46);
  } };
}
sketch('tortoise-firmware--grand', tortoise, 1.46, 0.78, 0, 3.2);
}
