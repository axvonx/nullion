// microcode/t1-3t (sketch): Lantern room: the lens turns the code. A lighthouse lantern room (maritime) where a Fresnel lens turns inside shutters cut with long and short openings: each flash pattern is a built-in recipe, and the one pale shutter is the patch.
// A quick three.js blockout in the rose palette mode; one hero object, a few point lights. Needs `T3`.
{
const K = T3, { THREE, V, mat } = K;
const C0 = '#0e040c', C1 = '#4e1440', C2 = '#aa408c', C3 = '#fac4ec';
const h2 = K.hash2, TAU = Math.PI * 2;
const DROP = { cool: false, s2To: C0, s2k: 0.4, s2s: 1 }, LIFT = { cool: false, s2To: C2, s2k: 0.25, s2s: 1 };
const BANDS = [
  { name: 'void', ramps: [[C0, C1]], cool: false },
  { name: 'stone', ramps: [[C0, C1, C2]], ...DROP },
  { name: 'cut', ramps: [[C1, C2, C3]], ...DROP },
  { name: 'crystal', ramps: [[C1, C2, C3]], ...LIFT },
  { name: 'fresh', ramps: [[C2, C3]], ...LIFT },
  { name: 'iron', ramps: [[C0, C1, C2]], ...LIFT },
  { name: 'wood', ramps: [[C0, C1, C2, C3]], ...LIFT },
  { name: 'lamp', ramps: [[C2, C3]], cool: false },
];
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rose' });
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
  const flag = K.canvasTex(64, (x, y) => { const row = y >> 4, xx = (x + (row & 1) * 16) & 31; return (xx === 0 || (y & 15) === 0) ? 0.45 : 0.82 + (h2((x + (row & 1) * 16) >> 5, row) - 0.5) * 0.3 + n01(x / 7, y / 7, 12) * 0.15; });
  const wallT = K.canvasTex(64, (x, y) => { const row = y >> 4, xx = (x + (row & 1) * 16) & 31; return (xx === 0 || (y & 15) === 0) ? 0.55 : 0.8 + (h2((x + (row & 1) * 16) >> 5, row) - 0.5) * 0.2; });
  const plank = K.canvasTex(64, (x, y) => ((x & 15) === 0 ? 0.6 : 0.9 + (h2(x >> 4, 7) - 0.5) * 0.12 + n01(x / 6, y / 24, 4) * 0.06));
  const cloth = K.canvasTex(32, (x, y) => ((x + y) & 3 ? 0.85 : 0.6) + ((x - y) & 7 ? 0 : 0.1));
  const bandT = K.canvasTex(32, (x, y) => ((y >> 2) & 1) ? 0.95 : 0.62);
  MT = {
    floor: M('stone', '#8a3474', { map: flag }), wall: M('stone', '#7e2c68', { map: wallT, side: THREE.DoubleSide }), dark: M('stone', '#1a0816', { side: THREE.DoubleSide }),
    pool: K.water('cut', '#5a1a4a', { shine: 120, dark: 0.7 }), edge: M('fresh', '#f8b4e4', { emissive: '#7a2c66' }),
    iron: M('iron', '#8a3474', { phong: true, shininess: 20, specular: 0x331028 }), wood: M('wood', '#8a3474', { map: plank }),
    brass: M('fresh', '#f0a8dc', { phong: true, shininess: 80, specular: 0xffc8f0, emissive: '#3a1030' }),
    glass: M('lamp', '#f4b4e0', { phong: true, shininess: 200, specular: 0xffffff, emissive: '#6a2c5e' }),
    fresh: M('fresh', '#fff0fa', { emissive: '#aa408c', phong: true, shininess: 80, specular: 0xaa8098 }),
    crystal: M('crystal', '#e090c8', { emissive: '#5a1a48', phong: true, shininess: 60, specular: 0x886078 }),
    quartz: M('crystal', '#c464ac', { emissive: '#4e1440', phong: true, shininess: 40 }),
    rock: M('stone', '#7e2c68', { map: bandT }), cloth: M('cut', '#a03a88', { map: cloth, side: THREE.DoubleSide }),
    paper: M('fresh', '#fce0f4', { emissive: '#5a2a50', side: THREE.DoubleSide }), lamp: M('lamp', C3, { emissive: C3 }),
  };
  MT.lamp.fog = false;
}
const mesh = (g, m, cast = true) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
function Hs(G) {
  const put = (o, x, y, z) => { o.position.copy(V(x, y, z)); G.add(o); return o; };
  return {
    bx: (m, w, h, d, x, y, z, ry = 0, rz = 0) => { const o = put(mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z); o.rotation.y = ry; o.rotation.z = rz; return o; },
    cy: (m, r, h, x, y, z, ax = 'y', seg = 12) => { const o = put(mesh(new THREE.CylinderGeometry(r, r, h, seg), m), x, y, z); if (ax === 'x') o.rotation.z = Math.PI / 2; if (ax === 'z') o.rotation.x = Math.PI / 2; return o; },
    sp: (m, r, x, y, z) => put(mesh(new THREE.SphereGeometry(r, 12, 8), m, false), x, y, z),
    tor: (m, R, r, x, y, z, seg = 24) => put(mesh(new THREE.TorusGeometry(R, r, 6, seg), m), x, y, z),
    pl: (col, i, rng, x, y, z) => { const l = new THREE.PointLight(col, i, rng, 1.4); l.position.copy(V(x, y, z)); G.add(l); return l; },
    put,
  };
}
function room(H, hw, z0, z1, h, hasCeil = true) {
  H.bx(MT.floor, 2 * hw, 0.2, z1 - z0, 0, -0.1, (z0 + z1) / 2);
  H.bx(MT.wall, 2 * hw, h, 0.3, 0, h / 2, z1);
  H.bx(MT.wall, 0.3, h, z1 - z0, -hw, h / 2, (z0 + z1) / 2); H.bx(MT.wall, 0.3, h, z1 - z0, hw, h / 2, (z0 + z1) / 2);
  if (hasCeil) H.bx(MT.dark, 2 * hw, 0.3, z1 - z0, 0, h, (z0 + z1) / 2);
}
const worlds = new Map();
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  const H = Hs(G);
  build(H, anim, G);
  K.sun(scene, { toSun: [-0.4, 0.9, -0.3], colour: 0xffb8e8, intensity: 0.8, centre: [0, 3, 7], size: 18, depth: 40, mapSize: 512, bias: -0.002, normalBias: 0.05 });
  scene.add(new THREE.AmbientLight(0xffb0e0, 0.5));
  scene.fog = new THREE.Fog(0x2a0a24, 12, 48);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.1, far: 90 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
