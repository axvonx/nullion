// landauer/z4-3t: Z3T with the digit landing on the bright disk (the rings), not in the shadow, and a small splash of a few ripples flattened in the disk's plane. landauer/z3t was: the c3d black hole rebuilt in three.js (three/kit.js). The hole's light is c3d's own bent-ray lens map
// (the same Schwarzschild photon orbits, shared through SCENES['landauer/x3d'].lib), uploaded as float textures and
// drawn on the GPU as one sheet of pixel quads behind everything: the disk turns there per frame (Kepler, inner faster).
// In front of it, real meshes lit by the disk itself (point lights at its beamed left, its dim right and its front):
// the anchor chain from the ship far above, stud links alternating face-on and edge-on, stretched near the disk; the
// trench lip in the near corners with silt and a few stones that throw shadows away from the hole; debris falling in;
// the lone bit and its heat rings. Four abyss colours, calm surfaces. Needs `T3`.
{
const K = T3, { THREE, V, mat } = K;
const K0 = '#03040a', K1 = '#101c40', K2 = '#4ca8d6', K3 = '#e6f8ff';
const H0 = '#fff0c8', H1 = '#ffc260', H2 = '#f2922a', H3 = '#dc5a1a', H4 = '#a82a12', H5 = '#6a1410', H6 = '#2e0c14'; // the disk's heat (abyss-hot)
const R = { void: [K0, K0, K1, K2], disk: [K0, H6, H5, H4, H3, H2, H1, H0], ring: [H2, H1, H0, H0], iron: [K0, K1, H5, H2], silt: [K0, K1, H5, H3], rock: [K0, H6, H5, H4, H3, H2], lamp: [H3, H2, H1, H0], bit: [K1, K2, K3], kt: [K0, K1, K2], critter: [K0, '#1c3468', '#2d5a94', K2, '#8cd0ea', K3] }; // critter: the Maxwell demons' own band (props page only; nothing in the set piece uses it)
const BANDS = ['void', 'disk', 'iron', 'silt', 'rock', 'lamp', 'bit', 'kt', 'critter'].map((n) => ({ name: n, ramps: [R[n]], cool: false }));
let PAL = null;
const lib = () => { const L = SCENES['landauer/x3d']?.lib; if (!L) throw new Error('landauer/z3t needs landauer/x3d (its lens map and layout)'); return L; };
const glslRamp = (name, k) => `vec3 ${name}(float p) { p = clamp(p, 0.0, 1.0) * ${(k.length - 1).toFixed(1)}; ` +
  k.slice(0, -1).map((h, i) => `if (p <= ${(i + 1).toFixed(1)}) return mix(${vec(h)}, ${vec(k[i + 1])}, p - ${i.toFixed(1)});`).join(' ') + ` return ${vec(k[k.length - 1])}; }`;
function vec(h) { const c = K.hx(h).map((v) => (v / 255).toFixed(4)); return `vec3(${c.join(', ')})`; }
const LIN = 'vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }';
// ---- the hole: c3d's lens map on a sheet of pixel quads at the hole's depth ------------------------------------------------
function holeSheet(G, c, L) {
  const NP = 300 * 170, A = new Float32Array(NP * 4), B = new Float32Array(NP * 4);
  for (let i = 0; i < NP; i++) {
    for (let k = 0; k < 3; k++) {
      const r = k < c.nh[i] ? c.hr[i * 3 + k] * (c.ho[i * 3 + k] ? -1 : 1) : 0, a = k < c.nh[i] ? c.ha[i * 3 + k] : 0;
      if (k < 2) { A[i * 4 + k * 2] = r; A[i * 4 + k * 2 + 1] = a; } else { B[i * 4] = r; B[i * 4 + 1] = a; }
    }
    B[i * 4 + 2] = c.ring[i]; B[i * 4 + 3] = c.cap[i] ? -1 : c.bg[i];
  }
  const tex = (d) => { const t = new THREE.DataTexture(d, 300, 170, THREE.RGBAFormat, THREE.FloatType); t.magFilter = t.minFilter = THREE.NearestFilter; t.needsUpdate = true; return t; };
  const pat = new Float32Array(L.NR * L.NA * 4);
  for (let i = 0; i < L.NR * L.NA; i++) { pat[i * 4] = L.PAT[i]; pat[i * 4 + 1] = L.PATF[i]; }
  const tp = new THREE.DataTexture(pat, L.NA, L.NR, THREE.RGBAFormat, THREE.FloatType); tp.magFilter = tp.minFilter = THREE.NearestFilter; tp.wrapS = THREE.RepeatWrapping; tp.needsUpdate = true;
  // quads for every pixel the hole touches (disk, ring, shadow); the rest of the frame is the water behind
  const Z = L.D + 8, pos = [], pix = [], idx = [];
  for (let py = 0; py < 170; py++) for (let px = 0; px < 300; px++) {
    const i = py * 300 + px; if (!(c.nh[i] || c.cap[i] || c.ring[i] > 0.05)) continue;
    const n = pos.length / 3;
    for (const [dx, dy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { pos.push(((px + dx - G.cx) / G.f) * Z, ((G.cy - (py + dy)) / G.f) * Z, -Z); pix.push(px, py); }
    idx.push(n, n + 2, n + 1, n, n + 3, n + 2);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('pix', new THREE.Float32BufferAttribute(pix, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { tA: { value: tex(A) }, tB: { value: tex(B) }, tP: { value: tp }, ph: { value: 0 }, lit: { value: 1 }, txt: { value: 1 }, cx: { value: G.cx }, cy: { value: G.cy }, R0: { value: G.R }, ce: { value: G.ce }, rc: { value: G.cr }, rs: { value: G.sr } },
    vertexShader: 'attribute vec2 pix; varying vec2 vPix; void main() { vPix = pix; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tA, tB, tP; uniform float ph, lit, txt, cx, cy, R0, ce, rc, rs; varying vec2 vPix;
      ${glslRamp('rDisk', R.disk)} ${glslRamp('rRing', R.ring)} ${glslRamp('rVoid', R.void)} ${LIN}
      const float RIN = ${lib().RIN.toFixed(4)}, ROUT = ${lib().ROUT.toFixed(4)}, TAU = 6.2831853;
      float acc = 0.0, tr = 1.0;
      void hit(float rs, float a, float k) {
        if (rs == 0.0) return;
        float r = abs(rs), u = clamp((r - RIN) / (ROUT - RIN), 0.0, 0.999), aa = a + ph * pow(RIN / r, 1.5);
        vec4 p = texture2D(tP, vec2(fract(aa / TAU), (floor(u * ${lib().NR}.0) + 0.5) / ${lib().NR}.0));
        float d = txt > 0.5 ? p.r : p.g;
        float em = lit > 0.5 ? d * pow(RIN / r, 1.25) * (0.7 - 0.3 * cos(a) * ce) * (rs < 0.0 ? 0.8 : 1.0) * (k > 0.5 ? 0.85 : 1.0) : d * 0.45;
        acc += tr * em; tr *= 1.0 - 0.9 * d;
      }
      void main() {
        vec2 uv = (floor(vPix) + 0.5) / vec2(300.0, 170.0);
        vec4 A = texture2D(tA, uv), B = texture2D(tB, uv);
        hit(A.x, A.y, 0.0); hit(A.z, A.w, 1.0); hit(B.x, B.y, 2.0);
        float sx = -((vPix.x + 0.5 - cx) * rc - (vPix.y + 0.5 - cy) * rs) / R0;
        float ring = lit > 0.5 ? B.z * tr * (1.0 - ce * (1.0 - pow(clamp(sx + 0.75, 0.0, 1.0), 1.5))) : 0.0;
        vec3 c;
        if (acc > 0.02 || ring > 0.05) {
          float g = min(1.0, 0.1 + acc * (lit > 0.5 ? 1.45 : 1.0));
          c = rDisk(g);
          if (ring > 0.3) { float gr = 0.2 + ring * 0.75; if (gr > g) c = rRing(gr); }
        } else if (B.w < 0.0) c = rDisk(0.0);
        else c = rVoid(lit > 0.5 ? 0.07 + B.w * 0.26 : 0.07);
        gl_FragColor = vec4(lin(c), 1.0);
      }`,
  });
  m.userData.band = PAL.band('disk');
  m.userData.onFlags = (fl) => { m.uniforms.lit.value = fl.light === false ? 0 : 1; m.uniforms.txt.value = fl.tex === false ? 0 : 1; };
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false;
  return { mesh, m };
}
// ---- the water behind: a dark dome, the faint light from far above at the top ----------------------------------------
function waterDome(G) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { lit: { value: 1 } },
    vertexShader: 'varying vec3 vD; void main() { vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform float lit; varying vec3 vD; ${glslRamp('rVoid', R.void)} ${LIN}
      void main() { float t = clamp((normalize(vD).y + 0.16) / 0.42, 0.0, 1.0); gl_FragColor = vec4(lin(rVoid(lit > 0.5 ? 0.07 + t * 0.26 : 0.07)), 1.0); }`,
  });
  m.userData.band = 0; m.userData.onFlags = (fl) => { m.uniforms.lit.value = fl.light === false ? 0 : 1; };
  const d = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 12), m); d.frustumCulled = false; d.renderOrder = -1; return d;
}
// bedded rock: horizontal layers of unequal thickness, each its own tone, a darker joint line between, bent a little by noise
const strata = (seed) => K.canvasTex(64, (x, y) => {
  const v = y / 64 + (K.tnoise(x / 10, y / 22, 6) - 0.5) * 0.06, b = Math.floor(v * 9), f = v * 9 - b;
  return 0.58 + 0.42 * K.hash2(b + seed * 17, seed) - (f < 0.1 ? 0.28 : 0) + (K.hash2(x, y + seed) - 0.5) * 0.06;
});
// ---- the shaft: two raw rock faces going up either side of the hole, a lit level (a notch and a lamp) every few metres ----------
function shaftWalls(MT, P, L) {
  const G = new THREE.Group(), nz = 64, ny = 150, z0 = 12, z1 = 64, y0 = -L.HS - 2, y1 = 62, gap = P.walls;
  for (const sg of [-1, 1]) {
    const pos = [], uv = [], col = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nz; i++) {
      const z = z0 + ((z1 - z0) * i) / nz, y = y0 + ((y1 - y0) * j) / ny;
      const bed = Math.floor((y + 40) / 1.9), ledge = (K.hash2(bed + sg * 5, 3) - 0.5) * 0.9 + (K.vnoise(y * 0.12, z * 0.1 + sg) - 0.5) * 2.4;
      pos.push(sg * (gap + 0.1 * (z - 20) + ledge), y, -z); uv.push(z / 7, y / 9); { const f = Math.max(0.06, Math.min(1, 1 - (y + 3) / 34)) ** 1.9; col.push(f, f, f); }
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nz; i++) { const a = j * (nz + 1) + i; idx.push(a, a + 1, a + nz + 1, a + 1, a + nz + 2, a + nz + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, MT.wall); m.receiveShadow = true; G.add(m);
  }
  // the levels: a dark opening in the face and a work lamp beside it
  for (let k = 0; k < 14; k++) {
    const y = 1.5 + k * 3.7, sg = k % 2 ? 1 : -1, z = 25 + (k % 3) * 4.5, bed = Math.floor((y + 40) / 1.9), ledge = (K.hash2(bed + sg * 5, 3) - 0.5) * 0.9 + (K.vnoise(y * 0.12, z * 0.1 + sg) - 0.5) * 2.4, wx = sg * (gap + 0.1 * (z - 20) + ledge);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 4.2), MT.black); door.position.copy(V(wx - sg * 0.02, y + 1.8, z)); G.add(door);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), MT.lamp); lamp.position.copy(V(wx - sg * 0.7, y + 4.4, z - 3.2)); G.add(lamp);
    const pt = new THREE.PointLight(0xffb060, 1.4, 9, 1.4); pt.position.copy(V(wx - sg * 1.5, y + 2.4, z - 2)); if (k < 5) G.add(pt);
  }
  // abstraction: the strata carry glowing traces, vertical runs that step sideways at each level (a board's routing in the rock)
  for (let k = 0; k < 9; k++) {
    const sg = k % 2 ? 1 : -1, z = 20 + K.hash2(k, 4) * 30; let y = -L.HS + 1 + k * 0.9, tz = z;
    for (let n = 0; n < 16; n++) {
      const len = 3 + K.hash2(k, n) * 5, bed = Math.floor((y + 40) / 1.9), ledge = (K.hash2(bed + sg * 5, 3) - 0.5) * 0.9 + (K.vnoise(y * 0.12, tz * 0.1 + sg) - 0.5) * 2.4;
      const wx = sg * (gap + 0.1 * (tz - 20) + ledge) - sg * 0.12;
      const tr = new THREE.Mesh(new THREE.BoxGeometry(0.16, len, 0.16), MT.lamp); tr.position.copy(V(wx, y + len / 2, tz)); G.add(tr);
      const dz = (K.hash2(n, k + 9) - 0.5) * 6; tz = Math.max(14, Math.min(60, tz + dz)); y += len;
      if (y > 55) break;
    }
  }
  return G;
}
// ---- the trench lip: c3d's silt surface out to its lip, then a drop into the dark --------------------------------------
function trenchLip(MT, L) {
  const nx = 320, nz = 176, x0 = -20, x1 = 20, z0 = 15, z1 = 37, pos = [], idx = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + ((x1 - x0) * i) / nx, z = z0 + ((z1 - z0) * j) / nz, inside = z <= L.lipZ(x);
    pos.push(x, inside ? -L.HS + L.siltH(x, z) : -L.HS - 60, -z);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); K.worldUV(g, 2, 2);
  const G = new THREE.Group(); G.add(K.shadowed(new THREE.Mesh(g, MT.silt)));
  return G;
}
// ---- titles (round 15): the layer's name in the scene, each variant its own group, the current one shown per frame ------
const TITLE = 'Landauer limit', TREC = 'T1';
// the text as a 1-bit pixel grid: drawn with a page font, thresholded (one cell = one glyph pixel)
function glyphGrid(text, font, size) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); g.font = `${size}px ${font}`;
  const w = Math.ceil(g.measureText(text).width) + 4, h = Math.ceil(size * 1.6); c.width = w; c.height = h;
  g.font = `${size}px ${font}`; g.textBaseline = 'top'; g.fillStyle = '#fff'; g.fillText(text, 2, 2);
  const d = g.getImageData(0, 0, w, h).data, cells = [];
  let x0 = w, x1 = -1, y0 = h, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 127) { cells.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (!cells.length) throw new Error(`landauer titles: font ${font} drew nothing for "${text}"`);
  return { cells: cells.map(([x, y]) => [x - x0, y - y0]), w: x1 - x0 + 1, h: y1 - y0 + 1 };
}
// a 5x7 dot-matrix face (an instrument display's, or a lamp board's): one cell per lamp or segment
const DOT5 = { L: '10000100001000010000100001000011111', A: '01110100011000111111100011000110001', N: '10001110011010110011100011000110001', D: '11110100011000110001100011000111110',
  U: '10001100011000110001100011000101110', E: '11111100001000011110100001000011111', R: '11110100011000111110101001001010001', I: '01110001000010000100001000010001110',
  M: '10001110111010110101100011000110001', T: '11111001000010000100001000010000100', ' ': '0'.repeat(35) };
