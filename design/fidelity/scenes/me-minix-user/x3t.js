// me-minix-user/x3t (X): a tiny lit room cut into raw rock, deep under the mountain (band 5). A long timber table fills it, and on the
// table a whole small town in miniature: houses with lit windows, a church, a mill with smoke, a railway loop that dives through a
// hill, a tiny figure with a lantern. Two oil lamps hang from a rough ceiling with pick marks; at the back a rock-cut doorway opens
// on a dark tunnel. A hidden tiny OS keeps a town of processes alive while the machine is off. Amber, the layer's four. Three.js
// (three/kit.js). Needs `T3`.
{
const K = T3, { THREE, V, box, mat } = K;
const h2 = K.hash2, vn = K.vnoise, TAU = Math.PI * 2;
const C = ['#0a0500', '#582c04', '#c47210', '#ffd060'];
const R = { rock: [C[0], C[1], C[2]], wood: [C[0], C[1], C[2], C[3]], paper: [C[1], C[2], C[3]], iron: [C[0], C[1], C[2]], lamp: [C[2], C[3]], dark: [C[0], C[1]], smoke: [C[1], C[2], C[3]] };
const BANDS = Object.entries(R).map(([name, r]) => ({ name, ramps: [r], cool: false, s2s: name === 'lamp' ? 0.97 : 0.88 }));
const TB = { x0: -6, x1: 6, z0: 3.6, z1: 8.6, y: 0.98 };         // the board on the table
const OV = { cx: 0, cz: 6.0, rx: 5.2, rz: 1.6 };                  // the railway loop
const HILL = { x: 0, z: 7.6, rx: 1.4, rz: 0.95, h: 0.42 };
const CEIL = 3.3;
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
  MT = {
    rock: M('rock', '#9a6a30', { map: rockTex, side: THREE.DoubleSide }), floor: M('rock', '#8a5c28', { map: flag }),
    plank: M('wood', '#b07a38', { map: plank }), beam: M('wood', '#8a5c28', { map: plank }), iron: M('iron', '#8a6a46'),
    board: M('wood', '#6a4a22'), street: M('iron', '#a07a3c', { map: cobble }), hill: M('rock', '#8a5c28', { map: rockTex }),
    wall: M('paper', '#d8a85a'), wall2: M('paper', '#b88840'), roof: M('wood', '#6a3a10'), roof2: M('wood', '#8a5a1c'),
    dark: M('dark', '#050200'), lampMetal: M('iron', '#c8a060'), lamp: M('lamp', '#ffe0a0', { emissive: '#ffd070' }), smoke: M('smoke', '#c8a060', { emissive: '#583008' }),
    rail: M('iron', '#c8a060'), cloth: M('wood', '#6a3a10'), engine: M('paper', '#ffd060', { emissive: '#8a5010' }), coal: M('dark', '#100800'),
  };
  MT.lamp.fog = false;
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
  const XL = -7.2, XR = 7.2, Z0 = -3, Z1 = 14;
  G.add(surf(24, 24, (u, v) => { const x = XL + (XR - XL) * u, z = Z0 + (Z1 - Z0) * v; return [x, 0.12 * roughN(x, z, 0.8), z]; }, MT.floor));
  G.add(surf(30, 22, (u, v) => { const x = XL - 0.6 + (XR - XL + 1.2) * u, z = Z0 + (Z1 - Z0) * v; return [x, CEIL + 0.45 * roughN(x, z, 0.9) + 0.35 * roughN(x, z, 2.5) - 0.5 * Math.pow(Math.abs(x) / 7.2, 3), z]; }, MT.rock));
  for (const sg of [-1, 1]) G.add(surf(18, 12, (u, v) => { const z = Z0 + (Z1 - Z0) * u, y = (CEIL + 0.3) * v; return [sg * (7.2 + 0.35 * roughN(y, z, 0.9) + 0.15 * roughN(y, z, 3)), y, z]; }, MT.rock));
  // the back wall at z 14 with a doorway (x -1.3..1.3, y 0..2.5) cut through it
  const ZB = 14.2, back = (x0, x1, y0, y1) => surf(Math.max(2, Math.round((x1 - x0) * 2.5)), Math.max(2, Math.round((y1 - y0) * 2.5)), (u, v) => { const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * v; return [x, y, ZB + 0.25 * roughN(x, y, 1.1) + 0.1 * roughN(x, y, 3.5)]; }, MT.rock);
  G.add(back(-7.3, -1.45, 0, CEIL + 0.4)); G.add(back(1.45, 7.3, 0, CEIL + 0.4)); G.add(back(-1.5, 1.5, 2.85, CEIL + 0.4));
  // the doorway: timber frame; behind it a tunnel running away into black, its far end a speck of lamp
  G.add(box(-1.45, -1.2, 0, 2.7, ZB - 0.35, ZB - 0.1, MT.beam, { uv: [1, 1] })); G.add(box(1.2, 1.45, 0, 2.7, ZB - 0.35, ZB - 0.1, MT.beam, { uv: [1, 1] })); G.add(box(-1.5, 1.5, 2.7, 2.95, ZB - 0.35, ZB - 0.05, MT.beam, { uv: [1, 1] }));
  G.add(box(-1.2, 1.2, 0, 2.7, ZB + 0.6, ZB + 0.62, MT.dark));
  G.add(box(-1.2, 1.2, -0.05, 0.02, ZB - 0.1, ZB + 12, MT.floor, { uv: [2, 2] }));
  for (const sg of [-1, 1]) G.add(box(sg > 0 ? 1.2 : -1.3, sg > 0 ? 1.3 : -1.2, 0, 2.7, ZB + 0.1, ZB + 12, MT.rock, { uv: [2, 2] }));
  G.add(box(-1.3, 1.3, 2.7, 2.9, ZB + 0.1, ZB + 12, MT.rock, { uv: [2, 2] }));
  { const s = mesh(new THREE.SphereGeometry(0.08, 6, 4), MT.lamp, false); s.position.copy(V(0.5, 1.2, ZB + 9)); G.add(s); }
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
function buildLamps(G, anim, scene) {
  const out = [];
  for (const [x, z, I] of [[-3.1, 5.2, 30], [3.3, 5.9, 26], [-4.6, 1.4, 14]]) {
    const y = z < 3 ? 1.9 : 2.5;
    G.add(box(x - 0.01, x + 0.01, y, CEIL - 0.1, z - 0.01, z + 0.01, MT.iron));                        // the chain
    const base = mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.1, 8), MT.lampMetal); base.position.copy(V(x, y - 0.06, z)); G.add(base);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), MT.lamp); gl.position.copy(V(x, y + 0.08, z)); gl.castShadow = false; G.add(gl);
    const L = new THREE.PointLight(0xffd8a0, I, 10, 1.3); L.position.copy(V(x, y + 0.08, z)); L.castShadow = true; L.shadow.mapSize.set(512, 512); L.shadow.bias = -0.003; L.shadow.normalBias = 0.05; L.shadow.camera.near = 0.15; G.add(L); out.push([L, I]);
  }
  anim.push((t) => out.forEach(([L, I], k) => { L.intensity = I * (1 + 0.05 * Math.sin(t * 1.9 + k * 2) + 0.03 * Math.sin(t * 4.7 + k)); }));
}
function buildFigure(G, anim) {
  // a tiny figure with a lantern, walking the long lane in the left district
  const y = TB.y, gr = new THREE.Group(); G.add(gr);
  const body = mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.16, 6), MT.cloth); body.position.y = 0.08; gr.add(body);
  const head = mesh(new THREE.SphereGeometry(0.03, 6, 5), MT.wall); head.position.y = 0.19; gr.add(head);
  const ln = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 4), MT.lamp); ln.position.set(0.06, 0.1, 0); gr.add(ln);
  const L = new THREE.PointLight(0xffc060, 0.5, 1.4, 1.6); L.position.set(0.1, 0.13, 0); gr.add(L);
  anim.push((t) => { const ph = (t / 26) % 1, k = ph < 0.5 ? ph * 2 : 2 - ph * 2; gr.position.copy(V(-5.5 + k * 3.7, y + 0.02, 5.4)); gr.rotation.y = ph < 0.5 ? 0 : Math.PI; });
}
const worlds = new Map();
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildRoom(G); buildTable(G); buildTown(G, anim); buildHill(G); buildRail(G, anim); buildLamps(G, anim, scene); buildFigure(G, anim);
  // the town's glow on the rock: warm lights close under the vault and along both walls (no shadows), so the room steps up out of the dark
  for (const [x, y, z, I, D] of [[-5.2, 2.6, 5.0, 7, 7], [5.2, 2.6, 5.4, 7, 7], [0, 2.9, 3.0, 5, 7], [-6.0, 1.3, 1.0, 3.5, 5], [6.0, 1.3, 1.2, 3.5, 5], [0, 2.9, 10.0, 4, 6]]) { const L = new THREE.PointLight(0xffb860, I, D, 1.3); L.position.copy(V(x, y, z)); G.add(L); }
  scene.add(new THREE.AmbientLight(0xffffff, 0.2));
  scene.fog = new THREE.Fog(0x0a0500, 12, 30);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.1, far: 60 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
