// D, "Hung in a frame": the block of layers with its cursor, inside a picture frame on a gallery wall. Rarer: the frame gains steps, a sill, columns, a pediment, a gold crown.
import { THREE, M, MID, grp, bx, cyl, rod, shade, fit, add, ext, poly, clamp, S, tnoise } from './stage.js'; import { rank, place } from './items.js';
import { DEEP, room, rough, T1, cursor, flyIn, LAND, rectRing, light, swap, burst, tx, dim, pop } from './parts.js';
const CELL_W = 2.4, H = 2.62, OW = 0.72, OH = [1.24, 1.24, 1.28, 1.34, 1.34, 1.34, 1.34], LAY = [1, 1, 2, 3, 4, 5, 6], T = 0.13, A = 0.455, N = 0.75; // the opening; layers a tier; a layer's height; half the block; the gap
const cut = poly([[-A, A], [-A, -A], [A - N, -A], [A - N, N - A], [A, N - A], [A, A]]), full = poly([[-A, -A], [A, -A], [A, A], [-A, A]]);
const slab = (p, m, y, h, gap) => { const g = ext(gap ? cut : full, h - 0.012); g.attributes.uv.array.forEach((v, k, a) => (a[k] = v / 1.1)); g.rotateX(-Math.PI / 2); return add(p, g, m, 0, y, 0); };
function block(b, it, k) { const n = LAY[k];
  if (it.id === 'thirty') { const p = M('paper', undefined, { map: tx('pg', (x, y) => 0.92 + ((y % 6 < 1 ? 0 : 1) - 0.5) * 0.12) }), q = M('paper', '#a8987a'); for (let i = 0; i < 2 + n; i++) slab(b, i % 2 ? q : p, i * 0.075, 0.075, i > 1); const h = (2 + n) * 0.075; slab(b, M('red'), h, 0.08, true); return 0.15; }
  if (it.id === 'manual') { [['leak', '#2f8ca4'], ['red', '#a02824']].forEach(([m, c], i) => { slab(b, M(m, c), i * 0.12, 0.035, false); const s = slab(b, M('paper'), i * 0.12 + 0.035, 0.05, false); s.scale.set(0.92, 1, 0.92); slab(b, M(m, c), i * 0.12 + 0.085, 0.035, false); }); return 0.24; }
  const rooms = it.id === 'syscall' ? ['kernel'] : it.id === 'ring-1' ? ['drivers', 'firmware', 'ring-1'] : it.id === 'seven' ? ['application'] : it.id === 'perfect' ? ['userspace', 'kernel', 'drivers', 'firmware', 'ring-2', 'ring-3'] : DEEP.slice([0, 1, 2, 3, 3, 4, 4][k], [0, 1, 2, 3, 3, 4, 4][k] + n);
  [...rooms].reverse().forEach((r, i) => slab(b, room(r), i * T, T, i > 0)); if (it.id === 'syscall') bx(b, M('glow', '#ffb84a', { glow: true }), 0.05, 0.02, 0.9, -0.24, T, 0); if (it.id === 'seven') for (let q = 0; q < 7; q++) bx(b, M('off-by-one'), 0.085, 0.02, 0.085, -0.36 + q * 0.12, T, 0.36); return T; }
