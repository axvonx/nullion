// linker/x3t (version X, the descent): the works' transmission house, band 2 of the mountain (valley floor works). Symbols are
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
  sky: ['#5555ff', '#aaaaff', '#ffffff'],
  wall: ['#555555', '#aa5555', '#ffaaaa', '#ffffaa'],
  brick: ['#550000', '#aa0000', '#ff5500', '#ffaa55'],
  stone: ['#000055', '#555555', '#aaaaaa', '#ffffff'],
  iron: ['#000000', '#000055', '#555555', '#5555aa', '#aaaaaa'],
  belt: ['#550000', '#aa5500', '#ffaa55', '#ffffaa'],
  wood: ['#550000', '#aa5500', '#ffaa00', '#ffaa55'],
  lead: ['#550000', '#aa0000', '#ff5500', '#ff5555'],
  brass: ['#aa5500', '#ffaa00', '#ffff55'],
  ink: ['#000000', '#000055', '#555555'],
};
const BANDS = [
  { name: 'sky', ramps: [R.sky], cool: false, s2To: '#5555ff' },
  ...Object.keys(R).filter((n) => n !== 'sky').map((n) => ({ name: n, ramps: [R[n]], cool: false })),
];
const TEX = {
  wash: () => canvasTex(32, (x, y) => 0.9 + (tnoise(x / 8, y / 8, 4) - 0.5) * 0.16 + (y % 16 === 15 ? -0.06 : 0)),
  brick: () => canvasTex(64, (x, y) => {
    const row = Math.floor(y / 8), u = fr((x + (row & 1 ? 8 : 0)) / 16);
    if (y % 8 === 7) return [190, 150, 130];
    const k = 1 + (hash2(Math.floor((x + (row & 1 ? 8 : 0)) / 16), row) - 0.5) * 0.1 + (tnoise(x / 16, y / 16, 4) - 0.5) * 0.1 - (u < 1 / 16 ? 0.1 : 0);
    return [176 * k, 84 * k, 46 * k];
  }, { colour: true }),
  flags: () => canvasTex(32, (x, y) => (x % 16 === 0 || y % 16 === 0 ? 0.62 : 0.93 + (hash2(x >> 4, y >> 4) - 0.5) * 0.1)),
  iron: () => canvasTex(16, (x, y) => 0.9 + (tnoise(x / 4, y / 4, 4) - 0.5) * 0.12),
  leather: () => canvasTex(16, (x, y) => 0.88 + (tnoise(x / 3, y / 8, 4) - 0.5) * 0.14 + (x % 8 === 0 ? -0.06 : 0)),
  planks: () => canvasTex(64, (x, y) => { const k = Math.floor(y / 8); if (y % 8 === 0) return 0.68; return 0.9 + (hash2(k, 7) - 0.5) * 0.14 + (tnoise(x / 16, y / 8, 4) - 0.5) * 0.06; }),
};
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rgb4' });
  const T = Object.fromEntries(Object.entries(TEX).map(([k, f]) => [k, f()]));
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  MT = {
    wall: M('wall', '#e4e4e4', { map: T.wash }), brick: M('brick', '#ffffff', { map: T.brick, flat: '#a85028' }), floor: M('stone', '#c8c8cc', { map: T.flags }),
    iron: M('iron', '#8890a8', { map: T.iron }), ironD: M('iron', '#5a6078', { map: T.iron }), belt: M('belt', '#d09050', { map: T.leather, side: THREE.DoubleSide }),
    wood: M('wood', '#d0a060', { map: T.planks }), lead: M('lead', '#f06050', {}), brass: M('brass', '#e0b840', {}), ink: M('ink', '#202028', {}),
    sky: M('sky', '#b0c8f8', { emissive: '#d0e0ff' }), roof: M('iron', '#40445a', { map: T.iron }),
  };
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
const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  buildShell(G); buildDrive(G, anim); buildEngineWall(G, anim);
  const sun = K.sun(scene, { toSun: [-0.8, 0.42, 0.38], colour: 0xffd090, intensity: 7.5, centre: [0, 2.5, 9], size: 14, depth: 50, mapSize: 2048, bias: -0.0006, normalBias: 0.03 });
  scene.add(new THREE.HemisphereLight(0xa8b4d8, 0x8a6a50, 2.3));
  scene.fog = new THREE.Fog(0x2a2428, 16, 42);
  anim.push((t) => { const d = new THREE.Vector3(-0.8, 0.42 + 0.02 * Math.sin(t * 0.3), -0.38).normalize(); sun.position.copy(V(0, 2.5, 9)).addScaledVector(d, 25); });
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eh, ex: P.ex, ez: P.ez, near: 0.1, far: 60 });
  const yw = P.yaw ?? 0; cam.lookAt(V(P.ex + Math.sin(yw) * 10, P.eh, P.ez + Math.cos(yw) * 10)); cam.updateMatrixWorld();
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const w = world(P);
  w.update(fl.motion === false ? 2 : t);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.02, edge: 0.4, crease: 0.15, ao: 0.4 });
}
SCENES['linker/x3t'] = {
  name: 'The transmission house (X, three.js)',
  title: 'Linker: the works’ transmission house, everything belted to everything (X)',
  card: 'NEW (X, three.js): band 2 of the mountain, the valley-floor works. The linker wires symbols across objects; here one engine’s great wheel turns two line shafts under the roof and every machine on the floor is joined to a shaft by a belt, some crossed, with cross belts running shaft to shaft, so the whole hall is wired to the whole hall. Whitewashed and red brick, riveted iron trusses, wooden split pulleys, leather belts, red-lead machines with a brass tag at the foot of each belt. The low afternoon sun comes in through four tall windows in the left wall and the belts throw long diagonals of shadow over the floor; the wheels turn slowly and the sun drifts.',
  layer: 'linker',
  mode: 'rgb4',
  ramps: R,
  s2: { default: S2_DIM },
  takes: [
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
  ],
  thumbs: [
    { label: 'from the near corner, belts crossing overhead', ex: 5.4, ez: 1.0, eh: 1.6, yaw: -0.5, f: 100, vx: 150, vy: 84, pl: [{ sy: [128, 168], sx: [4, 296] }] },
    { label: 'low, looking up through the belts', ex: -1.0, ez: 5.0, eh: 0.8, yaw: 0.5, f: 80, vx: 150, vy: 126, pl: [{ sy: [150, 168], sx: [4, 296] }] },
    { label: 'a machine and its belt, close', ex: 1.2, ez: 2.4, eh: 1.5, yaw: 0.85, f: 150, vx: 150, vy: 86, pl: [{ sy: [130, 168], sx: [4, 296] }] },
    { label: 'against the sun: windows and belts', ex: 4.4, ez: 8.0, eh: 1.6, yaw: -1.57, f: 95, vx: 150, vy: 80, pl: [{ sy: [128, 168], sx: [4, 296] }] },
    { label: 'down from a gantry at the shaft end', ex: 0.0, ez: 0.4, eh: 5.6, yaw: 0.0, f: 80, vx: 150, vy: 40, pl: [{ sy: [90, 168], sx: [4, 296] }] },
    { label: 'the great wheel on the engine wall', ex: -1.5, ez: 11.0, eh: 1.5, yaw: 0.25, f: 85, vx: 150, vy: 86, pl: [{ sy: [130, 168], sx: [4, 296] }] },
  ],
  pick: 0,
  pickWhy: 'Belts cross in the air over the whole hall from the one corner that shows machines, shafts, windows and the sun’s shadows at once.',
  landed: {
    XK1: 'yes: belts run from every machine up to the shaft pulleys, some crossed, and shaft to shaft; the hall reads as wired together.',
    XK2: 'yes: the great grey wheel on the back wall with belts rising to both shafts shows in shots 1, 2, 5 and 6.',
    XK3: 'yes: sun through the left windows lies in long pale diagonals across the floor, cut by belt and shaft shadows.',
    XK4: 'partly: red machines, tan belts, blue-black iron and grey-cream walls separate; the whitewash reads grey-pink more than cream.',
    XK5: 'partly: flag joints and brick show near; iron and leather are flat steps at game size.',
    XK6: 'yes: all pulleys turn slowly (seen across the motion shots) and the sun stripes drift.',
  },
  render() { return { L: { amb: 0.3, key: { dir: [0, -1, 0.5], i: 0.2 }, points: [], haze: { pos: 0.15, amt: 0.15 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