const DEF = { vx: 150, vy: 90, f: 105, eye: 1.5 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  w.update(fl.motion !== false ? t : 0);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.13, grain: 0.01, edge: 0.4, crease: 0.25, ao: 0.4 });
}

function build(H, anim, G) {

  // lighthouse lantern room: a round stone drum, black glazing ring, a Fresnel lens with turning shutters
  const R = 11, cz = 9;
  const wall = mesh(new THREE.CylinderGeometry(R, R, 10, 28, 1, true), MT.wall); wall.position.copy(V(0, 5, cz)); G.add(wall);
  const fl = mesh(new THREE.CylinderGeometry(R, R, 0.2, 28), MT.floor); fl.position.copy(V(0, -0.1, cz)); G.add(fl);
  const ce = mesh(new THREE.CylinderGeometry(R, R, 0.3, 28), MT.dark); ce.position.copy(V(0, 10, cz)); G.add(ce);
  for (let k = 0; k < 14; k++) { const a = k / 14 * TAU + 0.2; H.bx(MT.iron, 0.3, 8, 0.3, Math.cos(a) * 10.6, 4.4, cz + Math.sin(a) * 10.6, -a); }
  for (const [a, y] of [[2.4, 3], [3.0, 2], [3.6, 4.2]]) H.sp(MT.lamp, 0.14, Math.cos(a) * 10.5, y, cz + Math.sin(a) * 10.5);
  const cx = 0, lz = cz - 1;
  H.cy(MT.iron, 1.1, 1.6, cx, 0.8, lz); H.cy(MT.brass, 1.3, 0.2, cx, 1.7, lz);
  const lens = new THREE.Group();
  for (let k = 0; k < 6; k++) { const r = 2.4 - 0.5 * Math.abs(k - 2.5) * 0.5; const o = mesh(new THREE.CylinderGeometry(r, r, 0.42, 18, 1, true), MT.glass); o.position.y = k * 0.46; o.material.side = THREE.DoubleSide; lens.add(o); }
  lens.position.copy(V(cx, 1.9, lz)); G.add(lens);
  H.sp(MT.lamp, 0.6, cx, 3.0, lz); H.pl(0xffd0ee, 14, 22, cx, 3.0, lz); H.pl(0xff9ad8, 3, 9, cx + 3, 1.5, lz - 4);
  const sh = new THREE.Group();
  for (let k = 0; k < 4; k++) { const a = k * TAU / 4; const p = mesh(new THREE.BoxGeometry(0.15, 3.4, 2.4), k === 2 ? MT.fresh : MT.brass); p.position.set(Math.cos(a) * 3.0, 1.4, Math.sin(a) * 3.0); p.rotation.y = -a; sh.add(p);
    for (let j = 0; j < 3; j++) { const d = mesh(new THREE.BoxGeometry(0.2, 0.2, j === 1 ? 0.7 : 0.2), MT.lamp, false); d.position.set(Math.cos(a) * 2.7, 0.6 + j * 0.8, Math.sin(a) * 2.7); d.rotation.y = -a; sh.add(d); } }
  sh.position.copy(V(cx, 1.9, lz)); G.add(sh);
  anim.push((t) => { sh.rotation.y = t * 0.35; lens.rotation.y = t * 0.1; });
  H.tor(MT.brass, 4.2, 0.07, cx, 1.1, lz).rotation.x = Math.PI / 2;
  for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; H.cy(MT.brass, 0.05, 1.1, cx + Math.cos(a) * 4.2, 0.55, lz + Math.sin(a) * 4.2); }
  H.bx(MT.wood, 0.9, 0.6, 0.9, 4.2, 0.3, 5.0, 0.4); H.cy(MT.lamp, 0.12, 0.2, 4.2, 0.7, 5.0); H.pl(0xff9ad8, 3, 6, 4.2, 1.2, 5.0);

}

