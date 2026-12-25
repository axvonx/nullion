// kernel/z6-3t (round 13: Z5 with the fire simulated and baked: a particle fire (buoyant parcels in a periodic turbulent draught, cooling, coloured by temperature, sparks) baked in JS at load into a seamless 3 s loop, in place of the hand-animated tongues) was kernel/z5-3t (round 12: Z4 with a built furnace front (firebrick arch with voussoirs, a cast-iron door hung open on its hinges, buckstays and riveted bands, a stepped plinth, ash-pit doors, gauge board and piping, a hood and flue) and a 3D fire inside it (twisting flame tongues over a bed of glowing coals, the firebrick lining lit from within)) was kernel/z4-3t (round 11: Z with board-marked concrete, chamfered and broken masses, a pit under the drum, toothed gears that mesh, a hot flickering fire and distinct lamps) was kernel/z3t (Y = X made richer: black riveted iron hall, red cast gears, firelight, glowing trace inlay, wet floor), was kernel/x3t: the winding engine house at the pithead (version X, the descent). The owner's kernel engine room, kept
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
const BULBS = [[-2.4, 5.2, 4.0], [4.6, 5.3, 5.2], [-3.6, 5.2, 12.5], [3.4, 5.4, 13.5], [-3.9, 4.3, 5.0], [-4.4, 4.4, 1.8], [1.2, 4.2, 5.4], [-0.6, 5.5, 17.0]];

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
  firebrick: ['#08090c', '#4c2817', '#79421e', '#a36328', '#c68b39', '#deb95c'],
  ember: ['#08090c', '#451816', '#702722', '#993a31', '#a36328', '#c68b39', '#deb95c', '#efdf91'],
};
const BANDS = [['dusk'], ['brick', 'brick~w', 'brick~c'], ['iron', 'iron~w', 'iron~c'], ['plate', 'plate~w'], ['concrete', 'concrete~w', 'concrete~c'], ['gauge'], ['alarm'], ['redlead', 'redlead~w'], ['timber'], ['rope'], ['brass'], ['lamp'], ['flame'], ['paper'], ['firebrick'], ['ember']];
const S2TO = { dusk: { s2To: '#1e2f60', s2k: 0.3 }, brick: { s2To: '#451816', s2k: 0.35 }, redlead: { s2To: '#451816', s2k: 0.3 }, timber: { s2To: '#4c2817', s2k: 0.35 },
  rope: { s2To: '#4c2817', s2k: 0.3 }, flame: { s2To: '#deb95c', s2k: 0.1, s2s: 1 }, ember: { s2To: '#993a31', s2k: 0.2, s2s: 0.95 }, firebrick: { s2To: '#4c2817', s2k: 0.3 }, lamp: { s2To: '#79421e', s2k: 0.2, s2s: 0.95 }, brass: { s2To: '#4c2817', s2k: 0.3 } };
let PAL0 = null;
// the critters' own ramps (owner, 2026-12-22: "Give each scene a small critter ramp so critters keep the game's colours"), from the
// game's sprite, dark to light; only the props page's critters use them, and they stay out of the exported `ramps` (the graded
// passes re-snap to every colour listed there)
const CRIT = ['#0a0a0a', '#2a2a2a', '#555555', '#808080', '#aaaaaa', '#d4d4d4'], CRIT_LIT = [['#0a3a3a', '#1a7a7a', '#33bbbb', '#55ffff'],
  ['#0a3a0a', '#1a7a1a', '#33bb33', '#55ff55'], ['#4a4a10', '#aaaa33', '#ffff55'], ['#501010', '#aa3333', '#ff5555']];
