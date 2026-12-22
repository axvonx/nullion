// microcode/z4-3t (round 11): Lantern room, polished. From t1-3t (owner picked its first shot): a lighthouse lantern room in the rose
// palette. A great Fresnel lens of faceted prism rings in a brass frame turns on its pedestal; a ring of shutters cut with long and short
// openings turns round it and throws moving bars of light; iron astragals and glazing open on a night sea. Needs `T3`.
{
const K = T3, { THREE, V, mat } = K;
const C0 = '#0e040c', C1 = '#4e1440', C2 = '#aa408c', C3 = '#fac4ec';
const h2 = K.hash2, tn = K.tnoise, TAU = Math.PI * 2;
const DROP = { cool: false, s2To: C0, s2k: 0.4, s2s: 1 }, LIFT = { cool: false, s2To: C2, s2k: 0.25, s2s: 1 };
const BANDS = [
  { name: 'void', ramps: [[C0, C1]], cool: false },
  { name: 'stone', ramps: [[C0, C1, C2]], ...DROP },
  { name: 'cut', ramps: [[C1, C2, C3]], ...DROP },
  { name: 'crystal', ramps: [[C1, C2, C3]], ...LIFT },
  { name: 'fresh', ramps: [[C2, C3]], ...LIFT },
  { name: 'iron', ramps: [[C0, C1, C2]], ...LIFT },
  { name: 'wood', ramps: [[C0, C1, C2, C3]], ...LIFT },
  { name: 'sea', ramps: [[C0, C1, C2]], ...DROP },
  { name: 'lamp', ramps: [[C2, C3]], cool: false },
  { name: 'critter', ramps: [[C0, C1, C2, C3]], cool: false },
];
const RAMPS = { void: [C0, C1], stone: [C0, C1, C2], cut: [C1, C2, C3], crystal: [C1, C2, C3], fresh: [C2, C3], iron: [C0, C1, C2], wood: [C0, C1, C2, C3], sea: [C0, C1, C2], lamp: [C2, C3], critter: [C0, C1, C2, C3] };
const CZ = 11, RR = 3.2, RS = 2.8, ROOM = 10.5;      // lens centre z; brass rail, shutter ring and room radii
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'rose' });
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  const n01 = (x, y, p) => tn(x, y, p) - 0.5;
  const flag = K.canvasTex(64, (x, y) => { const row = y >> 4, xx = (x + (row & 1) * 16) & 31; return (xx === 0 || (y & 15) === 0) ? 0.45 : 0.82 + (h2((x + (row & 1) * 16) >> 5, row) - 0.5) * 0.3 + n01(x / 7, y / 7, 12) * 0.15; });
  const ashlar = K.canvasTex(64, (x, y) => { const row = y >> 4, xx = (x + (row & 1) * 16) & 31; return (xx === 0 || (y & 15) === 0) ? 0.5 : 0.8 + (h2((x + (row & 1) * 16) >> 5, row) - 0.5) * 0.22 + n01(x / 9, y / 9, 7) * 0.1; });
  const plate = K.canvasTex(64, (x, y) => { const px = x & 31, py = y & 31, edge = px < 1 || py < 1; const riv = [[3, 3], [28, 3], [3, 28], [28, 28]].some(([a, b]) => Math.abs(px - a) + Math.abs(py - b) < 3); return edge ? 0.45 : riv ? 1.25 : 0.86 + n01(x / 8, y / 8, 8) * 0.12; });
  const plank = K.canvasTex(64, (x, y) => ((x & 15) === 0 ? 0.6 : 0.9 + (h2(x >> 4, 7) - 0.5) * 0.12 + n01(x / 6, y / 24, 4) * 0.06));
  const brush = K.canvasTex(32, (x, y) => 0.9 + n01(x / 1.6, y / 12, 4) * 0.2);
  const prism = K.canvasTex(32, (x, y) => { const g = y & 7; return g < 1 ? 0.55 : g < 4 ? 1.0 : 0.8; });     // grooved glass: a lit band and a darker one
  const bandT = K.canvasTex(32, (x, y) => ((y >> 2) & 1) ? 0.95 : 0.62);
  const sea = K.water('sea', '#d060b0', { shine: 160, dark: 0.85 }); sea.map.repeat.set(70, 70); sea.emissive = new THREE.Color('#7a2a64');
  MT = {
    floor: M('stone', '#8a3474', { map: flag }), wall: M('stone', '#7e2c68', { map: ashlar }), dark: M('stone', '#1a0816', { side: THREE.DoubleSide }),
    iron: M('iron', '#8a3474', { map: plate, phong: true, shininess: 25, specular: 0x331028 }), ironD: M('iron', '#5a1e4c', { phong: true, shininess: 20, specular: 0x331028 }),
    wood: M('wood', '#8a3474', { map: plank }),
    brass: M('fresh', '#f0a8dc', { map: brush, phong: true, shininess: 90, specular: 0xffc8f0, emissive: '#3a1030' }),
    facet: M('crystal', '#f0a8dc', { map: prism, emissive: '#a04088', phong: true, shininess: 90, specular: 0xffd8f4, side: THREE.DoubleSide, flatShading: true }),
    facetB: M('cut', '#d878bc', { map: prism, emissive: '#82306c', phong: true, shininess: 60, specular: 0xaa7090, side: THREE.DoubleSide, flatShading: true }),
    fresh: M('fresh', '#fff0fa', { emissive: '#aa408c', phong: true, shininess: 80, specular: 0xaa8098 }),
    quartz: M('crystal', '#c464ac', { emissive: '#4e1440', phong: true, shininess: 40 }),
    lamp: M('lamp', C3, { emissive: C3 }), paper: M('fresh', '#fce0f4', { emissive: '#5a2a50', side: THREE.DoubleSide }), sea, voidm: M('void', '#0e040c', { side: THREE.DoubleSide }),
    rock: M('stone', '#7e2c68', { map: bandT }), wallIn: M('stone', '#7e2c68', { map: ashlar, side: THREE.BackSide }),
  };
  MT.lamp.fog = false; MT.voidm.fog = false;
}
const mesh = (g, m, cast = false) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
const flat = (g) => { const n = g.toNonIndexed(); n.computeVertexNormals(); return n; };
function Hs(G) {
  const put = (o, x, y, z) => { o.position.copy(V(x, y, z)); G.add(o); return o; };
  return {
    bx: (m, w, h, d, x, y, z, ry = 0, rz = 0, cast = false) => { const o = put(mesh(new THREE.BoxGeometry(w, h, d), m, cast), x, y, z); o.rotation.y = ry; o.rotation.z = rz; return o; },
    cy: (m, r, h, x, y, z, ax = 'y', seg = 14, cast = false) => { const o = put(mesh(new THREE.CylinderGeometry(r, r, h, seg), m, cast), x, y, z); if (ax === 'x') o.rotation.z = Math.PI / 2; if (ax === 'z') o.rotation.x = Math.PI / 2; return o; },
    sp: (m, r, x, y, z) => put(mesh(new THREE.SphereGeometry(r, 12, 8), m, false), x, y, z),
    tor: (m, R, r, x, y, z, seg = 28, cast = false) => { const o = put(mesh(new THREE.TorusGeometry(R, r, 6, seg), m, cast), x, y, z); o.rotation.x = Math.PI / 2; return o; },
    pl: (col, i, rng, x, y, z, shadow = false) => { const l = new THREE.PointLight(col, i, rng, 1.4); l.position.copy(V(x, y, z)); if (shadow) { l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.camera.near = 0.4; l.shadow.camera.far = 30; l.shadow.bias = -0.004; l.shadow.radius = 2; } G.add(l); return l; },
    put,
  };
}
const worlds = new Map();
TK.onCase('microcode', () => worlds.clear());   // round 17: the owner's letter case rebuilds the worlds
function world(P) {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  const H = Hs(G);
  build(H, anim, G, scene);
  const titles = buildTitles(G);
  anim.push(() => { const cur = window.SP_TITLE?.['microcode'] ?? TITLE_REC; if (!titles[cur]) throw new Error('microcode/z4-3t: no title variant ' + cur); for (const [id, g] of Object.entries(titles)) g.visible = id === cur; });
  scene.add(new THREE.AmbientLight(0xffa0d8, 0.26));
  scene.fog = new THREE.Fog(0x6a2458, 45, 210);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.1, far: 220 });
  return { scene, cam, update: (t) => { for (const a of anim) a(t); } };
}
const DEF = { vx: 85, vy: 88, f: 140, eye: 2.4, ez: 1.5 };
const shot = (P) => ({ ...DEF, ...P });
const TH = (label, o, rows) => { const c = { ...DEF, ...o }; return { label, ...o, fl: [rows[0], rows[1], 6, 294], pp: Math.round((1.7 * (rows[1] - c.vy)) / c.eye) }; };
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  w.update(fl.motion !== false ? t : 0);
  if (window.SP_MODE === 'props') P3.furnish('microcode/z4-3t', w.scene, w.cam, fl.motion !== false ? t : 0, { K, PAL, R: RAMPS }); // the props page: its critters (props3t/microcode.critters.js)
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.13, grain: 0.01, edge: 0.4, crease: 0.25, ao: 0.4 });
}
// a faceted cone band: from radius r0 at y0 to r1 at y1, `n` facets
const ring = (g, m, r0, r1, y0, y1, n = 16) => { const o = mesh(flat(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, true)), m, false); o.position.set(0, (y0 + y1) / 2, 0); g.add(o); return o; };

