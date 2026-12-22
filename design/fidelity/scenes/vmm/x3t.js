// vmm/x3t (version X, band 4): the drill school. A board-marked concrete gallery deep under the mountain where the mine is
// rehearsed: three mock-up faces cast in concrete, each a rock face in relief with a tunnel painted on a plywood panel (a
// Coyote drift that goes nowhere), stencilled DISK 0, NIC 0, GPU 0, each propped from behind with raking timbers and
// concrete ballast. Seen from the front they are mines; from behind they are scenery. Sodium cage lamps on the ceiling.
// Light plan: sodium caged lamps over each face (the one over the middle face swings slowly), a work lamp behind it; the
// brightest spot is the swinging lamp's pool on the middle face; the gallery's far end and the ceiling fall into dark.
{
const K = T3, { THREE, V, box, mat } = K;
const D = '#0c0900', B = '#544206', G = '#c4a020', Pl = '#fff096';
const NAMES = { dark: [D, D, B], conc: [D, B, G, Pl], floor: [D, B, G, Pl], rock: [D, B, G, Pl], paint: [D, B, G, Pl], timber: [D, B, G, Pl], iron: [D, D, B, G], hose: [D, D, B, G], lamp: [G, Pl, Pl], fan: [D, B, G, Pl] };
const R = Object.fromEntries(Object.entries(NAMES).map(([n, r]) => [n, r]));
for (const n of Object.keys(NAMES)) R[n + '~s2'] = NAMES[n].map((h, i) => (i < 2 ? D : h === Pl ? G : B));
const BANDS = Object.keys(NAMES).map((n) => ({ name: n, ramp: n, ramps: [NAMES[n]], cool: false, s2To: D, s2k: 0.15, s2s: n === 'lamp' ? 0.98 : 0.9 }));
const h2 = K.hash2, vn = K.vnoise, tn = K.tnoise;
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const FW = 6.2, FH = 4.8, PW = 2.4, PH0 = 2.2, PR = 1.2;
let PAL = null, MT = null;
// ---- the relief of a face: u across (-FW/2..FW/2), v up (0..FH); zero at the edge and across the panel's flat strip
function relief(u, v, seed, flat) {
  const d = Math.min(u + FW / 2, FW / 2 - u, FH - v, v * 2), e = sm(0, 0.55, d);
  const n = vn(u * 0.9 + seed, v * 0.9) * 0.6 + vn(u * 2.6 + seed, v * 2.6 + 3) * 0.3 + vn(u * 7 + seed, v * 7) * 0.1;
  const rg = Math.sin(v * 5.2 + u * 0.9 + n * 2.5) * 0.5 + 0.5;
  const nq = Math.floor(n * 7) / 7 * 0.6 + n * 0.4; let r = (nq * 0.85 + rg * rg * rg * 0.25) * e;
  if (flat) r *= sm(0.05, 0.5, Math.max(Math.abs(u) - 1.35, v - 4.0, 0 - 1));
  return r;
}
// 5x7 stencil letters
const GLY = { D: ['1110', '1001', '1001', '1001', '1001', '1001', '1110'], I: ['111', '010', '010', '010', '010', '010', '111'], S: ['0111', '1000', '1000', '0110', '0001', '0001', '1110'], K: ['1001', '1010', '1100', '1100', '1010', '1001', '1001'], N: ['1001', '1101', '1101', '1011', '1011', '1001', '1001'], C: ['0110', '1001', '1000', '1000', '1000', '1001', '0110'], G: ['0110', '1000', '1000', '1011', '1001', '1001', '0111'], P: ['1110', '1001', '1001', '1110', '1000', '1000', '1000'], U: ['1001', '1001', '1001', '1001', '1001', '1001', '0110'], 0: ['0110', '1001', '1011', '1101', '1001', '1001', '0110'], T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'], E: ['1111', '1000', '1000', '1110', '1000', '1000', '1111'], ' ': ['00', '00', '00', '00', '00', '00', '00'] };
function stencilTex(text) {
  const cols = []; for (const ch of text) { const g = GLY[ch]; for (let x = 0; x < g[0].length; x++) cols.push(g.map((r) => r[x] === '1')); cols.push(null); }
  const Wp = 64, Hp = 16;
  return K.canvasTex(Wp, (x, y) => {
    if (x === 0 || y === 0 || x === Wp - 1 || y === Hp - 1) return 0.55;
    const cx = x - Math.floor((Wp - cols.length) / 2), cy = y - 4;
    const on = cy >= 0 && cy < 7 && cols[cx] && cols[cx][cy];
    return on ? 0.12 : 0.9 + (h2(x, y) - 0.5) * 0.06;
  }, { h: Hp });
}
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'sodium' });
  const M = (band, colour, o) => { const m = mat(PAL.band(band), colour, o); m.userData.bandName = band; return m; };
  // board-marked concrete: boards 0.2 m tall (tile 1.6 m x 1.6 m = 8 boards), grain, tie holes every 0.8 m
  const board = K.canvasTex(128, (x, y) => {
    const bi = Math.floor(y / 16), v = y % 16;
    if (v === 0) return 0.45; if (v === 1) return 0.97;
    const grain = h2(Math.floor(x / 5) + bi * 31, 4) * 0.5 + h2(x, y) * 0.5;
    let t = 0.84 + (h2(bi, 7) - 0.5) * 0.14 + (grain - 0.5) * 0.1 + (tn(x / 14, y / 10, 9) - 0.5) * 0.14;
    const tx = x % 64, ty = y % 64; if (Math.abs(tx - 32) < 3 && Math.abs(ty - 24) < 3) t = 0.22;
    if (tn(x / 30 + 5, y / 30, 4) > 0.74) t -= 0.12;
    return Math.max(0.08, t);
  });
  const slab = K.canvasTex(128, (x, y) => {
    const u = x % 64, v = y % 64; if (u < 2 || v < 2) return 0.3;
    if (u === 2 || v === 2) return 0.98;
    let t = 0.86 + (h2((x / 64) | 0, ((y / 64) | 0) + 9) - 0.5) * 0.14 + (tn(x / 12, y / 12, 10) - 0.5) * 0.12 + (h2(x, y) - 0.5) * 0.05;
    if (tn(x / 26 + 2, y / 26, 5) > 0.72) t -= 0.18; // oil
    return Math.max(0.1, t);
  });
  const rock = K.canvasTex(128, (x, y) => {
    const s = (y * 0.55 + x * 0.14) / 128 * 9, strat = Math.sin(s * 2) * 0.5 + 0.5;
    let t = 0.72 + strat * 0.18 + (tn(x / 9, y / 9, 14) - 0.5) * 0.28 + (h2(x, y) - 0.5) * 0.06;
    const seam = Math.abs(((y * 0.5 - x * 0.45) / 128 * 3.5) % 1 - 0.5); // an ore seam on a slant
    if (seam < 0.07) t = 0.98 + (h2(x, y) - 0.5) * 0.04; else if (seam < 0.1) t *= 0.6;
    if (tn(x / 22 + 7, y / 5, 5) > 0.8) t *= 0.45;                                      // cracks
    return Math.max(0.1, t);
  });
  const ply = K.canvasTex(64, (x, y) => { const v = y % 32; if (v === 0) return 0.4; const gr = tn(x / 3, y / 40, 20); return 0.82 + (gr - 0.5) * 0.2 + (h2(x, y) - 0.5) * 0.05; });
  const wood = K.canvasTex(64, (x, y) => 0.8 + (tn(x / 40, y / 3, 20) - 0.5) * 0.3 + (h2(x, y) - 0.5) * 0.06 - (y % 32 === 0 ? 0.3 : 0));
  const vane = K.canvasTex(16, (x, y) => (y < 2 ? 0.5 : 0.85 + (h2(x, y) - 0.5) * 0.1));
  const sc = { map: board, side: THREE.DoubleSide };
  MT = {
    wall: M('conc', '#7c6220', sc), core: M('conc', '#7a5e1e', { map: board, side: THREE.DoubleSide }), floor: M('floor', '#78601c', { map: slab }),
    ceil: M('conc', '#5a4614', { map: board, side: THREE.DoubleSide }), rock: M('rock', '#c0a030', { map: rock, side: THREE.DoubleSide }), rawrock: M('rock', '#8a7020', { map: rock, side: THREE.DoubleSide }),
    ply: M('timber', '#b09030', { map: ply }), timber: M('timber', '#8a6a1c', { map: wood }), dark: M('dark', '#0c0900', { side: THREE.DoubleSide }),
    iron: M('iron', '#8a7424', { phong: true, shininess: 20, specular: 0x221a06 }), hose: M('hose', '#6a561a'), steel: M('iron', '#b09a3a', { phong: true, shininess: 50, specular: 0x554410 }),
    paintLine: M('paint', '#e0c040'), lamp: M('lamp', '#fff096', { emissive: '#fff096' }), tube: M('lamp', '#fff8c0', { emissive: '#fff8c0' }), fan: M('fan', '#8a7424', { map: vane, side: THREE.DoubleSide }),
  };
}
const UP = new THREE.Vector3(0, 1, 0);
function rodBox(G, A, Bp, w, m) {
  const a = V(...A), b = V(...Bp), d = b.clone().sub(a), l = d.length();
  const me = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, l, w), m)); me.position.copy(a).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(UP, d.normalize()); G.add(me); return me;
}
function cyl(G, A, Bp, r, m, seg = 10) {
  const a = V(...A), b = V(...Bp), d = b.clone().sub(a), l = d.length();
  const me = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, seg), m)); me.position.copy(a).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(UP, d.normalize()); G.add(me); return me;
}
// the painted drift panel: arch plywood with the tunnel painted on it (rings of sets, rails, a pale far end)
function driftTex() {
  const inside = (x, y) => { if (Math.abs(x) > 0.45 || y < 0) return false; if (y < 0.64) return true; const k = (y - 0.64) / 0.36; return (x * x) / 0.2025 + k * k < 1; };
  const vpv = 0.42;
  return K.canvasTex(64, (px, py) => {
    const u = (px + 0.5) / 64, v = 1 - (py + 0.5) / 64;                       // v: 0 bottom
    // arch spans u 0..1 across the panel and v 0..1 up it: canonical x = (u-.5), y = v*1.0
    const x = u - 0.5, y = v;
    let t = 0.1 + (h2(px, py) - 0.5) * 0.04;
    for (let k = 0; k < 7; k++) {
      const s = 1 / (1 + 0.45 * k), s2 = s * 0.88, f = (xx, yy, ss) => inside(xx / ss, (yy - vpv) / ss + vpv);
      if (f(x, y, s) && !f(x, y, s2)) t = 0.95 - k * 0.06;
      if (k === 6 && f(x, y, s2)) t = 0.5;
    }
    if (y < vpv && Math.abs(x) < 0.5 - y * 0.2) { const rl = Math.abs(Math.abs(x) - (0.2 * (1 - y / vpv))); if (rl < 0.012 && Math.abs(x) > 0.02) t = 0.9; }
    return t;
  });
}
const SEATS = [];
function face(G, o, anim) {
  const g = new THREE.Group(); g.position.copy(V(o.x, 0, o.z)); g.rotation.y = o.th; G.add(g);
  const W2 = FW / 2, lc = (x, y, z) => V(x, y, z);
  // the cast core and its back slab, with horizontal timber ribs and raking props behind
  g.add(box(-W2, W2, 0, FH, 0, 0.55, MT.core, { uv: [1.6, 1.6] }));
  g.add(box(-W2 - 0.06, W2 + 0.06, 0, 0.35, -0.05, 0.6, MT.core, { uv: [1.6, 1.6] }));
  for (const y of [1.1, 2.6, 4.0]) g.add(box(-W2 + 0.1, W2 - 0.1, y, y + 0.16, 0.55, 0.72, MT.timber, { uv: [1.2, 0.6] }));
  for (const x of [-2.4, 0, 2.4]) {
    rodBox(g, [x, 4.1, 0.7], [x * 1.1, 0.05, 3.7], 0.16, MT.timber);
    g.add(box(x * 1.1 - 0.2, x * 1.1 + 0.2, 0, 0.1, 3.5, 4.0, MT.iron));
    g.add(box(x * 1.1 - 0.45, x * 1.1 + 0.45, 0, 0.5, 4.0, 4.7, MT.core, { uv: [1.6, 1.6] }));
    rodBox(g, [x * 0.5, 1.45, 1.95], [x * 0.5 + 0.9, 1.45, 1.95], 0.1, MT.timber);
  }
  rodBox(g, [-2.2, 1.9, 2.0], [2.2, 1.9, 2.0], 0.1, MT.timber);
  // the relief
  const NX = 64, NY = 44, pg = new THREE.PlaneGeometry(FW, FH, NX, NY), pp = pg.attributes.position;
  for (let i = 0; i < pp.count; i++) { const u = pp.getX(i), v = pp.getY(i) + FH / 2; pp.setZ(i, relief(u, v, o.seed, o.kind === 'drift')); }
  pg.translate(0, FH / 2, 0); pg.computeVertexNormals();
  const rel = K.shadowed(new THREE.Mesh(pg, MT.rock)); rel.castShadow = false; g.add(rel);
  if (o.kind === 'drift') {
    const sh = new THREE.Shape(); sh.moveTo(-PW / 2, 0); sh.lineTo(PW / 2, 0); sh.lineTo(PW / 2, PH0);
    for (let k = 1; k <= 20; k++) { const a = (k / 20) * Math.PI; sh.lineTo((PW / 2) * Math.cos(a), PH0 + PR * Math.sin(a)); } sh.lineTo(-PW / 2, 0);
    const back = K.shadowed(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: false }), MT.timber)); back.position.z = 0.0; g.add(back);
    const fg = new THREE.ShapeGeometry(sh, 12), fp = fg.attributes.position, uv = new Float32Array(fp.count * 2);
    for (let i = 0; i < fp.count; i++) { uv[i * 2] = (fp.getX(i) + PW / 2) / PW; uv[i * 2 + 1] = fp.getY(i) / (PH0 + PR); }
    fg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const paintM = M2('paint', '#d8b838', driftTex()); const pn = K.shadowed(new THREE.Mesh(fg, paintM)); pn.position.z = 0.145; g.add(pn);
    // a timber frame round the arch: two posts and a cap on the face
    for (const sx of [-1, 1]) g.add(box(sx * (PW / 2 + 0.12) - 0.12, sx * (PW / 2 + 0.12) + 0.12, 0, PH0, -0.2, 0.2, MT.timber, { uv: [1, 1] }));
    g.add(box(-PW / 2 - 0.3, PW / 2 + 0.3, PH0 - 0.05, PH0 + 0.22, -0.2, 0.2, MT.timber, { uv: [1, 1] }));
    // the label plate
    const lp = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), M2('paint', '#f0d860', stencilTex(o.label))); lp.position.z = 0.15; lp.position.y = 4.2; lp.position.x = 0; g.add(lp);
    // a few drill holes beside it
    for (let k = 0; k < 6; k++) { const u = -2.1 + (k % 3) * 0.28, v = 1.0 + Math.floor(k / 3) * 0.4, c = new THREE.Mesh(new THREE.CircleGeometry(0.05, 8), MT.dark); c.position.set(u, v, relief(u, v, o.seed, true) + 0.02); g.add(c); }
  } else {
    const lp = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), M2('paint', '#f0d860', stencilTex(o.label))); lp.position.set(1.0, 3.9, relief(1.0, 3.9, o.seed, false) + 0.03); lp.rotation.z = 0.0; g.add(lp);
    // a drilled pattern: a ring of holes with drill steel in two of them
    for (let k = 0; k < 15; k++) { const u = -1.9 + (k % 5) * 0.55, v = 0.9 + Math.floor(k / 5) * 0.62; const z = relief(u, v, o.seed, false), c = new THREE.Mesh(new THREE.CircleGeometry(0.055, 8), MT.dark); c.position.set(u, v, z + 0.02); g.add(c);
      if (k === 6 || k === 8) { const st = cyl(g, [u, v, -z - 0.02], [u, v, -z - 1.3], 0.02, MT.steel, 5); void st; } }
    // the airleg rock drill: a pole to the floor, a body on the pole, steel into the face
    const dx = -0.9, dy = 1.5, zf = relief(dx, dy, o.seed, false);
    cyl(g, [dx + 0.6, 0.05, -zf - 1.9], [dx + 0.18, dy - 0.2, -zf - 0.9], 0.04, MT.steel, 6);
    const body = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.7), MT.iron)); body.position.copy(V(dx + 0.1, dy, -zf - 0.75)); g.add(body);
    cyl(g, [dx, dy, -zf - 0.4], [dx, dy, -zf - 0.02], 0.02, MT.steel, 5);
    const hh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(dx + 0.1, dy, -zf - 1.1), V(dx + 0.7, dy - 0.8, -zf - 1.5), V(dx + 1.3, 0.04, -zf - 1.2), V(dx + 2.4, 0.04, -zf - 2.2), V(dx + 3.0, 0.04, -zf - 4.0), V(dx + 2.0, 0.04, -zf - 6.0)]), 40, 0.04, 6, false), MT.hose); hh.castShadow = true; g.add(hh);
  }
  // the floor marks in front of the face: a hatched keep-out edge
  for (let k = 0; k < 9; k++) g.add(box(-W2 + k * 0.62, -W2 + k * 0.62 + 0.28, 0, 0.012, -2.3, -1.9, MT.paintLine));
  g.add(box(-W2 - 0.3, W2 + 0.3, 0, 0.012, -2.45, -2.35, MT.paintLine));
  return g;
}
function M2(band, colour, tex) { const m = mat(PAL.band(band), colour, { map: tex, flat: '#8a6c20' }); m.userData.bandName = band; return m; }
// ---- the gallery
const HW = 9.5, HL = 26, HH = 5.4;
function hall(G, anim) {
  G.add(box(-HW, HW, -0.3, 0, -2, HL, MT.floor, { uv: [3.6, 3.6] }));
  G.add(box(-HW - 0.3, -HW, 0, HH, -2, HL, MT.wall, { uv: [1.6, 1.6] }), box(HW, HW + 0.3, 0, HH, -2, HL, MT.wall, { uv: [1.6, 1.6] }), box(-HW, HW, 0, HH, HL, HL + 0.3, MT.wall, { uv: [1.6, 1.6] }));
  G.add(box(-HW, HW, HH, HH + 0.3, -2, HL, MT.ceil, { uv: [1.6, 1.6] }));
  // real rock: the back wall and the right wall beyond z 14 are uncut rock, and the roof over the far half
  rockSheet(G, 2 * HW, HH, 1.3, 2.2, (m) => { m.position.copy(V(0, HH / 2, HL - 0.4)); m.rotation.y = Math.PI; });
  rockSheet(G, HL - 14, HH, 1.3, 5.7, (m) => { m.position.copy(V(HW - 0.4, HH / 2, 14 + (HL - 14) / 2)); m.rotation.y = -Math.PI / 2; });
  rockSheet(G, 2 * HW, HL - 15, 1.2, 8.3, (m) => { m.position.copy(V(0, HH - 0.3, 15 + (HL - 15) / 2)); m.rotation.x = Math.PI / 2; });
  for (let z = 1; z < HL; z += 5) { G.add(box(-HW, HW, HH - 0.7, HH, z, z + 0.55, MT.core, { uv: [1.6, 1.6] })); for (const s of [-1, 1]) G.add(box(s * (HW - 0.55), s * HW, 0, HH, z, z + 0.7, MT.core, { uv: [1.6, 1.6] })); }
  // cable tray and pipes along the left wall, a duct on the right
  G.add(box(-HW, -HW + 0.5, HH - 1.4, HH - 1.3, -2, HL, MT.iron));
  for (let k = 0; k < 5; k++) cyl(G, [-HW + 0.1 + k * 0.09, HH - 1.2 + (k % 2) * 0.1, -2], [-HW + 0.1 + k * 0.09, HH - 1.2 + (k % 2) * 0.1, HL], 0.04, MT.hose, 5);
  cyl(G, [HW - 0.45, 2.2, -2], [HW - 0.45, 2.2, HL], 0.16, MT.iron, 12); cyl(G, [HW - 0.45, 2.7, -2], [HW - 0.45, 2.7, HL], 0.07, MT.iron, 8);
  for (let z = 2; z < HL; z += 4) G.add(box(HW - 0.6, HW, 2.0, 2.9, z, z + 0.12, MT.iron));
  // a ventilation fan in the back wall
  const fan = new THREE.Group(); fan.position.copy(V(5, 2.8, HL - 0.02)); G.add(fan);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.12, 6, 24), MT.iron); fan.add(ring);
  const blades = new THREE.Group(); fan.add(blades);
  for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.05, 0.04), MT.fan); b.rotation.z = (k * Math.PI) / 3; b.position.set(-Math.sin((k * Math.PI) / 3) * 0.55, Math.cos((k * Math.PI) / 3) * 0.55, 0); b.rotation.x = 0.25; blades.add(b); }
  const dk = new THREE.Mesh(new THREE.CircleGeometry(1.2, 20), MT.dark); dk.position.z = 0.02; fan.add(dk); fan.rotation.y = Math.PI;
  anim.push((t) => { blades.rotation.z = t * 0.5; });
  // fluorescent tubes along the ceiling, two rows (real sources are the point lamps; the tubes are what the eye sees)
  for (const x of [-3.5, 3.5]) for (let z = 4; z < HL - 2; z += 6) G.add(box(x - 0.08, x + 0.08, HH - 0.12, HH - 0.07, z, z + 1.8, MT.tube));
}
// raw, uncut rock: a displaced sheet (no paint, no boards). Local frame: plane x-y, bulging toward +z (three coords).
function rockSheet(G, w, h, amp, seed, place) {
  const NXr = Math.round(w * 5), NYr = Math.round(h * 5), g = new THREE.PlaneGeometry(w, h, NXr, NYr), pp = g.attributes.position;
  for (let i = 0; i < pp.count; i++) {
    const u = pp.getX(i), v = pp.getY(i), n = vn(u * 0.55 + seed, v * 0.55) * 0.55 + vn(u * 1.7 + seed, v * 1.7 + 4) * 0.3 + vn(u * 5 + seed, v * 5) * 0.15;
    const q = Math.floor(n * 6) / 6 * 0.65 + n * 0.35; pp.setZ(i, q * amp);
  }
  g.computeVertexNormals(); g.setAttribute('uv', new THREE.BufferAttribute(Float32Array.from({ length: pp.count * 2 }, (_, k) => (k % 2 ? (pp.getY(k >> 1) + h / 2) / 4.0 : (pp.getX(k >> 1) + w / 2) / 4.0)), 2));
  const m = K.shadowed(new THREE.Mesh(g, MT.rawrock)); m.castShadow = false; place(m); G.add(m); return m;
}
function lampAt(G, anim, lights, X, Y, Z, o = {}) {
  const pv = new THREE.Group(); pv.position.copy(V(X, HH, Z)); G.add(pv);
  const arm = new THREE.Group(); pv.add(arm);
  cyl(arm, [0, 0, 0], [0, -(HH - Y) + 0.15, 0], 0.015, MT.iron, 4);
  const cage = new THREE.Group(); cage.position.y = -(HH - Y); arm.add(cage);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), MT.lamp); cage.add(bulb);
  const cap = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.2, 10), MT.iron)); cap.position.y = 0.26; cage.add(cap);
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.4, 3), MT.iron); bar.position.set(Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22); cage.add(bar); }
  const pl = new THREE.PointLight(0xffd870, o.I ?? 14, o.r ?? 14, 2); pl.position.y = -0.1; cage.add(pl); lights.push(pl);
  if (o.shadow) { pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.bias = -0.002; pl.shadow.normalBias = 0.03; pl.shadow.camera.near = 0.2; }
  if (o.swing) anim.push((t) => { arm.rotation.z = Math.sin(t * 0.7) * 0.07; arm.rotation.x = Math.sin(t * 0.5 + 1) * 0.04; });
}
function tripod(G, lights, X, Z, I) {
  const g = new THREE.Group(); g.position.copy(V(X, 0, Z)); G.add(g);
  for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; cyl(g, [0.45 * Math.cos(a), 0, 0.45 * Math.sin(a)], [0, 1.5, 0], 0.025, MT.iron, 4); }
  const hd = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.18), MT.iron)); hd.position.y = 1.62; g.add(hd);
  const lm = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.22), MT.lamp); lm.position.set(0, 1.62, 0.1); g.add(lm);
  const pl = new THREE.PointLight(0xffd870, I, 11, 2); pl.position.set(0, 1.62, 0.35); g.add(pl); lights.push(pl); return pl;
}
const FACES = [
  { x: 0.8, z: 11, th: 0, kind: 'drift', label: 'DISK 0', seed: 1.3 },
  { x: -4.2, z: 19, th: 0.35, kind: 'drift', label: 'NIC 0', seed: 7.1 },
  { x: 8.2, z: 11, th: -0.7, kind: 'drill', label: 'GPU 0', seed: 4.4 },
];
const worlds = new Map();
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = [], lights = []; scene.add(G);
  hall(G, anim);
  for (const f of FACES) face(G, f, anim);
  lampAt(G, anim, lights, 0.8, 4.5, 7.6, { swing: true, I: 40, r: 16 });
  lampAt(G, anim, lights, -5.4, 4.4, 5.0, { I: 34, r: 14, shadow: true });
  lampAt(G, anim, lights, 6.4, 4.4, 5.5, { I: 34, r: 14 });
  lampAt(G, anim, lights, 0.8, 4.6, 21, { I: 26, r: 14 });
  lampAt(G, anim, lights, -3.5, 4.6, 0.5, { I: 18, r: 11 });
  tripod(G, lights, -1.2, 13.6, 20).castShadow = true;
  const bl = lights[lights.length - 1]; bl.shadow.mapSize.set(512, 512); bl.shadow.bias = -0.002; bl.shadow.normalBias = 0.03; bl.shadow.camera.near = 0.2;
  tripod(G, lights, 7.8, 5.2, 12); tripod(G, lights, 4.6, 15.2, 12);
  scene.add(new THREE.AmbientLight(0xffffff, 0.05));
  scene.fog = new THREE.Fog(0x050400, 16, 36);
  // the camera in the gallery: placed by (cx, cz, yaw); the world is moved the other way
  const cm = new THREE.Matrix4().compose(V(P.cx, P.eye, P.cz), new THREE.Quaternion().setFromAxisAngle(UP, P.yaw), new THREE.Vector3(1, 1, 1));
  G.matrixAutoUpdate = false; G.matrix.copy(new THREE.Matrix4().makeTranslation(0, P.eye, 0).multiply(cm.clone().invert())); G.matrixWorldNeedsUpdate = true;
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, near: 0.1, far: 80 });
  const w = { scene, cam, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
const DEF = { cx: 0, cz: 1, yaw: 0, eye: 1.7, vx: 200, vy: 82, f: 115 };
function paint(img, fl, P, t, mask) {
  const p = { ...DEF, ...P }, w = world(p), on = fl.motion !== false;
  w.update(on ? t : 0);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.08, grain: 0.012, edge: 0.45, crease: 0.2, ao: 0.4 });
}
SCENES['vmm/x3t'] = {
  title: 'VMM: the drill school (three.js)',
  name: 'The drill school: textured (three.js)',
  card: 'NEW (three.js), version X, band 4 (deep levels). Where on the mountain: far below the works and the pithead, a poured-concrete training gallery cut into the rock, no sky. What it is: the place where the mine is rehearsed. Three mock-up faces are cast in concrete with the rock in relief and a seam on the slant, each with a tunnel painted on a plywood panel (rings of timber sets, rails, a pale far end) and stencilled DISK 0, NIC 0, GPU 0: a drift that goes nowhere, propped from behind with raking timbers on concrete ballast. That is the VMM: device models pretending to be devices. Made of board-marked concrete, cast rock, plywood, timber and iron. Light: sodium cage lamps on the ceiling, one swinging slowly over the middle face, a work lamp on a tripod behind it, fluorescent tubes dim overhead. Camera: standing in the gallery, a three-quarter view of the three faces (other shots go behind, close and above). Deeper than the pithead: concrete and rock replace iron and brick, and the light is lamps only; shallower than the hypervisor hall below, which holds whole worlds.',
  layer: 'vmm', mode: 'sodium', customPal: null,
  s2: { default: 0.85, lamp: 0.98 },
  ramps: R,
  takes: [
    { id: 'X1', name: 'A face that is only a face', area: 'form', refs: ['r1', 'r2', 'r6'],
      seen: 'A Quaker gun is a log on a carriage (r1, r2); the Smithsonian\u2019s colliery is a whole mine at model scale (r6).',
      rule: 'A fake reads as the thing from the front and as a trick from behind.',
      apply: 'Three mock faces: relief and a painted tunnel in front, raw back slab, ribs and raking props behind.' },
    { id: 'X2', name: 'Rock made of concrete', area: 'texture', refs: ['r5', 'r10', 'r3'],
      seen: 'The Kaymoor roof is slabs of slate with props under it (r5); old concrete and brick show their joints (r10, r3).',
      rule: 'Raw rock reads from relief, strata and cracks; poured concrete from board marks and tie holes.',
      apply: 'Displaced relief with slant strata, an ore seam and cracks; board-marked walls with tie holes; slab floor.' },
    { id: 'X3', name: 'Lamps on a ceiling, a pool under each', area: 'light', refs: ['r3', 'r7', 'r9'],
      seen: 'The line-shaft basement has one bulb and its pool (r3); Piranesi\u2019s prison is lit from a single lamp (r7); the hive is near-black with amber windows (r9).',
      rule: 'Work light is local: dark between the lamps, a lit patch where the work is.',
      apply: 'Five caged sodium lamps (two cast shadows) and two tripod lamps; tubes only as dim shapes.' },
    { id: 'X4', name: 'Sodium, mostly black', area: 'palette', refs: ['r9', 'r11'],
      seen: 'The hive is four near-blacks and one amber (r9); plywood has pale warm grain (r11).',
      rule: 'Black carries the room; amber only where light lands; pale only in lamps and painted lines.',
      apply: 'Sodium four colours; the painted drift lines and stencils are the palest non-lamp things.' },
    { id: 'X5', name: 'A drift painted on a wall', area: 'form', refs: ['r1', 'r7', 'r8'],
      seen: 'Piranesi and Turner both pull the eye down dark openings (r7, r8); a Quaker gun is painted into place (r1).',
      rule: 'A painted tunnel is a series of shrinking rings toward one point, so it reads as depth on a flat panel.',
      apply: 'A plywood arch painted with seven shrinking timber sets, two rails and a pale far end.' },
    { id: 'X6', name: 'Slow and still', area: 'motion', refs: ['r4'],
      seen: 'The casemates hold still light across wide stone (r4).',
      rule: 'One slow motion and a ventilation fan; the cursor lane stays calm.',
      apply: 'The middle lamp swings 4 degrees; a vent fan in the back wall turns slowly.' },
  ],
  thumbs: [
    { label: 'the middle face, side on: painted front, props behind (the pick)', cx: -6.8, cz: 6.0, yaw: -0.85, eye: 1.6, vx: 110, vy: 82, f: 230, floor: [0, 300, 120, 168], floor2: [150, 300, 108, 124] },
    { label: 'the faces from the gallery door', cx: -3.4, cz: 0.5, yaw: -0.38, eye: 1.6, vx: 215, vy: 82, f: 118, floor: [0, 300, 120, 168] },
    { label: 'behind the middle face: props and ballast', cx: -0.5, cz: 18.5, yaw: Math.PI + 0.25, eye: 1.6, vx: 190, vy: 82, f: 112, floor: [0, 300, 120, 168] },
    { label: 'the painted drift, close', cx: 1.8, cz: 5.2, yaw: 0.12, eye: 1.5, vx: 215, vy: 86, f: 175, floor: [0, 300, 128, 168] },
    { label: 'along the line, grazing light', cx: -7.8, cz: 2.0, yaw: -0.55, eye: 1.5, vx: 215, vy: 80, f: 125, floor: [0, 300, 118, 168] },
    { label: 'the drill at the GPU face', cx: 3.0, cz: 1.0, yaw: -0.5, eye: 1.5, vx: 95, vy: 82, f: 150, floor: [0, 300, 118, 168] },
    { label: 'from the gantry above the floor', cx: 0, cz: -1.2, yaw: 0, eye: 4.4, vx: 215, vy: 60, f: 100, floor: [0, 300, 108, 168] },
    { label: 'worm\u2019s eye along the prop feet', cx: -3.4, cz: 16, yaw: 2.55, eye: 0.55, vx: 100, vy: 96, f: 110, floor: [0, 300, 128, 168] },
  ],
  pick: 0, pickWhy: 'Side on, the painted tunnel front and the raking props and ballast behind the same face show together, with real rock beyond: the fake, its backstage and the real thing.',
  landed: {
    X1: 'yes: in the side-on pick the painted tunnel front and the raking props and ballast behind the same face show together, lit by a work lamp',
    X2: 'yes: cast relief with strata and seam against board-marked walls, and real uncut rock on the far walls and roof',
    X3: 'yes: lamp pools on the faces and floor, dark ceiling; the swinging lamp moves the light on the middle face',
    X4: 'yes: dark values dominate, amber on the lit faces, pale only in painted lines and lamps',
    X5: 'yes: seven shrinking timber sets, two rails and a pale far end read as a tunnel on a flat panel',
    X6: 'yes: the middle lamp swings and the wall fan turns; the lane holds still',
  },
  render() { return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
