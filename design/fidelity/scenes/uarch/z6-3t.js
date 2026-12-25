// uarch/z6-3t (round 13): The lighthouse harbour, no clipping. From z4-3t (owner picked its shot 5, tight on the spokes).
// A wider basin; four long jetties; each jetty head has a work spot on either side, and in front of each spot a numbered berth.
// The boats (the instructions) surface beside a jetty in number order, run up to its head, work, cross to their berth and
// sink there strictly in number order. Their paths and times are planned and checked at bake time: no two hulls ever come
// within MARGIN of each other, nor touch a jetty, the island or the basin wall. The back wall is solid rock now, with a
// stair, a crane, nets, bollards and lanterns. Blueprint palette, cyan key. Pure three.js (three/kit.js). Needs `T3` in scope.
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
  { name: 'critter', ramps: [[C0, C1, C2, C3]], cool: false },
];
const D = Math.PI / 180, UP = new THREE.Vector3(0, 1, 0), CZ = 33, BR = 17, ISL = 2.8, QY = 0.8, ZB = CZ + BR + 4;
const AL = [-64, -22, 22, 64].map((a) => a * D), RL = [10.2, 10.6, 10.4, 10.0], AS = (i) => (-74 + 21.14 * i) * D;
const pol = (a, r) => [r * Math.sin(a), CZ - r * Math.cos(a)], off = (a, r, s) => { const p = pol(a, r); return [p[0] + Math.cos(a) * s, p[1] + Math.sin(a) * s]; };
let PAL = null, MT = null, PLAN = null;
const FONT = { 1: [4, 12, 4, 4, 4, 4, 14], 2: [14, 17, 1, 2, 4, 8, 31], 3: [30, 1, 1, 14, 1, 1, 30], 4: [2, 6, 10, 18, 31, 2, 2], 5: [31, 16, 30, 1, 1, 17, 14], 6: [6, 8, 16, 30, 17, 17, 14], 7: [31, 1, 2, 4, 8, 8, 8], 8: [14, 17, 17, 14, 17, 17, 14] };

// ---- the boat plan (pure: no three.js), made and checked once, at bake time ----
// A hull is the rectangle HL x HW (half-sizes) round its centre, turned to its heading. Boat i works on jetty i >> 1, on its
// left (even i) or right (odd i) side, and its berth lies straight out from that spot.
function pathAt(pts, s) { // a point s metres along a polyline, and the direction there
  let d = Math.max(0, s);
  for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l || k === pts.length - 1) { const t = l ? Math.min(1, d / l) : 1; return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d: l ? [(b[0] - a[0]) / l, (b[1] - a[1]) / l] : [1, 0] }; } d -= l; }
}
const plen = (pts) => pts.reduce((s, p, k) => (k ? s + Math.hypot(p[0] - pts[k - 1][0], p[1] - pts[k - 1][1]) : 0), 0);
const BS = 0.96, HL = 1.95 * BS, HW = 0.8 * BS, SIDE = 2.15, TRAV = 2.4, RB = BR - HL - 0.6, SPEED = 2.6, RISE = 0.9, SINK = 1.0, GAP = 0.9;
const WORK = [4.0, 0.5, 0.6, 2.6, 0.5, 3.0, 0.8, 0.5], MARGIN = 0.4, SMARGIN = 0.2, DT = 0.02, JW = 0.88;
const ease = (u) => u * u * (3 - 2 * u);
const LEGS = [...Array(8)].map((_, i) => {
  const l = i >> 1, a = AL[l], s = (i % 2 ? 1 : -1) * SIDE, rw = RL[l] + 0.4;
  const out = [off(a, rw - TRAV, s), off(a, rw, s)], back = [out[1], pol(AS(i), RB)];
  return { out, back, Lo: plen(out), Lb: plen(back) };
});
const head = (pts, s) => { const a = pathAt(pts, s - 0.9), b = pathAt(pts, s), c = pathAt(pts, s + 0.9); return Math.atan2(a.d[1] + b.d[1] + c.d[1], a.d[0] + b.d[0] + c.d[0]); };
function timeline(i, t0, prevRet, hold) {
  const g = LEGS[i], tO = t0 + RISE, tE = tO + (g.Lo / SPEED) * 1.3, tW = tE + WORK[i] + hold, tA = tW + (g.Lb / SPEED) * 1.3, tR = Math.max(tA + 0.4, prevRet + 0.9);
  return { i, t0, tO, tE, tW, tA, tR, tEnd: tR + SINK };
}
// where boat T is at time tau: x, z (scene), heading, how far under (0 afloat, 1 gone), phase; null when it is not there
function pose(T, tau) {
  if (tau < T.t0 || tau > T.tEnd) return null;
  const g = LEGS[T.i]; let pts, s, ph;
  if (tau < T.tO) { pts = g.out; s = 0; ph = 'rise'; }
  else if (tau < T.tE) { pts = g.out; s = ease((tau - T.tO) / (T.tE - T.tO)) * g.Lo; ph = 'sail'; }
  else if (tau < T.tW) { pts = g.out; s = g.Lo; ph = 'work'; }
  else if (tau < T.tA) { pts = g.back; s = ease((tau - T.tW) / (T.tA - T.tW)) * g.Lb; ph = 'sail'; }
  else { pts = g.back; s = g.Lb; ph = tau > T.tR ? 'sink' : 'moored'; }
  const p = pathAt(pts, s).p; let h = head(pts, s);
  if (pts === g.back && s < 1.2) { const h0 = head(g.out, g.Lo); const dh = Math.atan2(Math.sin(h - h0), Math.cos(h - h0)); h = h0 + dh * ease(s / 1.2); } // turn from the jetty line onto the berth line
  const sub = ph === 'rise' ? 1 - ease((tau - T.t0) / RISE) : ph === 'sink' ? ease((tau - T.tR) / SINK) : 0;
  return { x: p[0], z: p[1], h, sub, ph };
}
function corners(P, m) { const c = Math.cos(P.h), s = Math.sin(P.h), L = HL + m / 2, W = HW + m / 2; return [[L, W], [L, -W], [-L, -W], [-L, W]].map(([u, v]) => [P.x + u * c - v * s, P.z + u * s + v * c]); }
function apart(A, B) { // separating axis test of two convex quads
  for (const Q of [A, B]) for (let k = 0; k < 2; k++) {
    const ax = [Q[k + 1][0] - Q[k][0], Q[k + 1][1] - Q[k][1]], pr = (R) => R.map((p) => p[0] * ax[0] + p[1] * ax[1]), a = pr(A), b = pr(B);
    if (Math.max(...a) < Math.min(...b) || Math.max(...b) < Math.min(...a)) return true;
  }
  return false;
}
const JETTY = [0, 1, 2, 3].map((l) => { const a = AL[l], r1 = RL[l] + 0.95; return [off(a, ISL, -JW), off(a, r1, -JW), off(a, r1, JW), off(a, ISL, JW)]; });
function hitsFixed(P) {
  const C = corners(P, SMARGIN * 2);
  for (const q of C) if (Math.hypot(q[0], q[1] - CZ) > BR - SMARGIN) return 'the basin wall';
  for (const q of [...C, [P.x, P.z]]) if (Math.hypot(q[0], q[1] - CZ) < ISL + 0.35 + SMARGIN) return 'the island';
  for (let l = 0; l < 4; l++) if (!apart(C, JETTY[l])) return 'jetty ' + (l + 1);
  return null;
}
function makePlan() {
  const T = []; let prevRet = -1;
  for (let i = 0; i < 8; i++) {
    // the cheapest start that is clear of every boat already planned: a launch delay d and a hold h at the jetty head
    const t00 = i ? T[i - 1].t0 + GAP : 0.3, opts = [];
    for (let d = 0; d <= 12; d += 0.1) for (let h = 0; h <= 8; h += 0.2) opts.push([d, h]);
    opts.sort((a, b) => a[0] + a[1] / 2 - b[0] - b[1] / 2);
    const clear = (tl) => { for (let tau = tl.t0; tau <= tl.tEnd; tau += DT) { const P = pose(tl, tau); for (const U of T) { const Q = pose(U, tau); if (Q && !apart(corners(P, MARGIN + 0.08), corners(Q, MARGIN + 0.08))) return false; } } return true; };
    let tl = null; for (const [d, h] of opts) { const c = timeline(i, t00 + d, prevRet, h); if (clear(c)) { tl = c; break; } }
    if (!tl) throw new Error(`uarch/z6-3t: no clear start for boat ${i + 1}`);
    T.push(tl); prevRet = tl.tR;
  }
  const CYC = Math.ceil(T[7].tEnd + 1.2);
  // the check over the whole loop, in steps of 0.01 s: every pair of hulls (MARGIN apart), every hull against the fixed things
  let gap = Infinity;
  for (let tau = 0; tau < CYC; tau += DT / 2) {
    const ps = T.map((U) => pose(U, tau));
    ps.forEach((P, a) => { if (!P) return; const w = hitsFixed(P); if (w) throw new Error(`uarch/z6-3t: boat ${a + 1} touches ${w} at t=${tau.toFixed(2)}`); });
    for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) {
      if (!ps[a] || !ps[b]) continue;
      if (!apart(corners(ps[a], MARGIN), corners(ps[b], MARGIN))) throw new Error(`uarch/z6-3t: boats ${a + 1} and ${b + 1} come within ${MARGIN} m at t=${tau.toFixed(2)}`);
      gap = Math.min(gap, Math.hypot(ps[a].x - ps[b].x, ps[a].z - ps[b].z));
    }
  }
  const order = [...T].sort((a, b) => a.tW - b.tW).map((t) => t.i + 1);
  if (order.every((n, k) => n === k + 1)) throw new Error('uarch/z6-3t: the boats finish in order; the scene is about finishing out of order');
  return { T, CYC, order, gap };
}

