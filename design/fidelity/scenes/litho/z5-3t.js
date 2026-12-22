// litho/z5-3t (round 12): z4-3t's shot 6 (the cavern from the floor, drill and strike) on a normal lens and close: the drill head
// hangs lower and nearer, a basalt causeway is brought in behind the strike, the light is darker. litho/z4-3t was: Z with the camera (shot 3) moved up and to the left, looking down over the laser head's shoulder at what it strikes; the laser aims more steeply. litho/z3t was: version Z (Y with the middle machine made a laser drill: emitter barrel on struts, a tight white-hot beam with bright pulses racing down it, and a spark-throwing impact on the floor). Y was: version Y (X made richer: trace-veined strata, wafer-ruled floor with alignment marks, basalt columns, haze, rim lights). X was: version X, the mountain's mineral band. The EUV scanner becomes a quartz cavern: a hexagonal stepped funnel of
// amethyst grown down from the roof pours one beam through a hanging quartz reticle and focuses it on a polished crystal floor
// ruled into dies; the dies near the beam are already printed with the letter N, the one under the beam is being printed as a
// slit sweeps across. Light lives inside the stone: glowing crystal tips and lamps in the clusters, one shadow-casting light
// under the funnel. Pure three.js (three/kit.js), euv palette. Needs `T3` (the kit) in scope.
{
const K = T3, { THREE, mat } = K;
const C0 = '#080412', C1 = '#3a1876', C2 = '#8e4ee8', C3 = '#f4ecff';
const hx = K.hx, mixc = (a, b, t) => K.toHex(K.mix3(hx(a), hx(b), t));
const RAMPS = { sky: [C0, C1], rock: [C0, C1, C2], quartz: [C0, C1, C2, C3], glow: [C2, C3], floor: [C0, C1, C2, C3], beam: [C1, C2, C3],
  // the critters' own band (the game sprite's ink, grey #555555 / #aaaaaa and white, snapped to euv)
  critter: ['#000000', '#555555', '#aaaaaa', '#ffffff'] };
const DROP = { cool: false, s2To: C0, s2k: 0.4, s2s: 1 };
const BANDS = [
  { name: 'void', ramp: 'sky', ramps: [RAMPS.sky], cool: false },
  { name: 'rock', ramps: [RAMPS.rock], ...DROP }, { name: 'quartz', ramps: [RAMPS.quartz], ...DROP }, { name: 'floor', ramps: [RAMPS.floor], ...DROP },
  { name: 'glow', ramps: [RAMPS.glow], cool: false }, { name: 'beam', ramps: [RAMPS.beam], cool: false },
  { name: 'critter', ramp: 'rock', ramps: [RAMPS.critter], cool: false },
];
const DIE = 1.75, ND = 32, TS = 512, PX = TS / ND;               // die size (m), dies across, floor texture size, px per die
const YF = 20, YP = 9.5;
const HD = { x: 3.4, y: 6.2, z: -1.4, s: 0.72 };                  // the drill head: lower and nearer the floor than Z4 (round 12), on the right of the strike                                          // roof height at the hole, reticle height
let PAL = null, MT = null, FIELD = null;
const flat = (g) => { const q = g.toNonIndexed(); q.computeVertexNormals(); return q; };
const flatMat = (band, hex, o = {}) => { const m = new THREE.MeshBasicMaterial({ color: o.map ? 0xffffff : hex, map: o.map ?? null, side: o.side ?? THREE.FrontSide }); m.userData.band = PAL.band(band); m.userData.flat = hex; return m; };
// the N: left stroke, right stroke, diagonal, on an 8 x 8 grid
const glyphN = (a, b) => a === 0 || a === 1 || a === 6 || a === 7 || Math.abs(a - b) <= 0.6;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'euv' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const h2 = K.hash2, tn = K.tnoise;
  // rock: strata, one thickness per course, a few pale veins slanting through
  const strata = K.canvasTex(64, (x, y) => {
    const c = Math.floor(y / 7) + Math.floor(x / 64), edge = y % 7 === 0 ? 0.78 : 1, bx = Math.floor(x / 11 + (c % 2) * 0.5);
    let v = (0.58 + 0.34 * h2(c, 9)) * edge + (tn(x / 7, y / 7, 9) - 0.5) * 0.16 + (x % 11 === 0 ? -0.1 : 0) + (h2(bx, c) - 0.5) * 0.12;
    if (((x * 2 + y * 3) % 61) < 1 && tn(x / 20, y / 20, 3) > 0.5) v = 1.1;
    // ore veins that run like traces: horizontal runs that step at right angles, with pads
    const tr = Math.floor(y / 16), ty = 4 + Math.floor(h2(tr, 21) * 8) + (x > 30 + h2(tr, 5) * 20 ? 3 : 0);
    if (h2(tr, 33) < 0.45 && y % 16 === ty) v = 1.15;
    if (h2(tr, 33) < 0.45 && x % 32 === 8 && y % 16 >= 4 && y % 16 <= ty) v = 1.1;
    return Math.min(1, v);
  });
  const quartz = K.canvasTex(32, (x, y) => 0.9 + (tn(x / 5 + 2, y / 9, 6) - 0.5) * 0.16);
  // the floor: 32 x 32 dies, scribe lines between; the dies near the middle printed with the N, further out fewer, the middle blank (the plate prints it live)
  const floor = K.canvasTex(TS, (x, y) => {
    const dx = Math.floor((x + PX / 2) / PX), dy = Math.floor((y + PX / 2) / PX), lx = (x + PX / 2) % PX, ly = (y + PX / 2) % PX;
    if (lx < 1 || ly < 1) return 0.3;
    if ((dx % 8 === 0 && dy % 8 === 0) && (Math.abs(lx - 8) < 1 || Math.abs(ly - 8) < 1) && Math.abs(lx - 8) + Math.abs(ly - 8) < 6) return 0.95;
    const vd = (h2(dx + 40, dy + 7) - 0.5) * 0.12;
    const rr = Math.hypot(dx - ND / 2, dy - ND / 2), jit = (h2(x, y) - 0.5) * 0.05;
    const printed = rr > 0.5 && h2(dx, dy) < 0.95 - rr * 0.055;
    if (!printed) return 0.5 + vd + jit + (tn(x / 10, y / 10, 7) - 0.5) * 0.12 + (ly > 13 ? -0.06 : 0) + ((lx + ly) % 6 === 0 ? 0.05 : 0);
    const a = lx - 4, b = ly - 4;
    if (a >= 0 && a < 8 && b >= 0 && b < 8 && glyphN(a, b)) return 1.0;
    return 0.66 + vd + jit + (lx > 2 && lx < 13 && ly > 2 && ly < 13 ? 0.1 : 0);
  });
  // the exposure field and the plate's face are flat colour textures drawn from palette colours only
  const fieldTex = K.canvasTex(32, () => [0, 0, 0], { colour: true });
  fieldTex.generateMipmaps = false; fieldTex.minFilter = THREE.NearestFilter;
  FIELD = { tex: fieldTex, g: fieldTex.image.getContext('2d'), last: -1 };
  const plateTex = K.canvasTex(88, (x, y) => {
    if (x < 3 || y < 3 || x > 84 || y > 60) return hx(C1);
    const gx = (x - 22) / 5.2, gy = (y - 12) / 5.4;
    if (gx >= 0 && gx < 8 && gy >= 0 && gy < 8 && glyphN(Math.floor(gx), Math.floor(gy))) return hx(C0);
    return (x + y) % 9 === 0 ? hx(C1) : hx(C3);
  }, { h: 64, colour: true });
  plateTex.generateMipmaps = false; plateTex.minFilter = THREE.NearestFilter;
  MT = {
    rock: M('rock', '#8a68c0', { map: strata, side: THREE.DoubleSide, emissive: '#070216' }), rockD: M('rock', '#5a4090', { map: strata }),
    quartz: M('quartz', '#c8aaff', { map: quartz, phong: true, shininess: 60, specular: 0x8a60c8, emissive: '#1c0e40' }),
    glass: M('quartz', '#e8d8ff', { phong: true, shininess: 90, specular: 0xb090ff, emissive: '#2a1060' }),
    floor: M('floor', '#6a56a2', { map: floor, phong: true, shininess: 60, specular: 0x6a48b0 }),
    brass: M('floor', '#ffe8c0', { phong: true, shininess: 150, specular: 0xffffff, emissive: '#200c48' }), marble: M('floor', '#7a68b0', { map: strata, phong: true, shininess: 90, specular: 0xe0d0ff }),
    pool: M('rock', '#4a2c88', { phong: true, shininess: 200, specular: 0xffffff, emissive: '#14083a' }),
    tip: flatMat('glow', mixc(C2, C3, 0.35)), hot: flatMat('glow', C3), ring: flatMat('glow', C3),
    wedge: flatMat('beam', C3), core: flatMat('beam', C3), inner: flatMat('beam', C3),
    plate: flatMat('beam', C3, { map: plateTex }), field: flatMat('beam', C3, { map: fieldTex }),
  };
}
const rnd = (seed) => K.rng(seed);
const ceilY = (x, z) => { const r = Math.hypot(x, z); return r < 1.6 ? YF : YF - Math.min(1, (r - 1.6) / 4) * 1.0 - 5.2 * Math.pow(r / 27, 2) - 1.4 * K.vnoise(x * 0.18 + 5, z * 0.18) * Math.min(1, r / 6); };
function wall() {
  const g = new THREE.CylinderGeometry(26, 26, 28, 72, 16, true); g.translate(0, 12, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x);
    const n = K.vnoise(x * 0.16 + y * 0.12, z * 0.16 + y * 0.3), k = (r - 5.5 * n - 1.8 * Math.sin(a * 5 + y * 0.25) - 1.2 * Math.round(y / 4) * 0.2 * 0) / r;
    p.setXYZ(i, x * k, y, z * k);
  }
  g.computeVertexNormals(); K.worldUV(g, 7, 7);
  const m = new THREE.Mesh(g, MT.rock); m.material.side = THREE.BackSide; m.receiveShadow = true; return m;
}
function roof() {
  const g = new THREE.RingGeometry(1.6, 28, 56, 12); g.rotateX(Math.PI / 2);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, ceilY(p.getX(i), p.getZ(i)));
  g.computeVertexNormals(); K.worldUV(g, 7, 7);
  const m = new THREE.Mesh(g, MT.rock); m.receiveShadow = true; return m;
}
function cluster(G, x, z, s, seed, lamp) {
  const q = rnd(seed), g = new THREE.Group(); g.position.set(x, 0, -z);
  const n = 6 + Math.floor(q() * 4);
  for (let k = 0; k < n; k++) {
    const big = k === 0, h = s * (big ? 3.6 : 1.1 + q() * 2.4), r = s * (big ? 0.34 : 0.14 + q() * 0.14);
    const piv = new THREE.Group(), body = flat(new THREE.CylinderGeometry(r * 0.86, r, h, 6)), tip = flat(new THREE.ConeGeometry(r * 0.86, r * 1.7, 6));
    body.translate(0, h / 2, 0); tip.translate(0, h + r * 0.85, 0);
    const a = K.shadowed(new THREE.Mesh(body, MT.quartz)), b = new THREE.Mesh(tip, k % 3 === 0 ? MT.hot : MT.tip);
    piv.add(a, b);
    const tilt = big ? 0.12 * (q() - 0.5) : 0.25 + q() * 0.5, spin = q() * 6.28;
    piv.rotation.set(Math.cos(spin) * tilt, q() * 3, Math.sin(spin) * tilt);
    piv.position.set((q() - 0.5) * s * 0.9, -0.05, (q() - 0.5) * s * 0.9); g.add(piv);
  }
  G.add(g);
  if (lamp) { const l = new THREE.PointLight(0xb888ff, lamp, 12, 1.5); l.position.set(x, s * 2.2, -z); G.add(l); return l; }
  return null;
}
const CLUSTERS = [[-9, 6, 1.3, true], [8.5, 9.5, 1.5, true], [-14, -3, 1.8, true], [13, -8, 1.2, false], [5, 17, 2.1, true], [-6, 18, 1.9, false], [-18, 12, 2.4, true], [19, 5, 2.4, true],
  [0, 22, 2.6, false], [-21, -2, 2.1, false], [17, -16, 1.9, false], [-12, -16, 1.5, false], [10, -3.2, 0.5, false], [-4.6, 7, 0.55, false], [-24, 5, 2.8, false], [23, 13, 2.5, false]];