SCENES['microcode/t1-3t'] = {
  name: "Lantern room: the lens turns the code",
  title: "Microcode sketch T1-3T: Lantern room: the lens turns the code (three.js)",
  card: "SKETCH (three.js blockout): A lighthouse lantern room (maritime) where a Fresnel lens turns inside shutters cut with long and short openings: each flash pattern is a built-in recipe, and the one pale shutter is the patch.",
  layer: 'microcode', mode: 'rose', customPal: null,
  s2: { default: 1 },
  ramps: { void: [C0, C1], stone: [C0, C1, C2], cut: [C1, C2, C3], crystal: [C1, C2, C3], fresh: [C2, C3], iron: [C0, C1, C2], wood: [C0, C1, C2, C3], lamp: [C2, C3] },
  takes: [
    { id: 'S1', name: "A lamp that flashes a code", area: 'form', refs: ['r5', 'r7', 'r1'], seen: "A lighthouse says its identity as a fixed pattern of long and short flashes.", rule: "A turning light with a code cut into shutters stands for built-in instruction recipes.", apply: "Round stone drum, black glazing ribs, a lens on a plinth, four shutters with dot and dash openings." },
    { id: 'S2', name: 'A recipe is an ordered run', area: 'motion', refs: ['r2', 'r4', 'r7'], seen: 'A recipe is steps done one after another.', rule: 'Something moves in a clear order and loops; the rest stays still.', apply: "The shutter ring turns slowly so each panel's code passes in turn." },
    { id: 'S3', name: 'The patch is another metal', area: 'palette', refs: ['r1', 'r3', 'r6'], seen: 'New work shows pale against old work.', rule: 'One part, the patch, is the lightest rose; everything else is darker.', apply: "One shutter is the lightest rose." },
    { id: 'S4', name: 'Few working lights', area: 'light', refs: ['r2', 'r3', 'r8'], seen: 'Dark rooms lit by lamps and glow only.', rule: 'Moody light, short-range point lights, bright accents; nothing bright in the cursor lane.', apply: "The lamp is the only strong light, with one warm lamp on a stool." },
    { id: 'S5', name: 'Calm surfaces', area: 'texture', refs: ['r4', 'r10', 'r9'], seen: 'Stone and timber read as courses and planks.', rule: 'One step of contrast, low frequency; shadows and AO do the work.', apply: 'Flagstone floor, courses on the wall, planks on timber.' },
  ],
  thumbs: [
    {"label":"the lens and its shutters","vx":150,"vy":86,"f":85,"eye":1.5,"fl":[150,168,20,290],"pp":90,"ez":0},
    {"label":"close on the lens","vx":150,"vy":90,"f":140,"eye":1.3,"ex":0,"ez":-1,"fl":[150,168,20,290],"pp":110},
    {"label":"low, the drum and its black glass","vx":150,"vy":84,"f":90,"eye":1,"ez":-1,"fl":[150,168,20,290],"pp":80},
    {"label":"high, the lamp room","vx":150,"vy":96,"f":130,"eye":2,"ex":2,"ez":0,"fl":[150,168,20,290],"pp":100},
  ],
  pick: 0,
  pickWhy: "Shows the lens and its turning shutters head on.",
  landed: {
    S1: "partly: a plinth, a lens block and two bright shutter panels read; the stone drum is faint and the lens reads as a box",
    S2: "yes: the shutter ring turns around the lens",
    S3: "yes: one shutter is the palest panel",
    S4: "partly: the lamp glow lights the plinth but the drum wall stays dim",
    S5: "yes: courses on the wall, flags on the floor",
  },
  render() { return { L: { amb: 0.3, key: { dir: [0.5, -0.4, 0.8], i: 0.55 }, points: [], haze: { pos: 0.5, amt: 0.4 } }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