function init() {
  if (PAL) return;
  PLAN = makePlan();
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
  const netT = K.canvasTex(64, (x, y) => { const sag = Math.round(2 * Math.sin(x * 0.2)); return ((x % 8 === 0) || ((y + sag) % 8 === 0)) ? 1.05 : 0.38 + n01(x / 6, y / 6, 2) * 0.1; });
  const digit = (n) => K.canvasTex(16, (x, y) => { const gx = Math.floor((x - 3) / 2), gy = Math.floor((y - 1) / 2); if (x < 1 || y < 1 || x > 14 || y > 14) return 0.75; if (gx >= 0 && gx < 5 && gy >= 0 && gy < 7 && ((FONT[n][gy] >> (4 - gx)) & 1)) return 1.0; return 0.42; });
  const sea = K.water('sea', '#7adcf0', { shine: 140, dark: 0.85 }); sea.map = K.canvasTex(64, (x, y) => 0.7 + 0.3 * Math.max(0, Math.sin(x * 0.39 + y * 0.18 + tn(x / 10, y / 10, 6.4) * 7)) * (0.7 + 0.3 * Math.sin(y * 0.2))); sea.map.repeat.set(8, 8); sea.emissive = new THREE.Color('#0a3e4c');
  MT = {
    rock: M('rock', '#2e8ca8', { map: rockT }), land: M('rock', '#2e8aa0', { map: slabT, phong: true, shininess: 60, specular: 0x4aa8b0 }), quay: M('rock', '#2e94ac', { map: blockT }),
    wood: M('wood', '#58b8cc', { map: plankT }), woodD: M('wood', '#1c6478'), net: M('wood', '#4aa8bc', { map: netT, side: THREE.DoubleSide }),
    metal: M('metal', '#7ad0e0', { map: plateT, phong: true, shininess: 90, specular: 0xa0f0ff, emissive: '#06303a' }),
    hull: M('metal', '#6ac0d4', { map: hullT, phong: true, shininess: 70, specular: 0x8ae8f4, emissive: '#06303a' }),
    trim: M('metal', '#b8f4f4', { phong: true, shininess: 140, specular: 0xffffff, emissive: '#0a4650' }),
    tower: M('metal', '#7ad0e0', { map: bandT, phong: true, shininess: 60, specular: 0x8ae8f4, emissive: '#06303a' }),
    glass: M('glass', '#a0e8f0', { phong: true, shininess: 150, specular: 0xffffff, emissive: '#0c5058' }),
    glow: M('lamp', '#9ae8f0', { emissive: '#40c8d0' }), lamp: M('lamp', C3, { emissive: C3 }),
    quayIn: M('rock', '#2e94ac', { map: blockT, side: THREE.BackSide }), sea, edge: M('metal', C2, { emissive: '#208890' }),
    sign: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => M('metal', '#eafffc', { map: digit(n), emissive: '#2a8a96' })),
  };
  MT.lamp.fog = false;
}
const mesh = (g, m, cast = true) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
const cyl = (G, m, r0, r1, h, x, y, z, seg = 12, cast = true) => { const o = mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m, cast); o.position.set(x, y + h / 2, -z); G.add(o); return o; };
const bx = (G, m, x0, x1, y0, y1, z0, z1, uv = 1.6) => { const o = box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }); G.add(o); return o; };
// a plank-like bar between two scene (x, z) points
const bar = (G, m, a, b, w, h, y) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), o = mesh(new THREE.BoxGeometry(L, h, w), m); K.worldUV(o.geometry, 1.6, 1.6); o.position.set((a[0] + b[0]) / 2, y + h / 2, -(a[1] + b[1]) / 2); o.rotation.y = Math.atan2(dz, dx); G.add(o); return o; };
// a rod between two 3D scene points (x, y, z)
const rod = (G, m, a, b, r) => { const v = new THREE.Vector3(b[0] - a[0], b[1] - a[1], -(b[2] - a[2])), o = mesh(new THREE.CylinderGeometry(r, r, v.length(), 6), m, false); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -(a[2] + b[2]) / 2); o.quaternion.setFromUnitVectors(UP, v.normalize()); G.add(o); return o; };

