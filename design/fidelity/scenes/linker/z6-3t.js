// linker/z6-3t (version Z6, round 13: Z5 brightened partway back toward Z4, with spot pools on the floor at the boards, on the tank and down the aisle, and the tank's tokens lit). Was: linker/z5-3t (version Z5, round 12: Z4 with the exposure fixed: the sun and fill cut, darker walls, floor, glass and paper, dark steps added to the wall and brick ramps, short-range lamps and board lights). Was: linker/z4-3t (version Z4: Z with a shot from behind the glass tank facing the switchboards, which now have bigger lamps and thicker cords; first line was) linker/z3t (version Z, dimmed y3t: darker hall, dusk view in the windows, more switchboards; from y3t)
// linker/z3t (version X, the descent): the works' transmission house, band 2 of the mountain (valley floor works). Symbols are
// resolved by wiring: here one engine turns two line shafts hung under the roof, and every machine on the floor is joined to a
// shaft by a belt (some crossed), so everything in the hall is wired to everything else. Whitewashed brick, riveted iron
// trusses and shafts, wooden split pulleys, leather belts, red-lead machines. The light is the low afternoon sun through four
// tall windows in the left wall (shadow map), so the belts lay long diagonals of shadow over the floor. Built in three.js
// (three/kit.js); a level camera, yawed, with the pinhole's vanishing point for pitch. Needs `T3`.
{
const K = T3, { THREE, V, box, mat, hash2, tnoise, canvasTex } = K;
const fr = (v) => v - Math.floor(v);
const HX = 7, ZB = 18, RH = 8.4;
const SH = 6.3;
const SX = [-3.0, 3.0];
const R = {
  sky: ['#000000', '#000055', '#5555ff', '#aaaaff', '#ffffff'],
  wall: ['#000000', '#000055', '#555555', '#aaaaaa', '#ffffaa', '#ffffff'],
  brick: ['#000000', '#550000', '#aa0000', '#ff5500', '#ffaa55'],
  stone: ['#000055', '#555555', '#aaaaaa', '#ffffff'],
  iron: ['#000000', '#000055', '#555555', '#5555aa', '#aaaaaa'],
  belt: ['#550000', '#aa0000', '#ff5500', '#ff5555'],
  wood: ['#550000', '#aa5500', '#ffaa00', '#ffaa55'],
  lead: ['#550000', '#aa0000', '#ff5500', '#ff5555'],
  brass: ['#aa5500', '#ffaa00', '#ffff55', '#ffffaa'],
  lamp: ['#aa5500', '#ffaa00', '#ffff55', '#ffffaa'],
  ink: ['#000000', '#000055', '#555555'],
  tlamp: ['#005555', '#00aaaa', '#55ffff', '#aaffff'],
  cord: ['#555555', '#aaaaaa', '#ffffaa', '#ffffff'],
  board: ['#000055', '#555555', '#555555', '#5555aa'],
  gilt: ['#000000', '#550000', '#aa5500', '#ffaa00', '#ffff55'],
  enam: ['#000055', '#0000aa', '#5555ff', '#aaaaaa', '#ffffff'],
  lbox: ['#000000', '#005555', '#00aaaa', '#55ffff', '#aaffff'],
};
const BANDS = [
  { name: 'sky', ramps: [R.sky], cool: false, s2To: '#5555ff' },
  ...Object.keys(R).filter((n) => n !== 'sky').map((n) => ({ name: n, ramps: [R[n]], cool: false })),
];
// the Bind-Time Beetle's and the brass plug's own colours (body, ridge and prong; legs); critters only (props3t/linker.critters.js)
R.critter = ['#000000', '#550000', '#aa5500', '#ffaa00', '#ffff55', '#ffffaa', '#ffffff'];
BANDS.push({ name: 'critter', ramps: [R.critter, ['#000000', '#555555', '#aaaaaa', '#ffffff']], cool: false });
const TEX = {
  wash: () => canvasTex(32, (x, y) => 0.9 + (tnoise(x / 8, y / 8, 4) - 0.5) * 0.16 + (y % 16 === 15 ? -0.06 : 0)),
  brick: () => canvasTex(64, (x, y) => {
    const row = Math.floor(y / 8), u = fr((x + (row & 1 ? 8 : 0)) / 16);
    if (y % 8 === 7) return [190, 150, 130];
    const k = 1 + (hash2(Math.floor((x + (row & 1 ? 8 : 0)) / 16), row) - 0.5) * 0.1 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.1 - (u < 1 / 16 ? 0.1 : 0);
    return [176 * k, 84 * k, 46 * k];
  }, { colour: true }),
  flags: () => canvasTex(32, (x, y) => (x % 16 === 0 || y % 16 === 0 ? 0.55 : 0.88 + (((x >> 4) + (y >> 4)) & 1 ? 0.08 : -0.04) + (hash2(x >> 4, y >> 4) - 0.5) * 0.12 + (tnoise(x / 5, y / 5, 4) - 0.5) * 0.06)),
  plate: () => canvasTex(32, (x, y) => { const rv = (x % 16 === 3 || x % 16 === 12) && (y % 16 === 3 || y % 16 === 12); return rv ? 1.1 : (x % 16 === 0 || y % 16 === 0 ? 0.7 : 0.9 + (tnoise(x / 6, y / 6, 4) - 0.5) * 0.14); }),
  iron: () => canvasTex(16, (x, y) => 0.9 + (tnoise(x / 4, y / 4, 4) - 0.5) * 0.12),
  leather: () => canvasTex(16, (x, y) => 0.88 + (tnoise(x / 3, y / 8, 4) - 0.5) * 0.14 + (x % 8 === 0 ? -0.06 : 0)),
  view: () => canvasTex(32, (x, y) => { const u = y / 64; const hill = 40 + 5 * Math.sin(x * 0.4 + 1) + 4 * Math.sin(x * 0.17); const base = 0.3 + 0.4 * (1 - u) * (1 - u); if (y > hill) return 0.05 + hash2(x, y) * 0.03; return base + (hash2(x, y) - 0.5) * 0.04 + ((x === 9 && y === 47) || (x === 22 && y === 51) ? 0.5 : 0); }, { h: 64 }),
  planks: () => canvasTex(64, (x, y) => { const k = Math.floor(y / 8); if (y % 8 === 0) return 0.68; return 0.9 + (hash2(k, 7) - 0.5) * 0.14 + (tnoise(x / 16, y / 8, 4) - 0.5) * 0.06; }),
};
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rgb4' });
  const T = Object.fromEntries(Object.entries(TEX).map(([k, f]) => [k, f()]));
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  MT = {
    wall: M('wall', '#7c786e', { map: T.wash }), brick: M('brick', '#ffffff', { map: T.brick, flat: '#a85028' }), floor: M('stone', '#8c8c94', { map: T.flags }),
    iron: M('iron', '#8890a8', { map: T.iron }), ironD: M('iron', '#5a6078', { map: T.iron }), belt: M('belt', '#e05040', { map: T.leather, side: THREE.DoubleSide }),
    wood: M('wood', '#d0a060', { map: T.planks }), lead: M('lead', '#c04838', { map: T.plate }), lamp: M('lamp', '#ffd070', { emissive: '#ffb040' }), token: M('lamp', '#ffe890', { emissive: '#ffe070' }), crate: M('wood', '#c89858', { map: T.planks }), brass: M('brass', '#e0b840', {}), ink: M('ink', '#202028', {}),
    sky: M('sky', '#4858a0', { map: T.view, emissive: '#101428' }), roof: M('iron', '#40445a', { map: T.iron }),
  };
  MT.glass = mat(PAL.band('iron'), '#5c7090', { emissive: '#0a1418', phong: true, specular: 0x808080, shininess: 120, side: THREE.DoubleSide }); MT.glass.transparent = true; MT.glass.opacity = 0.2; MT.glass.depthWrite = false;
  MT.marble = M('stone', '#8a8886', { map: T.flags, phong: true, shininess: 90, specular: 0x888888 }); MT.pool = K.water('sky', '#3a6a88'); MT.enamel = M('lead', '#2a8a7a', { map: T.plate }); MT.cloth = M('belt', '#9a8a68', { side: THREE.DoubleSide }); MT.paper = M('wall', '#9c9484', {});
  MT.screen = M('lamp', '#90ffb0', { emissive: '#60ff90' }); MT.neon = M('lamp', '#ff6070', { emissive: '#ff4050' }); MT.crystal = M('tlamp', '#80f0e8', { emissive: '#40c8c0' });
  const BR = K.hx('#e0b840'), STEEL = K.hx('#2c3038'), INK = K.hx('#06060c');
  const jacks = K.canvasTex(64, (x, y) => { const u = (x % 8) - 3.5, v = (y % 8) - 3.5, d = Math.hypot(u, v), k = 0.92 + (hash2(x >> 3, y >> 3) - 0.5) * 0.1 + (hash2(x, y) - 0.5) * 0.05; if (d < 1.5) return INK; if (d < 2.5) return BR.map((c) => c * (v < 0 ? 1 : 0.7) * k); return STEEL.map((c) => c * k * (1 + (tnoise(x / 6, y / 6, 4) - 0.5) * 0.3)); }, { colour: true });
  MT.board = M('board', '#ffffff', { map: jacks, flat: '#2c3038' }); MT.woodD = M('wood', '#8a5a30', { map: T.planks });
  MT.tlamp = M('tlamp', '#80fff0', { emissive: '#40d8c8' }); MT.tlampD = M('tlamp', '#208880', { emissive: '#106058' });
  MT.cordA = M('cord', '#fff4c8', { emissive: '#605830' }); MT.cordB = M('cord', '#c8d0d8', { emissive: '#404850' });
  MT.sky.fog = false;
}
const place = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const shad = (g, m) => K.shadowed(new THREE.Mesh(g, m));
function buildShell(G) {
  const add = (m) => (G.add(m), m);
  add(box(-HX - 1, HX + 1, -0.2, 0, -8, ZB + 1, MT.floor, { uv: [1.4, 1.4] }));
  const WZ = [3, 7, 11, 15];
  add(box(-HX - 0.5, -HX, 0, 1.6, -8, ZB, MT.brick, { uv: [3, 3] })); add(box(-HX - 0.5, -HX, 6.4, RH + 0.4, -8, ZB, MT.brick, { uv: [3, 3] }));
  let z0 = -8;
  for (const wz of WZ) { add(box(-HX - 0.5, -HX, 1.6, 6.4, z0, wz - 1.1, MT.brick, { uv: [3, 3] })); z0 = wz + 1.1; }
  add(box(-HX - 0.5, -HX, 1.6, 6.4, z0, ZB, MT.brick, { uv: [3, 3] }));
  for (const wz of WZ) {
    const sky = add(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 4.8), MT.sky)); sky.rotation.y = Math.PI / 2; sky.position.copy(V(-HX - 0.3, 4.0, wz));
    for (const y of [2.8, 4.4]) add(box(-HX - 0.06, -HX + 0.02, y, y + 0.06, wz - 1.1, wz + 1.1, MT.ironD));
    add(box(-HX - 0.06, -HX + 0.02, 1.6, 6.4, wz - 0.03, wz + 0.03, MT.ironD));
    add(box(-HX - 0.1, -HX + 0.3, 1.5, 1.6, wz - 1.2, wz + 1.2, MT.wall, { uv: [1, 1] }));
  }
  add(box(HX, HX + 0.5, 0, RH + 0.4, -8, ZB, MT.wall, { uv: [3, 3] }));
  add(box(-HX, HX, 0, RH + 0.4, ZB, ZB + 0.5, MT.wall, { uv: [3, 3] }));
  add(box(-HX - 0.5, HX + 0.5, RH + 2.3, RH + 2.45, -8, ZB + 0.5, MT.roof, { uv: [2, 2] }));
  for (let z = -2; z <= ZB; z += 3) {
    add(box(-HX, HX, RH - 0.2, RH, z, z + 0.16, MT.ironD));
    const rf = (s) => { const m = shad(new THREE.BoxGeometry(Math.hypot(HX, 2.3) + 0.1, 0.14, 0.14), MT.ironD); m.position.copy(V(s * HX / 2, RH + 1.15, z + 0.08)); m.rotation.z = -s * Math.atan2(2.3, HX); return m; };
    add(rf(1)); add(rf(-1)); add(box(-0.07, 0.07, RH, RH + 2.3, z + 0.01, z + 0.15, MT.ironD));
    for (const s of SX) add(box(s - 0.04, s + 0.04, SH + 0.3, RH - 0.2, z + 0.06, z + 0.1, MT.ironD));
  }
}
function pulley(G, anim, x, y, z, r, w, m, spokes = 4, dir = 1) {
  const g = new THREE.Group(); g.position.copy(V(x, y, z)); G.add(g);
  g.add(shad(new THREE.CylinderGeometry(r, r, w, Math.max(14, Math.round(r * 24))).rotateX(Math.PI / 2), m));
  if (r > 0.3) {
    g.add(shad(new THREE.CylinderGeometry(r * 0.78, r * 0.78, w * 1.05, 16).rotateX(Math.PI / 2), MT.ink));
    for (let k = 0; k < spokes; k++) { const sp = shad(new THREE.BoxGeometry(r * 1.6, Math.min(0.1, r * 0.12), w * 0.6), m); sp.rotation.z = (k * Math.PI) / spokes; g.add(sp); }
  }
  const hr = Math.min(0.14, r * 0.3);
  g.add(shad(new THREE.CylinderGeometry(hr, hr, w * 1.4, 8).rotateX(Math.PI / 2), MT.brass));
  anim.push((t) => { g.rotation.z = dir * ((t * 0.5) / Math.max(r, 0.3)); });
}
function belt(G, a, b, z, w = 0.22, crossed = false) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  for (const s of [1, -1]) {
    const p0 = [a[0] + s * nx * a[2], a[1] + s * ny * a[2]], p1 = [b[0] + (crossed ? -s : s) * nx * b[2], b[1] + (crossed ? -s : s) * ny * b[2]];
    const len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    const m = shad(new THREE.BoxGeometry(len, 0.035, w), MT.belt); m.position.copy(V((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, z)); m.rotation.z = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]); G.add(m);
  }
}
function buildDrive(G, anim) {
  const add = (m) => (G.add(m), m);
  for (const sx of SX) { const sh = shad(new THREE.CylinderGeometry(0.07, 0.07, ZB - 0.5, 8).rotateX(Math.PI / 2), MT.iron); G.add(place(sh, sx, SH, (ZB - 0.5) / 2 + 0.3)); }
  const ms = [[3.5, 0], [6.5, 1], [9.5, 0], [12.5, 1], [15.5, 0]];
  for (const [z, k] of ms) for (const side of [0, 1]) {
    const sx = SX[side], dirOut = side ? 1 : -1, mx = sx + dirOut * 2.25, h = 1.5 + hash2(Math.round(z), side) * 0.9, px = mx - 0.25 * dirOut;
    add(box(mx - 0.8, mx + 0.8, 0, 0.55, z - 0.5, z + 0.5, MT.lead, { uv: [0.8, 0.8] }));
    add(box(mx - 0.7, mx + 0.7, 0.55, 0.7, z - 0.42, z + 0.42, MT.ironD));
    add(box(px - 0.2, px + 0.2, 0.7, h, z - 0.3, z + 0.3, MT.lead));
    const py = h + 0.3, pr = 0.28 + 0.09 * ((Math.round(z) * 3 + side) % 3);
    pulley(G, anim, px, py, z + 0.5, pr, 0.2, MT.wood, 4, side ? -1 : 1);
    add(box(px - 0.02, px + 0.02, h, py, z + 0.4, z + 0.42, MT.ironD));
    const sr = 0.4 + 0.12 * ((Math.round(z) * 5 + side) % 3);
    pulley(G, anim, sx, SH, z + 0.5, sr, 0.22, MT.wood, 6, side ? -1 : 1);
    belt(G, [sx, SH, sr], [px, py, pr], z + 0.5, 0.2, k === 1 && side === 0);
    add(box(mx - 0.1, mx + 0.1, 0.8, 0.95, z - 0.55, z - 0.5, MT.brass));
  }
  for (const z of [8.0, 11.2, 14.4]) {
    pulley(G, anim, SX[0], SH, z, 0.8, 0.3, MT.wood, 6, 1); pulley(G, anim, SX[1], SH, z, 0.8, 0.3, MT.wood, 6, z > 10 ? 1 : -1);
    belt(G, [SX[0], SH, 0.8], [SX[1], SH, 0.8], z, 0.26, z > 10 && z < 12);
  }
}
function buildEngineWall(G, anim) {
  const add = (m) => (G.add(m), m);
  add(box(-3.4, 3.4, 0, 0.5, ZB - 1.4, ZB - 0.1, MT.ironD, { uv: [0.8, 0.8] }));
  pulley(G, anim, 0, 2.6, ZB - 0.9, 1.9, 0.5, MT.iron, 8, 1);
  for (const sx of SX) { pulley(G, anim, sx, SH, ZB - 0.9, 0.7, 0.4, MT.wood, 6, -1); belt(G, [0, 2.6, 1.9], [sx, SH, 0.7], ZB - 0.9, 0.3, false); }
  add(box(-0.8, 0.8, 0, 2.6, ZB - 0.5, ZB - 0.1, MT.lead, { uv: [0.8, 0.8] }));
}
function buildExtras(G, anim, scene) {
  const add = (m) => (G.add(m), m);
  // plank walkway down the aisle, riveted dado band on the walls, crates, hanging ochre lamps, glowing tokens riding the belts
  add(box(-0.9, 0.9, 0, 0.03, -8, ZB, MT.wood, { uv: [1, 3] }));
  add(box(-HX, -HX + 0.1, 0.0, 1.0, -8, ZB, MT.ironD, { uv: [3, 1] })); add(box(HX - 0.1, HX, 0.0, 1.0, -8, ZB, MT.ironD, { uv: [3, 1] }));
  for (const [x, z, s] of [[-5.6, 1.5, 0.9], [-5.2, 2.4, 0.6], [5.6, 5.0, 0.8], [5.5, 13.5, 1.0], [-5.6, 10, 0.7], [5.3, 8.5, 0.6]]) { add(box(x - s / 2, x + s / 2, 0, s, z - s / 2, z + s / 2, MT.crate, { uv: [1, 1] })); add(box(x - s / 2 - 0.02, x + s / 2 + 0.02, s * 0.45, s * 0.5, z - s / 2 - 0.02, z + s / 2 + 0.02, MT.brass)); }
  // hero 1: a glass symbol tank on a marble plinth in the aisle, holding a lattice of glowing tokens; belts tie it to both shafts
  const HXp = 0.9, HZ = 5.8;
  add(box(HXp - 1.5, HXp + 1.5, 0, 0.6, HZ - 1.5, HZ + 1.5, MT.marble, { uv: [1, 1] })); add(box(HXp - 1.6, HXp + 1.6, 0.6, 0.72, HZ - 1.6, HZ + 1.6, MT.brass));
  // Z6: the tank in two shells. The far shell is glass in both passes; the near shell draws only in the colour pass and is
  // left out of the kit's band pass, so the tokens behind it keep their own lit teal and red band instead of the glass's
  if (!MT.glassF) for (const [k, sd] of [['glassF', THREE.FrontSide], ['glassB', THREE.BackSide]]) { const m = MT.glass.clone(); m.side = sd; m.userData = { band: MT.glass.userData.band, flat: MT.glass.userData.flat }; MT[k] = m; }
  for (const gm of [MT.glassB, MT.glassF]) { const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 4.2, 28), gm); tank.position.copy(V(HXp, 2.82, HZ)); G.add(tank);
    if (gm === MT.glassF) tank.onBeforeRender = (rd, sc, cam, geo, mtl) => geo.setDrawRange(0, mtl === MT.glassF ? Infinity : 0); }
  for (const y of [0.78, 2.8, 4.9]) { const rg = shad(new THREE.CylinderGeometry(1.28, 1.28, 0.16, 28), MT.brass); rg.position.copy(V(HXp, y, HZ)); G.add(rg); }
  for (let a = 0; a < 6; a++) { const ca = a * Math.PI / 3, b = shad(new THREE.BoxGeometry(0.07, 4.2, 0.07), MT.brass); b.position.copy(V(HXp + Math.cos(ca) * 1.25, 2.82, HZ + Math.sin(ca) * 1.25)); G.add(b); }
  for (let i = 0; i < 18; i++) { const c = shad(new THREE.OctahedronGeometry(0.22 + 0.08 * (i % 3)), i % 3 ? MT.crystal : MT.neon); const ca = i * 2.4, rr = (i % 3) * 0.3; const base = [HXp + Math.cos(ca) * rr, 1.2 + (i % 6) * 0.55, HZ + Math.sin(ca) * rr]; c.position.copy(V(...base)); G.add(c); anim.push((t) => { c.rotation.y = t * 0.6 + i; c.position.copy(V(base[0], base[1] + 0.12 * Math.sin(t * 0.8 + i), base[2])); }); }
  { const L = new THREE.PointLight(0x80e0ff, 16, 4.5, 2); L.position.copy(V(HXp, 3, HZ)); scene.add(L); }
  for (const sx of SX) { const dx = HXp - sx; const ln = Math.hypot(dx, 4.9 - SH); const m = shad(new THREE.BoxGeometry(ln, 0.035, 0.3), MT.belt); m.position.copy(V((sx + HXp) / 2, (SH + 4.9) / 2, HZ)); m.rotation.z = Math.atan2(4.9 - SH, dx); G.add(m); }
  // hero 2: a big teal enamel switchboard with lit screens on the back wall above the engine, cloth bunting and paper tags on the shafts
  add(box(-5, 5, 3.3, 6.0, ZB - 0.25, ZB - 0.05, MT.enamel, { uv: [3, 1] }));
  for (let i = 0; i < 5; i++) { add(box(-4.3 + i * 1.8, -3.1 + i * 1.8, 3.8, 5.5, ZB - 0.3, ZB - 0.25, i % 2 ? MT.screen : MT.neon)); }
  for (const z of [4.5, 9, 13.5]) for (let i = 0; i < 6; i++) { const f = box(-3 + i, -2.6 + i, SH - 0.9 - (i % 2) * 0.2, SH - 0.3, z - 0.01, z + 0.01, i % 2 ? MT.cloth : MT.paper); G.add(f); }
  { const w = K.waterSurface(-5.6, -3.8, 12, 16, 0.02, MT.pool, MT.brass); G.add(w.group); anim.push((t) => w.tick(t)); }
  // four tall switchboard cabinets along the right wall (after the Switchboard hall): steel frame, walnut cornice and base,
  // a brass-ringed jack field, a row of teal call lamps, patch cords looping between jacks, a desk shelf with keys
  for (const z of [3, 7, 11, 15]) {
    const x0 = HX - 0.75, x1 = HX - 0.05, zl = z - 1.25, zr = z + 1.25;
    add(box(x0, x1, 0, 0.95, zl, zr, MT.woodD, { uv: [1, 1] }));
    add(box(x0 - 0.5, x0 + 0.1, 0.95, 1.02, zl, zr, MT.wood, { uv: [1, 1] }));
    for (let k = 0; k < 4; k++) add(box(x0 - 0.42 + k * 0.1, x0 - 0.36 + k * 0.1, 1.02, 1.07, zl + 0.2 + k * 0.6, zl + 0.36 + k * 0.6, MT.brass));
    add(box(x0, x1, 0.95, 3.3, zl, zr, MT.board, { uv: [0.5, 0.5] }));
    for (const zz of [zl, zr - 0.1]) add(box(x0 - 0.04, x1, 0.95, 3.4, zz, zz + 0.1, MT.iron));
    add(box(x0 - 0.04, x1, 2.95, 3.05, zl, zr, MT.iron));
    add(box(x0 - 0.08, x1, 3.3, 3.5, zl - 0.05, zr + 0.05, MT.woodD, { uv: [1, 1] }));
    for (let i = 0; i < 9; i++) { const lm = box(x0 - 0.1, x0 - 0.01, 3.03, 3.29, zl + 0.16 + i * 0.26, zl + 0.36 + i * 0.26, (i + Math.round(z)) % 3 ? MT.tlampD : MT.tlamp); lm.castShadow = false; add(lm); }
    // a row of big amber call lamps across the middle of the jack field, so the board reads as a lit board at 300x170
    for (let i = 0; i < 7; i++) { const lm = box(x0 - 0.12, x0 - 0.01, 1.55, 1.8, zl + 0.15 + i * 0.33, zl + 0.37 + i * 0.33, i % 3 === 1 ? MT.neon : MT.screen); lm.castShadow = false; add(lm); }
    for (let c = 0; c < 9; c++) {
      const za = zl + 0.25 + (c * 0.27) % 1.9, zb = za + 0.5 + 0.25 * (c % 2), ya = 2.6 - (c % 3) * 0.45, yb = ya - 0.15 - 0.2 * (c % 2), pts = [];
      for (let u = 0; u <= 10; u++) { const f = u / 10; pts.push(V(x0 - 0.06 - 0.18 * Math.sin(Math.PI * f), ya + (yb - ya) * f - 0.35 * Math.sin(Math.PI * f), za + (zb - za) * f)); }
      G.add(K.shadowed(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.05, 5), c % 2 ? MT.cordA : MT.cordB)));
    }
    const L = new THREE.PointLight(0x50e8d0, 30, 5.5, 2); L.position.copy(V(x0 - 0.9, 2.8, z)); scene.add(L);
  }
  let n = 0;
  for (const z of [2, 6.5, 11, 15.5]) for (const x of [-1.5, 1.5]) {
    add(box(x - 0.015, x + 0.015, SH + 0.3, SH + 1.6, z - 0.015, z + 0.015, MT.ironD));
    add(box(x - 0.18, x + 0.18, SH + 0.12, SH + 0.3, z - 0.18, z + 0.18, MT.brass));
    add(box(x - 0.13, x + 0.13, SH - 0.05, SH + 0.12, z - 0.13, z + 0.13, MT.lamp));
    if (n++ % 2 === 0 || true) { const L = new THREE.PointLight(0xffb050, 26, 8, 2); L.position.copy(V(x, SH - 0.3, z)); scene.add(L); }
  }
  for (const [z, sx, r, ph] of [[3.5, -3, 0.5, 0], [9.5, 3, 0.5, 1.3], [8, 0, 0.8, 2.1], [14.4, 0, 0.8, 0.7]]) {
    const tk = shad(new THREE.BoxGeometry(0.14, 0.14, 0.26), MT.token); G.add(tk);
    anim.push((t) => { const u = fr(t * 0.15 + ph); tk.position.copy(V(sx + (u - 0.5) * 5.4, SH - r - 0.02 + 0.02, z + 0.5)); });
  }
}
// Round 15, titles: the layer's name built into the hall, one group per variant; paint shows only the picked one
// (window.SP_TITLE.linker, else the recommended T5). Linker has one name in both modes.
const TITLE = 'Dynamic linker', TITLE_REC = 'T5';
// a canvas texture of lines of text: bg/fg colours, the font, nearest filtering (crisp at game size)
function textTex(lines, { w, h, face, size, bg, fg, lh = 1.0, glowBg = null, fill = 0.88 }) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  // the largest font size up to `size` whose widest line fits `fill` of the width
  const fontOf = (n) => { const [wt, ...fam] = face.split(' '); return `${wt} ${n}px ${fam.join(' ')}`; };
  let px; for (px = size; px > 4; px--) { g.font = fontOf(px); if (Math.max(...lines.map((t) => g.measureText(t).width)) <= w * fill) break; }
  const font = fontReady(fontOf(px));
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  const n = lines.length;
  lines.forEach((ln, i) => g.fillText(ln, w / 2, h / 2 + (i - (n - 1) / 2) * h * lh / n));
  const em = document.createElement('canvas'); em.width = w; em.height = h; const ge = em.getContext('2d');
  ge.fillStyle = glowBg ?? '#000000'; ge.fillRect(0, 0, w, h); ge.fillStyle = '#ffffff'; ge.font = font; ge.textAlign = 'center'; ge.textBaseline = 'middle';
  lines.forEach((ln, i) => ge.fillText(ln, w / 2, h / 2 + (i - (n - 1) / 2) * h * lh / n));
  const mk = (cv) => { const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.userData.colour = true; return t; };
  return { map: mk(c), glow: mk(em) };
}
function fontReady(f) { if (!document.fonts.check(f)) throw new Error(`linker titles: font not loaded: ${f}`); return f; }
function buildTitles(scene) {
  const T = {};
  const grp = (id) => { const g = new THREE.Group(); g.name = 'title-' + id; scene.add(g); T[id] = g; return g; };
  const yw = 0.84; // the picked shot's yaw: hung signs turn to face it
  const up = TK.cased('linker', TITLE, 'upper'), two = up.split(' ');
  // round 16 (owner: "with the font changes I would like to see T1 ... no need for ALL UPPERCASE"): T1, T5 and T6 letter
  // the name in the game's own title face (TK 'nullion'), in sentence case unless the owner picks a case
  const nm = TK.cased('linker', TITLE, 'as').split(' ');
  const gilt = TK.lines(nm, { font: 'nullion' }, 3);
  // T1: a walnut header board along the wall above the switchboards, gilt block capitals in two lines (an exchange's header board)
  { const g = grp('T1');
    const z0 = 1.0, z1 = 4.9, y0 = 3.6, y1 = 4.75, L = z1 - z0;
    // the name in the title face, one texel per font pixel, on the walnut, the board's proportions (pad to its aspect)
    const cv0 = TK.canvasOf(gilt, { ink: '#ffc860', outline: '#1a0a04', shadow: '#1a0a04', pad: 0 });
    const bw = Math.max(cv0.width + 8, Math.ceil((cv0.height + 6) * L / (y1 - y0))), bh = Math.round(bw * (y1 - y0) / L);
    const cv = document.createElement('canvas'); cv.width = bw; cv.height = bh; const cg = cv.getContext('2d');
    cg.fillStyle = '#3a1c0c'; cg.fillRect(0, 0, bw, bh); cg.drawImage(cv0, Math.floor((bw - cv0.width) / 2), Math.floor((bh - cv0.height) / 2));
    const m = mat(PAL.band('gilt'), '#ffffff', { map: TK.texture(THREE, cv), flat: '#5a3010' });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(L, y1 - y0), m); pl.rotation.y = -Math.PI / 2; pl.position.copy(V(HX - 0.13, (y0 + y1) / 2, (z0 + z1) / 2)); g.add(pl);
    g.add(box(HX - 0.12, HX, y0 - 0.05, y0, z0 - 0.05, z1 + 0.05, MT.woodD), box(HX - 0.12, HX, y1, y1 + 0.05, z0 - 0.05, z1 + 0.05, MT.woodD));
    g.add(box(HX - 0.12, HX, y0, y1, z0 - 0.05, z0, MT.woodD), box(HX - 0.12, HX, y0, y1, z1, z1 + 0.05, MT.woodD));
    g.add(box(HX - 0.06, HX, y0 - 0.1, y1 + 0.1, z0 - 0.1, z1 + 0.1, MT.woodD));
    const L1 = new THREE.PointLight(0xffc878, 9, 3.2, 2); L1.position.copy(V(HX - 1.0, y1 + 0.35, 1.9)); g.add(L1);
    const L2 = new THREE.PointLight(0xffc878, 9, 3.2, 2); L2.position.copy(V(HX - 1.0, y1 + 0.35, 4.0)); g.add(L2);
    for (const z of [1.9, 4.0]) { g.add(box(HX - 1.0, HX, y1 + 0.42, y1 + 0.46, z - 0.02, z + 0.02, MT.ironD)); g.add(box(HX - 1.08, HX - 0.92, y1 + 0.3, y1 + 0.42, z - 0.08, z + 0.08, MT.lamp)); }
  }
  // Round 17, T5 (owner on round 16's T5: "the font shouldn't be an overlay/pasted on top per se, moreso it should be a
  // little region where resolution is intentionally higher, with the font actually existing in-world"): a walnut header
  // board on a gallows bracket out from the right wall, turned square to the picked shot, its texture one texel per
  // screen pixel; the title face at one texel per font pixel (the game's own title at its own size), carved and gilt (light top and left edges, dark bottom
  // and right edges, a dark cut line and a shadow on the walnut), under two small sign lamps on goosenecks.
  { const g = grp('T5');
    const s = Math.sin(yw), co = Math.cos(yw), F = [s, co], Rr = [co, -s]; // scene-space forward and screen-right
    const cam = [-0.02, 2.03], fpx = 100; // the picked shot's eye and focal length in game pixels
    const D = 3.6, lat = 0.9 * D, yc = 1.5 + 0.44 * D; // depth, right of centre, height: the board's centre on screen
    const cx = cam[0] + F[0] * D + Rr[0] * lat, cz = cam[1] + F[1] * D + Rr[1] * lat, tx = D / fpx; // a texel = a game pixel
    const m2 = gilt, padX = 6, padY = 5, cw = m2.w + padX * 2 + 2, ch = m2.h + padY * 2 + 2;
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; const cg = cv.getContext('2d');
    const px = (x, y, c) => { cg.fillStyle = c; cg.fillRect(x, y, 1, 1); };
    cg.fillStyle = '#3a1c0c'; cg.fillRect(0, 0, cw, ch);
    // a carved gilt line inset round the board
    cg.fillStyle = '#c08030'; cg.fillRect(3, 3, cw - 6, 1); cg.fillRect(3, 3, 1, ch - 6); cg.fillStyle = '#7a4a18'; cg.fillRect(3, ch - 4, cw - 6, 1); cg.fillRect(cw - 4, 3, 1, ch - 6);
    const on = (x, y) => x >= 0 && y >= 0 && x < m2.w && y < m2.h && m2.bits[y * m2.w + x] === 1, ox = padX + 1, oy = padY + 1;
    for (let y = -1; y <= m2.h + 1; y++) for (let x = -1; x <= m2.w + 1; x++) {
      if (on(x, y)) continue;
      if (on(x - 1, y - 1) || on(x - 1, y) || on(x, y - 1)) px(ox + x, oy + y, '#120602'); // the shadow the raised letter casts
      else if (on(x + 1, y) || on(x, y + 1) || on(x + 1, y + 1)) px(ox + x, oy + y, '#1e0c04'); // the cut round it
    }
    for (let y = 0; y < m2.h; y++) for (let x = 0; x < m2.w; x++) if (on(x, y))
      px(ox + x, oy + y, !on(x, y - 1) || !on(x - 1, y) ? '#fff0a0' : !on(x, y + 1) || !on(x + 1, y) ? '#b06818' : '#f0b040');
    const BW = cw * tx, BH = ch * tx, face = mat(PAL.band('gilt'), '#ffffff', { map: TK.texture(THREE, cv), flat: '#3a1c0c' });
    const rot = (m, x, y, z) => { m.rotation.y = -yw; m.position.copy(V(x, y, z)); return K.shadowed(m); };
    g.add(rot(new THREE.Mesh(new THREE.BoxGeometry(BW, BH, 0.06), [MT.woodD, MT.woodD, MT.woodD, MT.woodD, face, MT.woodD]), cx, yc, cz));
    // a moulded frame standing proud of the face, and a back board
    const fr0 = 0.07, back = (d) => [cx + F[0] * d, cz + F[1] * d];
    for (const [w, h, dx, dy] of [[BW + 2 * fr0, fr0, 0, BH / 2 + fr0 / 2], [BW + 2 * fr0, fr0, 0, -BH / 2 - fr0 / 2], [fr0, BH, BW / 2 + fr0 / 2, 0], [fr0, BH, -BW / 2 - fr0 / 2, 0]]) {
      const [bx, bz] = back(-0.02); g.add(rot(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.1), MT.woodD), bx + Rr[0] * dx, yc + dy, bz + Rr[1] * dx));
    }
    { const [bx, bz] = back(0.06); g.add(rot(new THREE.Mesh(new THREE.BoxGeometry(BW + 0.3, BH + 0.3, 0.04), MT.ironD), bx, yc, bz)); }
    // the gallows bracket: an iron bar along the top, two arms back to the wall, a strut under the long one
    const top = yc + BH / 2 + fr0 + 0.12, end = (k) => [cx + Rr[0] * k * (BW / 2 + 0.05), cz + Rr[1] * k * (BW / 2 + 0.05)];
    const bar = (a, b, t = 0.08) => { const A = V(...a), B = V(...b), m = new THREE.Mesh(new THREE.BoxGeometry(t, t, A.distanceTo(B)), MT.iron); m.position.copy(A).add(B).multiplyScalar(0.5); m.lookAt(B); g.add(K.shadowed(m)); };
    const [lx, lz] = end(-1), [rx, rz] = end(1);
    bar([lx, top, lz], [rx, top, rz]);
    bar([lx, top, lz], [HX, top, lz]); bar([rx, top, rz], [HX, top, rz]);
    bar([HX, top - 1.3, lz], [(lx + HX) / 2, top, lz], 0.05);
    for (const k of [-0.42, 0.42]) { const hx0 = cx + Rr[0] * k * BW, hz0 = cz + Rr[1] * k * BW; bar([hx0, top, hz0], [hx0, yc + BH / 2 + fr0, hz0], 0.03); }
    // two sign lamps on goosenecks from the top bar, out in front, shaded downwards onto the board
    for (const k of [-0.27, 0.27]) {
      const bx = cx + Rr[0] * k * BW, bz = cz + Rr[1] * k * BW, ax = bx - F[0] * 0.5, az = bz - F[1] * 0.5, ly = top + 0.08;
      bar([bx, top, bz], [bx, ly, bz], 0.03); bar([bx, ly, bz], [ax, ly, az], 0.03);
      g.add(rot(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.2), MT.iron), ax, ly - 0.02, az));
      g.add(rot(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.14), MT.lamp), ax, ly - 0.1, az));
      const L = new THREE.PointLight(0xffd090, 9, 3.0, 2); L.position.copy(V(ax - F[0] * 0.1, ly - 0.15, az - F[1] * 0.1)); g.add(L);
    }
  }
  const HC = [4.08, 3.25, 1.93], HW = 2.3, HH = 1.0;
  // hung plate: centre, size; hangs on two rods from the roof truss at z=1 and an iron bar under the trusses
  const hung = (g, w, h, faceMat, edgeMat) => {
    const c = HC, s = Math.sin(yw), co = Math.cos(yw);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), [edgeMat, edgeMat, edgeMat, edgeMat, faceMat, edgeMat]);
    K.shadowed(plate); plate.rotation.y = -yw; plate.position.copy(V(...c)); g.add(plate);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, h + 0.06, 0.03), edgeMat); rim.rotation.y = -yw; rim.position.copy(V(c[0] + s * 0.03, c[1], c[2] + co * 0.03)); g.add(rim);
    const top = c[1] + h / 2;
    for (const k of [-1, 1]) {
      const x = c[0] + k * co * (w / 2 - 0.08), z = c[2] - k * s * (w / 2 - 0.08);
      g.add(K.shadowed(place(new THREE.Mesh(new THREE.BoxGeometry(0.03, RH - 0.2 - top, 0.03), MT.ironD), x, (top + RH - 0.2) / 2, z)));
      g.add(box(x - 0.04, x + 0.04, RH - 0.28, RH - 0.2, 1.0, 4.16, MT.ironD)); // a bar under the trusses at z=1 and z=4
    }
    return plate;
  };
  // Round 17: the hung plates' faces are drawn one texel per game pixel at the plate (its depth in the picked shot over
  // the focal length), the name in the game's own title face, so the letters are crisp and not resampled
  const HD = (HC[0] + 0.02) * Math.sin(yw) + (HC[2] - 2.03) * Math.cos(yw), htx = HD / 100;
  const plate = (m, ground, { ink, shadow = null, border = null, outline = null }) => {
    const cw = Math.round(HW / htx), ch = Math.round(HH / htx), cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
    const cg = cv.getContext('2d'); cg.fillStyle = ground; cg.fillRect(0, 0, cw, ch);
    if (border) { cg.fillStyle = border; cg.fillRect(3, 3, cw - 6, 1); cg.fillRect(3, ch - 4, cw - 6, 1); cg.fillRect(3, 3, 1, ch - 6); cg.fillRect(cw - 4, 3, 1, ch - 6); }
    const c0 = TK.canvasOf(m, { ink, shadow, outline, pad: 1 });
    if (c0.width > cw - 8 || c0.height > ch - 6) throw new Error(`linker titles: the name does not fit the hung plate (${c0.width}x${c0.height} in ${cw}x${ch})`);
    cg.drawImage(c0, Math.floor((cw - c0.width) / 2), Math.floor((ch - c0.height) / 2));
    return cv;
  };
  const caps = TK.lines(two, { font: 'nullion' }, 3);
  // a shaded pendant lamp on a rod from the roof, in front of the hung plate
  const pendant = (g) => { const x = HC[0] - Math.sin(yw) * 0.9, z = HC[2] - Math.cos(yw) * 0.9;
    g.add(box(x - 0.015, x + 0.015, 4.12, RH - 0.2, z - 0.015, z + 0.015, MT.ironD), box(x - 0.1, x + 0.1, 4.04, 4.12, z - 0.1, z + 0.1, MT.ironD), box(x - 0.07, x + 0.07, 4.0, 4.04, z - 0.07, z + 0.07, MT.lamp)); };
  // T2: a blue enamel sign hung from the roof on rods, white capitals in the title face in two lines (a railway enamel sign)
  { const g = grp('T2');
    const cv = plate(caps, '#1a2a9a', { ink: '#ffffff', shadow: '#0a1040', border: '#ffffff' });
    hung(g, HW, HH, mat(PAL.band('enam'), '#ffffff', { map: TK.texture(THREE, cv), flat: '#1a2a9a' }), MT.ironD);
    const L = new THREE.PointLight(0xffd8a0, 6, 2.6, 2); L.position.copy(V(HC[0] - Math.sin(yw) * 0.9, 3.95, HC[2] - Math.cos(yw) * 0.9)); g.add(L);
    pendant(g);
  }
  // T3: a lamp box hung in the same place, its letters cut in a dark glass front and lit teal from inside (like the call lamps)
  { const g = grp('T3');
    const cv = plate(caps, '#061416', { ink: '#9ffff4', outline: '#0e3030' });
    const em = plate(caps, '#000000', { ink: '#ffffff' });
    const m = mat(PAL.band('lbox'), '#ffffff', { map: TK.texture(THREE, cv), flat: '#061416' }); m.emissive = new THREE.Color('#40e0d0'); m.emissiveMap = TK.texture(THREE, em);
    hung(g, HW, HH, m, MT.ironD);
    const L = new THREE.PointLight(0x50e8d0, 4, 2.0, 2); L.position.copy(V(HC[0] - Math.sin(yw) * 0.6, 2.9, HC[2] - Math.cos(yw) * 0.6)); g.add(L);
  }
  // T6: the hung plate (T2's place, square to the camera) in walnut with a brass line, the name in the title face in brass
  { const g = grp('T6');
    const cv = plate(gilt, '#2e1608', { ink: '#f0c868', shadow: '#0e0602', border: '#a07030' });
    hung(g, HW, HH, mat(PAL.band('gilt'), '#ffffff', { map: TK.texture(THREE, cv), flat: '#2e1608' }), MT.woodD);
    const L = new THREE.PointLight(0xffd090, 6, 2.6, 2); L.position.copy(V(HC[0] - Math.sin(yw) * 0.9, 3.95, HC[2] - Math.cos(yw) * 0.9)); g.add(L);
    pendant(g);
  }
  // T4: gilt capitals laid on the tank's glass, in two lines round its near side (gold leaf on a shop window)
  { const g = grp('T4');
    const cv = document.createElement('canvas'); const fs = 8, f = fontReady(`400 ${fs}px "Silkscreen"`);
    const cg0 = cv.getContext('2d'); cg0.font = f; const wpx = Math.ceil(Math.max(...two.map((t) => cg0.measureText(t).width))) + 2, hpx = two.length * (fs + 4);
    cv.width = wpx; cv.height = hpx; const cg = cv.getContext('2d'); cg.font = f; cg.fillStyle = '#fff'; cg.textAlign = 'left'; cg.textBaseline = 'top';
    two.forEach((t, i) => cg.fillText(t, Math.round((wpx - cg.measureText(t).width) / 2), i * (fs + 4) + 2));
    const px = cg.getImageData(0, 0, wpx, hpx).data, B = K.boxes(MT.brass);
    const HXp = 0.9, HZ = 5.8, Rr = 1.215, cell = 0.05, yTop = 2.45;
    const th0 = Math.atan2(2.03 - HZ, -0.02 - HXp); // towards the camera
    for (let y = 0; y < hpx; y++) for (let x = 0; x < wpx; x++) {
      if (px[(y * wpx + x) * 4 + 3] < 128) continue;
      const th = th0 + ((x - wpx / 2) * cell) / Rr; // scene angle; +x on the canvas runs right on screen
      const cx = HXp + Math.cos(th) * Rr, cz = HZ + Math.sin(th) * Rr, yy = yTop - y * cell;
      B.add(cx - cell / 2, cx + cell / 2, yy - cell, yy, cz - cell / 2, cz + cell / 2);
    }
    // a black shade one cell round every letter, a little inside the gilt (signwriters outline gold leaf to lift it off the glass)
    const D = K.boxes(MT.ink), on = (x, y) => x >= 0 && y >= 0 && x < wpx && y < hpx && px[(y * wpx + x) * 4 + 3] >= 128;
    for (let y = -1; y <= hpx; y++) for (let x = -1; x <= wpx; x++) {
      if (on(x, y)) continue; let nb = false; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (on(x + dx, y + dy)) nb = true;
      if (!nb) continue;
      const th = th0 + ((x - wpx / 2) * cell) / Rr, r2 = Rr - 0.01, cx = HXp + Math.cos(th) * r2, cz = HZ + Math.sin(th) * r2, yy = yTop - y * cell;
      D.add(cx - cell / 2, cx + cell / 2, yy - cell, yy, cz - cell / 2, cz + cell / 2);
    }
    g.add(B.build(), D.build());
    const L = new THREE.PointLight(0xffc878, 4, 2.2, 2); L.position.copy(V(0.2, 2.2, 3.6)); g.add(L);
  }
  return T;
}
const worlds = new Map();
TK.onCase('linker', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildShell(G); buildDrive(G, anim); buildEngineWall(G, anim); buildExtras(G, anim, scene);
  const titles = buildTitles(scene);
  // Z6: spot pools. Cone lights from the roof put lit ovals on the floor in front of each board, on the tank and plinth,
  // and down the aisle, with dark between them; no shadows (the hall's sun keeps the one shadow map)
  const spot = (x, y, z, tx, tz, i, ang, ty = 0) => { const L = new THREE.SpotLight(0xffc878, i, 11, ang, 0.55, 2); L.castShadow = false; L.position.copy(V(x, y, z)); const T = new THREE.Object3D(); T.position.copy(V(tx, ty, tz)); scene.add(L, T); L.target = T; return L; };
  for (const z of [3, 7, 11, 15]) spot(HX - 2.4, SH - 0.2, z, HX - 1.6, z, 130, 0.42);
  spot(0.9, SH - 0.2, 4.2, 0.9, 5.8, 90, 0.36, 0.7);
  for (const z of [0.5, 9.5, 13.5]) spot(0, SH - 0.2, z, 0, z + 0.6, 100, 0.38);
  const sun = K.sun(scene, { toSun: [-0.8, 0.42, 0.38], colour: 0xffb870, intensity: 0.9, centre: [0, 2.5, 9], size: 14, depth: 50, mapSize: 2048, bias: -0.0006, normalBias: 0.03 });
  scene.add(new THREE.HemisphereLight(0x8890b8, 0x584030, 0.28));
  scene.fog = new THREE.Fog(0x14121a, 12, 34);
  anim.push((t) => { const d = new THREE.Vector3(-0.8, 0.42 + 0.02 * Math.sin(t * 0.3), -0.38).normalize(); sun.position.copy(V(0, 2.5, 9)).addScaledVector(d, 25); });
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eh, ex: P.ex, ez: P.ez, near: 0.1, far: 60 });
  const yw = P.yaw ?? 0; cam.lookAt(V(P.ex + Math.sin(yw) * 10, P.eh, P.ez + Math.cos(yw) * 10)); cam.updateMatrixWorld();
  const w = { scene, cam, titles, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const w = world(P);
  w.update(fl.motion === false ? 2 : t);
  const cur = window.SP_TITLE?.['linker'] ?? TITLE_REC;
  if (!w.titles[cur]) throw new Error(`linker titles: no variant ${cur}`);
  for (const [id, g] of Object.entries(w.titles)) g.visible = id === cur;
  if (window.SP_MODE === 'props') P3.furnish('linker/z6-3t', w.scene, w.cam, fl.motion === false ? 2 : t, { K, PAL, R }); // the props page: critters (props3t/linker.critters.js)
  const ms = K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.02, edge: 0.4, crease: 0.15, ao: 0.4 });
  return ms;
}
SCENES['linker/z6-3t'] = {
  name: 'Spot pools in the hall (Z6)',
  title: 'Linker: the transmission house after dusk, switchboards glowing (Z)',
  card: 'Z6 (round 13; owner: "brighten it a little bit again, spot lighting accordingly, it\u2019s gotten too dark now. there\u2019s a real balance to strike"): the same shot and hall, set between Z4 (washed out) and Z5 (too dark). The dusk sun is back to about half of Z4 (0.9) and the sky fill to just over half (0.28); eight cone lights from the roof, without shadows, lay lit ovals on the floor in front of each of the four switchboards, one on the tank and its plinth and three down the aisle, with dark floor between them. The tank\u2019s tokens now read lit teal and red: the near half of the glass no longer counts in the band pass, so they keep their own lamp colours, and they glow a step brighter; the far half of the glass and its tint stay. Materials are as Z5. Was: Z5 (round 12; owner: "it looks overexposed and washed out"): the same shot from behind the glass tank and the same hall, relit: the dusk sun is cut to under a quarter and the sky fill to a third; walls, floor, plinth, glass, paper tags and bunting are darker; the wall and brick ramps gain black and navy steps so the walls fall off into dark; the tank glass is now dark iron-blue instead of pale sky; the hanging lamps and the four board lights reach only a few metres with a steep fall-off, so the bright parts are the lamps, the boards\u2019 call lamps and the cords; the window panes are a darker dusk blue. Z4 (round 11): Z with a new first shot taken from behind the glass symbol tank, looking across the aisle through its brass bars at the four switchboards on the right wall; the boards are made to read at game size: call lamps about twice as big, patch cords three times as thick and more of them, and brighter board lights. Everything else as Z. Z (dimmed Y): the same transmission house, much darker, the window panes now show a dim dusk view (hills, two far lamps) and three green-lit switchboards stand along the right wall; belts, wheels and shafts as before. Original Y card:  band 2 of the mountain, the valley-floor works. The linker wires symbols across objects; here one engine’s great wheel turns two line shafts under the roof and every machine on the floor is joined to a shaft by a belt, some crossed, with cross belts running shaft to shaft, so the whole hall is wired to the whole hall. Whitewashed and red brick, riveted iron trusses, wooden split pulleys, leather belts, red-lead machines with a brass tag at the foot of each belt. The low afternoon sun comes in through four tall windows in the left wall and the belts throw long diagonals of shadow over the floor; the wheels turn slowly and the sun drifts. Sound: brick, iron, leather belts, wooden pulleys, glass \u00b7 hall \u00b7 every pulley turns continuously (the great wheel slowest), tokens ride the cross belts (about 7 s a pass), the tank\u2019s tokens bob and turn, the dusk light drifts (about 20 s). Round 15, titles: four ways of putting the name in the hall were added (a gilt header board, a hung enamel sign, a hung lamp box, gold leaf on the tank), and the recommended lamp box is shown by default. Round 17, titles: the recommended header board now hangs on a wall bracket facing you, its carved gilt letters part of the board and lit by its own lamps; the hung plates letter the name in the title face, crisp at game size.',
  titles: [
    { id: 'T1', name: 'Gilt header board', how: 'Round 16: the name in the game\u2019s own title face, gilt with a dark outline, in two lines on a long walnut board along the wall above the switchboards, lit by two small lamps, after the header board over an old telephone exchange. Fully in the hall, so it narrows with the wall.' },
    { id: 'T2', name: 'Hung enamel sign', how: 'Round 17: a blue enamel plate with white capitals in the game\u2019s own title face, crisp at game size, in two lines, hung on rods from the roof trusses over the near switchboard and turned to face you, lit by a small shaded pendant lamp in front of it, after a railway station\u2019s enamel sign.' },
    { id: 'T3', name: 'Lit lamp box', how: 'Round 17: the same hung plate as a lamp box: dark glass with capitals in the title face cut through it and lit teal from inside, like the boards\u2019 call lamps.' },
    { id: 'T5', name: 'Gilt header board on a wall bracket', how: 'Round 17: a walnut header board in a moulded frame, on an iron gallows bracket out from the right wall and turned square to you, the name carved and gilt in the game\u2019s own title face (lit top edges, a shadow under each letter) and drawn finer than the rest of the hall, lit by two small sign lamps on goosenecks, after the header board over an old telephone exchange.', rec: true, why: 'Your T1 board, now facing you instead of narrowing along the wall: the letters are part of the board and lit by its own lamps, and every letter reads at the same crisp size.' },
    { id: 'T6', name: 'Walnut plate, brass title face', how: 'Round 17: the hung plate square to the camera, walnut with a brass line, the name in the title face in brass, crisp at game size, lit by a small shaded pendant lamp in front of it.' },
    { id: 'T4', name: 'Gold leaf on the tank', how: 'Gilt capitals laid in two lines round the near side of the glass symbol tank, after the gold-leaf lettering on a shop window.' },
  ],
  layer: 'linker',
  titleCase: true,
  mode: 'rgb4',
  ramps: (({ critter, ...set }) => set)(R), // the critters' colours stay out of the set piece's re-snap palette (grade.js gradePalette)
  s2: { default: S2_DIM },
  takes: [
    { id: 'ZK10', name: 'Spot pools between dark', area: 'light', refs: ['r4', 'r6', 'r1'],
      seen: 'Menzel\u2019s mill (r4) lights its hall in patches where the work glows, with dark floor between; Bari\u2019s rose window (r6) drops separate pools; the line-shaft shop (r1) hangs a lamp over each station.',
      rule: 'Brighten the room only partway: the floor reads in middle steps under each light and falls to navy between; the subject (boards, tank) stands in a pool.',
      apply: 'Sun 0.45 to 0.9, fill 0.16 to 0.28; eight roof spots (four at the boards, one on the tank, three in the aisle), decay 2, soft edges, no shadows; tank tokens kept in their own band and brighter.' },
    { id: 'ZK9', name: 'A dark hall lit at the boards', area: 'light', refs: ['r4', 'r6', 'r5'],
      seen: 'Menzel\u2019s rolling mill (r4) is a dark hall lit by its own work; the rose-window light (r6) and Hammershoi (r5) keep the room in shadow with light only where it enters.',
      rule: 'Big surfaces (walls, floor, the tank) sit in the middle and dark steps; brightness only at the lamps, the boards\u2019 lamps and the cords.',
      apply: 'Sun and fill cut, darker wall, floor, plinth, glass and paper, black and navy steps on the wall and brick ramps, lamps and board lights with decay 2 and short ranges.' },
    { id: 'XK1', name: 'Belts from shaft to machine to shaft', area: 'form', refs: ['r1', 'r2', 'r3'],
      seen: 'Line-shaft shops (r1, r2) hang belts from overhead shafts to each machine, many crossing.',
      rule: 'Linking is the picture: every machine joined to a shaft, some belts crossed, shafts joined to each other.',
      apply: 'Two line shafts with wooden pulleys, five machines a side each belted up to a shaft pulley, three shaft-to-shaft belts (one crossed), a great wheel at the back wall.' },
    { id: 'XK2', name: 'A great wheel on the engine wall', area: 'form', refs: ['r4', 'r2'],
      seen: 'Menzel’s mill (r4) hangs everything off driving wheels at the back of the shed.',
      rule: 'One source of motion at the end of the hall, belts rising from it to both shafts.',
      apply: 'A 3.8 m iron wheel at the back wall with belts up to the two end pulleys.' },
    { id: 'XK3', name: 'Low sun through tall windows, belt shadows', area: 'light', refs: ['r5', 'r6', 'r4'],
      seen: 'Sun slants through tall windows in a plain room and lies on the floor as stretched panes (r5, r6).',
      rule: 'The light comes only from the left windows, low, so every belt and shaft lays a long diagonal shadow across floor and machines.',
      apply: 'A directional sun at 25 degrees through window openings with a 2048 shadow map; a cool hemisphere fill; the sun drifts.' },
    { id: 'XK4', name: 'Whitewash, red lead and leather', area: 'palette', refs: ['r7', 'r1', 'r4'],
      seen: 'Brick (r7), painted machines and tan belts (r1).',
      rule: 'Each material is its own hue: grey-white walls going warm in the sun, red machines, tan leather, blue-black iron.',
      apply: 'One band each for wall, brick, floor stone, iron, belt, wood, red lead, brass, ink.' },
    { id: 'XK5', name: 'Riveted iron, brick courses, flags', area: 'texture', refs: ['r7', 'r8', 'r2'],
      seen: 'Brick (r7), riveted iron (r8), the shop floor (r2).',
      rule: 'One step of contrast: courses, flag joints, rough iron, leather seams.',
      apply: 'Small canvas textures in world metres.' },
    { id: 'XK6', name: 'The wheels turn', area: 'motion', refs: ['r2', 'r4'],
      seen: 'A line-shaft shop is a room of slow turning wheels (r2).',
      rule: 'Every pulley turns at a rate that follows its size; nothing else moves but the sun.',
      apply: 'Pulley groups rotate with spokes visible; the sun’s angle breathes.' },
    { id: 'ZK8', name: 'Behind the tank, facing the switchboards', area: 'form', refs: ['r1', 'r6', 'r4'],
      seen: 'A shop seen through a foreground object to its lit equipment (r1); Bari (r6) puts a dark foreground mass against the lit far room.',
      rule: 'The camera stands behind the glass tank so its brass bars and glowing tokens frame the shot, and the four switchboards on the far wall are the lit subject: big call lamps and bright cords you can count at 300x170.',
      apply: 'A camera at 1.6 m behind the tank looking along +x; lamps and cords enlarged, board point lights raised.' },
    { id: 'ZK7', name: 'Dusk in the panes, glowing boards', area: 'light', refs: ['r5', 'r6', 'r1'],
      seen: 'Hammershoi (r5) and Bari (r6) hold a room dim with light only at the openings; the shop (r1) is lit by its own fittings.',
      rule: 'Panes show a dim view (hills, two far lamps), never white; the working lights and switchboard glow carry the hall.',
      apply: 'A dusk texture on the pane planes, sun and fill cut by two thirds, three teal switchboards with green and red lamps on the right wall, each with a point light.' },
  ],
  thumbs: [
    { label: 'from behind the glass tank, across the aisle to the switchboards', ex: -0.02, ez: 2.03, eh: 1.5, yaw: 0.84, f: 100, vx: 150, vy: 84, pl: [{ sy: [128, 168], sx: [4, 296] }] },
    { label: 'from the near corner, belts crossing overhead', ex: 5.4, ez: 1.0, eh: 1.6, yaw: -0.5, f: 100, vx: 150, vy: 84, pl: [{ sy: [128, 168], sx: [4, 296] }] },
    { label: 'low, looking up through the belts', ex: -1.0, ez: 5.0, eh: 0.8, yaw: 0.5, f: 80, vx: 150, vy: 126, pl: [{ sy: [150, 168], sx: [4, 296] }] },
    { label: 'a machine and its belt, close', ex: 1.2, ez: 2.4, eh: 1.5, yaw: 0.85, f: 150, vx: 150, vy: 86, pl: [{ sy: [130, 168], sx: [4, 296] }] },
    { label: 'against the sun: windows and belts', ex: 4.4, ez: 8.0, eh: 1.6, yaw: -1.57, f: 95, vx: 150, vy: 80, pl: [{ sy: [128, 168], sx: [4, 296] }] },
    { label: 'down from a gantry at the shaft end', ex: 0.0, ez: 0.4, eh: 5.6, yaw: 0.0, f: 80, vx: 150, vy: 40, pl: [{ sy: [90, 168], sx: [4, 296] }] },
    { label: 'the great wheel on the engine wall', ex: -1.5, ez: 11.0, eh: 1.5, yaw: 0.25, f: 85, vx: 150, vy: 86, pl: [{ sy: [130, 168], sx: [4, 296] }] },
  ],
  pick: 0,
  pickWhy: 'The owner asked for a shot from behind the tubes facing the switchboard: the glass tank and its brass bars in front, the four lit boards with lamps and cords across the aisle, belts overhead. Was: belts cross in the air over the whole hall from the one corner that shows machines, shafts, windows and the sun’s shadows at once.',
  landed: {
    ZK10: 'yes: in the pick the floor in front of the two visible boards and down the aisle shows lit grey ovals with navy between, the plinth top is a lit amber disc, and the tank\u2019s tokens are bright teal octahedra; the right wall sits mid grey near the boards and falls to navy. Partly: the near aisle pool falls behind the plinth, and the tank\u2019s brass shelf discs now show as solid amber (they were veiled by the glass before).',
    ZK9: 'yes: in the pick the walls fall from grey near the boards to navy and black, the floor sits in mid grey and navy, the tank glass is dark iron-blue; the brightest parts are the call-lamp strips, the white cords on two boards and the lamp bulbs overhead. Partly weak: the tank\u2019s tokens read grey, not lit, and the floor shows no clear lamp pools.',
    XK1: 'yes: belts run from every machine up to the shaft pulleys, some crossed, and shaft to shaft; the hall reads as wired together.',
    XK2: 'yes: the great grey wheel on the back wall with belts rising to both shafts shows in shots 2, 3, 6 and 7.',
    XK3: 'yes: sun through the left windows lies in long pale diagonals across the floor, cut by belt and shaft shadows.',
    XK4: 'partly: red machines, tan belts, blue-black iron and grey-cream walls separate; the whitewash reads grey-pink more than cream.',
    XK5: 'partly: flag joints and brick show near; iron and leather are flat steps at game size.',
    ZK7: 'partly: panes are dark blue with a faint hill line, no longer white; the far lamps are too small to see at game size. Boards glow green and red on the right wall.',
    ZK8: 'yes: the picked shot stands behind the glass tank (its brass bars and rings fill the left third) and looks across the aisle to the right-wall switchboards: dark boards with a cyan lamp strip, a row of amber call lamps and white patch-cord loops show on two boards. Partly weak: only two of the four boards are in frame, a red machine hides the foot of one, and the lamps are 3 to 5 px.',
    XK6: 'yes: all pulleys turn slowly (seen across the motion shots) and the sun stripes drift.',
  },
  render() { return { L: { amb: 0.3, key: { dir: [0, -1, 0.5], i: 0.2 }, points: [], haze: { pos: 0.15, amt: 0.15 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
