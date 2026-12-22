// kernel/z4-3t (round 11: Z with board-marked concrete, chamfered and broken masses, a pit under the drum, toothed gears that mesh, a hot flickering fire and distinct lamps) was kernel/z3t (Y = X made richer: black riveted iron hall, red cast gears, firelight, glowing trace inlay, wet floor), was kernel/x3t: the winding engine house at the pithead (version X, the descent). The owner's kernel engine room, kept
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
  iron: ['#08090c', '#1f2227', '#3c4046', '#595e64', '#81878c', '#b3b1aa'], 'iron~w': ['#08090c', '#4c2817', '#79421e', '#a36328'], 'iron~c': ['#08090c', '#0f1836', '#1e2f60', '#3c4046'],
  plate: ['#08090c', '#1f2227', '#3c4046', '#595e64'], 'plate~w': ['#08090c', '#4c2817', '#79421e', '#a36328'],
  concrete: ['#08090c', '#1f2227', '#3c4046', '#595e64', '#81878c', '#b3b1aa'], 'concrete~w': ['#08090c', '#3c4046', '#79421e', '#a36328', '#deb95c'], 'concrete~c': ['#08090c', '#0f1836', '#1e2f60', '#3c4046'],
  gauge: ['#08090c', '#0a3a28', '#2a6a3a', '#7fc06a', '#cfe8a0'],
  alarm: ['#451816', '#993a31', '#d6584a', '#ffb0a0'],
  redlead: ['#08090c', '#451816', '#702722', '#993a31', '#bd6251', '#d6917a'], 'redlead~w': ['#08090c', '#451816', '#993a31', '#d6917a'],
  timber: ['#08090c', '#4c2817', '#79421e', '#a36328'],
  rope: ['#4c2817', '#79421e', '#c68b39', '#deb95c'],
  brass: ['#4c2817', '#a36328', '#deb95c', '#efdf91'],
  lamp: ['#c68b39', '#deb95c', '#efdf91'],
  flame: ['#451816', '#702722', '#993a31', '#a36328', '#deb95c', '#efdf91'],
  paper: ['#1f2227', '#81878c', '#b3b1aa', '#e1ded5'],
};
const BANDS = [['dusk'], ['brick', 'brick~w', 'brick~c'], ['iron', 'iron~w', 'iron~c'], ['plate', 'plate~w'], ['concrete', 'concrete~w', 'concrete~c'], ['gauge'], ['alarm'], ['redlead', 'redlead~w'], ['timber'], ['rope'], ['brass'], ['lamp'], ['flame'], ['paper']];
const S2TO = { dusk: { s2To: '#1e2f60', s2k: 0.3 }, brick: { s2To: '#451816', s2k: 0.35 }, redlead: { s2To: '#451816', s2k: 0.3 }, timber: { s2To: '#4c2817', s2k: 0.35 },
  rope: { s2To: '#4c2817', s2k: 0.3 }, flame: { s2To: '#993a31', s2k: 0.25, s2s: 0.95 }, lamp: { s2To: '#79421e', s2k: 0.2, s2s: 0.95 }, brass: { s2To: '#4c2817', s2k: 0.3 } };
let PAL0 = null;
const palAt = () => (PAL0 ??= K.palette(BANDS.map((n) => ({ name: n[0], ramp: n[0], ramps: n.map((x) => R[x]), cool: false, ...S2TO[n[0]] })), { mode: 'cga16-muted' }));