function dotGrid(text) {
  const cells = []; let x = 0;
  for (const ch of text) { const g = DOT5[ch]; if (!g) throw new Error(`landauer titles: no dot-matrix glyph for "${ch}"`); for (let i = 0; i < 35; i++) if (g[i] === '1') cells.push([x + (i % 5), Math.floor(i / 5)]); x += ch === ' ' ? 4 : 6; }
  return { cells, w: x - 1, h: 7 };
}
// letters as boxes, snapped to the screen: each glyph cell is `k` screen pixels, the block centred on screen x `sx`
// with its top at screen y `sy`, front face at depth z0, `d` deep (so the letters stay crisp after the pixel snap)
// a kit mask (TK) as a grid; and the ring of cells round a grid's letters (a cut channel)
const kitGrid = (m) => { const cells = []; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) cells.push([x, y]); return { cells, w: m.w, h: m.h }; };
function ringGrid(gr) {
  const on = new Set(gr.cells.map(([x, y]) => x + ',' + y)), out = [];
  for (let y = -1; y <= gr.h; y++) for (let x = -1; x <= gr.w; x++) if (!on.has(x + ',' + y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => on.has(x + a + ',' + (y + b)))) out.push([x, y]);
  return { cells: out, w: gr.w, h: gr.h };
}
function letterBoxes(G, grid, mt, sx, sy, z0, k, d) {
  const b = K.boxes(mt), u = z0 / G.f, l = Math.round(sx - (grid.w * k) / 2), t = Math.round(sy);
  for (const [x, y] of grid.cells) { const x0 = (l + x * k - G.cx) * u, y0 = (G.cy - (t + y * k)) * u; b.add(x0, x0 + k * u, y0 - k * u, y0, z0, z0 + d); }
  const m = b.build(); m.castShadow = false; return m;
}
function titleGroups(G, L, MT) {
  const out = {}, fz = G.f, HS = L.HS, onePx = (z) => z / fz, wAt = (sx, sy, z) => [((sx - G.cx) * z) / fz, ((G.cy - sy) * z) / fz];
  // T1: a long dressed kerbstone set on the trench lip below the hole, the name cut into it and glowing with the disk's heat.
  // Round 17: the game's own title face at one screen pixel per glyph pixel, each letter in a dark cut channel, and the
  // glow strong enough to light the stone's face round the letters, so they sit in the stone
  { const T = new THREE.Group(), z = 17.4, p = onePx(z), gr = kitGrid(TK.mask(TK.cased('landauer', TITLE, 'upper'), { font: 'nullion' })), s = p;
    const [, top] = wAt(150, 149, z), W = gr.w * s + 16 * p, bot = -HS - 0.4;
    const st = new THREE.Mesh(new THREE.BoxGeometry(W, top - bot, 0.9), MT.stone); st.position.copy(V(0, (top + bot) / 2, z + 0.45)); K.shadowed(st); T.add(st);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(W - 2 * p, 2 * p, 0.86), MT.stone); cap.position.copy(V(0, top + p, z + 0.45)); K.shadowed(cap); T.add(cap);
    T.add(letterBoxes(G, ringGrid(gr), MT.cut, 150, 153, z - 0.005, 1, 0.01));
    T.add(letterBoxes(G, gr, MT.ember, 150, 153, z - 0.02, 1, 0.03));
    { const gl = new THREE.PointLight(0xff7a30, 2.6, 5, 1.4); gl.position.copy(V(0, top - 7 * p, z - 0.6)); T.add(gl); } // the letters' own glow on the stone
    out.T1 = T; }
  // T2 and T3 spell the name in DOT5, a hand-made dot-matrix face that has only capitals: they keep capitals in any case
  // T2: an iron board lowered from the ship on two cables, hanging in the water above the hole, its name in work lamps
  { const T = new THREE.Group(), z = 30, p = onePx(z), gr = dotGrid(TITLE.toUpperCase()), s = p;
    const [, top] = wAt(150, 2, z), Wb = gr.w * s + 8 * p, Hb = gr.h * s + 6 * p;
    const bd = new THREE.Mesh(new THREE.BoxGeometry(Wb, Hb, 0.08), MT.iron); bd.position.copy(V(0, top - Hb / 2, z + 0.05)); T.add(bd);
    for (const sx of [-1, 1]) { const cb = new THREE.Mesh(new THREE.BoxGeometry(1.1 * p, 12, 1.1 * p), MT.cable); cb.position.copy(V(sx * (Wb / 2 - 3 * p), top + 6, z + 0.05)); T.add(cb); }
    T.add(letterBoxes(G, gr, MT.lamp, 150, 5, z - 0.02, 1, 0.04));
    { const gl = new THREE.PointLight(0xffb060, 1.2, 4, 1.5); gl.position.copy(V(0, top - Hb / 2, z - 0.7)); T.add(gl); } // the lamps light their board
    out.T2 = T; }
  // T3: a deep-sea lander set down on the lip at the right, its instrument readout showing the name in the bit's blue
  { const T = new THREE.Group(), z = 18.6, p = onePx(z), gr = dotGrid(TITLE.toUpperCase()), s = p;
    const sxc = 248, [cx, top] = wAt(sxc, 141, z), Wp = gr.w * s + 6 * p, Hp = gr.h * s + 5 * p, ground = -HS + L.siltH(cx, z);
    const pnl = new THREE.Mesh(new THREE.BoxGeometry(Wp, Hp, 0.12), MT.screen); pnl.position.copy(V(cx, top - Hp / 2, z + 0.06)); T.add(pnl);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(Wp + 2 * p, Hp + 2 * p, 0.3), MT.iron); rim.position.copy(V(cx, top - Hp / 2, z + 0.2)); K.shadowed(rim); T.add(rim);
    const legTop = top - Hp - p;
    for (const [dx, dz] of [[-0.42, 0.1], [0.42, 0.1], [0, 0.9]]) {
      const a = V(cx + dx * Wp * 0.5, legTop, z + 0.3), b = V(cx + dx * Wp * 0.85, ground, z + 0.3 + dz), len = a.distanceTo(b);
      const lg = new THREE.Mesh(new THREE.BoxGeometry(0.05, len, 0.05), MT.iron); lg.position.copy(a.clone().add(b).multiplyScalar(0.5)); lg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize()); K.shadowed(lg); T.add(lg);
    }
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), MT.brass); fl.position.copy(V(cx + Wp * 0.36, top + 0.14, z + 0.3)); K.shadowed(fl); T.add(fl);
    T.add(letterBoxes(G, gr, MT.glyph, sxc, 144, z - 0.02, 1, 0.03));
    { const gl = new THREE.PointLight(0x60b0e0, 1.4, 3.5, 1.4); gl.position.copy(V(cx, top - Hp - 0.25, z - 0.5)); T.add(gl); } // the readout's light on the legs and silt
    out.T3 = T; }
  return out;
}
// ---- one world per shot ----------------------------------------------------------------------------------------------
const worlds = new Map();
TK.onCase('landauer', () => worlds.clear());
function world(P) {
  const L = lib();
  PAL ??= K.palette(BANDS, { mode: 'abyss-hot' });
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const c = L.build(P), G = c.G, scene = new THREE.Scene(), anim = [];
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const MT = {
    silt: M('rock', '#d8d0c8', { map: K.canvasTex(64, (x, y) => 0.82 + 0.1 * Math.sin(y * 0.55 + K.tnoise(x / 12, y / 9, 7) * 5) + (K.tnoise(x / 9, y / 5, 7) - 0.5) * 0.14 + (K.hash2(x >> 1, y >> 1) > 0.93 ? -0.16 : 0) + (K.hash2(x >> 2, y >> 3) > 0.97 ? 0.14 : 0)) }),
    stone: M('rock', '#c8c0b8', { map: strata(7) }), iron: M('iron', '#cfd6dc'),
    bit: M('bit', K3, { emissive: K3 }), head: M('disk', H0, { emissive: H0 }), tail: M('disk', H3, { emissive: H3 }),
    wall: M('rock', '#c8c0b8', { map: strata(3), side: THREE.DoubleSide }), black: M('void', '#000000'), lamp: M('lamp', '#000000', { emissive: H1, flat: H1 }),
    crys: M('bit', '#8fb8d8', { emissive: K2 }), crysIn: M('bit', '#000000', { emissive: K3 }), brass: M('lamp', '#d8a860'),
    pool: M('lamp', '#000000', { emissive: H3, flat: H3 }), splash: M('lamp', '#000000', { emissive: H3, flat: H3 }), kt: M('kt', '#000000', { emissive: K2 }), kt2: M('kt', '#000000', { emissive: K2 }),
    ember: M('lamp', '#000000', { emissive: H2, flat: H2 }), cut: M('void', '#000000', { emissive: K0, flat: K0 }), screen: M('kt', '#000000', { emissive: K1, flat: K1 }), glyph: M('bit', '#000000', { emissive: K3, flat: K3 }), cable: M('iron', '#000000', { emissive: H5, flat: H5 }),
  };
  MT.wall.vertexColors = true; { const v = MT.wall.clone(); v.map = null; v.userData = { band: MT.wall.userData.band }; MT.wall.userData.variants = { untex: v }; }
  const sheet = holeSheet(G, c, L); scene.add(sheet.mesh);
  anim.push((t) => { sheet.m.uniforms.ph.value = L.SPIN * t; });
  scene.add(waterDome(G));
  if (P.walls) scene.add(shaftWalls(MT, P, L));
  // the disk lights the world: its beamed left (the key), its dim right, its front
  const pl = (q, i, sh) => { const l = new THREE.PointLight(0xffb070, i, 0, 1); l.position.copy(V(...q)); if (sh) { l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.002; } scene.add(l); };
  pl(G.onDisk(4.6, Math.PI, 0.2), 26, true); pl(G.onDisk(4.6, 0, 0.2), 7, false); pl(G.onDisk(5.5, Math.PI / 2, 0.2), 9, false);
  { const NS = 160, sn = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MT.bit, NS), o2 = new THREE.Object3D(), rs = K.rng(5);
    for (let i = 0; i < NS; i++) { const z = 14 + rs() * 40, x = (rs() - 0.5) * z * 1.1, y = (rs() - 0.2) * z * 0.55; o2.position.copy(V(x, y, z)); o2.scale.setScalar((0.5 * z) / G.f); o2.updateMatrix(); sn.setMatrixAt(i, o2.matrix); }
    scene.add(sn); }
  scene.add(new THREE.HemisphereLight(0x2a5c9a, 0x1a0c10, 0.38));
  // the anchor chain: instanced stud links, face-on and edge-on in turn, stretched by the tides near the disk
  const NLK = 140, linkG = new THREE.TorusGeometry(0.16, 0.055, 6, 14), studG = new THREE.BoxGeometry(0.24, 0.05, 0.05);
  const links = new THREE.InstancedMesh(linkG, MT.iron, NLK), studs = new THREE.InstancedMesh(studG, MT.iron, NLK);
  links.castShadow = studs.castShadow = true; scene.add(links, studs);
  const o = new THREE.Object3D(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
  anim.push((t, m) => {
    const ch = P.chain === 0 ? { links: [] } : L.chainLinks(G, t, m, P);
    for (let k = 0; k < NLK; k++) {
      const l = ch.links[k];
      if (!l || l.s - l.L * l.gg < -0.05) { links.setMatrixAt(k, zero); studs.setMatrixAt(k, zero); continue; }
      o.position.copy(V(l.wx, l.wy, l.wz)); o.rotation.set(0, l.face ? 0 : Math.PI / 2, 0);
      const sx = 1 / Math.sqrt(l.gg); o.scale.set(sx, (l.L * l.gg * 1.18) / 0.42, sx); o.updateMatrix(); links.setMatrixAt(k, o.matrix);
      o.scale.set(sx, 1, sx); o.updateMatrix(); studs.setMatrixAt(k, o.matrix);
    }
    links.instanceMatrix.needsUpdate = studs.instanceMatrix.needsUpdate = true;
  });
  // the lone bit (the game's cycle) and its rings of heat, at the hole's depth, right of the lane
  const bx = P.bx ?? 216, by = P.by ?? 24, kz = L.D / G.f, at = (sx, sy) => V((sx - G.cx) * kz, (G.cy - sy) * kz, L.D);
  const zero0 = new THREE.Mesh(new THREE.TorusGeometry(1, 0.3, 6, 18), MT.bit); zero0.position.copy(at(bx, by));
  const one = new THREE.Group(); for (const [x0, y0, w, h] of [[-0.9, -4, 1.8, 8], [-2.8, 3, 5.6, 1.4], [-2.6, -3.6, 1.8, 1.2]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w * kz, h * kz, 0.6 * kz), MT.bit); b.position.set((x0 + w / 2) * kz, -(y0 + h / 2) * kz, 0); one.add(b); } one.position.copy(at(bx, by));
  scene.add(zero0, one);
  const bitOn = P.bit !== 0, rr = G.R,
    // where the digit lands: on the disk's near right, between its inner and outer edge; the splash lies in the disk's plane
    LQ = G.onDisk(2.3 * L.BC, 0.5), [lx, ly] = G.proj(LQ), s0 = G.proj([LQ[0], LQ[1], LQ[2]]),
    pX = G.proj([LQ[0] + L.BC * G.X[0], LQ[1] + L.BC * G.X[1], LQ[2] + L.BC * G.X[2]]), pF = G.proj([LQ[0] + L.BC * G.FR[0], LQ[1] + L.BC * G.FR[1], LQ[2] + L.BC * G.FR[2]]),
    vxp = [pX[0] - s0[0], pX[1] - s0[1]], vyp = [pF[0] - s0[0], pF[1] - s0[1]], axX = Math.hypot(vxp[0], vxp[1]) / L.BC, flat = Math.min(1, Math.hypot(vyp[0], vyp[1]) / L.BC / axX), ang = Math.atan2(-vxp[1], vxp[0]), rg = [0, 1, 2, 3].map(() => new THREE.Mesh(new THREE.BufferGeometry(), MT.splash.clone()));
  const pool = new THREE.Mesh(new THREE.CircleGeometry(1, 40), MT.pool); pool.position.copy(at(lx, ly)); pool.position.z += 0.4; scene.add(pool);
  rg.forEach((r) => { r.position.copy(at(lx, ly)); r.position.z += 0.2; r.rotation.z = ang; scene.add(r); });
  anim.push((t, m) => {
    if (!bitOn) { zero0.visible = one.visible = false; rg.forEach((r) => { r.visible = false; }); return; }
    const cyc = m ? (t * 0.28) % 1 : 0, isOne = m && Math.floor(t * 0.28) % 2 === 1, FALL = 0.58;
    const u = Math.min(1, cyc / FALL), e = u * u * (0.35 + 0.65 * u), live = cyc < FALL;
    // the digit drops from its perch into the horizon: it falls, stretches along the fall and shrinks to nothing at the centre
    const tx = lx, ty = ly, sx = bx + (tx - bx) * (u ** 1.5), sy = by + (ty - by) * e - Math.sin(u * Math.PI) * 6;
    for (const d of [zero0, one]) {
      d.position.copy(at(sx, sy)); const k = Math.max(0.001, 1 - 0.95 * u ** 2.2); d.scale.set(k * (1 - 0.45 * u ** 3), k * (1 + 1.4 * u ** 3), k);
    }
    zero0.scale.x *= 2.2 * kz; zero0.scale.y *= 3.5 * kz; zero0.scale.z *= kz;
    zero0.visible = live && !isOne; one.visible = live && isOne;
    { const pq = (cyc - FALL) / 0.1; pool.visible = cyc >= FALL && pq < 1; if (pool.visible) { const g = 1 - pq; pool.scale.set((0.02 + 0.05 * pq) * rr * kz, (0.02 + 0.05 * pq) * rr * kz * flat, 1); MT.pool.emissive.set(H2).multiplyScalar(0.3 + 0.9 * g); } }
    const q = (cyc - FALL) / (1 - FALL);
    rg.forEach((r, k) => {
      const qq = q - k * 0.11; r.visible = cyc >= FALL && qq > 0 && qq < 1; if (!r.visible) return;
      r.geometry.dispose(); r.geometry = new THREE.TorusGeometry((0.03 + qq * (0.3 + k * 0.05)) * rr * kz, (1.3 - 0.5 * qq) * kz, 4, 40); r.scale.set(1, flat, 1);
      r.material.emissive.set(H2).lerp(new THREE.Color(H0), (1 - qq) * 0.6).multiplyScalar(2.2 * (1 - qq) ** 1.2 * (1 - 0.18 * k) + 0.12);
    });
  });
  { const TG = titleGroups(G, L, MT); for (const g of Object.values(TG)) scene.add(g);
    anim.push(() => { const cur = window.SP_TITLE?.landauer ?? TREC; if (!TG[cur]) throw new Error('landauer: no title ' + cur); for (const [id, g] of Object.entries(TG)) g.visible = id === cur; }); }
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: G.cx, vy: G.cy, f: G.f, eye: 0, ex: 0, near: 0.5, far: 400 });
  const w = { scene, cam, c, update: (t, m, fl) => { for (const a of anim) a(t, m, fl); } };
  worlds.set(key, w); return w;
}
const base = () => SCENES['landauer/x3d'];
function paint(img, fl, P, t, mask) {
  const w = world(P), m = fl.motion !== false;
  w.update(m ? t : 0, m, fl);
  if (window.SP_MODE === 'props') P3.furnish('landauer/z4-3t', w.scene, w.cam, m ? t : 0, { K, PAL, R });
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.06, grain: 0.008, edge: 0.25, crease: 0.12, ao: 0.3 });
}
const B = base();
const keepOut = (P) => { const L = lib(), G = L.frameOf(P), f = L.chainLinks(G, 0, false, P).foot, bx = P.bx ?? 216, by = P.by ?? 24; return [{ x: Math.round(f[0]) - 12, y: 0, w: 24, h: Math.round(f[1]) + 2 }, ...(P.bit === 0 ? [] : [{ x: bx - 28, y: 0, w: 56, h: by + 28 }])]; };
SCENES['landauer/z4-3t'] = {
  title: 'Landauer limit: the hole at the bottom (Z4: the bit lands on the disk)',
  name: 'The black hole: lands on the disk (Z4)',
  card: 'Z4 = Z with the landing moved (owner: the digit should splash in the rings, not in the hole; the splash a lot smaller): the falling digit now drops onto the bright accretion disk, on its near side between the inner and outer edge, and its orange-red ripple is a few small rings flattened in the disk\u2019s plane. Z was: Z = Y without the quartz and the stones (owner: remove the little rock and the others): the silt lip is bare, and the lone bit now falls into the event horizon, stretching as it goes, and its splash is orange-red rings spreading from the horizon. Otherwise the same black hole as X/Y: the same black hole as C3D: its lens map (bent rays through the hole’s gravity) drawn on the GPU, the disk turning slowly with its far side arched over and under the shadow; in front, real 3D lit only by the disk: the stud-link anchor chain from the ship far above, its last links stretched; the trench lip in the near corners with stones throwing shadows away from the hole; debris falling in; the lone bit and its rings of heat. Sound: iron chain, silt, dark water, glowing plasma disk, a small digit · none · the disk turns (about 18 s a turn at its inner edge, slower outside), the chain pays out link by link, and every 3.6 s the digit falls and small rings spread on the disk. Round 15, titles: three ways to carry the layer\u2019s name in the scene were added (a boundary stone, a lamp board from the ship, a lander\u2019s readout); the recommended boundary stone is shown by default.',
  layer: 'landauer', titleCase: true,
  mode: 'abyss-hot',
  ramps: (({ critter, ...set }) => set)(R), // without the critters' band: the graded passes re-snap to every colour listed here
  s2: { default: 0.8 },
  takes: [...B.takes.map((tk) => ({ ...tk, id: 'P' + tk.id })),
    { id: 'Z1', name: 'Bare lip', area: 'form', refs: ['r5', 'r6'], seen: 'NOAA’s dead vents (r5) leave a flat silt floor in black water; Piranesi’s plate (r6) keeps a few strong shapes and leaves the rest dark.', rule: 'The only things near the hole are the chain and the bit; no props compete with the horizon.', apply: 'The crystal cluster and all stones are removed; the silt is bare.' },
    { id: 'Z4', name: 'Splash on the rings', area: 'motion', refs: ['r1', 'r2'], seen: 'In r1 the bright disk is the only surface in the frame, so anything that lands lands on it.', rule: 'Matter that falls toward the hole splashes in the disk (the rings), never in the shadow; the ripple is small and lies in the disk plane.', apply: 'The digit\u2019s end point is a spot on the disk found from the disk frame; two or three small rings, scaled to the disk\u2019s flattening and turned to its axis.' },
    { id: 'Z2', name: 'A drop in a pool', area: 'motion', refs: ['r1', 'r2'], seen: 'In r2 everything bends toward one black disc; a drop into a still pool spreads concentric rings.', rule: 'The erased bit falls into the shadow, and the heat it releases is a warm ring pattern from where it went in.', apply: 'The digit eases toward the shadow centre, stretching and shrinking; three orange-red rings then spread from the horizon, flattened by the disk tilt.' }],
  titles: [
    { id: 'T1', name: 'Boundary stone', how: 'Round 17: the name is now in the game\'s own title face, cut into the face of a long dressed stone on the trench lip below the hole, like a parish boundary stone, each letter in a dark cut and glowing with the disk\u2019s heat, the glow warming the stone round it.', rec: true, why: 'It sits on the ground under the hole where nothing accepted is covered, the stone itself now shows in its own glow, and the game\'s own letters read crisply in any case.' },
    { id: 'T2', name: 'Board from the ship', how: 'Round 17: unchanged; its lamp letters stay capitals in any case. An iron board lowered from the ship on two cables like the anchor chain, hanging in the water above the hole, the name spelled in warm work lamps like the shaft\u2019s levels.' },
    { id: 'T3', name: 'Lander readout', how: 'Round 17: unchanged; its readout letters stay capitals in any case. A small deep-sea lander set down on the lip at the right, a tripod with a float, its instrument panel showing the name in the lone bit\u2019s blue.' },
  ],
  thumbs: B.thumbs,
  pick: B.pick,
  pickWhy: 'Same camera as X and Y so the three compare shot for shot; the fall and splash show in every shot with the bit on.',
  landed: { ...Object.fromEntries(Object.entries(B.landed).map(([k, v]) => ['P' + k, v])), PH6: 'yes: real torus links with studs, lit from below by the disk lights; rims bright, tops dark.',
    Z1: 'yes: no crystal, stones, heaps or lip, no debris specks; the hole, chain and bit stand in open black water.',
    Z2: 'yes: the blue digit falls from its perch into the horizon, then three orange-red rings spread from there.',
    Z4: 'yes: the digit drops onto the disk\u2019s near right, between its edges, and two or three small bright orange rings spread there, flattened to the disk\u2019s tilt; the shadow stays clean; partly: at 300 px the rings are only a few pixels across and fade on the bright side' },
  render(F, fl, P) {
    return { L: { amb: 0.1, key: { dir: [0, 1, 0], i: 0 }, points: [], haze: { pos: 0, amt: 0 } }, notes: [], keepOut: keepOut(P) };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
