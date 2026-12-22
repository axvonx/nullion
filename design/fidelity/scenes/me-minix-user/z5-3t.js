// me-minix-user/z5-3t (Z5, round 12: Z4 properly lit: fill, ambient and the six wall fills pulled down, the two table lamps fall off steeply and cast shadows, so roofs are lit and house sides fall into shadow; the clock and walls no longer wash out). Was: me-minix-user/z4-3t (Z4 = Z with the table and town narrowed to 78% of their width, so the camera can come closer). Was: me-minix-user/z3t (Z, Y from high up, in a wooden room): a tiny lit room of timber, no rock, seen from above (band 5). A long timber table fills it, and on the
// table a whole small town in miniature: houses with lit windows, a church, a mill with smoke, a railway loop that dives through a
// hill, glowing tokens on trace lines. Two oil lamps hang from a rough ceiling with pick marks; at the back a rock-cut doorway opens
// on a dark tunnel. A hidden tiny OS keeps a town of processes alive while the machine is off. Amber, the layer's four. Three.js
// (three/kit.js). Needs `T3`.
{
const K = T3, { THREE, V, box, mat } = K;
const h2 = K.hash2, vn = K.vnoise, TAU = Math.PI * 2;
const C = ['#0a0500', '#582c04', '#c47210', '#ffd060'];
const R = { rock: [C[0], C[1], C[2]], wood: [C[0], C[1], C[2], C[3]], paper: [C[1], C[2], C[3]], iron: [C[0], C[1], C[2]], lamp: [C[2], C[3]], dark: [C[0], C[1]], smoke: [C[1], C[2], C[3]], glass: [C[1], C[2], C[3]], brass: [C[0], C[1], C[2], C[3]], enamel: [C[1], C[2], C[3], C[3]], marble: [C[1], C[2], C[3]], cloth: [C[0], C[1], C[2]], critter: [C[0], C[1], C[2], C[3]] };
const BANDS = Object.entries(R).map(([name, r]) => ({ name, ramps: [r], cool: false, s2s: name === 'lamp' ? 0.97 : 0.88 }));
const TB = { x0: -6, x1: 6, z0: 3.6, z1: 8.6, y: 0.98 };         // the board on the table
const OV = { cx: 0, cz: 6.0, rx: 5.2, rz: 1.6 };                  // the railway loop
const HILL = { x: 0, z: 7.6, rx: 1.4, rz: 0.95, h: 0.42 };
const CEIL = 6.4;
const TBW = 0.78;   // Z4: the table and the town on it are this fraction of Z's width
const HOUSES = [];
(() => {
  // left district: a grid of lanes; right district: fewer houses; the hill sits between them (calm centre, under the cursor lane)
  const place = (x, z, w, d, h, lit) => HOUSES.push({ x, z, w, d, h, lit });
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = -5.2 + i * 0.85 + 0.12 * h2(i, j), z = 4.3 + j * 0.9 + 0.1 * h2(j, i + 5); if (j === 1 && i === 2) continue; place(x, z, 0.46 + 0.14 * h2(i, j + 2), 0.4 + 0.1 * h2(j, i + 7), 0.4 + 0.3 * h2(i + 3, j), h2(i, j + 9) > 0.25); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = 2.5 + i * 1.0 + 0.1 * h2(i, j + 4), z = 4.3 + j * 0.95; if (h2(i + 9, j) < 0.2) continue; place(x, z, 0.5, 0.42, 0.4 + 0.25 * h2(i + 1, j + 3), h2(i + 4, j + 1) > 0.3); }
})();
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'amber' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
  // rock: patches, with short pick-mark strokes cut across it
  const rockTex = K.canvasTex(64, (x, y) => { const stroke = ((x + y) % 13 === 0 || (x + y) % 13 === 1) && h2(x >> 4, y >> 3) > 0.55 && (x % 16) < 9; return stroke ? 0.5 : 0.9 + n01(x / 14, y / 14, 4) * 0.22; });
  const flag = K.canvasTex(64, (x, y) => { const u = x & 31, v = y & 31; return u === 0 || v === 0 ? 0.5 : 0.88 + (h2(x >> 5, y >> 5) - 0.5) * 0.2 + n01(x / 9, y / 9, 7) * 0.08; });
  const plank = K.canvasTex(64, (x, y) => { const b = y >> 4; if ((y & 15) === 0) return 0.55; return 0.9 + (h2(b, 7) - 0.5) * 0.14 + n01(x / 24, y / 5, 4) * 0.07; });
  const cobble = K.canvasTex(32, (x, y) => ((x & 7) === 0 || (y & 7) === 0 ? 0.6 : 0.9 + (h2(x >> 3, y >> 3) - 0.5) * 0.2));
  const brick = K.canvasTex(64, (x, y) => { const r = y >> 3, o = (r & 1) * 8; return (y & 7) === 0 || ((x + o) & 15) === 0 ? 0.55 : 0.88 + (h2((x + o) >> 4, r) - 0.5) * 0.3; });
  const tile = K.canvasTex(64, (x, y) => { const r = y >> 3, o = (r & 1) * 4; return (y & 7) === 7 || ((x + o) & 7) === 0 ? 0.5 : 0.85 + (h2((x + o) >> 3, r) - 0.5) * 0.3; });
  const rockTex2 = K.canvasTex(64, (x, y) => { const v = ((x * 3 + y * 5) % 37 === 0 || (x - 2 * y + 64) % 29 === 0) && h2(x >> 3, y >> 3) > 0.6; return v ? 0.35 : 0.88 + n01(x / 10, y / 10, 5) * 0.3; });
  const marbleTex = K.canvasTex(64, (x, y) => 0.8 + n01(x / 20, y / 6, 3) * 0.35 + (((x * 2 + y * 3) % 41) < 2 ? -0.25 : 0));
  const weave = K.canvasTex(32, (x, y) => ((x + y) & 3) < 2 ? 0.95 : 0.7);
  MT = {
  glass: M('glass', '#ffd890', { transparent: true, opacity: 0.22, depthWrite: false }), brass: M('brass', '#e0b050'), enamel: M('enamel', '#c0a070', { emissive: '#140800' }), marble: M('marble', '#e8c888', { map: marbleTex }), runner: M('cloth', '#a05818', { map: weave }),
    rock: M('wood', '#9a6a30', { map: plank, side: THREE.DoubleSide }), floor: M('wood', '#a06c30', { map: plank }),
    plank: M('wood', '#b07a38', { map: plank }), beam: M('wood', '#8a5c28', { map: plank }), iron: M('iron', '#8a6a46'),
    board: M('wood', '#6a4a22'), street: M('iron', '#a07a3c', { map: cobble }), hill: M('cloth', '#8a5c28', { map: weave }),
    wall: M('paper', '#e0b060', { map: brick }), wall2: M('paper', '#c09048', { map: brick }), roof: M('wood', '#8a4a14', { map: tile }), roof2: M('wood', '#a8681c', { map: tile }), trace: M('lamp', '#ffd070', { emissive: '#c47210' }), vein: M('lamp', '#ffd060', { emissive: '#ffb030' }),
    dark: M('dark', '#050200'), lampMetal: M('iron', '#c8a060'), lamp: M('lamp', '#ffe0a0', { emissive: '#ffd070' }), smoke: M('smoke', '#c8a060', { emissive: '#583008' }),
    rail: M('iron', '#c8a060'), cloth: M('wood', '#6a3a10'), engine: M('paper', '#ffd060', { emissive: '#8a5010' }), coal: M('dark', '#100800'),
  };
  MT.enamel.fog = true; MT.lamp.fog = false; MT.puddle = K.water(PAL.band('dark'), '#3a2008', { shine: 120, dark: 0.5 }); MT.vein.fog = false;
}
const mesh = (g, m, cast = true) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
function surf(nu, nv, fn, m) {
  const pos = [], P = (i, j) => { const [x, y, z] = fn(i / nu, j / nv); return [x, y, -z]; };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = P(i, j), b = P(i + 1, j), c = P(i, j + 1), d = P(i + 1, j + 1); pos.push(...a, ...b, ...c, ...b, ...d, ...c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); K.worldUV(g, 2.4, 2.4);
  return mesh(g, m);
}
const roughN = (a, b, s = 1) => (vn(a * s, b * s) - 0.5);
function buildRoom(G) {
  const XL = -7.2, XR = 7.2, Z0 = -6, Z1 = 14, ZB = 14.2;
  const flat = (x0, x1, y0, y1, z, m, uv) => G.add(box(x0, x1, y0, y1, z, z + 0.05, m, { uv: uv ?? [3, 3] }));
  // floor boards, laid along z; ceiling boards
  G.add(box(XL - 0.3, XR + 0.3, -0.1, 0, Z0, Z1 + 1, MT.floor, { uv: [4, 5] }));
  G.add(box(XL - 0.3, XR + 0.3, CEIL, CEIL + 0.1, Z0, Z1 + 1, MT.rock, { uv: [4, 5] }));
  // side walls: plank, with a post every 3.4 and a rail at waist height
  for (const sg of [-1, 1]) {
    const x = sg * 7.2; G.add(box(sg > 0 ? x : x - 0.1, sg > 0 ? x + 0.1 : x, 0, CEIL, Z0, Z1 + 1, MT.rock, { uv: [5, 3] }));
    const xi = sg > 0 ? x - 0.18 : x + 0.18;
    for (let z = Z0 + 0.5; z < Z1; z += 3.4) G.add(box(xi - 0.18, xi + 0.18, 0, CEIL, z - 0.18, z + 0.18, MT.beam, { uv: [1, 2] }));
    G.add(box(xi - 0.1, xi + 0.1, 1.5, 1.65, Z0, Z1, MT.beam, { uv: [6, 1] }));
    G.add(box(xi - 0.1, xi + 0.1, CEIL - 0.3, CEIL - 0.15, Z0, Z1, MT.beam, { uv: [6, 1] }));
  }
  // ceiling joists across the room, and a ridge beam
  for (let z = Z0 + 0.5; z < Z1; z += 1.9) G.add(box(-7.2, 7.2, CEIL - 0.3, CEIL, z - 0.14, z + 0.14, MT.beam, { uv: [6, 1] }));
  G.add(box(-0.18, 0.18, CEIL - 0.5, CEIL - 0.3, Z0, Z1, MT.beam, { uv: [8, 1] }));
  // the back wall at z 14.2 with a doorway (x -1.3..1.3, y 0..2.5) cut through it
  G.add(box(-7.3, -1.45, 0, CEIL, ZB, ZB + 0.15, MT.rock, { uv: [4, 3] })); G.add(box(1.45, 7.3, 0, CEIL, ZB, ZB + 0.15, MT.rock, { uv: [4, 3] })); G.add(box(-1.5, 1.5, 2.85, CEIL, ZB, ZB + 0.15, MT.rock, { uv: [2, 2] }));
  for (const x of [-3.6, 3.6]) G.add(box(x - 0.18, x + 0.18, 0, CEIL, ZB - 0.2, ZB, MT.beam, { uv: [1, 2] }));
  G.add(box(-7.3, 7.3, 1.5, 1.65, ZB - 0.1, ZB, MT.beam, { uv: [8, 1] }));
  // the doorway: timber frame; behind it a plank passage running away into black, its far end a speck of lamp
  G.add(box(-1.45, -1.2, 0, 2.7, ZB - 0.3, ZB - 0.05, MT.beam, { uv: [1, 1] })); G.add(box(1.2, 1.45, 0, 2.7, ZB - 0.3, ZB - 0.05, MT.beam, { uv: [1, 1] })); G.add(box(-1.5, 1.5, 2.7, 2.95, ZB - 0.3, ZB - 0.05, MT.beam, { uv: [1, 1] }));
  G.add(box(-1.2, 1.2, 0, 2.7, ZB + 0.6, ZB + 0.62, MT.dark));
  G.add(box(-1.2, 1.2, -0.05, 0.02, ZB - 0.1, ZB + 12, MT.floor, { uv: [2, 2] }));
  for (const sg of [-1, 1]) G.add(box(sg > 0 ? 1.2 : -1.3, sg > 0 ? 1.3 : -1.2, 0, 2.7, ZB + 0.1, ZB + 12, MT.rock, { uv: [2, 2] }));
  G.add(box(-1.3, 1.3, 2.7, 2.9, ZB + 0.1, ZB + 12, MT.rock, { uv: [2, 2] }));
  { const s = mesh(new THREE.SphereGeometry(0.08, 6, 4), MT.lamp, false); s.position.copy(V(0.5, 1.2, ZB + 9)); G.add(s); }
  // a low stool and a crate by the table, so the table's size has something to be measured against
  G.add(box(-6.7, -6.2, 0, 0.55, 4.9, 5.4, MT.plank, { uv: [1, 1] }));
  G.add(box(6.2, 6.9, 0, 0.9, 2.0, 2.7, MT.plank, { uv: [1, 1] })); G.add(box(6.2, 6.9, 0.9, 0.96, 2.0, 2.7, MT.beam, { uv: [1, 1] }));
}
function buildTable(G) {
  // a long trestle table: top boards, two trestles, a plank bench along the front
  G.add(box(TB.x0 - 0.2, TB.x1 + 0.2, 0.82, 0.93, TB.z0 - 0.15, TB.z1 + 0.15, MT.plank, { uv: [1.2, 1.2] }));
  for (const x of [-4.6, 0, 4.6]) { for (const z of [TB.z0 + 0.1, TB.z1 - 0.1]) G.add(box(x - 0.1, x + 0.1, 0, 0.82, z - 0.08, z + 0.08, MT.beam, { uv: [1, 1] })); G.add(box(x - 0.07, x + 0.07, 0.3, 0.38, TB.z0 + 0.1, TB.z1 - 0.1, MT.beam)); }
  // the board the town stands on, and its lanes
  G.add(box(TB.x0, TB.x1, 0.93, TB.y, TB.z0, TB.z1, MT.board, { uv: [1, 1] }));
}
function houseGeo(w, d, h) {
  const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); return g;
}
const winMats = [];
function buildTown(G, anim) {
  const y = TB.y;
  const lanes = [[-5.6, 5.5, -1.7, 0.2], [-5.6, 4.1, -1.7, 0.16], [2.2, 4.9, 5.6, 0.16], [-4.9, 3.5, -4.9, 8], [-3.2, 3.5, -3.2, 8], [-1.5, 3.5, -1.5, 8]];
  // lanes as thin cobbled strips (x0, z, x1, width) or vertical ones (x, z0, x, z1)
  const strip = (x0, z0, x1, z1, w) => { const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), m = mesh(new THREE.BoxGeometry(L, 0.012, w), MT.street, false); m.position.copy(V((x0 + x1) / 2, y + 0.006, (z0 + z1) / 2)); m.rotation.y = Math.atan2(dz, dx); m.receiveShadow = true; G.add(m); };
  strip(-5.7, 4.95, -1.6, 4.95, 0.22); strip(-5.7, 5.85, -1.6, 5.85, 0.22); strip(2.2, 4.95, 5.7, 4.95, 0.22); strip(2.2, 5.9, 5.7, 5.9, 0.22);
  for (const x of [-4.8, -3.4, -2.2]) strip(x, 3.5, x, 6.7, 0.2); for (const x of [3.0, 4.2]) strip(x, 3.5, x, 6.8, 0.2);
  const lit = [];
  HOUSES.forEach((hs, i) => {
    const g = new THREE.Group(); g.position.copy(V(hs.x, y, hs.z)); G.add(g);
    const wallM = i % 3 === 0 ? MT.wall2 : MT.wall;
    g.add(mesh(houseGeo(hs.w, hs.d, hs.h), wallM));
    // gable roof: an extruded triangle running along x
    const sh = new THREE.Shape(); sh.moveTo(-hs.d / 2 - 0.04, 0); sh.lineTo(hs.d / 2 + 0.04, 0); sh.lineTo(0, hs.w * 0.3 + 0.1); sh.closePath();
    const rg = new THREE.ExtrudeGeometry(sh, { depth: hs.w + 0.1, bevelEnabled: false }); rg.translate(0, 0, -(hs.w + 0.1) / 2); rg.rotateY(Math.PI / 2);
    const roof = mesh(rg, i % 2 ? MT.roof : MT.roof2); roof.position.y = hs.h; g.add(roof);
    // windows on the face toward us (-z): an emissive material per house so it can go dark and light again
    const wm = MT.lamp.clone(); wm.userData = { band: PAL.band('lamp') }; winMats.push(wm);
    const cols = Math.max(1, Math.round(hs.w / 0.17)), rows = hs.h > 0.55 ? 2 : 1;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const wx = (c - (cols - 1) / 2) * (hs.w / cols), wy = hs.h * (rows === 2 ? 0.3 + 0.4 * r : 0.55);
      const wn = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.13, 0.02), wm); wn.position.set(wx, wy, hs.d / 2 + 0.005); wn.userData.win = true; g.add(wn);
    }
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.13, 0.02), MT.dark); door.position.set(0.0, 0.065, -hs.d / 2 - 0.005); g.add(door);
    lit.push({ hs, wm, on: hs.lit, i });
    if (hs.lit && i % 3 === 0) { const pl = new THREE.PointLight(0xffc060, 0.5, 1.5, 1.6); pl.position.set(0, hs.h * 0.55, hs.d / 2 + 0.2); g.add(pl); lit[lit.length - 1].pl = pl; }
  });
  anim.push((t) => lit.forEach((l) => { const on = l.hs.lit && h2(Math.floor(t / (4 + (l.i % 5))), l.i) > 0.12; l.wm.emissive = on ? new THREE.Color('#ffd070') : new THREE.Color('#000000'); l.wm.color.set(on ? '#ffe0a0' : '#3a2008'); if (l.pl) l.pl.intensity = on ? 0.5 : 0; }));
  // the church in the left district and its spire; a mill at the right with a chimney
  { const g = new THREE.Group(); g.position.copy(V(-3.9, y, 5.4)); G.add(g);
    g.add(mesh(houseGeo(0.7, 1.0, 0.55), MT.wall)); const tw = mesh(houseGeo(0.34, 0.34, 1.35), MT.wall); tw.position.set(0, 0, 0.3); g.add(tw);
    const sp = mesh(new THREE.ConeGeometry(0.26, 0.6, 4), MT.roof); sp.position.set(0, 1.35 + 0.3, 0.3); sp.rotation.y = Math.PI / 4; g.add(sp);
    const cl = new THREE.Mesh(new THREE.CircleGeometry(0.1, 12), MT.lamp); cl.position.set(0, 1.05, 0.3 - 0.175); cl.rotation.y = Math.PI; g.add(cl);
    const ar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.02), MT.lamp); ar.position.set(0.0, 0.5, 0.3 - 0.18); g.add(ar); }
  { const g = new THREE.Group(); g.position.copy(V(4.2, y, 7.3)); G.add(g);
    g.add(mesh(houseGeo(1.0, 0.7, 0.55), MT.wall2)); const ch = mesh(new THREE.CylinderGeometry(0.1, 0.13, 1.1, 8), MT.wall2); ch.position.set(0.3, 0.55, 0.0); g.add(ch);
    const pl = new THREE.PointLight(0xffb040, 0.7, 1.6, 1.5); pl.position.set(-0.2, 0.3, -0.5); g.add(pl);
    const puffs = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), MT.smoke); G.add(m); return m; });
    anim.push((t) => puffs.forEach((m, k) => { const ph = (t / 9 + k / 4) % 1; m.position.copy(V(4.5 + ph * 0.5 + 0.05 * Math.sin(ph * 7 + k), y + 1.2 + ph * 1.0, 7.3)); m.scale.setScalar(Math.max(0.01, Math.sin(ph * Math.PI) * (0.5 + ph))); })); }
}
function buildHill(G) {
  const y = TB.y;
  // a rounded mound: rings from the board edge up to the crown
  const mound = surf(28, 12, (u, v) => { const a = u * TAU, t = v, rr = Math.cos(t * Math.PI / 2), hh = Math.sin(t * Math.PI / 2); return [HILL.x + HILL.rx * rr * Math.cos(a) * (1 + 0.12 * roughN(a * 3, t * 4, 1)), y + HILL.h * hh * (1 + 0.1 * roughN(a * 2, t * 3, 1.5)), HILL.z + HILL.rz * rr * Math.sin(a) * (1 + 0.12 * roughN(a * 3 + 4, t * 4, 1))]; }, MT.hill);
  G.add(mound);
  for (const sg of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.34), MT.dark); p.position.copy(V(sg * (HILL.rx - 0.04), y + 0.16, OV.cz + OV.rz)); G.add(p); }
}
function buildRail(G, anim) {
  const y = TB.y, pt = (th, dr = 0) => [OV.cx + (OV.rx + dr) * Math.cos(th), OV.cz + (OV.rz + dr * 0.35) * Math.sin(th)];
  const N = 120, ties = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.015, 0.2), MT.beam, N), o = new THREE.Object3D();
  for (let k = 0; k < N; k++) { const th = (k / N) * TAU, p = pt(th), q = pt(th + 0.01); o.position.copy(V(p[0], y + 0.008, p[1])); o.rotation.set(0, Math.atan2(q[1] - p[1], q[0] - p[0]), 0); o.updateMatrix(); ties.setMatrixAt(k, o.matrix); }
  G.add(ties);
  for (const dr of [-0.07, 0.07]) { const pts = []; for (let k = 0; k <= 160; k++) { const p = pt((k / 160) * TAU, dr); pts.push(V(p[0], y + 0.022, p[1])); } G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 240, 0.016, 4, true), MT.rail)); }
  // the train: a loco and three cars, one tiny head lamp
  const cars = [0, 1, 2, 3].map((i) => { const gr = new THREE.Group(); G.add(gr); const w = i === 0 ? 0.3 : 0.28; gr.add(mesh(new THREE.BoxGeometry(w, 0.15, 0.13), i === 0 ? MT.engine : MT.wall2)).position.y = 0.1; if (i === 0) { const st = mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.12, 6), MT.coal); st.position.set(0.1, 0.23, 0); gr.add(st); const hl = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 4), MT.lamp); hl.position.set(0.16, 0.12, 0); gr.add(hl); const l = new THREE.PointLight(0xffc060, 0.5, 1.4, 1.6); l.position.set(0.28, 0.15, 0); gr.add(l); } return gr; });
  anim.push((t) => cars.forEach((gr, i) => { const th = (t / 50) * TAU * -1 + Math.PI * 0.5 - i * 0.065, p = pt(th), q = pt(th - 0.01); gr.position.copy(V(p[0], y + 0.03, p[1])); gr.scale.setScalar(1.7); gr.rotation.y = Math.atan2(q[1] - p[1], q[0] - p[0]); }));
}
function buildHeroes(G, anim, TG) {
  const y = TB.y;
  // hero 1: a great glass bell jar over the left district, brass rim and ribs: the town kept alive under glass
  // the glass is implied: brass ribs and latitude rings with a few lit panes, so the town shows through
  for (const f of [0.35, 0.7]) { const rr = mesh(new THREE.TorusGeometry(Math.cos(f * Math.PI / 2), 0.015, 4, 40), MT.brass); rr.rotation.x = Math.PI / 2; rr.scale.set(3.0, 2.0, 1); rr.position.copy(V(-3.6, y + 2.0 * Math.sin(f * Math.PI / 2), 5.4)); TG.add(rr); }
  const rim = mesh(new THREE.TorusGeometry(1, 0.03, 6, 40), MT.brass); rim.rotation.x = Math.PI / 2; rim.scale.set(3.0, 2.0, 1); rim.position.copy(V(-3.6, y + 0.03, 5.4)); TG.add(rim);
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI, pts = []; for (let q = 0; q <= 14; q++) { const th = q / 14 * Math.PI; pts.push(V(-3.6 + 3.0 * Math.cos(th) * Math.cos(a), y + 2.0 * Math.sin(th), 5.4 + 2.0 * Math.cos(th) * Math.sin(a))); } TG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.02, 4, false), MT.brass)); }
  const knob = mesh(new THREE.SphereGeometry(0.1, 8, 6), MT.brass); knob.position.copy(V(-3.6, y + 2.05, 5.4)); TG.add(knob);
  // hero 2: a giant brass-rimmed enamel clock set in the right rock wall on a marble plinth; its hands sweep (the scheduler's tick)
  const cx = 6.75, cy = 2.1, cz = 8.2, face = new THREE.Group(); face.position.copy(V(cx, cy, cz)); face.rotation.y = -Math.PI / 2; G.add(face);
  const disc = mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.1, 32), MT.enamel, false); disc.rotation.x = Math.PI / 2; face.add(disc);
  const ring = mesh(new THREE.TorusGeometry(1.28, 0.1, 8, 40), MT.brass); ring.position.z = 0.04; face.add(ring);
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, t = new THREE.Mesh(new THREE.BoxGeometry(0.08, k % 3 ? 0.18 : 0.3, 0.04), MT.dark); t.position.set(1.0 * Math.sin(a), 1.0 * Math.cos(a), 0.08); t.rotation.z = -a; face.add(t); }
  const hh = new THREE.Group(); hh.position.z = 0.12; face.add(hh); const mh = new THREE.Group(); mh.position.z = 0.13; face.add(mh);
  const hb = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.6, 0.03), MT.dark); hb.position.y = 0.3; hh.add(hb);
  const mb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 0.03), MT.dark); mb.position.y = 0.47; mh.add(mb);
  const pl = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.4, 2.0), MT.marble); pl.position.copy(V(cx - 0.5, 0.2, cz)); G.add(pl);
  const gl = new THREE.PointLight(0xffd890, 2.5, 3, 2); gl.position.copy(V(cx - 1.2, cy, cz)); G.add(gl);
  anim.push((t) => { mh.rotation.z = -t * 0.35; hh.rotation.z = -t * 0.03 + 1; });
  // a woven runner along the table's front edge
  TG.add(box(-5.8, 5.8, 0.93, 0.96, TB.z0 - 0.1, TB.z0 + 0.25, MT.runner, { uv: [8, 1] }));
}
function buildLamps(G, anim, scene) {
  const out = [];
  for (const [x, z, I] of [[-3.1 * TBW, 5.2, 85], [3.3 * TBW, 5.9, 75], [-4.6, 1.4, 40]]) {
    const y = z < 3 ? 3.4 : 4.2;
    G.add(box(x - 0.01, x + 0.01, y, CEIL - 0.1, z - 0.01, z + 0.01, MT.iron));                        // the chain
    const base = mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.1, 8), MT.lampMetal); base.position.copy(V(x, y - 0.06, z)); G.add(base);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), MT.lamp); gl.position.copy(V(x, y + 0.08, z)); gl.castShadow = false; G.add(gl);
    const L = new THREE.PointLight(0xffd8a0, I, 9, 2); L.position.copy(V(x, y + 0.08, z)); L.castShadow = out.length < 2; L.shadow.mapSize.set(512, 512); L.shadow.bias = -0.003; L.shadow.normalBias = 0.05; L.shadow.camera.near = 0.15; G.add(L); out.push([L, I]);
  }
  anim.push((t) => out.forEach(([L, I], k) => { L.intensity = I * (1 + 0.05 * Math.sin(t * 1.9 + k * 2) + 0.03 * Math.sin(t * 4.7 + k)); }));
}
function buildFigure(G, anim) {
  // abstract blend: glowing tokens run along trace lines on the board between houses (messages passing)
  const y = TB.y, tr = [[-5.4, 4.95, -1.7, 4.95], [-5.4, 5.85, -1.7, 5.85], [2.3, 4.95, 5.6, 4.95], [2.3, 5.9, 5.6, 5.9], [-4.8, 3.6, -4.8, 6.6], [-3.4, 3.6, -3.4, 6.6], [3.0, 3.6, 3.0, 6.7], [4.2, 3.6, 4.2, 6.7]];
  const toks = [];
  tr.forEach(([x0, z0, x1, z1], i) => {
    const L = Math.hypot(x1 - x0, z1 - z0), tm = mesh(new THREE.BoxGeometry(L, 0.006, 0.022), MT.trace, false); tm.position.copy(V((x0 + x1) / 2, y + 0.016, (z0 + z1) / 2)); tm.rotation.y = Math.atan2(z1 - z0, x1 - x0); G.add(tm);
    for (let k = 0; k < 2; k++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.07), MT.lamp); G.add(tk); toks.push([tk, x0, z0, x1, z1, i, k]); }
  });
  anim.push((t) => toks.forEach(([tk, x0, z0, x1, z1, i, k]) => { const ph = (t / (9 + (i % 3) * 2) + k * 0.5 + i * 0.17) % 1; tk.position.copy(V(x0 + (x1 - x0) * ph, y + 0.045, z0 + (z1 - z0) * ph)); }));
}
// ---- the titles (round 15): the layer's name in the room, one group per variant ----------------------------------------
const TITLE_TEXT = 'MINIX 3 userspace';
function canvasGrey(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = Math.max(0, Math.min(255, Math.round(fn(x, y) * 255))), p = (y * w + x) * 4; img.data[p] = img.data[p + 1] = img.data[p + 2] = q; img.data[p + 3] = 255; }
  g.putImageData(img, 0, 0);
  const tx = new THREE.CanvasTexture(c); tx.magFilter = tx.minFilter = THREE.NearestFilter; tx.generateMipmaps = false; tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}