// ---- textures (one step of contrast, low frequency) --------------------------------------------------------------------
const streak = (x, y, n, k = 22) => tnoise(x / 2.2 + n * 3.1, y / k, 16); // vertical soot / rust runs
const TEX = {
  brick: () => canvasTex(64, (x, y) => { const r = Math.floor(y / 8), o = r & 1 ? 8 : 0, u = (x + o) % 16; if (y % 8 === 0 || u === 0) return 0.4 + hash2(x, y) * 0.12;
    const b = hash2(Math.floor((x + o) / 16), r), chip = hash2(x * 5, y * 3) > 0.955 ? 0.5 : 1; return (0.78 + (b - 0.5) * 0.5) * chip * (1 - 0.45 * Math.max(0, streak(x, y, 1) - 0.45) * 2); }),
  plate: () => canvasTex(64, (x, y) => (x < 1 || y < 1 ? 0.4 : (((x + y) % 8 < 2 && (x - y + 64) % 8 < 2 ? 1.0 : 0.8) + (hash2(x >> 3, y >> 3) - 0.5) * 0.3) * (1 - 0.5 * Math.max(0, streak(x, y, 2) - 0.5) * 2) * (hash2(x * 7, y * 5) > 0.96 ? 0.55 : 1))),
  iron: () => canvasTex(32, (x, y) => (0.74 + (tnoise(x / 4, y / 4, 8) - 0.5) * 0.45 + (hash2(x * 3, y >> 1) > 0.965 ? 0.3 : 0) + (x % 16 === 3 && y % 16 === 3 ? 0.35 : 0)) * (1 - 0.45 * Math.max(0, streak(x, y, 3, 12) - 0.5) * 2)),
  grain: () => canvasTex(32, (x, y) => 0.8 + (hash2(y, 5) - 0.5) * 0.3 + (hash2(x >> 1, y >> 3) - 0.5) * 0.15),
  board: () => canvasTex(64, (x, y) => { // board-marked concrete: 8 px boards (0.4 m), grain, tie-holes, spalled patches
    const r = y >> 3, seam = y % 8 === 0 ? 0.42 : 1, off = (hash2(r, 7) - 0.5) * 0.3, grain = 0.5 + 0.5 * tnoise(x / 14 + r * 5, y / 1.5, 16);
    const joint = (x + r * 21) % 32 === 0 ? 0.55 : 1, tie = (x % 32 > 13 && x % 32 < 18 && y % 32 > 13 && y % 32 < 18) ? 0.28 : 1;
    const spall = tnoise(x / 8 + 3, y / 8 + 1, 8) > 0.66 ? 0.5 : 1, run = 1 - 0.55 * Math.max(0, streak(x, y, 4, 14) - 0.5) * 2;
    return (0.62 + off + grain * 0.3) * seam * joint * tie * spall * run * (hash2(x * 5, y * 3) > 0.97 ? 0.6 : 1); }),
  rope: () => canvasTex(16, (x, y) => ((x + y * 2) % 8 < 4 ? 0.95 : 0.55)),
  panel: () => canvasTex(64, (x, y) => { const px = x % 32, py = y % 32; if (px < 1 || py < 1) return 0.3; if (px === 2 || px === 29) if (py === 2 || py === 29) return 1.15; if (py === 31 || px === 31) return 0.95;
    const rust = Math.max(0, streak(x, y, hash2(x >> 5, 9) * 4, 26) - 0.42) * 2, soot = Math.max(0, tnoise(x / 9, y / 13, 64 / 9) - 0.5) * 1.4;
    return (0.74 + (hash2(x >> 5, y >> 5) - 0.5) * 0.4 + (tnoise(x / 4, y / 5, 64 / 4) - 0.5) * 0.3) * (1 - 0.55 * rust) * (1 - 0.5 * soot) * (hash2(x * 3, y * 11) > 0.975 ? 0.5 : 1); }),
  floor: () => canvasTex(64, (x, y) => { const dia = ((x + y) % 10 < 2 || (x - y + 640) % 10 < 2) ? 1.0 : 0.72; const cell = hash2(x >> 4, y >> 4); const oil = tnoise(x / 8, y / 8, 64 / 8) < 0.42 ? 0.5 : 1;
    return dia * (0.7 + cell * 0.3) * oil * (hash2(x * 13, y * 7) > 0.94 ? 0.6 : 1) - (x % 16 === 0 || y % 16 === 0 ? 0.28 : 0); }),
  stone: () => canvasTex(32, (x, y) => (0.62 + (tnoise(x / 3, y / 3, 11) - 0.5) * 0.6) * (hash2(x * 5, y * 9) > 0.93 ? 0.55 : 1)),
  cloth: () => canvasTex(32, (x, y) => 0.68 + 0.14 * Math.sin(x * 0.9 + Math.sin(y * 0.4) * 2) + ((x + y) % 2 ? 0.04 : 0) - 0.3 * Math.max(0, streak(x, y, 5) - 0.5)),
  sign: () => canvasTex(64, (x, y) => (y < 4 || y > 27 || x < 3 || x > 60 ? 0.3 : (((x >> 2) % 3 === 0 && y > 9 && y < 22) || (y > 23 && y < 25) ? 0.2 : 0.7) * (1 - 0.5 * Math.max(0, streak(x, y, 6) - 0.45) * 2))),
  coil: () => canvasTex(16, (x, y) => (x % 4 === 0 ? 0.45 : 0.78)),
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
  const TRACE = canvasTex(64, (x, y) => { const g = (x % 16 === 8 || y % 16 === 8) && hash2(x >> 4, y >> 4) > 0.45 ? 1 : 0, node = (x % 16 === 8 && y % 16 === 8) ? 1 : 0; return node ? [255, 214, 120] : g ? [214, 100, 40] : [16, 10, 10]; }, { h: 32, colour: true });
  TRACE.wrapS = TRACE.wrapT = THREE.RepeatWrapping;
  MT = {
    tile: M('plate', '#4e5258', { map: TX.plate }), marble: M('plate', '#5a5e64', { map: TX.stone }), cloth: M('redlead', '#8a3a30', { map: TX.cloth }), sign: M('redlead', '#9a5a48', { map: TX.sign }), coal: M('iron', '#2a2c30', { map: TX.stone }), barrel: M('redlead', '#7a3a2a', { map: TX.iron }), chain: M('iron', '#4a4e54', {}), glass: M('lamp', '#9fb8d8', { emissive: '#4a6a9a', phong: true, shininess: 120, specular: 0xffffff }),
    brick: M('brick', '#9a3a2c', { map: TX.brick }), wall: M('iron', '#5c6068', { map: TX.panel }), floor: M('plate', '#6a6e74', { map: TX.floor, phong: true, shininess: 12, specular: 0x221a14 }), plate: M('plate', '#62666c', { map: TX.plate }), iron: M('iron', '#74787e', { map: TX.iron }), ironD: M('iron', '#42464c', { map: TX.iron }),
    red: M('redlead', '#d0503a', { map: TX.iron, phong: true, shininess: 14, specular: 0x331a14 }), trace: M('flame', '#ffffff', { map: TRACE, flat: '#993a31', emissive: '#ffffff' }), timber: M('timber', '#6a4220', { map: TX.grain }), rope: M('rope', '#b08038', { map: TX.rope }), coil: M('rope', '#5a3a20', { map: TX.coil }),
    brass: M('brass', '#a87a38', { phong: true, shininess: 20, specular: 0x554422 }), lamp: M('lamp', '#efdf91', { emissive: '#efdf91' }), paper: M('paper', '#8e897e', {}), black: M('iron', '#08090c', {}),
    conc: M('concrete', '#aab0b8', { map: TX.board }), concD: M('concrete', '#767a82', { map: TX.board }), glowg: M('gauge', '#cfe8a0', { emissive: '#cfe8a0' }), alarm: M('alarm', '#ffb0a0', { emissive: '#ffb0a0' }), rebar: M('iron', '#6a4a30', {}),
    sky: M('dusk', '#ffffff', { map: dusk, flat: '#79421e', emissive: '#ffffff' }),
    flame: M('flame', '#ffffff', { map: FLAME.t, flat: '#c68b39', emissive: '#ffffff' }),
  };
  MT.trace.emissiveMap = TRACE; MT.sky.emissiveMap = dusk; MT.flame.emissiveMap = FLAME.t;
}
// ---- geometry helpers ------------------------------------------------------------------------------------------------
const sh = K.shadowed;
function cylZ(G, r, z0, z1, m, x, y, n = 20) { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, Math.abs(z1 - z0), n), m)); c.rotation.x = Math.PI / 2; c.position.copy(V(x, y, (z0 + z1) / 2)); G.add(c); return c; }
function cylY(G, r, y0, y1, m, x, z, n = 12) { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, n), m)); c.position.copy(V(x, (y0 + y1) / 2, z)); G.add(c); return c; }
// an outline extruded: pts are [p,q] pairs in scene metres; axis 'z' (p=x, q=y), 'x' (p=z, q=y) or 'y' (p=x, q=z); l0..l1 along the axis
function prism(axis, pts, l0, l1, m, uv = [1.2, 1.2]) {
  const s = new THREE.Shape(); pts.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth: l1 - l0, bevelEnabled: false });
  if (axis === 'z') g.translate(0, 0, -l1); else if (axis === 'x') { g.rotateY(Math.PI / 2); g.translate(l0, 0, 0); } else { g.rotateX(-Math.PI / 2); g.translate(0, l0, 0); }
  K.worldUV(g, uv[0], uv[1]);
  return sh(new THREE.Mesh(g, m));
}
// a chamfered box; c is the chamfer per corner [--, +-, ++, -+] in (p, q): a big one reads as a broken corner
function cbox(axis, x0, x1, y0, y1, z0, z1, m, c = 0.1, uv = [1.2, 1.2]) {
  const cs = Array.isArray(c) ? c : [c, c, c, c];
  const [p0, p1, q0, q1, l0, l1] = axis === 'z' ? [x0, x1, y0, y1, z0, z1] : axis === 'x' ? [z0, z1, y0, y1, x0, x1] : [x0, x1, z0, z1, y0, y1];
  const pts = [[p0 + cs[0], q0], [p1 - cs[1], q0], [p1, q0 + cs[1]], [p1, q1 - cs[2]], [p1 - cs[2], q1], [p0 + cs[3], q1], [p0, q1 - cs[3]], [p0, q0 + cs[0]]];
  return prism(axis, pts, l0, l1, m, uv);
}
// a toothed ring (a flange's rim gear): teeth outside radius rr, hole of radius rr
function ringGear(rr, th, n, t, m) {
  const s = new THREE.Shape(), step = (Math.PI * 2) / n;
  for (let i = 0; i < n; i++) for (const [da, r] of [[-0.3, rr], [-0.16, rr + th], [0.16, rr + th], [0.3, rr]]) { const a = (i + da) * step, p = [Math.cos(a) * r, Math.sin(a) * r]; if (i === 0 && da === -0.3) s.moveTo(...p); else s.lineTo(...p); }
  s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, rr - 0.02, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 8 }); g.translate(0, 0, -t / 2); K.worldUV(g, 1, 1);
  return sh(new THREE.Mesh(g, m));
}
// a gear as one extruded outline: trapezoid teeth, pockets between its arms (axis along z, thickness t)
function gearMesh(R, n, th, t, pockets, m, brk = -1) {
  const s = new THREE.Shape(), step = (Math.PI * 2) / n;
  for (let i = 0; i < n; i++) {
    const a = i * step;
    for (const [da, r0] of [[-0.27, R - th], [-0.13, R], [0.13, R], [0.27, R - th]]) { const rr = i === brk && Math.abs(da) < 0.2 ? R - th * 0.55 : r0, p = [Math.cos(a + da * step * 1.6) * rr, Math.sin(a + da * step * 1.6) * rr]; if (i === 0 && da === -0.27) s.moveTo(...p); else s.lineTo(...p); }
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
  // the floor, with a pit under the drum (x 1.4..5.0, z 6.85..10.1, 0.7 m down) so the rim gears turn clear of it
  const PIT = [1.4, 5.0, 6.85, 10.1];
  G.add(box(-HX, HX, -1.0, 0, -1, PIT[2], MT.floor, { uv: [1.2, 1.2] })); G.add(box(-HX, HX, -1.0, 0, PIT[3], ZE, MT.floor, { uv: [1.2, 1.2] }));
  G.add(box(-HX, PIT[0], -1.0, 0, PIT[2], PIT[3], MT.floor, { uv: [1.2, 1.2] })); G.add(box(PIT[1], HX, -1.0, 0, PIT[2], PIT[3], MT.floor, { uv: [1.2, 1.2] }));
  G.add(box(PIT[0], PIT[1], -1.0, -0.7, PIT[2], PIT[3], MT.black));
  for (const s of [-1, 1]) G.add(box(s > 0 ? HX : -HX - 0.4, s > 0 ? HX + 0.4 : -HX, 0, HT, -1, ZE, MT.conc, { uv: [1.0, 1.0] }));
  const wall = (x0, x1, y0, y1) => G.add(box(x0, x1, y0, y1, ZE, ZE + 0.4, MT.conc, { uv: [1.0, 1.0] }));
  wall(-HX, SLOT[0], 0, HT); wall(SLOT[1], HX, 0, HT); wall(SLOT[0], SLOT[1], 0, SLOT[2]); wall(SLOT[0], SLOT[1], SLOT[3], HT);
  // pilasters on the long walls (a buttress each 5 m)
  // heavy chamfered piers (the right wall's last one broken off with its rebar showing), a footing each, and deep battered beams across the roof
  for (const [s, z, broken] of [[-1, 13.0, 0], [-1, 17.4, 0], [1, 11.9, 0], [1, 17.2, 1]]) {
    const x0 = s > 0 ? HX - 0.6 : -HX, x1 = s > 0 ? HX : -HX + 0.6, top = broken ? 4.7 : HT - 0.7;
    G.add(cbox('y', x0, x1, 0.42, top, z, z + 1.3, MT.conc, broken ? [0.18, 0.18, 0.18, 0.18] : 0.16));
    G.add(cbox('y', s > 0 ? HX - 0.72 : -HX, s > 0 ? HX : -HX + 0.72, 0, 0.45, z - 0.12, z + 1.42, MT.concD, broken ? [0.12, 0.3, 0.1, 0.1] : 0.1));
    if (broken) { for (const [dx, dz] of [[0.18, 0.2], [0.42, 0.45], [0.18, 0.7], [0.42, 1.0], [0.2, 1.1]]) cylY(G, 0.022, top - 0.2, top + 0.55 + dx, MT.rebar, x0 + dx, z + dz, 5); for (const [rx, rz, rs] of [[6.0, 16.6, 0.3], [5.5, 18.8, 0.22], [6.2, 19.0, 0.16], [5.7, 16.9, 0.2]]) { const c = sh(new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 0), MT.concD)); c.position.copy(V(rx, rs * 0.7, rz)); c.rotation.set(rx, rz, 0); G.add(c); } }
  }
  for (const [z0, z1] of [[3.2, 3.85], [8.4, 9.05], [12.85, 13.4], [17.5, 18.15]]) G.add(prism('x', [[z0, HT], [z1, HT], [z1 - 0.13, HT - 0.72], [z0 + 0.13, HT - 0.72]], -HX, HX, MT.conc));
  // red-lead dado rail and cornice along the walls, and the glowing trace inlay (the abstract blend: the wall is a board)
  for (const s of [-1, 1]) { const x0 = s > 0 ? HX - 0.06 : -HX + 0.0, x1 = s > 0 ? HX : -HX + 0.06; G.add(box(Math.min(x0, x1) - (s > 0 ? 0.06 : 0), Math.max(x0, x1) + (s > 0 ? 0 : 0.06), 0, 0.7, 1, ZE - 0.2, MT.tile)); G.add(box(Math.min(x0, x1) - (s > 0 ? 0.06 : 0), Math.max(x0, x1) + (s > 0 ? 0 : 0.06), HT - 0.7, HT - 0.45, 1, ZE - 0.2, MT.red)); }
  for (const s of [-1, 1]) { const tr = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 1.1), MT.trace); tr.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; tr.position.copy(V(s > 0 ? HX - 0.01 : -HX + 0.01, 2.6, s > 0 ? 15.5 : 11.5)); MT.trace.map.repeat.set(2, 1); G.add(tr); }
  // marble plinth under the drum, an enamel sign and a trace panel on the end wall, a tarped crate stack, glass gauge tubes
  G.add(box(-6.4, -2.6, 4.2, 5.4, ZE - 0.08, ZE, MT.sign, { uv: [1, 1] }));
  { const tp = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), MT.trace); tp.position.copy(V(-3.0, 2.2, ZE - 0.02)); tp.rotation.y = Math.PI; MT.trace.map.repeat.set(2, 1); G.add(tp); }
  G.add(box(4.6, 6.7, 0, 1.0, 14.0, 16.2, MT.timber, { uv: [1, 1] })); { const tarp = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.5, 2.5), MT.cloth); tarp.position.copy(V(5.65, 1.2, 15.1)); tarp.rotation.z = 0.08; G.add(tarp); }
  for (const x of [-1.1, -0.8, -0.5]) cylY(G, 0.06, 0.8, 2.4, MT.glass, x, ZE - 0.3, 8);
  // wall-mounted idler gears, red, turning with the drum
  for (const [x, y, z, r, n, k] of [[HX - 0.2, 4.7, 7.5, 1.5, 22, 1], [HX - 0.2, 2.5, 5.2, 0.8, 12, -1.8]]) { const gg = new THREE.Group(); gg.position.copy(V(x, y, z)); gg.rotation.y = Math.PI / 2; const gm = gearMesh(r, n, 0.3, 0.22, r > 1 ? 5 : 0, MT.red, r > 1 ? 4 : -1); gg.add(gm); G.add(gg); (G.userData.idlers ??= []).push([gm, k]); }
  // the roof: a deck, and an iron truss every 5 m with a tie beam
  G.add(box(-HX, HX, HT, HT + 0.2, -1, ZE, MT.ironD, { uv: [1, 1] }));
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
function buildPuddles(G, anim) {
  const P0 = palAt(), wm = K.water(P0.band('iron'), '#7a7e86', { shine: 140, dark: 1.1 }), edge = mat(P0.band('iron'), '#595e64', {});
  for (const [x0, x1, z0, z1] of [[-3.9, -1.6, 4.6, 8.6], [0.3, 2.3, 2.2, 4.8], [-2.2, 0.0, 12.5, 15.5]]) { const w = K.waterSurface(x0, x1, z0, z1, 0.012, wm, edge, { edgeW: 0.03 }); G.add(w.group); anim.push((t) => w.tick(t)); }
}
// the great drum: two spoked flanges, a ribbed core of wound rope, a brake band; the spur gear on its shaft in front
function buildDrum(G, anim) {
  const d = new THREE.Group(); d.position.copy(V(DRUM.x, DRUM.y, 0)); G.add(d);
  const part = (o) => { o.position.z = 0; d.add(o); };
  const core = sh(new THREE.Mesh(new THREE.CylinderGeometry(DRUM.rc, DRUM.rc, DRUM.z1 - DRUM.z0, 28), MT.coil)); core.rotation.x = Math.PI / 2; core.position.z = -(DRUM.z0 + DRUM.z1) / 2; d.add(core);
  for (const z of [DRUM.z0, DRUM.z1]) { const w = wheel(DRUM.rf, 8, MT.red, 0.18); w.position.z = -z; d.add(w); const web = sh(new THREE.Mesh(new THREE.CylinderGeometry(DRUM.rf, DRUM.rf, 0.06, 28), MT.ironD)); web.rotation.x = Math.PI / 2; web.position.z = -z + (z === DRUM.z0 ? -0.12 : 0.12); }
  for (const z of [DRUM.z0, DRUM.z1]) { const rg = ringGear(DRUM.rf + 0.1, 0.3, 40, 0.2, MT.iron); rg.position.z = -z; d.add(rg); }
  const band = sh(new THREE.Mesh(new THREE.TorusGeometry(DRUM.rf + 0.04, 0.07, 5, 40), MT.black)); band.position.z = -DRUM.z0 - 0.3; d.add(band);
  // the shaft stub out to the gear
  cylZ(G, 0.28, DRUM.z1, GEAR.z + 0.5, MT.iron, DRUM.x, DRUM.y);
  const gm = gearMesh(GEAR.rg + 0.18, GEAR.ng, 0.36, 0.34, 6, MT.red); const g = new THREE.Group(); g.position.copy(V(DRUM.x, DRUM.y, GEAR.z)); g.add(gm); G.add(g);
  const bearing = (x, y, z) => { for (const s of [-0.34, 0.34]) G.add(box(x + s - 0.07, x + s + 0.07, 0, y - 0.2, z - 0.25, z + 0.25, MT.iron)); G.add(box(x - 0.5, x + 0.5, y - 0.45, y - 0.2, z - 0.3, z + 0.3, MT.iron)); };
  bearing(DRUM.x, DRUM.y, GEAR.z + 0.5); bearing(DRUM.x, DRUM.y, DRUM.z0 - 0.5); cylZ(G, 0.28, DRUM.z0 - 0.6, DRUM.z0, MT.iron, DRUM.x, DRUM.y);
  // the rope: off the top of the core, up to the slot and over the sheave outside
  const rope = sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(DRUM.x, DRUM.y + DRUM.rc + 0.05, 8.2), V(DRUM.x, 5.4, 14), V(DRUM.x, 6.0, ZE), V(DRUM.x, 7.4, ZE + 2.7)]), 24, 0.1, 5), MT.rope));
  G.add(rope); TX.rope.repeat.set(1, 28);
  const spin = (t) => -t * 0.45; // the drum's turn: reversed gear ratio against the pinion
  anim.push((t) => { const a = spin(t); for (const [m, k] of G.userData.idlers ?? []) m.rotation.z = a * k * 1.2; d.rotation.z = a; g.rotation.z = a; TX.rope.offset.y = t * 0.45 * 1.4; TX.coil.offset.x = (t * 0.1) % 1; });
  return { gearRot: (t) => spin(t) };
}
// the engine: bedplate, cylinder and chest, piston rod, crosshead and guides, connecting rod, the crank and pinion on the shaft
function buildEngine(G, anim) {
  const z = ENG.z, sx = SHAFT.x, sy = SHAFT.y;
  G.add(cbox('z', -5.9, 1.2, 0, 0.6, z - 0.9, z + 0.9, MT.concD, [0.05, 0.05, 0.28, 0.05], [1, 1]));
  cylZ(G, 0.14, GEAR.z - 0.3, z + 0.9, MT.iron, sx, sy, 10);
  // the pinion: meshes the drum's gear
  const pg = new THREE.Group(); pg.position.copy(V(sx, sy, GEAR.z)); pg.add(gearMesh(GEAR.rp + 0.18, GEAR.np, 0.36, 0.34, 0, MT.red)); G.add(pg);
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
    crank.rotation.z = th; pg.rotation.z = th - 0.049;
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
  const mouth = poly([[-5.49, 0.5, 4.6], [-5.49, 0.5, 6.6], [-5.49, 1.55, 6.6], [-5.49, 1.8, 6.25], [-5.49, 1.9, 5.6], [-5.49, 1.8, 4.95], [-5.49, 1.55, 4.6]], MT.flame, { uvFn: (p) => [(p[2] - 4.6) / 2, (p[1] - 0.5) / 1.4], face: [1, 0, 0] }); mouth.castShadow = false; G.add(mouth);
  // a flue stack through the roof
  G.add(box(-6.6, -5.9, 5.0, HT + 0.2, 5.2, 6.0, MT.iron)); for (const y of [5.6, 6.6]) G.add(box(-6.7, -5.8, y, y + 0.12, 5.1, 6.1, MT.ironD));
  // pressure gauge on the setting
  // three glowing gauges (a light source each: green dials with a black needle) in brass rings
  for (const z of [4.8, 5.6, 6.4]) { const gz = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 18), MT.glowg)); gz.rotation.z = Math.PI / 2; gz.position.copy(V(-5.45, 2.7, z)); G.add(gz); const ring = sh(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.04, 5, 18), MT.brass)); ring.rotation.y = Math.PI / 2; ring.position.copy(V(-5.42, 2.7, z)); G.add(ring); const nd = sh(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.05, 0.4), MT.black)); nd.position.copy(V(-5.41, 2.7, z)); nd.rotation.x = (z - 4.8) * 0.9 + 0.5; G.add(nd); }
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
// grit: the clutter of a working, never-cleaned room. Overhead pipe runs with red valve wheels, a hanging chain and
// hook, a coal heap and shovel at the firebox, rust drums, scrap plate, cable swags, a grating over the drain.
function buildGrit(G, anim) {
  // overhead pipe runs along the hall (z), crossing mains, drops with valve wheels
  for (const [x, y, r] of [[-5.3, HT - 0.9, 0.16], [-4.8, HT - 1.15, 0.1], [5.2, HT - 1.0, 0.13]]) { cylZ(G, r, -1, ZE - 0.3, MT.iron, x, y, 8); for (let z = 1; z < ZE - 1; z += 3.2) cylZ(G, r + 0.05, z, z + 0.14, MT.ironD, x, y, 8); }
  for (const z of [6.0, 12.6]) { const c = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 10.6, 8), MT.iron)); c.rotation.z = Math.PI / 2; c.position.copy(V(0, HT - 0.6, z)); G.add(c); }
  for (const [x, z, y0] of [[-5.3, 6.0, 2.6], [5.2, 12.6, 2.2], [-2.2, 6.0, 3.0]]) {
    cylY(G, 0.08, y0, HT - 0.6, MT.iron, x, z, 8); cylY(G, 0.13, y0 + 0.2, y0 + 0.32, MT.ironD, x, z, 8);
    const w = wheel(0.32, 5, MT.red, 0.05); w.position.copy(V(x, y0 + 0.9, z + 0.14)); G.add(w);
  }
  // a chain hanging from a roof beam over the drum's near side, a hook and a hanging pulley block
  for (let k = 0; k < 15; k++) { const l = sh(new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 4, 8), MT.chain)); l.scale.set(1, 1.5, 1); l.position.copy(V(-1.4, HT - 0.5 - k * 0.15, 7.6)); l.rotation.y = k & 1 ? 0 : Math.PI / 2; G.add(l); }
  { const hk = sh(new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 5, 12, Math.PI * 1.5), MT.chain)); hk.position.copy(V(-1.4, HT - 0.5 - 15 * 0.15 - 0.2, 7.6)); hk.rotation.y = Math.PI / 2; G.add(hk); }
  G.add(box(-1.65, -1.15, HT - 0.55, HT - 0.35, 7.4, 7.8, MT.ironD));
  // the coal heap and a shovel against the firebox setting, a coal scatter on the floor
  { const g = new THREE.IcosahedronGeometry(0.9, 1), pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const k = 0.78 + hash2(Math.round(pos.getX(i) * 20), Math.round(pos.getZ(i) * 20 + pos.getY(i) * 7)) * 0.4; pos.setXYZ(i, pos.getX(i) * k * 1.35, Math.max(0, pos.getY(i)) * k * 0.9, pos.getZ(i) * k); } g.computeVertexNormals();
    const h = sh(new THREE.Mesh(g, MT.coal)); h.position.copy(V(-6.0, 0, 2.0)); h.scale.set(0.8, 0.9, 0.8); G.add(h); }
  for (let k = 0; k < 14; k++) { const c = sh(new THREE.Mesh(new THREE.DodecahedronGeometry(0.07 + hash2(k, 3) * 0.06, 0), MT.coal)); c.position.copy(V(-6.5 + hash2(k, 1) * 1.6, 0.06, 0.8 + hash2(k, 2) * 2.6)); c.rotation.set(k, k * 2, 0); G.add(c); }
  G.add(box(-5.1, -5.04, 0.1, 1.4, 2.3, 2.36, MT.timber)); G.add(box(-5.22, -4.92, 0.0, 0.28, 2.15, 2.55, MT.iron));
  // rust drums and scrap plate
  for (const [x, z, h] of [[5.7, 3.4, 1.0], [6.3, 4.3, 0.9], [5.9, 11.0, 1.0]]) { cylY(G, 0.42, 0, h, MT.barrel, x, z, 12); cylY(G, 0.44, h * 0.3, h * 0.3 + 0.07, MT.ironD, x, z, 12); cylY(G, 0.44, h * 0.7, h * 0.7 + 0.07, MT.ironD, x, z, 12); }
  { const sp = box(5.2, 6.7, 0.0, 0.5, 6.4, 6.46, MT.plate); sp.rotation.z = 0.0; G.add(sp); const lean = box(6.3, 6.9, 0, 2.0, 7.2, 7.26, MT.plate); lean.rotation.z = -0.2; G.add(lean); }
  G.add(box(-1.9, 0.1, 0.0, 0.04, 9.6, 11.2, MT.ironD)); for (let x = -1.8; x < 0.1; x += 0.22) G.add(box(x, x + 0.05, 0.04, 0.08, 9.6, 11.2, MT.black));
  // cable swags on the right wall and one drooping across the hall
  for (let k = 0; k < 3; k++) { const c = sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(HX - 0.1, HT - 1.2 - k * 0.12, 1.5), V(HX - 0.1, HT - 2.0 - k * 0.12, 4.5), V(HX - 0.1, HT - 1.3 - k * 0.12, 8)]), 14, 0.04, 4), MT.black)); G.add(c); }
  { const c = sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-HX + 0.1, HT - 1.0, 14.5), V(-1.5, HT - 2.2, 14.5), V(HX - 0.1, HT - 1.1, 14.5)]), 20, 0.05, 4), MT.black)); G.add(c); }
}
// bulbs: a cable from the roof, a wire cage, a glowing bulb; each its own short warm pool
function buildLights(scene, G, anim) {
  BULBS.forEach(([x, y, z], k) => {
    G.add(box(x - 0.015, x + 0.015, y + 0.12, HT - 0.35, z - 0.015, z + 0.015, MT.black));
    cylY(G, 0.1, y - 0.1, y + 0.1, MT.lamp, x, z, 8); const cage = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 8, 1, true), MT.black)); cage.position.copy(V(x, y, z)); G.add(cage);
    const l = new THREE.PointLight(0xffc880, 15, 8.5, 2); l.position.copy(V(x, y - 0.18, z)); G.add(l);
  });
  const fire = new THREE.PointLight(0xff6a1a, 80, 13, 2); fire.position.copy(V(-4.4, 1.3, 5.6)); fire.castShadow = true; fire.shadow.mapSize.set(512, 512); fire.shadow.bias = -0.002; fire.shadow.radius = 3; G.add(fire);
  const ember = new THREE.PointLight(0xff3a10, 16, 5, 2); ember.position.copy(V(-4.0, 0.3, 5.6)); G.add(ember);
  // a second, faster fire light that stays near the firebox wall (short range) so the flicker stays out of the cursor lane
  const lick = new THREE.PointLight(0xff8a2a, 30, 3.4, 2); lick.position.copy(V(-5.1, 1.2, 5.6)); G.add(lick);
  // the gauges' green glow, the red beacon on the far left pier and two caged wall lamps (each its own colour and pool)
  const gl = new THREE.PointLight(0x50d080, 7, 3.6, 2); gl.position.copy(V(-5.1, 2.7, 5.6)); G.add(gl);
  const bc = new THREE.PointLight(0xff3020, 9, 5.5, 2); bc.position.copy(V(-6.0, 4.2, 13.6)); G.add(bc);
  { const b = sh(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), MT.alarm)); b.position.copy(V(-6.3, 4.2, 13.6)); G.add(b); const cg = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.34, 8, 1, true), MT.black)); cg.position.copy(V(-6.3, 4.2, 13.6)); G.add(cg); G.add(box(-6.42, -6.34, 4.0, 4.4, 13.45, 13.75, MT.ironD)); }
  for (const [x, y, z] of [[-6.5, 4.8, 9.8], [-6.5, 5.0, 15.8]]) {
    G.add(box(x - 0.1, x - 0.02, y - 0.1, y + 0.1, z - 0.1, z + 0.1, MT.ironD)); G.add(box(x - 0.1, x + 0.16, y + 0.1, y + 0.16, z - 0.04, z + 0.04, MT.ironD));
    const bu = sh(new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), MT.lamp)); bu.position.copy(V(x + 0.16, y, z)); G.add(bu); const cg = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.34, 8, 1, true), MT.black)); cg.position.copy(V(x + 0.16, y, z)); G.add(cg);
    const l = new THREE.PointLight(z > 12 ? 0x9cc0ff : 0xffb860, z > 12 ? 16 : 12, 6.5, 2); l.position.copy(V(x + 0.4, y, z)); G.add(l);
  }
  // the key: a cool shaft of the last dusk through the rope slot, long shadows down the hall (one shadowed directional, 512)
  const shaft = new THREE.DirectionalLight(0x7f98c8, 0.9), tgt = new THREE.Object3D(); tgt.position.copy(V(2.0, 0, 6)); shaft.position.copy(V(3.5, 7, ZE + 4)); shaft.target = tgt; shaft.castShadow = true; shaft.shadow.mapSize.set(512, 512);
  Object.assign(shaft.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 50 }); shaft.shadow.bias = -0.002; G.add(shaft, tgt);
  const dusk = new THREE.PointLight(0x7f9ccc, 3.5, 9, 1.6); dusk.position.copy(V(3.2, 6.0, ZE - 0.6)); G.add(dusk);
  const dd = new THREE.PointLight(0xffc880, 8, 7.5, 2); dd.position.copy(V(1.6, 3.6, 5.0)); G.add(dd);
  G.add(new THREE.HemisphereLight(0x5a70a8, 0x14100e, 0.8));
  anim.push((t) => { fire.intensity = 80 * (1 + 0.07 * Math.sin(t * 2.1) + 0.05 * Math.sin(t * 5.3 + 1) + 0.03 * Math.sin(t * 11.7 + 2)); lick.intensity = 30 * (1 + 0.22 * Math.sin(t * 7.9) + 0.18 * Math.sin(t * 13.3 + 1.3) + 0.12 * Math.sin(t * 3.1)); ember.intensity = 16 * (1 + 0.15 * Math.sin(t * 4.3 + 0.5)); bc.intensity = 9 * (0.55 + 0.45 * Math.max(0, Math.sin(t * 1.6))); drawFlame(t); });
}
const FG = [0, 0, 0];
function drawFlame(t) {
  const g = FLAME.c.getContext('2d'), img = g.createImageData(24, 20), tk = Math.floor(t * 11);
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
  buildHall(G); buildPuddles(G, anim); buildDrum(G, anim); buildEngine(G, anim); buildFurniture(G, anim); buildGrit(G, anim); buildLights(scene, G, anim);
  scene.fog = new THREE.Fog(0x030203, 7, 22);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: p.vx, vy: p.vy, f: p.f, eye: p.ey, ex: p.ex, ez: p.ez, near: 0.1, far: 80 });
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const w = world(P); w.update(fl.motion === false ? 1.2 : t);
  return K.frame(w.scene, w.cam, img, { fl, pal: palAt(), mask, spread: 0.085, grain: 0.05, edge: 0.62, crease: 0.34, ao: 0.72 });
}
const TAKES = [
  { id: 'K41', name: 'Board-marked concrete walls', area: 'texture', refs: ['r24', 'r9', 'r15'],
    seen: 'r24: concrete poured against boards keeps the wood grain, the board seams and a few dark tie-holes. r9 and r15: the same hall\'s steel is rust-streaked with raised rivets.',
    rule: 'The walls are poured concrete, cool grey, with horizontal board seams every 0.4 m, tie-holes and spalled patches; iron stays the warm-grimy partner.',
    apply: 'A `board` texture (8 px boards, grain, joints, tie-holes, spalls, vertical stain runs) on a new `concrete` band; side walls, end wall, piers and beams use it.' },
  { id: 'K42', name: 'Chamfers, battered beams, broken corners', area: 'form', refs: ['r6', 'r7', 'r12'],
    seen: 'Menzel (r6) and Piranesi (r7) build with a few huge masses whose edges are cut and chipped. r12: the engine hall\'s columns are plain but heavy against the machines.',
    rule: 'Nothing big is a perfect box: edges are chamfered, beams taper, one corner is broken off and shows its rebar.',
    apply: 'Four chamfered piers on a footing each (the far right one snapped at 4.7 m with five rebar ends and rubble), four deep roof beams cut as inverted trapezoids, a chamfered engine bedplate with one broken corner.' },
  { id: 'K43', name: 'Gears with real teeth, meshing', area: 'form', refs: ['r1', 'r7', 'r12'],
    seen: 'r1: tower-clock wheels have deep square-ish teeth that sit in each other\'s gaps. r7: the giant wheel\'s rim is a ring of teeth. r12: cast spur gears under a cross-compound engine.',
    rule: 'A gear\'s teeth are as deep as a third of their pitch and the two that mesh share a pitch circle; one tooth is chipped.',
    apply: 'Spur gear and pinion with 0.36 m teeth on a shared pitch point, the pinion phase set from the contact angle; a 40-tooth ring gear on each drum flange; the wall idlers deeper-toothed with one chipped tooth.' },
  { id: 'K44', name: 'A fire that breathes', area: 'light', refs: ['r13', 'r14', 'r19', 'r20'],
    seen: 'r13 and r14: the firebox is white-yellow at its core and the room around it orange. r19 and r20: the fire is the one hot colour, and it moves.',
    rule: 'The fire is the brightest, hottest thing; it flickers at three speeds and throws orange on the concrete.',
    apply: 'Main fire light 80 (was 36), orange, three summed sines; a short-range faster `lick` light by the wall so the quick flicker stays at the firebox, away from the cursor lane; the flame texture steps 11 times a second; the mouth is an arch.' },
  { id: 'K45', name: 'Lamps of different kinds', area: 'light', refs: ['r5', 'r18', 'r21', 'r17'],
    seen: 'Wright (r5) and Whistler (r21): one furnace plus a lamp, each a different colour of light. r18, r17: a night works with a few unlike lights, not one wash.',
    rule: 'Each light has its own fixture and colour: caged amber bulbs, green gauge dials, a red beacon, a furnace.',
    apply: 'Eight caged bulbs kept; three glowing green gauges on the firebox with their own green point light; a red beacon on the far-left pier that pulses; two caged wall lamps on the left wall; the red roof light removed.' },
  { id: 'K46', name: 'The drum turns in a pit', area: 'form', refs: ['r12', 'r2', 'r7'],
    seen: 'r12 and r2: heavy wheels run in pits cut below the floor, which lets the wheel be bigger than the room is tall.',
    rule: 'Nothing sinks into the floor: the drum\'s lowest teeth pass over a stepped pit.',
    apply: 'The floor is cut at x 1.4..5.0, z 6.85..10.1, 0.7 m deep; the marble plinth (which the old flange sank into) is gone.' },
  { id: 'K47', name: 'Cool concrete, hot light', area: 'palette', refs: ['r19', 'r21', 'r20'],
    seen: 'Loutherbourg, Whistler and Turner keep the world cold and let one fire be orange.',
    rule: 'Less red-brown haze: grey walls and blue dusk against orange; hemisphere ambient down, edge, crease and AO up.',
    apply: 'Hemisphere 1.0 (was 1.5), fog nearer black, edge 0.62, crease 0.34, ao 0.72; walls and beams are grey where the old hall was red-brown.' },
  { id: 'K48', name: 'Fire, teeth and beacon move at their own rates', area: 'motion', refs: ['r1', 'r11', 'r22'],
    seen: 'r1: wheels of a movement turn at ratios of each other. r11: a governor spins faster than the engine. r22: a fire strip is five frames cycled quickly.',
    rule: 'Crank and pinion quick, the drum and its ring gears a third as fast, the fire three flicker speeds, the beacon a slow pulse; the lane stays still.',
    apply: 'Crank 1.35 rad/s with the pinion, the meshing spur gear and flange ring gears at a third, flame frames at 11 a second, the fire\u2019s light summed from three sines, a red beacon pulsing at 1.6 rad/s.' },
];
SCENES['kernel/z4-3t'] = {
  name: 'Z4T Concrete, teeth and fire',
  title: 'Kernel: the winding engine house in poured concrete, with a hot fire',
  card: 'Z4T is Z with teeth and weight, from the owner\'s notes: the walls, piers and roof beams are board-marked concrete (chamfered, battered, one pier snapped off with its rebar showing) instead of red-brown panel; the gears have deep teeth that really mesh, with a toothed ring on each drum flange; the drum turns in a pit instead of sinking into a plinth; the firebox is hotter and flickers, and the room has unlike lamps (caged bulbs, green gauges, a pulsing red beacon, two wall lamps).',
  layer: 'kernel',
  mode: 'cga16-muted',
  ramps: R,
  s2: { default: 0.8, flame: 0.92, lamp: 0.95, dusk: 0.8, gauge: 0.95, alarm: 0.95 },
  takes: TAKES,
  thumbs: [
    { label: 'down the hall: the drum right, the firebox left, the slot and its dusk far off', vx: 140, vy: 96, f: 120, ex: -3.2, ey: 1.7, ez: 0, yaw: 0, floor: { sy: [132, 164], sx: [40, 150], n: 3 } },
    { label: 'from the engine end, looking back: the red spur gear over the drum, the pinion at its foot', vx: 150, vy: 92, f: 120, ex: 0.9, ey: 1.5, ez: 14.2, yaw: 172, floor: { sy: [130, 164], sx: [20, 120], n: 3 } },
    { label: 'from the roof gallery: the whole hall laid out, drum, engine, fire', vx: 150, vy: 52, f: 100, ex: -0.5, ey: 5.6, ez: -0.5, yaw: -8, floor: { sy: [100, 150], sx: [60, 160], n: 3 } },
    { label: 'the engine, from the left of the hall: cylinder, guides, crank', vx: 150, vy: 90, f: 130, ex: -4.6, ey: 1.3, ez: 4.5, yaw: 32, floor: { sy: [124, 164], sx: [20, 160], n: 3 } },
    { label: 'from the roof gallery on the drum side: the drum from above, its rope running to the slot', vx: 150, vy: 70, f: 105, ex: 5.8, ey: 4.6, ez: 1.5, yaw: -24, floor: { sy: [118, 160], sx: [90, 280], n: 3 } },
    { label: 'the firebox, side on: the fire, the gauges, the steam main', vx: 150, vy: 92, f: 125, ex: -1.5, ey: 1.5, ez: 5.0, yaw: -60, floor: { sy: [126, 164], sx: [30, 250], n: 3 } },
    { label: 'low at the drum\u2019s near flange: the brake lever, the spokes and the ring gear', vx: 150, vy: 112, f: 150, ex: 2.0, ey: 0.9, ez: 3.0, yaw: 0, floor: { sy: [140, 166], sx: [10, 290], n: 3 } },
  ],
  pick: 0,
  pickWhy: 'Same wide shot as Z so the change is comparable: firebox hot and arched at left with the green gauges above it, the toothed drum right, grey board-marked concrete wall and beams overhead against the orange floor pool; the lane stays dark and still.',
  landed: {
    K41: 'yes: grey-blue board-marked concrete reads on the left wall, the far wall and the roof beams in shots 1, 3, 4 and 5, with board seams and dark tie-holes; where firelight reaches it, it turns orange-brown.',
    K42: 'partly: the tapered roof beams and chamfered piers read in shots 3 to 5; the snapped pier with its rebar and the rubble are at the far right end of the hall and are not in the picked shot.',
    K43: 'yes: the spur gear in shot 2 has deep teeth and the drum flanges show a ring of teeth in the picked shot and shot 7; the mesh itself is by calculation (shared pitch point, phase set from the contact angle) and is only visible as small in shot 2.',
    K44: 'yes: the firebox mouth is now an arch, brighter and more yellow-white, with a larger orange pool on the floor; the main light is 80 and flickers at three speeds.',
    K45: 'partly: the three green gauges glow clearly above the firebox (picked shot, shot 6) and the cold wall lamp and amber bulbs are small dots in the far dark; the red beacon is too small to read in the picked shot.',
    K46: 'partly: the floor pit is cut and the drum no longer sinks into a plinth (checked in the geometry: lowest tooth at y -0.3 over a pit 0.7 deep), but the pit is dark and only the near edge of it shows in shots 5 and 7.',
    K47: 'partly: grey concrete against orange fire gives more separation than Z in shots 3 and 4; the picked shot is still mostly red-brown because the firebox setting and the drum are red.',
    K48: 'yes: crank, pinion, spur gear, ring gears, rope, needle and fire move as in Z; the fire and lick lights flicker faster and the beacon pulses; the lane floor pool still breathes slightly with the main fire light.',
  },
  render() { return { L: { amb: 0, key: { dir: [0, 0, 1], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
