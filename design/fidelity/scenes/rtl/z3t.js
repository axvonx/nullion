// rtl/z3t: c3t's sluice floor and gates laid on a rough, sparse rock face with quartz growing on it (c3t x y3t). Below, c3t's header:
// rtl/c3t: the c3d sluice floor rebuilt in three.js (three/kit.js): the same plan, seen straight down through a long lens (so
// the raised gate blocks, rings and bollards show a sliver of their sides at the edges of the frame and nothing converges).
// The floor is one heightfield built from c3d's own plan (flags, coping, channel beds, gate blocks, the clock ring, the basin
// rim, bollards, sluice posts), the water a separate surface with a dark side under the north-west bank stepping to light on
// the south-east and dashes of light sliding along every channel (a texture scrolled along the flow), a faint key from the
// upper left casting the gate blocks' shadows, and every bollard lamp and every waiting float a small point light. The clock
// wheel turns a quarter turn at the tick. Needs `T3` (the kit) in scope.
{
const K = T3, { THREE, mat } = K;
const base = SCENES['rtl/c3d'], L = base.lib;
const { CH, TALL, LAMPS, SLUICES, WH, BASIN, floatsAt, wheelAngle, CYC, TAU0, build, shot, toS, leafD } = L;
const C0 = '#040c18', C1 = '#123866', C2 = '#3ab2e6', C3 = '#e4f8ff';
const DROP = { cool: false, s2To: C0, s2k: 0.4, s2s: 1 };
const BANDS = [
  { name: 'void', ramp: 'st', ramps: [[C0, C1]], cool: false },
  { name: 'st', ramps: [[C0, C1, C2, C3]], ...DROP },
  { name: 'water', ramps: [[C0, C1, C2, C3]], ...DROP },
  { name: 'ir', ramps: [[C0, C1, C2, C3]], ...DROP },
  { name: 'lamp', ramps: [[C1, C2, C3]], cool: false },
  { name: 'quartz', ramps: [[C1, C2, C3]], cool: false, s2To: C2, s2k: 0.1, s2s: 1 },
  // the critters' own band (Gate Scuttler: the game sprite's grey #aaaaaa and white #ffffff, dark to light; snapped to blueprint)
  { name: 'critter', ramp: 'st', ramps: [['#000000', '#555555', '#aaaaaa', '#ffffff']], cool: false },
];
const CRIT_R = { critter: BANDS[BANDS.length - 1].ramps[0] };
const HT = { AND: 0.9, OR: 0.9, NOT: 0.8, RING: 0.95, BASIN: 0.5, bollard: 1.0, post: 1.1 };
const UNIT = 10;                                              // plan px per scene metre
const fr = (v) => v - Math.floor(v);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'blueprint' });
  const M = (b, c, o) => mat(PAL.band(b), c, o);
  // dashes along the flow: u along the flow (64 px a repeat), v across (16 rows for the 10 px of a channel); three lanes
  const streak = K.canvasTex(64, (x, y) => {
    const lane = y >> 2, row = y & 3; if (lane === 0 || lane === 3 || row === 0 || row === 3) return 0.7;
    const per = lane === 1 ? 64 : 32, a = (lane === 1 ? 6 : 20) + K.hash2(lane, 5) * 4, len = lane === 1 ? 16 : 10;
    const xx = ((x - a) % per + per) % per; return xx < len ? 4.5 : 0.6;
  }, { h: 16 });
  streak.minFilter = THREE.NearestFilter; streak.generateMipmaps = false; streak.needsUpdate = true;
  const joint = K.canvasTex(32, (x, y) => ((y % 8) === 0 || ((x + (y >> 3) * 5) % 16) === 0 ? 0.6 : 0.98 + (K.hash2(x >> 2, y >> 2) - 0.5) * 0.06));
  MT = {
    st: M('st', '#5a9ad0', { map: null }), top: M('st', '#7ab4e4'),
    water: M('water', '#3e84c6', { map: streak, phong: true, shininess: 90, specular: 0x2a5a8a }), pool: M('water', '#3e84c6', { phong: true, shininess: 90, specular: 0x2a5a8a }),
    ir: M('ir', '#4a80b4', { phong: true, shininess: 30, specular: 0x223a58 }),
    lamp: M('lamp', C3, { emissive: C3 }), foam: M('lamp', C3, { emissive: C3 }),
    ring: M('lamp', C3, { emissive: '#8cd0ff' }),
    tablet: M('st', '#a0c8ec'), tCut: M('st', '#06142a'), tLip: M('st', '#d0ecff'), plate: M('ir', '#1e3a5e'), plateRim: M('ir', '#5a8cc0'), raised: M('ir', '#c4e4ff', { phong: true, shininess: 60, specular: 0x6a9acc }),
    paint: M('st', '#e8f6ff', { emissive: '#2a5684' }), tQuartz: M('quartz', C3, { emissive: '#4a78c8' }),
    quartz: M('quartz', C3, { emissive: '#3f66b0', phong: true, shininess: 160, specular: 0xffffff }), quartzDim: M('quartz', C2, { emissive: '#3a6ee0' }),
  };
  MT.st.vertexColors = true; MT.top.vertexColors = true; MT.water.vertexColors = true; MT.pool.vertexColors = true;
  for (const m of [MT.st, MT.top, MT.water, MT.pool]) m.needsUpdate = true;
}
// the rock face, seen head on: broad diagonal beds each a little lighter or darker, a shadow lip under each bed, a slow mottle, one crack; no flag joints
const bedding = (X, Y) => (Y + 0.12 * X) / 11 + 0.5 * (K.tnoise(X * 0.03 + 3, Y * 0.04, 64) - 0.5);
function rockTone(X, Y) {
  const b = bedding(X, Y), s = Math.floor(b), f = b - s;
  let p = 0.34 + (K.hash2(s, 7) - 0.5) * 0.3 - 0.2 * Math.pow(1 - f, 4) + 0.1 * Math.pow(f, 6);
  p += (K.tnoise(X * 0.12, Y * 0.12, 64) - 0.5) * 0.16 + (K.tnoise(X * 0.5 + 9, Y * 0.5, 64) - 0.5) * 0.05;
  if (Math.abs(K.tnoise(X * 0.06 + 40, Y * 0.015, 64) - 0.5) < 0.02 || Math.abs(K.tnoise(X * 0.02 + 5, Y * 0.07, 64) - 0.5) < 0.016 || Math.abs(K.tnoise(X * 0.05 + 70, Y * 0.05 + 3, 64) - 0.5) < 0.012) p -= 0.16;
  return p;
}
const P3 = (X, Y) => [(X - 150) / UNIT, (Y - 85) / UNIT];       // plan px -> scene (x, z) with z toward the bottom of the plan
// ---- the floor and the water, from c3d's plan arrays ------------------------------------------------------------------------
function heightAt(X, Y, cls) {
  let h = cls === 3 ? 0.16 : cls === 0 ? 0 : -0.22, id = null;
  for (const T of TALL) { const b = T.box; if (X < b[0] || X > b[2] || Y < b[1] || Y > b[3]) continue; if (T.d(X, Y) > 0) { h = Math.max(h, HT[T.id] ?? 0.8); id = T.id; } }
  return [h, id];
}
function buildSurface(P) {
  const B = build(P), kz = 1 / P.k, N = W * H, hh = new Float32Array(N), ids = new Array(N);
  for (let i = 0; i < N; i++) { const [h, id] = heightAt(B.wx[i], B.wy[i], B.cl[i]); hh[i] = h; ids[i] = id; }
  const stone = { p: [], c: [], uv: [] }, water = { p: [], c: [], uv: [] }, pool = { p: [], c: [] };
  const quad = (o, x0, z0, x1, z1, y, col, uv) => { o.p.push(x0, y, z0, x0, y, z1, x1, y, z1, x0, y, z0, x1, y, z1, x1, y, z0); for (let k = 0; k < 6; k++) o.c.push(col[0], col[1], col[2]); if (uv) for (let k = 0; k < 6; k++) o.uv.push(uv[0], uv[1]); };
  const wall = (o, ax, az, bx, bz, y0, y1, col) => { o.p.push(ax, y0, az, ax, y1, az, bx, y1, bz, ax, y0, az, bx, y1, bz, bx, y0, bz); for (let k = 0; k < 6; k++) o.c.push(col[0], col[1], col[2]); };
  const g = (v) => [v, v, v];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, X = B.wx[i], Y = B.wy[i], cls = B.cl[i], [cx, cz] = P3(X, Y), hx = 0.5 * kz / UNIT, x0 = cx - hx, x1 = cx + hx, z0 = cz - hx, z1 = cz + hx;
    // water level sits just under the coping; the bed under it
    const tallHere = !!ids[i], isW = (cls === 1 || cls === 2) && !tallHere;
    if (isW) {
      let p;
      if (cls === 1) {
        const e = B.ed[i], l = B.lc[i], w = CH[B.chi[i] - 1].w / 2;
        p = 0.5 - 0.15 * l * (1 - e / w) * 1.3;
        if (e < 2 / P.k) p = l < -0.15 ? 0.95 : l > 0.3 ? 0.06 : 0.5;
        const s = B.fs[i], cr = B.cr[i];
        quad(water, x0, z0, x1, z1, -0.06, g(p * 0.8), [s / 64, (cr + 5) / 10 * 0.9999]);
      } else { p = 0.3; if (B.ed[i] < 1.2 / P.k + 0.2) p = 0.6; else if (B.ed[i] < 2.4 / P.k) p = 0.3; quad(pool, x0, z0, x1, z1, -0.06, g(p * 0.8)); }
      quad(stone, x0, z0, x1, z1, -0.22, g(0.2));
    } else {
      const h = hh[i], id = ids[i]; let p;
      if (id) { p = 0.46 + (K.hash2(Math.floor(X / 3), Math.floor(Y / 3)) - 0.5) * 0.06; if (id === 'BASIN') p = 0.4; if (id === 'AND' || id === 'OR' || id === 'NOT') { const row = Math.floor(Y / 5); if (fr(Y / 5) < 0.14 || fr((X + (row & 1) * 4) / 8) < 0.1) p -= 0.22; } if (id === 'bollard') p = 0.5; }
      else if (cls === 3) { p = 0.36 + (K.hash2(x >> 2, y >> 2) - 0.5) * 0.05; if (B.ed[i] > 1.6 / P.k) p = 0.3; }
      else { p = rockTone(X, Y); if (B.ed[i] < 5.5 / P.k) p -= 0.05 * (1 - B.ed[i] / (5.5 / P.k)); }
      quad(stone, x0, z0, x1, z1, h, g(clamp(p * (id ? 3.0 : cls === 3 ? 3.4 : 1.2), 0.05, 1.6)));
    }
    // vertical faces down to the lower neighbour (the coping's lit lip, the gate sides, the channel walls)
    const nb = [[1, 0, x1, z0, x1, z1], [-1, 0, x0, z1, x0, z0], [0, 1, x1, z1, x0, z1], [0, -1, x0, z0, x1, z0]];
    const top = isW ? -0.06 : hh[i];
    for (const [dx, dy, ax, az, bx, bz] of nb) {
      const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      const j = yy * W + xx, jw = (B.cl[j] === 1 || B.cl[j] === 2) && !ids[j], tj = jw ? -0.06 : hh[j];
      if (isW) continue;
      if (tj < top - 0.001) wall(stone, ax, az, bx, bz, Math.max(tj, -0.22) - (jw ? 0.16 : 0), top, g(0.28));
    }
  }
  const geo = (o, uv) => { const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); gm.setAttribute('color', new THREE.Float32BufferAttribute(o.c, 3)); if (uv) gm.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2)); gm.computeVertexNormals(); return gm; };
  return { stone: geo(stone), water: geo(water, true), pool: geo(pool) };
}
// ---- titles (round 15): the layer's name built into the floor, one group per variant, switched every frame ---------------------
const TITLE_TEXT = 'Logic gates', TITLE_REC = 'T1';
// round 17: the game's title face (TK.mask, 7 x 9 glyphs) at one font pixel per plan pixel (about one screen pixel in the
// picked shot), in the owner's letter case; one line per word when `split`, centred
function nameCells(designed, split) {
  const t = TK.cased('rtl', TITLE_TEXT, designed), m = split ? TK.lines(t.split(' '), { font: 'nullion' }, 3) : TK.mask(t, { font: 'nullion' }), cells = [];
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) cells.push([x, y]);
  return { w: m.w, h: m.h, cells, has: new Set(cells.map(([x, y]) => y * 4096 + x)) };
}
// boxes for cells (merged into row runs): cell size s plan px, centred on plan (X, Y), from y0 to y1 m
function cellBoxes(cells, has, w, h, s, X, Y, y0, y1, m, { inset = 0 } = {}) {
  const runs = [], rows = new Map(); for (const [x, y] of cells) { if (!rows.has(y)) rows.set(y, []); rows.get(y).push(x); }
  for (const [y, xs] of rows) { xs.sort((a, b) => a - b); let a = xs[0], b = xs[0]; for (let i = 1; i <= xs.length; i++) { if (i < xs.length && xs[i] === b + 1) { b = xs[i]; continue; } runs.push([a, b, y]); if (i < xs.length) a = b = xs[i]; } }
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, runs.length), o = new THREE.Object3D(), [cx, cz] = P3(X - (w * s) / 2, Y - (h * s) / 2);
  runs.forEach(([a, b, y], i) => { const sx = ((b - a + 1) * s - inset * 2) / UNIT, sz = (s - inset * 2) / UNIT; o.position.set(cx + ((a + b + 1) / 2) * s / UNIT, (y0 + y1) / 2, cz + (y + 0.5) * s / UNIT); o.scale.set(sx, y1 - y0, sz); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
  im.castShadow = true; im.receiveShadow = true; return im;
}
// the title variants, each its own group; `qHide` lists the quartz-cluster rectangles (plan px) a variant needs clear
function buildTitles(scene) {
  const T = {}, mk = (id) => { const g = new THREE.Group(); g.name = 'title ' + id; scene.add(g); return (T[id] = g); };
  // T1 carved (round 17): a pale dressed tablet set flush in the rock above the long channel's loop, the name cut into it
  // in the title face, two lines: dark grooves with a lit lower-right lip, a cut joint round it; a small lamp on a post at each end
  { const g = mk('T1'), L2 = nameCells('as', true), X = 143, Y = 21, s = 1, pw = L2.w + 12, ph = L2.h + 10, [cx, cz] = P3(X, Y);
    const slab = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(pw / UNIT, 0.06, ph / UNIT), MT.tablet)); slab.position.set(cx, 0.0, cz); g.add(slab);
    const rim = (dx, dz, w, d) => { const r = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w / UNIT, 0.05, d / UNIT), MT.tCut)); r.position.set(cx + dx / UNIT, 0.012, cz + dz / UNIT); g.add(r); };
    rim(0, -(ph / 2 + 0.5), pw + 2, 1); rim(0, ph / 2 + 0.5, pw + 2, 1); rim(-(pw / 2 + 0.5), 0, 1, ph); rim(pw / 2 + 0.5, 0, 1, ph);   // the cut joint round it
    g.add(cellBoxes(L2.cells, L2.has, L2.w, L2.h, s, X + 1, Y + 1, 0, 0.033, MT.tLip));
    g.add(cellBoxes(L2.cells, L2.has, L2.w, L2.h, s, X, Y, 0, 0.036, MT.tCut));
    for (const sd of [-1, 1]) {   // two small lamps on posts, one at each end, so it is lit evenly
      const [lx, lz] = P3(X + sd * (pw / 2 + 4), Y), cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), MT.lamp); cap.position.set(lx, 1.2, lz); g.add(cap);
      const pl = new THREE.PointLight(0xcfe8ff, 2.6, 4.2, 1.6); pl.position.set(lx - sd * 0.6, 1.1, lz); g.add(pl); }
    g.userData.qHide = [[X - pw / 2 - 9, Y - ph / 2 - 9, X + pw / 2 + 7, Y + ph / 2 + 7]]; }
  // T2 cast plate (round 17: the title face): an iron plate laid on the floor inside the long channel's loop, raised pale letters, a rim
  { const g = mk('T2'), L2 = nameCells('as', true), X = 147, Y = 98, s = 1, pw = L2.w + 10, ph = L2.h + 10, [cx, cz] = P3(X, Y);
    const slab = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(pw / UNIT, 0.1, ph / UNIT), MT.plate)); slab.position.set(cx, 0.05, cz); g.add(slab);
    for (const [dx, dz, w, d] of [[0, -(ph / 2 - 1), pw, 2], [0, ph / 2 - 1, pw, 2], [-(pw / 2 - 1), 0, 2, ph], [pw / 2 - 1, 0, 2, ph]]) { const r = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w / UNIT, 0.06, d / UNIT), MT.plateRim)); r.position.set(cx + dx / UNIT, 0.13, cz + dz / UNIT); g.add(r); }
    g.add(cellBoxes(L2.cells, L2.has, L2.w, L2.h, s, X, Y, 0.1, 0.18, MT.raised));
    g.userData.qHide = [[X - pw / 2 - 6, Y - ph / 2 - 6, X + pw / 2 + 6, Y + ph / 2 + 6]]; }
  // T3 quartz letters (round 17: the title face): the name grown in quartz on the open floor inside the loop, with one cold light over it
  { const g = mk('T3'), L2 = nameCells('as', true), X = 147, Y = 98, s = 1, [cx, cz] = P3(X, Y);
    g.add(cellBoxes(L2.cells, L2.has, L2.w, L2.h, s, X, Y, 0, 0.22, MT.tQuartz));
    const pl = new THREE.PointLight(0x7aa8ff, 1.6, 4, 1.6); pl.position.set(cx, 1.4, cz); g.add(pl);
    g.userData.qHide = [[X - L2.w / 2 - 6, Y - L2.h / 2 - 6, X + L2.w / 2 + 6, Y + L2.h / 2 + 6]]; }
  // T4 stencil (round 17: the title face): pale paint on the stone below the long channel, one line, the way a dock floor is marked
  { const g = mk('T4'), L1 = nameCells('upper', false), X = 166, Y = 161, s = 1;
    g.add(cellBoxes(L1.cells, L1.has, L1.w, L1.h, s, X, Y, -0.01, 0.006, MT.paint));
    g.userData.qHide = [[X - L1.w / 2 - 6, Y - L1.h / 2 - 6, X + L1.w / 2 + 6, Y + L1.h / 2 + 6]]; }
  return T;
}
// ---- the rock carried on above and below the approved picture (the game slides its lens there; owner, 2026-12-25): the same beds, and channels that run straight on. No lamps, and nothing here casts a shadow, so the picture itself stays as it was.
const ON = { up: -140, down: 660, // plan rows
  // a channel: its middle and width, from row a to row b; `mouth`: it comes out from under the rock there, through a low stone
  runs: [{ x: 186, w: 10, a: -140, b: 0 }, { x: 254, w: 6, a: -140, b: 0 }, { x: 254, w: 10, a: 181, b: 660, mouth: true }, { x: 112, w: 10, a: 193, b: 660, mouth: true }, { x: 84, w: 6, a: 246, b: 660, mouth: true }] };