/** The frame round an opening of half-size OW, h: every part belongs to the tier's own colour or to its second wood. */
function frame(p, k, tier, h) {
  const parts = [], a = (m, on, off) => { parts.push(swap(m, on, off)); return m; }, gold = tier === 'bitflip', t = [T1(tier), T1(tier, 0.36)], w = gold ? [M('bitflip', '#a8701c', { map: rough() }), T1(tier, 0.24)] : [M('wood', '#7a4a32', { map: rough() }), M('wood', '#3c2620', { map: rough() })], put = (geo, c, x, y, z) => a(add(p, geo, c[0], x, y, z), ...c), box = (c, x, y, z, ww, hh, d) => a(bx(p, c[0], ww, hh, d, x, y, z), ...c);
  const hh = h / 2, ring = (r0, r1, d, c) => put(ext(rectRing(OW, hh, r0, r1), d, { bevel: 0.012 }), c, 0, hh, 0); let top = h, out = OW;
  if (k === 0) { ring(0, 0.075, 0.09, t); top += 0.075; }
  if (k === 1) { ring(0, 0.1, 0.09, t); top += 0.1; const tape = [M('cream', '#e4dccb'), M('dark', '#3a3444')]; for (const [x, y, r] of [[-0.78, h + 0.06, 0.8], [0.78, h + 0.06, -0.8], [0.78, -0.05, 0.8]]) { const o = box(tape, x, y, 0.12, 0.34, 0.12, 0.02); o.rotation.z = r; } }
  if (k === 2) { ring(0, 0.06, 0.1, w); ring(0.06, 0.15, 0.2, t); top += 0.15; }
  if (k === 3) { ring(0, 0.06, 0.1, t); ring(0.06, 0.13, 0.19, w); ring(0.13, 0.2, 0.28, t); box(t, 0, -0.24, 0.24, 2.0, 0.09, 0.5); for (const s of [-1, 1]) box(w, s * 0.62, -0.34, 0.12, 0.14, 0.13, 0.24); top += 0.2; }
  if (k >= 4) { ring(0, 0.055, 0.1, t); ring(0.055, 0.1, 0.18, w); const cx = OW + 0.175, c1 = h + 0.1;
    box(w, 0, -0.17, 0.2, 2.0, 0.14, 0.44); box(t, 0, -0.275, 0.24, 2.08, 0.08, 0.52); for (const s of [-1, 1]) { const col = put(new THREE.CylinderGeometry(0.066, 0.075, h + 0.04, 10), t, s * cx, h / 2, 0.2); void col; box(t, s * cx, -0.05, 0.2, 0.2, 0.1, 0.24); box(t, s * cx, h + 0.05, 0.2, 0.2, 0.1, 0.24); }
    box(w, 0, c1 + 0.055, 0.18, 2.0, 0.12, 0.42); box(t, 0, c1 + 0.145, 0.22, 2.1, 0.07, 0.54); top = c1 + 0.18; out = 1;
    if (k === 5) { put(ext(poly([[-0.98, 0], [0.98, 0], [0, 0.42]]), 0.3), w, 0, top, 0); for (const s of [-1, 1]) { const o = box(t, s * 0.5, top + 0.235, 0.2, 1.1, 0.075, 0.44); o.rotation.z = -s * 0.405; } const o = box(t, 0, top + 0.15, 0.33, 0.17, 0.17, 0.08); o.rotation.z = Math.PI / 4; }
    if (gold) { // the crown: a broken arch, three finials, stones along the base
      const s0 = new THREE.Shape(); s0.absarc(0, 0, 0.46, 0, Math.PI, false); s0.lineTo(-0.32, 0); s0.absarc(0, 0, 0.32, Math.PI, 0, true); s0.closePath(); put(ext(s0, 0.3, { bevel: 0.012 }), t, 0, top, 0.02); const s1 = new THREE.Shape(); s1.absarc(0, 0, 0.32, 0, Math.PI, false); s1.closePath(); put(ext(s1, 0.12), w, 0, top, 0);
      for (let q = 0; q < 5; q++) { const an = (q + 0.5) * Math.PI / 5, o = box(t, Math.cos(an) * 0.19, top + Math.sin(an) * 0.19, 0.15, 0.2, 0.045, 0.06); o.rotation.z = an; } for (const x of [-0.86, 0.86]) { box(t, x, top + 0.06, 0.2, 0.18, 0.12, 0.2); put(new THREE.SphereGeometry(0.1, 9, 7), t, x, top + 0.2, 0.2); put(new THREE.ConeGeometry(0.05, 0.2, 7), t, x, top + 0.36, 0.2); } put(new THREE.SphereGeometry(0.085, 9, 7), t, 0, top + 0.52, 0.18);
      for (const [x, c] of [[-0.8, 'red'], [-0.4, 'blue'], [0, 'red'], [0.4, 'blue'], [0.8, 'red']]) box([M(c, undefined, { shine: 60 }), M('dark', '#3a3444')], x, -0.17, 0.43, 0.13, 0.08, 0.04); } }
  return parts; }
