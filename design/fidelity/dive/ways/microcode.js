// A way down into Microcode (Endless, from MINIX 3 microkernel): one order at the top sets off a fixed row of small steps, and here it is the old toy ladder of wooden blocks: the first tips over, and every block under it
// turns by itself. Card, board, takes: ../art/ways-microcode/. The kit and the units: ../descents.js. M: metres of the cursor's own column (x right, y up from the room's floor, z ahead of the eye), leaned over so that the
// column is straight ahead on both screens. R: the room's own metres, for what must fit its dome.
{
const { K, THREE, hash2, tnoise, TAU, cl, sm, part } = SP_WAYS_KIT;
const D = 4, FO = 140, k = D / FO, CZ = 11, TOP = 47.6, N = 7, PITCH = 4.35, BW = 5, BH = 3.9, BT = 0.56, Y0 = 43.4; // the lens's own centre; what the last room stands on; blocks, their spacing and size; the first one's middle
const F = { D, vx: 85, vy: 88, f: FO, light: 0xffc8ec, soft: 0xd080c0, bright: 60, haze: 10, dark: ['void', '#0e040c'] };
const UNIT = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 10), BALL = new THREE.IcosahedronGeometry(1, 2), O = new THREE.Object3D(), TINT = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
const mix = (a, b, t) => a + (b - a) * t;
// the head block and the steps it sets off: a word, and which of seven lines it pulls (the shutters round the lens are cut the same way)
const STEPS = [['MUL', null], ['load', 'XOOXOXX'], ['add', 'XOXOXOX'], ['shift', 'XXOOOXX'], ['add', 'XOXOXOX'], ['shift', 'XXOOOXX'], ['store', 'XOOOOOX']];
let TX = null;
const tex = () => (TX ??= {
  plank: K.canvasTex(128, (x, y) => (y % 32 < 1.5 ? 0.3 : 0.76 + (hash2(y >> 5, 4) - 0.5) * 0.26 + (tnoise(x / 32, y / 2, 64) - 0.5) * 0.42 - (hash2(x >> 2, y >> 2) > 0.985 ? 0.3 : 0))),
  grain: K.canvasTex(64, (x, y) => 0.8 + (tnoise(x / 8, y / 8, 8) - 0.5) * 0.4 + (hash2(x, y) - 0.5) * 0.12),
  // sheet metal: seams, a row of rivets by each, streaks that rain has washed down
  sheet: K.canvasTex(128, (x, y) => (y % 32 < 1.5 ? 0.42 : y % 32 === 4 && x % 8 < 2 ? 1.25 : 0.8 + (hash2(y >> 5, 7) - 0.5) * 0.16 + (tnoise(x / 16, y / 4, 32) - 0.5) * 0.42)),
  weave: K.canvasTex(32, (x, y) => (x < 3 || x > 28 ? 1 : 0.78 + (((x >> 1) + (y >> 1)) & 1) * 0.1)),
  rope: K.canvasTex(16, (x, y) => ((x + y) % 8 < 2 ? 0.45 : 0.95)),
});
// ---- the faces of the blocks -------------------------------------------------------------------------------------------------
const FW = 100, FH = 78;
function face(word, code, pale) { // 20 cells a metre; grey, so that the wood's own ramp colours it
  const c = document.createElement('canvas'); c.width = FW; c.height = FH; const g = c.getContext('2d'), I = g.createImageData(FW, FH), v = (x, y, q) => { const p = (y * FW + x) * 4; I.data[p] = I.data[p + 1] = I.data[p + 2] = Math.max(0, Math.min(255, q * 255)); I.data[p + 3] = 255; };
  const m = word && TK.mask(word, { font: 'nullion' }), z = m ? Math.min(3, Math.floor((FW - 14) / m.w)) : 1, wy = code ? 12 : Math.round((FH - m.h * z) / 2), seed = word.length * 7 + (code ? 1 : 5);
  for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) { const e = Math.min(x, FW - 1 - x, y, FH - 1 - y), chip = tnoise(x / 5 + seed, y / 5 + 9, 64) + (e < 7 ? 0.3 - e * 0.04 : 0) > 0.86;
    let q = pale ? 0.93 + (tnoise(x / 9, y / 9, 64) - 0.5) * 0.12 : 0.4 + (hash2(y >> 4, 9) - 0.5) * 0.1 + (tnoise(x / 22, y / 2 + seed, 64) - 0.5) * 0.26 - (y % 16 === 0 ? 0.18 : 0); if (e === 5 || e === 6) q = pale ? 0.52 : 0.27;
    if (m) { const a = Math.floor((x - Math.round((FW - m.w * z) / 2)) / z), b = Math.floor((y - wy) / z); if (a >= 0 && b >= 0 && a < m.w && b < m.h && m.bits[b * m.w + a]) q = pale ? 0.1 : 0.2; }
    if (code) { const cy = pale ? [44, 66] : [30, 50], i = Math.floor((x - 15) / 10); if (y >= cy[0] && y < cy[1] && i >= 0 && i < 7 && (x - 15) % 10 < 8) { const on = pale && code[i] === 'O', b = (x - 15) % 10 === 0 || (x - 15) % 10 === 7 || y === cy[0] || y === cy[1] - 1; q = b ? 0.34 : on ? 1 : 0.06; if (!pale) q = b ? 0.5 : 0.16; } }
    if (chip && e > 0) q = pale ? 0.42 : q * 0.72; v(x, y, q); }
  g.putImageData(I, 0, 0); const t = TK.texture(THREE, c); t.userData = { ...t.userData, colour: false }; return t;
}
// a block of the toy: flat faces, its long edges rounded over
const BLOCK = (() => { const s = new THREE.Shape(), h = BH / 2, r = BT / 2; s.absarc(0, h - r, r, 0, Math.PI); s.absarc(0, -h + r, r, Math.PI, TAU); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: BW, bevelEnabled: false, curveSegments: 6 }); g.rotateY(Math.PI / 2); g.translate(-BW / 2, 0, 0); K.worldUV(g, 3, 3); return g; })();
// ---- a set -----------------------------------------------------------------------------------------------------------------------
function set(c) {
  const P = globalThis.SP_PHONE, root = c.g.parent, L = P?.camera.projectionMatrix.elements, S = P ? L[8] / L[0] : 65 / FO, HW = P ? 1 / L[0] : 150 / FO, EYE = root.position.y, mid = -c.g.position.x / k, T = tex(), M = new THREE.Group(), R = new THREE.Group();
  M.matrixAutoUpdate = false; M.matrix.set(1, 0, -S, 0, 0, 1, 0, -EYE, 0, 0, 1, 0, 0, 0, 0, 1); R.position.copy(root.position).negate(); R.quaternion.copy(root.quaternion).invert(); const W = new THREE.Group(); W.position.copy(R.position); W.quaternion.copy(R.quaternion); root.add(M, R, W); root.userData.way = true;
  const s = { c, M, R, W, P, S, HW, EYE, root, row: (y) => (y - EYE) / k, at: (u, z) => u * HW * z, x: (X, z) => X - root.position.x - S * z, z: (Z) => Z + root.position.z, // the room's place -> the column's
    mat: (band, col, map, o = {}) => K.mat(c.pal.band(band), col, { map: map ? T[map] ?? map : null, ...o }), glow: (col, em = col) => { const m = K.mat(c.pal.band('lamp'), col, { emissive: em }); m.fog = false; return m; },
    add: (g, m, x = 0, y = 0, z = 0, p = M) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, -z); p.add(q); return q; },
    box: (x0, x1, y0, y1, z0, z1, m, uv = 2, p = M) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, -(z0 + z1) / 2); K.worldUV(g, uv, uv); return s.add(g, m, 0, 0, 0, p); },
    lots: (g, m, list, p = M, hue) => { const I = new THREE.InstancedMesh(g, m, Math.max(1, list.length)); list.forEach(([x, y, z, a, b = a, d = a, rx = 0, ry = 0, rz = 0], i) => { O.position.set(x, y, -z); O.scale.set(a, b, d); O.rotation.set(rx, ry, rz, 'YXZ'); O.updateMatrix(); I.setMatrixAt(i, O.matrix); if (hue) I.setColorAt(i, TINT.setScalar(hue(i))); }); I.count = list.length; I.frustumCulled = false; p.add(I); return I; },
    lamp: (n, x, y, z) => { c.lamps[n] = [(x + S * z) / k + mid, (y - EYE) / k, (z - D) / k]; } };
  let far = false; c.way.push(() => { if (!far) { for (const l of root.children) if (l.isPointLight) l.distance = l.distance > 8 ? 14 : 22; far = true; } });
  return s;
}
// ---- the dome: the room's own is put aside, and one whose three near bays can turn over stands in its place for as long as the eye is above it --------------
const EAVE = 10.1, APEX = 14.7, RE = 10.7, RA = 0.6, B15 = Math.PI / 12, NEAR = [9, 10, 8];
function dome(s, shut) {
  const { R, root } = s, skin = s.mat('iron', '#b04c94', 'sheet', { side: THREE.DoubleSide, emissive: '#1c0818' }), rib = s.mat('iron', '#8a3474', 'grain', { emissive: '#1a0816' }), pale = s.mat('wood', '#fac4ec', 'sheet', { emissive: '#803068' }), brass = s.mat('fresh', '#f0a8dc', 'grain', { emissive: '#7a2c66' });
  { const g = new THREE.CylinderGeometry(RA, RE, APEX - EAVE, 18, 6, true, Math.PI / 3, TAU * 0.75); { const P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getX(i), P.getZ(i)); U.setXY(i, (APEX - P.getY(i)) / 1.7, a * 9 / 3); } } s.add(g, skin, 0, (EAVE + APEX) / 2, CZ, R); }
  for (let i = 0; i < 12; i++) if (i !== 9 && i !== 10) { const a = i / 12 * TAU; s.lots(UNIT, rib, [[Math.cos(a) * 5.65, 12.45, CZ + Math.sin(a) * 5.65, 0.28, 10.9, 0.26, 0, a, 1.136]], R); }
  const beam = s.add(new THREE.TorusGeometry(10.5, 0.4, 6, 36), rib, 0, EAVE, CZ, R); beam.rotation.x = Math.PI / 2;
  // the crown: a vent, a ball, a rod that takes the lightning
  s.lots(CYL, brass, [[0, APEX + 0.05, CZ, 0.95, 0.5, 0.95], [0, APEX + 0.42, CZ, 0.6, 0.4, 0.6]], R);
  // one bay: a tapering sheet, dark outside and pale inside, on a spindle down its middle
  const L = Math.hypot(RE - RA, APEX - EAVE), bays = NEAR.map((i, n) => { const a = (i + 0.5) / 12 * TAU, w0 = RE * Math.sin(B15) - 0.1, w1 = RA * Math.sin(B15), q = new THREE.Shape([[0.1, -w0], [L, -w1], [L, w1], [0.1, w0]].map((v) => new THREE.Vector2(...v))); 
    const G = new THREE.ExtrudeGeometry(q, { depth: 0.08, bevelEnabled: false }); G.translate(0, 0, -0.04); K.worldUV(G, 1.7, 3); const arm = new THREE.Group(), pivot = new THREE.Group(); arm.position.set(Math.cos(a) * RE * Math.cos(B15), EAVE, -(CZ + Math.sin(a) * RE * Math.cos(B15)));
    // x along the slope from the eave to the crown, y level across it, z out of the roof
    const X = new THREE.Vector3(-Math.cos(a) * (RE - RA), APEX - EAVE, Math.sin(a) * (RE - RA)).normalize(), Y = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), Z = X.clone().cross(Y); if (Z.y < 0) { Y.negate(); Z.negate(); } arm.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); arm.add(pivot); R.add(arm);
    s.add(G, skin, 0, 0, 0, pivot); { const g = G.clone(); g.translate(0, 0, -0.085); g.scale(0.985, 0.95, 1); s.add(g, pale, 0, 0, 0, pivot); } s.lots(UNIT, rib, [[L / 2, 0, -0.1, L, 0.16, 0.16], ...[0.16, 0.42, 0.68].map((u) => [L * u, 0, -0.09, 0.14, 2 * mix(w0, w1, u) * 0.96, 0.12])], pivot); s.lots(UNIT, rib, [[0.16, 0, 0, 0.2, 2 * w0, 0.2], ...[0.25, 0.5, 0.75].map((u) => [L * u, 0, 0.07, 0.07, 2 * mix(w0, w1, u) * 0.98, 0.06]), [L / 2, 0, 0.07, L, 0.07, 0.06]], pivot); s.lots(BALL, brass, [0.25, 0.5, 0.75].flatMap((u) => [-0.8, -0.4, 0.4, 0.8].map((v) => [L * u, v * mix(w0, w1, u), 0.12, 0.05])), pivot);
    // a row of openings cut in it, like the ones in the shutters below
    const code = STEPS[4 + n][1]; s.lots(UNIT, s.mat('wood', '#2a0c24', 'grain'), [...code].flatMap((v, j) => (v === 'O' ? [[L * 0.56, (j - 3) * 0.33, 0.15, 1.5, 0.2, 0.04]] : [])), pivot); return pivot; }), inks = [skin, rib, pale].map((m) => [m, m.color.clone(), m.emissive.clone()]);
  let hid = null; const up = () => root.visible && s.eye > shut && !s.first; // the room's own dome, its beam and its near ribs answer for themselves whether they are there
  s.c.way.push(({ e }) => { s.eye = s.EYE + e * k; if (!hid) { hid = []; const scene = root.parent, b = new THREE.Box3(), at0 = root.position, rails = []; scene.updateMatrixWorld(true); scene.traverse((m) => { if (!m.isMesh || m.isInstancedMesh || m.userData.copy) return; for (let q = m; q; q = q.parent) if (q.userData.way) return; b.setFromObject(m); if (b.min.y > 9.6 && b.max.y < 15.2 && (b.max.y > 14 || b.max.x - b.min.x > 18)) hid.push(m); else if (b.max.y - b.min.y < 0.25 && b.min.y > s.EYE + 0.5 && b.max.y < 7.2 && b.min.x < at0.x + 0.4 && b.max.x > at0.x - 0.4 && b.max.z > at0.z - 0.4 && b.min.z < at0.z + 0.4) rails.push(m); });
      // the glazing rails the eye would go through on the phone, whose lens stands right at the panes
      for (const m of rails) { let own = m.visible; Object.defineProperty(m, 'visible', { get: () => own && !(root.visible && s.eye > s.EYE + 0.1), set: (v) => { own = v; }, configurable: true, enumerable: true }); } if (hid.length !== 14) throw new Error(`microcode ways: the dome has ${hid.length} parts, want 14`);
      for (const m of hid) { let own = m.visible; Object.defineProperty(m, 'visible', { get: () => own && !up(), set: (v) => { own = v; }, configurable: true, enumerable: true }); } }
    R.visible = s.eye > shut || !!s.first; const v = 0.1 + 0.9 * sm(part(s.eye, shut + 0.1, 14.6)); for (const [m, a, b] of inks) { m.color.copy(a).multiplyScalar(v); m.emissive.copy(b).multiplyScalar(v); } // it goes as dark as the room's own before they change places
    });
  return bays;
}
// ==== one block tumbles, then all ====================================================================================================
function blocks(c, w) {
  const s = set(c), ph = !!s.P, { at, M } = s; s.first = 1; const bays = dome(s, ph ? 6.5 : 8.6), z0 = s.z(CZ), x0 = s.x(0, z0) + (ph ? 1.6 : 0);
  const wood = s.mat('wood', '#6a2a5a', 'plank', { emissive: '#12050f' }), iron = s.mat('iron', '#8a3474', 'grain', { emissive: '#14060f' }), brass = s.mat('fresh', '#f0a8dc', 'grain', { emissive: '#7a2c66' }), rope = s.mat('wood', '#c878b4', 'rope', { emissive: '#2a1024' }), tape = s.mat('crystal', '#d070b4', 'weave', { emissive: '#8a3a78' }), glow = s.glow('#fff0fa');
  // ---- what the last room stands on: planks on joists, two iron girders, and the edge of it all over the open night -----------------
  s.box(-16, 16, TOP - 0.2, TOP, D - 0.14, 15, wood, 2.6); s.lots(UNIT, s.mat('wood', '#7a3068', 'plank', { emissive: '#1a0816' }), Array.from({ length: 17 }, (_, i) => [-14.4 + i * 1.8, TOP - 0.55, 9.6, 0.34, 0.7, 11.2]));
  for (const z of [5.2, z0, 14.4]) { s.box(-16, 16, TOP - 1.7, TOP - 1.52, z - 0.35, z + 0.35, iron); s.box(-16, 16, TOP - 1.08, TOP - 0.9, z - 0.35, z + 0.35, iron); s.box(-16, 16, TOP - 1.6, TOP - 1, z - 0.07, z + 0.07, iron); s.lots(BALL, brass, Array.from({ length: 40 }, (_, i) => [-15.6 + i * 0.8, TOP - 1.61, z - 0.37, 0.06])); }
  // ---- the night: long thin banks of cloud, lit along the side that faces the moon --------------------------------------------------
  { const cw = 256, ch = 64, cloud = (seed) => { const a = document.createElement('canvas'); a.width = cw; a.height = ch; const g = a.getContext('2d'), I = g.createImageData(cw, ch), h = (x, y) => { const v = y / ch, env = Math.sin(Math.PI * x / cw) ** 0.6; return tnoise(x / 34 + seed, v * 2 + seed, 64) * 0.62 + tnoise(x / 11 + seed, y / 8, 64) * 0.26 + tnoise(x / 4, y / 4 + seed, 64) * 0.12 + env * 0.34 - Math.abs(v - 0.55) * (v > 0.55 ? 2.4 : 1.25) - 0.5; };
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const q = h(x, y), l = h(x + 5, y - 4), p = (y * cw + x) * 4, lit = cl(0.24 + (q - l) * 3.6 + (0.12 - Math.min(q, 0.12)) * 2.6 - q * 0.5); I.data[p] = I.data[p + 1] = I.data[p + 2] = 255 * lit; I.data[p + 3] = q > 0 ? 255 : 0; } g.putImageData(I, 0, 0); const t = TK.texture(THREE, a); t.userData = { ...t.userData, colour: false }; return t; };
    const T3 = [1.3, 4.7, 8.2].map(cloud); for (const [n, u, y, z, W, H, low] of [[0, 0.62, 47, 64, 74, 13], [1, -0.7, 58, 78, 70, 12], [2, 0.2, 71, 96, 110, 13], [1, 1.15, 78, 104, 90, 12], [0, -1.2, 80, 100, 90, 12], [1, 0.52, 23, 120, 84, 7, 1], [2, -0.75, 15, 130, 120, 8, 1], [0, 0.05, 11, 150, 130, 6, 1]]) { const m = K.mat(c.pal.band('wood'), '#e080c4', { map: T3[n], emissive: '#c060a4', side: THREE.DoubleSide }); m.emissiveMap = T3[n]; m.fog = false; m.alphaTest = 0.5; m.userData.cut = true; const q = s.add(new THREE.PlaneGeometry(W, H), m, at(u, z), y, z); if (low) (s.banks ??= []).push(q); } }
  // the moon's road on the water, broken into dashes, and one ship far out
  { const L = []; for (let i = 0; i < 150; i++) { const z = 24 + hash2(i, 1) ** 1.3 * 150, u = 135 / 193, w_ = 0.6 + z * 0.045; L.push([(u * (z + 1.5) + (hash2(i, 2) - 0.5) * (2 + z * 0.13)), -2.75, z, w_ * (0.5 + hash2(i, 3)), 0.06, 0.16 + z * 0.012]); } s.road = s.lots(UNIT, s.glow('#fac4ec', '#f0a8dc'), L, s.W); s.roadL = L;
    // the swell: long low backs of water with a lit edge toward the moon, closer together the farther out
    const wave = s.mat('sea', '#b04c94', 'grain', { emissive: '#6a2458' }), deep = s.mat('sea', '#2a0c24', null, { emissive: '#1c0818' }); wave.fog = deep.fog = false; s.swell = [wave, deep].map((m, q) => { const A = []; for (let i = 0; i < 420; i++) { const j = i + q * 1000, z = 16 + hash2(j, 5) ** 1.5 * 160, x = (hash2(j, 6) - 0.5) * 2.6 * z + 0.46 * z, l = (0.5 + hash2(j, 7) * 1.4) * (0.8 + z * 0.05); A.push([x, -2.85 + q * 0.02, z, l, 0.05, 0.12 + z * 0.012]); } const I = s.lots(UNIT, m, A, s.W); return [I, A]; }); }
  // ---- the ladder ---------------------------------------------------------------------------------------------------------------------
  const YS = STEPS.map((_, i) => Y0 - i * PITCH), dark = STEPS.map(([, code], i) => face('', i ? code : 'XXXXXXX', false)), lit = STEPS.map(([word, code]) => face(word, code, true));
  const hang = (x) => s.lots(UNIT, tape, [[x, (TOP - 1.7 + YS[0] + BH / 2) / 2, 0, 0.34, TOP - 1.7 - YS[0] - BH / 2 + 0.3, 0.05]], HG), HG = new THREE.Group(); HG.position.set(x0, 0, -z0); M.add(HG); hang(-1.9); hang(1.9); s.lots(CYL, brass, [[0, TOP - 1.95, 0, 0.13, 5, 0.13, 0, 0, Math.PI / 2]], HG);
  const B = STEPS.map(([word], i) => { const g = new THREE.Group(); g.position.set(x0, YS[i], -z0); g.rotation.order = 'YXZ'; M.add(g); s.add(BLOCK, wood, 0, 0, 0, g); const plane = new THREE.PlaneGeometry(BW - 0.16, BH - BT + 0.06), z = BT / 2 + 0.012;
    const A = s.mat('wood', '#c060a4', dark[i], { emissive: '#30102a' }); s.add(plane, A, 0, 0, -z, g); // the side it shows at first; the head's is its order, and it shows that before it turns
    const pm = s.mat('wood', '#fac4ec', lit[i], { emissive: '#e8a0d4' }); pm.emissiveMap = lit[i]; const back = s.add(plane, pm, 0, 0, z, g); back.rotation.x = Math.PI; if (!i) { g.children[1].material = pm; }
    // the ribbons where they lie on it: one down the middle of the side it shows first, two on the other
    if (i) s.lots(UNIT, tape, [[0, 0, -z - 0.015, 0.34, BH - BT + 0.2, 0.03]], g); s.lots(UNIT, tape, [-2.24, 2.24].map((x) => [x, 0, z + 0.015, 0.26, BH - BT + 0.2, 0.03]), g);
    // brass at the two ends, as on the shutters round the lens
    s.lots(UNIT, brass, [-1, 1].map((q) => [q * (BW / 2 + 0.03), 0, 0, 0.1, BH - 0.5, BT * 0.7]), g); return g; });
  // the ribbons between them, laid anew for every picture
  const NT = (N - 1) * 3, tapes = s.lots(UNIT, tape, Array.from({ length: NT }, () => [0, 0, 0, 1e-5])); const A0 = new THREE.Vector3(), A1 = new THREE.Vector3(), DV = new THREE.Vector3();
  const NC = 40, chips = s.lots(UNIT, s.glow('#ffd8f4'), Array.from({ length: NC }, () => [0, 0, 0, 1e-5]));
  // ---- close by on the right: a signal line with a lantern to each block, which lights as that block comes round ----------------------
  const rz = ph ? 3 : 2.7, rx = at(ph ? 0.86 : 0.8, rz), RY = 12.6; s.lots(CYL, rope, [[rx, (TOP + RY) / 2, rz, 0.028, TOP - RY, 0.028]]); s.lots(BALL, rope, Array.from({ length: 48 }, (_, i) => [rx, RY + 0.4 + i * 0.72, rz, 0.062, 0.075, 0.062])); 
  const LT = STEPS.map((_, i) => { const g = new THREE.Group(); g.position.set(rx, Y0 - 1.2 - i * PITCH, -rz); M.add(g); s.lots(CYL, iron, [[0, 0.26, 0, 0.17, 0.06, 0.17], [0, 0.33, 0, 0.09, 0.12, 0.09], [0, -0.24, 0, 0.17, 0.07, 0.17], ...[0, 1, 2, 3].map((j) => [Math.cos(j * TAU / 4 + 0.5) * 0.145, 0, Math.sin(j * TAU / 4 + 0.5) * 0.145, 0.014, 0.5, 0.014])], g); s.lots(CYL, s.mat('cut', '#6a2458', 'grain'), [[0, 0, 0, 0.1, 0.4, 0.1]], g); const q = s.add(CYL, glow, 0, 0, 0, g); q.scale.set(0.115, 0.4, 0.115); return { g, q }; });
  s.lamp(0, x0 + 3, 40, z0 - 5); s.lamp(1, x0, 40, 4); s.lamp(2, 0, 40, 3);
  // the turn of a block: it hangs, tips, falls over faster and faster, swings past and comes to rest
  const turn = (p) => (p <= 0 ? 0 : p < 0.12 ? -0.05 * Math.sin(p / 0.12 * Math.PI) : p < 0.66 ? ((p - 0.12) / 0.54) ** 1.9 : 1 + 0.085 * Math.exp(-5 * (p - 0.66)) * Math.sin((p - 0.66) * 26));
  let lights = null, soft = null;
  c.way.push(({ t, e }) => { if (!lights) { const L = c.g.parent.children.filter((l) => l.isPointLight); if (L.length === 4) { lights = L.slice(0, 3); soft = L[3]; } s.M.traverse((m) => { m.frustumCulled = false; }); s.R.traverse((m) => { m.frustumCulled = false; }); s.W.traverse((m) => { m.frustumCulled = false; }); }
    const eye = s.eye, sec = t * w.seconds, lead = ph ? 0.6 : 0, soon = (i) => (i ? Math.min(2.3, i * 1.2) : 0), P = YS.map((y, i) => part(eye, y + 4.7 - lead + (i ? soon(i) : 0.4), y - 3.4 - lead + soon(i))); // from the second step on each comes round sooner, so that its word stands before you longer
    // you go round the ladder as you sink, and come nearer to it half way; each block that strikes home sets the whole of it swinging, the more the lower
    const about = (ph ? 0.75 : 1) * mix(0.46, -0.4, sm(part(eye, 45, 19))), close = (ph ? -0.9 : 1.6) * Math.sin(Math.PI * part(eye, 47, 18)), still = sm(part(eye, 16, 24)); let swing = 0, nod = 0; YS.forEach((y, i) => { const d = (y - 0.65 - lead + soon(i) - eye) / 11; if (d > 0) { const v = Math.exp(-2.4 * d) * Math.sin(d * 7); swing += (i & 1 ? -1 : 1) * v; nod += v; } }); HG.rotation.y = about; HG.position.z = -z0 + close;
    B.forEach((g, i) => { const a = turn(P[i]) * Math.PI, up_ = i ? turn(P[i - 1]) : 0, kick = i ? 0.1 * Math.sin(Math.PI * cl(part(P[i - 1], 0.6, 1))) : 0, out = Math.abs(Math.sin(a)); void up_; g.rotation.x = -a + kick; const low = 0.25 + i / N, wave = still * Math.sin(sec * 2.6 - i * 1.1); g.rotation.y = about + 0.1 * wave * low; g.position.set(x0 - 0.2 * low + low * 0.6 * swing * still + 0.12 * wave + Math.sin(about) * out * (ph ? 0 : 1.7), YS[i] - 0.35 * out, -z0 + close + Math.cos(about) * out * 1.7 + low * (0.5 * nod + 0.45 * wave) * still); g.rotation.z = 0.03 * wave + 0.05 * out + 0.07 * swing * still; g.updateMatrix(); });
    for (let i = 1; i < N; i++) for (let j = 0; j < 3; j++) { const up = B[i - 1], dn = B[i], x = [-2.24, 0, 2.24][j], n = (i - 1) * 3 + j; let ya = 1e9; for (const q of [-1, 1]) { DV.set(x, q * (BH / 2 - 0.05), 0).applyMatrix4(up.matrix); if (DV.y < ya) { ya = DV.y; A0.copy(DV); } } let yb = -1e9; for (const q of [-1, 1]) { DV.set(x, q * (BH / 2 - 0.05), 0).applyMatrix4(dn.matrix); if (DV.y > yb) { yb = DV.y; A1.copy(DV); } }
      DV.copy(A1).sub(A0); const l = Math.max(0.05, DV.length()); O.position.copy(A0).addScaledVector(DV, 0.5); O.quaternion.setFromUnitVectors(UP, DV.normalize()); O.scale.set(0.3, l + 0.1, 0.05); O.updateMatrix(); tapes.setMatrixAt(n, O.matrix); } O.rotation.set(0, 0, 0); tapes.instanceMatrix.needsUpdate = true;
    // splinters of old paint where a block strikes home
    let hit = 0; P.forEach((p, i) => { if (p > 0.6) hit = i; }); const hp = part(P[hit], 0.6, 1); for (let i = 0; i < NC; i++) { const a = hash2(i, 41 + hit) * TAU, v = 1 + hash2(i, 42 + hit) * 2.6; const bx = (hash2(i, 43 + hit) - 0.5) * BW, bp = B[hit].position; O.position.set(bp.x + bx * Math.cos(about), YS[hit] - BH / 2 + hp * v * 0.7 - hp * hp * 3.6, bp.z - bx * Math.sin(about) + 0.4 + hp * v); O.rotation.set(a + hp * 7, a, 0); O.scale.setScalar(hp > 0 && hp < 1 ? 0.13 * (1 - hp) * (0.5 + hash2(i, 44)) : 1e-5); O.updateMatrix(); chips.setMatrixAt(i, O.matrix); } O.rotation.set(0, 0, 0); chips.instanceMatrix.needsUpdate = true;
    LT.forEach(({ g, q }, i) => { const on = P[i] > 0.62; q.visible = on; g.rotation.z = 0.05 * Math.sin(sec * 3 + i); });
    // the bays of the dome take it up, one after another, and stand on edge
    bays.forEach((g, i) => { const p = part(eye, 19.4 - i * 1.5, 13.6 - i * 0.9); g.rotation.x = (i === 2 ? -1 : 1) * Math.PI * 0.5 * (p < 0.75 ? (p / 0.75) ** 1.8 : 1 + 0.12 * Math.exp(-6 * (p - 0.75)) * Math.sin((p - 0.75) * 24)); });
    const calm = sm(part(eye, 3.2, 13)); s.banks.forEach((q) => { q.scale.y = Math.max(1e-4, calm); q.visible = calm > 0.02; }); // the sky clears and the sea lies down before the room is as it was approved
    for (const [I, A] of s.swell) { A.forEach(([x, y, z, a, b, d], i) => { O.position.set(x + sec * 1.2, y, -z); O.scale.set(a * calm * (0.7 + 0.3 * Math.sin(sec * 2 + i)) + 1e-5, b, d * calm + 1e-5); O.updateMatrix(); I.setMatrixAt(i, O.matrix); }); I.instanceMatrix.needsUpdate = true; }
    s.roadL.forEach(([x, y, z, a, b, d], i) => { O.position.set(x + 0.4 * Math.sin(sec * 2 + i), y, -z); O.scale.set(a * calm * (0.55 + 0.45 * Math.sin(sec * 3.4 + i * 2.3)) + 1e-5, b, d * calm + 1e-5); O.updateMatrix(); s.road.setMatrixAt(i, O.matrix); }); s.road.instanceMatrix.needsUpdate = true;
    const fy = Math.max(17, eye - 0.5); const near = part(eye, 27, 20), lx = s.x(ph ? 2.2 : 0, 5); s.lamp(0, mix(x0 + 3.2, lx, near), fy + 1.6, z0 - 4.6); s.lamp(1, mix(x0 - 3, lx, near), mix(fy - 5, 14, near), mix(z0 - 3.6, 5, near)); /* between the bays, never through one */ s.lamp(2, rx - 0.5, eye + 1.2, rz - 1);
    const dim = part(eye, ph ? 5 : 4.6, 12); if (lights) { lights.forEach((l, i) => l.color.set(F.light).multiplyScalar(dim * [1, 0.9, 0.06][i])); soft.color.set(F.soft).multiplyScalar(0.02 + 0.6 * dim); }
    window.SP_DOWN = (ph ? 30 : 36) * sm(part(eye, 44, 36)) * sm(part(eye, s.EYE + 0.2, 9)); s.first = 0; M.visible = true; });
}
const way = { name: 'One block tumbles, then all', seconds: 4.1, open: (EAVE - 2.4) / k, top: (TOP - 2.4) / k, ease: 0.6, build(c, w) { way.top = (TOP - c.g.parent.position.y) / k; blocks(c, w); } };
SP_ADD('microcode', F, { blocks: way });
}