const DEF = { vx: 150, vy: 64, f: 128, eye: 1.5, ex: 0, ez: -1.5 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  w.update(fl.motion !== false ? t : 0);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.13, grain: 0.012, edge: 0.45, crease: 0.2, ao: 0.4 });
}
SCENES['me-minix-user/x3t'] = {
  name: 'A town on a table in a rock room (three.js)',
  title: 'MINIX user: a whole small town on a table, in a lit room cut in the rock (three.js)',
  card: 'NEW (three.js), band 5 (raw geology). A tiny room hewn out of raw rock, far below anything built: a rough ceiling with pick marks, a flagged floor, a doorway at the back opening on a dark tunnel. On a long timber table stands a whole small town in miniature, its windows lit, a church, a mill with smoke, a railway loop that dives through a hill, a figure carrying a lantern. Two oil lamps on chains light it; the houses light themselves. The hidden OS that runs while the machine is off, a town of tiny processes living in a hole in the rock. Camera: standing at the table, 3/4 over it, eye level; the dark doorway sits in the cursor lane.',
  layer: 'me-minix-user', mode: 'amber', customPal: null,
  s2: { default: 0.88, lamp: 0.97 },
  ramps: R,
  takes: [
    { id: 'X1', name: 'A room cut out of the rock', area: 'form', refs: ['r3', 'r4', 'r7', 'r5'],
      seen: 'Salt-mine chambers (r3, r4) are rooms carved straight from the mass, their ceilings rough and their timber added after; Piranesi (r5) keeps the stone heavy overhead.',
      rule: 'No built walls: raw rock all round with a low pick-marked ceiling and one timber-framed doorway.',
      apply: 'Displaced rock surfaces for ceiling and walls, a flagged floor, a doorway cut through the back wall onto a black tunnel.' },
    { id: 'X2', name: 'Lamps over the table, windows in the town', area: 'light', refs: ['r6', 'r2', 'r1'],
      seen: 'Rembrandt (r6) lights a whole scene from one flame; the models (r1, r2) hold small figures in pools of light.',
      rule: 'Two hung oil lamps carry the room; the town lights itself, windows and head lamps as small short lights.',
      apply: 'Two shadow-casting point lights on chains; per-house window glow with short point lights; the doorway stays dark.' },
    { id: 'X3', name: 'Timber, plaster and pick marks', area: 'texture', refs: ['r8', 'r4', 'r3'],
      seen: 'Weathered boards (r8), rough salt and rock (r3, r4).',
      rule: 'Calm textures: boards on the table, cobbles in the lanes, big patches with short strokes on the rock.',
      apply: 'Canvas textures with one step of contrast: planks, flags, cobbles, rock with pick strokes.' },
    { id: 'X4', name: 'Four ambers, light from the town', area: 'palette', refs: ['r9', 'r6', 'r7'],
      seen: 'A pixel-art town at dusk (r9) glows from its windows against dark.',
      rule: 'The layer\u2019s four ambers; rock stays on the two dark steps, the town carries the light.',
      apply: 'Amber mode; rock and floor in dark bands, windows and lamps on the lamp band.' },
    { id: 'X5', name: 'The town runs', area: 'motion', refs: ['r1', 'r2', 'r9'],
      seen: 'A model village is alive when something in it moves.',
      rule: 'A train circles and vanishes into the hill, a lantern figure walks the lane, windows go dark and light, smoke rises, the lamps breathe.',
      apply: 'A train on an elliptical loop through the hill, a walking figure, per-house window state, smoke puffs, light flicker.' },
  ],
  thumbs: [
    { label: 'from the low doorway: the room, the table, the town', fl: [140, 168, 8, 292], pp: 62 },
    { label: 'over the table, the railway loop and its tunnel', eye: 2.7, vy: 22, f: 150, ez: -0.3, fl: [140, 168, 8, 292], pp: 62 },
    { label: 'up at the lamp and the pick-marked vault', vy: 105, f: 110, eye: 1.7, ez: -1.0, fl: [140, 168, 8, 292], pp: 55 },
    { label: 'the left district close', ex: -3.2, ez: 1.8, vy: 38, f: 230, eye: 1.9, fl: [140, 168, 8, 292], pp: 62 },
    { label: 'the right district and the mill', ex: 3.4, ez: 1.8, vy: 38, f: 230, eye: 1.9, fl: [140, 168, 8, 292], pp: 62 },
    { label: 'wide, from the near wall', ez: -3.0, vy: 70, f: 100, eye: 1.7, fl: [140, 168, 8, 292], pp: 45 },
  ],
  pick: 0,
  pickWhy: 'From the low doorway the whole idea shows at once: a rock vault and rough walls warmed by the town on its table, a dark door behind; the cursor lane stays on the quiet doorway and the hill.',
  landed: {
    X1: 'yes: from the low doorway the pick-marked vault and rough walls fill the frame around the table; the back doorway is still a black rectangle',
    X2: 'yes: two lamps pool light on the table and the houses glow on their own',
    X3: 'yes: boards, cobbles and rock stay calm at the four ambers',
    X4: 'yes: the town and lamps warm the rock up a step from the darkest amber; nothing but the layer\u2019s ambers',
    X5: 'yes: the train circles through the hill, the figure walks, windows change, smoke rises',
  },
  render(F, fl, P) { return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