export default (items, cols, lb = 0, W = CELL_W) => (scene) => { const HH = H + lb, n = items.length, rows = Math.ceil(n / cols), TW = cols * W, TH = rows * HH; light(scene, TW, TH);
  const wall = M('wall', undefined, { map: tx('damask', (x, y) => { const u = Math.abs((x % 24) - 12), v = Math.abs((y % 24) - 12), q = (u + v) % 12; return 0.94 + (q < 2 ? 0.13 : 0) + (tnoise(x / 4, y / 4, 12) - 0.5) * 0.08; }) }), rail = M('wood', '#4a2c26', { map: rough() });
  for (let r = 0; r < rows; r++) { const y = TH / 2 - r * HH; if (lb) { bx(scene, rail, TW + 2, 0.07, 0.12, 0, y - H - 0.02, 0.02); bx(scene, M('wall', '#241c34'), TW + 2, lb, 0.1, 0, y - H - lb / 2, -0.06).receiveShadow = false; } }
  for (const s of [-1, 1]) bx(scene, wall, 1, TH + 1, 0.2, s * (TW / 2 + 0.5), 0, -0.1);
  const all = items.map((it, i) => { const [x, yc] = place(i, n, cols, W, HH), k = rank(it.tier), h = OH[k], yb = yc + lb / 2 - H / 2 + 0.43, c = grp(scene, x, yb, 0), hole = rectRing(OW, h / 2, 0, 0).holes[0];
    const sh = poly([[-W / 2, -0.45 - h / 2], [W / 2, -0.45 - h / 2], [W / 2, H - 0.4 - h / 2], [-W / 2, H - 0.4 - h / 2]]), tilt = grp(c, 0, k === 1 ? 0.03 : 0, 0); void hole; const p = new THREE.Path(); const rot = k === 1 ? -0.085 : 0, R = (a, b) => [a * Math.cos(rot) - (b + h / 2) * Math.sin(rot), a * Math.sin(rot) + (b + h / 2) * Math.cos(rot) - h / 2 + (rot ? 0.03 : 0)]; const cs = [[-OW, -h / 2], [-OW, h / 2], [OW, h / 2], [OW, -h / 2]].map(([a, b]) => R(a, b)); p.moveTo(...cs[0]); cs.slice(1).forEach((q) => p.lineTo(...q)); p.closePath(); sh.holes.push(p); tilt.rotation.z = rot;
    const wl = add(c, ext(sh, 0.2), wall, 0, h / 2, -0.2); wl.geometry.attributes.uv.array.forEach((v, q, a) => (a[q] = (v + (q & 1 ? yb + h / 2 + 9.6 : x + 9.6)) / 1.2));
    const inn = add(tilt, ext(rectRing(OW, h / 2, 0, 0.1), 1.35), M(it.tier, dim(MID(it.tier), 0.3), { map: rough() }), 0, h / 2, -1.4), bk = add(tilt, new THREE.PlaneGeometry(OW * 2, h), M(it.tier, dim(MID(it.tier), 0.2), { map: rough() }), 0, h / 2, -1.38); inn.castShadow = false;
    const hollow = M('hole', '#2c2434', { map: rough() }), box = [swap(inn, inn.material, hollow), swap(bk, bk.material, hollow)], fr = frame(tilt, k, it.tier, h);
    // the block leans towards us in the frame, one corner forward, and the cursor stands in its gap
    const lean = grp(tilt, 0, 0.31, -0.5); lean.rotation.x = 0.42; const b = grp(lean); b.rotation.y = -Math.PI / 4; const floor = block(b, it, k), slabs = [...b.children].map((q) => shade(q, 0.3)), s = 0.7, at = it.id === 'syscall' ? 0.16 : 0.14, v = it.id === 'manual' || k < 2 ? 0 : at;
    const home = [0, floor + 0.53 * s + 0.035, v], cur = cursor(lean, it.tier, s, { d: 0.15 }), gh = cursor(lean, it.tier, s, { dark: true, d: 0.15 }); gh.position.set(...home);
    const lamp = new THREE.PointLight(new THREE.Color(MID(it.tier)).lerp(new THREE.Color('#fff0d0'), 0.6), 0, 3, 0.4); lamp.position.set(-0.15, h * 0.7, 0.85); c.add(lamp); if (k === 1) rod(c, M('wood'), [0.98, -0.34, 0.3], [0.7, -0.02, 0.16], 0.045);
    return { cur, gh, home, box, fr, slabs, lamp, k, bits: burst(c, it.tier, k, [0, 0.5, 0.35], i) }; });
  return { cursors: all.map((c) => c.cur), tick(t, es) { all.forEach((c, i) => { const e = es[i]; flyIn(c.cur, c.home, e); c.gh.visible = e < LAND * 0.9; const q = e - LAND; c.box.forEach((f) => f(q > 0)); const m = c.slabs.length; c.slabs.forEach((f, j) => f(!(q > (m - 1 - j) * 0.05))); c.fr.forEach((f, j) => f(q > 0.12 + (j / c.fr.length) * 0.5));
      c.lamp.intensity = q > 0 ? 1.3 + c.k * 0.22 + 2.4 * (1 - S(0, 0.7, q)) : 0; c.bits(q); }); },
    shot: (a) => fit({ look: [0, 0, 0], w: TW - 0.02, h: TH, pitch: 0.12, fov: 4.5 }, a), foot: (i) => { const [x, y] = place(i, n, cols, W, HH); return [x, y - HH / 2 + lb - 0.1, 0.05]; } };
};
export const cell = { w: CELL_W, h: H };
