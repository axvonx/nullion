// uarch/z4-3t (round 11): The lighthouse harbour, polished. From t5-3t (owner picked its high shot): a sea-cave harbour cut into a stone floor.
// A lighthouse island in the middle; four jetties of different length run out from it; eight numbered berths stand on a quay arc.
// Eight boats (the instructions) sail out on separate jetties, work at the end, come back in any order and moor in number order.
// Blueprint palette, cyan key. Pure three.js (three/kit.js). Needs `T3` in scope.
{
const K = T3, { THREE, box, mat } = K, h2 = K.hash2, tn = K.tnoise, TAU = Math.PI * 2;
const C0 = '#031418', C1 = '#0c5a6c', C2 = '#34e0e8', C3 = '#eafffc';
const DROP = { cool: false, s2To: C0, s2k: 0.4, s2s: 1 };
const BANDS = [
  { name: 'void', ramp: 'rock', ramps: [[C0, C1]], cool: false },
  { name: 'rock', ramps: [[C0, C1, C2]], ...DROP },
  { name: 'metal', ramps: [[C0, C1, C2, C3]], ...DROP },
  { name: 'wood', ramps: [[C0, C1, C2]], ...DROP },
  { name: 'glass', ramps: [[C1, C2, C3]], ...DROP },
  { name: 'sea', ramps: [[C0, C1, C2]], cool: false, s2To: C1, s2k: 0.2, s2s: 1 },
  { name: 'lamp', ramps: [[C2, C3]], cool: false },
];
const D = Math.PI / 180, UP = new THREE.Vector3(0, 1, 0), CZ = 30, BR = 14, ISL = 2.8, QY = 0.8;
const AL = [-64, -22, 22, 64].map((a) => a * D), RL = [4.4, 5.8, 7.2, 8.6], AS = (i) => (-74 + 21.14 * i) * D;
const pol = (a, r) => [r * Math.sin(a), CZ - r * Math.cos(a)], off = (a, r, s) => { const p = pol(a, r); return [p[0] + Math.cos(a) * s, p[1] + Math.sin(a) * s]; };
let PAL = null, MT = null;
const FONT = { 1: [4, 12, 4, 4, 4, 4, 14], 2: [14, 17, 1, 2, 4, 8, 31], 3: [30, 1, 1, 14, 1, 1, 30], 4: [2, 6, 10, 18, 31, 2, 2], 5: [31, 16, 30, 1, 1, 17, 14], 6: [6, 8, 16, 30, 17, 17, 14], 7: [31, 1, 2, 4, 8, 8, 8], 8: [14, 17, 17, 14, 17, 17, 14] };
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'blueprint' });
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  const n01 = (x, y, p) => tn(x, y, p) - 0.5;
  const rockT = K.canvasTex(64, (x, y) => (y % 16 < 1 ? 1.25 : 1) * (0.78 + 0.1 * Math.sin(y * 0.4 + tn(x / 20, y / 20, 3) * 6)) + n01(x / 10, y / 10, 6.4) * 0.2 + (h2(x * 3, y) < 0.012 ? 0.2 : 0));
  const slabT = K.canvasTex(64, (x, y) => { const e = ((y % 32 < 1 || x % 32 < 1) ? 0.7 : 1) * (((x >> 5) + (y >> 5)) % 2 ? 1.06 : 0.94); return e * (0.9 + n01(x / 12, y / 12, 5.3) * 0.16); });
  const blockT = K.canvasTex(64, (x, y) => { const row = y >> 4, xx = (x + (row & 1) * 16) & 31; return (xx === 0 || (y & 15) === 0) ? 0.55 : 0.86 + (h2((x + (row & 1) * 16) >> 5, row) - 0.5) * 0.2 + n01(x / 9, y / 9, 7) * 0.08; });
  const plankT = K.canvasTex(64, (x, y) => { const nail = (y % 16 === 4 || y % 16 === 12) && (x % 32 === 3) ? 1.3 : 1; return ((x % 16) < 1 ? 0.6 : 0.9 + (h2(x >> 4, y >> 5) - 0.5) * 0.16) * nail; });
  const plateT = K.canvasTex(64, (x, y) => ((x % 32 < 1 || y % 32 < 1) ? 0.7 : 1) * (((x % 32 === 3 || x % 32 === 29) && (y % 32 === 3 || y % 32 === 29)) ? 1.3 : 1) * (0.9 + n01(x / 16, y / 16, 4) * 0.12));
  const bandT = K.canvasTex(32, (x, y) => ((y >> 3) % 2 ? 1.0 : 0.72));
  const hullT = K.canvasTex(64, (x, y) => (x % 16 < 1 ? 0.7 : 1) * (y % 21 < 1 ? 0.7 : 1) * (0.92 + n01(x / 10, y / 10, 6) * 0.1));
  const digit = (n) => K.canvasTex(16, (x, y) => { const gx = Math.floor((x - 3) / 2), gy = Math.floor((y - 1) / 2); if (x < 1 || y < 1 || x > 14 || y > 14) return 0.75; if (gx >= 0 && gx < 5 && gy >= 0 && gy < 7 && ((FONT[n][gy] >> (4 - gx)) & 1)) return 1.0; return 0.42; });
  const sea = K.water('sea', '#7adcf0', { shine: 140, dark: 0.85 }); sea.map = K.canvasTex(64, (x, y) => 0.7 + 0.3 * Math.max(0, Math.sin(x * 0.39 + y * 0.18 + tn(x / 10, y / 10, 6.4) * 7)) * (0.7 + 0.3 * Math.sin(y * 0.2))); sea.map.repeat.set(7, 7); sea.emissive = new THREE.Color('#0a3e4c');
  MT = {
    rock: M('rock', '#2e8ca8', { map: rockT }), land: M('rock', '#2e8aa0', { map: slabT, phong: true, shininess: 60, specular: 0x4aa8b0 }), quay: M('rock', '#2e94ac', { map: blockT }),
    wood: M('wood', '#58b8cc', { map: plankT }), woodD: M('wood', '#1c6478'),
    metal: M('metal', '#7ad0e0', { map: plateT, phong: true, shininess: 90, specular: 0xa0f0ff, emissive: '#06303a' }),
    hull: M('metal', '#6ac0d4', { map: hullT, phong: true, shininess: 70, specular: 0x8ae8f4, emissive: '#06303a' }),
    trim: M('metal', '#b8f4f4', { phong: true, shininess: 140, specular: 0xffffff, emissive: '#0a4650' }),
    tower: M('metal', '#7ad0e0', { map: bandT, phong: true, shininess: 60, specular: 0x8ae8f4, emissive: '#06303a' }),
    glass: M('glass', '#a0e8f0', { phong: true, shininess: 150, specular: 0xffffff, emissive: '#0c5058' }),
    glow: M('lamp', '#9ae8f0', { emissive: '#40c8d0' }), lamp: M('lamp', C3, { emissive: C3 }),
    quayIn: M('rock', '#2e94ac', { map: blockT, side: THREE.BackSide }), sea, edge: M('metal', C2, { emissive: '#208890' }), voidm: M('rock', '#031418', { side: THREE.DoubleSide }),
    sign: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => M('metal', '#eafffc', { map: digit(n), emissive: '#2a8a96' })),
  };
  MT.lamp.fog = false;
}
const mesh = (g, m, cast = true) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
const P3 = (x, y, z) => new THREE.Vector3(x, y, -z);
const cyl = (G, m, r0, r1, h, x, y, z, seg = 12, cast = true) => { const o = mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m, cast); o.position.set(x, y + h / 2, -z); G.add(o); return o; };
const bx = (G, m, x0, x1, y0, y1, z0, z1, uv = 1.6) => { const o = box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }); G.add(o); return o; };
// a plank-like bar between two scene (x, z) points
const bar = (G, m, a, b, w, h, y) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), o = mesh(new THREE.BoxGeometry(L, h, w), m); K.worldUV(o.geometry, 1.6, 1.6); o.position.set((a[0] + b[0]) / 2, y + h / 2, -(a[1] + b[1]) / 2); o.rotation.y = Math.atan2(dz, dx); G.add(o); return o; };
function pathAt(pts, s) { // a point s metres along a polyline, and the direction there
  let d = Math.max(0, s);
  for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l || k === pts.length - 1) { const t = l ? Math.min(1, d / l) : 1; return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d: l ? [(b[0] - a[0]) / l, (b[1] - a[1]) / l] : [1, 0] }; } d -= l; }
}
const plen = (pts) => pts.reduce((s, p, k) => (k ? s + Math.hypot(p[0] - pts[k - 1][0], p[1] - pts[k - 1][1]) : 0), 0) + 0;