const palAt = () => (PAL0 ??= K.palette([...BANDS.map((n) => ({ name: n[0], ramp: n[0], ramps: n.map((x) => R[x]), cool: false, ...S2TO[n[0]] })), { name: 'critter', ramp: 'iron', ramps: [CRIT, R['iron~w']], cool: false }, { name: 'critter-lit', ramp: 'lamp', ramps: CRIT_LIT, cool: false }], { mode: 'cga16-muted' }));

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
let MT = null, TX = null, FLAME = null, FIRE_BAKE = null;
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
  // the furnace: firebrick (buff) for the lining and the arch, glowing coals in two heats, flame tongues with a heat
  // gradient up their height (white-yellow at the root, orange, red at the tip), three layers each a little hotter
  const grad = (stops) => { const tx = canvasTex(4, (x, y) => { const u = 1 - y / 15, i = Math.min(stops.length - 2, Math.floor(u * (stops.length - 1))), f = u * (stops.length - 1) - i; return stops[i].map((c, k) => c + (stops[i + 1][k] - c) * f); }, { h: 16, colour: true }); tx.wrapS = tx.wrapT = THREE.ClampToEdgeWrapping; return tx; };
  const FG = [grad([[239, 223, 145], [239, 223, 145], [222, 185, 92], [198, 139, 57], [163, 99, 40]]), grad([[239, 223, 145], [239, 223, 145], [239, 223, 145], [222, 185, 92], [198, 139, 57]]), grad([[239, 223, 145], [239, 223, 145], [239, 223, 145], [239, 223, 145], [222, 185, 92]])];
  MT.fireb = M('firebrick', '#a87038', { map: TX.brick }); MT.fireD = M('firebrick', '#8a5a30', { map: TX.brick });
  MT.coalHot = M('ember', '#2a1410', { emissive: '#a3502a' }); MT.coalWhite = M('ember', '#2a1410', { emissive: '#d0a050' }); MT.coalDull = M('ember', '#1a0c08', { emissive: '#5a2018' });
  MT.slit = M('ember', '#000000', { emissive: '#993a31' });
  MT.fire = ['#efdf91', '#deb95c', '#c68b39', '#a36328', '#993a31', '#efdf91'].map((c) => M('flame', c, { emissive: c }));
  MT.tongue = FG.map((g) => { const m = M('flame', '#000000', { map: g, flat: '#deb95c', emissive: '#ffffff' }); m.emissiveMap = g; return m; });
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
  for (const [x0, x1, z0, z1] of [[-3.1, -1.4, 4.6, 8.6], [0.3, 2.3, 2.2, 4.8], [-2.2, 0.0, 12.5, 15.5]]) { const w = K.waterSurface(x0, x1, z0, z1, 0.012, wm, edge, { edgeW: 0.03 }); G.add(w.group); anim.push((t) => w.tick(t)); }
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
// ---- the furnace (round 12: owner, "add more detailed architecture/geometry to the LHS furnace though, and make the fire 3D") ----
// A brick-set boiler front like the Erie City and Ford Long Beach fronts (r15, r16): a stepped concrete plinth, a brick
// setting held by riveted iron buckstays and a top band, a firebrick arch of voussoirs (keystone proud) over a cast-iron
// door frame, the fire door hung open on two strap hinges with its latch keeper on the other jamb, two ash-pit doors
// below with a glowing slit, a gauge board with three dials on a header pipe, a water gauge glass, a riveted cornice
// and an iron hood narrowing into the flue. Inside: a chamber lined in firebrick, a bed of coals in three heats and
// fourteen flame tongues (twisted cones, a heat gradient up each) that lean, twist, stretch and ripple upward.
const FB = { xf: -5.5, xi: -5.62, xb: -6.95, z0: 3.4, z1: 7.8, zc0: 4.3, zc1: 6.9, yb: 0.3, ys: 0.95, yr: 2.75, yt: 3.9, zc: 5.6, hw: 0.75, sp: 1.6 };
// an outline in (z, y) extruded along x from x0 to x1 (holes allowed); mats: one material, or [faces, sides]
function shapeX(shape, x0, x1, m, seg = 16) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: x1 - x0, bevelEnabled: false, curveSegments: seg }); g.rotateY(Math.PI / 2); g.translate(x0, 0, 0); K.worldUV(g, 1.2, 1.2);
  return sh(new THREE.Mesh(g, m));
}
// the mouth outline: a rectangle from the sill to the springing, a half circle over it; r grows it outward by d
function archPath(P, d, cw) {
  const r = FB.hw + d, z0 = FB.zc - r, z1 = FB.zc + r, y0 = FB.ys - d;
  if (!cw) { P.moveTo(z0, y0); P.lineTo(z1, y0); P.lineTo(z1, FB.sp); P.absarc(FB.zc, FB.sp, r, 0, Math.PI, false); P.lineTo(z0, y0); }
  else { P.moveTo(z0, y0); P.lineTo(z0, FB.sp); P.absarc(FB.zc, FB.sp, r, Math.PI, 0, true); P.lineTo(z1, y0); P.lineTo(z0, y0); }
  return P;
}
// a box whose bottom rect (x0 x1 z0 z1) at y0 narrows to another at y1 (a hood)
function frustum(b0, y0, b1, y1, m) {
  const g = new THREE.BoxGeometry(1, 1, 1), pos = g.attributes.position, lerp = (a, b, u) => a + (b - a) * u;
  for (let i = 0; i < pos.count; i++) {
    const top = pos.getY(i) > 0, b = top ? b1 : b0, u = pos.getX(i) + 0.5, w = pos.getZ(i) + 0.5;
    pos.setXYZ(i, lerp(b[0], b[1], u), top ? y1 : y0, lerp(-b[3], -b[2], w));
  }
  g.computeVertexNormals(); K.worldUV(g, 1.2, 1.2); return sh(new THREE.Mesh(g, m));
}
const FTURN = { x: -HX, z: 3.22, deg: 25, dx: 0.12 };   // the furnace's turn toward the hall (about the plinth's near back corner), then a shift off the wall so no corner enters it
function buildFurnace(G0, anim) {
  const F = new THREE.Group(), G = new THREE.Group(); F.position.copy(V(FTURN.x + FTURN.dx, 0, FTURN.z)); F.rotation.y = (-FTURN.deg * Math.PI) / 180;
  G.position.copy(V(FTURN.x, 0, FTURN.z)).multiplyScalar(-1); F.add(G); G0.add(F); G0.userData.furn = G;
  const { xf, xi, xb, z0, z1, zc0, zc1, yb, ys, yr, yt, zc, hw, sp } = FB;
  // the stepped plinth
  G.add(box(-HX, -5.18, 0, 0.16, z0 - 0.18, z1 + 0.18, MT.concD, { uv: [1, 1] })); G.add(box(-HX, -5.34, 0.16, yb, z0 - 0.1, z1 + 0.1, MT.conc, { uv: [1, 1] }));
  // the setting: back, the two cheeks, the ash-pit block under the grate, the crown over the chamber
  G.add(box(-HX, xb, yb, yt, z0, z1, MT.brick, { uv: [1, 1] }));
  G.add(box(xb, xi, yb, yt, z0, zc0, MT.brick, { uv: [1, 1] })); G.add(box(xb, xi, yb, yt, zc1, z1, MT.brick, { uv: [1, 1] }));
  G.add(box(xb, xi, yb, ys, zc0, zc1, MT.brick, { uv: [1, 1] })); G.add(box(xb, xi, yr, yt, zc0, zc1, MT.brick, { uv: [1, 1] }));
  // the firebrick lining of the chamber (lit by the fire from inside)
  G.add(box(xb, xb + 0.06, ys, yr, zc0, zc1, MT.fireb)); G.add(box(xb + 0.06, xi, ys, yr, zc0, zc0 + 0.06, MT.fireb)); G.add(box(xb + 0.06, xi, ys, yr, zc1 - 0.06, zc1, MT.fireb)); G.add(box(xb + 0.06, xi, yr - 0.06, yr, zc0 + 0.06, zc1 - 0.06, MT.fireb));
  // the front wall: cheeks either side of the mouth, a block under the sill, a spandrel with the arch cut out of it
  G.add(box(xi, xf, yb, yt, z0, zc - hw, MT.brick, { uv: [1, 1] })); G.add(box(xi, xf, yb, yt, zc + hw, z1, MT.brick, { uv: [1, 1] }));
  G.add(box(xi, xf, yb, ys, zc - hw, zc + hw, MT.brick, { uv: [1, 1] }));
  { const s = new THREE.Shape(); s.moveTo(zc - hw, sp); s.absarc(zc, sp, hw, Math.PI, 0, true); s.lineTo(zc + hw, yt); s.lineTo(zc - hw, yt); s.lineTo(zc - hw, sp); G.add(shapeX(s, xi, xf, [MT.brick, MT.fireD])); }
  // the cast-iron door frame round the mouth, with its deadplate projecting at the sill
  { const s = archPath(new THREE.Shape(), 0.13, false); s.holes.push(archPath(new THREE.Path(), 0.03, true)); G.add(shapeX(s, xf - 0.02, xf + 0.04, MT.ironD)); }
  G.add(box(xi, xf + 0.2, ys - 0.1, ys, zc - hw - 0.1, zc + hw + 0.1, MT.ironD));
  // voussoirs: eleven firebrick and red brick wedges round the frame, the keystone proud; a skewback at each foot
  const NV = 11;
  for (let k = 0; k < NV; k++) {
    const a0 = (Math.PI * k) / NV + 0.012, a1 = (Math.PI * (k + 1)) / NV - 0.012, key = k === (NV - 1) / 2, r0 = hw + 0.14, r1 = key ? hw + 0.55 : hw + 0.43;
    const pts = [[zc + Math.cos(a0) * r0, sp + Math.sin(a0) * r0], [zc + Math.cos(a0) * r1, sp + Math.sin(a0) * r1], [zc + Math.cos(a1) * r1, sp + Math.sin(a1) * r1], [zc + Math.cos(a1) * r0, sp + Math.sin(a1) * r0]];
    G.add(prism('x', pts, xf, xf + (key ? 0.1 : 0.06), k & 1 ? MT.brick : MT.fireb, [0.6, 0.6]));
  }
  for (const s of [-1, 1]) G.add(box(xf, xf + 0.07, sp - 0.16, sp - 0.01, zc + s * (hw + 0.14) - (s > 0 ? 0 : 0.3), zc + s * (hw + 0.14) + (s > 0 ? 0.3 : 0), MT.fireD));
  // buckstays (riveted iron posts) at the corners and either side of the arch, and the riveted top band
  const riv = K.boxes(MT.iron);
  for (const zz of [z0, 4.05, z1 - 0.15]) { G.add(box(xf, xf + 0.12, yb, yt, zz, zz + 0.15, MT.ironD)); for (let y = yb + 0.2; y < yt - 0.1; y += 0.3) riv.add(xf + 0.12, xf + 0.145, y, y + 0.045, zz + 0.052, zz + 0.098); }
  G.add(box(xf, xf + 0.06, yt - 0.18, yt, z0, z1, MT.ironD)); for (let zz = z0 + 0.3; zz < z1 - 0.2; zz += 0.25) riv.add(xf + 0.06, xf + 0.085, yt - 0.11, yt - 0.065, zz, zz + 0.045);
  // the ash-pit doors under the grate: an iron frame, two doors on hinges with a draught rosette each, a glowing slit under them
  G.add(box(xf, xf + 0.03, 0.38, 0.86, zc - hw - 0.03, zc + hw + 0.03, MT.ironD));
  for (const [za, zb] of [[zc - hw + 0.02, zc - 0.05], [zc + 0.05, zc + hw - 0.02]]) {
    G.add(box(xf + 0.03, xf + 0.07, 0.42, 0.82, za, zb, MT.iron));
    const ro = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 10), MT.ironD)); ro.rotation.z = Math.PI / 2; ro.position.copy(V(xf + 0.09, 0.62, (za + zb) / 2)); G.add(ro);
    for (const yy of [0.47, 0.71]) G.add(box(xf + 0.03, xf + 0.09, yy, yy + 0.06, za < zc ? za - 0.05 : zb - 0.04, za < zc ? za + 0.04 : zb + 0.05, MT.ironD));
  }
  G.add(box(xf - 0.01, xf + 0.03, 0.33, 0.38, zc - hw + 0.05, zc + hw - 0.05, MT.slit));
  // the fire door: hung open on two strap hinges on the far jamb, its inner liner (the face the fire lights) toward the hall
  const HZ = zc + hw + 0.17, hx = xf + 0.14;
  for (const [y0, y1] of [[1.0, 1.2], [1.22, 1.42]]) { cylY(G, 0.045, y0, y1, MT.iron, hx, HZ, 8); G.add(box(xf, hx, y0 + 0.04, y1 - 0.04, zc + hw + 0.08, HZ, MT.ironD)); }
  { const door = new THREE.Group(); door.position.copy(V(hx, 0, HZ)); G.add(door);
    const ow = 2 * hw + 0.2, rr = hw + 0.1, s = new THREE.Shape(); s.moveTo(0.07, ys - 0.02); s.lineTo(0.07 + ow, ys - 0.02); s.lineTo(0.07 + ow, sp); s.absarc(0.07 + rr, sp, rr, 0, Math.PI, false); s.lineTo(0.07, ys - 0.02);
    const add = (geo, m, f) => { f(geo); const me = sh(new THREE.Mesh(geo, m)); door.add(me); return me; };
    add(new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false, curveSegments: 12 }), MT.ironD, (g) => { g.rotateY(-Math.PI / 2); g.translate(0.07, 0, 0); K.worldUV(g, 1, 1); });
    const li = new THREE.Shape(), lr = rr - 0.14; li.moveTo(0.21, ys + 0.12); li.lineTo(0.07 + ow - 0.14, ys + 0.12); li.lineTo(0.07 + ow - 0.14, sp); li.absarc(0.07 + rr, sp, lr, 0, Math.PI, false); li.lineTo(0.21, ys + 0.12);
    add(new THREE.ExtrudeGeometry(li, { depth: 0.05, bevelEnabled: false, curveSegments: 10 }), MT.plate, (g) => { g.rotateY(-Math.PI / 2); g.translate(0, 0, 0); K.worldUV(g, 0.5, 0.5); });
    // hinge straps and a latch handle and draught rosette on the outer face
    for (const yy of [1.06, 1.28]) { const st = sh(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.55), MT.iron)); st.position.set(0.085, yy + 0.04, 0.45); door.add(st); }
    { const hd = sh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.28), MT.iron)); hd.position.set(0.12, 1.42, ow - 0.05); door.add(hd); }
    { const ro = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 12), MT.iron)); ro.rotation.z = Math.PI / 2; ro.position.set(0.09, 1.7, 0.07 + rr); door.add(ro); }
    door.rotation.y = (170 * Math.PI) / 180;   // swung back toward the setting's far cheek, out of the hall's view
  }
  // the latch keeper on the near jamb
  G.add(box(xf, xf + 0.14, 1.26, 1.36, zc - hw - 0.24, zc - hw - 0.12, MT.iron));
  // the gauge board: three green dials on a riveted plate, a header pipe over them into the setting, a cock on each
  G.add(box(xf, xf + 0.05, 3.02, 3.6, 4.5, 6.7, MT.ironD)); for (const [yy, zz] of [[3.07, 4.55], [3.07, 6.6], [3.5, 4.55], [3.5, 6.6]]) riv.add(xf + 0.05, xf + 0.075, yy, yy + 0.045, zz, zz + 0.045);
  for (const z of [4.95, 5.6, 6.25]) {
    const gz = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 18), MT.glowg)); gz.rotation.z = Math.PI / 2; gz.position.copy(V(xf + 0.08, 3.3, z)); G.add(gz);
    const ring = sh(new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 5, 18), MT.brass)); ring.rotation.y = Math.PI / 2; ring.position.copy(V(xf + 0.1, 3.3, z)); G.add(ring);
    const nd = sh(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, 0.3), MT.black)); nd.position.copy(V(xf + 0.115, 3.3, z)); nd.rotation.x = (z - 4.95) * 0.9 + 0.5; G.add(nd);
    cylY(G, 0.028, 3.5, 3.66, MT.brass, xf + 0.1, z, 6); G.add(box(xf + 0.06, xf + 0.14, 3.55, 3.6, z - 0.04, z + 0.04, MT.brass));
  }
  cylZ(G, 0.035, 4.8, 6.98, MT.iron, xf + 0.1, 3.66, 6); G.add(box(xf, xf + 0.14, 3.62, 3.7, 6.94, 7.0, MT.iron));
  // the water gauge glass between two brass cocks, left of the arch
  G.add(box(xf, xf + 0.14, 0.9, 1.0, 4.38, 4.52, MT.brass)); G.add(box(xf, xf + 0.14, 1.28, 1.38, 4.38, 4.52, MT.brass)); cylY(G, 0.04, 1.0, 1.28, MT.glass, xf + 0.08, 4.45, 8);
  // the riveted cornice, the hood narrowing to the flue, the flue up through the roof with its flanges
  G.add(box(-HX, xf + 0.16, yt, yt + 0.12, z0 - 0.04, z1 + 0.04, MT.iron));
  G.add(frustum([-HX, xf + 0.04, z0 + 0.05, z1 - 0.05], yt + 0.12, [-6.6, -5.85, 5.2, 6.0], 4.95, MT.iron));
  for (let zz = z0 + 0.2; zz < z1 - 0.1; zz += 0.3) riv.add(xf + 0.16, xf + 0.185, yt + 0.04, yt + 0.085, zz, zz + 0.045);
  // the flue: rises from the hood top, then a duct runs back to the wall under the pipe runs (built in the hall's frame)
  { const th = (FTURN.deg * Math.PI) / 180, dx = -6.225 - FTURN.x, dz = 5.6 - FTURN.z, wx = FTURN.x + FTURN.dx + dx * Math.cos(th) + dz * Math.sin(th), wz = FTURN.z - dx * Math.sin(th) + dz * Math.cos(th);
    G0.add(box(wx - 0.38, wx + 0.38, 4.9, 6.0, wz - 0.4, wz + 0.4, MT.iron)); G0.add(box(-HX, wx + 0.38, 5.55, 6.0, wz - 0.4, wz + 0.4, MT.iron));
    for (const y of [5.25]) G0.add(box(wx - 0.48, wx + 0.48, y, y + 0.12, wz - 0.5, wz + 0.5, MT.ironD)); G0.add(box(-HX + 0.3, -HX + 0.42, 5.45, 6.1, wz - 0.5, wz + 0.5, MT.ironD)); }
  G.add(riv.build());
  // the coal bed: lumps mounded toward the back, white-hot in the middle, red, dull at the front edge
  { const lumps = [[], [], []], geo = new THREE.DodecahedronGeometry(1, 0), o = new THREE.Object3D();
    for (let k = 0; k < 150; k++) {
      const x = xb + 0.22 + hash2(k, 11) * (xi - xb - 0.4), z = zc0 + 0.22 + hash2(k, 12) * (zc1 - zc0 - 0.44), r = 0.06 + hash2(k, 13) * 0.07;
      const back = (xi - x) / (xi - xb), mid = 1 - Math.abs(z - zc - 0.4) / ((zc1 - zc0) / 2), y = ys + r * 0.6 + back * 0.22 + mid * 0.08 + hash2(k, 14) * 0.06;
      const heat = back * 0.5 + mid * 0.5 + (hash2(k, 15) - 0.5) * 0.5; lumps[heat > 0.62 ? 0 : heat > 0.3 ? 1 : 2].push([x, y, z, r, k]);
    }
    lumps.forEach((L, i) => { const m = new THREE.InstancedMesh(geo, [MT.coalWhite, MT.coalHot, MT.coalDull][i], L.length); L.forEach(([x, y, z, r, k], j) => { o.position.set(x, y, -z); o.rotation.set(k, k * 1.7, k * 0.3); o.scale.set(r * 1.2, r * 0.8, r); o.updateMatrix(); m.setMatrixAt(j, o.matrix); }); m.receiveShadow = true; G.add(m); });
  }
  // round 13 (owner: "just try simulating the fire and baking it"): the hand-animated tongues are gone. The fire is a
  // particle simulation baked at load (bakeFire, about 10 ms): hot parcels rise off the bed under buoyancy, are
  // carried by a turbulent draught, cool, and are coloured by temperature; sparks shoot up, some out of the mouth.
  // The draught and the bed's hot spots are periodic in the loop's length, and every parcel is born inside one loop,
  // so the baked loop closes on itself exactly (no seam, no cross-fade needed).
  const FIRE = (FIRE_BAKE ??= bakeFire()), CW0 = (MT.coalWhite.userData.e0 ??= MT.coalWhite.emissive.clone()), CH0 = (MT.coalHot.userData.e0 ??= MT.coalHot.emissive.clone());
  const blob = new THREE.IcosahedronGeometry(1, 0), cube = new THREE.BoxGeometry(1, 1, 1), o3 = new THREE.Object3D();
  const IM = FIRE.cols.map((c, i) => { const m = new THREE.InstancedMesh(i === FIRE.cols.length - 1 ? cube : blob, MT.fire[i], FIRE.cap[i]); m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; m.count = 0; G.add(m); return m; });
  G.userData.fireHeat = FIRE.heat; G.userData.fireNF = FIRE.NF;
  anim.push((t) => {
    const f = ((Math.floor(t * FIRE.FPS) % FIRE.NF) + FIRE.NF) % FIRE.NF, n = IM.map(() => 0);
    for (const q of FIRE.parts) {
      const age = (f - q.b + FIRE.NF) % FIRE.NF; if (age >= q.n) continue;
      const k = age * 5, x = q.d[k], y = q.d[k + 1], z = q.d[k + 2], s = q.d[k + 3], bk = q.d[k + 4]; if (bk < 0) continue;
      o3.position.set(x, y, -z); o3.rotation.set(q.r, q.r * 1.7 + age * 0.4, 0); o3.scale.set(s, q.spark ? s : s * 1.7, s); o3.updateMatrix();
      IM[bk].setMatrixAt(n[bk]++, o3.matrix);
    }
    IM.forEach((m, i) => { m.count = n[i]; m.instanceMatrix.needsUpdate = true; });
    const hb = FIRE.heat[f]; MT.coalWhite.emissive.copy(CW0).multiplyScalar(hb); MT.coalHot.emissive.copy(CH0).multiplyScalar(hb);
  });
}
// the baked fire. Coordinates are the furnace's own (FB). Returns { parts: [{ b birth frame, n frames, d: [x y z size
// bucket] per frame, r, spark }], heat: per-frame bed heat ~1, cols: bucket colours, cap: max instances per bucket }.
function bakeFire() {
  const P = 3, FPS = 24, NF = P * FPS, dt = 1 / FPS, SUB = 3, h = dt / SUB, Wt = (Math.PI * 2) / P;
  const { xb, xi, xf, zc0, zc1, ys, yr, zc, hw, sp } = FB;
  let seed = 0x9e3779b9; const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
  const gauss = () => (rnd() + rnd() + rnd() - 1.5) * 0.8;
  // the draught: a sum of travelling swirls, each with a whole number of cycles per loop (so the field is periodic)
  const modes = []; for (let i = 0; i < 7; i++) { const th = rnd() * Math.PI * 2, kk = 3 + rnd() * 6; modes.push({ kx: Math.cos(th) * kk, kz: Math.sin(th) * kk, ky: 2 + rnd() * 5, w: Wt * (1 + Math.floor(rnd() * 4)) * (rnd() < 0.5 ? -1 : 1), ph: rnd() * 6.28, a: 0.35 + rnd() * 0.35 }); }
  const turb = (x, y, z, t, out) => { out[0] = out[1] = out[2] = 0; for (const m of modes) { const p = m.kx * x + m.kz * z + m.ky * y + m.w * t + m.ph, s = Math.sin(p), c = Math.cos(p); out[0] += m.a * s * (m.kz > 0 ? 1 : -1); out[2] += m.a * c * (m.kx > 0 ? 1 : -1); out[1] += m.a * 0.5 * Math.sin(p * 0.7 + 1); } };
  // hot spots on the bed: each wanders and pulses on the loop, so the tongues gather, part and gather again
  const JETS = [0, 1, 2, 3, 4].map((j) => ({ x0: xb + 0.35 + rnd() * (xi - xb - 0.6), z0: zc0 + 0.4 + (j / 4) * (zc1 - zc0 - 0.8), ax: 0.12 + rnd() * 0.1, az: 0.1 + rnd() * 0.12, n1: 1 + (j % 2), n2: 1 + ((j + 1) % 3), ph: rnd() * 6.28 }));
  const jetAt = (J, t) => [J.x0 + J.ax * Math.sin(J.n1 * Wt * t + J.ph), J.z0 + J.az * Math.cos(J.n2 * Wt * t + J.ph * 1.3), 0.4 + 0.6 * Math.max(0, Math.sin(J.n2 * Wt * t + J.ph * 2))];
  const bedY = (x, z) => ys + 0.12 + ((xi - x) / (xi - xb)) * 0.22 + 0.06 * (1 - Math.abs(z - zc - 0.4) / ((zc1 - zc0) / 2));
  // colour by temperature: white-yellow, yellow, orange, deep orange, red; the last bucket is the sparks
  const cols = ['#efdf91', '#deb95c', '#c68b39', '#a36328', '#993a31', '#efdf91'], bucket = (T) => (T > 0.9 ? 0 : T > 0.74 ? 1 : T > 0.56 ? 2 : T > 0.4 ? 3 : T > 0.22 ? 4 : -1);
  const parts = [], heat = new Float32Array(NF), live = new Float32Array(NF), tv = [0, 0, 0];
  const inMouth = (y, z) => z > zc - hw + 0.1 && z < zc + hw - 0.1 && y > ys + 0.05 && y < sp + Math.sqrt(Math.max(0, hw * hw - (z - zc) ** 2)) - 0.08;
  for (let bf = 0; bf < NF; bf++) {
    const tb = bf * dt, js = JETS.map((J) => jetAt(J, tb)), wsum = js.reduce((a, j) => a + j[2], 0);
    const births = 5 + (rnd() < 0.5 ? 1 : 0), sparks = rnd() < 0.3 ? 1 : 0;
    for (let q = 0; q < births + sparks; q++) {
      const spark = q >= births;
      let pick = rnd() * wsum, j = 0; while (j < 4 && (pick -= js[j][2]) > 0) j++;
      let x = js[j][0] + gauss() * 0.1, z = js[j][1] + gauss() * 0.09; x = Math.min(xi - 0.1, Math.max(xb + 0.12, x)); z = Math.min(zc1 - 0.1, Math.max(zc0 + 0.1, z));
      const spit = spark && rnd() < 0.5; if (spit) z = zc + gauss() * 0.4;   // half the sparks are spat toward the door
      let y = bedY(x, z), vz = 0, vy = spark ? 1.1 + rnd() * 0.8 : 0.3, vx = spit ? 1.4 + rnd() * 0.8 : spark ? 0.2 + rnd() * 0.5 : 0, T = spark ? 1 : 0.84 + rnd() * 0.16 * js[j][2], out = false;
      const life = Math.round((spark ? 0.8 + rnd() * 0.6 : 0.7 + rnd() * 0.5) * FPS), cool = spark ? 0.6 : 0.55 + rnd() * 0.35, size0 = spark ? 0.06 : 0.08 + rnd() * 0.05;
      const d = new Float32Array(life * 5);
      for (let a = 0; a < life; a++) {
        for (let s = 0; s < SUB; s++) {
          const t = tb + (a * SUB + s) * h; turb(x, y, z, t, tv);
          const lift = Math.max(0, y - ys), couple = spark ? 0.8 : 1.2 + 4 * Math.min(1, lift), buoy = spark ? 0.6 : 5.2 * T;
          vx += ((tv[0] * 0.9 - 0.18 - vx) * couple) * h; vz += ((tv[2] * 0.9 - vz) * couple) * h; vy += (buoy + tv[1] * 2 * Math.min(1, lift) - vy * (spark ? 0.3 : 1.7)) * h;
          if (out) { if (x < xf + 0.32) vx = Math.max(vx, 1.2); else { vx += (0.15 - vx) * 2 * h; vy += 1.6 * h; } vz *= 0.9; }
          x += vx * h; y += vy * h; z += vz * h; T -= cool * T * h * (spark ? 1 : 1 + 1.4 * Math.max(0, y - ys - 0.7));
          if (!out) {
            if (spark && x > xi - 0.06 && inMouth(y, z)) out = true;   // a spark spat out of the open door
            else { // the chamber: firebrick on every side, the crown overhead: the parcels roll along it
              if (x > xi - 0.06) { x = xi - 0.06; vx = -Math.abs(vx) * 0.3; } if (x < xb + 0.08) { x = xb + 0.08; vx = Math.abs(vx) * 0.3; }
              if (z < zc0 + 0.08) { z = zc0 + 0.08; vz = Math.abs(vz) * 0.4; } if (z > zc1 - 0.08) { z = zc1 - 0.08; vz = -Math.abs(vz) * 0.4; }
              if (y > yr - 0.1) { y = yr - 0.1; vy = -Math.abs(vy) * 0.15; vx -= 0.4 * h; }
            }
          } else { // outside: kept clear of the furnace face and the door, rising in the air in front of the arch
            z = Math.min(zc + hw - 0.12, Math.max(zc - hw + 0.12, z));
            if (x < xf + 0.32) { vx = Math.max(vx, 1.2); const top = sp + Math.sqrt(Math.max(0, hw * hw - (z - zc) ** 2)) - 0.08; if (y > top) y = top; }
          }
        }
        const dead = T < 0.2 || (out && y > 3.4), bk = dead ? -1 : spark ? 5 : bucket(T);
        d.set([x, y, z, spark ? size0 : size0 * (0.55 + 0.75 * T), bk], a * 5);
        if (bk >= 0 && !spark) { const f = (bf + a) % NF; heat[f] += T; live[f] += 1; }
      }
      parts.push({ b: bf, n: life, d, r: rnd() * 6.28, spark });
    }
  }
  // the bed's heat per frame, about 1 on average; how many of each bucket can show at once
  let mean = 0; for (let f = 0; f < NF; f++) mean += heat[f] / NF; for (let f = 0; f < NF; f++) heat[f] = Math.min(1.25, Math.max(0.75, 1 + 3 * (heat[f] / mean - 1)));
  const cap = cols.map(() => 0); for (let f = 0; f < NF; f++) { const c = cols.map(() => 0); for (const q of parts) { const a = (f - q.b + NF) % NF; if (a < q.n && q.d[a * 5 + 4] >= 0) c[q.d[a * 5 + 4]]++; } c.forEach((v, i) => (cap[i] = Math.max(cap[i], v))); }
  return { parts, heat, cols, cap: cap.map((c) => Math.max(1, c)), NF, FPS };
}
// the firebox against the left wall, a depth indicator on the end wall, the brake lever, the steam pipe, a ladder to the roof
function buildFurniture(G, anim) {
  buildFurnace(G, anim);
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
  for (const [x, z, y0] of [[-4.95, 8.6, 3.6], [5.2, 12.6, 2.2], [-2.2, 6.0, 3.0]]) {
    cylY(G, 0.08, y0, HT - 0.6, MT.iron, x, z, 8); cylY(G, 0.13, y0 + 0.2, y0 + 0.32, MT.ironD, x, z, 8);
    const w = wheel(0.32, 5, MT.red, 0.05); w.position.copy(V(x, y0 + 0.9, z + 0.14)); G.add(w);
  }
  { const st = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.55, 8), MT.iron)); st.rotation.z = Math.PI / 2; st.scale.y = 0.95 / 0.55; st.position.copy(V(-5.425, 3.63, 8.6)); G.add(st); const el = sh(new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), MT.iron)); el.position.copy(V(-4.95, 3.63, 8.6)); G.add(el); }
  // a chain hanging from a roof beam over the drum's near side, a hook and a hanging pulley block
  for (let k = 0; k < 15; k++) { const l = sh(new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 4, 8), MT.chain)); l.scale.set(1, 1.5, 1); l.position.copy(V(-1.4, HT - 0.5 - k * 0.15, 7.6)); l.rotation.y = k & 1 ? 0 : Math.PI / 2; G.add(l); }
  { const hk = sh(new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 5, 12, Math.PI * 1.5), MT.chain)); hk.position.copy(V(-1.4, HT - 0.5 - 15 * 0.15 - 0.2, 7.6)); hk.rotation.y = Math.PI / 2; G.add(hk); }
  G.add(box(-1.65, -1.15, HT - 0.55, HT - 0.35, 7.4, 7.8, MT.ironD));
  // the coal heap and a shovel against the firebox setting, a coal scatter on the floor
  { const g = new THREE.IcosahedronGeometry(0.9, 1), pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const k = 0.78 + hash2(Math.round(pos.getX(i) * 20), Math.round(pos.getZ(i) * 20 + pos.getY(i) * 7)) * 0.4; pos.setXYZ(i, pos.getX(i) * k * 1.35, Math.max(0, pos.getY(i)) * k * 0.9, pos.getZ(i) * k); } g.computeVertexNormals();
    const h = sh(new THREE.Mesh(g, MT.coal)); h.position.copy(V(-6.0, 0, 1.3)); h.scale.set(0.8, 0.9, 0.8); G.add(h); }
  for (let k = 0; k < 14; k++) { const c = sh(new THREE.Mesh(new THREE.DodecahedronGeometry(0.07 + hash2(k, 3) * 0.06, 0), MT.coal)); c.position.copy(V(-6.5 + hash2(k, 1) * 1.6, 0.06, 0.4 + hash2(k, 2) * 1.5)); c.rotation.set(k, k * 2, 0); G.add(c); }
  G.add(box(-5.1, -5.04, 0.1, 1.4, 2.0, 2.06, MT.timber)); G.add(box(-5.22, -4.92, 0.0, 0.28, 1.85, 2.25, MT.iron));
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
  // the fire: a shadowed light inside the chamber (the mouth shapes its spill onto the floor), a weaker spill light just
  // outside the mouth, an ember glow on the bed and the quick lick light by the wall
  const fire = new THREE.PointLight(0xff7a2a, 6, 9, 2); fire.position.copy(V(-6.2, 1.75, 5.6)); fire.castShadow = true; fire.shadow.mapSize.set(512, 512); fire.shadow.bias = -0.002; fire.shadow.radius = 3; (G.userData.furn ?? G).add(fire);
  const spill = new THREE.PointLight(0xff6a1a, 16, 9, 2); spill.position.copy(V(-4.5, 1.3, 5.2)); (G.userData.furn ?? G).add(spill);
  const ember = new THREE.PointLight(0xff3a10, 5, 2.2, 2); ember.position.copy(V(-6.2, 1.15, 5.6)); (G.userData.furn ?? G).add(ember);
  const lick = new THREE.PointLight(0xff8a2a, 9, 3.0, 2); lick.position.copy(V(-4.95, 1.9, 5.6)); (G.userData.furn ?? G).add(lick);
  // the gauges' green glow, the red beacon on the far left pier and two caged wall lamps (each its own colour and pool)
  const gl = new THREE.PointLight(0x50d080, 7, 3.6, 2); gl.position.copy(V(-5.0, 3.3, 5.6)); (G.userData.furn ?? G).add(gl);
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
  const FH = G.userData.furn.userData.fireHeat, FN = G.userData.furn.userData.fireNF;   // round 13: the lights follow the baked fire's heat, frame by frame
  anim.push((t) => { const f = ((Math.floor(t * 24) % FN) + FN) % FN, fk = FH[f], fq = FH[(f + 5) % FN]; fire.intensity = 6 * fk; spill.intensity = 16 * (0.5 + 0.5 * fk); lick.intensity = 9 * fk * fk * (0.8 + 0.2 * fq); ember.intensity = 5 * (0.7 + 0.3 * fq); bc.intensity = 9 * (0.55 + 0.45 * Math.max(0, Math.sin(t * 1.6))); });
}
// ---- titles (round 15): the layer's name in the hall, several variants; only the chosen one shows ---------------------
const TITLE_REC = 'T1', TITLE_TEXT = 'Kernel';
const enforce = (ok, msg) => { if (!ok) throw new Error(msg); };
// Round 17 (owner on T1: "the font revisions and clarity improvements"): the name in the game's own title face (TK
// 'nullion'), each face's texture sized to one texel per game pixel where it sits in the picked shot, so the letters are
// crisp rather than a resampled font; grey textures (the band's ramp colours them). size: world w x h at depth z.
const SHOT0 = { vx: 140, vy: 96, f: 120, ex: -3.2, ey: 1.7 };
function titleTex(m, wm, hm, z, { fg = 1, bg = 0.2, rim = 0, wear = 0, hpx = null, dx = 0 } = {}) {
  const w = Math.round((SHOT0.f * wm) / z), h = hpx ?? Math.round((SHOT0.f * hm) / z);
  if (m.w + 4 > w || m.h + 1 > h) throw new Error(`kernel titles: the name (${m.w}x${m.h}) does not fit its face (${w}x${h})`);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  const grey = (v) => `rgb(${Math.round(v * 255)},${Math.round(v * 255)},${Math.round(v * 255)})`;
  g.fillStyle = grey(bg); g.fillRect(0, 0, w, h);
  if (rim) { g.fillStyle = grey(rim); g.fillRect(1, 1, w - 2, 1); g.fillRect(1, h - 2, w - 2, 1); g.fillRect(1, 1, 1, h - 2); g.fillRect(w - 2, 1, 1, h - 2); }
  const x0 = Math.floor((w - m.w) / 2) + dx, y0 = Math.floor((h - m.h) / 2);
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) { g.fillStyle = grey(wear && hash2(x * 7 + 1, y * 5 + 2) < wear ? fg * 0.82 : fg); g.fillRect(x0 + x, y0 + y, 1, 1); }
  const t = TK.texture(THREE, c); t.userData.colour = false; return t;
}
function buildTitles(G, anim) {
  const P0 = palAt(), groups = {}, nm = TK.cased('kernel', TITLE_TEXT, 'as'), caps = TK.cased('kernel', TITLE_TEXT, 'upper');
  const face = (t) => TK.mask(t, { font: 'nullion' });
  const grp = (id, parent = G) => { const g = new THREE.Group(); g.name = 'title-' + id; parent.add(g); groups[id] = g; return g; };
  const plane = (g, w, h, m) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.receiveShadow = true; g.add(p); return p; };
  // T2: a black-and-white enamel sign hung on two chains from the first roof truss's tie beam, over the lane's left
  { const g = grp('T2'), z = 6.1, xa = -2.05, xb = 1.15, y0 = 4.6, y1 = 5.4;
    const m = mat(P0.band('paper'), '#e1ded5', { map: titleTex(face(caps), xb - xa, y1 - y0, z, { bg: 0.1, fg: 0.95, rim: 0.8 }) });
    g.add(box(xa, xb, y0, y1, z, z + 0.04, MT.ironD)); const p = plane(g, xb - xa, y1 - y0, m); p.position.copy(V((xa + xb) / 2, (y0 + y1) / 2, z - 0.005));
    for (const x of [xa + 0.3, xb - 0.3]) for (let k = 0; y1 + 0.1 + k * 0.13 < HT - 1.45; k++) { const l = sh(new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.014, 4, 8), MT.chain)); l.scale.set(1, 1.4, 1); l.position.copy(V(x, y1 + 0.07 + k * 0.13, z + 0.02)); l.rotation.y = k & 1 ? 0 : Math.PI / 2; g.add(l); }
    const L = new THREE.PointLight(0xffd9a0, 5, 2.4, 2); L.position.copy(V((xa + xb) / 2, y0 - 0.5, z - 0.9)); g.add(L); }
  // T1: painted in lime-white along the face of the second roof beam, between the hanging chain and a bulb's cable, in
  // the title face (round 17), lit from below by two bulkhead lamps hung under the beam
  { const g = grp('T1'), z0 = 8.4, xa = -1.0, xb = 3.4, a = Math.atan2(0.13, 0.72), zc = z0 + 0.065 - 0.012;
    // the beam's face leans its top towards the eye: its height on screen, from its top and bottom edges
    const ys = (dy, dz) => SHOT0.vy - (SHOT0.f * (HT - 0.36 + dy - SHOT0.ey)) / (zc + dz), hpx = Math.round(ys(-0.35 * Math.cos(a), 0.35 * Math.sin(a)) - ys(0.35 * Math.cos(a), -0.35 * Math.sin(a)));
    const tx = titleTex(face(nm), xb - xa, 0.7, zc, { bg: 0.22, fg: 1, hpx, dx: -4 }), m = mat(P0.band('paper'), '#e1ded5', { map: tx, emissive: '#141312' }); m.emissiveMap = tx;
    const p = plane(g, xb - xa, 0.7, m); p.rotation.x = a; p.position.copy(V((xa + xb) / 2, HT - 0.36, zc));
    for (const x of [-0.5, 2.9]) { // hung below the beam, under the name, so they never sit among the letters
      const yb = HT - 0.72, yl = HT - 1.32, zl = z0 + 0.02;
      g.add(box(x - 0.015, x + 0.015, yl + 0.1, yb, zl - 0.015, zl + 0.015, MT.iron)); // drop rod from the beam's underside
      g.add(box(x - 0.13, x + 0.13, yl - 0.06, yl + 0.1, zl - 0.13, zl + 0.13, MT.ironD), box(x - 0.1, x + 0.1, yl + 0.1, yl + 0.12, zl - 0.1, zl + 0.1, MT.lamp)); // a bulkhead lamp, its glass facing up
      const L = new THREE.PointLight(0xfff0d0, 10, 3.0, 2); L.position.copy(V(x, yl + 0.25, zl - 0.35)); g.add(L);
    } }
  // T3: a signal lamp box over the drum: a black tin box hung on rods from the first truss's tie beam, its letters cut
  // through the face and lit amber from inside
  { const g = grp('T3'), z = 6.2, xa = 1.8, xb = 5.0, y0 = 4.95, y1 = 5.75;
    g.add(box(xa, xb, y0, y1, z, z + 0.3, MT.black));
    const tx = titleTex(face(caps), xb - xa - 0.08, y1 - y0 - 0.08, z, { bg: 0.0, fg: 1 }), m = mat(P0.band('ember'), '#000000', { map: tx, emissive: '#deb95c' }); m.emissiveMap = tx;
    const p = plane(g, xb - xa - 0.08, y1 - y0 - 0.08, m); p.position.copy(V((xa + xb) / 2, (y0 + y1) / 2, z - 0.005));
    for (const x of [xa + 0.4, xb - 0.4]) g.add(box(x - 0.025, x + 0.025, y1, HT - 1.45, z + 0.12, z + 0.17, MT.iron)); }
  anim.push(() => { const cur = window.SP_TITLE?.['kernel'] ?? TITLE_REC; enforce(groups[cur], 'kernel: unknown title ' + cur); for (const [id, g] of Object.entries(groups)) g.visible = id === cur; });
}
// ---- the gate (owner, 2026-12-24): the way in from Userspace, two iron leaves in the empty first metre before the eye. It is
// only there while window.SP_GATE is set (the dive, src/debug/world3d-crossings.ts), so the room's own picture never changes.
// Takes: docs in dive/art/takes.json (G1 to G7). Metres; the leaves' faces stand at z 1.1.
function buildGate(G, anim) {
  const g = new THREE.Group(), X = -3.108, Z = 1.1, WY = 2.2, Y0 = 0.5, Y1 = 2.68; g.visible = false; G.add(g);
  const RV = new THREE.CylinderGeometry(0.55, 1, 1, 7), rivets = (to, m, list) => { // [x, y, z of the plate, radius]: domed heads, standing proud of their plate
    const I = sh(new THREE.InstancedMesh(RV, m, list.length)), o = new THREE.Object3D(); o.rotation.x = Math.PI / 2;
    list.forEach(([x, y, z, r], i) => { o.position.copy(V(x, y, z - r * 0.35)); o.scale.set(r, r * 0.8, r); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); to.add(I); };
  const run = (x0, y0, x1, y1, n, z, r = 0.014) => Array.from({ length: n }, (_, i) => [x0 + ((x1 - x0) * i) / (n - 1), y0 + ((y1 - y0) * i) / (n - 1), z, r]);
  const STEP = [[Y0, 0.07], [1.34, 0.07], [1.34, -0.07], [1.78, -0.07], [1.78, 0.07], [WY + 0.36, 0.07], [WY + 0.36, -0.07], [Y1, -0.07]]; // the leaves' edges lock into each other
  const leaves = [-1, 1].map((d) => {
    const L = new THREE.Group(), far = X + d * 1.62, e = STEP.map(([y, x]) => [X + x + d * 0.003, y]), at = (u) => X + d * u;
    L.add(prism('z', d > 0 ? [...e.map((p) => p).reverse(), [far, Y0], [far, Y1]].reverse() : [...e, [far, Y1], [far, Y0]], Z, Z + 0.3, MT.wall, [0.8, 0.8]));
    const span = (a, b, y0, y1, z0, z1, m, c = 0.012) => cbox('z', Math.min(at(a), at(b)), Math.max(at(a), at(b)), y0, y1, z0, z1, m, c, [0.6, 0.6]);
    const R = [];
    for (const y of [0.9, 1.56, 2.5]) { L.add(span(0.1, 1.6, y - 0.075, y + 0.075, Z - 0.05, Z, MT.iron)); R.push(...run(at(0.16), y + 0.045, at(1.56), y + 0.045, 14, Z - 0.05), ...run(at(0.16), y - 0.045, at(1.56), y - 0.045, 14, Z - 0.05)); } // straps, two rows of rivets
    for (const u of [0.52, 1.02, 1.5]) { L.add(span(u - 0.06, u + 0.06, Y0, Y1, Z - 0.028, Z, MT.ironD)); R.push(...run(at(u), 0.6, at(u), 2.62, 19, Z - 0.028, 0.012)); } // stiles
    L.add(span(0.085, 0.13, Y0, Y1, Z - 0.02, Z, MT.ironD, 0.008));
    for (const [u, y, r, q] of [[0.77, 1.98, 0.13, 1], [1.26, 1.22, 0.1, 0]]) { const c = cylZ(L, r, Z - 0.02, Z, q ? MT.red : MT.ironD, at(u), y, 18); c.userData.q = 1; R.push(...Array.from({ length: 8 }, (_, i) => [at(u) + Math.cos(i * 0.785) * r * 0.78, y + Math.sin(i * 0.785) * r * 0.78, Z - 0.02, 0.01])); }
    // a patch plate, put on crooked over an old dent
    { const p = span(0.6, 0.93, 1.08, 1.36, Z - 0.016, Z, MT.plate, 0.03); L.add(p); R.push(...run(at(0.63), 1.11, at(0.9), 1.11, 5, Z - 0.016, 0.009), ...run(at(0.63), 1.33, at(0.9), 1.33, 5, Z - 0.016, 0.009)); }
    rivets(L, MT.iron, R); g.add(L); return L;
  });
  // the bolts: four bright rods across the seam, drawn back into castings on both leaves
  const bolts = []; for (const y of [WY + 0.22, WY - 0.22, 1.2, 0.8]) for (const d of [-1, 1]) {
    const c = [X + d * 0.3, X + d * 0.42].sort((a, b) => a - b); leaves[(d + 1) / 2].add(cbox('z', c[0], c[1], y - 0.06, y + 0.06, Z - 0.13, Z, MT.ironD, 0.02, [0.5, 0.5]));
    const b = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.62, 12), MT.brass)); b.rotation.z = Math.PI / 2; b.userData.home = X + d * 0.312; b.userData.d = d; b.position.copy(V(b.userData.home, y, Z - 0.075)); leaves[(d + 1) / 2].add(b); bolts.push(b); }
  // the wheel, cast and red like the drum, where the cursor rests; it stands on the right leaf
  const wheel = new THREE.Group(); { const r = 0.255, ring = sh(new THREE.Mesh(new THREE.TorusGeometry(r, 0.034, 8, 30), MT.red)); wheel.add(ring);
    for (let i = 0; i < 5; i++) { const s = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, r, 8), MT.red)), a = (i * Math.PI * 2) / 5; s.position.set(Math.cos(a) * r / 2, Math.sin(a) * r / 2, 0); s.rotation.z = a - Math.PI / 2; wheel.add(s); const k = sh(new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), MT.brass)); k.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.02); wheel.add(k); }
    const hub = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.1, 10), MT.red)); hub.rotation.x = Math.PI / 2; wheel.add(hub); }
  wheel.position.copy(V(X, WY, Z - 0.17)); leaves[1].add(wheel); cylZ(leaves[1], 0.15, Z - 0.08, Z, MT.ironD, X, WY, 20); cylZ(leaves[1], 0.05, Z - 0.17, Z, MT.iron, X, WY, 12);
  // what holds it: an iron header with two bulkhead lamps, then the street in section (brick, cut pipes, kerb stone, asphalt)
  const top = 3.2; g.add(cbox('z', X - 1.7, X + 1.7, Y1, Y1 + 0.17, Z - 0.1, Z + 0.4, MT.ironD, 0.015, [0.6, 0.6]), box(X - 1.7, X + 1.7, Y1 + 0.17, top - 0.09, Z - 0.02, Z + 0.4, MT.brick, { uv: [0.5, 0.5] }), cbox('z', X - 1.7, X + 1.7, top - 0.09, top, Z - 0.06, Z + 0.4, MT.conc, 0.01, [0.5, 0.5]));
  rivets(g, MT.iron, [...run(X - 1.6, Y1 + 0.13, X + 1.6, Y1 + 0.13, 27, Z - 0.1), ...run(X - 1.6, Y1 + 0.04, X + 1.6, Y1 + 0.04, 27, Z - 0.1)]);
  for (const [x, r] of [[-1.12, 0.07], [-0.9, 0.05], [0.5, 0.06], [1.04, 0.08]]) { cylZ(g, r, Z - 0.09, Z, MT.iron, X + x, Y1 + 0.3, 14); cylZ(g, r * 0.68, Z - 0.095, Z - 0.05, MT.black, X + x, Y1 + 0.3, 14); }
  const lamps = [-0.78, 0.78].map((x) => { g.add(box(X + x - 0.05, X + x + 0.05, Y1 - 0.03, Y1 + 0.05, Z - 0.2, Z - 0.1, MT.ironD)); const b = sh(new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), MT.lamp)); b.castShadow = false; b.position.copy(V(X + x, Y1 - 0.05, Z - 0.15)); g.add(b); const l = new THREE.PointLight(0xffc880, 0, 3, 2); l.position.copy(V(X + x, Y1 - 0.12, Z - 0.3)); g.add(l); return l; });
  // the furnace's light through the gap: one lamp behind the leaves for their edges, two before them that rake across the plates
  const back = new THREE.PointLight(0xff8a2a, 0, 4, 2), rake = [1.75, 2.45].map((y) => { const l = new THREE.PointLight(0xff7a2a, 0, 3.4, 2); l.position.copy(V(X, y, Z - 0.13)); g.add(l); return l; }); back.position.copy(V(X, 1.9, Z + 0.55)); g.add(back);
  const cool = [-0.95, 0.95].map((x) => { const l = new THREE.PointLight(0x7f9ccc, 0, 3, 2); l.position.copy(V(X + x, 1.15, Z - 0.75)); g.add(l); return l; }); // what is left of the street's light
  // the furnace's breath: a wall of the same fire behind the seam, there as the leaves crack and gone before they are wide
  const puffs = [0, 1, 2, 3].map((h) => { const I = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), MT.fire[h], 150); I.frustumCulled = false; g.add(I); return I; });
  const EM = MT.fire[1], N = 40, sparks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.009, 0.009, 0.009), EM, N), o = new THREE.Object3D(); sparks.frustumCulled = false; g.add(sparks);
  const cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
  anim.push((t) => { const q = window.SP_GATE; g.visible = !!q; if (!q) return; // q: turn, draw, open (0..1 each), out (the gate's own lamps fade as it leaves)
    wheel.rotation.z = -q.turn * Math.PI * 1.5; for (const b of bolts) b.position.x = b.userData.home + b.userData.d * 0.27 * q.draw;
    const w = q.open * 1.62; leaves.forEach((L, i) => { L.position.x = (i ? 1 : -1) * w; });
    const heat = sm(q.draw * 0.35 + q.open * 5) * (1 - sm((q.open - 0.55) / 0.45)), fl = 1 + 0.12 * Math.sin(t * 13) + 0.08 * Math.sin(t * 29);
    lamps.forEach((l) => { l.intensity = 2.6 * (1 - q.out); }); back.intensity = 16 * heat * fl; rake.forEach((l, i) => { l.intensity = 4.2 * heat * (i ? 1.05 : fl); }); cool.forEach((l) => { l.intensity = 1.5 * (1 - q.out); });
    const br = sm(q.draw * 1.2 - 0.2) * (1 - sm(q.open / 0.2));
    puffs.forEach((I, h) => { for (let i = 0; i < 150; i++) { const n = h * 150 + i, a = (K.hash2(n, 1) + t * (0.7 + K.hash2(n, 2) * 0.6)) % 1, y = 0.75 + K.hash2(n, 4) * 1.75 + a * 0.4; o.position.copy(V(X + (K.hash2(n, 6) - 0.5) * (0.28 + q.open * 1.7) + Math.sin(t * 3 + n) * 0.02, y, Z + 0.42 + h * -0.035 + K.hash2(n, 8) * 0.08)); o.scale.setScalar(Math.max(0.0001, br * 1.0 * (0.062 - h * 0.006) * Math.sin(Math.PI * Math.min(1, a + 0.12)))); o.scale.y *= 2.6; o.updateMatrix(); I.setMatrixAt(i, o.matrix); } I.instanceMatrix.needsUpdate = true; I.visible = br > 0.01; });
    for (let i = 0; i < N; i++) { const a = cl(q.open * 3.2 - K.hash2(i, 3) * 0.9), on = a > 0 && a < 1; o.position.copy(V(X + (K.hash2(i, 5) - 0.5) * (0.1 + a * 1.5), 1.1 + K.hash2(i, 7) * 1.1 + a * 0.55 - a * a * 0.25, Z + 0.25 - a * 0.75)); o.scale.setScalar(on ? 1.3 - a : 0.0001); o.updateMatrix(); sparks.setMatrixAt(i, o.matrix); } sparks.instanceMatrix.needsUpdate = true;
  });
}
// ---- the world, one per shot; the camera's yaw turns the whole hall about the eye -----------------------------------------
const worlds = new Map();
TK.onCase('kernel', () => worlds.clear());
const shotOf = (P) => ({ vx: 140, vy: 96, f: 120, ex: -3.2, ey: 1.7, ez: 0, yaw: 0, ...P });
function world(P) {
  init();
  const p = shotOf(P), key = JSON.stringify([p.vx, p.vy, p.f, p.ex, p.ey, p.ez, p.yaw]); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), pivot = new THREE.Group(), G = new THREE.Group(), anim = []; scene.add(pivot); pivot.add(G);
  pivot.position.set(p.ex, p.ey, -p.ez); G.position.set(-p.ex, -p.ey, p.ez); pivot.rotation.y = (p.yaw * Math.PI) / 180;
  buildHall(G); buildPuddles(G, anim); buildDrum(G, anim); buildEngine(G, anim); buildFurniture(G, anim); buildGrit(G, anim); buildLights(scene, G, anim); buildTitles(G, anim); buildGate(G, anim);
  scene.fog = new THREE.Fog(0x030203, 7, 22);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: p.vx, vy: p.vy, f: p.f, eye: p.ey, ex: p.ex, ez: p.ez, near: 0.1, far: 80 });
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const w = world(P); w.update(fl.motion === false ? 1.2 : t);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('kernel/z6-3t', w.scene.children[0].children[0], w.cam, fl.motion === false ? 1.2 : t, { K, PAL: palAt(), R: { ...R, critter: CRIT, 'critter-lit': CRIT_LIT[0] } }); } // the props page: props on seats in the hall's own group, so they turn with it in every shot (props3t/kernel.js)
  return K.frame(w.scene, w.cam, img, { fl, pal: palAt(), mask, spread: 0.085, grain: 0.05, edge: 0.62, crease: 0.34, ao: 0.72 });
}
const TAKES = [
  { id: 'K61', name: 'Fire as a simulation, baked', area: 'motion', refs: ['r13', 'r14', 'r22'],
    seen: 'r13 and r14: real flames are no shape at all, a mass of hot gas torn into tongues by the draught; r22: a pixel fire is a loop of frames.',
    rule: 'The fire is computed, not keyed: parcels rise by buoyancy, drift in a draught, cool and die; the result is baked once into a loop.',
    apply: 'bakeFire(): about 6 parcels a frame at 24 fps over a 3 s loop, 3 substeps each, buoyancy 3.6 x heat, drag, a seven-swirl draught, cooling faster with height; positions, sizes and heat buckets stored per frame; played back through instanced blobs.' },
  { id: 'K62', name: 'Colour by temperature', area: 'palette', refs: ['r13', 'r19', 'r21'],
    seen: 'r13: white-yellow at the root over the coals, orange, then red where it thins. r19 and r21: the fire is the only hot colour in a cold dark.',
    rule: 'Each parcel\u2019s colour is its temperature: five steps of the flame ramp, the hottest at the bed.',
    apply: 'Five instanced meshes, one per heat step (efdf91, deb95c, c68b39, a36328, 993a31), parcels shrinking as they cool.' },
  { id: 'K63', name: 'Sparks rise', area: 'motion', refs: ['r19', 'r20', 'r13'],
    seen: 'r19 and r20: sparks drift up from a fire in bright single points; an open firedoor spits them.',
    rule: 'Sparks are single bright points with long lives, rising fast; some leave by the mouth and die in the air in front of the arch.',
    apply: 'About 10 sparks a second, launched at 1.3 to 2.2 m/s, weakly coupled to the draught; those that reach the mouth leave and rise clear of the furnace face, dying by 3.4 m.' },
  { id: 'K64', name: 'A seamless loop', area: 'motion', refs: ['r22', 'r23'],
    seen: 'r22 and r23: a sprite fire\u2019s frames cycle with no jump.',
    rule: 'The loop never shows a seam.',
    apply: 'The draught and the hot spots move at whole multiples of the loop frequency, and every parcel is born within one loop and shown at its age modulo the loop, so frame 71 runs into frame 0 exactly.' },
  { id: 'K65', name: 'The bed and the light breathe with the fire', area: 'light', refs: ['r14', 'r13', 'r21'],
    seen: 'r14: the lining and bed glow with the flames; r21: the light on the room swells and sinks with the fire.',
    rule: 'The coals and the firelight follow the simulated fire, not a separate sine.',
    apply: 'The baked heat per frame drives the coals\u2019 glow and the fire, spill, lick and ember lights.' },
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
  { id: 'K51', name: 'A boiler front, built', area: 'form', refs: ['r15', 'r16', 'r17', 'r6'],
    seen: 'r15 and r16: brick-set boiler fronts are held by iron buckstays and bands, the fire doors in cast-iron frames under arched brickwork, the ash-pit doors below with draught rosettes, all on a raised base. r6: Menzel builds the mill from few heavy masses with every edge cut.',
    rule: 'The furnace is architecture, read from big to small: plinth, setting, arch, door, then the iron that binds it.',
    apply: 'Two-step concrete plinth; brick setting with four riveted buckstays and a riveted top band; eleven alternating firebrick and red-brick voussoirs with a proud keystone and skewbacks over a cast-iron frame with a deadplate; a riveted cornice and a hood narrowing into the banded flue.' },
  { id: 'K52', name: 'The door hung open', area: 'form', refs: ['r15', 'r14', 'r13'],
    seen: 'r15: each fire door hangs on two strap hinges with a latch on the far side. r13 and r14: you see the fire through the open door, framed by its iron.',
    rule: 'The fire door is a real plate on real hinges, opened away from the eye, its liner lit by the fire it guards.',
    apply: 'An arched iron door with an inset liner, strap hinges on barrels on the far jamb, a handle and draught rosette, opened 170 degrees so it lies back along the far cheek, out of the view into the mouth; a latch keeper on the near jamb.' },
  { id: 'K53', name: 'Fire with depth', area: 'light', refs: ['r13', 'r14', 'r22', 'r23'],
    seen: 'r13: flames rise from a bed of glowing coals, white-yellow at the root, orange to red at the tips. r14: the inside of a firebox is a lined chamber the fire lights. r22 and r23: pixel fire is tongues, not a panel.',
    rule: 'The fire is a volume: coals below, tongues rising, the lining lit from within; light spills out only through the mouth.',
    apply: 'The furnace turned 25 degrees toward the hall and its front wall thinned to 0.12 m, so the wide view sees in; a firebrick-lined chamber 1.3 m deep, its front row of tongues just behind the arch; 150 coal lumps in three heats mounded to the back; fourteen twisted cone tongues in three rows with a heat gradient up each; a shadowed light inside the chamber so the mouth shapes its spill, and a weaker spill light outside.' },
  { id: 'K54', name: 'Tongues that rise', area: 'motion', refs: ['r22', 'r13'],
    seen: 'r22: a fire strip loops quick frames; r13: tongues lean, twist and stretch.',
    rule: 'Each tongue stretches, leans, twists and ripples upward at its own phase; the fire light breathes with them, all inside the chamber.',
    apply: 'Per-frame vertex motion: height 1 \u00b1 0.25, a lean growing with height, a twist of 2 to 5 rad plus a sway, and a bulge travelling up at 8 rad/s.' },
  { id: 'K55', name: 'Gauges on their piping', area: 'texture', refs: ['r16', 'r17', 'r9'],
    seen: 'r16 and r17: a boiler front carries its gauges and water glass on small-bore pipe and cocks, on a riveted plate.',
    rule: 'The green dials hang on something: a riveted board, a header pipe, a cock each, and a water glass between brass cocks.',
    apply: 'Gauge board with corner rivets, three dials, risers and cocks into a header pipe that enters the setting; a water gauge glass left of the arch.' },
  { id: 'K48', name: 'Fire, teeth and beacon move at their own rates', area: 'motion', refs: ['r1', 'r11', 'r22'],
    seen: 'r1: wheels of a movement turn at ratios of each other. r11: a governor spins faster than the engine. r22: a fire strip is five frames cycled quickly.',
    rule: 'Crank and pinion quick, the drum and its ring gears a third as fast, the fire three flicker speeds, the beacon a slow pulse; the lane stays still.',
    apply: 'Crank 1.35 rad/s with the pinion, the meshing spur gear and flange ring gears at a third, flame frames at 11 a second, the fire\u2019s light summed from three sines, a red beacon pulsing at 1.6 rad/s.' },
];
SCENES['kernel/z6-3t'] = {
  name: 'Z6T Simulated fire',
  title: 'Kernel: the winding engine house, its furnace fire simulated and baked',
  card: 'Z6T is Z5T with the fire simulated (owner, round 13: "fantastic, just try simulating the fire and baking it"): the fourteen hand-animated flame tongues are replaced by a particle fire simulated in JS when the page loads (no Blender; about 2,000 parcels over the loop, baked in a few milliseconds). Hot parcels rise off five wandering hot spots on the coal bed under buoyancy that grows with their heat, are carried by a turbulent draught (seven travelling swirls), cool as they climb, roll along the firebrick crown, and are coloured by temperature from white-yellow through orange to red; a few sparks shoot up, and some are spat out of the open door to rise and die in front of the arch. The draught and the hot spots repeat exactly every 3 s and every parcel is born within one loop, so the 3 s loop closes on itself with no seam. The coal bed and the fire\u2019s lights now breathe with the baked fire\u2019s heat. Everything else is Z5T. Z5T was Z4T with the furnace rebuilt (owner, round 12: "add more detailed architecture/geometry to the LHS furnace though, and make the fire 3D"): the firebox on the left is now a brick-set boiler front on a stepped plinth, bound by riveted buckstays and a top band, its mouth a firebrick arch of voussoirs with a proud keystone over a cast-iron frame; the whole furnace is turned 25 degrees toward the hall so the wide view looks into its mouth; the fire door hangs open on strap hinges, swung back flat along the setting\u2019s far cheek, ash-pit doors with draught rosettes sit below with a glowing slit, the green gauges hang on a riveted board with piping and a water glass, and a riveted cornice carries an iron hood into a flue that ducts back to the wall under the pipe runs. The fire is 3D: a firebrick-lined chamber with a mounded bed of coals in three heats and fourteen twisted flame tongues that rise, lean and flicker, lit from inside so the mouth shapes the light it spills. Rest of the hall unchanged, except: a bulb that sat buried in the old setting now hangs in front of the furnace, the steam drop that clipped it now feeds the steam main, and the coal heap, shovel and a puddle moved a little to clear the turned plinth. Z4T was Z with teeth and weight, from the owner\'s notes: the walls, piers and roof beams are board-marked concrete (chamfered, battered, one pier snapped off with its rebar showing) instead of red-brown panel; the gears have deep teeth that really mesh, with a toothed ring on each drum flange; the drum turns in a pit instead of sinking into a plinth; the firebox is hotter and flickers, and the room has unlike lamps (caged bulbs, green gauges, a pulsing red beacon, two wall lamps). Sound: fire in a brick firebox (a roaring draught, crackle, spark pops), cast iron, a steam engine, concrete hall \u00b7 hall \u00b7 the fire churns continuously on a 3 s loop with sparks popping out of the door about every 2 s, the crank turns at 1.35 rad/s and the drum at a third of it, the beacon pulses every 4 s, the depth needle creeps. Round 15, titles: the layer\u2019s name was added to the hall in three variants (painted on a roof beam, an enamel sign on chains, a lit signal lamp box); the recommended one, painted on the roof beam, is shown by default. Round 17, titles: every title is now in the game\u2019s own title face, crisp at game size and following the chosen letter case; the painted beam name is lit by two small lamps of its own.',
  layer: 'kernel',
  titleCase: true,
  mode: 'cga16-muted',
  ramps: R,
  s2: { default: 0.8, flame: 1, lamp: 0.95, dusk: 0.8, gauge: 0.95, alarm: 0.95 },
  takes: TAKES,
  titles: [
    { id: 'T1', name: 'Painted on the roof beam', how: 'Round 17: the name painted in lime-white in the game\u2019s own title face along the face of a concrete roof beam, crisp at game size, like a works name painted across a girder, lit from below by two small bulkhead lamps hung under the beam.', rec: true, why: 'It is part of the building itself, high over the drum and clear of the lane, and now reads sharply across the hall in the game\u2019s own letters, lit by lamps that belong to the beam.' },
    { id: 'T2', name: 'Enamel sign on chains', how: 'Round 17: white capitals in the title face, crisp at game size, on a black enamel sign with a white line, hung on two chains from the first roof truss and lit by a small lamp below, like a pithead\u2019s enamel notice.' },
    { id: 'T3', name: 'Signal lamp box', how: 'Round 17: capitals in the title face cut through a black tin box hung over the drum and lit amber from inside, like the lit signal board a winding engineman watches.' },
  ],
  thumbs: [
    { label: 'down the hall: the drum right, the furnace left, the slot and its dusk far off', vx: 140, vy: 96, f: 120, ex: -3.2, ey: 1.7, ez: 0, yaw: 0, floor: { sy: [134, 166], sx: [130, 270], n: 3 } },
    { label: 'from the engine end, looking back: the red spur gear over the drum, the pinion at its foot', vx: 150, vy: 92, f: 120, ex: 0.9, ey: 1.5, ez: 14.2, yaw: 172, floor: { sy: [130, 164], sx: [20, 120], n: 3 } },
    { label: 'from the roof gallery: the whole hall laid out, drum, engine, fire', vx: 150, vy: 52, f: 100, ex: -0.5, ey: 5.6, ez: -0.5, yaw: -8, floor: { sy: [100, 150], sx: [60, 160], n: 3 } },
    { label: 'the engine, from the left of the hall: cylinder, guides, crank', vx: 150, vy: 90, f: 130, ex: -3.6, ey: 1.3, ez: 3.6, yaw: 32, floor: { sy: [124, 164], sx: [20, 160], n: 3 } },
    { label: 'from the roof gallery on the drum side: the drum from above, its rope running to the slot', vx: 150, vy: 70, f: 105, ex: 5.8, ey: 4.6, ez: 1.5, yaw: -24, floor: { sy: [118, 160], sx: [90, 280], n: 3 } },
    { label: 'the firebox, side on: the fire, the gauges, the steam main', vx: 150, vy: 92, f: 125, ex: -1.5, ey: 1.5, ez: 5.0, yaw: -60, floor: { sy: [126, 164], sx: [30, 250], n: 3 } },
    { label: 'the furnace front, square on: the arch, the open door, the fire inside', vx: 150, vy: 96, f: 125, ex: -1.8, ey: 1.6, ez: 3.4, yaw: -65, floor: { sy: [134, 166], sx: [150, 290], n: 3 } },
    { label: 'low into the mouth: the flames and the coal bed, the door\u2019s lit liner', vx: 150, vy: 100, f: 150, ex: -3.4, ey: 1.2, ez: 3.2, yaw: -55, floor: { sy: [136, 166], sx: [170, 290], n: 3 } },
    { label: 'low at the drum\u2019s near flange: the brake lever, the spokes and the ring gear', vx: 150, vy: 112, f: 150, ex: 2.0, ey: 0.9, ez: 3.0, yaw: 0, floor: { sy: [140, 166], sx: [10, 290], n: 3 } },
  ],
  pick: 0,
  pickWhy: 'Same wide shot as Z5 so the fire change is judged in the room it lives in: the furnace\u2019s arch at left is filled with the simulated fire, the drum right, the lane dark and still; the low and square-on shots show the tongues, the bed and the sparks up close. (Z5: same wide shot as Z4 so the furnace change is comparable in the room it lives in: the furnace, turned toward the eye, shows its arch, gauges and the fire\u2019s tongues inside at left, the drum at right, the lane dark and still; the furnace detail reads up close in the square-on and low shots. (Z4: same wide shot as Z so the change is comparable: firebox hot and arched at left with the green gauges above it, the toothed drum right, grey board-marked concrete wall and beams overhead against the orange floor pool; the lane stays dark and still.)',
  landed: {
    K61: 'yes: in the pick the arch is filled with a churning fire of separate rising tongues over the coal bed, different in each motion shot; the bake runs once per page load in about 15 to 75 ms (measured in node) and holds about 420 parcels',
    K62: 'yes: white-yellow at the roots over the bed, yellow and orange higher, red at the torn tips under the crown, with dark gaps of lining between the tongues in the low and square-on shots',
    K63: 'partly: sparks are single bright points rising in the chamber and some leave by the door and rise in front of the arch; in the pick they are one or two pixels and only some motion shots catch one',
    K64: 'yes: by construction (periodic draught and hot spots, births within the loop, age taken modulo 72 frames); checked in node: the step from frame 71 to frame 0 is like any other (largest parcel move 0.12 m against 0.14 m elsewhere; the visible count changes by 3 against 2.1 on average)',
    K65: 'partly: the coal bed and the floor pool swell and sink a little with the fire\u2019s heat (\u00b125 percent at most); hard to see between stills',
    K51: 'yes: in the pick the turned front shows the voussoir ring and keystone, the gauge board, the ash-pit doors and the hood; the square-on shot shows plinth, buckstays, band and frame too; rivets are sub-pixel in the pick.',
    K52: 'yes: the door lies back along the far cheek in the pick (a dark arched leaf beside the mouth, not across the view) and in the square-on shot; hinges and keeper read only in close shots.',
    K53: 'yes: kept from Z5 (chamber, bed, lining, the mouth shaping the spill); the fire in it is now the simulation (K61)',
    K54: 'no: superseded in Z6 by K61; the keyed tongues are gone and the fire\u2019s motion is the baked simulation',
    K55: 'partly: dials, board and header read in the pick and square-on shot; risers, cocks and the water glass are a few pixels.',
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