// ---- titles (round 15, lettering round 17): the layer's name in the place. Letters come from the shared lettering kit
// (TK masks, on/off texels), used as a palette-coloured texture with nearest filtering or as geometry.
const TITLE = 'Silicon lattice', TITLE_REC = 'T1';
// a kit mask with an on(x, y) lookup (false outside)
const tm = (m) => ({ ...m, on: (x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h && m.bits[y * m.w + x] === 1 });
// a colour texture of size (w, h) from fn(x, y) -> hex; crisp (nearest, no mipmaps)
const ctex = (w, h, fn) => { const t = K.canvasTex(w, (x, y) => hx(fn(x, y)), { h, colour: true }); t.generateMipmaps = false; t.minFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
// a hanging cable from a to b (world points)
const cable = (G, a, b, r, m) => { const d = b.clone().sub(a), c = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 5), m)); c.position.copy(a).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); G.add(c); return c; };
function buildTitles(scene) {
  const titles = {}, grp = (id) => { const g = new THREE.Group(); g.visible = false; scene.add(g); titles[id] = g; return g; };
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // T1: a photomask (the reticle the drill prints from) hung from the roof on two cables: a dark chrome face with the
  // letters left clear, light passing through them, alignment marks in the corners, a brass frame behind
  { const G = grp('T1'), mk = tm(TK.lines(TK.cased('litho', TITLE, 'upper').split(' '), { font: 'nullion' }, 3)), P = 5, w = mk.w + 2 * P, h = mk.h + 2 * P, ts = 0.1;
    // round 17: the game's title face at one texel per screen pixel; each clear letter shows the chrome's cut edge as a
    // dark line above and left of it (the chrome layer has a thickness), so the letters are openings, not paint
    const face = ctex(w, h, (x, y) => {
      if (x === 1 || y === 1 || x === w - 2 || y === h - 2) return C2;
      const cx = Math.min(x, w - 1 - x), cy = Math.min(y, h - 1 - y);
      if (cx >= 2 && cx <= 4 && cy >= 2 && cy <= 4 && (cx === 3 || cy === 3)) return C3;
      if (mk.on(x - P, y - P)) return C3;
      if (mk.on(x - P + 1, y - P + 1)) return C0;
      return (x + y) % 11 === 0 ? mixc(C0, C1, 0.6) : C1; });
    const fm = flatMat('quartz', C1, { map: face }), gl = MT.glass;
    const W = w * ts, Hh = h * ts, pl = new THREE.Group(); pl.position.set(-4.9, 9.2, -4.5); pl.rotation.y = 0; G.add(pl);
    const pb = new THREE.Mesh(new THREE.BoxGeometry(W, Hh, 0.12), [gl, gl, gl, gl, fm, gl]); pl.add(pb);
    const fr = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(W + 0.36, Hh + 0.36, 0.1), MT.brass)); fr.position.z = -0.12; pl.add(fr);
    // a lamp box behind the mask (the light the reticle is printed with), so the openings are lit from behind
    const lb = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(W * 0.9, Hh * 0.8, 0.5), MT.brass)); lb.position.z = -0.42; pl.add(lb);
    pl.updateMatrixWorld();
    for (const sx of [-1, 1]) { const a = V3(sx * (W / 2 - 0.4), Hh / 2 + 0.18, -0.12).applyMatrix4(pl.matrixWorld), top = V3(a.x + sx * 0.6, ceilY(a.x, -a.z) + 0.6, a.z);
      cable(G, a, top, 0.08, MT.brass); }
    const glow = new THREE.PointLight(0xd8c0ff, 14, 7, 1.6); glow.position.set(-4.9, 9.7, -3.2); G.add(glow); }
  // T2: a brass nameplate hung on two brass rods, nearer and to the left: raised letters polished bright on a dark enamel
  // ground, lit by a lamp above it. Round 17: the serif at a size where its strokes hold at one texel per screen pixel
  { const G = grp('T2'), mk = tm(TK.lines(TK.cased('litho', TITLE, 'upper').split(' '), { font: 'TeX Gyre Termes', px: 15, weight: 700, threshold: 0.42 }, 3)), P = 5, w = mk.w + 2 * P, h = mk.h + 2 * P, ts = 0.064;
    const face = ctex(w, h, (x, y) => { const e = Math.min(x, y, w - 1 - x, h - 1 - y); if (e < 2) return C3; if (e === 2) return C0; return mk.on(x - P, y - P) ? C3 : mk.on(x - P - 1, y - P - 1) ? C0 : mixc(C0, C1, 0.5); });
    const fm = mat(PAL.band('floor'), '#fff0d8', { map: face, flat: '#c8a8ff', phong: true, shininess: 20, specular: 0x4a3070, emissive: '#2a1458' });
    const W = w * ts, Hh = h * ts, pl = new THREE.Group(); pl.position.set(-10.2, 7.4, 1.0); pl.rotation.y = 0; G.add(pl);
    const pb = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(W, Hh, 0.14), [MT.brass, MT.brass, MT.brass, MT.brass, fm, MT.brass])); pl.add(pb);
    pl.updateMatrixWorld();
    for (const sx of [-1, 1]) { const a = V3(sx * (W / 2 - 0.3), Hh / 2, 0).applyMatrix4(pl.matrixWorld), top = V3(a.x, ceilY(a.x, -a.z) + 0.6, a.z);
      cable(G, a, top, 0.07, MT.brass); }
    const lamp = new THREE.PointLight(0xe8d4ff, 16, 7, 1.5); lamp.position.set(-10.2, 10.2, 2.6); G.add(lamp); }
  // T3: the name runs through a dressed face of the far rock as a glowing ore vein, drawn like the wall's own trace veins, a dark
  // seam around the bright strokes
  { const G = grp('T3'), mk = tm(TK.mask(TK.cased('litho', TITLE, 'upper'), { font: 'VT323', px: 16 })), P = 3, w = mk.w + 2 * P, h = mk.h + 2 * P, ts = 0.185;
    // letters as geometry (one flat quad per run of lit texels), a dark seam around them so the vein reads as cut into the rock
    const runs = (test, z, m) => { const pos = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w;) { if (!test(x, y)) { x++; continue; } let e = x; while (e < w && test(e, y)) e++;
        const x0 = (x - w / 2) * ts, x1 = (e - w / 2) * ts, y0 = (h / 2 - y - 1) * ts, y1 = (h / 2 - y) * ts; pos.push(x0, y0, z, x1, y0, z, x1, y1, z, x0, y0, z, x1, y1, z, x0, y1, z); x = e; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return new THREE.Mesh(g, m); };
    const on = (x, y) => mk.on(x - P, y - P), seam = (x, y) => !on(x, y) && [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1]].some(([dx, dy]) => on(x + dx, y + dy));
    const seamM = flatMat('rock', C0), q = new THREE.Group(); q.position.set(-3.0, 11.6, -20); G.add(q);
    // the dressed face it runs in: a buttress of the strata rock from the floor up into the roof, deep enough to meet the wall
    { const bw = w * ts + 2.4, top = 11.6 + h * ts / 2 + 3.5, b = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(bw, top, 7), MT.rockD)); b.position.set(-3.0, top / 2, -23.52); b.receiveShadow = true; K.worldUV(b.geometry, 7, 7); G.add(b); }
    q.add(runs(on, 0.08, flatMat('glow', C3)), runs(seam, 0.05, seamM)); }
  return titles;
}
function build() {
  init();
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  G.add(wall(), roof());
  // the floor
  const fg = new THREE.PlaneGeometry(ND * DIE, ND * DIE); fg.rotateX(-Math.PI / 2);
  const fl = new THREE.Mesh(fg, MT.floor); fl.receiveShadow = true; G.add(fl);
  // stalactites
  const q = rnd(11);
  for (let k = 0; k < 16; k++) {
    const a = q() * 6.28, r = 6 + q() * 17, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 2.2 + q() * 5, w = 0.5 + q() * 1.2;
    if (Math.hypot(x + 10, z + 10) < 9) continue; const c = flat(new THREE.ConeGeometry(w, h, 6)); c.rotateX(Math.PI); c.translate(x, ceilY(x, z) - h / 2 + 0.4, -z); G.add(K.shadowed(new THREE.Mesh(c, MT.rockD)));
  }
  // clusters of crystal, each with a lamp in the stone
  const lamps = [];
  CLUSTERS.forEach(([x, z, s, on], k) => { const l = cluster(G, x, z, s, 100 + k, on ? 26 + s * 6 : 0); if (l) lamps.push(l); });
  // hex basalt columns standing against the far wall, stepped heights, and shards hung in the haze
  { const q2 = rnd(77); for (let k = 0; k < 18; k++) { const a = -0.15 - q2() * 2.9 + 0, r = 20 + q2() * 3, h = 4 + q2() * 9, rr = 1.1 + q2() * 0.8, x = Math.cos(a + 3.14) * r, z = -Math.abs(Math.sin(a + 3.14)) * r - 4;
      const c = K.shadowed(new THREE.Mesh(flat(new THREE.CylinderGeometry(rr, rr * 1.05, h, 6)), MT.rockD)); c.position.set(x, h / 2, z); c.rotation.y = q2() * 3; G.add(c);
      const t = new THREE.Mesh(flat(new THREE.CircleGeometry(rr * 0.9, 6)), MT.tip); t.rotation.x = -Math.PI / 2; t.position.set(x, h + 0.02, z); t.rotation.z = c.rotation.y; if (k % 3 === 0) G.add(t); }
    for (let k = 0; k < 14; k++) { const a = q2() * 6.28, r = 6 + q2() * 14, sh = new THREE.Mesh(flat(new THREE.OctahedronGeometry(0.25 + q2() * 0.35)), k % 2 ? MT.quartz : MT.tip); sh.scale.y = 2.2; sh.position.set(Math.cos(a) * r, 3 + q2() * 9, Math.sin(a) * r); sh.rotation.set(q2() * 3, q2() * 3, 0); G.add(sh); } }
  // round 12: a causeway of hex basalt brought near behind the strike, stepping up to the left, crystals and lamps on its tops,
  // so a normal lens close on the drill still has the cavern behind it
  { const q3 = rnd(313); for (let k = 0; k < 34; k++) { const u = k / 33, x = -17 + u * 25 + (q3() - 0.5) * 0.8, z = -8.5 - 2.2 * q3() - 3.5 * Math.pow(Math.abs(x + 4) / 13, 2), h = 1.4 + 7.5 * Math.pow(1 - u, 1.3) * (0.75 + 0.5 * q3()), rr = 0.85 + q3() * 0.35;
      const c = K.shadowed(new THREE.Mesh(flat(new THREE.CylinderGeometry(rr, rr * 1.04, h, 6)), MT.rockD)); c.position.set(x, h / 2, z); c.rotation.y = q3() * 3; c.receiveShadow = true; G.add(c);
      if (k % 4 === 1) { const t = new THREE.Mesh(flat(new THREE.CircleGeometry(rr * 0.85, 6)), MT.tip); t.rotation.x = -Math.PI / 2; t.position.set(x, h + 0.02, z); G.add(t); }
      if (k === 6 || k === 15 || k === 24) { const l = cluster(G, x, -z, 0.9 + q3() * 0.3, 900 + k, 0); l; const g = G.children[G.children.length - 1]; g.position.y = h; const pl = new THREE.PointLight(0xb888ff, 22, 9, 1.5); pl.position.set(x, h + 1.8, z + 1.2); G.add(pl); lamps.push(pl); } } }
  // the beam: above the reticle a hex wedge, below it a square pyramid onto the field
  // a beam shell: vertex colours run from the bright end (the plate) to a dimmer end, so the shaft reads as light fading toward its ends
  const cyl = (rt, rb, y0, y1, seg, m, rot = 0, c0 = C3, c1 = C2) => {
    const g = new THREE.CylinderGeometry(rt, rb, y1 - y0, seg, 1, true), p = g.attributes.position, col = [];
    for (let i = 0; i < p.count; i++) { const k = p.getY(i) > 0 ? 0 : 1, c = new THREE.Color(k ? c1 : c0); col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const mm = m.clone(); mm.vertexColors = true; mm.userData = { ...m.userData }; mm.color.set(0xffffff);
    const c = new THREE.Mesh(g, mm); c.position.y = (y0 + y1) / 2; c.rotation.y = rot; c.material.side = THREE.DoubleSide; G.add(c); return c;
  };
  // the laser drill: a heavy finned head slung from the roof on cables, aimed diagonally down at the die under the strike point
  const H = new THREE.Vector3(HD.x, HD.y, HD.z), S = new THREE.Vector3(0, 0.05, 0), dirv = S.clone().sub(H).normalize();
  const dark = mat(PAL.band('rock'), '#8a6cd0', { phong: true, shininess: 70, specular: 0xe0c8ff, emissive: '#1a0a40' });
  const head = new THREE.Group(); head.position.copy(H); head.lookAt(S); head.scale.setScalar(HD.s); G.add(head);
  { const box = (w, h, d, m, x, y, z) => { const b = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); b.position.set(x, y, z); head.add(b); return b; };
    box(3.0, 2.6, 5.2, dark, 0, 0, -0.4);
    for (let k = 0; k < 7; k++) box(4.2, 0.14, 0.6, dark, 0, 1.0, -2.2 + k * 0.7); // cooling fins on top
    for (let k = 0; k < 7; k++) box(0.14, 3.6, 0.6, dark, 0, 0, -2.2 + k * 0.7);
    const bar = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.1, 2.4, 8), dark)); bar.rotation.x = Math.PI / 2; bar.position.z = 3.1; head.add(bar);
    const ap = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.2, 8), MT.hot); ap.rotation.x = Math.PI / 2; ap.position.z = 4.35; head.add(ap);
    const lr = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.13, 5, 8), MT.brass); lr.position.z = 4.3; head.add(lr);
    for (const sx of [-1, 1]) box(0.3, 0.3, 4.4, MT.glass, sx * 1.7, -1.5, -0.4); }
  for (const sx of [-1.0, 1.0]) { const p0 = new THREE.Vector3(H.x - dirv.x * 1.6 + sx, H.y - dirv.y * 1.6 + 0.6, H.z - 0.6), p1 = new THREE.Vector3(H.x + sx * 2.0, ceilY(H.x, H.z) + 0.6, H.z - 0.6), d = p1.clone().sub(p0);
    const c = K.shadowed(new THREE.Mesh(flat(new THREE.CylinderGeometry(0.16, 0.16, d.length(), 5)), dark)); c.position.copy(p0).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); G.add(c); }
  const A = H.clone().addScaledVector(dirv, 4.5 * HD.s), BL = S.clone().sub(A).length();
  const beamM = flatMat('beam', C3), beam = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, BL, 5), beamM); beam.position.copy(A).addScaledVector(S.clone().sub(A), 0.5); beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), S.clone().sub(A).normalize()); G.add(beam);
  const dashes = []; for (let k = 0; k < 6; k++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.1, 5), MT.hot); d.quaternion.copy(beam.quaternion); G.add(d); dashes.push([d, k]); }
  const spot = new THREE.Mesh(new THREE.CircleGeometry(1.5, 10), MT.hot); spot.rotation.x = -Math.PI / 2; spot.position.y = 0.07; G.add(spot);
  const flareM = flatMat('beam', C3); const flare = new THREE.Mesh(new THREE.OctahedronGeometry(0.9), flareM); flare.scale.y = 0.8; flare.position.set(0, 0.5, 0); G.add(flare);
  const shock = new THREE.Mesh(new THREE.TorusGeometry(1, 0.09, 4, 14), MT.ring); shock.rotation.x = Math.PI / 2; G.add(shock);
  { const sc = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.2, 16), MT.ring); sc.rotation.x = -Math.PI / 2; sc.position.y = 0.05; G.add(sc); }
  const sparks = []; for (let k = 0; k < 22; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.0), MT.hot); G.add(m); sparks.push([m, k]); }
  // the reticle: a thin quartz plate with the N on its face, on a rail, slid by the scan
  const plate = new THREE.Group(); plate.position.y = YP;
  const pb = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.2, 0.3), [MT.glass, MT.glass, MT.glass, MT.glass, MT.plate, MT.glass]); pb.castShadow = false; plate.add(pb);
  // materials mix: a marble stage with a brass inlay ring around the field, brass frame on the reticle, still pools of water mirroring the funnel
  { const st = K.shadowed(new THREE.Mesh(flat(new THREE.CylinderGeometry(3.2, 3.5, 0.18, 6)), MT.marble)); st.position.y = 0.08; st.receiveShadow = true; G.add(st);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.06, 4, 6), MT.brass); ring.rotation.set(Math.PI / 2, 0, 0); ring.position.y = 0.2; G.add(ring);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(4.7, 3.5, 0.12), MT.brass); fr.position.set(0, 0, -0.18); plate.add(fr);
    for (const [px, pz, r] of [[-20, -6, 3], [9, -7, 2.4], [-3, -12, 3.4]]) { const w = new THREE.Mesh(new THREE.CircleGeometry(r, 18), MT.pool); w.rotation.x = -Math.PI / 2; w.position.set(px, 0.03, pz); G.add(w); } }
  // the field and the slit on the floor
  const field = new THREE.Mesh(new THREE.PlaneGeometry(DIE, DIE), MT.field); field.rotation.x = -Math.PI / 2; field.position.y = 0.02; G.add(field);
  const slit = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, DIE), MT.inner); slit.position.y = 0.05; G.add(slit);
  // dust rising through the beam
  const motes = []; for (let k = 0; k < 22; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), MT.hot); G.add(m); motes.push([m, k]); }
  // lights: the key under the funnel (shadows), a pool at the field, the lamps in the clusters
  const key = new THREE.PointLight(0xe0ccff, 70, 40, 1.3); key.position.set(-5, 9, 0); key.castShadow = true; key.shadow.mapSize.set(512, 512); key.shadow.bias = -0.002; key.shadow.normalBias = 0.05; key.shadow.camera.near = 0.5; G.add(key);
  const pool = new THREE.PointLight(0xcaa8ff, 26, 14, 1.4); pool.position.set(0, 1.0, 0); G.add(pool);
  const strike = new THREE.PointLight(0xf0e0ff, 35, 14, 1.3); strike.position.set(0, 1.6, 0); G.add(strike); const noz = new THREE.PointLight(0xe0ccff, 90, 14, 1.3); noz.position.set(-1.0, 8.5, 1.5); G.add(noz);
  const back = new THREE.PointLight(0xd8c0ff, 60, 12, 1.4); back.position.set(5.5, 11, -7.5); G.add(back); // rims the drill head against the dark terrace
  const up = new THREE.PointLight(0xb890ff, 20, 10, 1.4); up.position.set(-7, 13, -3.5); G.add(up);
  const rimA = new THREE.PointLight(0x9a68f0, 26, 26, 1.4); rimA.position.set(-14, 7, -16); G.add(rimA);
  const rimB = new THREE.PointLight(0xc8a0ff, 22, 24, 1.4); rimB.position.set(15, 8, 5); G.add(rimB);
  scene.add(new THREE.HemisphereLight(0xb890ff, 0x2a1060, 0.1));
  scene.add(new THREE.AmbientLight(0x7a50c0, 0.12));
  scene.fog = new THREE.Fog(0x1a0c3a, 18, 70);
  const paintField = (prog) => {
    const g = FIELD.g, c = Math.round(prog * 32); if (c === FIELD.last) return; FIELD.last = c;
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
      const on = x < c, gx = (x - 4) / 3.2, gy = (y - 4) / 3.2, gl = gx >= 0 && gx < 8 && gy >= 0 && gy < 8 && glyphN(Math.floor(gx), Math.floor(gy));
      g.fillStyle = on ? (gl ? C3 : C2) : (gl ? C2 : C1); g.fillRect(x, y, 1, 1);
    }
    FIELD.tex.needsUpdate = true;
  };
  anim.push((t, m) => {
    const u = m ? (t % 12) / 12 : 0.55, prog = 0.5 - 0.5 * Math.cos(u * Math.PI * 2), sx = (prog - 0.5) * (DIE - 0.2);
    slit.position.x = sx; plate.position.x = -(prog - 0.5) * 1.8;
    paintField(Math.max(0, Math.min(1, prog)));
    { const T = m ? t : 0.6, P1 = (T / 1.5) % 1, q = 0.5 + 0.5 * Math.sin(T * 40), tp = S.clone().sub(A);
      for (const [d, k] of dashes) { const ph = (T / 0.9 + k / 6) % 1; d.position.copy(A).addScaledVector(tp, ph); d.visible = true; }
      spot.scale.setScalar(0.9 + 0.2 * q + 0.5 * Math.pow(1 - P1, 3)); flare.scale.set(1 + 0.25 * q, 0.8, 1 + 0.25 * q); shock.position.y = 0.08; const ss = 0.6 + P1 * 3.4; shock.scale.set(ss, ss, ss); shock.visible = P1 < 0.85;
      for (const [mm, k] of sparks) { const ph = (T / 0.8 + K.hash2(k, 11)) % 1, a2 = -0.55 + 1.9 * K.hash2(k, 13), v = 3 + 4 * K.hash2(k, 17), up = 5 + 5 * K.hash2(k, 19), tt = ph * 1.1;
        const px = Math.cos(a2) * v * tt, py = 0.1 + up * tt - 9 * tt * tt, pz = Math.sin(a2) * v * tt; const vx = Math.cos(a2) * v, vy = up - 18 * tt, vz = Math.sin(a2) * v;
        mm.position.set(px, py, pz); mm.lookAt(px + vx, py + vy, pz + vz); mm.visible = py > 0.08; mm.scale.set(1, 1, 1.2 * (1 - ph * 0.5)); } }
    key.intensity = 60 * (1 + (m ? 0.05 * Math.sin(t * 1.3) : 0)); pool.intensity = 10 * (1 + (m ? 0.12 * Math.sin(t * 2.1) : 0));
    lamps.forEach((l, k) => { l.intensity = (l.userData.i0 ??= l.intensity) * (1 + (m ? 0.12 * Math.sin(t * 0.9 + k * 1.7) : 0)); });
    for (const [mm, k] of motes) { const ph = ((m ? t * 0.07 : 0) + K.hash2(k, 3)) % 1; const a = K.hash2(k, 5) * 6.28, r = 0.4 + 1.6 * K.hash2(k, 7) * (1 - ph * 0.5); mm.position.set(Math.cos(a + (m ? t * 0.2 : 0)) * r, 0.6 + ph * 11, Math.sin(a + (m ? t * 0.2 : 0)) * r); mm.visible = ph > 0.02; }
  });
  const titles = buildTitles(scene);
  return { scene, anim, titles, update: (t, m) => { for (const a of anim) a(t, m); } };
}
let WORLD = null; const cams = new Map();
TK.onCase('litho', () => { WORLD = null; });
const world = () => (WORLD ??= build());
const camOf = (P) => { const k = JSON.stringify([P.vx, P.vy, P.f, P.eye, P.ex, P.ez]); if (!cams.has(k)) cams.set(k, K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex, ez: P.ez, near: 0.15, far: 120 })); return cams.get(k); };
function paint(img, fl, P, t, mask) {
  const w = world(), on = fl.motion !== false;
  w.update(on ? t : 0, on);
  const cur = window.SP_TITLE?.['litho'] ?? TITLE_REC;
  if (!w.titles[cur]) throw new Error('litho/z5-3t titles: no variant ' + cur);
  for (const [id, g] of Object.entries(w.titles)) g.visible = id === cur;
  if (window.SP_MODE === 'props') P3.furnish('litho/z5-3t', w.scene, camOf(P), t, { K, PAL, R: RAMPS });
  return K.frame(w.scene, camOf(P), img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.012, edge: 0.4, crease: 0.2, ao: 0.35 });
}
SCENES['litho/z5-3t'] = {
  title: 'Lithography: the laser drill, close on a normal lens (three.js, round 12)',
  name: 'Drill, close (Z5)',
  card: "Z5 = Z4's shot 6 (the owner liked the idea: the drill and its strike seen across the cavern floor) without the wide-angle stretch. A normal lens (f 200, no sideways shift) and the camera 14 m from the strike, so the drill fills the right half: the finned head hangs lower (6 m, was 12) and smaller, slung from the roof on two cables, its beam striking the die floor with a white pool, shock ring and sparks thrown right, away from the cursor lane. To keep the cavern in view at that range, a causeway of hex basalt now stands about 10 m behind the strike, stepping up to the left, with crystal clusters and lamps on its tops; stalactites, hanging shards and the strata wall show above it. Darker than Z4: less ambient, a darker floor and rock, a rim light behind the head. Sound: quartz, wet stone and a humming laser · cavern · beam pulses every 1.5 s, sparks and a shock ring at the strike, a slit sweeping the die every 12 s, lamps breathing. Round 15, titles: three ways to carry the name Silicon lattice in the cavern were added (a photomask hung on cables, a brass nameplate, an ore vein in the far rock); the recommended photomask is shown by default.",
  layer: 'litho', mode: 'euv', customPal: null, titleCase: true,
  s2: { default: 0.8 },
  ramps: (({ critter, ...set }) => set)(RAMPS), // the critters' band stays out: the page's grades re-snap to these
  takes: [
    { id: 'X1', name: 'A funnel of crystal, a beam, a floor of dies', area: 'form', refs: ['r1', 'r3', 'r7'], seen: 'A wall of square mirrors all pointing at one focus (r1); a great stone wheel hung in a dark vault (r3); one slanting beam through a dark hall (r7).', rule: 'The scanner is one vertical axis: source above, plate halfway, print below; every other form (crystal, rock) points at or frames that axis.', apply: 'Stepped hex funnel, reticle plate, pyramid beam, field and slit on the floor.' },
    { id: 'X2', name: 'Light from inside the stone', area: 'light', refs: ['r4', 'r5', 'r8'], seen: 'Ice that glows from within against dark rock (r4, r5); giant icicles lit from behind in a cave (r8).', rule: 'No light from outside: crystal tips are emissive, lamps sit inside the clusters, one shadow light hangs under the funnel.', apply: 'Glow band on tips and funnel rings, point lights in the clusters, key under the funnel.' },
    { id: 'X3', name: 'Raw rock and polished crystal', area: 'texture', refs: ['r2', 'r6'], seen: 'Etched oxide with terraces and dies (r2); layered, pitted rock (r6).', rule: 'Rock is rough and in strata; crystal and floor are smooth and cut into facets or ruled squares.', apply: 'Strata texture on the cavern, flat hexagonal facets on quartz, die grid with scribe lines on the floor.' },
    { id: 'X4', name: 'Four violets only', area: 'palette', refs: ['r2', 'r10'], seen: 'A crystal chandelier throws a cold violet-white sparkle on dark (r10).', rule: 'The euv four: black violet, deep violet, amethyst, near-white; the brightest is reserved for the beam, tips and printed glyphs.', apply: 'Bands for rock, quartz, floor, glow and beam, each a slice of the four.' },
    { id: 'Z1', name: 'A drill has a head, a stream and a strike', area: 'form', refs: ['r1', 'r7', 'r3'], seen: 'One slanting beam through a dark hall (r7); a great wheel hung from a dark vault by its mounts (r3).', rule: 'A drill reads from three parts in a column: a machine head hung from above, a visibly moving stream, a violent strike at the bottom.', apply: 'Barrel on four struts with fins and a lens mouth; white-hot core in a violet shell; pulse rings racing down at 1.5 s; strike spot, shock ring and a spark fountain.' },
    { id: 'Z4', name: 'Over the shoulder of the beam', area: 'camera', refs: ['r7', 'r3'], seen: 'One slanting beam through a dark hall (r7); the Giant Wheel seen from above and to the side, its mounts and what they hold in one view (r3).', rule: 'The camera stands behind and above the machine, so its barrel points away from us along the line of sight and we see the strike it makes.', apply: 'Camera up and left, pitched down by the view offset; head slung steeper (about 25 degrees off vertical).' },
    { id: 'Z5', name: 'Close on a normal lens', area: 'camera', refs: ['r3', 'r7'], seen: 'The Giant Wheel fills its plate from near at an ordinary eye, with the vault still showing behind it (r3); the slanting beam reads because the hall behind it is near and dark (r7).', rule: 'Get the subject large by going near with a normal focal length, not by widening the lens; bring the background toward the subject so it still frames it.', apply: 'f 200 with no sideways shift, camera 14 m from the strike, the head lowered and scaled, a basalt causeway 10 m behind the strike.' },
    { id: 'X5', name: 'The slit prints the N', area: 'motion', refs: ['r1', 'r7'], seen: 'Light moves along a fixed path and the world stays still (r1, r7).', rule: 'The only large motion is the scan: the plate slides one way while the slit crosses the die and the N appears behind it; crystal lamps breathe slowly.', apply: 'Plate offset, slit, field texture redrawn per column, lamp intensities, dust rising in the beam.' },
  ],
  thumbs: [
    { label: 'close on the drill, normal lens', ex: -4.0, ez: -14.5, eye: 2.8, vx: 150, vy: 100, f: 200, pm: { floors: [{ sy: [132, 168], sx: [4, 120], n: 3 }] } },
    { label: 'closer, lower', ex: -3.4, ez: -13, eye: 1.8, vx: 150, vy: 110, f: 190, pm: { floors: [{ sy: [134, 168], sx: [4, 118], n: 3 }] } },
    { label: 'from among the crystals, left', ex: -6.5, ez: -15.5, eye: 2.4, vx: 150, vy: 100, f: 180, pm: { floors: [{ sy: [134, 168], sx: [4, 120], n: 3 }] } },
    { label: 'a step higher, looking down a little', ex: -4, ez: -17, eye: 6, vx: 150, vy: 70, f: 210, pm: { floors: [{ sy: [128, 168], sx: [4, 120], n: 3 }] } },
    { label: 'tight on the strike', ex: -2.6, ez: -11, eye: 2.2, vx: 150, vy: 108, f: 240, pm: { floors: [{ sy: [138, 168], sx: [4, 118], n: 3 }] } },
    { label: 'the cavern, wider but straight', ex: -3, ez: -22, eye: 3, vx: 150, vy: 100, f: 160, pm: { floors: [{ sy: [128, 168], sx: [4, 120], n: 3 }] } },
  ],
  titles: [
    { id: 'T1', name: 'Photomask on cables', how: 'Round 17: the name is now in the game\'s own title face, cut clear through a dark chrome photomask with a dark edge where the chrome is cut, a lamp box behind it; the mask hangs in a brass frame from the roof on two brass cables above the strike, like the reticle the drill prints from.', rec: true, why: 'It is the thing the place is about, the mask the drill prints from, hung in the dark open roof where nothing accepted is covered, and the game\'s own letters now read crisply and in any case.' },
    { id: 'T2', name: 'Brass nameplate', how: 'Round 17: polished raised serif capitals, redrawn so their strokes hold, on dark enamel in a brass plate, like a foundry or ship\'s nameplate, hung on two brass rods at the upper left and lit by a lamp.' },
    { id: 'T3', name: 'Ore vein in the far wall', how: 'Round 17: unchanged but for letter case. The name runs through the far rock face as a glowing vein of ore, like the pale trace veins already in the strata.' },
  ],
  pick: 0, pickWhy: 'The owner liked Z4 shot 6 but not its stretch: this is that view (the drill and its strike across the cavern floor) on a normal lens, near enough that the whole drill fills the right half, with the basalt causeway and crystals behind it and the lane left calm.',
  landed: {
    X1: 'partly: the funnel became the drill in Z; in the pick the head, beam and a floor ruled into dies with printed N marks carry the one axis, the dies near the strike readable, further ones settle into tone',
    X2: 'yes: crystal tips, the lamps on the causeway tops and the strike are the light; the hall between them stays dark violet',
    X3: 'yes: rough banded rock and hex basalt behind, smooth faceted crystal and a ruled die floor in front',
    X4: 'yes: four violets; near-white only on the beam, strike, crystal tips and printed glyphs',
    Z1: 'yes: a finned head slung on cables, a bright beam with pulses running down it, and a white strike with sparks thrown to the right',
    Z5: 'yes: no stretch at the frame edges, the whole drill sits in the right half from the cables to the strike pool, the causeway and crystals fill the left behind it; partly: the head is mid-violet and blends into the strata above it at game dim',
    Z4: 'no: the over-the-shoulder view of Z4 is not this pick; shot 4 (a step higher) is the nearest to it',
    X5: 'partly: the slit sweep and the N filling in are on the die under the strike, small at 300 px; pulses, sparks and the breathing lamps carry the motion',
  },
  render(F, fl, P) { return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