// ---- titles (round 15): the layer's name built into the room, one group per variant, switched every frame ----------------------
const TITLE_TEXT = 'Microcode', TITLE_REC = 'T1';
// round 17: the letters are the game's title face (lettering kit), one font pixel per screen pixel in the picked shot
// (PXAT: the world size of a screen pixel at scene depth z for that camera), as a grid of on cells for letterBoxes
const PXAT = (z) => (z - DEF.ez) / DEF.f;
const titleGrid = (designed) => { const m = TK.mask(TK.cased('microcode', TITLE_TEXT, designed), { font: 'nullion' }), cells = []; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) cells.push([x, y]); return { w: m.w, h: m.h, cells }; };
// a small hooded lamp on an arm out from a sign (local coords of the sign's group, the face toward +z): hood, bulb, light
function signLamp(g, x, y, zOut, I, D) {
  const arm = mesh(new THREE.BoxGeometry(0.05, 0.05, zOut), MT.brass); arm.position.set(x, y, zOut / 2); g.add(arm);
  const hood = mesh(new THREE.CylinderGeometry(0.08, 0.2, 0.18, 8, 1, true), MT.brass); hood.position.set(x, y - 0.06, zOut); g.add(hood);
  const L = new THREE.PointLight(0xffd0f0, I, D, 1.5); L.position.set(x, y - 0.25, zOut + 0.05); g.add(L);
}
// the grid's cells merged into row runs, as boxes in a group: x right, y up (row 0 at the top), the face toward +z
function letterBoxes(gr, s, depth, m, { sy = s } = {}) {
  const rows = new Map(), runs = []; for (const [x, y] of gr.cells) { if (!rows.has(y)) rows.set(y, []); rows.get(y).push(x); }
  for (const [y, xs] of rows) { xs.sort((a, b) => a - b); let a = xs[0], b = xs[0]; for (let i = 1; i <= xs.length; i++) { if (i < xs.length && xs[i] === b + 1) { b = xs[i]; continue; } runs.push([a, b, y]); if (i < xs.length) a = b = xs[i]; } }
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, runs.length), o = new THREE.Object3D();
  runs.forEach(([a, b, y], i) => { o.position.set(((a + b + 1) / 2 - gr.w / 2) * s, (gr.h / 2 - y - 0.5) * sy, depth / 2); o.scale.set((b - a + 1) * s, sy, depth); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
  im.castShadow = false; im.receiveShadow = true; return im;
}
function buildTitles(G) {
  const T = {}, mk = (id) => { const g = new THREE.Group(); g.name = 'title ' + id; G.add(g); return (T[id] = g); };
  const box = (g, m, w, h, d, x, y, z) => { const o = mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
  const gilt = mat(PAL.band('fresh'), '#fff0fa', { emissive: '#702060' });
  const board = mat(PAL.band('wood'), '#3a1032', { map: MT.wood.map });
  // T1: a carved nameboard hung on two chains from the dome, up to the right of the lens, facing the room
  { const g = mk('T1'), gr = titleGrid('upper'), s = PXAT(CZ + 1.6), W = (gr.w + 10) * s, Hh = (gr.h + 7) * s;
    const b = new THREE.Group(); b.position.copy(V(7.3, 7.1, CZ + 1.6)); g.add(b);                    // square to the picture, so it reads as a flat board
    box(b, board, W, Hh, 0.14, 0, 0, 0); box(b, MT.brass, W + 0.12, 0.1, 0.18, 0, Hh / 2, 0); box(b, MT.brass, W + 0.12, 0.1, 0.18, 0, -Hh / 2, 0);
    const lt = letterBoxes(gr, s, 0.05, gilt); lt.position.z = 0.07; b.add(lt);
    signLamp(b, 0, Hh / 2 + 0.3, 0.9, 3.2, 3.2);                                                  // round 17: a sign lamp on an arm over the board
    b.updateMatrixWorld();
    for (const sx of [-1, 1]) { const p = new THREE.Vector3(sx * (W / 2 - 0.3), Hh / 2, 0).applyMatrix4(b.matrixWorld); const r = Math.hypot(p.x, -p.z - CZ), top = 10.1 + (10.7 - r) / 10.1 * 4.6; const ch = mesh(new THREE.BoxGeometry(0.09, top - p.y, 0.09), MT.brass); ch.position.set(p.x, (top + p.y) / 2, p.z); g.add(ch); }
  }
  // T2: a keeper's supply case on the floor before the table, the name stencilled on its side
  { const g = mk('T2'), gr = titleGrid('upper'), D = 0.9, s = PXAT(CZ - 3.0 - D / 2), W = (gr.w + 16) * s, Hh = 0.9;
    const deal = mat(PAL.band('wood'), '#8a3478', { map: MT.wood.map });
    const c = new THREE.Group(); c.position.copy(V(5.0, 0, CZ - 3.0)); g.add(c);
    const body = mesh(new THREE.BoxGeometry(W, Hh, D), deal, true); body.position.set(0, Hh / 2, 0); c.add(body);
    for (const sx of [-1, 1]) { const bt = mesh(new THREE.BoxGeometry(0.12, Hh + 0.02, 0.06), MT.wood); bt.position.set(sx * (W / 2 - 0.06), Hh / 2, D / 2 + 0.03); c.add(bt); }
    for (const y of [0.05, Hh - 0.05]) { const bt = mesh(new THREE.BoxGeometry(W - 0.24, 0.08, 0.05), MT.wood); bt.position.set(0, y, D / 2 + 0.025); c.add(bt); }
    const paint = mat(PAL.band('fresh'), '#fff0fa', { emissive: '#a03888' }), lt = letterBoxes(gr, s, 0.01, paint); lt.position.set(0, Hh / 2, D / 2 + 0.005); c.add(lt);
    { const L = new THREE.PointLight(0xffc8e8, 2.4, 3, 1.5); L.position.set(0.6, 1.4, D / 2 + 1.0); c.add(L); }   // round 17: the keeper's lantern's spill on the case
  }
  // T3: an enamel sign on an iron bracket off the big post right of the bay, square to the room, pale with dark letters
  { const g = mk('T3'), gr = titleGrid('upper'), s = PXAT(CZ - 0.1), W = (gr.w + 8) * s, Hh = (gr.h + 7) * s;
    const enamel = mat(PAL.band('fresh'), '#fce0f4', { emissive: '#7a2a68' }), ink = mat(PAL.band('iron'), '#2a0c24', {});
    const X1 = 10.5 - 0.3, cx = X1 - 0.35 - W / 2, y = 3.75, z = CZ - 0.1;
    const b = new THREE.Group(); b.position.copy(V(cx, y, z)); g.add(b);
    box(b, ink, W + 0.1, Hh + 0.1, 0.06, 0, 0, -0.02); box(b, enamel, W - 0.06, Hh - 0.06, 0.06, 0, 0, 0.01);
    const lt = letterBoxes(gr, s, 0.02, ink); lt.position.z = 0.04; b.add(lt);
    signLamp(b, 0, Hh / 2 + 0.3, 0.6, 2.2, 2.4);                                                   // round 17: a small lamp on the bracket over the plate
    // the bracket: an iron arm from the post over the sign, with two short drops
    const arm = mesh(new THREE.BoxGeometry(W + 0.5, 0.1, 0.1), MT.ironD); arm.position.copy(V(cx + 0.2, y + Hh / 2 + 0.3, z)); g.add(arm);
    for (const dx of [-W / 2 + 0.3, W / 2 - 0.3]) { const d = mesh(new THREE.BoxGeometry(0.05, 0.3, 0.05), MT.ironD); d.position.copy(V(cx + dx, y + Hh / 2 + 0.15, z)); g.add(d); }
    const st = mesh(new THREE.BoxGeometry(0.08, 0.7, 0.08), MT.ironD); st.position.copy(V(X1 - 0.05, y + Hh / 2 + 0.05, z)); st.rotation.z = 0.7; g.add(st);
  }
  return T;
}

function build(H, anim, G, scene) {
  const hw = ROOM;
  // ---- the room: stone floor, iron-plated parapet, twelve iron posts with glazing bars, a ribbed dome over it ----
  const floor = mesh(new THREE.CylinderGeometry(hw, hw, 0.3, 36), MT.floor); K.worldUV(floor.geometry, 2.2, 2.2); floor.position.copy(V(0, -0.15, CZ)); floor.receiveShadow = true; G.add(floor);
  const para = mesh(new THREE.CylinderGeometry(hw + 0.5, hw + 0.5, 1.0, 36, 1, true), MT.wallIn, false); K.worldUV(para.geometry, 2.4, 1.2); para.position.copy(V(0, 0.5, CZ)); G.add(para);
  const cap = mesh(new THREE.TorusGeometry(hw + 0.25, 0.28, 6, 36), MT.iron); cap.rotation.x = Math.PI / 2; cap.position.copy(V(0, 1.05, CZ)); G.add(cap);
  const NP = 12, bay = (k) => (k + 0.5) / NP * TAU;
  for (let k = 0; k < NP; k++) {
    const a = k / NP * TAU, a2 = (k + 1) / NP * TAU, x0 = Math.cos(a) * hw, z0 = Math.sin(a) * hw, x1 = Math.cos(a2) * hw, z1 = Math.sin(a2) * hw, am = bay(k);
    H.bx(MT.iron, 0.42, 9.0, 0.42, x0, 5.6, CZ + z0, -a);                                           // the post
    for (const y of [3.7, 7.0]) { const len = Math.hypot(x1 - x0, z1 - z0); H.bx(MT.ironD, len, 0.18, 0.2, (x0 + x1) / 2, y, CZ + (z0 + z1) / 2, Math.atan2(z1 - z0, x1 - x0), 0); } // glazing rails
    for (const u of [1 / 3, 2 / 3]) { const x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u; H.bx(MT.ironD, 0.1, 5.8, 0.12, x, 4.0, CZ + z, Math.atan2(z1 - z0, x1 - x0)); }  // astragals
  }
  // the beam under the dome and the dome itself, ribbed
  const ringBeam = mesh(new THREE.TorusGeometry(hw, 0.4, 6, 36), MT.iron); ringBeam.rotation.x = Math.PI / 2; ringBeam.position.copy(V(0, 10.1, CZ)); G.add(ringBeam);
  const dome = mesh(new THREE.CylinderGeometry(0.6, hw + 0.2, 4.6, 24, 1, true), MT.dark); dome.position.copy(V(0, 12.4, CZ)); dome.material = MT.dark; G.add(dome);
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; H.bx(MT.iron, 0.28, 10.9, 0.2, Math.cos(a) * 5.65, 12.4, CZ + Math.sin(a) * 5.65, a, 1.136); }
  // ---- outside: night sky wall, stars, the sea far below ----
  const sky = mesh(new THREE.PlaneGeometry(900, 260), MT.voidm); sky.position.copy(V(0, 40, CZ + 190)); G.add(sky);
  const seaS = new THREE.Mesh(new THREE.PlaneGeometry(900, 520), MT.sea); seaS.rotation.x = -Math.PI / 2; seaS.position.copy(V(0, -3, CZ + 210)); seaS.receiveShadow = false; G.add(seaS);
  { const mn = H.cy(MT.lamp, 6.5, 0.5, 135, 52, CZ + 182, 'z', 24); const mh = H.cy(MT.quartz, 9.5, 0.5, 135, 52, CZ + 183, 'z', 24); mn.castShadow = false; mh.castShadow = false; }
  for (let k = 0; k < 7; k++) { const z = 70 + k * 16 + h2(k, 5) * 6, gx = 135 * (z + 11) / 193 + (h2(k, 2) - 0.5) * 3, g = H.bx(MT.lamp, 4 + k * 0.6, 0.7, 1.0, gx, -2.7, CZ + z); g.castShadow = false; }                // the moon's glints on the water
  anim.push((t) => { MT.sea.map.offset.set((t * 0.004) % 1, (t * 0.002) % 1); });
  for (let k = 0; k < 28; k++) { const x = (h2(k, 3) - 0.5) * 220, y = 14 + h2(k, 9) * 70; if (x > 32 && x < 88 && y < 70) continue; const s = H.bx(MT.lamp, 0.95, 0.95, 0.2, x, y, CZ + 180); s.castShadow = false; }
  // ---- the lens: pedestal, lower prisms, the bullseye drum, upper prisms, crown; brass ribs and rings; a lamp at its heart ----
  const LY = 1.8;                                                                                       // the lens base height
  H.cy(MT.iron, 1.9, 1.0, 0, 0.5, CZ, 'y', 14, true); H.cy(MT.brass, 2.05, 0.18, 0, 1.05, CZ); H.cy(MT.ironD, 1.5, 0.8, 0, 1.4, CZ, 'y', 14, true); H.cy(MT.brass, 1.65, 0.16, 0, LY - 0.08, CZ);
  const lens = new THREE.Group(); lens.position.copy(V(0, 0, CZ)); G.add(lens);
  const prof = [[1.25, 1.8], [1.5, 2.25], [1.78, 2.7], [2.0, 3.15], [2.18, 3.6], [2.32, 4.05], [2.42, 4.5], [2.5, 4.95], [2.42, 5.4], [2.32, 5.85], [2.18, 6.3], [2.0, 6.7], [1.76, 7.05], [1.4, 7.35]];   // radius, height at each ring
  for (let i = 0; i < prof.length - 1; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1]; ring(lens, i % 2 ? MT.facetB : MT.facet, r0, r1, y0, y1, 16); }
  for (const [r, y] of prof) { const t = mesh(new THREE.TorusGeometry(r + 0.02, 0.055, 5, 18), MT.brass); t.rotation.x = Math.PI / 2; t.position.set(0, y, 0); lens.add(t); }
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; for (let i = 0; i < prof.length - 1; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], L = Math.hypot(r1 - r0, y1 - y0), rb = mesh(new THREE.BoxGeometry(0.1, L, 0.12), MT.brass); const g = new THREE.Group(); rb.position.set((r0 + r1) / 2 + 0.03, (y0 + y1) / 2, 0); rb.rotation.z = -Math.atan2(r1 - r0, y1 - y0); g.add(rb); g.rotation.y = a; lens.add(g); } }
  const cr = mesh(new THREE.CylinderGeometry(0.5, 1.4, 0.45, 16), MT.brass); cr.position.set(0, 7.55, 0); lens.add(cr); const ball = mesh(new THREE.SphereGeometry(0.42, 10, 8), MT.brass); ball.position.set(0, 8.0, 0); lens.add(ball);
  H.sp(MT.lamp, 0.55, 0, 3.9, CZ);
  H.pl(0xffd0ee, 170, 40, 0, 3.9, CZ, true);                                                              // the lamp: the one light that casts the shutters' bars
  H.pl(0xff9ad8, 7, 13, 0, 2.2, CZ - 2.2);                                                               // glow on the floor round the plinth
  anim.push((t) => { lens.rotation.y = t * 0.12; });
  // the rail round the lens, with its posts
  H.tor(MT.brass, RR, 0.07, 0, 1.15, CZ); for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; H.cy(MT.brass, 0.06, 1.15, Math.cos(a) * RR, 0.575, CZ + Math.sin(a) * RR); }
  // ---- the shutters: four panels of dark strips with long and short openings; one pale (the patch) ----
  const sh = new THREE.Group(); sh.position.copy(V(0, 0, CZ)); G.add(sh);
  const pats = ['XOOOOOX', 'XOXOXOX', 'XOOXOXX', 'XXOOOXX'], CW = 0.38, SY0 = 2.9, SY1 = 5.5;
  pats.forEach((pt, k) => {
    const a = k * TAU / 4, pale = k === 3, mS = pale ? MT.fresh : MT.iron;
    for (let j = 0; j < pt.length; j++) {
      const off = (j - (pt.length - 1) / 2) * CW;
      const place = (o, dy, dz = 0) => { o.position.set(Math.cos(a) * RS - Math.sin(a) * off, dy, Math.sin(a) * RS + Math.cos(a) * off); o.rotation.y = -(a + Math.PI / 2); sh.add(o); };
      if (pt[j] === 'X') place(mesh(new THREE.BoxGeometry(CW * 0.98, SY1 - SY0, 0.12), mS, true), (SY0 + SY1) / 2);
      else { const b = mesh(new THREE.BoxGeometry(0.05, SY1 - SY0, 0.08), MT.brass, false); place(b, (SY0 + SY1) / 2); b.position.x += 0; }
    }
    for (const y of [SY0, SY1]) { const bar = mesh(new THREE.BoxGeometry(pt.length * CW + 0.1, 0.2, 0.2), MT.brass, true); bar.position.set(Math.cos(a) * RS, y, Math.sin(a) * RS); bar.rotation.y = -(a + Math.PI / 2); sh.add(bar); }
    if (pale) { const pl = mesh(new THREE.BoxGeometry(1.4, 0.22, 0.22), MT.lamp, false); pl.position.set(Math.cos(a) * (RS + 0.12), SY1 + 0.35, Math.sin(a) * (RS + 0.12)); pl.rotation.y = -(a + Math.PI / 2); sh.add(pl); }
  });
  for (const y of [SY0, SY1]) { const t = mesh(new THREE.TorusGeometry(RS, 0.07, 5, 30), MT.brass); t.rotation.x = Math.PI / 2; t.position.set(0, y, 0); sh.add(t); }
  anim.push((t) => { sh.rotation.y = -t * 0.38; });
  // a clockwork gear on the pedestal that drives them, turning the other way
  const gear = new THREE.Group(); gear.add(mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.16, 20), MT.brass));
  for (let k = 0; k < 14; k++) { const a = k / 14 * TAU, tt = mesh(new THREE.BoxGeometry(0.13, 0.16, 0.14), MT.brass); tt.position.set(Math.cos(a) * 0.52, 0, Math.sin(a) * 0.52); tt.rotation.y = -a; gear.add(tt); }
  gear.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 8), MT.ironD)); gear.rotation.x = Math.PI / 2; gear.position.copy(V(-0.9, 0.9, CZ - 1.95)); G.add(gear); anim.push((t) => { gear.rotation.z = t * 0.5; });
  // ---- the keeper's table: a log, a tin lamp, a stool; and a trapdoor in the floor with its ring ----
  H.bx(MT.wood, 2.2, 0.14, 1.3, 6.6, 0.95, CZ - 1.5, 0.2); for (const [dx, dz] of [[-0.9, -0.5], [0.9, -0.5], [-0.9, 0.5], [0.9, 0.5]]) H.bx(MT.wood, 0.14, 0.95, 0.14, 6.6 + dx, 0.47, CZ - 1.5 + dz, 0.2);
  H.bx(MT.paper, 0.9, 0.05, 0.62, 6.2, 1.05, CZ - 1.6, 0.5); H.cy(MT.brass, 0.2, 0.3, 7.3, 1.17, CZ - 1.45, 'y', 10); H.cy(MT.lamp, 0.13, 0.22, 7.3, 1.4, CZ - 1.45, 'y', 8).castShadow = false;
  const kl = H.pl(0xff8ccc, 6, 9, 7.3, 1.7, CZ - 1.7); anim.push((t) => { kl.intensity = 6 * (0.95 + 0.05 * Math.sin(t * 1.7)); });
  H.cy(MT.wood, 0.38, 0.5, 8.3, 0.25, CZ - 3.2, 'y', 10);
  H.bx(MT.ironD, 2.0, 0.12, 2.0, -6.8, 0.03, CZ - 3.2, 0.5); H.tor(MT.brass, 0.25, 0.04, -6.8, 0.12, CZ - 3.2, 12);
}