function buildBoat(i) {
  const root = new THREE.Group(), hullG = new THREE.Group(); root.add(hullG);
  const sh = new THREE.Shape(); [[1.9, 0], [1.3, 0.62], [-1.6, 0.78], [-1.9, 0.55], [-1.9, -0.55], [-1.6, -0.78], [1.3, -0.62]].forEach(([x, y], k) => (k ? sh.lineTo(x, y) : sh.moveTo(x, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }); g.rotateX(-Math.PI / 2); K.worldUV(g, 2.2, 2.2);
  const hull = mesh(g, MT.hull, true); hull.position.y = -0.12; hullG.add(hull);
  const rim = mesh(new THREE.BoxGeometry(3.4, 0.08, 1.25), MT.trim, false); rim.position.set(-0.1, 0.4, 0); hullG.add(rim);
  const cab = mesh(new THREE.BoxGeometry(1.3, 0.75, 1.0), MT.metal, true); cab.position.set(-0.7, 0.8, 0); K.worldUV(cab.geometry, 1.4, 1.4); hullG.add(cab);
  const win = mesh(new THREE.BoxGeometry(0.06, 0.28, 0.8), MT.glow, false); win.position.set(-0.04, 0.95, 0); hullG.add(win);
  const roof = mesh(new THREE.BoxGeometry(1.5, 0.1, 1.2), MT.trim, false); roof.position.set(-0.7, 1.22, 0); hullG.add(roof);
  const mast = mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.5, 6), MT.trim, false); mast.position.set(0.55, 1.15, 0); hullG.add(mast);
  const bow = mesh(new THREE.SphereGeometry(0.17, 8, 6), MT.lamp, false); bow.position.set(1.55, 0.52, 0); hullG.add(bow);
  // the number flag: small, on a short staff over the cabin; it never turns with the hull
  const board = mesh(new THREE.BoxGeometry(0.8, 0.56, 0.05), MT.sign[i], false); board.position.set(-0.7, 1.95, 0); root.add(board);
  const post = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 5), MT.trim, false); post.position.set(-0.7, 1.45, 0); root.add(post);
  return { root, hullG, board };
}
function build(c) {
  const { G, anim } = c;
  const lamp = (x, y, z, i, r, col = 0x5ae0e8) => { const pl = new THREE.PointLight(col, i, r, 1.5); pl.position.set(x, y, -z); G.add(pl); return pl; };
  // ---- the cave: a solid back wall, side walls, ribbed roof with stalactites ----
  const RW = 58;
  bx(G, MT.rock, -RW, RW, 0, 22, ZB, ZB + 2, 4);
  bx(G, MT.rock, -RW, -RW + 2, 0, 22, -12, ZB, 5); bx(G, MT.rock, RW - 2, RW, 0, 22, -12, ZB, 5); bx(G, MT.rock, -RW, RW, 20, 22, -12, ZB + 2, 5);
  for (let z = -4; z <= ZB - 2; z += 10) bx(G, MT.quay, -RW, RW, 18.6, 20, z - 0.7, z + 0.7, 3).castShadow = false;   // roof ribs
  for (let k = 0; k < 28; k++) { const x = (h2(k, 4) - 0.5) * 96, z = 4 + h2(k, 8) * (ZB - 6), r = 0.4 + h2(k, 1) * 0.5, hh = 1.2 + h2(k, 2) * 2.4; if (Math.abs(x) < 4 && z > 26) continue; cyl(G, MT.rock, r, 0.05, hh, x, 18.6 - hh + 0.1, z, 7, false); }
  // ---- the land: a stone floor with the round basin cut out of it; a quay wall and coping ----
  const shape = new THREE.Shape(); shape.moveTo(-RW, -12); shape.lineTo(RW, -12); shape.lineTo(RW, ZB); shape.lineTo(-RW, ZB); shape.closePath();
  const hole = new THREE.Path(); for (let k = 0; k <= 72; k++) { const a = (k / 72) * TAU; (k ? hole.lineTo : hole.moveTo).call(hole, Math.sin(a) * BR, CZ - Math.cos(a) * BR); } shape.holes.push(hole);
  const lg = new THREE.ExtrudeGeometry(shape, { depth: QY + 0.8, bevelEnabled: false, curveSegments: 8 }); lg.rotateX(-Math.PI / 2); lg.translate(0, -0.8, 0); K.worldUV(lg, 3.2, 3.2);
  G.add(mesh(lg, MT.land, true));
  const coping = mesh(new THREE.RingGeometry(BR - 0.15, BR + 0.7, 80), MT.quay, false); coping.rotation.x = -Math.PI / 2; coping.position.set(0, QY + 0.02, -CZ); K.worldUV(coping.geometry, 1.6, 1.6); G.add(coping);
  const wall = mesh(new THREE.CylinderGeometry(BR - 0.01, BR - 0.01, QY + 0.8, 80, 1, true), MT.quayIn, false); K.worldUV(wall.geometry, 3, 1.6); wall.position.set(0, (QY - 0.8) / 2, -CZ); G.add(wall);
  // ---- the back quay, where the black sea gate was: a stair cut up the rock, a crane, nets, bollards, lanterns ----
  const BQ = CZ + BR + 0.7;                                                     // the back quay runs from the coping to the wall
  for (let k = 0; k < 12; k++) { const x0 = 7 + k * 0.9; bx(G, MT.quay, x0, x0 + 0.9, QY, QY + 0.5 * (k + 1), ZB - 1.3, ZB, 1.2); }   // the stair, rising to the right
  bx(G, MT.quay, 17.8, 22.5, QY, QY + 6, ZB - 1.3, ZB, 1.6);                                                                    // its landing
  bx(G, MT.woodD, 19.4, 20.9, QY + 6, QY + 8.2, ZB - 0.15, ZB + 0.05, 1);                                                      // a plank door at the top
  for (let k = 0; k <= 12; k += 3) cyl(G, MT.trim, 0.04, 0.04, 1.0, 7.2 + k * 0.9, QY + 0.5 * (k + 1), ZB - 1.2, 5, false);   // handrail posts
  rod(G, MT.trim, [7.2, QY + 1.5, ZB - 1.2], [18.0, QY + 7.0, ZB - 1.2], 0.035);                                                // and the rail
  // the crane: a post, a jib over the water, a brace, a chain and a hook block
  const CX = -9, CZc = ZB - 2.0;
  cyl(G, MT.metal, 0.6, 0.7, 0.6, CX, QY, CZc, 10); cyl(G, MT.metal, 0.22, 0.28, 7.4, CX, QY + 0.6, CZc, 8);
  const tip = [CX + 1.4, QY + 7.2, CZc - 5.4];
  rod(G, MT.metal, [CX, QY + 7.6, CZc + 0.6], tip, 0.14); rod(G, MT.metal, [CX, QY + 3.2, CZc], [CX + 0.9, QY + 6.9, CZc - 3.6], 0.09);
  rod(G, MT.trim, tip, [tip[0], QY + 3.4, tip[2]], 0.03); cyl(G, MT.woodD, 0.28, 0.28, 0.6, tip[0], QY + 2.8, tip[2], 8, false);
  bx(G, MT.woodD, CX - 0.6, CX + 0.4, QY + 2.6, QY + 3.8, CZc + 0.45, CZc + 1.05, 1);                                            // its winch house
  // nets drying on poles, left of the crane
  for (const x of [-21, -17, -13]) cyl(G, MT.woodD, 0.09, 0.1, 4.2, x, QY, ZB - 0.9, 6);
  for (const [x0, x1, y0] of [[-21, -17, 1.4], [-17, -13, 1.8]]) { const n = mesh(new THREE.PlaneGeometry(x1 - x0, QY + 4 - y0), MT.net, false); n.position.set((x0 + x1) / 2, (y0 + QY + 4) / 2, -(ZB - 0.85)); K.worldUV(n.geometry, 2.2, 2.2); G.add(n); rod(G, MT.woodD, [x0, QY + 4.05, ZB - 0.85], [x1, QY + 4.05, ZB - 0.85], 0.05); }
  // bollards along the back coping, and a few crates by the crane
  for (const x of [-15, -4.5, 4.5, 15]) { const z = Math.sqrt(Math.max(0, (BR + 1.2) ** 2 - x * x)) + CZ; if (z > ZB - 0.6) continue; cyl(G, MT.metal, 0.26, 0.32, 0.65, x, QY, z, 8); }
  bx(G, MT.wood, CX + 1.2, CX + 2.3, QY, QY + 0.9, ZB - 1.4, ZB - 0.4, 1.4); bx(G, MT.wood, CX + 1.4, CX + 2.1, QY + 0.9, QY + 1.5, ZB - 1.2, ZB - 0.6, 1.4);
  // lanterns on brackets: by the stair foot and by the nets
  for (const [x, y] of [[6.2, 4.2], [-24, 4.6]]) { bx(G, MT.metal, x - 0.05, x + 0.05, QY + y - 0.1, QY + y + 0.05, ZB - 0.9, ZB, 1); const l = bx(G, MT.glow, x - 0.22, x + 0.22, QY + y - 0.6, QY + y - 0.1, ZB - 1.05, ZB - 0.65, 1); l.castShadow = false; lamp(x, QY + y - 0.4, ZB - 1.6, 16, 11); }
  void BQ;
  // ---- the water: one sheet over the basin, with its ripple ----
  const w = K.waterSurface(-BR - 1, BR + 1, CZ - BR - 1, CZ + BR + 1, 0, MT.sea, MT.edge, { edges: '' }); G.add(w.group); anim.push((t) => w.tick(t));
  // ---- the island and the lighthouse ----
  const TW = 6.0;                                                                  // the tower body's height
  cyl(G, MT.quay, ISL, ISL + 0.35, QY + 0.8, 0, -0.8, CZ, 20); cyl(G, MT.land, ISL - 0.1, ISL - 0.1, 0.05, 0, QY, CZ, 20, false);
  cyl(G, MT.rock, 2.3, 2.7, 1.4, 0, QY, CZ, 12); cyl(G, MT.tower, 1.55, 2.2, TW, 0, QY + 1.4, CZ, 14);
  const LY = QY + 1.4 + TW;
  cyl(G, MT.trim, 2.35, 2.35, 0.35, 0, LY, CZ, 14); for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; cyl(G, MT.trim, 0.05, 0.05, 0.8, Math.cos(a) * 2.3, LY + 0.35, CZ + Math.sin(a) * 2.3, 5, false); }
  cyl(G, MT.glass, 1.35, 1.35, 1.9, 0, LY + 0.35, CZ, 12, false); cyl(G, MT.glow, 0.95, 0.95, 1.3, 0, LY + 0.6, CZ, 10, false); cyl(G, MT.trim, 1.7, 0.2, 1.3, 0, LY + 2.25, CZ, 12); cyl(G, MT.trim, 0.12, 0.12, 0.8, 0, LY + 3.5, CZ, 6, false);
  for (let k = 0; k < 3; k++) { const a = k * TAU / 3 + 0.4; const wn = bx(G, MT.glow, Math.cos(a) * 1.9 - 0.12, Math.cos(a) * 1.9 + 0.12, QY + 2.8 + k * 1.4, QY + 3.3 + k * 1.4, CZ + Math.sin(a) * 1.9 - 0.12, CZ + Math.sin(a) * 1.9 + 0.12, 1); wn.castShadow = false; }
  bx(G, MT.woodD, -0.5, 0.5, QY, QY + 1.4, CZ - 2.6, CZ - 2.1, 1.2);                                                  // its door, facing us
  lamp(0, LY + 1.2, CZ - 1.4, 150, 48, 0xc0fff8); lamp(0, QY + 3, CZ - 5.5, 10, 12);
  // ---- four long jetties, plank decks on piles, a head platform and lamp post at each end ----
  for (let l = 0; l < 4; l++) {
    const a = AL[l], r0 = ISL, r1 = RL[l], A = pol(a, r0), B = pol(a, r1);
    bar(G, MT.wood, A, B, 1.5, 0.22, QY - 0.5); bar(G, MT.metal, off(a, r0, 0.82), off(a, r1, 0.82), 0.1, 0.1, QY - 0.32); bar(G, MT.metal, off(a, r0, -0.82), off(a, r1, -0.82), 0.1, 0.1, QY - 0.32);
    for (let r = r0 + 0.5; r < r1; r += 1.1) for (const s2 of [0.72, -0.72]) { const p = off(a, r, s2); const ld = bx(G, MT.lamp, p[0] - 0.09, p[0] + 0.09, QY - 0.26, QY - 0.1, p[1] - 0.09, p[1] + 0.09, 1); ld.castShadow = false; }
    for (let r = r0 + 0.8; r < r1; r += 1.6) { for (const s of [0.7, -0.7]) { const p = off(a, r, s); cyl(G, MT.woodD, 0.1, 0.1, 1.4, p[0], -0.9, p[1], 6, false); } }
    const E = pol(a, r1 + 0.1); bx(G, MT.wood, E[0] - 0.8, E[0] + 0.8, QY - 0.5, QY - 0.28, E[1] - 0.8, E[1] + 0.8, 1.6); cyl(G, MT.metal, 0.08, 0.1, 1.7, E[0], QY - 0.3, E[1], 8, false);
    const lp = bx(G, MT.glow, E[0] - 0.14, E[0] + 0.14, QY + 1.4, QY + 1.75, E[1] - 0.14, E[1] + 0.14, 1); lp.castShadow = false; cyl(G, MT.trim, 0.2, 0.02, 0.16, E[0], QY + 1.75, E[1], 6, false); lamp(E[0], QY + 1.9, E[1], 22, 11);
  }
  // ---- eight numbered berths on the quay arc: a bollard, and a small number plate on a low post beside it ----
  for (let i = 0; i < 8; i++) {
    const p = pol(AS(i), BR + 0.55), q = pol(AS(i), BR - 0.3), s = off(AS(i), BR + 0.5, 0.75);
    cyl(G, MT.metal, 0.28, 0.34, 0.8, p[0], QY, p[1], 8);
    cyl(G, MT.trim, 0.04, 0.04, 0.95, s[0], QY, s[1], 5, false);
    const bd = mesh(new THREE.BoxGeometry(0.46, 0.34, 0.05), MT.sign[i], false); bd.position.set(s[0], QY + 1.05, -s[1]); bd.rotation.y = -AS(i); G.add(bd);
    const lt = bx(G, MT.lamp, s[0] - 0.08, s[0] + 0.08, QY + 1.27, QY + 1.4, s[1] - 0.08, s[1] + 0.08, 1); lt.castShadow = false;
    if (i % 2 === 0) lamp(p[0], QY + 2.4, p[1], 14, 9);
    const ring = mesh(new THREE.TorusGeometry(0.18, 0.04, 5, 10), MT.trim, false); ring.position.set(q[0], QY - 0.3, -q[1]); ring.rotation.y = AS(i); G.add(ring);
  }
  // ---- the eight boats, on the plan: surface, run up to the jetty head, work, cross to the berth, sink in number order ----
  const { T, CYC } = PLAN;
  const rings = T.map(() => [0, 1].map(() => { const r = mesh(new THREE.RingGeometry(0.95, 1.08, 28), MT.edge, false); r.rotation.x = -Math.PI / 2; r.position.y = 0.05; r.visible = false; G.add(r); return r; }));
  const boats = T.map((q) => { const b = buildBoat(q.i); b.root.scale.setScalar(BS); b.root.visible = false; G.add(b.root); let pl = null; if (q.i % 3 === 0) { pl = new THREE.PointLight(0xd0ecff, 12, 7, 1.5); G.add(pl); /* beside the boat, not in it: a lamp that comes and goes with a hidden boat makes three.js build every shader again (0.1 to 1.5 s) */ } return { ...b, pl, q }; });
  anim.push((t, on) => {
    const tau = ((on ? t : 0) + 6.0) % CYC;
    for (const b of boats) {
      const q = b.q, P = pose(q, tau), rr = rings[q.i];
      // a ring opens on the water where a boat surfaces or goes under, and runs on 0.7 s after it has gone
      const tr = tau >= q.t0 && tau < q.tO + 0.7 ? (tau - q.t0) / (RISE + 0.7) : tau >= q.tR && tau < q.tEnd + 0.7 ? (tau - q.tR) / (SINK + 0.7) : -1;
      const at = P ?? (tau > q.tEnd ? pose(q, q.tEnd) : null);
      rr.forEach((r, k) => {
        const u = tr - k * 0.3; r.visible = tr >= 0 && u >= 0 && u <= 1 && !!at;
        if (r.visible) { r.position.set(at.x, 0.05, -at.z); r.scale.set(1.0 + 1.1 * u, 1.0 + 1.1 * u, 1); }
      });
      if (!P || P.sub >= 0.999) { b.root.visible = false; if (b.pl) b.pl.intensity = 0; continue; }
      b.root.visible = true;
      b.root.position.set(P.x, -3.2 * P.sub + 0.1 + 0.05 * Math.sin(tau * 2.2 + q.i * 1.7) * (1 - P.sub), -P.z);
      b.hullG.rotation.y = P.h; b.hullG.rotation.z = 0.04 * Math.sin(tau * 1.7 + q.i);
      b.board.scale.setScalar(P.ph === 'work' ? 1 + 0.12 * (0.5 + 0.5 * Math.sin(tau * 6)) : 1);
      if (b.pl) { b.pl.intensity = 12 * (1 - P.sub); b.pl.position.copy(b.root.position); b.pl.position.y += 1.6 * BS; }
    }
  });
  c.cyc = CYC;
}
// ---- round 15, titles: the layer's name on the back of the cave, above the boats' water (boats never reach these rows) ----
// Letters are laid on the camera's pixel grid of the picked shot (eye 8, horizon row 22, f 200, standing at z 4), so on a plane
// that faces the camera one glyph pixel is one screen pixel at 1x.
const TITLE_TEXT = 'Microarchitecture', TITLE_REC = 'T1';
// round 17: T1 is in the game's title face and follows the owner's letter case; T2 and T3 keep their hand-made 5 x 7
// capitals (GLYPH has capitals only), so they stay in capitals whatever the case. The chalk variant (T4) is dropped: a
// thresholded handwriting face could not be made crisp at this size.
const TITLES = [
  { id: 'T1', name: 'Painted on the cave wall, lamp-lit', how: 'Round 17: the name painted large in the game\'s own letters, pale on a tarred black band, high on the back wall left of the lighthouse, with two hooded lamps on iron arms over it, like a harbour name painted on a sea wall.', rec: true, why: 'It adds almost nothing to the harbour: paint on the rock, now big and sharp, on a dark band and under its own lamps, so it reads at a glance without becoming a big sign.' },
  { id: 'T2', name: 'Plank nameboard', how: 'A long board of two pale planks in a dark frame, on iron brackets on the back wall just over the plank door at the top of the stair, with the name painted on it in dark capitals, like a ship\'s nameboard or a harbour office sign.' },
  { id: 'T3', name: 'Backlit iron plate', how: 'A dark iron plate hung on two chains on the back wall, left of the lighthouse, with the letters cut through it and a lamp behind that lights the letters and a halo of rock round the plate.' },
];
const GLYPH = { M: [17, 27, 21, 21, 17, 17, 17], I: [14, 4, 4, 4, 4, 4, 14], C: [14, 17, 16, 16, 16, 17, 14], R: [30, 17, 17, 30, 20, 18, 17], O: [14, 17, 17, 17, 17, 17, 14], A: [14, 17, 17, 31, 17, 17, 17], H: [17, 17, 17, 31, 17, 17, 17], T: [31, 4, 4, 4, 4, 4, 4], E: [31, 16, 16, 30, 16, 16, 31], U: [17, 17, 17, 17, 17, 17, 14] };
// the lit pixels of a line of text, as screen cells [col, row] from (0, 0): the 5 x 7 capitals, or a canvas font thresholded
function textCells(text, font) {
  const out = [];
  if (!font) {
    [...text.toUpperCase()].forEach((ch, k) => { const g = GLYPH[ch]; if (!g) throw new Error(`uarch/z6-3t: no glyph for ${ch}`); for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if ((g[y] >> (4 - x)) & 1) out.push([k * 6 + x, y]); });
    out.w = text.length * 6 - 1; out.h = 7; return out;
  }
  const fam = font.split('px ')[1].replace(/'/g, '');
  if (!(window.SP_FONTS ?? []).includes(fam)) throw new Error(`uarch/z6-3t: font ${fam} not on the page`);
  const cv = document.createElement('canvas'); cv.width = 200; cv.height = 40; const g = cv.getContext('2d');
  g.font = font; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; g.fillText(text, 2, 28);
  const d = g.getImageData(0, 0, 200, 40).data; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
  for (let y = 0; y < 40; y++) for (let x = 0; x < 200; x++) if (d[(y * 200 + x) * 4 + 3] > 120) { out.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (!out.length) throw new Error('uarch/z6-3t: the chalk text drew nothing');
  for (const c of out) { c[0] -= x0; c[1] -= y0; } out.w = x1 - x0 + 1; out.h = y1 - y0 + 1; return out;
}
// world box for screen cells (col c0..c1, row r0..r1, exclusive ends) on the plane at scene depth z: [x0, x1, y0, y1]
const CAM = { cz: 4, eye: 8, vy: 22, f: 200, vx: 150 };
const cellBox = (c0, c1, r0, r1, z) => { const d = (z - CAM.cz) / CAM.f; return [(c0 - CAM.vx) * d, (c1 - CAM.vx) * d, CAM.eye + (CAM.vy - r1) * d, CAM.eye + (CAM.vy - r0) * d]; };
// letters as boxes, one per horizontal run of lit cells; zf the front face, zb the back; pick(c, r) chooses the material
function lettering(G, cells, col, row, zf, zb, pick) {
  const set = new Set(cells.map(([x, y]) => x + ',' + y)), groups = new Map();
  for (let y = 0; y < cells.h; y++) for (let x = 0; x < cells.w; x++) {
    if (!set.has(x + ',' + y) || set.has(x - 1 + ',' + y)) continue;
    let e = x; while (set.has(e + 1 + ',' + y)) e++;
    for (let k = x; k <= e; k++) { const m = pick(k, y); if (!groups.has(m)) groups.set(m, K.boxes(m)); const b = cellBox(col + k, col + k + 1, row + y, row + y + 1, zf); groups.get(m).add(b[0], b[1], b[2], b[3], zf, zb); }
  }
  for (const b of groups.values()) { const o = b.build(); o.castShadow = false; G.add(o); }
}
function buildTitles(G) {
  const M = (b, c, o) => mat(PAL.band(b), c, o), out = [];
  const grp = (id) => { const g = new THREE.Group(); g.name = 'title ' + id; G.add(g); out.push([id, g]); return g; };
  const N = textCells(TITLE_TEXT);
  // T1 (round 17): the title face, set close, one glyph pixel per screen pixel; on a tarred band with a ragged edge,
  // under two hooded lamps on arms. Rows 4..14 sit left of the lantern room (which starts at col 143 there).
  { const g = grp('T1'), paint = M('glass', '#f0fffc', { emissive: '#a8f0f4' }), tar = M('rock', '#03141a');
    const m = TK.mask(TK.cased('uarch', TITLE_TEXT, 'as'), { font: 'nullion', gap: 1 }), cells = [];
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) cells.push([x, y]);
    cells.w = m.w; cells.h = m.h;
    const c0 = Math.max(2, Math.round(68 - m.w / 2)), r0 = 6;
    if (c0 + m.w > 139) throw new Error(`uarch/z6-3t: T1 is ${m.w} px wide, it runs into the lighthouse`);
    const band = [];   // the tar band: two cells round the letters, its ends ragged
    for (let y = -2; y < m.h + 2; y++) for (let x = -3 - Math.floor(h2(y, 3) * 2); x < m.w + 3 + Math.floor(h2(y, 5) * 2); x++) band.push([x + 3, y + 2]);
    band.w = m.w + 10; band.h = m.h + 4;
    lettering(g, band, c0 - 3, r0 - 2, ZB - 0.03, ZB + 0.02, () => tar);
    lettering(g, cells, c0, r0, ZB - 0.06, ZB - 0.02, () => paint);
    const foot = cellBox(0, 1, r0 + m.h + 2, r0 + m.h + 3, ZB)[3];
    for (const u of [0.2, 0.5, 0.8]) {   // three hooded lamps on short iron arms under the band, shining up at it
      const x = cellBox(c0 + m.w * u, c0 + m.w * u + 1, 0, 1, ZB)[0], y = foot - 0.35;
      rod(g, MT.metal, [x, y - 0.1, ZB - 0.8], [x, y - 0.1, ZB], 0.06);
      const hd = box(x - 0.5, x + 0.5, y - 0.3, y - 0.05, ZB - 1.1, ZB - 0.5, MT.metal); hd.castShadow = false; g.add(hd);
      const lb = box(x - 0.35, x + 0.35, y - 0.05, y + 0.1, ZB - 1.0, ZB - 0.6, MT.glow); lb.castShadow = false; g.add(lb);
      const pl = new THREE.PointLight(0xc0fff8, 14, 5, 1.5); pl.position.set(x, y + 0.5, -(ZB - 1.2)); g.add(pl);
    } }
  // T2: a plank board on brackets, dark painted capitals
  { const g = grp('T2'), zf = ZB - 0.4, ink = M('wood', '#06262e');
    const board = M('wood', '#a0e4f0', { map: K.canvasTex(32, (x, y) => (y === 15 || y === 16 ? 0.62 : 0.93 + (h2(x >> 2, y >> 4) - 0.5) * 0.1)), emissive: '#22808e' });
    const b = cellBox(178, 287, 6, 18, zf), bd = box(b[0], b[1], b[2], b[3], zf, zf + 0.15, board, { uv: [b[1] - b[0], b[3] - b[2]] }); bd.castShadow = false; g.add(bd);
    const r = cellBox(177, 288, 5, 19, zf + 0.05), rim = box(r[0], r[1], r[2], r[3], zf + 0.05, zf + 0.25, MT.woodD); rim.castShadow = false; g.add(rim);   // the frame round it
    for (const x of [b[0] + 1.6, b[1] - 1.6]) { const k = box(x - 0.12, x + 0.12, r[2] - 0.8, r[2] + 0.4, zf + 0.25, ZB, MT.metal); k.castShadow = false; g.add(k); }   // two iron brackets from the rock, under it
    for (const u of [0.25, 0.75]) {   // two hooded lamps on arms over the board
      const x = b[0] + (b[1] - b[0]) * u, y = r[3] + 0.5; rod(g, MT.metal, [x, y, zf - 0.6], [x, y, ZB], 0.06);
      const hd = box(x - 0.6, x + 0.6, y - 0.05, y + 0.3, zf - 1.0, zf - 0.3, MT.metal); hd.castShadow = false; g.add(hd);
      const lb = box(x - 0.4, x + 0.4, y - 0.3, y - 0.05, zf - 0.9, zf - 0.4, MT.glow); lb.castShadow = false; g.add(lb);
      const pl = new THREE.PointLight(0xc0fff8, 14, 5, 1.5); pl.position.set(x, y - 0.4, -(zf - 1.0)); g.add(pl);
    }
    lettering(g, N, 182, 8, zf - 0.03, zf, () => ink); }
  // T3: an iron plate on chains, letters cut through, a lamp behind it lighting the letters and the rock round it
  { const g = grp('T3'), zf = ZB - 1.4, iron = M('metal', '#0e3a44', { phong: true, shininess: 30, specular: 0x10404a }), lit = M('lamp', C3, { emissive: C3 });
    lit.fog = false;
    const b = cellBox(14, 125, 5, 18, zf), pt = box(b[0], b[1], b[2], b[3], zf, zf + 0.12, iron); pt.castShadow = false; g.add(pt);
    for (const x of [b[0] + 2, b[1] - 2]) { rod(g, MT.trim, [x, b[3], zf + 0.06], [x, b[3] + 5, ZB - 0.05], 0.05); }   // chains up to bolts in the rock
    lettering(g, N, 18, 8, zf - 0.02, zf + 0.12, () => lit);
    for (const u of [0.2, 0.5, 0.8]) for (const y of [b[2] + 0.4, b[3] - 0.4]) { const pl = new THREE.PointLight(0x9ae8f0, 60, 4, 1.5); pl.position.set(b[0] + (b[1] - b[0]) * u, y, -(ZB - 0.25)); g.add(pl); } }   // lamps behind it, on the rock
  return out;
}
const worlds = new Map(); TK.onCase('uarch', () => worlds.clear());
const shot = (P) => ({ eye: 11.5, vy: 30, f: 170, vx: 150, cx: 0, cz: 0, psi: 0, ...P });
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  const c = { G, anim }; build(c);
  const titleGroups = buildTitles(G);
  scene.add(new THREE.AmbientLight(0x4ac0c8, 0.95), new THREE.HemisphereLight(0x70f0f0, 0x0a3038, 0.9));
  scene.fog = new THREE.Fog(0x062830, 26, 96);
  K.sun(scene, { toSun: [-0.35, 1, -0.3], colour: 0xa8fff4, intensity: 1.15, centre: [0, 0, CZ], size: 38, depth: 76, mapSize: 1024 });
  const th = P.psi, Cv = new THREE.Vector3(P.cx, 0, -P.cz);
  G.rotation.y = th; G.position.copy(Cv.clone().applyAxisAngle(UP, th).negate());
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, near: 0.2, far: 100 });
  return { scene, cam, titleGroups, update: (t, on) => { for (const a of anim) a(t, on); } };
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); if (!worlds.has(key)) worlds.set(key, world(p));
  const w = worlds.get(key), on = fl.motion !== false;
  const cur = window.SP_TITLE?.['uarch'] ?? TITLE_REC;
  if (!TITLES.some((v) => v.id === cur)) throw new Error(`uarch/z6-3t: no title variant ${cur}`);
  for (const [id, g] of w.titleGroups) g.visible = id === cur;
  w.update(on ? t : 0, on);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('uarch/z6-3t', w.scene.children[0], w.cam, on ? t : 0, { K, PAL, R: RAMPS }); } // the props page: its critters, in the harbour's own group so they follow it in every shot (props3t/uarch.critters.js)
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.015, edge: 0.4, crease: 0.2, ao: 0.4 });
}
const RAMPS = { rock: [C0, C1, C2], 'rock~s2': [C0, C0, C1], metal: [C0, C1, C2, C3], 'metal~s2': [C0, C1, C1, C2], wood: [C0, C1, C2], 'wood~s2': [C0, C0, C1], glass: [C1, C2, C3], 'glass~s2': [C1, C1, C2], sea: [C0, C1, C2], 'sea~s2': [C0, C0, C1], lamp: [C2, C3, C3], 'lamp~s2': [C2, C3, C3], critter: [C0, C1, C2, C3] };
// the props' floor rows: from the basin's near coping (z = CZ - BR - 0.7) down to the frame's foot
const nearRow = (o) => { const c = shot(o); return Math.round(c.vy + (c.f * (c.eye - QY)) / (CZ - BR - 0.7 - c.cz)); };
const TH = (label, o) => { const c = shot(o), r0 = Math.min(160, nearRow(o) + 2); return { label, ...o, fl: [r0, 168], pp: Math.round((1.7 * (168 - c.vy)) / (c.eye - QY)) }; };
SCENES['uarch/z6-3t'] = {
  title: 'Microarchitecture Z6T: The lighthouse harbour, no clipping (three.js, round 13)',
  name: 'Harbour, no clipping',
  card: 'From Z4T (owner picked its shot 5, tight on the spokes). The boats never clip: each boat works on its own side of a jetty head with its numbered berth straight out in front, and every path and time is planned and checked over the whole loop when the scene is built (hulls at least 0.4 m apart, none touching a jetty, the island or the wall; it throws otherwise). The boats are a quarter smaller, the basin is wider and the jetties longer, and the camera is closer and lower, so the boats read at much the same size. Each boat surfaces beside its jetty with a ripple ring, runs up to the head and stops, works, crosses to its berth and stops, then sinks there with a ring, strictly in number order (they finish 2, 3, 1, 5, 4, 7, 6, 8). Number flags and berth plates are about a third of their old size. The black sea-gate opening in the back wall is gone: solid rock now, with a stair cut up it to a plank door, a crane over the water, nets on poles, bollards, crates and two bracket lanterns. Sound: stone, wet planks and iron hulls · cavern · boats surface and sink with a ripple ring (a start-and-stop run to the jetty head, then to the berth; about one every 0.9 s, the loop 18 s), ripples drift on the water, the work flags pulse while a boat works. Titles added (round 15, titles): four ways to put the layer\'s name on the back wall of the cave, above the water the boats use; the recommended one is shown by default.',
  layer: 'uarch', mode: 'blueprint', customPal: null, s2: { default: 0.8 }, ramps: RAMPS,
  takes: [
    { id: 'T1', name: 'Spokes from a beacon', area: 'form', refs: ['r2', 'r5', 'r1'], seen: 'The round tower engraving stacks a ring round a central mass (r2); a pierhead lighthouse sits at the end of a long jetty (r5); the well is ringed with structure (r1).', rule: 'A lighthouse island at the heart, four long jetties run out from it, eight numbered berths on a quay arc, each berth straight out from a work spot at a jetty head.', apply: 'Island and tower, four planked jetties on piles, eight bollards with small number plates on the coping.' },
    { id: 'T2', name: 'Boats that never touch', area: 'motion', refs: ['r4', 'r3'], seen: 'A boat enters a harbour past its lighthouse on its own line (r4); a mine is worked from one shaft by crews that keep to their own galleries (r3).', rule: 'Every boat has its own spot and its own berth; when two would meet, one waits (underwater or at the jetty head). A planner sets the times and a check over the whole loop throws if two hulls come within 0.4 m.', apply: 'makePlan(): rectangle hulls, a separating-axis test every 0.01 s, launch delays and holds found per boat.' },
    { id: 'T3', name: 'Out of order, back in order', area: 'motion', refs: ['r3', 'r4'], seen: 'Boats leave a harbour mouth and come back (r4); work at the shaft goes on in parallel (r3).', rule: 'Boats surface in number order, work for different times, cross to their berths in any order and sink strictly in number order.', apply: 'Work times 0.5 to 4 s; the plan refuses a loop where they finish in order.' },
    { id: 'T4', name: 'Up from the water', area: 'motion', refs: ['r1', 'r7'], seen: 'The well water stands black and still under the stair (r1); the breakwater sits low in its own water (r7).', rule: 'No boat pops in or out: each rises from under the water in 0.9 s and sinks in 1 s, with two ripple rings opening round it.', apply: 'A depth on the pose, two rings per boat timed to the rise and the sink.' },
    { id: 'T5', name: 'A working back quay', area: 'form', refs: ['r1', 'r8', 'r6'], seen: 'Piranesi cuts stairs and landings into his walls (r1); the shaft house has a hoist over its opening (r8); a bollard is plain cast metal (r6).', rule: 'The back wall is rock, never an opening: a stair cut up it to a door, a crane reaching over the water, nets drying on poles, bollards, crates, two lanterns. Small, at the edge of the frame.', apply: 'Quay blocks for the stair, metal rods for the crane, a net texture on planes, bracket lanterns with short point lights.' },
    { id: 'T6', name: 'Small signs', area: 'form', refs: ['r9', 'r5'], seen: 'Pixel scenes keep their small actors large and the text small (r9); the pierhead light carries no big lettering (r5).', rule: 'Boats and berths still carry their numbers, but as small plates, not boards over the scene.', apply: 'Flags 0.8 x 0.56 m on a short staff (were 2.1 x 1.45 m high above); berth plates 0.46 x 0.34 m on a low post (were 1.15 x 0.8 m).' },
    { id: 'T8', name: 'Working lamps only', area: 'light', refs: ['r1', 'r8'], seen: 'The well and the shaft house are lit by a few lamps in the dark (r1, r8).', rule: 'No sky and no opening: the lighthouse lamp is the strong light; short-range lamps on the jetty heads, every second berth, two bracket lanterns on the back wall and every third boat.', apply: 'Point lights with ranges of 7 to 12 m; a dim top key only for shadows.' },
    { id: 'T9', name: 'A basin in a stone floor', area: 'texture', refs: ['r10', 'r7', 'r6'], seen: 'Rock 030 is bedded and mottled, never busy (r10); a breakwater deck is planks and stone (r7); a bollard is plain cast metal (r6).', rule: 'One step of contrast: bedded rock, quiet slabs, quay blocks, nailed planks, plated hulls, a coarse net.', apply: 'Canvas textures for rock, slab, block, plank, plate, hull, band and net.' },
    { id: 'T7', name: 'Four blues, hard', area: 'palette', refs: ['r9', 'r2', 'r10'], seen: 'The pixel town (r9) and the engraving (r2) hold their shapes in few values; Rock 030 is bedded and mottled (r10).', rule: 'Blueprint only, cyan key: rock to two steps, metal to all four, lamps the top two.', apply: 'Bands rock, metal, wood, glass, sea, lamp.' },
  ],
  thumbs: [
    TH('high above the spokes', { eye: 13, vy: 24, f: 175, cz: -1 }),
    TH('low, from the shore', { eye: 5.5, vy: 52, f: 150, cz: 3 }),
    TH('along the mooring arc, left', { eye: 7, vy: 44, f: 150, cx: -14, cz: 5, psi: 0.6 }),
    TH('along the mooring arc, right', { eye: 7, vy: 44, f: 150, cx: 14, cz: 5, psi: -0.6 }),
    { ...TH('tight on the spokes, closer', { eye: 8, vy: 22, f: 200, cz: 4 }), pp: 62 },   // props drawn logically larger, so they read at 20 px or more
    TH('the back quay: stair, crane and nets', { eye: 9, vy: 80, f: 260, cz: 8, cx: 8 }),
  ],
  titles: TITLES,
  titleCase: true,
  pick: 4, pickWhy: 'The owner picked shot 5 of Z4T, tight on the spokes; this is the same view brought closer and a little lower, so the smaller boats read at about the same size and the island, the four jetties and the berth arc still fill the frame.',
  landed: {
    T1: 'yes: the island, its tower and the four long jetties read as spokes in the picked shot, with the berth bollards round the quay arc.',
    T2: 'yes: the bake check passes (18 s loop, steps of 0.01 s); in the motion strip and the shots no hulls overlap, and boats beside the same jetty sit on opposite sides of it.',
    T3: 'partly: boats appear in turn and wait at their berths; the finishing order (2, 3, 1, 5, 4, 7, 6, 8) is real but at 300 px you follow it by which boat is still at a jetty head, not by reading numbers.',
    T4: 'yes: a boat surfacing inside its ring shows in the picked shot (right of the centre jetties) and in the motion frames; none pops in.',
    T5: 'partly: the black opening is gone; the crane post, the stair rail and two lanterns show as small shapes behind the tower; the nets and crates do not read in any shot, and shot 6 is mostly the tower. Quiet, maybe too quiet.',
    T6: 'yes: flags are small plates over the cabins and the berth plates are small; neither covers the jetties now.',
    T7: 'yes: four blues only; hulls and the lamp take the top steps.',
    T8: 'yes: lit pools at the jetty heads, the berths and the back lanterns; the cave stays dark between them.',
    T9: 'partly: quay blocks and slabs read in the near floor; the planks and nets settle into tone at the picked distance.',
  },
  render() { return { L: { amb: 0.3, key: { dir: [0, 1, 0], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