// a plane facing the camera (-z), its texture across it
const facePlane = (x0, x1, y0, y1, z, m) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), m); p.position.copy(V((x0 + x1) / 2, (y0 + y1) / 2, z)); p.receiveShadow = true; return p; };
// round 17: a sign face from a lettering-kit mask, one texel per font pixel (about one screen pixel in the picked shot),
// centred on a w x h ground: pale letters with the signwriter's dark drop shade below and right of each stroke. Grey,
// multiplied by the material colour. Throws if the name does not fit the board.
function maskTex(m, w, h, { bg = 0.2, ink = 1, shade = 0.06, grain = 0.05, weave = false } = {}) {
  if (m.w + 4 > w || m.h + 3 > h) throw new Error(`me-minix-user/z5-3t: a ${m.w}x${m.h} name does not fit a ${w}x${h} board`);
  const x0 = Math.floor((w - m.w) / 2), y0 = Math.floor((h - m.h) / 2);
  const on = (x, y) => { x -= x0; y -= y0; return x >= 0 && y >= 0 && x < m.w && y < m.h && m.bits[y * m.w + x] === 1; };
  return canvasGrey(w, h, (x, y) => {
    if (on(x, y)) return ink;
    if (on(x - 1, y - 1) || on(x, y - 1)) return shade;
    const base = weave ? bg * (((x + y) & 1) ? 0.9 : 1.08) : bg;
    return base * (1 + (h2(x >> 2, y) - 0.5) * grain * 2);
  });
}
// a moulded frame round a board face: four battens standing proud of it
function frame(g, x0, x1, y0, y1, z, t, m) {
  g.add(box(x0 - t, x1 + t, y1, y1 + t, z - 0.04, z + 0.01, m)); g.add(box(x0 - t, x1 + t, y0 - t, y0, z - 0.04, z + 0.01, m));
  g.add(box(x0 - t, x0, y0, y1, z - 0.04, z + 0.01, m)); g.add(box(x1, x1 + t, y0, y1, z - 0.04, z + 0.01, m));
}
// a small shaded sign lamp: a brass hood on an arm out from the sign, a warm light just under it (no shadows)
function signLamp(g, x, y, z, zArm, I, D) {
  g.add(box(x - 0.015, x + 0.015, y + 0.02, y + 0.05, zArm, z, MT.lampMetal));
  g.add(box(x - 0.11, x + 0.11, y - 0.02, y + 0.05, z - 0.06, z + 0.06, MT.lampMetal));
  g.add(box(x - 0.09, x + 0.09, y - 0.035, y - 0.02, z - 0.04, z + 0.04, MT.lamp));
  const L = new THREE.PointLight(0xffd8a0, I, D, 2); L.position.copy(V(x, y - 0.08, z)); g.add(L);
}
// the name split for two-line signs: the system's name on top, the rest below (cased text in, MINIX stays in capitals)
const twoLines = (text) => { const w = text.split(' '); return [w.slice(0, 2).join(' '), w.slice(2).join(' ')]; };
const TITLES = [
  { id: 'T1', name: 'Layout nameboard on the table front', rec: true, designed: 'as',
    how: 'Round 17: a dark fascia board in a moulded frame along the front edge of the table, the name signwritten in pale paint in the game\u2019s title face with a dark drop shade, lit by two little brass sign lamps on arms, the way exhibition model railways carry their name.',
    why: 'It belongs to the miniature town itself, sits square to the camera at the nearest point of the room, so its letters are the biggest and clearest of all, its own lamps keep them even and readable in the dark room, and it leaves the door and the town untouched.',
    build: (g, text) => {
      const x0 = -2.7, x1 = 2.7, y0 = 0.5, y1 = 0.93, z = TB.z0 - 0.17;
      const m = mat(PAL.band('wood'), '#f0c070', { map: maskTex(TK.mask(text, { font: 'nullion' }), 192, 15, { bg: 0.18 }) });
      g.add(box(x0 - 0.05, x1 + 0.05, y0 - 0.03, y1, z + 0.005, z + 0.06, MT.beam));        // the board's backing, screwed to the table edge
      g.add(facePlane(x0, x1, y0, y1, z, m)); frame(g, x0, x1, y0, y1, z, 0.045, MT.brass);
      for (const x of [-2.4, 2.4]) signLamp(g, x, y1 + 0.12, z - 0.2, z, 1.8, 2.6);
    } },
  { id: 'T2', name: 'Painted banner from the ceiling', designed: 'upper',
    how: 'Round 17: a painted cloth banner in two lines of the game\u2019s title face, on a wooden batten hung on two cords from a ceiling joist above the far end of the table, lit from the front by a lamp on the joist, like a village fete banner.',
    build: (g, text) => {
      const lines = twoLines(text), mk = TK.lines(lines, { font: 'nullion', gap: 1 }, 3);
      const PX = 14, w = mk.w + 12, h = mk.h + 6, cx = 0, x0 = cx - w / PX / 2, x1 = cx + w / PX / 2, y1 = 4.3, y0 = y1 - h / PX, z = 9.75;
      const m = mat(PAL.band('wood'), '#e8b868', { map: maskTex(mk, w, h, { bg: 0.22, weave: true }) });
      g.add(facePlane(x0, x1, y0, y1, z, m));
      g.add(box(x0 - 0.15, x1 + 0.15, y1, y1 + 0.08, z - 0.02, z + 0.06, MT.beam)); g.add(box(x0 - 0.05, x1 + 0.05, y0 - 0.06, y0, z - 0.02, z + 0.04, MT.beam));
      for (const x of [x0 + 0.3, x1 - 0.3]) g.add(box(x - 0.012, x + 0.012, y1 + 0.08, CEIL - 0.3, z + 0.01, z + 0.03, MT.iron));
      g.add(box(-0.02, 0.02, y1 + 0.5, CEIL - 0.3, z - 1.2, z - 1.16, MT.iron));                      // the banner lamp's drop from the joist
      signLamp(g, 0, y1 + 0.45, z - 1.18, z - 1.18, 6, 4);
    } },
  { id: 'T4', name: 'Hanging sign on a wall bracket', designed: 'upper',
    how: 'Round 17: a wooden shop sign in a moulded frame, two lines of the game\u2019s title face in pale paint, hung from an iron bracket that sticks out of the left wall over the far end of the table, with a small lamp on the bracket arm, like an inn sign.',
    build: (g, text) => {
      const mk = TK.lines(twoLines(text), { font: 'nullion', gap: 1 }, 3);
      const PX = 17.7, w = mk.w + 8, h = mk.h + 6, x0 = -6.9, x1 = x0 + w / PX, y1 = 3.9, y0 = y1 - h / PX, z = 7.6, xb = -7.0;
      const m = mat(PAL.band('wood'), '#f0c070', { map: maskTex(mk, w, h, { bg: 0.2 }) });
      g.add(box(x0 - 0.05, x1 + 0.05, y0 - 0.05, y1 + 0.05, z + 0.005, z + 0.09, MT.beam));
      g.add(facePlane(x0, x1, y0, y1, z, m)); frame(g, x0, x1, y0, y1, z, 0.06, MT.beam);
      g.add(box(xb, x1 + 0.25, y1 + 0.3, y1 + 0.4, z, z + 0.08, MT.iron));                     // the bracket arm
      g.add(box(xb, xb + 0.08, y1 - 0.3, y1 + 0.4, z, z + 0.08, MT.iron));                        // its foot on the wall
      { const n = 8, pts = []; for (let k = 0; k <= n; k++) { const u = k / n; pts.push(V(xb + 0.04 + u * 0.9, y1 - 0.3 + u * 0.62, z + 0.04)); } g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.02, 4, false), MT.iron)); }
      for (const x of [x0 + 0.35, x1 - 0.35]) g.add(box(x - 0.03, x + 0.03, y1 + 0.05, y1 + 0.3, z + 0.02, z + 0.06, MT.iron));   // the two hangers
      signLamp(g, (x0 + x1) / 2, y1 + 0.32, z - 0.55, z, 3, 3);                                     // a lamp on the arm, out over the sign
    } },
];
const TITLE_REC = TITLES.find((v) => v.rec).id;
function buildTitles(G) { return TITLES.map((v) => { const g = new THREE.Group(); g.visible = false; G.add(g); v.build(g, TK.cased('me-minix-user', TITLE_TEXT, v.designed)); return [v.id, g]; }); }
const worlds = new Map();
TK.onCase('me-minix-user', () => worlds.clear());   // round 17: the owner's letter case rebuilds the worlds
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildRoom(G); const TG = new THREE.Group(); TG.scale.set(TBW, 1, 1); G.add(TG);   // Z4: the table, town, hill, rails and bell jar share one narrower frame
  buildTable(TG); buildTown(TG, anim); buildHill(TG); buildRail(TG, anim); buildLamps(G, anim, scene); buildFigure(TG, anim); buildHeroes(G, anim, TG);
  // the town's glow on the rock: warm lights close under the vault and along both walls (no shadows), so the room steps up out of the dark
  for (const [x, y, z, I, D] of [[-5.2, 3.4, 5.0, 1.5, 5], [5.2, 3.4, 5.4, 1.5, 5], [-6.0, 1.3, 1.0, 1, 4], [6.0, 1.3, 1.2, 1, 4], [2.6, 1.6, 0.6, 6, 4.5]]) { const L = new THREE.PointLight(0xffb860, I, D, 1.3); L.position.copy(V(x, y, z)); G.add(L); }
  // the tunnel beyond the door is lit from far down it: a pale haze and a glow on the sill
  { const L = new THREE.PointLight(0xffc870, 6, 7, 1.4); L.position.copy(V(0, 1.6, 15.5)); G.add(L); }
  scene.add(new THREE.HemisphereLight(0xffd8a0, 0x3a1c04, 0.1));
  scene.add(new THREE.AmbientLight(0xffffff, 0.06));
  scene.fog = new THREE.Fog(0x1a0c02, 18, 40);
  const titleGroups = buildTitles(G);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.1, far: 60 });
  return { scene, cam, titleGroups, update: (t) => { for (const a of anim) a(t); } };
}
const DEF = { vx: 150, vy: 64, f: 128, eye: 1.5, ex: 0, ez: -1.5 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  const cur = window.SP_TITLE?.['me-minix-user'] ?? TITLE_REC;
  if (!TITLES.some((v) => v.id === cur)) throw new Error(`me-minix-user/z5-3t: no title variant ${cur}`);
  for (const [id, g] of w.titleGroups) g.visible = id === cur;
  w.update(fl.motion !== false ? t : 0);
  if (window.SP_MODE === 'props') P3.furnish('me-minix-user/z5-3t', w.scene, w.cam, fl.motion !== false ? t : 0, { K, PAL, R }); // the props page: its critters (props3t/me-minix-user.critters.js)
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.13, grain: 0.012, edge: 0.45, crease: 0.2, ao: 0.4 });
}
SCENES['me-minix-user/z5-3t'] = {
  name: 'Table town, lamp-lit (Z5)',
  title: 'MINIX user: a whole small town on a table, seen from high up, in a lit wooden room (three.js)',
  card: 'Z5 (round 12; owner: "great, solid, just make it less overexposed and more properly lit"): Z4 with the same framing and town, relit: the hemisphere fill, ambient light and the six soft wall fills are cut to about a fifth, the clock\u2019s own light is a small short glow, the clock face is a darker enamel, and the two lamps over the table fall off steeply (decay 2) and both cast shadows, so roofs facing them are lit, house sides and lanes fall into shadow and the walls step back into dark amber; a low warm light by the floor keeps the props readable. Z4 = Z with the table made 22% narrower (owner: "make the table a bit less wide so the camera can get closer up and visual fidelity thus improves of the town"): table, board, houses, hill, rail loop, bell jar and runner share one narrower frame, the lamps follow, and the camera sits nearer so the town fills more of the picture. Z = Y with the rock gone and the camera lifted. The room is timber: plank walls with posts and a rail, joists and a ridge beam overhead, a boarded floor, a plank-lined passage behind the back door; no rock, no glow-veins in the walls, no seep puddle. The camera looks down on the miniature from about three times the table height, so the whole board (two districts, the hill, the railway loop, the church, the mill, tokens on the traces) lies open like a map and the room around it (a stool, a crate, the door, the clock on the wall) tells you how small it is. Same town, trains, tokens and lamps as Y; the lamps now hang from the high ceiling. Sound: wood, brass, glass, tiny iron rails \u00b7 small \u00b7 the toy trains circle the loop continuously, tokens run along the traces (9 to 13 s each), windows go dark and light again every 4 to 8 s, the clock\u2019s minute hand sweeps (about 18 s a turn), the lamps flicker faintly. Round 15, titles: the layer\u2019s name was added in four variants (a nameboard on the table front, a banner from the ceiling, a stitched cloth on the board, a hanging sign on a wall bracket); the recommended nameboard is shown by default. Round 17, titles: the letters are now in the game\u2019s title face with a drop shade, the boards have frames and their own small lamps, the stitched runner was dropped, and the letter case can be changed.',
  titles: TITLES.map(({ build, designed, ...v }) => v), titleCase: true,
  layer: 'me-minix-user', mode: 'amber', customPal: null,
  s2: { default: 0.88, lamp: 0.97 },
  ramps: R,
  takes: [
    { id: 'Z8', name: 'Lamps model the town', area: 'light', refs: ['r6', 'r5', 'r4'],
      seen: 'Rembrandt\u2019s student (r6) sits in one candle\u2019s light: lit planes face the flame, everything turned away drops to near black; Piranesi (r5) builds space out of dark against light; the salt-mine chandelier (r4) lights the room only near it.',
      rule: 'Two hung lamps are the light: roofs and fronts facing them are lit, sides and lanes in shadow, walls and the clock in the dark steps; no fill lifts everything.',
      apply: 'Fill, ambient and wall fills cut to about a fifth, lamp decay 2 with shadows from both table lamps, the clock light shrunk, the enamel face darkened, one low warm light near the floor for the props.' },
    { id: 'N1', name: 'A narrower table', area: 'form', refs: ['r1', 'r2', 'r5'],
      seen: 'Model-village photographs (r1, r2) fill the frame with the layout; a table only as wide as the town leaves no dead margin.',
      rule: 'The board is as wide as the camera can show at a size where houses read.',
      apply: 'One group holds table, board, town, hill, rails, bell jar and runner at 78% width; lamps over it follow.' },
    { id: 'N2', name: 'Camera closer', area: 'camera', refs: ['r1', 'r5'],
      seen: 'Close model shots show windows and roof tiles.',
      rule: 'Bring the eye in until the town fills the width.',
      apply: 'Eye 4.3, 0.8 behind the table front instead of 3.5, so each house is larger in pixels.' },
    { id: 'Z1', name: 'A timber room', area: 'form', refs: ['r4', 'r8', 'r6'],
      seen: 'Timber cribbing (r4) and weathered boards (r8): wood laid in simple runs, posts and rails; Rembrandt (r6) keeps a plain room dark around one lit thing.',
      rule: 'Every wall, floor and ceiling is boards; no rock anywhere.',
      apply: 'Plank-textured slabs, posts every 3.4, a waist rail, joists and a ridge beam, a plank-lined passage behind the door.' },
    { id: 'Z2', name: 'High over the board', area: 'camera', refs: ['r1', 'r2', 'r5'],
      seen: 'Model-village photographs (r1, r2) are taken from above so the whole layout reads; Piranesi (r5) lifts the eye to show the size of a room.',
      rule: 'The camera sits high and looks down; the town is a map and the room is its scale.',
      apply: 'Eye 5 to 6 above the floor, vanishing row near the top of the frame; the ceiling lifted to 6.4 so the camera is inside the room.' },
    { id: 'Z3', name: 'Scale from furniture', area: 'scale', refs: ['r1', 'r4', 'r9'],
      seen: 'A model reads small next to a hand, a bench or a door (r1, r4).',
      rule: 'Put real-size things beside the table: stool, crate, door, wall clock.',
      apply: 'A stool and a crate by the table, the 2.7-high doorway and the great clock on the right wall in the frame.' },
    { id: 'Z4', name: 'Four ambers, light from above and from the town', area: 'light', refs: ['r6', 'r9', 'r2'],
      seen: 'A single lamp and the windows below it (r6, r9).',
      rule: 'Three hung lamps and the houses\u2019 own windows do the lighting; the room stays dark amber.',
      apply: 'Hung lamps at 3.4 to 4.2 with stronger lights, short window lights, six soft fills along the walls.' },
    { id: 'Z5', name: 'The town runs', area: 'motion', refs: ['r1', 'r2', 'r9'],
      seen: 'A model village is alive when something moves.',
      rule: 'Train, tokens, windows, smoke, lamp breath: as Y.',
      apply: 'Unchanged animation from Y.' },
    { id: 'Z6', name: 'Plank on plank', area: 'texture', refs: ['r8', 'r4'],
      seen: 'Weathered boards (r8) and timber cribbing (r4): one board texture, laid in different directions.',
      rule: 'One calm board texture for floor, walls, ceiling and table; direction and tint tell them apart.',
      apply: 'A single plank canvas texture at different repeats on every surface; posts and rails in a darker tint.' },
    { id: 'Z7', name: 'Four ambers, wood only', area: 'palette', refs: ['r6', 'r9'],
      seen: 'A candle-lit room in one brown family (r6); pixel town at dusk (r9).',
      rule: 'The layer\u2019s four ambers; wood on the two dark steps, windows and lamps on the top step.',
      apply: 'Amber mode; wood bands dark, lamp band bright.' },
  ],
  thumbs: [
    { label: 'close over the table: the narrower town fills the frame', eye: 4.3, vy: 4, f: 150, ez: -0.8, fl: [140, 168, 8, 292], pp: 62 },
    { label: 'a little higher and back', eye: 5.0, vy: 4, f: 150, ez: -1.8, fl: [140, 168, 8, 292], pp: 62 },
    { label: 'closer still, the church side', ex: -1.2, eye: 3.8, vy: 4, f: 165, ez: 0.2, fl: [140, 168, 8, 292], pp: 62 },
    { label: 'from a corner, looking down the table', ex: -3.0, eye: 4.6, vy: 14, f: 150, ez: -0.6, fl: [140, 168, 8, 292], pp: 62 },
    { label: 'over the right district and the mill', ex: 2.6, ez: 1.6, vy: 0, f: 230, eye: 4.0, fl: [140, 168, 8, 292], pp: 62 },
    { label: 'wide: the room and the table', ez: -4.0, vy: 30, f: 100, eye: 4.2, fl: [140, 168, 8, 292], pp: 45 },
  ],
  pick: 0,
  pickWhy: 'The town is narrower, so the camera sits close: houses, windows, the church spire and the rails are bigger and cleaner in the same frame, the whole board still lies open like a map, and the door stays calm in the cursor lane.',
  landed: {
    Z8: 'yes: in the pick the room behind the table is near black, the side walls dark amber, the roofs facing the lamps are lit and the house sides and lanes fall into shadow; the clock is a mid-amber face with a lit rim instead of a pale disc. Partly weak: the clock face is still the largest light surface after the lit windows.',
    N1: 'yes: the table, board and town are 78% as wide (about 9.4 units, was 12) with houses the same size, so fewer houses but each larger on screen',
    N2: 'yes: the camera is 2.7 units nearer the board in the picked shot',
    Z1: 'yes: plank walls, posts, a rail and joists fill the frame; no rock anywhere',
    Z2: 'yes: the pick looks down on the board; both districts, the hill and the loop are visible',
    Z3: 'partly: the door, wall rail, posts and clock show the room size; the stool and crate show only in the wide shots',
    Z4: 'yes: lamps and windows light the board, the room steps back into dark amber',
    Z5: 'yes: train, tokens, windows, smoke and lamps move as in Y',
    Z6: 'yes: one board texture everywhere, calm at 300x170',
    Z7: 'yes: amber only, wood on the dark steps',
  },
  render(F, fl, P) { return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
