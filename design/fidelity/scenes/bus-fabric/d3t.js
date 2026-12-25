// bus-fabric/d3t: the d3d switch wall rebuilt in three.js (three/kit.js): the same camera, pipes, hub, hatches and lamps,
// with the bulkhead lamps as point lights (the three big ones cast cube shadows: pipes and the wheel shadow the plate),
// every float on a pipe a small coloured point light, and black water in the gutter that shows the lamps as broken
// streaks. Needs `T3` (the kit) in scope.
{
const K = T3, { THREE, V, box, poly, mat } = K;
const base = SCENES['bus-fabric/d3d'], L0 = base.lib;
const { ZW, E, ZS0, ZS1, GD, DEF, HUB, PIPES, HATCHES, LAMPS, WHEEL, floats, wheelAng, STEMS, JOINTS } = L0;
const NE = SP_PAL['pcie-neon'];
const R = base.ramps;
const h2 = K.hash2, tn = K.tnoise, fr = (v) => v - Math.floor(v);
const BAND_RAMPS = [['void', ['dark'], 'dark'], ['wall', ['wall', 'wall~w']], ['pipec', ['pipec', 'pipec~w']], ['pipem', ['pipem']], ['iron', ['iron', 'iron~w']], ['hull', ['hull', 'hull~w']],
  ['nameplate', ['nameplate']], ['grate', ['grate', 'grate~w']], ['water', ['water', 'lampm', 'lampc', 'lamp']], ['dark', ['dark']], ['lampm', ['lampm']], ['lampc', ['lampc']], ['lamp', ['lamp']]];
function mkBands(RR) {
  return BAND_RAMPS.map(([name, names, ramp]) => {
    let rs = names.map((n) => RR[n]);
    const count = (a) => a.flat().length;
    if (count(rs) > 32) rs = rs.filter((r, k) => k === 0 || !names[k].endsWith('~w'));
    if (name === 'water' && count(rs) > 32) rs = [rs[0], ...rs.slice(1).map((r) => [r[0], r[Math.floor(r.length / 2)], r[r.length - 1]])];
    while (count(rs) > 32) rs = rs.map((r) => r.filter((c, i) => i % 2 === 0 || i === r.length - 1));
    const lamp = name.startsWith('lamp');
    return { name, ...(ramp ? { ramp } : {}), ramps: rs, cool: false, s2To: NE.ink[0], s2k: 0.25, s2s: lamp ? 0.95 : 0.8 };
  });
}
// ---- textures: calm, one step of contrast --------------------------------------------------------------------------------
// plate: 1.5 m by 0.9 m courses (64 px = 1.5 m across, 2 courses = 1.8 m up), staggered, a lit lip over each seam, rivet rows
const plateTex = () => K.canvasTex(64, (x, y) => {
  const row = (y / 32) | 0, xs = (x + (row & 1) * 32) % 64, v = 31 - (y % 32);
  if (v < 1) return 0.5;
  if (v === 1) return 1.08;
  if (xs < 1) return 0.55;
  if ((v === 4 || v === 28) && x % 4 === 1) return 1.12;
  return 0.84 + (h2(((xs / 64) | 0) + row * 7, 11) - 0.5) * 0.12 + (tn(x / 12, y / 12, 64 / 12 | 0) - 0.5) * 0.06;
}, { h: 64 });
const pipeTex = () => K.canvasTex(32, (x, y) => 0.9 + (tn(x / 6, y / 6, 32 / 6 | 0) - 0.5) * 0.14 - (h2(x >> 2, y >> 2) > 0.92 ? 0.1 : 0));
// grating: bars along x, slits between (one repeat = 0.6 m)
const grateTex = () => K.canvasTex(32, (x, y) => ((x % 6) > 3 && y % 16 > 2 && y % 16 < 15 ? 0.2 : (y % 16 < 1 ? 1.05 : 0.88)));
const waterTex = () => K.canvasTex(64, (x, y) => 0.9 + 0.1 * Math.sin(x / 64 * Math.PI * 4 + tn(x / 16, y / 8, 4) * 5));
const hullTex = () => K.canvasTex(32, (x, y) => (x === 15 || y === 0 ? 0.55 : 0.86 + (h2(x >> 3, y >> 3) - 0.5) * 0.08));
let PAL = null, MT = null;
// the critters' own band (props3t/bus-fabric.critters.js): the Bus Flit sprite's magenta, white face and ink; nothing in the set piece uses it
const CRIT = [['#3c2340', '#8f538a', '#ff55ff'], ['#9aa4ac', '#d8dee2', '#ffffff'], ['#05070d', '#101924', '#3c4046']];
function init() {
  if (PAL) return;
  PAL = K.palette([...mkBands(R), { name: 'critter', ramps: CRIT, cool: false, s2To: NE.ink[0], s2k: 0.25, s2s: 0.9 }], { mode: 'pcie-neon' });
  const M = (band, colour, o) => { const m = mat(PAL.band(band), colour, o); m.userData.bandName = band; return m; };
  const plate = plateTex(), pipe = pipeTex(), grate = grateTex(), wat = waterTex(), hull = hullTex();
  MT = {
    wall: M('wall', '#5aa8a6', { map: plate }),
    pipec: M('pipec', '#86d0d0', { map: pipe, phong: true, shininess: 30, specular: 0x222a2a }), pipem: M('pipem', '#e090c8', { map: pipe, phong: true, shininess: 30, specular: 0x2a2228 }),
    iron: M('iron', '#aab4b6', { map: pipe, phong: true, shininess: 30, specular: 0x222222 }), ironDS: M('iron', '#9aa4a6', { map: pipe, side: THREE.DoubleSide }),
    hull: M('hull', '#6a7476', { map: hull }), nameplate: M('nameplate', '#c8d2d2'),
    grate: M('grate', '#a8d0d0', { map: grate }), ledge: M('hull', '#5a6466', { map: hull }),
    water: M('water', '#18343a', { map: wat, phong: true, shininess: 160, specular: 0x223838 }),
    dark: M('dark', '#0c141c'), paint: M('nameplate', '#eef4f2', { emissive: '#6a7674' }), paintFlat: M('nameplate', '#f2f8f6'), neon: M('lampc', '#a0dbd6', { emissive: '#7cd4d0' }),
    lampm: M('lampm', '#d3a3c2', { emissive: '#b478a8' }), lampc: M('lampc', '#a0dbd6', { emissive: '#66b8b6' }), lamp: M('lamp', '#e2eae9', { emissive: '#e2eae9' }),
    reflM: M('water', '#d3a3c2', { emissive: '#d3a3c2' }), reflC: M('water', '#a0dbd6', { emissive: '#a0dbd6' }), reflW: M('water', '#e2eae9', { emissive: '#e2eae9' }),
  };
  MT.water.transparent = true; MT.water.opacity = 0.74; MT.water.depthWrite = true;
  MT.wat = wat;
}
const UP = new THREE.Vector3(0, 1, 0);
function rodMatrix(o, A, B, r) {
  const a = V(...A), b = V(...B), d = b.clone().sub(a), l = d.length();
  o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(UP, d.normalize()); o.scale.set(r, l, r); o.updateMatrix(); return o.matrix;
}
function rod(A, B, r, m, segs = 10) {
  const mesh = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, segs), m)); rodMatrix(mesh, A, B, r); mesh.matrixAutoUpdate = false; return mesh;
}
const P3 = (X, Hh, dz) => [X, Hh, ZW - dz];     // wall point to scene point
// ---- the room ------------------------------------------------------------------------------------------------------------
function buildRoom(G) {
  const XA = -14, XB = 16;
  // walkway, gutter, ledge, lip
  G.add(poly([[XA, 0, -1], [XB, 0, -1], [XB, 0, ZS0], [XA, 0, ZS0]], MT.grate, { uv: [0.6, 0.6], face: [0, 1, 0] }));
  G.add(poly([[XA, -GD, ZS0], [XB, -GD, ZS0], [XB, -GD, ZS1], [XA, -GD, ZS1]], MT.dark, { face: [0, 1, 0] }));
  { const wm = poly([[XA, -0.04, ZS0], [XB, -0.04, ZS0], [XB, -0.04, ZS1], [XA, -0.04, ZS1]], MT.water, { uv: [2.4, 2.4], face: [0, 1, 0] }); wm.receiveShadow = false; wm.castShadow = false; G.add(wm); }
  G.add(poly([[XA, 0, ZS1], [XB, 0, ZS1], [XB, 0, ZW], [XA, 0, ZW]], MT.ledge, { uv: [1.5, 1.5], face: [0, 1, 0] }));
  G.add(poly([[XA, -GD, ZS1], [XB, -GD, ZS1], [XB, 0, ZS1], [XA, 0, ZS1]], MT.iron, { uv: [1.5, 1.5], face: [0, 0, -1] }));
  G.add(poly([[XA, -GD, ZS0], [XB, -GD, ZS0], [XB, 0, ZS0], [XA, 0, ZS0]], MT.iron, { uv: [1.5, 1.5], face: [0, 0, 1] }));
  // the wall
  G.add(poly([[XA, 0, ZW], [XB, 0, ZW], [XB, 9, ZW], [XA, 9, ZW]], MT.wall, { uv: [1.5, 1.8], face: [0, 0, -1] }));
  // dark behind and above
  G.add(poly([[XA, 9, ZW], [XB, 9, ZW], [XB, 9, -1], [XA, 9, -1]], MT.dark, { face: [0, -1, 0] }));
  // hatches: a frame, a door, a name plate with tally bars, dogs, a status lamp
  for (const q of HATCHES) {
    const w = q.x1 - q.x0, h = q.h1 - q.h0, cx = (q.x0 + q.x1) / 2, z = ZW;
    G.add(box(q.x0, q.x1, q.h0, q.h1, z - 0.07, z, MT.iron, { uv: [0.5, 0.5] }));
    G.add(box(q.x0 + 0.1, q.x1 - 0.1, q.h0 + 0.1, q.h1 - 0.1, z - 0.1, z - 0.07, MT.hull, { uv: [0.9, 0.9] }));
    G.add(box(cx - 0.012, cx + 0.012, q.h0 + 0.1, q.h1 - 0.1, z - 0.115, z - 0.1, MT.dark));
    const px0 = q.x0 + 0.1 + (w - 0.2) * 0.12, pw = (w - 0.2) * 0.76, py0 = q.h0 + 0.1 + (h - 0.2) * 0.74, ph = (h - 0.2) * 0.19;
    G.add(box(px0, px0 + pw, py0, py0 + ph, z - 0.13, z - 0.1, MT.nameplate));
    for (let k = 0; k < q.n; k++) { const bx = px0 + pw * ((2 * k + 1.25) / (q.n * 2 + 1)); G.add(box(bx, bx + (pw * 0.6) / (q.n * 2 + 1), py0 + ph * 0.2, py0 + ph * 0.8, z - 0.14, z - 0.13, MT.dark)); }
    for (const dv of [0.2, 0.45, 0.62]) G.add(box(q.x1 - 0.2, q.x1 - 0.1, q.h0 + 0.1 + (h - 0.2) * dv - 0.05, q.h0 + 0.1 + (h - 0.2) * dv + 0.05, z - 0.16, z - 0.1, MT.iron));
    const ls = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 8), q.c === 'm' ? MT.lampm : MT.lampc)); ls.rotation.x = Math.PI / 2; ls.position.copy(V(q.x0 + 0.3, q.h0 + 0.28, z - 0.13)); G.add(ls);
  }
  // wall stencils: the rivets are in the texture
}
const w3 = (p) => [p[0], E - p[1], ZW - p[2]]; // world(d3d) -> scene
function buildPipes(G) {
  const flangeG = new THREE.CylinderGeometry(1, 1, 1, 12), ringList = [];
  for (const p of PIPES) {
    const m = p.c === 'c' ? MT.pipec : MT.pipem, A = P3(p.a[0], p.a[1], p.dz), B = P3(p.b[0], p.b[1], p.dz);
    G.add(rod(A, B, p.r, m, 12));
    const l = L0.plen(p), ux = (p.b[0] - p.a[0]) / l, uh = (p.b[1] - p.a[1]) / l;
    for (let s = 0.4; s < l; s += 2.4) ringList.push({ p, X: p.a[0] + ux * s, Hh: p.a[1] + uh * s, ux, uh });
  }
  for (const q of ringList) {
    const m = K.shadowed(new THREE.Mesh(flangeG, MT.iron)), A = V(...P3(q.X, q.Hh, q.p.dz)), d = new THREE.Vector3(q.ux, q.uh, 0);
    m.position.copy(A); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(q.p.r * 1.18, 0.1, q.p.r * 1.18); G.add(m);
  }
  for (const S of JOINTS) { const s = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(S.r, 12, 8), S.mat === 'pipec' ? MT.pipec : MT.pipem)); s.position.copy(V(S.c[0], E - S.c[1], ZW - S.c[2])); G.add(s); }
  for (const S of STEMS) { G.add(rod([S.P0[0], E - S.P0[1], ZW - S.P0[2]], [S.P0[0] + S.u[0] * S.l, E - (S.P0[1] + S.u[1] * S.l), ZW - (S.P0[2] + S.u[2] * S.l)], S.r, MT.iron, 6)); }
}
function cagedLamp(G, L, shadows) {
  const g = new THREE.Group(), s = L.r; g.position.copy(V(L.X, L.H, ZW - L.dz)); G.add(g);
  const boss = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(s * 1.1, s * 1.1, L.dz * 0.9, 12), MT.iron)); boss.rotation.x = Math.PI / 2; boss.position.z = -L.dz * 0.45 + 0.02; g.add(boss);
  const core = new THREE.Mesh(new THREE.SphereGeometry(s * 0.75, 10, 8), MT.lamp); core.position.z = 0.05; g.add(core);
  for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.4, b = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(s * 0.07, s * 0.07, s * 1.7, 4), MT.iron)); b.position.set(Math.cos(a) * s * 0.9, Math.sin(a) * s * 0.9, 0.04); g.add(b); }
  const light = new THREE.PointLight(L.warm ? 0xe070d0 : 0xc8f2f0, L.I * (L.H < 2 ? 14 : L.warm ? 14 : 10), L.R * 1.4, 1.2);
  light.position.copy(V(L.X, L.H, ZW - L.dz + 0.25));
  if (shadows) { light.castShadow = true; light.shadow.mapSize.set(512, 512); light.shadow.bias = -0.002; light.shadow.normalBias = 0.03; light.shadow.camera.near = 0.08; }
  G.add(light);
}
// ---- the titles (round 15): the layer's name on the wall, one group per variant -----------------------------------------
const TITLE_TEXT = 'PCI Express';
// round 17: the name from the titles kit (window.TK), cased by the owner's choice; a mask's pixels become boxes, one run
// of lit pixels per box, ux by uy metres each, centred on X with the top at Htop; at(x0, x1, h0, h1) makes one run
const casedName = (designed) => TK.cased('bus-fabric', TITLE_TEXT, designed);
const twoLines = (txt) => { const i = txt.indexOf(' '); return [txt.slice(0, i), txt.slice(i + 1)]; };
function letters(m, { X, Htop, ux, uy, at }) {
  const left = X - (m.w * ux) / 2, on = (x, y) => x >= 0 && x < m.w && m.bits[y * m.w + x] === 1;
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    if (!on(x, y) || on(x - 1, y)) continue;
    let e = x; while (on(e + 1, y)) e++;
    at(left + x * ux, left + (e + 1) * ux, Htop - (y + 1) * uy, Htop - y * uy);
  }
  return m;
}
const TITLES = [
  { id: 'T1', name: 'Stencilled on the plate', rec: true, designed: 'upper',
    how: 'Round 17: pale paint letters in the game\u2019s own title face, finer, stencilled straight onto the wall plate between the two upper pipes on the left, like a pump-room bulkhead marking, lit by a small caged lamp of their own beside them.',
    why: 'It is the largest and plainest, on the wall itself where nothing passes in front of it; paint on plate is how this room would name itself, and the letters are now drawn about as fine as the screen shows and lit by a lamp on the wall rather than glowing.',
    build(G, txt) {
      const m = TK.lines(twoLines(txt), { font: 'nullion' }, 4), u = 0.052;
      letters(m, { X: -2.45, Htop: 5.92, ux: u, uy: u, at: (x0, x1, h0, h1) => G.add(box(x0, x1, h0, h1, ZW - 0.006, ZW - 0.001, MT.paintFlat)) });
      cagedLamp(G, { X: -2.45 + (m.w * u) / 2 + 0.45, H: 5.7, dz: 0.5, r: 0.16, I: 1.4, R: 3.4, warm: false }, false);
    } },
  { id: 'T2', name: 'Cast iron nameplate', rec: false, designed: 'upper',
    how: 'Round 17: a bolted cast plate with raised pale serif capitals on a dark field and a raised rim, between the middle and lower pipes on the left, like a builder\u2019s plate on a pump, with a caged lamp beside it.',
    build(G, txt) {
      const X0 = -3.78, X1 = -0.22, H0 = 2.33, H1 = 3.69, zf = ZW - 0.05;
      G.add(K.shadowed(box(X0, X1, H0, H1, zf, ZW, MT.iron)));
      G.add(box(X0 + 0.07, X1 - 0.07, H0 + 0.07, H1 - 0.07, zf - 0.005, zf, MT.dark));
      for (const [bx, bh] of [[X0 + 0.04, H0 + 0.04], [X1 - 0.04, H0 + 0.04], [X0 + 0.04, H1 - 0.04], [X1 - 0.04, H1 - 0.04]]) { const b = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 6), MT.iron)); b.rotation.x = Math.PI / 2; b.position.copy(V(bx, bh, zf - 0.015)); G.add(b); }
      const m = TK.lines(twoLines(txt), { font: 'TeX Gyre Termes', weight: 700, px: 14, threshold: 0.5 }, 3), u = 0.052;
      letters(m, { X: (X0 + X1) / 2, Htop: (H0 + H1) / 2 + (m.h * u) / 2, ux: u, uy: u, at: (x0, x1, h0, h1) => G.add(K.shadowed(box(x0, x1, h0, h1, zf - 0.035, zf - 0.005, MT.paintFlat))) });
      cagedLamp(G, { X: X1 + 0.3, H: 3.3, dz: 0.5, r: 0.14, I: 1.2, R: 3.0, warm: false }, false);
    } },
  { id: 'T3', name: 'Neon sign on chains', rec: false, designed: 'as',
    how: 'Round 17: a dark sign board hung on two chains from the ceiling over the left of the walkway, the name in one line of bent cyan neon tube in a looped hand, throwing a little light on the board, like a bar sign hung in a warehouse.',
    build(G, txt) {
      const z = 4.2, X = -2.0, u = 0.0175, m = TK.mask(txt, { font: 'Caveat', weight: 700, px: 34, threshold: 0.5 });
      const w = m.w * u + 0.4, h = Math.max(0.6, m.h * u + 0.3), Hc = 3.3;
      const X0 = X - w / 2, X1 = X + w / 2, H0 = Hc - h / 2, H1 = Hc + h / 2;
      G.add(K.shadowed(box(X0, X1, H0, H1, z, z + 0.06, MT.ledge)));
      G.add(box(X0 + 0.05, X1 - 0.05, H0 + 0.05, H1 - 0.05, z - 0.005, z, MT.dark));
      for (const cx of [X0 + 0.25, X1 - 0.25]) {
        G.add(rod([cx, H1, z + 0.03], [cx, 9, z + 0.03], 0.022, MT.iron, 4));
        G.add(box(cx - 0.04, cx + 0.04, H1, H1 + 0.06, z + 0.0, z + 0.06, MT.iron));
      }
      letters(m, { X, Htop: Hc + (m.h * u) / 2, ux: u, uy: u, at: (x0, x1, h0, h1) => G.add(box(x0, x1, h0, h1, z - 0.03, z - 0.005, MT.neon)) });
      const glow = new THREE.PointLight(0x66d0d0, 2.2, 2.2, 1.4); glow.position.copy(V(X, Hc, z - 0.4)); G.add(glow);
    } },
];
const TITLE_REC = TITLES.find((v) => v.rec).id;
function buildTitles(G) {
  return TITLES.map((v) => { const g = new THREE.Group(); g.visible = false; G.add(g); v.build(g, casedName(v.designed)); return [v.id, g]; });
}
const worlds = new Map();
TK.onCase('bus-fabric', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildRoom(G); buildPipes(G);
  LAMPS.forEach((L, k) => cagedLamp(G, L, k < 3));
  const titleGroups = buildTitles(G);
  // the valve body: flange, body, bolts, a dial face, the boss, and the wheel on top
  {
    const [X, Hh, R, zF, zB] = [HUB.X, HUB.H, HUB.R, HUB.zF, HUB.zB], zc = (zF + zB) / 2;
    const body = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(R, R, zB - zF, 32), MT.iron)); body.rotation.x = Math.PI / 2; body.position.copy(V(X, Hh, zc)); G.add(body);
    const face = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.86, 0.04, 32), MT.pipem)); face.rotation.x = Math.PI / 2; face.position.copy(V(X, Hh, zF - 0.01)); G.add(face);
    const plateD = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.74, R * 0.74, 0.05, 32), MT.nameplate)); plateD.rotation.x = Math.PI / 2; plateD.position.copy(V(X, Hh, zF - 0.03)); G.add(plateD);
    const fl = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(R * 1.14, R * 1.14, 0.12, 32), MT.iron)); fl.rotation.x = Math.PI / 2; fl.position.copy(V(X, Hh, zF + 0.56)); G.add(fl);
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, bt = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 6), MT.iron)); bt.rotation.x = Math.PI / 2; bt.position.copy(V(X + Math.cos(a) * R * 0.93, Hh + Math.sin(a) * R * 0.93, zF - 0.01)); G.add(bt); }
    for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; G.add(box(X + Math.cos(a) * R * 0.65 - 0.025, X + Math.cos(a) * R * 0.65 + 0.025, Hh + Math.sin(a) * R * 0.65 - 0.025, Hh + Math.sin(a) * R * 0.65 + 0.025, zF - 0.07, zF - 0.05, MT.nameplate)); }
    const boss = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.7, 16), MT.iron)); boss.rotation.x = Math.PI / 2; boss.position.copy(V(X, Hh, zF - 0.15)); G.add(boss);
    const wg = new THREE.Group(); wg.position.copy(V(X, Hh, WHEEL.zw)); G.add(wg);
    wg.add(K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(WHEEL.r, 0.16, 8, 36), MT.iron)));
    const whub = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.2, 14), MT.iron)); whub.rotation.x = Math.PI / 2; wg.add(whub);
    for (let k = 0; k < WHEEL.spokes; k++) { const sp = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.16, WHEEL.r, 0.12), MT.iron)); const a = (k / WHEEL.spokes) * Math.PI * 2; sp.position.set(-Math.sin(a) * WHEEL.r / 2, Math.cos(a) * WHEEL.r / 2, 0); sp.rotation.z = a; wg.add(sp); }
    // a stem from the boss to the wheel
    const stem = rod([X, Hh, zF - 0.2], [X, Hh, WHEEL.zw], 0.07, MT.iron, 8); G.add(stem);
    anim.push((t) => { wg.rotation.z = wheelAng(t) * -1 * 1; });
  }
  // the floats: instanced capsules, a small light each, and a streak under the gutter? (they hang over the walkway, no water here)
  const n = floats(0).length, geo = new THREE.CapsuleGeometry(1, 1, 4, 8);
  const bodies = [MT.lampm, MT.lampc].map((m) => new THREE.InstancedMesh(geo, m, n));
  for (const b of bodies) { b.frustumCulled = false; G.add(b); }
  const lights = []; for (let k = 0; k < n; k++) { const l = new THREE.PointLight(0xffffff, 3.5, 3.6, 1.4); lights.push(l); G.add(l); }
  const o = new THREE.Object3D(), hide = new THREE.Matrix4().makeScale(0, 0, 0);
  // the lamps in the gutter water: broken streaks under the mirror image
  const refl = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MT.reflW, LAMPS.length * 3); refl.frustumCulled = false; G.add(refl);
  anim.push((t) => {
    const fl = floats(t), cnt = [0, 0];
    fl.forEach((q, k) => {
      const c = q.c === 'c' ? 1 : 0, im = bodies[c], ang = Math.atan2(q.uh, q.ux);
      o.position.copy(V(q.X, q.H, ZW - q.dz)); o.rotation.set(0, 0, ang - Math.PI / 2); const sc = Math.max(0.01, q.fade);
      o.scale.set(0.1 * sc, 0.16 * sc, 0.1 * sc); o.updateMatrix(); im.setMatrixAt(cnt[c], o.matrix); cnt[c]++;
      const inLane = Math.max(0, Math.min(1, (q.X + 0.9) / 0.8)) * (1 - Math.max(0, Math.min(1, (q.X - 2.3) / 0.8)));
      lights[k].color.set(c ? 0x66d0d0 : 0xe070d0); lights[k].intensity = 3.5 * q.fade * (1 - 0.7 * inLane); lights[k].position.copy(V(q.X, q.H, ZW - q.dz + 0.15));
    });
    o.rotation.set(0, 0, 0);
    for (const c of [0, 1]) { for (let i = cnt[c]; i < n; i++) bodies[c].setMatrixAt(i, hide); bodies[c].instanceMatrix.needsUpdate = true; }
    LAMPS.forEach((L, k) => { if (L.H > 2) { for (let j = 0; j < 3; j++) refl.setMatrixAt(k * 3 + j, hide); return; } for (let j = 0; j < 3; j++) { const w = 0.05 * (1 - j * 0.22), wob = Math.sin(t * 1.6 + j * 1.9 + k) * 0.03; o.position.copy(V(L.X + wob, -GD * 0.5 - j * 0.05 + 0.0, (ZS0 + ZS1) / 2 + (ZW - L.dz - (ZS0 + ZS1) / 2) * 0.0)); o.scale.set(w, 0.02, 0.1); o.updateMatrix(); refl.setMatrixAt(k * 3 + j, o.matrix); } });
    refl.instanceMatrix.needsUpdate = true;
    MT.wat.offset.x = (t * 0.08) % 1;
  });
  scene.add(new THREE.AmbientLight(0xffffff, 0.3));
  scene.fog = new THREE.Fog(0x05070d, 12, 24);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, near: 0.1, far: 60 });
  const w = { scene, cam, titleGroups, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask, sc) {
  const p = shot(P), w = world(p), on = fl.motion !== false;
  const cur = window.SP_TITLE?.['bus-fabric'] ?? TITLE_REC;
  if (!TITLES.some((v) => v.id === cur)) throw new Error(`bus-fabric/d3t: no title variant ${cur}`);
  for (const [id, g] of w.titleGroups) g.visible = id === cur;
  w.update(on ? t : 0);
  if (window.SP_MODE === 'props') window.P3.furnish('bus-fabric/d3t', w.scene, w.cam, on ? t : 0, { K, PAL, R: { ...R, critter: CRIT[0] } });
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.14, grain: 0.012, edge: 0.4, crease: 0.2, ao: 0.4 });
}
SCENES['bus-fabric/d3t'] = {
  title: 'Bus fabric: the switch wall (three.js)',
  name: 'The switch wall: textured (three.js)',
  card: 'NEW (three.js): the d3d pump-room wall rebuilt as real 3D: a plated wall with three cyan inlet pipes crossing in an X over a through-line into a round valve body with a turning handwheel, four magenta outlets ending at tally-plated hatches, lit floats riding the pipes, black water running in the gutter, and a grating walkway in pools from low lamps. The pipes and wheel throw real shadows on the plate. Round 15 (titles): the layer\u2019s name added in three variants; the recommended one is shown by default.',
  layer: 'bus-fabric', mode: 'pcie-neon', customPal: null,
  s2: base.s2,
  ramps: base.ramps,
  takes: [
    { id: 'DT1', name: 'Pipes at three depths', area: 'form', refs: ['r1', 'r2'],
      seen: 'The molasses lines (r2) stack pipes in front of one another with flanges and tees; the fire-pump room (r1) does the same in a plain room.',
      rule: 'Real depth between crossing pipes is what turns lines on a wall into routing.',
      apply: 'Inlets at 0.55, 0.75 and 0.95 m from the wall; flange bands, joint spheres and wall stems in 3D.' },
    { id: 'DT2', name: 'The wheel throws a shadow', area: 'form', refs: ['r2'],
      seen: 'A handwheel stands off its valve (r2).',
      rule: 'The switch is the one big round part with a visible gap to the plate behind it.',
      apply: 'The wheel hangs 0.4 m in front of the valve face on a stem; the magenta lamp above lays its shadow on the dial.' },
    { id: 'DT3', name: 'Cube shadows from wall lamps', area: 'light', refs: ['r6', 'r3'],
      seen: 'Nadar\u2019s lamp (r6) and Piranesi\u2019s piers (r3): dark, a few lit faces.',
      rule: 'The brightest lamp has shadows; the small ones are only pools.',
      apply: 'Three lamps cast cube shadows; the other three low lamps and every float are plain point lights.' },
    { id: 'DT4', name: 'CGA four: cyan in, magenta out', area: 'palette', refs: ['r9'],
      seen: 'CGA palette 1 (r9).', rule: 'Colour says direction.', apply: 'One band per d3d ramp in pcie-neon at base colours; no cool twins.' },
    { id: 'DT5', name: 'Plate, pipe paint, grating', area: 'texture', refs: ['r10', 'r2'],
      seen: 'Brushed metal with dark seams (r10); worn pipe paint (r2).',
      rule: 'One step of contrast at low frequency.',
      apply: 'Plate courses with a lit lip and rivet rows, mottled pipe paint, a grating with slits.' },
    { id: 'DT6', name: 'Floats ride the pipes', area: 'motion', refs: ['r4'],
      seen: 'Dudley\u2019s cable pays out slowly (r4).', rule: 'One slow steady travel.',
      apply: 'Capsules at 0.4 m/s with their lights; the wheel turns; the lamps shiver in the gutter water.' },
  ],
  thumbs: base.thumbs,
  titles: TITLES.map(({ build, designed, ...v }) => v),
  titleCase: true,
  pick: 0, pickWhy: 'Same as D3D, so the two renderers compare shot for shot.',
  landed: {
    DT1: 'yes: pipes at three depths with real flange rings; the X over the through-line reads, the pipes shade round',
    DT2: 'partly: the wheel stands off the valve and darkens the dial, but it is dark against the dark plate',
    DT3: 'partly: three cube-shadow lamps work on the plate; the walkway shows only a teal wash, no clear pools',
    DT4: 'yes: cyan inlets, magenta outlets, dark teal plate; the magenta is lost where the hub lamp is weak',
    DT5: 'yes: plate courses, mottled pipe paint and grating read at 300 px',
    DT6: 'partly: floats and their small lights travel and the wheel turns; the gutter streaks are tiny',
  },
  render(F, fl, P) {
    const ex = base.render(F, { ...fl, light: false, tex: false, motion: false }, P, 0);
    return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: null }, keepOut: ex.keepOut, notes: [] };
  },
  postSnap(img, fl, P, t, ex, sc) { paint(img, fl, P, t, ex?.propMask, sc); },
  paint,
};
}