function runOn(scene) {
  const stone = { p: [], c: [] }, water = { p: [], c: [], uv: [] }, M = (o, y, X0, X1, Y0, Y1, v) => { const [x0, z0] = P3(X0, Y0), [x1, z1] = P3(X1, Y1); o.p.push(x0, y, z0, x0, y, z1, x1, y, z1, x0, y, z0, x1, y, z1, x1, y, z0); for (let k = 0; k < 18; k++) o.c.push(v); };
  const wall = (X, Y0, Y1, h0, h1, side) => { const [x, z0] = P3(X, Y0), [, z1] = P3(X, Y1), [a, b] = side > 0 ? [z0, z1] : [z1, z0]; stone.p.push(x, h0, a, x, h1, a, x, h1, b, x, h0, a, x, h1, b, x, h0, b); for (let k = 0; k < 18; k++) stone.c.push(0.28); };
  const face = (X0, X1, Y, h0, h1) => { const [x0, z] = P3(X0, Y), [x1] = P3(X1, Y); stone.p.push(x1, h0, z, x1, h1, z, x0, h1, z, x1, h0, z, x0, h1, z, x0, h0, z); for (let k = 0; k < 18; k++) stone.c.push(0.28); };
  for (const r of ON.runs) {
    const h = r.w / 2, rim = h + 2.4;
    for (let k = 0; k < r.w; k++) { // the water, a strip for every plan pixel across: dark under the west bank, a bright edge at the east one
      const d = k + 0.5 - h, e = h - Math.abs(d), l = d > 0 ? -0.62 : 0.62, p = e < 2 ? (l < 0 ? 0.95 : 0.06) : 0.5 - 0.15 * l * (1 - e / h) * 1.3, n = water.uv.length, v = (5 - d) / 10 * 0.9999;
      M(water, -0.06, r.x - h + k, r.x - h + k + 1, r.a, r.b, p * 0.8); const u0 = (r.a + 10) / 64, u1 = (r.b + 10) / 64; water.uv.push(u0, v, u1, v, u1, v, u0, v, u1, v, u0, v); if (water.uv.length !== n + 12) throw new Error('rtl/z3t: uv'); }
    for (const q of [-1, 1]) { const near = r.x + q * h, far = r.x + q * rim, lip = r.x + q * (h + 1.6), at = (a, b) => [Math.min(a, b), Math.max(a, b)];
      for (let Y = r.a; Y < r.b; Y += 4) { const [a, b] = at(near, lip); M(stone, 0.16, a, b, Y, Math.min(r.b, Y + 4), (0.36 + (K.hash2(Math.floor(near) >> 2, Y >> 2) - 0.5) * 0.05) * 3.4); }
      const [a, b] = at(lip, far); M(stone, 0.16, a, b, r.a, r.b, 0.3 * 3.4); wall(near, r.a, r.b, -0.22, 0.16, -q); wall(far, r.a, r.b, 0, 0.16, q); }
    if (r.mouth) { const X0 = r.x - rim - 3, X1 = r.x + rim + 3, Y0 = r.a - 5, Y1 = r.a + 3, top = 0.5; // in courses, like the gates
      for (let Y = Y0; Y < Y1; Y++) for (let X = Math.floor(X0); X < X1; X++) { const row = Math.floor((Y - Y0) / 4), cut = (Y - Y0) % 4 === 0 || (X + row * 4) % 8 === 0; M(stone, top, Math.max(X, X0), Math.min(X + 1, X1), Y, Y + 1, (cut ? 0.24 : 0.46) * 3); }
      wall(X0, Y0, Y1, 0, top, -1); wall(X1, Y0, Y1, 0, top, 1); face(X0, X1, Y1, -0.06, top); }
  }
  const geo = (o) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(o.c, 3)); if (o.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2)); g.computeVertexNormals(); return g; };
  const add = (g, m) => { const q = new THREE.Mesh(g, m); q.receiveShadow = true; scene.add(q); return q; }; add(geo(stone), MT.top); add(geo(water), MT.water);
  // the rock: a sheet each way, one dot of its texture a plan pixel, wet beside the water; left open where the channels lie
  for (const [Y0, Y1] of [[ON.up, 0], [170, ON.down]]) {
    const runs = ON.runs.filter((r) => r.a < Y1 && r.b > Y0), h = Y1 - Y0;
    const map = K.canvasTex(300, (x, y) => { const X = x + 0.5, Y = Y0 + y + 0.5; let p = rockTone(X, Y); for (const r of runs) { const e = Math.hypot(Math.abs(X - r.x), Math.max(0, r.a - Y, Y - r.b)) - r.w / 2; if (e > 0 && e < 5.5) p -= 0.05 * (1 - e / 5.5); } p = clamp(p * 1.2, 0.05, 1); return p <= 0.0031308 ? p * 12.92 : 1.055 * p ** (1 / 2.4) - 0.055; }, { h }); // the approved rock's tones are light, a texture's are sRGB
    map.minFilter = THREE.NearestFilter; map.generateMipmaps = false; const rock = mat(PAL.band('st'), '#7ab4e4', { map });
    const piece = (X0, X1, a, b) => { if (X1 - X0 < 1e-6 || b - a < 1e-6) return; const [x0, z0] = P3(X0, a), [x1, z1] = P3(X1, b), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([x0, 0, z0, x0, 0, z1, x1, 0, z1, x1, 0, z0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); const u = [X0 / 300, X1 / 300], v = [1 - (a - Y0) / h, 1 - (b - Y0) / h]; g.setAttribute('uv', new THREE.Float32BufferAttribute([u[0], v[0], u[0], v[1], u[1], v[1], u[1], v[0]], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); add(g, rock); };
    const rows = [...new Set([Y0, Y1, ...runs.flatMap((r) => [r.a, r.b])])].filter((y) => y >= Y0 && y <= Y1).sort((a, b) => a - b);
    for (let i = 1; i < rows.length; i++) { let X = 0; for (const r of runs.filter((q) => q.a < rows[i] && q.b > rows[i - 1]).sort((a, b) => a.x - b.x)) { piece(X, r.x - r.w / 2, rows[i - 1], rows[i]); X = r.x + r.w / 2; } piece(X, 300, rows[i - 1], rows[i]); }
  }
}
// ---- one world per shot -----------------------------------------------------------------------------------------------------
const worlds = new Map(); TK.onCase('rtl', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), anim = [], surf = buildSurface(P);
  const sm = (geo, m, shadow) => { const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; mesh.castShadow = shadow; return mesh; };
  scene.add(sm(surf.stone, MT.top, true), sm(surf.water, MT.water, false), sm(surf.pool, MT.pool, false));
  const wmesh = scene.children[1];
  runOn(scene);
  anim.push((t, m) => { MT.water.map.offset.x = m ? -(t * 8) / 64 : 0; });
  // the clock wheel in its pit: hub, four paddles, a toothed ring; a pawl beside it
  const [wx, wz] = P3(WH.x, WH.y), wheel = new THREE.Group(); wheel.position.set(wx, 0.12, wz);
  const add = (g, geo, m, x = 0, y = 0, z = 0) => { const q = K.shadowed(new THREE.Mesh(geo, m)); q.position.set(x, y, z); g.add(q); return q; };
  add(wheel, new THREE.CylinderGeometry(0.36, 0.36, 0.5, 14), MT.ir, 0, 0.25, 0);
  for (let q = 0; q < 4; q++) { const arm = new THREE.Group(); arm.rotation.y = (q * Math.PI) / 2; add(arm, new THREE.BoxGeometry(1.1, 0.32, 0.3), MT.ir, 0.65, 0.2, 0); wheel.add(arm); }
  const ringG = new THREE.CylinderGeometry(0.72, 0.72, 0.2, 16, 1, true); add(wheel, ringG, MT.ir, 0, 0.12, 0).material.side = THREE.DoubleSide;
  for (let q = 0; q < 8; q++) { const a = (q * Math.PI) / 4, tooth = add(wheel, new THREE.BoxGeometry(0.2, 0.16, 0.14), MT.ir, Math.cos(a) * 0.78, 0.14, Math.sin(a) * 0.78); tooth.rotation.y = -a; }
  scene.add(wheel);
  { const [px, pz] = P3(WH.x - 5.5, WH.y - 12.5); const pawl = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.2), MT.ir)); pawl.position.set(px, 0.55, pz); scene.add(pawl); }
  anim.push((t, m) => { wheel.rotation.y = -wheelAngle(((m ? t : 0) + TAU0) % CYC); });
  // sluice leaves: iron boards across the channels
  for (const s of SLUICES) { const [lx, lz] = P3(...s.at), hw = (s.ch === 'Clk' ? 3.2 : 4.4) / UNIT; const leaf = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(s.vert ? hw * 2 : 0.18, 0.55, s.vert ? 0.18 : hw * 2), MT.ir)); leaf.position.set(lx, 0.2, lz); scene.add(leaf); }
  // lamps: a bollard cap and a point light at each
  for (const [x, y] of LAMPS) {
    const [lx, lz] = P3(x, y); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), MT.lamp); cap.position.set(lx, 1.2, lz); scene.add(cap);
    const pl = new THREE.PointLight(0xcfe8ff, 3.6, 2.6, 1.6); pl.position.set(lx, 1.1, lz); scene.add(pl);
  }
  // floats: a lit buoy with a ring; each carries a small light while it is on the water
  const floats = [];
  for (let n = 0; n < 7; n++) {
    const g = new THREE.Group(), buoy = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.16, 10), MT.lamp), ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.04, 4, 16), MT.foam); ring.rotation.x = Math.PI / 2; ring.position.y = -0.02;
    buoy.position.y = 0.02; const pl = new THREE.PointLight(0xdff2ff, 0.7, 1.4, 1.6); g.add(buoy, ring); scene.add(g, pl); /* the lamp stays in the scene, dark when its buoy is away: a lamp that comes and goes makes three.js build every shader again (0.1 to 1.5 s) */ floats.push({ g, pl, ring });
  }
  anim.push((t, m) => {
    const tau = ((m ? t : 0) + TAU0) % CYC, list = floatsAt(tau);
    floats.forEach((f, n) => {
      const q = list[n]; f.g.visible = !!q; f.pl.intensity = q ? 0.7 : 0; if (!q) return; const [fx, fz] = P3(q.x, q.y); f.g.position.set(fx, -0.02 + 0.015 * Math.sin((m ? t : 0) * 2.2 + n), fz); f.pl.position.copy(f.g.position); f.pl.position.y += 0.4; f.ring.scale.setScalar(q.waiting && m ? 1 + 0.06 * Math.sin(t * 2.2 + n) : 1);
    });
  });
  // quartz growing from the rock: clusters on clear floor, one cold light on the larger ones. Sites sit on a plan grid (so each is the same
  // in every shot) and are kept only where the floor under them, and a ring round them, is open stone
  const qs = [];
  { const B = build(P), CELL = 22, sx = (X, Y) => toS(P, X, Y);
    const open = (X, Y) => { const [a, b] = sx(X, Y); const x = Math.round(a), y = Math.round(b); if (x < 0 || y < 0 || x >= W || y >= H) return null; const i = y * W + x; return B.cl[i] === 0 && !heightAt(X, Y, 0)[1]; };
    const spike = (g, x, z, hgt, r, tx, tz) => { const sh = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.7, r, hgt, 6), MT.quartz), tp = new THREE.Mesh(new THREE.ConeGeometry(r * 0.7, hgt * 0.32, 6), MT.quartz); sh.position.y = hgt / 2; tp.position.y = hgt * 1.16; const c = new THREE.Group(); c.add(sh, tp); for (const o of [sh, tp]) { o.castShadow = true; o.receiveShadow = true; } c.position.set(x, 0.02, z); c.rotation.set(tz, 0, tx); g.add(c); };
    const gx0 = Math.floor((P.cx - 200) / CELL), gx1 = Math.ceil((P.cx + 200) / CELL), gy0 = Math.floor((P.cy - 120) / CELL), gy1 = Math.ceil((P.cy + 120) / CELL);
    let nl = 0;
    for (let gy = gy0; gy <= gy1; gy++) for (let gx = gx0; gx <= gx1; gx++) {
      if (K.hash2(gx + 77, gy + 31) > 0.45) continue; // eased from 0.9: the drifts outshone the gates
      const X = (gx + 0.15 + 0.7 * K.hash2(gx, gy + 5)) * CELL, Y = (gy + 0.15 + 0.7 * K.hash2(gx + 9, gy)) * CELL;
      let ok = !([[4, 80, 100, 164], [184, 68, 234, 140]].some(([a, b, c, d]) => X > a && X < c && Y > b && Y < d)); for (const [dx, dy] of [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]]) { if (open(X + dx, Y + dy) !== true) { ok = false; break; } }
      if (!ok) continue;
      const [cx, cz] = P3(X, Y), g = new THREE.Group(), n = 4 + Math.floor(K.hash2(gx, gy + 40) * 4);
      for (let k = 0; k < n; k++) { const a = K.hash2(k, gx * 3 + gy) * 6.28, d = k ? 0.4 + K.hash2(k + 3, gy) * 0.5 : 0, big = k === 0 ? 1.4 : 1; spike(g, Math.cos(a) * d, Math.sin(a) * d, (1.0 + K.hash2(k + 1, gx) * 0.9) * big, (0.24 + K.hash2(k, gy + 2) * 0.1) * big, Math.cos(a) * (0.12 + K.hash2(k, 8) * 0.22) * (k ? 1 : 0.3), Math.sin(a) * (0.12 + K.hash2(k, 9) * 0.22) * (k ? 1 : 0.3)); }
      g.position.set(cx, 0, cz); scene.add(g); const q = { X, Y, g, pl: null }; qs.push(q);
      if (n >= 5 && nl < 8) { const pl = new THREE.PointLight(0x7aa8ff, 2, 3, 1.6); pl.position.set(cx, 1.2, cz); scene.add(pl); q.pl = pl; nl++; }
    } }
  // the title: only the current variant shows; a variant that needs open floor hides the quartz clusters under it
  const titles = buildTitles(scene);
  anim.push(() => {
    const cur = window.SP_TITLE?.['rtl'] ?? TITLE_REC;
    if (!titles[cur]) throw new Error('rtl/z3t: no title variant ' + cur);
    for (const [id, g] of Object.entries(titles)) g.visible = id === cur;
    const hide = titles[cur].userData.qHide ?? [];
    for (const q of qs) { const off = hide.some(([a, b, c, d]) => q.X > a && q.X < c && q.Y > b && q.Y < d); q.g.visible = !off; if (q.pl) q.pl.intensity = off ? 0 : 2; }
  });
  // the key: faint, from the upper left, throwing the gate blocks' shadows toward the lower right
  K.sun(scene, { toSun: [-0.55, 0.62, 0.55], colour: 0xbcd8f4, intensity: 1.1, centre: [0, 0, 0], size: 17, depth: 40, mapSize: 2048, bias: -0.0006, normalBias: 0.01 });
  scene.add(new THREE.HemisphereLight(0x8cb4e0, 0x10264a, 0.55));
  // the camera: straight down through a long lens
  const D = 45 / P.k, cam = new THREE.PerspectiveCamera(), [cxp, czp] = P3(P.cx, P.cy);
  cam.fov = (2 * Math.atan(8.5 / 45) * 180) / Math.PI; cam.aspect = 300 / 170; cam.near = 5; cam.far = 120; cam.setViewOffset(300, 170, 0, 0, 300, 170); /* the whole picture: the game slides it down (SP_DOWN) */
  cam.position.set(cxp, D, czp); cam.up.set(0, 0, -1); cam.lookAt(cxp, 0, czp); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const w = { scene, cam, update: (t, m) => { for (const a of anim) a(t, m); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p), on = fl.motion !== false;
  w.update(on ? t : 0, on);
  if (window.SP_MODE === 'props') window.P3.furnish('rtl/z3t', w.scene, w.cam, t, { K, PAL, R: CRIT_R }); // window.: P3 is this scene's plan mapper
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.1, grain: 0.015, edge: 0.4, crease: 0.15, ao: 0.35 });
}
const ko = (P, X0, Y0, X1, Y1) => { const [a, b] = toS(P, X0, Y0), [c, d] = toS(P, X1, Y1), x0 = Math.max(0, Math.floor(a)), y0 = Math.max(0, Math.floor(b)), x1 = Math.min(W, Math.ceil(c)), y1 = Math.min(H, Math.ceil(d)); return x1 > x0 && y1 > y0 ? [{ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }] : []; };
const ZT = [
  { id: 'ZQ1', name: 'Rock, not flagstones', area: 'texture', refs: ['r8', 'r4'], seen: 'The brick plate (r8) is dense: a joint every few pixels. Piranesi\u2019s Pier with a Lamp (r4) lets big plain masses of stone stand quiet around one lit thing.', rule: 'The open floor is a few broad beds of rough rock, each a little lighter or darker, not a grid of flags; the gates and channels are what the eye reads.', apply: 'rockTone(): diagonal beds with a shadow lip, a mottle and one crack replace the flagstone joints.' },
  { id: 'ZQ2', name: 'Quartz grows on the clear stone', area: 'form', refs: ['r6', 'r3'], seen: 'The rope memory (r6) is small bright things threaded on a dark frame; the Giant Wheel (r3) puts a few pale shapes against deep dark.', rule: 'Crystals stand only where the floor is open, in clusters of a tall main point and leaning shorter ones, never on a block or in water.', apply: 'Clusters on a 17 px plan grid kept where nine floor samples are open stone; emissive quartz with facets.' },
  { id: 'ZQ3', name: 'The crystals are lights', area: 'light', refs: ['r4', 'r10'], seen: 'The lamp in the Pier (r4) is the only warm-white thing and everything near it is lit by it.', rule: 'The larger clusters carry a short-range cold light so the rock around them shows its beds; the bollard lamps stay the main pools.', apply: 'Up to seven blue point lights of 2.2 m reach at the biggest clusters.' },
];
SCENES['rtl/z3t'] = {
  title: 'RTL Z: the gates on a rough rock face with quartz (three.js)',
  name: 'Gates on the rock face, Z (three.js)',
  card: 'Z hybridises C3T and Y3T: C3T\u2019s sluice plan (stone AND, OR and NOT blocks, channels, bollard lamps, floats, the stepping clock wheel) lies on Y3T\u2019s kind of ground, a rough rock face seen head on: broad diagonal beds, a shadow lip under each, one crack, no flag joints, so the floor is sparser than C3T\u2019s; and faceted quartz clusters grow from the clear stone, the larger ones each a small cold light. The gate blocks, wheel and water are as in C3T. Titles were added in round 15 (titles); the recommended one is shown by default.',
  titleCase: true,
  titles: [
    { id: 'T1', name: 'Carved in the rock', how: 'Round 17: the name cut in the game\'s own letters into a pale dressed tablet set in the rock above the top channel, two lines of dark grooves with a lit lower edge and a cut joint round the tablet, lit evenly by a small lamp on a post at each end, like an inscription cut into a dam wall.', rec: true, why: 'It is made of the place itself, sits in open stone away from the gates and the props, and the finer letters now read cleanly as a heading at the top of the plan.' },
    { id: 'T2', name: 'Cast iron plate', how: 'Round 17: a cast iron nameplate laid on the floor inside the long channel\u2019s loop, raised pale letters in the game\u2019s own face in a rimmed frame, like a weir maker\u2019s plate.' },
    { id: 'T3', name: 'Quartz letters', how: 'Round 17: the name grown in quartz in the game\u2019s own letters on the open floor inside the loop, with one cold light over it, like the crystal clusters around it.' },
    { id: 'T4', name: 'Stencilled on the floor', how: 'Round 17: pale paint stencilled in capitals of the game\u2019s own face in one line on the stone below the long channel, the way a dock or a plant floor is marked.' },
  ],
  layer: 'rtl', mode: 'blueprint', customPal: null,
  s2: base.s2,
  ramps: base.ramps,
  takes: [...base.takes.map((t) => ({ ...t, id: 'Z' + t.id })), ...ZT],
  thumbs: base.thumbs,
  pick: base.pick,
  pickWhy: 'Same as C3D, so the two renderers can be compared shot for shot.',
  landed: {
    ZQ1: 'yes: broad diagonal beds with dark lips and a crack read as a rock face seen head on; the flag joints are gone, so the open floor is quieter than C3T and the channels and gates carry the picture.',
    ZQ2: 'partly: tall pale quartz clusters stand on clear stone beside the lamps, none on a block, in water or on the prop slabs; drifts of clusters, some 10-15 px across, fill the open floor including the middle.',
    ZQ3: 'partly: each larger cluster throws a cold halo that lifts the bed lines near it, but the bollard lamps still make the stronger pools.',
    ZP1: 'yes: straight-down plan, channels as ribbons and gates as flat outlines, no horizon and no vanishing point.',
    ZP2: 'yes: a D-shaped AND block, a shield-shaped OR block and a triangle with a bubble for NOT, channels running under them.',
    ZP3: 'partly: a sluice leaf with two posts and a lit float waiting sit on every input, but the leaves are small at 75 px.',
    ZP4: 'yes: a round chamber with a four-paddle toothed wheel steps a quarter turn into a square basin holding a lit float.',
    ZP5: 'yes: ten bollard lamps with short pools at the junctions, the floor falling dark between them.',
    ZP6: 'partly: dark water inside a pale coping with a lit edge and sliding dashes; reads as channels, the dashes are faint.',
    ZP7: 'yes: square flagstones with joints and darker flags, coursed gate blocks, damp stone beside the water.',
    ZP8: 'yes: stone on the dark blues, water darkest with pale dashes, floats, lamp caps and lit edges on the pale blue.',
    ZP9: 'yes: floats wait at the gates, the wheel steps once per 40 s round and the latched float stays in the basin.'
  },
  render(F, fl, P0) {
    const P = shot(P0);
    const keepOut = [...ko(P, WH.x - 19, WH.y - 19, WH.x + 19, WH.y + 19), ...ko(P, BASIN.x0 - 2, BASIN.y0 - 2, BASIN.x1 + 2, BASIN.y1 + 2)];
    return { L: { amb: 0.3, key: { dir: [0, 1, 0], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, keepOut, notes: [] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
