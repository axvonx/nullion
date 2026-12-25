// E, "It grows up around you": the layers themselves are the frame. They step up round the cursor one after another, outermost the top of the stack. Rarer: more layers, a heavier edge.
import { THREE, M, MID, grp, bx, fit, add, ext, clamp, S, tnoise, hash2 } from './stage.js'; import { rank, place } from './items.js';
import { DEEP, COUNT, room, rough, T1, cursor, flyIn, LAND, rectRing, light, swap, burst, backdrop, tx, pop } from './parts.js';
const CELL_W = 2.4, H = 2.6, OX = 0.36, OY = 0.45, RW = 0.1, UP = 0.115; // the hollow's half sides, a layer's width, how much higher each one stands
const LAYER = [['grass', '#58b846'], ['wood', '#c08050'], ['lib', '#d8342c'], ['night', '#6078b8'], ['pcb', '#24b860'], ['blue', '#62a8ff']]; // outermost first: the rooms' own colours, bright enough for two pixels each
export default (items, cols, lb = 0, W = CELL_W) => (scene) => { const HH = H + lb, n = items.length, rows = Math.ceil(n / cols), TW = cols * W, TH = rows * HH; light(scene, TW, TH, { at: [-5, 7, 12], amb: ['#b8b0d8', 1.25] });
  const fl = add(scene, new THREE.PlaneGeometry(TW + 1, TH + 1), M('floor', undefined, { map: tx('flr', (x, y) => (x % 24 < 1 || y % 24 < 1 ? 0.7 : 0.94 + (tnoise(x / 6, y / 6, 8) - 0.5) * 0.14)) }), 0, 0, -0.02); fl.geometry.attributes.uv.array.forEach((v, q, a) => (a[q] = v * ((q & 1 ? TH + 1 : TW + 1) / 1.5)));
  const all = items.map((it, i) => { const [x, yc] = place(i, n, cols, W, HH), k = rank(it.tier), c = grp(scene, x, yc + lb / 2 - 0.09, 0), N = COUNT[k]; if (k === 1) c.rotation.z = -0.1;
    const back = grp(c), pic = backdrop(back, it, k, OX * 2, OY * 2, 0.02), off = add(c, new THREE.PlaneGeometry(OX * 2, OY * 2), M('hole', '#1c1826'), 0, 0, 0.01), rings = [];
    for (let q = 0; q < N; q++) { const id = N === 1 ? k : N - 1 - q, g = grp(c), h = (q + 1) * UP, geo = ext(rectRing(OX, OY, q * RW + 0.008, (q + 1) * RW), h, { bevel: 0.01 }); geo.attributes.uv.array.forEach((v, z, a) => (a[z] = v / 1.1)); const on = M(...LAYER[id], { map: rough() }), m = add(g, geo, on); rings.push({ g, f: swap(m, on, M('dark', ['#4a445c', '#343044'][q % 2])), h }); }
    // the edge, in the tier's colour: a bare line, then corners, then studs, then a crest
    const R = N * RW, h = N * UP + 0.05, ew = [0.05, 0.07, 0.05, 0.06, 0.06, 0.065, 0.075][k], g = grp(c), bits = [], a = (o, on = T1(it.tier), of = T1(it.tier, 0.3)) => { bits.push(swap(o, on, of)); return o; }; a(add(g, ext(rectRing(OX, OY, R, R + ew), h, { bevel: 0.008 }), T1(it.tier)));
    if (k >= 3) for (const sx of [-1, 1]) for (const sy of [-1, 1]) a(bx(g, T1(it.tier), 0.17, 0.17, h + 0.1, sx * (OX + R), sy * (OY + R), (h + 0.1) / 2)); if (k >= 4) for (const s of [-1, 1]) { a(bx(g, T1(it.tier), 0.13, 0.24, h + 0.08, s * (OX + R), 0, (h + 0.08) / 2)); a(bx(g, T1(it.tier), 0.24, 0.13, h + 0.08, 0, s * (OY + R), (h + 0.08) / 2)); }
    if (k >= 5) { a(bx(g, T1(it.tier), 0.4, 0.11, h, 0, OY + R + 0.1, h / 2)); if (k === 6) for (const d of [-0.16, 0, 0.16]) a(bx(g, T1(it.tier), 0.07, d ? 0.1 : 0.17, h, d, OY + R + 0.19 + (d ? 0 : 0.03), h / 2)); }
    if (k === 1) { const o = a(bx(g, M('cream'), 0.34, 0.12, 0.02, 0.42, 0.5, h + 0.02), M('cream'), M('dark', '#4a445c')); o.rotation.z = -0.7; }
    rings.push({ g, f: (v) => bits.forEach((q) => q(v)), h });
    const s = 0.6, home = [0, 0, 0.24], cur = cursor(c, it.tier, s, { d: 0.14 }), gh = cursor(c, it.tier, s, { dark: true, d: 0.05 }); gh.position.set(0, 0, 0.06);
    const lamp = new THREE.PointLight(new THREE.Color(MID(it.tier)).lerp(new THREE.Color('#fff0d0'), 0.5), 0, 2.2, 0.6); lamp.position.set(0, 0.1, 0.9); c.add(lamp); return { cur, gh, home, back, off, rings, lamp, k, bits: burst(c, it.tier, k, [0, -0.2, 0.7], i) }; });
  return { cursors: all.map((c) => c.cur), tick(t, es) { all.forEach((c, i) => { const e = es[i], q = e - LAND; flyIn(c.cur, c.home, e, { front: 1.7 }); c.gh.visible = q < -0.05; c.back.visible = q > 0; c.off.visible = q <= 0;
      c.rings.forEach((r, j) => { const u = (q - 0.06 - j * 0.085) / 0.26; r.f(u > 0); r.g.scale.z = u > 0 ? Math.max(0.12, pop(u)) : 0.12; }); c.lamp.intensity = q > 0 ? 0.7 + c.k * 0.1 + 2 * (1 - S(0, 0.6, q)) : 0; c.bits(q); }); },
    shot: (a) => fit({ look: [0, 0, 0], w: TW - 0.02, h: TH, pitch: 0.2, fov: 4.5 }, a), foot: (i) => { const [x, y] = place(i, n, cols, W, HH); return [x, y - HH / 2 + lb - 0.02, 0.05]; } };
};
export const cell = { w: CELL_W, h: H };