SCENES['microcode/z4-3t'] = {
  name: "Lantern room: the lens turns the code",
  title: "Microcode Z4T: Lantern room: the lens turns the code (three.js, round 11)",
  card: "NEW (round 11, from T1): the lantern room of a lighthouse, polished. A great Fresnel lens of faceted prism rings in a brass frame stands on an iron pedestal; round it a ring of four shutters, dark strips cut with long and short openings (one pale shutter is the patch), turns and throws bars of light across the stone. Iron posts and glazing bars open on a night sea; a keeper's table and lamp stand to one side so the middle stays calm. Changed from T1: the lens is built from real prism rings, ribs and rings, the lamp casts the shutters' bars, textured stone, plate and brass, a sea and stars outside, a gear on the pedestal. Sound: glass prisms, brass, iron and stone · small · the shutter ring turns once in about 16.5 s (a bar of light every 4 s or so), the lens once in about 52 s, the pedestal gear once in about 12.6 s, the keeper's lamp flickers over about 3.7 s. Titles added (round 15, titles): three ways to carry the name in the room; the recommended one, a nameboard hung from the dome, is shown by default. Round 17, titles: all three are in the game's title face at full sharpness, each with a lamp of its own, and the letter case can be changed.",
  layer: 'microcode', mode: 'rose', customPal: null,
  s2: { default: 1 },
  ramps: RAMPS,
  takes: [
    { id: 'T1', name: 'A lens built from prisms', area: 'form', refs: ['r1', 'r2', 'r3'], seen: 'A first-order Fresnel lens is rings of faceted glass between brass ribs (r1, r3), a bulging bullseye band in the middle (r2).', rule: 'Make the lens from real parts: stacked faceted rings narrowing above and below a drum, brass rings and ribs, a crown, a lamp inside.', apply: 'Thirteen faceted cone rings, eight brass ribs, brass rings at every joint, a crown and ball.' },
    { id: 'T2', name: 'Shutters with a code', area: 'motion', refs: ['r1', 'r3'], seen: 'A lighthouse is known by its pattern of flashes; the keeper reads it as a fixed recipe, and the lens turns inside its panels (r1, r3).', rule: 'A ring of shutters cut with long and short openings turns round the lamp; the lamp casts their bars of light. One shutter, the patch, is pale.', apply: 'Four panels of strips (long, dots, mixed, the pale patch) on a turning ring; a shadow-casting lamp throws the bars.' },
    { id: 'T3', name: 'Stone, plate, brass', area: 'texture', refs: ['r5', 'r8', 'r10'], seen: 'Lantern rooms are plated iron and brass (r5); stone reads as courses (r8, r10).', rule: 'One step of contrast, low frequency: flags, courses, riveted plates, brushed brass, grooved glass.', apply: 'Canvas textures for flags, ashlar, plate with rivets, brass and prism grooves.' },
    { id: 'T4', name: 'Glass and night outside', area: 'form', refs: ['r4', 'r5', 'r7'], seen: 'The lantern is glazing in iron bars (r4, r5); Piranesi stacks tall frames in the dark (r7).', rule: 'The room is a ring of posts and glazing bars with nothing in the panes: the sea and stars show through, and they are the only thing outside.', apply: 'Twelve iron posts, rails and astragals; a night wall with stars; a sea plane far below with a moving ripple.' },
    { id: 'T5', name: 'One lamp, a few small lights', area: 'light', refs: ['r9', 'r6', 'r3'], seen: 'A dark room glows rose from one source (r9); Piranesi lights a hall from a few lamps (r6); the lens lit from inside (r3).', rule: 'Moody; the lamp is the strong light, with short-range fills near the plinth and the table; the middle of the frame stays calm.', apply: 'A shadow-casting lamp (512 map), a fill at the plinth, a flickering lantern by the table.' },
    { id: 'T6', name: 'The lens off the lane', area: 'form', refs: ['r2', 'r6'], seen: 'A lens is the whole subject (r2); Piranesi puts his subject off the centre line (r6).', rule: 'The lens fills the left third, so the cursor lane crosses glazing and sea, not the busy part.', apply: 'The vanishing point sits left of the centre.' },
    { id: 'T7', name: 'A gear that drives it', area: 'motion', refs: ['r1'], seen: 'The lens sits on a drive, brass wheels under a cast base (r1).', rule: 'One slow brass gear on the pedestal turns against the shutters.', apply: 'A 14-tooth gear.' },
    { id: 'T8', name: 'Rose, hard', area: 'palette', refs: ['r9', 'r6'], seen: 'Glowing minerals (r9) and the etching (r6) keep their forms in few values.', rule: 'Rose mode only: the room to the two darkest steps, the lens and the patch to the top two, the moon the one pale disc.', apply: 'Bands stone, iron, wood, sea (dark); crystal, fresh and lamp (light).' },
  ],
  thumbs: [
    TH('the lens and its shutters', {}, [150, 168]),
    TH('tight on the lens', { ez: 1.3, f: 180, vx: 92 }, [157, 168]),
    TH('low, the lens against the sea', { eye: 1.1, ez: 1.5, f: 130, vx: 150, vy: 80 }, [118, 134]),
    TH('the keeper\'s table', { ex: 4.5, ez: 2.5, eye: 1.8, f: 150, vx: 120, vy: 84 }, [140, 168]),
    TH('looking up, the lens in its dome', { eye: 1.6, ez: 1.8, f: 130, vx: 150, vy: 118 }, [156, 168]),
    TH('the shutters\' bars on the stone', { eye: 0.9, ez: 2.5, f: 150, vx: 150, vy: 75 }, [105, 118]),
  ],
  pick: 0,
  titleCase: true,
  titles: [
    { id: 'T1', name: 'Hanging nameboard', how: 'Round 17: a dark wooden board with raised pale letters in the game\'s title face and brass edges, like a ship\'s carved nameboard, hung on two brass chains from the dome up to the right of the lens, with a small brass lamp on an arm over it.', rec: true, why: 'It is the largest and clearest of the three, sits in the dark upper room where nothing else happens, clears the lens, the moon and the lane, and its own lamp keeps the raised letters crisp and even.' },
    { id: 'T2', name: 'Stencilled supply case', how: 'Round 17: a long dark wooden case on the floor in front of the keeper\'s table, the name stencilled in pale paint in the game\'s title face on its side, lit by the keeper\'s lantern, like a lighthouse\'s paraffin cases.' },
    { id: 'T3', name: 'Enamel sign on the post', how: 'Round 17: a small pale enamel plate with dark raised letters in the game\'s title face, like a railway station sign, hung from an iron bracket off the big post right of the moon, with a small lamp on the bracket.' },
  ],
  pickWhy: 'The owner picked the lens and its shutters head on; this is that view, a little closer, with the lens moved to the left third so the cursor lane crosses glazing and sea and the keeper\'s table sits at the right.',
  landed: {
    T1: 'yes: the lens is a stack of faceted glowing rings between brass ribs and rings, with a crown and ball; the lower cone and the bullseye drum read as a Fresnel lens, and the high shot shows it whole inside the dome.',
    T2: 'partly: four shutter panels of dark strips with long, dotted and mixed openings turn round the lens (visible between frames of the motion strip) and one is pale; the lamp casts their shadows, but at game size they show on the posts and floor only as faint patches, not clear bars.',
    T3: 'partly: flags, ashlar and plated iron read on the floor and parapet in the close shots; at the picked distance the brass and plate settle into two tones.',
    T4: 'yes: twelve iron posts with rails and bars frame a night sky with stars, a moon and a band of sea at the horizon; the sea is a thin, dark strip because the horizon sits just above the parapet.',
    T5: 'partly: the lamp and a fill make the lens glow and light the floor round the plinth; a keeper\'s lantern flickers beside the table, off the lane. The dark upper room stays very dark.',
    T6: 'yes: the lens fills the left third and the cursor lane crosses glazing and the moon-side sea.',
    T8: 'yes: four roses only; the room sits in the two darkest, the lens, patch shutter and moon in the top two.',
    T7: 'yes: a small brass gear on the pedestal turns against the shutters; it reads as clockwork at game size.',
  },
  render() { return { L: { amb: 0.3, key: { dir: [0.5, -0.4, 0.8], i: 0.55 }, points: [], haze: { pos: 0.5, amt: 0.4 } }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