function buildBoat(i) {
  const root = new THREE.Group(), hullG = new THREE.Group(); root.add(hullG);
  const sh = new THREE.Shape(); [[1.9, 0], [1.3, 0.62], [-1.6, 0.78], [-1.9, 0.55], [-1.9, -0.55], [-1.6, -0.78], [1.3, -0.62]].forEach(([x, y], k) => (k ? sh.lineTo(x, y) : sh.moveTo(x, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }); g.rotateX(-Math.PI / 2); K.worldUV(g, 2.2, 2.2);
  const hull = mesh(g, MT.hull, true); hull.position.y = -0.12; hullG.add(hull);
  const rim = mesh(new THREE.BoxGeometry(3.4, 0.08, 1.25), MT.trim, false); rim.position.set(-0.1, 0.4, 0); hullG.add(rim);
  const cab = mesh(new THREE.BoxGeometry(1.3, 0.75, 1.0), MT.metal, true); cab.position.set(-0.7, 0.8, 0); K.worldUV(cab.geometry, 1.4, 1.4); hullG.add(cab);
  const win = mesh(new THREE.BoxGeometry(0.06, 0.28, 0.8), MT.glow, false); win.position.set(-0.04, 0.95, 0); hullG.add(win);
  const roof = mesh(new THREE.BoxGeometry(1.5, 0.1, 1.2), MT.trim, false); roof.position.set(-0.7, 1.22, 0); hullG.add(roof);
  const mast = mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.0, 6), MT.trim, false); mast.position.set(0.55, 1.4, 0); hullG.add(mast);
  const bow = mesh(new THREE.SphereGeometry(0.17, 8, 6), MT.lamp, false); bow.position.set(1.55, 0.52, 0); hullG.add(bow);
  const board = mesh(new THREE.BoxGeometry(2.1, 1.45, 0.07), MT.sign[i], false); board.position.set(0, 3.5, 0); root.add(board);      // the number flag: never turns with the hull
  const post = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 5), MT.trim, false); post.position.set(0, 2.55, 0); root.add(post);
  return { root, hullG, board };
}
function build(c) {
  const { G, anim, L, scene } = c;
  const lamp = (x, y, z, i, r, col = 0x5ae0e8) => { const pl = new THREE.PointLight(col, i, r, 1.5); pl.position.set(x, y, -z); G.add(pl); return pl; };
  // ---- the cave: back wall with a sea gate, side walls, ribbed roof with stalactites ----
  const RW = 56, ZB = CZ + 17;
  bx(G, MT.rock, -RW, -7, 0, 20, ZB, ZB + 2, 4); bx(G, MT.rock, 7, RW, 0, 20, ZB, ZB + 2, 4); bx(G, MT.rock, -7, 7, 10, 20, ZB, ZB + 2, 4); bx(G, MT.voidm, -7, 7, -1, 10, ZB + 1, ZB + 1.2, 4);
  for (const x of [-7.4, 7.4]) { bx(G, MT.metal, x - 0.45, x + 0.45, 0, 10.4, ZB - 1.4, ZB - 0.2, 1.2); lamp(x, 7.5, ZB - 2, 18, 12); const l = bx(G, MT.glow, x - 0.25, x + 0.25, 7.1, 7.9, ZB - 2.2, ZB - 1.7, 1); l.castShadow = false; }
  bx(G, MT.metal, -7.2, 7.2, 10.1, 11.0, ZB - 1.4, ZB - 0.2, 1.2);                                                  // the lintel
  for (let x = -6; x <= 6; x += 1.2) bx(G, MT.trim, x - 0.05, x + 0.05, 0.3, 9.9, ZB + 0.6, ZB + 0.72, 1).castShadow = false;   // the gate bars
  bx(G, MT.rock, -RW, -RW + 2, 0, 20, -12, ZB, 5); bx(G, MT.rock, RW - 2, RW, 0, 20, -12, ZB, 5); bx(G, MT.rock, -RW, RW, 18, 20, -12, ZB + 2, 5);
  for (let z = -4; z <= ZB - 2; z += 10) bx(G, MT.quay, -RW, RW, 16.6, 18, z - 0.7, z + 0.7, 3).castShadow = false;   // roof ribs
  for (let k = 0; k < 26; k++) { const x = (h2(k, 4) - 0.5) * 90, z = 4 + h2(k, 8) * (ZB - 6), r = 0.4 + h2(k, 1) * 0.5, hh = 1.2 + h2(k, 2) * 2.4; if (Math.abs(x) < 3 && z > 26) continue; cyl(G, MT.rock, r, 0.05, hh, x, 16.6 - hh + 0.1, z, 7, false); }
  // ---- the land: a stone floor with the round basin cut out of it; a quay wall, coping and iron rings ----
  const shape = new THREE.Shape(); shape.moveTo(-RW, -12); shape.lineTo(RW, -12); shape.lineTo(RW, ZB); shape.lineTo(-RW, ZB); shape.closePath();
  const hole = new THREE.Path(); for (let k = 0; k <= 64; k++) { const a = (k / 64) * TAU; (k ? hole.lineTo : hole.moveTo).call(hole, Math.sin(a) * BR, CZ - Math.cos(a) * BR); } shape.holes.push(hole);
  const lg = new THREE.ExtrudeGeometry(shape, { depth: QY + 0.8, bevelEnabled: false, curveSegments: 8 }); lg.rotateX(-Math.PI / 2); lg.translate(0, -0.8, 0); K.worldUV(lg, 3.2, 3.2);
  const land = mesh(lg, MT.land, true); G.add(land);
  const coping = mesh(new THREE.RingGeometry(BR - 0.15, BR + 0.7, 72), MT.quay, false); coping.rotation.x = -Math.PI / 2; coping.position.set(0, QY + 0.02, -CZ); K.worldUV(coping.geometry, 1.6, 1.6); G.add(coping);
  // wall face of the basin: a stone-block cylinder just inside the hole
  const wall = mesh(new THREE.CylinderGeometry(BR - 0.01, BR - 0.01, QY + 0.8, 72, 1, true), MT.quayIn, false); K.worldUV(wall.geometry, 3, 1.6); wall.position.set(0, (QY - 0.8) / 2, -CZ); G.add(wall);
  // ---- the water: one sheet over the basin, with its ripple ----
  const w = K.waterSurface(-BR - 1, BR + 1, CZ - BR - 1, CZ + BR + 1, 0, MT.sea, MT.edge, { edges: '' }); G.add(w.group); anim.push((t) => w.tick(t));
  // ---- the island and the lighthouse ----
  cyl(G, MT.quay, ISL, ISL + 0.35, QY + 0.8, 0, -0.8, CZ, 20); cyl(G, MT.land, ISL - 0.1, ISL - 0.1, 0.05, 0, QY, CZ, 20, false);
  cyl(G, MT.rock, 2.3, 2.7, 1.6, 0, QY, CZ, 12); cyl(G, MT.tower, 1.55, 2.2, 8.0, 0, QY + 1.6, CZ, 14);
  cyl(G, MT.trim, 2.35, 2.35, 0.35, 0, QY + 9.6, CZ, 14); for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; cyl(G, MT.trim, 0.05, 0.05, 0.8, Math.cos(a) * 2.3, QY + 9.95, CZ + Math.sin(a) * 2.3, 5, false); }
  cyl(G, MT.glass, 1.35, 1.35, 1.9, 0, QY + 9.95, CZ, 12, false); cyl(G, MT.glow, 0.95, 0.95, 1.3, 0, QY + 10.2, CZ, 10, false); cyl(G, MT.trim, 1.7, 0.2, 1.3, 0, QY + 11.85, CZ, 12); cyl(G, MT.trim, 0.12, 0.12, 0.8, 0, QY + 13.1, CZ, 6, false);
  for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + 0.4; const wn = bx(G, MT.glow, Math.cos(a) * 1.9 - 0.12, Math.cos(a) * 1.9 + 0.12, QY + 3 + k * 1.5, QY + 3.5 + k * 1.5, CZ + Math.sin(a) * 1.9 - 0.12, CZ + Math.sin(a) * 1.9 + 0.12, 1); wn.castShadow = false; }
  bx(G, MT.woodD, -0.5, 0.5, QY, QY + 1.5, CZ - 2.6, CZ - 2.1, 1.2);                                                  // its door, facing us
  lamp(0, QY + 10.8, CZ - 1.4, 150, 46, 0xc0fff8); lamp(0, QY + 3, CZ - 5.5, 10, 12);
  // ---- four jetties of different length, plank decks on piles, a lamp post at each end ----
  for (let l = 0; l < 4; l++) {
    const a = AL[l], r0 = ISL, r1 = RL[l], A = pol(a, r0), B = pol(a, r1);
    bar(G, MT.wood, A, B, 1.5, 0.22, QY - 0.5); bar(G, MT.metal, off(a, r0, 0.82), off(a, r1, 0.82), 0.1, 0.1, QY - 0.32); bar(G, MT.metal, off(a, r0, -0.82), off(a, r1, -0.82), 0.1, 0.1, QY - 0.32);
    for (let r = r0 + 0.5; r < r1; r += 1.1) for (const s2 of [0.72, -0.72]) { const p = off(a, r, s2); const ld = bx(G, MT.lamp, p[0] - 0.09, p[0] + 0.09, QY - 0.26, QY - 0.1, p[1] - 0.09, p[1] + 0.09, 1); ld.castShadow = false; }
    for (let r = r0 + 0.8; r < r1; r += 1.6) { for (const s of [0.7, -0.7]) { const p = off(a, r, s); cyl(G, MT.woodD, 0.1, 0.1, 1.4, p[0], -0.9, p[1], 6, false); } }
    const E = pol(a, r1 + 0.1); bx(G, MT.wood, E[0] - 0.85, E[0] + 0.85, QY - 0.5, QY - 0.28, E[1] - 0.85, E[1] + 0.85, 1.6); cyl(G, MT.metal, 0.12, 0.14, 2.3, E[0], QY - 0.3, E[1], 8, false);
    const lp = bx(G, MT.glow, E[0] - 0.28, E[0] + 0.28, QY + 2.0, QY + 2.6, E[1] - 0.28, E[1] + 0.28, 1); lp.castShadow = false; lamp(E[0], QY + 2.3, E[1], 22, 11); for (let g = 0; g < 3; g++) { const gl = bx(G, MT.lamp, E[0] - 0.5 + g * 0.2, E[0] + 0.5 - g * 0.2, 0.03, 0.06, E[1] - 1.9 - g * 0.5, E[1] - 1.7 - g * 0.5, 1); gl.castShadow = false; anim.push((t) => { gl.scale.x = 0.8 + 0.3 * Math.sin(t * 2.1 + g + l); }); }
  }
  // ---- eight numbered berths on the quay arc ----
  for (let i = 0; i < 8; i++) {
    const p = pol(AS(i), BR + 0.55), q = pol(AS(i), BR - 0.3);
    cyl(G, MT.metal, 0.28, 0.34, 0.8, p[0], QY, p[1], 8);
    cyl(G, MT.trim, 0.06, 0.06, 1.8, p[0], QY + 0.4, p[1] + 0.55, 6, false);
    const bd = mesh(new THREE.BoxGeometry(1.15, 0.8, 0.08), MT.sign[i], false); bd.position.set(p[0], QY + 2.3, -(p[1] + 0.55)); G.add(bd);
    const lt = bx(G, MT.lamp, p[0] - 0.2, p[0] + 0.2, QY + 3.0, QY + 3.4, p[1] + 0.35, p[1] + 0.75, 1); lt.castShadow = false;
    if (i % 2 === 0) lamp(p[0], QY + 3.6, p[1], 16, 10);
    const ring = mesh(new THREE.TorusGeometry(0.18, 0.04, 5, 10), MT.trim, false); ring.position.set(q[0], QY - 0.3, -q[1]); ring.rotation.y = AS(i); G.add(ring);
  }
  // ---- the eight boats: out on a jetty, a dwell at its end, round to the berth, wait there, retire in number order ----
  const laneOf = [3, 0, 1, 0, 2, 1, 0, 3], durs = [4.4, 6.2, 8.0, 10.0], GAP = 0.95, sc = []; let prev = -1;
  for (let i = 0; i < 8; i++) { const s = i * GAP; sc.push({ i, s, tDone: s + durs[laneOf[i]], tRet: 0 }); }
  for (const q of sc) { q.tRet = Math.max(q.tDone + 0.5, prev + 1.0); prev = q.tRet; }
  const CYC = Math.ceil(sc[7].tRet + 2.6);
  const paths = sc.map((q) => { const l = laneOf[q.i], a = AL[l], S = off(a, ISL + 0.9, 1.35), E = off(a, RL[l] + 0.9, 1.35), E2 = off(a, RL[l] + 2.8, 0), Bq = pol(AS(q.i), BR - 2.8), M1 = pol((a + AS(q.i)) / 2, 10.8), M2 = pol(AS(q.i), BR - 5.4); return [S, E, E2, M1, M2, Bq]; });
  const lens = paths.map((p, i) => { const e = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]); return { d1: e, tot: plen(p) }; });
  const wakes = sc.map(() => [0, 1].map(() => { const r = mesh(new THREE.RingGeometry(0.95, 1.12, 24), MT.edge, false); r.rotation.x = -Math.PI / 2; r.position.y = 0.05; r.visible = false; G.add(r); return r; }));
  const boats = sc.map((q) => { const b = buildBoat(q.i); b.root.scale.setScalar(1.2); b.root.visible = false; G.add(b.root); let pl = null; if (q.i % 3 === 0) { pl = new THREE.PointLight(0xd0ecff, 14, 8, 1.5); pl.position.y = 1.6; b.root.add(pl); } return { ...b, pl, q }; });
  const posAt = (i, tau) => {
    const q = sc[i], p = paths[i], { d1, tot } = lens[i], u = (tau - q.s) / (q.tDone - q.s);
    const s = u <= 0.4 ? (u / 0.4) * d1 : u <= 0.54 ? d1 : u >= 1 ? tot : d1 + ((u - 0.54) / 0.46) * (tot - d1);
    return s;
  };
  anim.push((t, on) => {
    const tau = ((on ? t : 0) + 5.4) % CYC;
    for (const b of boats) {
      const q = b.q, p = paths[q.i]; let vis = tau >= q.s && tau <= q.tRet + 1.0, k = 1, sink = 0, work = 0;
      if (!vis) { b.root.visible = false; if (b.pl) b.pl.intensity = 0; continue; }
      const s = tau >= q.tRet ? lens[q.i].tot : posAt(q.i, tau), a = pathAt(p, s), a1 = pathAt(p, s + 0.9), a0 = pathAt(p, s - 0.9);
      const dx = a1.d[0] + a.d[0] + a0.d[0], dz = a1.d[1] + a.d[1] + a0.d[1];
      if (tau >= q.tRet) sink = Math.min(1, (tau - q.tRet) / 1.0);
      const u = (tau - q.s) / (q.tDone - q.s); work = u > 0.4 && u < 0.54 ? 1 : 0;
      wakes[q.i].forEach((wr, k) => { const ph = (tau * 0.8 + q.i * 0.37 + k * 0.5) % 1; wr.visible = sink === 0 && !(tau > q.tDone + 0.2); wr.position.set(a.p[0], 0.05, -a.p[1]); wr.scale.set(1.3 + 2.6 * ph, 1.3 + 2.6 * ph, 1); });
      b.root.visible = true; b.root.position.set(a.p[0], -1.6 * sink + 0.1 + 0.05 * Math.sin(tau * 2.2 + q.i * 1.7), -a.p[1]);
      b.hullG.rotation.y = Math.atan2(dz, dx); b.hullG.rotation.z = 0.04 * Math.sin(tau * 1.7 + q.i); b.board.scale.setScalar(1 + 0.12 * work);
      if (b.pl) b.pl.intensity = 14 * (1 - sink);
    }
  });
  c.cyc = CYC;
}
const worlds = new Map(), shot = (P) => ({ eye: 11.5, vy: 36, f: 170, vx: 150, cx: 0, cz: 0, psi: 0, ...P });
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = [], L = []; scene.add(G);
  build({ G, anim, L, scene });
  scene.add(new THREE.AmbientLight(0x4ac0c8, 0.95), new THREE.HemisphereLight(0x70f0f0, 0x0a3038, 0.9));
  scene.fog = new THREE.Fog(0x062830, 26, 92);
  K.sun(scene, { toSun: [-0.35, 1, -0.3], colour: 0xa8fff4, intensity: 1.15, centre: [0, 0, CZ], size: 34, depth: 70, mapSize: 1024 });
  const th = P.psi, Cv = new THREE.Vector3(P.cx, 0, -P.cz);
  G.rotation.y = th; G.position.copy(Cv.clone().applyAxisAngle(UP, th).negate());
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, near: 0.2, far: 96 });
  return { scene, cam, update: (t, on) => { for (const a of anim) a(t, on); } };
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); if (!worlds.has(key)) worlds.set(key, world(p));
  const w = worlds.get(key), on = fl.motion !== false;
  w.update(on ? t : 0, on);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.015, edge: 0.4, crease: 0.2, ao: 0.4 });
}
const RAMPS = { rock: [C0, C1, C2], 'rock~s2': [C0, C0, C1], metal: [C0, C1, C2, C3], 'metal~s2': [C0, C1, C1, C2], wood: [C0, C1, C2], 'wood~s2': [C0, C0, C1], glass: [C1, C2, C3], 'glass~s2': [C1, C1, C2], sea: [C0, C1, C2], 'sea~s2': [C0, C0, C1], lamp: [C2, C3, C3], 'lamp~s2': [C2, C3, C3] };
const TH = (label, o, rows) => { const c = shot(o); return { label, ...o, fl: [rows[0], rows[1]], pp: Math.round((1.7 * (rows[1] - c.vy)) / (c.eye - QY)) }; };
SCENES['uarch/z4-3t'] = {
  title: 'Microarchitecture Z4T: The lighthouse harbour (three.js, round 11)',
  name: 'The lighthouse harbour',
  card: 'NEW (round 11, from T5): a sea-cave harbour cut into a stone floor. A lighthouse stands on an island; four plank jetties of different length run out from it; eight numbered berths stand on a quay arc. Eight numbered boats (the instructions) sail out on separate jetties, work at the end, come back in any order and moor in number order. Changed from T5: the boats are large, flagged with their numbers and lit; the water is a basin in a stone floor with a quay, coping and rings; planked jetties on piles, lamps, a sea gate in the back wall, a ribbed roof.',
  layer: 'uarch', mode: 'blueprint', customPal: null, s2: { default: 0.8 }, ramps: RAMPS,
  takes: [
    { id: 'T1', name: 'Spokes from a beacon', area: 'form', refs: ['r2', 'r5', 'r1'], seen: 'The round tower engraving stacks a ring round a central mass (r2); a pierhead lighthouse sits at the end of a long jetty (r5); the well is ringed with structure (r1).', rule: 'A lighthouse island at the heart, four jetties of different length run out from it, eight numbered berths on a quay arc.', apply: 'Island and tower, four planked jetties on piles, eight bollards with number boards on the coping.' },
    { id: 'T2', name: 'Boats you can read', area: 'form', refs: ['r4', 'r9'], seen: 'A boat entering a harbour past its lighthouse (r4); pixel scenes keep their small actors large and simple (r9).', rule: 'Each instruction is a boat 3.6 m long with a cabin, a lit bow and a flag board high above it carrying its number; the board never turns away from us.', apply: 'Extruded hull, cabin, mast, bow lamp and an 8-digit pixel font on the boards.' },
    { id: 'T3', name: 'Out of order, back in order', area: 'motion', refs: ['r3', 'r4'], seen: 'A mine is worked from a central shaft (r3); boats leave a harbour mouth and come back (r4).', rule: 'Boats leave in program order along four jetties, work at the end of theirs, return in any order, wait at their berth and retire strictly in number order.', apply: 'A timeline: lanes of different length, a dwell at the jetty end, a sink at retirement.' },
    { id: 'T4', name: 'Light from working lamps', area: 'light', refs: ['r1', 'r8'], seen: 'The well and the shaft house are lit by a few lamps in the dark (r1, r8).', rule: 'No sky: the lighthouse lamp is the strong light; short-range lamps on the jetty ends and every second berth; boats glow at the bow and on their flags.', apply: 'Point lights on the tower, jetties, berths, the sea gate and every third boat; a dim top key for shadows.' },
    { id: 'T5', name: 'A basin in a stone floor', area: 'texture', refs: ['r10', 'r7', 'r6'], seen: 'Rock 030 is bedded and mottled, never busy (r10); a breakwater deck is planks and stone (r7); a bollard is plain cast metal (r6).', rule: 'One step of contrast: bedded rock, a quiet slab floor, stone blocks on the quay wall, planks with nails, plated tower and hulls.', apply: 'Canvas textures for rock, slab, block, plank, plate, hull and band.' },
    { id: 'T6', name: 'Four blues, hard', area: 'palette', refs: ['r9', 'r2'], seen: 'The pixel town (r9) and the engraving (r2) hold their shapes in few values.', rule: 'Blueprint only, cyan key: rock to two steps, metal to all four, lamps the top two.', apply: 'Bands rock, metal, wood, glass, sea, lamp.' },
  ],
  thumbs: [
    TH('high above the spokes', {}, [153, 168]),
    TH('low, from the shore', { eye: 5.5, vy: 58, f: 150, cz: 4 }, [138, 168]),
    TH('along the mooring arc, left', { eye: 7, vy: 50, f: 150, cx: -13, cz: 5, psi: 0.6 }, [140, 168]),
    TH('along the mooring arc, right', { eye: 7, vy: 50, f: 150, cx: 13, cz: 5, psi: -0.6 }, [140, 168]),
    TH('tight on the spokes', { eye: 10, vy: 30, f: 215, cz: -2 }, [157, 168]),
    TH('beyond the beacon, the sea gate', { eye: 6, vy: 70, f: 135, cz: 6 }, [150, 168]),
  ],
  pick: 0, pickWhy: 'The owner picked the high view above the spokes; this keeps it and brings the camera closer so the island, all four jetties, the arc of berths and the boats fill the frame, with the boats large enough to read.',
  landed: {
    T1: 'partly: the island with its tower and gate, the ring of eight berth boards on the quay, and four jetties with lit edges read; when several boats are near the island they hide the jetties, so the spokes are clearest in the tight shot.',
    T2: 'yes: the boats are about 40 px long with a cabin, lit bow and a large number flag; the flag digits read at the moored moment (motion frame 3), where the boats sit in a row.',
    T3: 'yes: in the motion strip boats leave in program order, dwell at their jetty end with a ripple ring, return in a different order and wait at numbered berths; the last frame shows them moored along the arc.',
    T4: 'partly: the tower lamp, jetty-end lamps and berth lamps make lit pools on the quay and glints on the water; the cave above stays a dim blue and the water a dark disc between the ripple rings.',
    T5: 'partly: slabs, quay blocks, planks and plated hulls read in the close shots; at the picked distance they settle into two tones.',
    T6: 'yes: four blues only, rock to two steps, hulls and signs on the top two.',
  },
  render() { return { L: { amb: 0.3, key: { dir: [0, 1, 0], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
