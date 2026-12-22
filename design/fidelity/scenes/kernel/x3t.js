// kernel/x3t: the winding engine house at the pithead (version X, the descent). The owner's kernel engine room, kept
// (red cast gears, brick, a coal firebox, a great wheel) and made the one machine that lowers the cages: a horizontal
// engine (cylinder, crosshead, connecting rod, crank) turns a pinion that drives the great drum's spur gear; the drum's
// rope leaves over its top, up through a slot in the end wall to the headframe's sheave outside, where the last dusk is.
// LIGHT PLAN: caged bulbs on cables (short warm pools), the firebox's glow (flickering, never blinking), a cool dusk fill
// from the slot. Band 3: iron, riveted steel, brick, electric work light; sky only as a scrap in the slot.
{
const K = T3, { THREE, V, box, poly, mat, hash2, tnoise, canvasTex } = K;
const HX = 7, ZE = 20, HT = 7.4;                        // hall half-width, end wall, roof
const DRUM = { x: 3.2, y: 2.7, z0: 7.0, z1: 9.5, rc: 2.2, rf: 2.6 };
const SHAFT = { x: 0.2, y: 1.5 }, GEAR = { rg: 2.4, rp: 0.8, ng: 30, np: 10, z: 10.15 };
const ENG = { z: 11.4, r: 0.55, L: 2.6 };               // crank radius and rod length
const SLOT = [1.6, 4.8, 4.6, 7.0];                      // x0 x1 y0 y1 of the rope slot in the end wall
const BULBS = [[-2.4, 5.2, 4.0], [4.6, 5.3, 5.2], [-3.6, 5.2, 12.5], [3.4, 5.4, 13.5], [-5.6, 3.3, 6.2], [-4.4, 4.4, 1.8], [1.2, 4.2, 5.4], [-0.6, 5.5, 17.0]];

// ---- ramps (cga16-muted colours only) and bands ------------------------------------------------------------------------
const R = {
  dusk: ['#0f1836', '#1e2f60', '#334c8c', '#79421e', '#a36328', '#c68b39'],
  brick: ['#08090c', '#4c2817', '#702722', '#a36328'], 'brick~w': ['#08090c', '#4c2817', '#79421e', '#a36328'], 'brick~c': ['#08090c', '#1f2227', '#3c4046', '#334c8c'],
  iron: ['#08090c', '#1f2227', '#3c4046', '#595e64', '#81878c'], 'iron~w': ['#08090c', '#4c2817', '#79421e', '#a36328'], 'iron~c': ['#08090c', '#0f1836', '#1e2f60', '#3c4046'],
  plate: ['#08090c', '#1f2227', '#3c4046', '#595e64'], 'plate~w': ['#08090c', '#4c2817', '#79421e', '#a36328'],
  redlead: ['#08090c', '#451816', '#702722', '#993a31', '#bd6251'], 'redlead~w': ['#08090c', '#451816', '#993a31', '#d6917a'],
  timber: ['#08090c', '#4c2817', '#79421e', '#a36328'],
  rope: ['#4c2817', '#79421e', '#c68b39', '#deb95c'],
  brass: ['#4c2817', '#a36328', '#deb95c', '#efdf91'],
  lamp: ['#c68b39', '#deb95c', '#efdf91'],
  flame: ['#451816', '#993a31', '#a36328', '#deb95c', '#efdf91'],
  paper: ['#1f2227', '#81878c', '#b3b1aa', '#e1ded5'],
};
const BANDS = [['dusk'], ['brick', 'brick~w', 'brick~c'], ['iron', 'iron~w', 'iron~c'], ['plate', 'plate~w'], ['redlead', 'redlead~w'], ['timber'], ['rope'], ['brass'], ['lamp'], ['flame'], ['paper']];
const S2TO = { dusk: { s2To: '#1e2f60', s2k: 0.3 }, brick: { s2To: '#451816', s2k: 0.35 }, redlead: { s2To: '#451816', s2k: 0.3 }, timber: { s2To: '#4c2817', s2k: 0.35 },
  rope: { s2To: '#4c2817', s2k: 0.3 }, flame: { s2To: '#993a31', s2k: 0.25, s2s: 0.95 }, lamp: { s2To: '#79421e', s2k: 0.2, s2s: 0.95 }, brass: { s2To: '#4c2817', s2k: 0.3 } };
let PAL0 = null;
const palAt = () => (PAL0 ??= K.palette(BANDS.map((n) => ({ name: n[0], ramp: n[0], ramps: n.map((x) => R[x]), cool: false, ...S2TO[n[0]] })), { mode: 'cga16-muted' }));

// ---- textures (one step of contrast, low frequency) --------------------------------------------------------------------
const TEX = {
  brick: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 8), o = r & 1 ? 8 : 0, u = (x + o) % 16; if (y % 8 === 0 || u === 0) return 0.62; return 0.92 + (hash2(Math.floor((x + o) / 16), r) - 0.5) * 0.16; }),
  plate: () => canvasTex(64, (x, y) => (x < 1 || y < 1 ? 0.62 : ((x + y) % 8 < 2 && (x - y + 64) % 8 < 2 ? 1.05 : 0.93) + (hash2(x >> 4, y >> 4) - 0.5) * 0.06)),
  iron: () => canvasTex(32, (x, y) => 0.92 + (tnoise(x / 6, y / 6, 32 / 6) - 0.5) * 0.12 + (x % 16 === 3 && y % 16 === 3 ? 0.12 : 0)),
  grain: () => canvasTex(32, (x, y) => 0.9 + (hash2(y, 5) - 0.5) * 0.1),
  rope: () => canvasTex(16, (x, y) => ((x + y * 2) % 8 < 4 ? 0.95 : 0.7)),
  coil: () => canvasTex(16, (x, y) => (x % 4 === 0 ? 0.62 : 0.92)),
};
let MT = null, TX = null, FLAME = null;
function init() {
  if (MT) return;
  TX = Object.fromEntries(Object.entries(TEX).map(([k, f]) => [k, f()]));
  const P0 = palAt(), M = (band, colour, o) => mat(P0.band(band), colour, o);
  // the sky in the slot: a dusk gradient painted as its own emissive texture
  const dusk = canvasTex(8, (x, y) => [[30, 47, 96], [51, 76, 140], [121, 66, 30], [198, 139, 57]][Math.min(3, Math.floor(y / 2))].map((c) => c * (0.9 + 0.1 * hash2(x, y))), { h: 8, colour: true });
  FLAME = { c: document.createElement('canvas') }; FLAME.c.width = 24; FLAME.c.height = 20;
  FLAME.t = new THREE.CanvasTexture(FLAME.c); FLAME.t.magFilter = THREE.NearestFilter; FLAME.t.colorSpace = THREE.SRGBColorSpace; FLAME.t.userData.colour = true;
  MT = {
    brick: M('brick', '#9a4034', { map: TX.brick }), plate: M('plate', '#6a6e74', { map: TX.plate }), iron: M('iron', '#6e7278', { map: TX.iron }), ironD: M('iron', '#3c4046', { map: TX.iron }),
    red: M('redlead', '#b04a38', { map: TX.iron }), timber: M('timber', '#8a5228', { map: TX.grain }), rope: M('rope', '#d8a048', { map: TX.rope }), coil: M('rope', '#80542a', { map: TX.coil }),
    brass: M('brass', '#c89040', {}), lamp: M('lamp', '#efdf91', { emissive: '#efdf91' }), paper: M('paper', '#d8d4c8', {}), black: M('iron', '#08090c', {}),
    sky: M('dusk', '#ffffff', { map: dusk, flat: '#79421e', emissive: '#ffffff' }),
    flame: M('flame', '#ffffff', { map: FLAME.t, flat: '#c68b39', emissive: '#ffffff' }),
  };
  MT.sky.emissiveMap = dusk; MT.flame.emissiveMap = FLAME.t;
}
// ---- geometry helpers ------------------------------------------------------------------------------------------------
const sh = K.shadowed;
function cylZ(G, r, z0, z1, m, x, y, n = 20) { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, Math.abs(z1 - z0), n), m)); c.rotation.x = Math.PI / 2; c.position.copy(V(x, y, (z0 + z1) / 2)); G.add(c); return c; }
function cylY(G, r, y0, y1, m, x, z, n = 12) { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, n), m)); c.position.copy(V(x, (y0 + y1) / 2, z)); G.add(c); return c; }
// a gear as one extruded outline: trapezoid teeth, pockets between its arms (axis along z, thickness t)
function gearMesh(R, n, th, t, pockets, m) {
  const s = new THREE.Shape(), step = (Math.PI * 2) / n;
  for (let i = 0; i < n; i++) {
    const a = i * step;
    for (const [da, rr] of [[-0.28, R - th], [-0.16, R], [0.16, R], [0.28, R - th]]) { const p = [Math.cos(a + da * step * 1.6) * rr, Math.sin(a + da * step * 1.6) * rr]; if (i === 0 && da === -0.28) s.moveTo(...p); else s.lineTo(...p); }
  }
  s.closePath();
  if (pockets) for (let k = 0; k < pockets; k++) { const a = ((k + 0.5) / pockets) * Math.PI * 2, h = new THREE.Path(); h.absarc(Math.cos(a) * R * 0.56, Math.sin(a) * R * 0.56, R * 0.2, 0, Math.PI * 2, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -t / 2);
  K.worldUV(g, 1, 1);
  const mesh = sh(new THREE.Mesh(g, m)); return mesh;
}
// a spoked wheel facing the eye (axis z): rim, arms, hub
function wheel(R, arms, m, rimT = 0.16) {
  const g = new THREE.Group();
  g.add(sh(new THREE.Mesh(new THREE.TorusGeometry(R, rimT, 6, 40), m)));
  for (let k = 0; k < arms; k++) { const a = (k / arms) * Math.PI * 2, b = sh(new THREE.Mesh(new THREE.BoxGeometry(R * 0.96, 0.17, 0.14), m)); b.position.set(Math.cos(a) * R * 0.48, Math.sin(a) * R * 0.48, 0); b.rotation.z = a; g.add(b); }
  const hub = sh(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.16, R * 0.16, 0.34, 14), m)); hub.rotation.x = Math.PI / 2; g.add(hub);
  return g;
}
// the hall: floor, brick walls with the slot, roof trusses, the dusk behind the slot and the headframe in it
function buildHall(G) {
  G.add(box(-HX, HX, -0.2, 0, -1, ZE, MT.plate, { uv: [1.2, 1.2] }));
  for (const s of [-1, 1]) G.add(box(s > 0 ? HX : -HX - 0.4, s > 0 ? HX + 0.4 : -HX, 0, HT, -1, ZE, MT.brick, { uv: [1.0, 1.0] }));
  const wall = (x0, x1, y0, y1) => G.add(box(x0, x1, y0, y1, ZE, ZE + 0.4, MT.brick, { uv: [1.0, 1.0] }));
  wall(-HX, SLOT[0], 0, HT); wall(SLOT[1], HX, 0, HT); wall(SLOT[0], SLOT[1], 0, SLOT[2]); wall(SLOT[0], SLOT[1], SLOT[3], HT);
  // pilasters on the long walls (a buttress each 5 m)
  for (const z of [9, 14, 18.6]) for (const s of [-1, 1]) G.add(box(s > 0 ? HX - 0.5 : -HX, s > 0 ? HX : -HX + 0.5, 0, HT, z, z + 0.7, MT.brick, { uv: [1, 1] }));
  // the roof: a deck, and an iron truss every 5 m with a tie beam
  G.add(box(-HX, HX, HT, HT + 0.2, -1, ZE, MT.timber, { uv: [1, 1] }));
  for (const z of [1, 6, 11, 16]) {
    G.add(box(-HX, HX, HT - 0.35, HT, z, z + 0.22, MT.iron, { uv: [1, 1] }));
    for (const x of [-4.4, -1.4, 1.6, 4.6]) G.add(box(x, x + 0.14, HT - 1.4, HT - 0.35, z + 0.04, z + 0.18, MT.ironD));
    G.add(box(-HX, HX, HT - 1.45, HT - 1.3, z + 0.04, z + 0.18, MT.iron));
  }
  // the dusk through the slot, and the headframe: a sheave in a lattice, silhouetted
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), MT.sky); sky.position.copy(V(3.2, 6, ZE + 8)); G.add(sky);
  const sheave = wheel(1.05, 8, MT.black, 0.1); sheave.position.copy(V(3.2, 6.4, ZE + 2.6)); sheave.rotation.y = Math.PI / 2; sheave.userData.sheave = true; G.add(sheave);
  for (const x of [2.4, 4.0]) { const l = box(x, x + 0.14, 0, 9, ZE + 2.2, ZE + 2.36, MT.black); G.add(l); }
  G.add(box(2.3, 4.2, 6.3, 6.45, ZE + 2.2, ZE + 2.9, MT.black));
  const br = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4, 0.1), MT.black); br.position.copy(V(4.9, 5, ZE + 2.5)); br.rotation.z = 0.42; G.add(br);
}
// the great drum: two spoked flanges, a ribbed core of wound rope, a brake band; the spur gear on its shaft in front
function buildDrum(G, anim) {
  const d = new THREE.Group(); d.position.copy(V(DRUM.x, DRUM.y, 0)); G.add(d);
  const part = (o) => { o.position.z = 0; d.add(o); };
  const core = sh(new THREE.Mesh(new THREE.CylinderGeometry(DRUM.rc, DRUM.rc, DRUM.z1 - DRUM.z0, 28), MT.coil)); core.rotation.x = Math.PI / 2; core.position.z = -(DRUM.z0 + DRUM.z1) / 2; d.add(core);
  for (const z of [DRUM.z0, DRUM.z1]) { const w = wheel(DRUM.rf, 8, MT.red, 0.18); w.position.z = -z; d.add(w); const web = sh(new THREE.Mesh(new THREE.CylinderGeometry(DRUM.rf, DRUM.rf, 0.06, 28), MT.ironD)); web.rotation.x = Math.PI / 2; web.position.z = -z + (z === DRUM.z0 ? -0.12 : 0.12); }
  const band = sh(new THREE.Mesh(new THREE.TorusGeometry(DRUM.rf + 0.04, 0.07, 5, 40), MT.black)); band.position.z = -DRUM.z0 - 0.3; d.add(band);
  // the shaft stub out to the gear
  cylZ(G, 0.28, DRUM.z1, GEAR.z + 0.5, MT.iron, DRUM.x, DRUM.y);
  const gm = gearMesh(GEAR.rg, GEAR.ng, 0.2, 0.34, 6, MT.red); const g = new THREE.Group(); g.position.copy(V(DRUM.x, DRUM.y, GEAR.z)); g.add(gm); G.add(g);
  const bearing = (x, y, z) => { for (const s of [-0.34, 0.34]) G.add(box(x + s - 0.07, x + s + 0.07, 0, y - 0.2, z - 0.25, z + 0.25, MT.iron)); G.add(box(x - 0.5, x + 0.5, y - 0.45, y - 0.2, z - 0.3, z + 0.3, MT.iron)); };
  bearing(DRUM.x, DRUM.y, GEAR.z + 0.5); bearing(DRUM.x, DRUM.y, DRUM.z0 - 0.5); cylZ(G, 0.28, DRUM.z0 - 0.6, DRUM.z0, MT.iron, DRUM.x, DRUM.y);
  // the rope: off the top of the core, up to the slot and over the sheave outside
  const rope = sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(DRUM.x, DRUM.y + DRUM.rc + 0.05, 8.2), V(DRUM.x, 5.4, 14), V(DRUM.x, 6.0, ZE), V(DRUM.x, 7.4, ZE + 2.7)]), 24, 0.1, 5), MT.rope));
  G.add(rope); TX.rope.repeat.set(1, 28);
  const spin = (t) => -t * 0.45; // the drum's turn: reversed gear ratio against the pinion
  anim.push((t) => { const a = spin(t); d.rotation.z = a; g.rotation.z = a; TX.rope.offset.y = t * 0.45 * 1.4; TX.coil.offset.x = (t * 0.1) % 1; });
  return { gearRot: (t) => spin(t) };
}
// the engine: bedplate, cylinder and chest, piston rod, crosshead and guides, connecting rod, the crank and pinion on the shaft
function buildEngine(G, anim) {
  const z = ENG.z, sx = SHAFT.x, sy = SHAFT.y;
  G.add(box(-5.9, 1.2, 0, 0.6, z - 0.9, z + 0.9, MT.ironD, { uv: [1, 1] }));
  cylZ(G, 0.14, GEAR.z - 0.3, z + 0.9, MT.iron, sx, sy, 10);
  // the pinion: meshes the drum's gear
  const pg = new THREE.Group(); pg.position.copy(V(sx, sy, GEAR.z)); pg.add(gearMesh(GEAR.rp, GEAR.np, 0.2, 0.34, 0, MT.red)); G.add(pg);
  // cylinder, with its chest on top and covers
  const cyl = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.2, 18), MT.red)); cyl.rotation.z = Math.PI / 2; cyl.position.copy(V(-4.7, sy, z)); G.add(cyl);
  for (const x of [-5.8, -3.6]) { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.14, 18), MT.iron)); c.rotation.z = Math.PI / 2; c.position.copy(V(x, sy, z)); G.add(c); }
  G.add(box(-5.4, -4.0, sy + 0.55, sy + 1.1, z - 0.38, z + 0.38, MT.red)); G.add(box(-5.1, -4.3, sy + 1.1, sy + 1.55, z - 0.2, z + 0.2, MT.iron));
  // guides
  G.add(box(-3.6, -1.5, sy - 0.32, sy - 0.2, z - 0.28, z + 0.28, MT.ironD)); G.add(box(-3.6, -1.5, sy + 0.2, sy + 0.32, z - 0.28, z + 0.28, MT.ironD));
  // moving: piston rod and crosshead (one group each), the connecting rod, the crank disc with its pin and counterweight
  const rod = sh(new THREE.Mesh(new THREE.BoxGeometry(1, 0.13, 0.13), MT.iron)); G.add(rod);
  const head = box(-0.2, 0.2, -0.22, 0.22, -0.22, 0.22, MT.brass); G.add(head);
  const con = sh(new THREE.Mesh(new THREE.BoxGeometry(1, 0.2, 0.14), MT.iron)); G.add(con);
  const crank = new THREE.Group(); crank.position.copy(V(sx, sy, z - 0.45)); G.add(crank);
  const disc = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.22, 24), MT.red)); disc.rotation.x = Math.PI / 2; crank.add(disc);
  const wt = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.3, 12, 1, false, 0, 2.6), MT.ironD)); wt.rotation.x = Math.PI / 2; wt.position.z = 0.04; crank.add(wt);
  const pn = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.34, 8), MT.brass)); pn.rotation.x = Math.PI / 2; pn.position.set(ENG.r, 0, -0.05); crank.add(pn);
  anim.push((t) => {
    const th = t * 1.35, px = sx + ENG.r * Math.cos(th), py = sy + ENG.r * Math.sin(th);
    crank.rotation.z = th; pg.rotation.z = th + Math.PI / 10 * 0.5;
    const hx = px - Math.sqrt(ENG.L * ENG.L - (py - sy) ** 2);
    head.position.set(hx, sy, -z); con.position.set((px + hx) / 2, (py + sy) / 2, -z + 0.02);
    con.scale.set(Math.hypot(px - hx, py - sy), 1, 1); con.rotation.z = Math.atan2(py - sy, px - hx);
    rod.position.set((hx - 3.6) / 2, sy, -z); rod.scale.set(hx + 3.6, 1, 1);
  });
}
// the firebox against the left wall, a depth indicator on the end wall, the brake lever, the steam pipe, a ladder to the roof
function buildFurniture(G, anim) {
  // the firebox: a brick setting with an iron-framed arch; its fire is its own emissive texture
  G.add(box(-HX, -5.5, 0, 3.4, 3.4, 7.8, MT.brick, { uv: [1, 1] })); G.add(box(-HX + 1.4, -5.45, 3.4, 5.0, 4.4, 6.8, MT.iron));
  const f = (x0, x1, y0, y1) => G.add(box(x0, x1, y0, y1, 3.9, 4.0, MT.ironD)); void f;
  const fr = (y0, y1, z0, z1) => G.add(box(-5.55, -5.4, y0, y1, z0, z1, MT.ironD));
  fr(0.3, 0.5, 4.4, 6.8); fr(1.9, 2.1, 4.4, 6.8); fr(0.3, 2.1, 4.4, 4.6); fr(0.3, 2.1, 6.6, 6.8);
  const mouth = poly([[-5.49, 0.5, 4.6], [-5.49, 0.5, 6.6], [-5.49, 1.9, 6.6], [-5.49, 1.9, 4.6]], MT.flame, { uvFn: (p) => [(p[2] - 4.6) / 2, (p[1] - 0.5) / 1.4], face: [1, 0, 0] }); mouth.castShadow = false; G.add(mouth);
  // a flue stack through the roof
  G.add(box(-6.6, -5.9, 5.0, HT + 0.2, 5.2, 6.0, MT.iron)); for (const y of [5.6, 6.6]) G.add(box(-6.7, -5.8, y, y + 0.12, 5.1, 6.1, MT.ironD));
  // pressure gauge on the setting
  { const gz = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 18), MT.paper)); gz.rotation.z = Math.PI / 2; gz.position.copy(V(-5.45, 2.7, 4.8)); G.add(gz); const ring = sh(new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 5, 18), MT.brass)); ring.rotation.y = Math.PI / 2; ring.position.copy(V(-5.43, 2.7, 4.8)); G.add(ring); }
  // steam main: along the left wall at 3.6 m, down to the cylinder
  G.add(box(-HX + 0.4, -5.9, 3.5, 3.76, 7.9, 11.6, MT.timber)); G.add(box(-6.2, -5.9, 3.5, 3.76, 11.4, 11.8, MT.timber));
  G.add(box(-6.2, -5.9, 1.7, 3.76, 11.4, 11.8, MT.timber)); G.add(box(-6.2, -5.1, 1.5, 1.8, 11.4, 11.8, MT.timber));
  for (const z of [8.4, 9.6, 10.8]) G.add(box(-HX + 0.38, -5.85, 3.45, 3.81, z, z + 0.08, MT.brass));
  // the depth indicator on the end wall: a dial in a brass ring and a needle, and a ladder
  const dc = V(5.9, 3.2, ZE - 0.02);
  { const d = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.08, 28), MT.paper)); d.rotation.x = Math.PI / 2; d.position.copy(dc); G.add(d);
    const ring = sh(new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.08, 6, 28), MT.brass)); ring.position.copy(dc); G.add(ring);
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, tk = sh(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.04), MT.black)); tk.position.set(dc.x + Math.cos(a) * 0.76, dc.y + Math.sin(a) * 0.76, dc.z + 0.05); tk.rotation.z = a - Math.PI / 2; G.add(tk); }
    const nd = new THREE.Group(); nd.position.set(dc.x, dc.y, dc.z + 0.09); const nb = sh(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.03), MT.red)); nb.position.y = 0.3; nd.add(nb); G.add(nd);
    anim.push((t) => { nd.rotation.z = -1.1 - t * 0.045; });
    G.add(box(5.4, 6.4, 0.9, 1.0, ZE - 0.1, ZE, MT.ironD)); }
  // the brake lever: a post, a long handle with a red knob, a toothed quadrant, in front of the drum's left flange
  G.add(box(0.7, 0.9, 0, 0.5, 4.0, 4.3, MT.ironD)); G.add(box(0.76, 0.84, 0.5, 1.9, 4.05, 4.25, MT.iron));
  { const k = sh(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), MT.red)); k.position.copy(V(0.8, 2.05, 4.15)); G.add(k); const q = sh(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.04, 4, 16, Math.PI * 0.7), MT.ironD)); q.position.copy(V(0.8, 0.9, 4.15)); q.rotation.y = Math.PI / 2; q.rotation.z = 0.5; G.add(q); }
  // a ladder up the right wall to the roof
  for (const z of [15.2, 15.8]) G.add(box(HX - 0.12, HX - 0.06, 0, HT - 0.4, z, z + 0.06, MT.iron)); for (let y = 0.3; y < HT - 0.5; y += 0.34) G.add(box(HX - 0.1, HX - 0.06, y, y + 0.05, 15.2, 15.86, MT.iron));
}
// bulbs: a cable from the roof, a wire cage, a glowing bulb; each its own short warm pool
function buildLights(scene, G, anim) {
  BULBS.forEach(([x, y, z], k) => {
    G.add(box(x - 0.015, x + 0.015, y + 0.12, HT - 0.35, z - 0.015, z + 0.015, MT.black));
    cylY(G, 0.1, y - 0.1, y + 0.1, MT.lamp, x, z, 8); const cage = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 8, 1, true), MT.black)); cage.position.copy(V(x, y, z)); G.add(cage);
    const l = new THREE.PointLight(0xffd6a0, 12, 8.5, 2); l.position.copy(V(x, y - 0.18, z)); G.add(l);
  });
  const fire = new THREE.PointLight(0xff6a28, 10, 7.5, 2); fire.position.copy(V(-4.6, 1.3, 5.6)); G.add(fire);
  const dusk = new THREE.PointLight(0x8fb0e0, 7, 12, 1.4); dusk.position.copy(V(3.2, 6.0, ZE - 0.6)); G.add(dusk);
  const dd = new THREE.PointLight(0xffd6a0, 8, 9, 2); dd.position.copy(V(1.6, 3.6, 5.0)); G.add(dd);
  G.add(new THREE.HemisphereLight(0x5a6a90, 0x3a2c24, 1.5));
  anim.push((t) => { fire.intensity = 10 * (1 + 0.06 * Math.sin(t * 2.1) + 0.04 * Math.sin(t * 5.3 + 1)); drawFlame(t); });
}
const FG = [0, 0, 0];
function drawFlame(t) {
  const g = FLAME.c.getContext('2d'), img = g.createImageData(24, 20), tk = Math.floor(t * 8);
  for (let y = 0; y < 20; y++) for (let x = 0; x < 24; x++) {
    const arch = y < 5 && Math.abs(x - 11.5) > 11 - y * 1.4, bed = y >= 15, n = tnoise(x / 4 + tk * 0.5, y / 3 - tk * 0.9, 8), h = bed ? 0.5 + 0.4 * hash2(x >> 1, y) : Math.max(0, (1 - y / 15) * 0.95 + (n - 0.5) * 0.8 - Math.abs(x - 12) / 22),
      v = arch ? 0 : Math.min(1, h), c = v < 0.18 ? [30, 8, 6] : v < 0.5 ? [153, 58, 49] : v < 0.72 ? [163, 99, 40] : v < 0.9 ? [222, 185, 92] : [239, 223, 145], p = (y * 24 + x) * 4;
    img.data[p] = c[0]; img.data[p + 1] = c[1]; img.data[p + 2] = c[2]; img.data[p + 3] = 255;
  }
  g.putImageData(img, 0, 0); FLAME.t.needsUpdate = true; void FG;
}
// ---- the world, one per shot; the camera's yaw turns the whole hall about the eye -----------------------------------------
const worlds = new Map();
const shotOf = (P) => ({ vx: 140, vy: 96, f: 120, ex: -3.2, ey: 1.7, ez: 0, yaw: 0, ...P });
function world(P) {
  init();
  const p = shotOf(P), key = JSON.stringify([p.vx, p.vy, p.f, p.ex, p.ey, p.ez, p.yaw]); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), pivot = new THREE.Group(), G = new THREE.Group(), anim = []; scene.add(pivot); pivot.add(G);
  pivot.position.set(p.ex, p.ey, -p.ez); G.position.set(-p.ex, -p.ey, p.ez); pivot.rotation.y = (p.yaw * Math.PI) / 180;
  buildHall(G); buildDrum(G, anim); buildEngine(G, anim); buildFurniture(G, anim); buildLights(scene, G, anim);
  scene.fog = new THREE.Fog(0x000000, 12, 34);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: p.vx, vy: p.vy, f: p.f, eye: p.ey, ex: p.ex, ez: p.ez, near: 0.1, far: 80 });
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const w = world(P); w.update(fl.motion === false ? 1.2 : t);
  return K.frame(w.scene, w.cam, img, { fl, pal: palAt(), mask, spread: 0.05, grain: 0.012, edge: 0.35, crease: 0.12, ao: 0.4 });
}
const TAKES = [
  { id: 'KX1', name: 'One machine lowers the cages', area: 'form', refs: ['r12', 'r2', 'r4'],
    seen: 'r12: a cross-compound engine in a long brick hall, cylinders at one end, crank and flywheel at the other, the floor clear around it. r2: line shafting under heavy bearings. r4: the mechanic beside a steam pump, small against its cylinder.',
    rule: 'The engine house is one machine you can follow end to end: fire, cylinder, crank, gears, drum, rope out of the building.',
    apply: 'A firebox in the left wall, a steam main to a horizontal engine, its crank shaft carrying a pinion that drives the drum gear; the drum is the largest shape, its rope leaves over its top through a slot in the end wall.' },
  { id: 'KX2', name: 'The great drum and its rope', area: 'form', refs: ['r7', 'r6', 'r12'],
    seen: 'Piranesi’s giant wheel (r7) is a rim and arms seen nearly face-on, its mass lit from one side. Menzel’s rolling mill (r6) is made of a few huge iron parts and tiny men.',
    rule: 'The drum is a wheel big enough to dominate the room: two spoked flanges, a core wound with rope, and one rope that leaves toward the cages.',
    apply: 'Flanges of 2.6 m radius with eight arms, a ribbed core, a brake band, the rope off the top through the wall slot to a sheave outside.' },
  { id: 'KX3', name: 'Caged bulbs and a fire in the wall', area: 'light', refs: ['r13', 'r14', 'r18'],
    seen: 'r13 and r14: the firebox mouth is the brightest thing in a dark iron setting. r18: the glow of the pour falls on the floor and fumes round it and nothing else is lit.',
    rule: 'Electric work light is a handful of bare bulbs on cables, each a short pool; the only warm glow bigger than a bulb is the fire.',
    apply: 'Seven caged bulbs as short-range point lights, the firebox a second, redder light that flickers slowly, a cool fill from the dusk slot.' },
  { id: 'KX4', name: 'Brick, plate and riveted iron', area: 'texture', refs: ['r9', 'r10', 'r15'],
    seen: 'r9 and r10: rust-streaked steel with a darker seam. r15: cast panels with raised rims and domed rivets.',
    rule: 'One step of contrast at low frequency: brick courses, diamond tread on the floor, iron with a rivet row; no photo noise.',
    apply: 'Small canvas textures in world metres: brick 1 m, plate 1.2 m, iron with rivets, timber grain, rope lay.' },
  { id: 'KX5', name: 'Red gears in a warm dark', area: 'palette', refs: ['r19', 'r21', 'r6'],
    seen: 'Loutherbourg’s furnaces (r19) and Whistler’s (r21) keep their world to brown-black with a hot red-orange; Menzel (r6) the same in a mill.',
    rule: 'The room is brown-black brick and grey iron; the cast gears and wheel flanges are the red accent and the fire the only yellow.',
    apply: 'Red-lead band for gears, flanges and crank; brick and timber warm ramps; the dusk slot the only cool.' },
  { id: 'KX6', name: 'The crank turns the drum', area: 'motion', refs: ['r11', 'r12', 'r1'],
    seen: 'r11: the governor of a working engine; r12: crosshead and crank in a line. r1: a movement whose gears all turn at their own rates.',
    rule: 'Everything moves at the rate its size demands: the crank quick, the pinion with it, the big drum three times slower, the depth needle slowest.',
    apply: 'Crank 1.35 rad/s, pinion with it, drum and gear a third of that, rope lay scrolling, the needle drifting, the fire’s light breathing.' },
];
SCENES['kernel/x3t'] = {
  name: 'Winding engine house (three.js)',
  title: 'Kernel: the winding engine house at the pithead',
  card: 'NEW (X, three.js): band 3, the pithead: the winding engine house, the one machine that lowers every cage. Brick walls and an iron roof, a coal firebox in the wall, a horizontal engine whose crank turns a pinion that drives the great drum’s red spur gear; the drum’s rope runs up through a slot in the end wall to the headframe outside, where the last dusk is. Lit by caged bulbs and the fire. Camera: low, down the hall toward the drum, a step deeper than the mining town (dusk above) and above the shaft collar below.',
  layer: 'kernel',
  mode: 'cga16-muted',
  ramps: R,
  s2: { default: 0.8, flame: 0.92, lamp: 0.95, dusk: 0.8 },
  takes: TAKES,
  thumbs: [
    { label: 'down the hall: the drum right, the firebox left, the slot and its dusk far off', vx: 140, vy: 96, f: 120, ex: -3.2, ey: 1.7, ez: 0, yaw: 0, floor: { sy: [132, 164], sx: [40, 150], n: 3 } },
    { label: 'from the engine end, looking back: the red spur gear over the drum, the pinion at its foot', vx: 150, vy: 92, f: 120, ex: 0.9, ey: 1.5, ez: 14.2, yaw: 172, floor: { sy: [130, 164], sx: [20, 120], n: 3 } },
    { label: 'from the roof gallery: the whole hall laid out, drum, engine, fire', vx: 150, vy: 52, f: 100, ex: -0.5, ey: 5.6, ez: -0.5, yaw: -8, floor: { sy: [100, 150], sx: [60, 160], n: 3 } },
    { label: 'the engine, from the left of the hall: cylinder, guides, crank', vx: 150, vy: 90, f: 130, ex: -4.6, ey: 1.3, ez: 4.5, yaw: 32, floor: { sy: [124, 164], sx: [20, 160], n: 3 } },
    { label: 'from the roof gallery on the drum side: the drum from above, its rope running to the slot', vx: 150, vy: 70, f: 105, ex: 5.8, ey: 4.6, ez: 1.5, yaw: -24, floor: { sy: [118, 160], sx: [90, 280], n: 3 } },
    { label: 'the firebox, side on: the fire, the stack, the steam main', vx: 150, vy: 92, f: 125, ex: -1.5, ey: 1.5, ez: 5.0, yaw: -60, floor: { sy: [126, 164], sx: [30, 250], n: 3 } },
    { label: 'low at the drum’s near flange: the brake lever, the spokes and the rope-wound core', vx: 150, vy: 112, f: 150, ex: 2.0, ey: 0.9, ez: 3.0, yaw: 0, floor: { sy: [140, 166], sx: [10, 290], n: 3 } },
  ],
  pick: 0,
  pickWhy: 'The widest one: the firebox, the gear and drum and the slot with its dusk all in one frame, the lane open on the dark floor between engine and drum.',
  landed: {
    KX1: 'yes: in the picked shot the firebox glows at the left, the great drum and its flanges fill the right, the engine sits dark in the far middle; the pinion, gear and crank are seen close in shots 2 and 4.',
    KX2: 'yes: eight-armed red flanges around a rope-wound core are the biggest shape in shots 1, 3 and 7; the rope and the slot with the sheave in dusk blue show in shot 2 and small in shot 1.',
    KX3: 'partly: the firebox throws a red pool on the floor and the caged bulbs give faint warm pools, but the bulbs are tiny at 300 px and the room is mostly one warm brown-red.',
    KX4: 'yes: brick courses, diamond tread floor and riveted iron read as three different surfaces at one step of contrast each.',
    KX5: 'partly: gears and flanges are the red accent, but brick and firelight are also red-brown so the red does not stand apart; the dusk slot is the only cool.',
    KX6: 'yes: crank, crosshead and rod move, pinion and drum turn at different rates, the rope scrolls, the needle drifts; nothing flickers in the lane.',
  },
  render() { return { L: { amb: 0, key: { dir: [0, 0, 1], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
