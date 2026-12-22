// vmm/z4-3t (round 11, from z3t: a closer front-on camera, jointed marionettes on baked pendulum/spring physics, props on the apron):
// vmm/z3t (version Z): the puppet theatre below deck. A small marionette stage set up in a ship's hold: three fake devices
// (a disk, a network card, a screen) hang from control bars on strings, worked from above by a camshaft and trolleys on a rail
// (no hands: the rig is the puppeteer). Footlights along the stage lip are the working light: sodium bulbs in tin troughs
// that throw the puppets' shadows up a painted sea backdrop. The hold is steel ribs and plank deck; the audience floor is bare.
// Light plan: three footlight point lights (the middle one casts shadows), two sconces on the proscenium posts; the brightest
// place is the puppets' faces from below; the roof, the ribs and the audience floor fall to black.
{
const K = T3, { THREE, V, box, mat } = K;
const D = '#0c0900', B = '#544206', G = '#c4a020', Pl = '#fff096';
const NAMES = { dark: [D, D, B], hull: [D, D, B, G], plank: [D, B, G, Pl], timber: [D, B, G, Pl], canvas: [D, B, G, Pl], paint: [D, B, G, Pl], lamp: [G, Pl, Pl], string: [D, B, G, Pl], screen: [B, G, Pl, Pl], brass: [D, B, G, Pl], platter: [D, B, G, Pl], floor: [D, B, G, Pl], board: [D, B, G, Pl] };
const R = Object.fromEntries(Object.entries(NAMES).map(([n, r]) => [n, r]));
for (const n of Object.keys(NAMES)) R[n + '~s2'] = NAMES[n].map((h, i) => (i < 2 ? D : h === Pl ? G : B));
const BANDS = Object.keys(NAMES).map((n) => ({ name: n, ramp: n, ramps: [NAMES[n]], cool: false, s2To: D, s2k: 0.12, s2s: n === 'lamp' ? 0.98 : 0.93 }));
// the critters' own band (props3t/vmm.critters.js): the VMM Mimic sprite's two greens, snapped to sodium as the game snaps them; unused by the set piece
const CRIT = [['#0c0900', '#0a461e', '#1ea046', '#8cff9c'], ['#1ea046', '#8cff9c', '#ffffff']];
BANDS.push({ name: 'critter', ramps: CRIT, cool: false, s2To: D, s2k: 0.12, s2s: 0.93 });
const h2 = K.hash2, vn = K.vnoise, tn = K.tnoise;
const W0 = (Math.PI * 2) / 12;                       // the whole show loops in 12 s
let PAL = null, MT = null;
const GLY = { D: ['1110', '1001', '1001', '1001', '1001', '1001', '1110'], I: ['111', '010', '010', '010', '010', '010', '111'], S: ['0111', '1000', '1000', '0110', '0001', '0001', '1110'], K: ['1001', '1010', '1100', '1100', '1010', '1001', '1001'], N: ['1001', '1101', '1101', '1011', '1011', '1001', '1001'], C: ['0110', '1001', '1000', '1000', '1000', '1001', '0110'], 0: ['0110', '1001', '1011', '1101', '1001', '1001', '0110'], ' ': ['00', '00', '00', '00', '00', '00', '00'] };
function stencilTex(text, on = 0.1, off = 0.92) {
  const cols = []; for (const ch of text) { const g = GLY[ch]; for (let x = 0; x < g[0].length; x++) cols.push(g.map((r) => r[x] === '1')); cols.push(null); }
  const Wp = 32, Hp = 12;
  return K.canvasTex(Wp, (x, y) => {
    if (x === 0 || y === 0 || x === Wp - 1 || y === Hp - 1) return 0.5;
    const cx = x - Math.floor((Wp - cols.length) / 2), cy = y - 2;
    return cy >= 0 && cy < 7 && cols[cx] && cols[cx][cy] ? on : off;
  }, { h: Hp });
}
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'sodium' });
  const M = (band, colour, o) => { const m = mat(PAL.band(band), colour, o); m.userData.bandName = band; return m; };
  const px = (f, s = 64) => K.canvasTex(s, f);
  // calm, low-frequency surfaces: boards, plates, canvas
  const planks = px((x, y) => { const bi = Math.floor(x / 16), v = x % 16; if (v === 0) return 0.35; let t = 0.84 + (h2(bi, 3) - 0.5) * 0.16 + (tn(x / 24, y / 9, 3) - 0.5) * 0.1; if ((y + h2(bi, 1) * 64) % 64 < 2) t -= 0.3; return Math.max(0.15, t); });
  const deck = px((x, y) => { const bi = Math.floor(y / 16), v = y % 16; if (v === 0) return 0.3; let t = 0.78 + (h2(bi, 5) - 0.5) * 0.18 + (tn(x / 14, y / 20, 3) - 0.5) * 0.14; if ((x + h2(bi, 2) * 64) % 64 < 2) t -= 0.28; return Math.max(0.1, t); });
  const stage = px((x, y) => { const bi = Math.floor(y / 16), v = y % 16; if (v === 0) return 0.4; let t = 0.9 + (h2(bi, 7) - 0.5) * 0.1 + (tn(x / 18, y / 18, 4) - 0.5) * 0.12; if ((x + h2(bi, 4) * 64) % 64 < 2) t -= 0.25; return Math.max(0.2, t); });
  const plate = px((x, y) => { const u = x % 32, v = y % 32; if (u < 1 || v < 1) return 0.28; const rv = (Math.abs(u - 3) < 1.2 || Math.abs(u - 29) < 1.2) && (Math.abs(v - 3) < 1.2 || Math.abs(v - 29) < 1.2); let t = 0.72 + (h2((x / 32) | 0, ((y / 32) | 0) + 3) - 0.5) * 0.16 + (tn(x / 14, y / 22, 4) - 0.5) * 0.14; if (tn(x / 30 + 3, y / 8, 4) > 0.74) t -= 0.18; if (rv) t += 0.2; return Math.max(0.12, t); });
  const canvas = px((x, y) => 0.82 + ((x + y) % 4 < 2 ? 0.04 : -0.03) + (tn(x / 22, y / 22, 3) - 0.5) * 0.12);
  const iron = px((x, y) => 0.76 + (h2(x >> 2, y >> 2) - 0.5) * 0.1 + (tn(x / 12, y / 12, 5) - 0.5) * 0.12);
  // the painted sea: a night, a moon, a schooner, rows of waves that shrink toward the horizon
  const sea = K.canvasTex(128, (x, y) => {
    const u = x / 128, v = 1 - y / 128; // v up
    const hz = 0.55; let t = v > hz ? 0.14 + v * 0.06 : 0.3;
    const mx = 0.68, my = 0.8, md = Math.hypot((u - mx) * 2.1, v - my);
    if (md < 0.11) t = 0.98; else if (md < 0.15) t = 0.55;
    if (v < hz) { const k = (hz - v) / hz, row = k * k * 9, fr = row - Math.floor(row); const wav = Math.sin(u * (30 + 40 * k) + Math.floor(row) * 1.7); if (fr < 0.22 + k * 0.1 && wav > 0.1) t = 0.7 - k * 0.18; if (Math.abs(u - mx) < 0.07 + 0.06 * (1 - k) && fr > 0.45 && fr < 0.6) t = 0.92; }
    // a schooner: hull, two masts, three sails
    const sx = 0.3;
    if (v > hz - 0.02 && v < hz + 0.045 && Math.abs(u - sx) < 0.14 - (hz + 0.045 - v) * 1.4) t = 0.05;
    for (const [mxx, h] of [[sx - 0.05, 0.3], [sx + 0.06, 0.26]]) { if (Math.abs(u - mxx) < 0.004 && v > hz && v < hz + h) t = 0.05; if (v > hz + 0.05 && v < hz + h - 0.02 && u > mxx - 0.005 && u < mxx + 0.07 * (1 - (v - hz - 0.05) / (h - 0.06))) t = 0.72; }
    return t + (h2(x, y) - 0.5) * 0.02;
  });
  const scallop = px((x, y) => { const c = Math.abs((x % 16) - 8) / 8, drop = 20 + (1 - c * c) * 28; return y < drop ? 0.8 + (tn(x / 10, y / 12, 6) - 0.5) * 0.1 - (y % 12 === 0 ? 0.08 : 0) : 0.14; });
  const platter = K.canvasTex(64, (x, y) => {
    const dx = (x + 0.5) / 64 - 0.5, dy = (y + 0.5) / 64 - 0.5, r = Math.hypot(dx, dy) * 2, a = Math.atan2(dy, dx);
    if (r > 1) return 0.2; if (r < 0.14) return 0.95; if (r < 0.34) return 0.34;
    const ring = Math.floor(r * 18) % 3 === 0 ? 0.62 : 0.8;
    const wedge = ((a + Math.PI) / (Math.PI * 2) % 1) < 0.07 ? 0.98 : 1; // a bright sector so the spin shows
    return Math.min(1, ring * wedge * (wedge > 0.99 ? 1.25 : 1) + (h2(x, y) - 0.5) * 0.03);
  });
  const screenT = px((x, y) => { const row = (y / 5) | 0; if (y % 5 === 4) return 0.3; if (row === 8 && x > 8 && x < 14) return 1; return h2(row, 1) > 0.35 && x > 6 && x < 8 + h2(row, 2) * 46 ? 0.95 : 0.5; });
  const pcb = px((x, y) => { let t = 0.7 + (tn(x / 24, y / 24, 3) - 0.5) * 0.1; const ty = Math.floor(y / 8), tx = Math.floor(x / 8); if (h2(ty, 3) > 0.55 && y % 8 < 2) t = 0.95; if (h2(tx, 9) > 0.6 && x % 8 < 2) t = 0.92; return t; });
  const fingers = px((x, y) => (x % 8 < 5 ? 0.95 : 0.3));
  MT = {
    wall: M('hull', '#8c7414', { map: plate, side: THREE.DoubleSide }), rib: M('hull', '#6c5810', { map: iron, side: THREE.DoubleSide }),
    deck: M('floor', '#8a7020', { map: deck }), stageF: M('plank', '#a88c2c', { map: stage }), plank: M('plank', '#9c8024', { map: planks, side: THREE.DoubleSide }),
    timber: M('timber', '#a08428', { map: planks }), postT: M('timber', '#705c1c', { map: planks }), canvas: M('canvas', '#a89030', { map: canvas, side: THREE.DoubleSide }), sea: (() => { const m = M('paint', '#d8bc48', { map: sea, side: THREE.DoubleSide, flat: '#8a7420' }); m.emissive = new THREE.Color(0x70581a); m.emissiveMap = sea; return m; })(),
    valance: M('canvas', '#8c7420', { map: scallop, side: THREE.DoubleSide }), dark: M('dark', '#0c0900', { side: THREE.DoubleSide }),
    iron: M('hull', '#6a5818', { map: iron, phong: true, shininess: 18, specular: 0x221a06 }), steel: M('hull', '#a08828', { phong: true, shininess: 40, specular: 0x554410 }),
    brass: M('brass', '#d0aa30', { phong: true, shininess: 80, specular: 0xffe080 }), lamp: M('lamp', '#fff096', { emissive: '#fff096' }), deadlamp: M('dark', '#201808'),
    string: M('string', '#fff0a0', { emissive: '#8a7420' }), cord: M('string', '#c4a020', { emissive: '#40300a' }),
    platter: M('platter', '#e8c850', { map: platter, phong: true, shininess: 60, specular: 0x665014, side: THREE.DoubleSide }),
    screenM: M('screen', '#c4a020', { emissive: '#d8c060', map: screenT }), board: M('board', '#b09020', { map: pcb }), fingers: M('brass', '#e0b838', { map: fingers, phong: true, shininess: 70, specular: 0xffe080 }),
    chip: M('dark', '#14100a'), cable: M('hull', '#3a2e0a'),
    label: (t, on, off) => M('paint', '#fff096', { map: stencilTex(t, on, off), emissive: '#40300a' }),
  };
}
const UP = new THREE.Vector3(0, 1, 0);
const ptr = (A, Bp) => { const a = V(...A), b = V(...Bp), d = b.clone().sub(a); return [a, d]; };
function rodBox(G, A, Bp, w, m) { const [a, d] = ptr(A, Bp), l = d.length(); const me = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, l, w), m)); me.position.copy(a).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(UP, d.normalize()); G.add(me); return me; }
function cyl(G, A, Bp, r, m, seg = 10) { const [a, d] = ptr(A, Bp), l = d.length(); const me = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, seg), m)); me.position.copy(a).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(UP, d.normalize()); G.add(me); return me; }
// a thin rod that follows two moving points (strings, cords, push rods)
function link(G, m, w, shadow = false) {
  const me = new THREE.Mesh(new THREE.BoxGeometry(w, 1, w), m); me.castShadow = shadow; G.add(me);
  return { me, set(a, b) { const d = b.clone().sub(a), l = d.length(); me.position.copy(a).addScaledVector(d, 0.5); me.scale.y = Math.max(0.001, l); me.quaternion.setFromUnitVectors(UP, d.normalize()); } };
}
// a flat quad between two profile points (x, y) over z0..z1: the hold's plating
function slab(G, p0, p1, z0, z1, m, tile = 1.6) {
  const g = new THREE.BufferGeometry(), len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
  const vs = [V(p0[0], p0[1], z0), V(p0[0], p0[1], z1), V(p1[0], p1[1], z1), V(p1[0], p1[1], z0)];
  g.setFromPoints(vs); g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, (z1 - z0) / tile, 0, (z1 - z0) / tile, len / tile, 0, len / tile]), 2)); g.computeVertexNormals();
  const me = new THREE.Mesh(g, m); me.receiveShadow = true; G.add(me); return me;
}
const HW = 6.5, HH = 6.3, Z0 = -3, Z1 = 19.5;
const PROF = [[0, 0], [0, 2.8], [1.0, 4.9], [2.1, HH]]; // from the wall out to the ceiling: x offset inward, y
function hold(G) {
  G.add(box(-HW, HW, -0.4, 0, Z0, Z1, MT.deck, { uv: [2.04, 2.04] }));
  for (const s of [-1, 1]) {
    for (let i = 0; i < PROF.length - 1; i++) {
      const a = PROF[i], b = PROF[i + 1];
      slab(G, [s * (HW - a[0]), a[1]], [s * (HW - b[0]), b[1]], Z0, Z1, MT.wall);
    }
    for (let z = Z0 + 0.5; z < Z1; z += 2.1) {
      for (let i = 0; i < PROF.length - 1; i++) { const a = PROF[i], b = PROF[i + 1]; rodBox(G, [s * (HW - a[0] - 0.12), a[1], z], [s * (HW - b[0] - 0.12), b[1], z], 0.22, MT.rib); }
      G.add(box(s * (HW - 0.34) - 0.0, s * (HW - 0.12), 0.0, 0.6, z - 0.12, z + 0.12, MT.rib)); // bracket at the foot
    }
    // a stringer along the wall at the knee of the hull
    rodBox(G, [s * (HW - 0.12), 2.75, Z0], [s * (HW - 0.12), 2.75, Z1], 0.2, MT.rib);
  }
  // the deck above: planks on beams
  G.add(box(-HW + 2.1, HW - 2.1, HH, HH + 0.14, Z0, Z1, MT.plank, { uv: [1.6, 1.6] }));
  for (let z = Z0; z < Z1; z += 1.05) G.add(box(-HW + 2.1, HW - 2.1, HH - 0.32, HH, z, z + 0.24, MT.timber, { uv: [1, 1] }));
  G.add(box(-0.14, 0.14, HH - 0.55, HH - 0.3, Z0, Z1, MT.rib));
  // the aft bulkhead and a hatchway ladder on the left wall
  G.add(box(-HW, HW, 0, HH + 0.1, Z1, Z1 + 0.3, MT.wall, { uv: [1.6, 1.6] }));
  rodBox(G, [-HW + 0.45, 0, 4.4], [-HW + 0.45, 4.2, 4.4], 0.07, MT.iron); rodBox(G, [-HW + 0.45, 0, 5.0], [-HW + 0.45, 4.2, 5.0], 0.07, MT.iron);
  for (let y = 0.4; y < 4.2; y += 0.38) rodBox(G, [-HW + 0.45, y, 4.4], [-HW + 0.45, y, 5.0], 0.05, MT.iron);
  // hold clutter, kept clear of the audience floor: crates and a barrel on the right, beyond the stage corner
  G.add(box(5.0, 6.2, 0, 1.1, 5.2, 6.4, MT.timber, { uv: [1, 1] }), box(5.2, 6.2, 1.1, 1.9, 5.4, 6.3, MT.timber, { uv: [1, 1] }), box(5.1, 6.1, 0, 0.9, 7.0, 7.9, MT.timber, { uv: [1, 1] }));
  cyl(G, [-5.6, 0, 7.4], [-5.6, 1.0, 7.4], 0.42, MT.timber, 14); cyl(G, [-5.6, 0.25, 7.4], [-5.6, 0.3, 7.4], 0.44, MT.iron, 14); cyl(G, [-5.6, 0.7, 7.4], [-5.6, 0.75, 7.4], 0.44, MT.iron, 14);
}
// ---- the theatre
const SZ0 = 9, SZ1 = 16, SH = 0.7, BZ = 16;                  // stage depth range and height; backdrop plane
const RAILY = 5.5, BARY = 4.6, SHAFTZ = 14.3, SHAFTY = 5.8, PS = 1.3;
function theatre(G, anim, lights) {
  G.add(box(-5, 5, 0, SH, SZ0, SZ1, MT.stageF, { uv: [2.04, 2.04] }));
  G.add(box(-5.05, 5.05, 0, SH + 0.02, SZ0 - 0.06, SZ0, MT.timber, { uv: [1, 1] }));
  // the painted sea, battened, and two wings
  G.add(box(-4.9, 4.9, SH, 5.4, BZ, BZ + 0.05, MT.sea, { uv: [9.8, 4.7] }));
  G.add(box(-5.0, 5.0, SH, 5.5, BZ + 0.05, BZ + 0.22, MT.timber, { uv: [1.2, 1.2] }));
  for (const [x, z, sx] of [[-5.15, 11.0, -1], [5.15, 11.0, 1], [-5.2, 13.6, -1], [5.2, 13.6, 1]]) G.add(box(x - 0.4, x + 0.4, SH, 5.0, z, z + 0.07, MT.canvas, { uv: [1.5, 1.5] }), box(x - 0.4 - 0.02, x - 0.4 + 0.06, SH, 5.0, z - 0.04, z + 0.1, MT.timber), box(x + 0.4 - 0.06, x + 0.4 + 0.02, SH, 5.0, z - 0.04, z + 0.1, MT.timber));
  // proscenium: two posts, a swagged valance, a sconce on each post
  for (const s of [-1, 1]) {
    G.add(box(s * 5.3 - 0.22, s * 5.3 + 0.22, 0, HH, SZ0 - 0.1, SZ0 + 0.3, MT.postT, { uv: [1, 1] }));
    const sc = new THREE.Group(); sc.position.copy(V(s * 5.3 - s * 0.3, 2.5, SZ0 - 0.2)); G.add(sc);
    sc.add(box(-0.12, 0.12, -0.2, 0.0, -0.08, 0.08, MT.brass)); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), MT.lamp); gl.position.y = 0.1; sc.add(gl);
    const pl = new THREE.PointLight(0xffd070, 4, 6, 2); pl.position.set(-s * 0.1, 0.1, 0.2); sc.add(pl); lights.push(pl);
  }
  G.add(box(-5.4, 5.4, 5.45, HH, SZ0 - 0.06, SZ0 + 0.04, MT.valance, { uv: [3.6, 0.85] }));
  G.add(box(-5.45, 5.45, HH - 0.12, HH, SZ0 - 0.1, SZ0 + 0.1, MT.timber));
  // a low spill from the footlights onto the audience floor and the stage front, and a work lamp behind the backdrop
  const fill = new THREE.PointLight(0xffd070, 6, 7, 2); fill.position.copy(V(0, 0.5, SZ0 - 1.4)); G.add(fill); lights.push(fill);
  const back = new THREE.PointLight(0xffd070, 12, 9, 2); back.position.copy(V(1.5, 2.6, BZ + 1.6)); G.add(back); lights.push(back);
  G.add(box(1.35, 1.65, 2.5, 2.7, BZ + 1.5, BZ + 1.7, MT.lamp)); rodBox(G, [1.5, 2.7, BZ + 1.6], [1.5, HH, BZ + 1.6], 0.03, MT.iron);
  // footlights: a tin trough along the lip, nine bulbs (the pair nearest the cursor lane is dead), a reflector behind each
  G.add(box(-4.6, 4.6, SH, SH + 0.1, SZ0 + 0.05, SZ0 + 0.5, MT.iron));
  for (let k = 0; k < 9; k++) {
    const x = -3.6 + k * 0.9, dead = k === 3 || k === 4;
    const gl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), dead ? MT.deadlamp : MT.lamp); gl.position.copy(V(x, SH + 0.24, SZ0 + 0.26)); G.add(gl);
    G.add(box(x - 0.17, x + 0.17, SH + 0.1, SH + 0.5, SZ0 + 0.43, SZ0 + 0.47, MT.brass));
  }
  for (const [x, I, sh] of [[-3.2, 36, false], [0, 38, true], [3.2, 36, false]]) {
    const pl = new THREE.PointLight(0xffd870, I, 15, 2); pl.position.copy(V(x, SH + 0.4, SZ0 + 0.7)); G.add(pl); lights.push(pl);
    if (sh) { pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.bias = -0.002; pl.shadow.normalBias = 0.03; pl.shadow.camera.near = 0.3; }
  }
  // ---- the rig: end girders, the rail, trolleys, three control bars, a camshaft with cranks, a flywheel and a drive motor
  for (const s of [-1, 1]) G.add(box(s * 5.0 - 0.1, s * 5.0 + 0.1, RAILY - 0.1, RAILY + 0.2, SZ0 + 0.8, SZ1 - 0.4, MT.iron));
  G.add(box(-5.0, 5.0, RAILY - 0.04, RAILY + 0.2, 12.5, 12.64, MT.iron)); G.add(box(-5.0, 5.0, RAILY + 0.16, RAILY + 0.2, 12.38, 12.76, MT.iron)); G.add(box(-5.0, 5.0, RAILY - 0.1, RAILY - 0.04, 12.4, 12.74, MT.iron));
  G.add(box(-5.0, 5.0, RAILY - 0.1, RAILY + 0.2, SZ1 - 0.5, SZ1 - 0.3, MT.iron));
  const X0S = [-3.8, 0.1, 3.6], units = [];
  X0S.forEach((x0, i) => {
    const ph = i * 2.1, kind = ['disk', 'screen', 'nic'][i];
    const trolley = new THREE.Group(); G.add(trolley); trolley.position.copy(V(x0, RAILY - 0.25, 12.57));
    trolley.add(box(-0.4, 0.4, -0.15, 0.15, -0.2, 0.2, MT.iron)); for (const sx of [-0.3, 0.3]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 10), MT.brass); w.rotation.x = Math.PI / 2; w.position.set(sx, 0.2, 0); trolley.add(w); }
    const bar = new THREE.Group(); G.add(bar);
    bar.add(box(-0.62, 0.62, -0.035, 0.035, -0.035, 0.035, MT.timber), box(-0.035, 0.035, -0.035, 0.035, -0.34, 0.34, MT.timber), box(-0.06, 0.06, 0.035, 0.12, -0.06, 0.06, MT.brass));
    const cord = link(G, MT.cord, 0.05), P = puppet(G, kind, x0, anim, i);
    // crank on the camshaft and its push rod to the back of the bar
    const crank = new THREE.Group(); crank.position.copy(V(x0, SHAFTY, SHAFTZ)); G.add(crank);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.08, 16), MT.brass); disc.rotation.z = Math.PI / 2; crank.add(disc);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 6), MT.steel); pin.rotation.z = Math.PI / 2; pin.position.set(0, 0.2, 0); crank.add(pin);
    const rod = link(G, MT.iron, 0.07, true);
    units.push({ x0, ph, trolley, bar, cord, P, crank, pin, rod });
  });
  // camshaft, bearings, flywheel with spokes, drive belt to a motor box on the right girder
  cyl(G, [-5.0, SHAFTY, SHAFTZ], [5.7, SHAFTY, SHAFTZ], 0.07, MT.steel, 8);
  for (const x of [-4.6, -1.8, 1.8, 4.6]) G.add(box(x - 0.1, x + 0.1, SHAFTY - 0.3, SHAFTY + 0.04, SHAFTZ - 0.1, SHAFTZ + 0.1, MT.iron), box(x - 0.1, x + 0.1, SHAFTY + 0.04, SHAFTY + 0.3, SHAFTZ - 0.02, SHAFTZ + 0.02, MT.iron));
  const fly = new THREE.Group(); fly.position.copy(V(5.3, SHAFTY, SHAFTZ)); G.add(fly);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 8, 24), MT.iron); rim.rotation.y = Math.PI / 2; fly.add(rim);
  for (let k = 0; k < 6; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.1, 0.07), MT.iron); sp.rotation.x = (k * Math.PI) / 6; fly.add(sp); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 10), MT.brass); hub.rotation.z = Math.PI / 2; fly.add(hub);
  G.add(box(5.0, 5.9, 3.5, 4.4, 14.0, 14.9, MT.iron)); rodBox(G, [5.45, 4.4, 14.45], [5.3, SHAFTY - 0.55, SHAFTZ], 0.05, MT.cable);
  anim.push((t) => {
    fly.rotation.x = W0 * t * 2;
    G.updateMatrixWorld(true);
    const inv = G.matrixWorld.clone().invert(), wp = (o, v) => o.localToWorld(v.clone()).applyMatrix4(inv);
    for (const u of units) {
      const th = W0 * t * 2 + u.ph, d = drive(units.indexOf(u), t);
      const tx = u.x0 + d.x;
      u.trolley.position.x = tx;
      u.bar.position.copy(V(tx, BARY, 12.57)); u.bar.rotation.z = d.rz; u.bar.rotation.x = d.rx;
      u.crank.rotation.x = th;
      u.P.pose(t);
      G.updateMatrixWorld(true);
      const b = (x, z) => wp(u.bar, V(x, 0, z)), c0 = b(0, 0);
      u.cord.set(V(tx, RAILY - 0.4, 12.57), c0);
      const S = u.P.pts(wp);
      u.P.strings[0].set(c0, S.top); u.P.strings[1].set(b(-0.58, -0.28), S.handL); u.P.strings[2].set(b(0.58, -0.28), S.handR); u.P.strings[3].set(b(-0.2, 0.3), S.kneeL); u.P.strings[4].set(b(0.2, 0.3), S.kneeR);
      u.rod.set(wp(u.crank, new THREE.Vector3(0, 0.2, 0)), b(0, 0.34));
    }
  });
}
// ---- the puppets: a disk, a screen and a network card on jointed wooden limbs

// ---- marionette physics, baked once per puppet (a fixed-step simulation, 8 warm-up loops, then one 12 s loop recorded at 120 Hz, so every frame time gives the same pose)
const PERIOD = 12, GRAV = 9.81, ss = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const WAY = [[0, 0.38, -0.3, 0.22], [0, -0.34, 0.26, -0.19], [0, 0.3, -0.22, 0.34]]; // where each trolley sits after each of the four moves
// the rig's drive for puppet i at time t: the trolley's offset (four smooth 1.1 s moves per loop), the bar's roll and its pitch
function drive(i, t) {
  const tau = ((((t + i * 1.7) % PERIOD) + PERIOD) % PERIOD), k = Math.floor(tau / 3), W = WAY[i], u = (tau - k * 3) / 1.1;
  const x = W[(k + 3) % 4] + (W[k] - W[(k + 3) % 4]) * ss(u);
  return { x, rz: 0.22 * Math.sin((Math.PI * 2 * t) / 6 + i * 2.1), rx: 0.3 * Math.sin((Math.PI * 2 * t) / 6 + i * 2.1 + 0.8) };
}
function bake(i, x0) {
  const dt = 1 / 240, N = PERIOD * 240, rec = [], PSn = PS;
  let xs = x0, vs = 0, psi = 0, wp = 0;
  const th1 = [0.3, 0.3], w1 = [0, 0], th2 = [0.2, 0.2], w2 = [0, 0], b1 = [0, 0], wb1 = [0, 0], b2 = [0, 0], wb2 = [0, 0];
  th1[0] = -0.3; th2[0] = -0.2;
  const Lc = 1.5, Rsh = 0.8, L1 = 0.45 * PSn, Le1 = 0.4, Le2 = 0.35, Le3 = 0.45, Le4 = 0.4;
  for (let step = 0; step < 9 * N; step++) {
    const t = step * dt, d = drive(i, t), xbar = x0 + d.x;
    const as = -3.4 * 3.4 * (xs - xbar) - 2 * 0.35 * 3.4 * vs;
    const apsi = -(GRAV / Lc) * psi - 0.9 * wp - as / Lc;
    for (let k = 0; k < 2; k++) {
      const sg = k === 0 ? -1 : 1, ash = as + Rsh * apsi;
      const yEnd = sg * 0.58 * Math.sin(d.rz), tt = psi + sg * (0.3 + 5 * yEnd);
      const a1 = -(GRAV / Le1) * th1[k] - 0.6 * w1[k] - ash / Le1 + 16 * (tt - th1[k]);
      const a2 = -(GRAV / Le2) * th2[k] - 0.5 * w2[k] - (ash + L1 * a1) / Le2 - 6 * (th2[k] - th1[k]);
      w1[k] += a1 * dt; th1[k] += w1[k] * dt; w2[k] += a2 * dt; th2[k] += w2[k] * dt;
      // the arms stay outside the body: an upper arm at least 0.05 rad out, a forearm no further in than straight down
      const o1 = sg * (th1[k] - psi); if (o1 < 0.05) { th1[k] = psi + sg * 0.05; if (sg * w1[k] < 0) w1[k] = 0; } if (o1 > 1.5) { th1[k] = psi + sg * 1.5; w1[k] = 0; }
      const o2 = sg * (th2[k] - psi); if (o2 < 0) { th2[k] = psi; if (sg * w2[k] < 0) w2[k] = 0; } if (o2 > 2.0) { th2[k] = psi + sg * 2.0; w2[k] = 0; }
      const bt = (k === 0 ? 1 : -1) * 0.5 * Math.sin((Math.PI * 2 * t) / 6 + i * 2.1);
      const ab1 = -(GRAV / Le3) * b1[k] - 0.8 * wb1[k] + 14 * (bt - b1[k]);
      const ab2 = -(GRAV / Le4) * b2[k] - 0.5 * wb2[k] - 5 * (b2[k] - b1[k]);
      wb1[k] += ab1 * dt; b1[k] += wb1[k] * dt; wb2[k] += ab2 * dt; b2[k] += wb2[k] * dt;
      if (b2[k] < b1[k]) { b2[k] = b1[k]; if (wb2[k] < wb1[k]) wb2[k] = wb1[k]; } // a knee only bends backward
    }
    wp += apsi * dt; psi += wp * dt; if (Math.abs(psi) > 0.4) { psi = Math.sign(psi) * 0.4; wp = 0; }
    vs += as * dt; xs += vs * dt;
    if (step >= 8 * N && (step - 8 * N) % 2 === 0) rec.push([xs, psi, th1[0], th1[1], th2[0], th2[1], b1[0], b1[1], b2[0], b2[1]]);
  }
  return (t) => { const n = rec.length, f = ((((t % PERIOD) + PERIOD) % PERIOD) / PERIOD) * n, a = Math.floor(f) % n, b = (a + 1) % n, u = f - Math.floor(f); return rec[a].map((v, j) => v + (rec[b][j] - v) * u); };
}
function limbs(pg, S) {
  const arms = [], legs = [], cy = (r, L, m, y, g) => { const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 6), m); me.position.y = y; me.castShadow = true; g.add(me); };
  for (const s of [-1, 1]) {
    const a = new THREE.Group(); a.position.copy(V(s * S.sx, S.sy, 0)); pg.add(a);
    cy(0.06, 0.45, MT.timber, -0.225, a); a.add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), MT.brass));
    const e = new THREE.Group(); e.position.y = -0.45; a.add(e);
    e.add(new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), MT.brass)); cy(0.055, 0.4, MT.timber, -0.2, e);
    const mt = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.1), MT.timber); mt.position.y = -0.45; mt.castShadow = true; e.add(mt);
    arms.push({ sh: a, el: e });
    const l = new THREE.Group(); l.position.copy(V(s * S.hx, S.hy, 0)); pg.add(l);
    cy(0.07, S.legL / 2, MT.timber, -S.legL / 4, l); l.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), MT.brass));
    const kn = new THREE.Group(); kn.position.y = -S.legL / 2; l.add(kn);
    kn.add(new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), MT.brass)); cy(0.06, S.legL / 2, MT.timber, -S.legL / 4, kn);
    const bt = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.4), MT.iron); bt.position.set(0, -S.legL / 2 - 0.06, -0.06); bt.castShadow = true; kn.add(bt);
    legs.push({ hip: l, kn });
  }
  return { arms, legs };
}
function puppet(G, kind, x0, anim, idx) {
  const pg = new THREE.Group(); pg.scale.setScalar(PS); G.add(pg);
  const strings = [0, 1, 2, 3, 4].map(() => link(G, MT.string, 0.045));
  const S = { disk: { sx: 0.88, sy: 1.8, hx: 0.32, hy: 0.7, legL: 0.5, top: 2.42 }, screen: { sx: 0.86, sy: 1.75, hx: 0.3, hy: 0.9, legL: 0.68, top: 2.3 }, nic: { sx: 0.98, sy: 1.75, hx: 0.34, hy: 0.98, legL: 0.76, top: 2.28 } }[kind];
  const { arms, legs } = limbs(pg, S);
  const m = (g, mt, x, y, z) => { const me = K.shadowed(new THREE.Mesh(g, mt)); me.position.set(x, y, -z); pg.add(me); return me; };
  const bx = (w, h, d, mt, x, y, z) => m(new THREE.BoxGeometry(w, h, d), mt, x, y, z);
  let spin = null, arm = null;
  if (kind === 'disk') {
    bx(1.6, 1.6, 0.34, MT.iron, 0, 1.5, 0.02);
    spin = m(new THREE.CylinderGeometry(0.66, 0.66, 0.1, 28), MT.platter, 0, 1.5, -0.2); spin.rotation.x = Math.PI / 2; spin.castShadow = false;
    m(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 10), MT.brass, 0, 1.5, -0.27).rotation.x = Math.PI / 2;
    arm = new THREE.Group(); arm.position.copy(V(0.62, 2.0, -0.34)); pg.add(arm);
    arm.add(rodBoxLocal(0, 0, 0, -0.55, -0.62, 0, 0.06, MT.steel), rodBoxLocal(-0.55, -0.62, 0, -0.62, -0.72, 0, 0.1, MT.brass));
    bx(0.9, 0.2, 0.04, MT.label('DISK 0', 0.1, 0.92), 0, 0.82, -0.17);
    bx(0.14, 0.2, 0.2, MT.brass, 0, 2.38, 0);
  } else if (kind === 'screen') {
    bx(1.6, 1.3, 0.55, MT.iron, 0, 1.55, 0.18);
    bx(1.0, 0.9, 0.7, MT.iron, 0, 1.55, 0.7);
    bx(1.28, 0.98, 0.05, MT.screenM, 0, 1.6, -0.12);
    bx(0.16, 0.12, 0.08, MT.brass, 0.5, 1.0, -0.12); bx(0.16, 0.12, 0.08, MT.brass, 0.7, 1.0, -0.12);
    bx(0.14, 0.2, 0.2, MT.brass, 0, 2.28, 0.3);
  } else {
    bx(1.9, 1.3, 0.08, MT.board, 0, 1.6, 0);
    for (const [x, y, w, h] of [[-0.55, 1.95, 0.55, 0.4], [0.35, 2.0, 0.65, 0.4], [0.1, 1.4, 0.4, 0.4]]) bx(w, h, 0.14, MT.chip, x, y, -0.08);
    for (let k = 0; k < 9; k++) bx(0.11, 0.26, 0.04, MT.fingers, -0.78 + k * 0.2, 1.1, -0.0);
    bx(0.08, 1.4, 0.3, MT.steel, -0.99, 1.65, -0.04);
    bx(0.42, 0.32, 0.36, MT.iron, 1.0, 1.5, -0.06); bx(0.3, 0.2, 0.02, MT.dark, 1.0, 1.5, -0.25);
    bx(0.9, 0.2, 0.05, MT.label('NIC 0', 0.1, 0.92), -0.05, 1.3, -0.07);
    bx(0.14, 0.2, 0.2, MT.brass, 0, 2.26, 0);
    // the network cable: out of the port, round behind the card and down toward the floor
    const cb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(1.2, 1.5, 0.0), V(1.55, 1.35, 0.3), V(1.5, 0.9, 0.6), V(1.2, 0.3, 0.4), V(0.9, 0.1, 0.2)]), 20, 0.05, 6, false), MT.cable); cb.castShadow = true; pg.add(cb);
  }
  function rodBoxLocal(x0, y0, z0, x1, y1, z1, w, mt) { const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1), d = b.clone().sub(a); const me = new THREE.Mesh(new THREE.BoxGeometry(w, d.length(), w), mt); me.position.copy(a).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(UP, d.normalize()); return me; }
  const zc = 12.5, play = bake(idx, x0), Htop = S.top + 0.12, feet = S.hy - S.legL - 0.14, y0 = SH - PS * feet + 0.01;
  return {
    pg, strings,
    // the pose at time t: the head string is the pivot; the body, arms and legs are the baked pendulum chain
    pose(t) {
      const [xs, psi, a10, a11, a20, a21, l10, l11, l20, l21] = play(t), yH = y0 + PS * Htop;
      pg.rotation.z = psi; pg.rotation.y = 0.5 * psi;
      pg.position.copy(V(xs + PS * Htop * Math.sin(psi), yH - PS * Htop * Math.cos(psi), zc));
      arms[0].sh.rotation.z = a10 - psi; arms[1].sh.rotation.z = a11 - psi; arms[0].el.rotation.z = a20 - a10; arms[1].el.rotation.z = a21 - a11;
      legs[0].hip.rotation.x = l10; legs[1].hip.rotation.x = l11; legs[0].kn.rotation.x = l20 - l10; legs[1].kn.rotation.x = l21 - l11;
      if (spin) spin.rotation.y = -W0 * t * 2;
      if (arm) arm.rotation.z = 0.06 * Math.sin(W0 * t * 2 + idx * 2.1);
    },
    pts(wp) { return { top: wp(pg, V(0, Htop, 0)), handL: wp(arms[0].el, new THREE.Vector3(0, -0.5, 0)), handR: wp(arms[1].el, new THREE.Vector3(0, -0.5, 0)), kneeL: wp(legs[0].kn, new THREE.Vector3(0, 0, 0)), kneeR: wp(legs[1].kn, new THREE.Vector3(0, 0, 0)) }; },
  };
}
// ---- titles (round 15; round 17: the game's title face at about one texel a screen pixel, lamps of their own)
const TITLE_NAME = 'Virtual devices', TITLE_REC = 'T1';
const TITLE_DESIGNED = { T1: 'as', T2: 'upper', T3: 'upper' };
// a mask from the titles kit, centred in a W x H texture; L(x, y) is true on ink
function maskIn(m, W, H, what) {
  if (m.w > W || m.h > H) throw new Error(`vmm/z4-3t: ${what} ${m.w}x${m.h} does not fit ${W}x${H}`);
  const x0 = Math.floor((W - m.w) / 2), y0 = Math.floor((H - m.h) / 2);
  return (x, y) => { const u = x - x0, v = y - y0; return u >= 0 && v >= 0 && u < m.w && v < m.h && m.bits[v * m.w + u] === 1; };
}
function plane(G, w, h, m, x, y, z) { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.copy(V(x, y, z)); G.add(me); return me; }
// a crisp texture (one texel is drawn as one, no mip blur) in one palette band
function texMat(band, colour, glow, W, H, f) {
  const t = K.canvasTex(W, f, { h: H }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  const m = mat(PAL.band(band), colour, { map: t, flat: colour }); m.userData.bandName = band;
  if (glow) { m.emissive = new THREE.Color(glow); m.emissiveMap = t; }
  return m;
}
// a small hooded lamp on a brass arm, out from (x, y, z) toward the audience by `out`, lighting what is behind it
function signLamp(G, x, y, z, out, I, range) {
  G.add(box(x - 0.015, x + 0.015, y, y + 0.16, z - 0.015, z + 0.015, MT.brass));
  G.add(box(x - 0.015, x + 0.015, y + 0.13, y + 0.16, z - out, z, MT.brass));
  G.add(box(x - 0.08, x + 0.08, y + 0.06, y + 0.17, z - out - 0.08, z - out + 0.08, MT.iron));
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), MT.lamp); b.position.copy(V(x, y + 0.05, z - out)); G.add(b);
  const pl = new THREE.PointLight(0xffd070, I, range, 2); pl.position.copy(V(x, y + 0.02, z - out + 0.05)); G.add(pl);
}
// T1: a painted nameboard hung on two chains from a deck beam in front of the stage, gilt letters on black, a moulded
// rim, and two hooded show lamps on brass arms over it (like a travelling puppet show's name board)
function titleBoard(G, text) {
  const W = 150, H = 20, L = maskIn(TK.mask(text, { font: 'nullion' }), W - 8, H, 'title'); // the board is ~150 px wide in the pick
  const Lc = (x, y) => L(x - 4, y);
  const m = texMat('paint', '#e8c850', null, W, H, (x, y) => {
    const e = Math.min(x, y, W - 1 - x, H - 1 - y);
    if (e === 0) return 0.3; if (e === 2) return 0.5;                     // the rim's edge and a gilt pinstripe
    if (Lc(x, y)) return Lc(x, y + 1) ? 0.98 : 0.72;                      // gilt, its lower edge shaded as a signwriter would
    if (Lc(x - 1, y - 1)) return 0.02;                                    // the painted drop shadow
    return 0.1 + (h2(x >> 3, y) - 0.5) * 0.03;
  });
  const z = 8.6, y0 = 4.42, y1 = 4.88, hw = 1.78;
  G.add(box(-hw - 0.05, hw + 0.05, y0 - 0.05, y1 + 0.05, z - 0.04, z + 0.06, MT.postT));
  plane(G, hw * 2, y1 - y0, m, 0, (y0 + y1) / 2, z - 0.045);
  // the moulded rim, proud of the face
  G.add(box(-hw - 0.05, hw + 0.05, y1, y1 + 0.05, z - 0.09, z - 0.04, MT.postT)); G.add(box(-hw - 0.05, hw + 0.05, y0 - 0.05, y0, z - 0.09, z - 0.04, MT.postT));
  for (const s of [-1, 1]) G.add(box(s * hw - 0.05, s * hw + 0.05, y0 - 0.05, y1 + 0.05, z - 0.09, z - 0.04, MT.postT));
  for (const s of [-1, 1]) { // chains to the underside of the deck beam (z 8.55..8.79, y 5.98)
    G.add(box(s * 1.4 - 0.05, s * 1.4 + 0.05, y1 + 0.05, y1 + 0.12, z - 0.03, z + 0.03, MT.brass));
    for (let y = y1 + 0.12; y < 5.98; y += 0.12) G.add(box(s * 1.4 - 0.025, s * 1.4 + 0.025, y, y + 0.1, z - 0.03, z + 0.03, MT.iron));
    signLamp(G, s * 0.8, y1 + 0.05, z - 0.06, 0.62, 2.6, 2.6);
  }
}
// T2: lamp-box letters standing on the fly rail, split either side of the keel beam; the boxes are as wide as their word
function titleRail(G, text) {
  const words = text.split(' '), z = 12.3, y0 = 5.7, tx = 0.045; // just in front of the rail's flange // a texel is about a screen pixel at the rail
  const sized = words.map((wd) => { const mk = TK.mask(wd, { font: 'nullion' }); return { mk, W: mk.w + 8, H: 13 }; });
  sized.forEach(({ mk, W, H }, i) => {
    const L = maskIn(mk, W, H, 'title word'), hw = (W * tx) / 2, ht = H * tx;
    const m = texMat('paint', '#fff096', '#8a7a40', W, H, (x, y) => (L(x, y) ? 1 : Math.min(x, y, W - 1 - x, H - 1 - y) < 1 ? 0.22 : 0.03));
    const cx = (i === 0 ? -1 : 1) * (hw + 0.3), yt = y0 + 0.28, yb = yt - ht; // hung on the rail's front, its top a little above it
    G.add(box(cx - hw - 0.04, cx + hw + 0.04, yb - 0.04, yt + 0.04, z, z + 0.07, MT.iron));
    plane(G, hw * 2, ht, m, cx, (yb + yt) / 2, z - 0.005);
    for (const s of [-1, 1]) G.add(box(cx + s * (hw - 0.2) - 0.05, cx + s * (hw - 0.2) + 0.05, y0, y0 + 0.04, z + 0.07, 12.62, MT.brass)); // brackets resting on the rail
  });
}
// T3: cloth flags, one letter each, on a line slung under a deck beam above the stage; they sway a little; a work lamp
// hangs from the beam in front of them
function titleBunting(G, text, anim) {
  const chars = [...text], n = chars.length, z = 11.8, xa = -4.2, xb = 4.2, ytie = 5.98, sag = 0.36, step = 0.52;
  const yAt = (x) => ytie - sag * (1 - (x / xb) ** 2);
  const pts = []; for (let k = 0; k <= 24; k++) { const x = xa + ((xb - xa) * k) / 24; pts.push(V(x, yAt(x), z)); }
  const line = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.018, 4, false), MT.cord); G.add(line);
  const flags = [];
  chars.forEach((ch, k) => {
    const x = (k - (n - 1) / 2) * step; if (ch === ' ') return;
    const W = 11, H = 13, L = maskIn(TK.mask(ch, { font: 'nullion' }), W, H - 2, 'flag letter'); // about a texel a screen pixel
    const m = texMat('canvas', '#f0dc80', '#3a2e0c', W, H, (u, v) => (v < 2 ? 0.55 : L(u, v - 2) ? 0.08 : 0.92 + (h2(u, v + k) - 0.5) * 0.04));
    m.side = THREE.DoubleSide;
    const pv = new THREE.Group(); pv.position.copy(V(x, yAt(x) - 0.01, z)); G.add(pv);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.52), m); f.position.y = -0.26; pv.add(f);
    flags.push({ pv, k });
  });
  const pl = new THREE.PointLight(0xffd070, 2.2, 5, 2); pl.position.copy(V(0, 5.2, z - 1.2)); G.add(pl);
  anim.push((t) => { for (const f of flags) f.pv.rotation.x = 0.12 * Math.sin(W0 * t * 2 + f.k * 0.7); });
}
const worlds = new Map();
TK.onCase('vmm', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = [], lights = []; scene.add(G);
  hold(G); theatre(G, anim, lights);
  const titleGroups = [];
  for (const [id, build] of [['T1', titleBoard], ['T2', titleRail], ['T3', titleBunting]]) { const g = new THREE.Group(); G.add(g); build(g, TK.cased('vmm', TITLE_NAME, TITLE_DESIGNED[id]), anim); titleGroups.push([id, g]); }
  scene.add(new THREE.AmbientLight(0xffd070, 0.1));
  scene.fog = new THREE.Fog(0x0c0900, 15, 34);
  const cm = new THREE.Matrix4().compose(V(P.cx, P.eye, P.cz), new THREE.Quaternion().setFromAxisAngle(UP, P.yaw), new THREE.Vector3(1, 1, 1));
  G.matrixAutoUpdate = false; G.matrix.copy(new THREE.Matrix4().makeTranslation(0, P.eye, 0).multiply(cm.clone().invert())); G.matrixWorldNeedsUpdate = true;
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, near: 0.1, far: 80 });
  const w = { scene, cam, titleGroups, update: (t) => { for (const a of anim) a(t); } };
  worlds.set(key, w); return w;
}
const DEF = { cx: 0, cz: 2, yaw: 0, eye: 1.3, vx: 180, vy: 85, f: 190 };
function paint(img, fl, P, t, mask) {
  const p = { ...DEF, ...P }, w = world(p), on = fl.motion !== false;
  const cur = window.SP_TITLE?.['vmm'] ?? TITLE_REC;
  if (!w.titleGroups.some(([id]) => id === cur)) throw new Error(`vmm/z4-3t: no title variant ${cur}`);
  for (const [id, g] of w.titleGroups) g.visible = id === cur;
  w.update(on ? t : 0);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('vmm/z4-3t', w.scene.children[0], w.cam, on ? t : 0, { K, PAL, R: { ...R, critter: CRIT[0] } }); } // on the stage's own group, so routes are in hold coordinates
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.08, grain: 0.012, edge: 0.45, crease: 0.2, ao: 0.4 });
}
SCENES['vmm/z4-3t'] = {
  title: 'VMM: the puppet theatre, jointed marionettes (Z4, three.js)',
  name: 'Puppet theatre, close and front on',
  card: 'Z4 = Z with (owner, round 11: "iterate/try different physics of the puppet theater, put it closer up like shot 8 but front on, and make the puppets more animated/properly rigged with physics and far smaller props that aren\u2019t just strewn about"): the camera is close and square to the stage, a little above the footlights; each marionette is jointed (body hung from its head string, two-part arms, two-part legs with knees that bend one way) and moves by a baked pendulum and spring simulation driven by its control bar (the trolley slides in four smooth moves, the bar rolls and pitches), so a move makes the body swing and the arms and legs trail, overshoot and settle; the game props sit small and in a row on the stage apron in front of the puppets. Z: a small marionette stage set up in a ship\u2019s hold, below the mine: a disk, a screen and a network card, each a real device made into a puppet (a platter that spins, a stencilled label, a cable tail), hang by strings from three control bars on a rail overhead. No hands work them: a camshaft with cranks, a flywheel and a motor drive the bars, so the fake devices dance by themselves. Sodium footlights along the stage lip light them from below and throw their shadows on a painted night-sea backdrop; steel ribs, plank deck and a swagged valance close the hold. Loops every 12 s. Sound: plank deck, steel, brass, iron, painted wood and cloth puppets, painted backdrop · small (a ship\'s hold) · the marionettes swing on their strings and the trolleys slide in four 1.1 s moves, the bars roll and nod (6 s), the flywheel, cranks and disk platter turn (6 s a turn), all looping every 12 s. Round 15, titles: the layer\u2019s name was added in three variants built into the hold; the recommended one, the painted nameboard over the stage, is shown by default. Round 17, titles: the letters are now in the game\u2019s own title face at full detail, each title has its own light, and the name can be shown in any letter case.',
  layer: 'vmm', mode: 'sodium', customPal: null,
  s2: { default: 0.85, lamp: 0.98 },
  ramps: R,
  takes: [
    { id: 'Z8', name: 'Strings, springs and pendulums', area: 'motion', refs: ['r1', 'r7'],
      seen: 'A marionette hangs from a head string and swings like a pendulum when the controller moves; its limbs trail the body (r1); the R.U.R. machine is all joints (r7).',
      rule: 'A puppet moves only because something above pulls: the body lags the bar, the arms and legs lag the body, and everything settles.',
      apply: 'A fixed-step simulation per puppet: spring-lagged head string, body pendulum, two-link arms and legs with soft strings to the bar, joint limits so nothing clips; baked and looped every 12 s.' },
    { id: 'Z9', name: 'Front on, close, props on the apron', area: 'form', refs: ['r3', 'r2'],
      seen: 'A proscenium is seen square on, a flat frame round a lit box (r3).',
      rule: 'Square to the stage the picture is symmetrical and calm, and the apron is a natural shelf for the day\u2019s props.',
      apply: 'Camera at 3.2 m, 3.5 m from the origin, looking straight down the hold; the props stand small and in a line on the apron behind the footlights.' },
    { id: 'Z1', name: 'A theatre in a hold', area: 'form', refs: ['r1', 'r2', 'r3'],
      seen: 'A marionette stage is a shallow box under a pelmet with strings rising out of frame (r1); a ship\u2019s hold is ribs and a plated floor (r2); a proscenium is posts and a swagged valance (r3).',
      rule: 'A stage inside a hold reads at once: a framed lit box in a dark ribbed space.',
      apply: 'Steel ribs and plank deck round a raised stage with two posts, a scalloped valance and wings.' },
    { id: 'Z2', name: 'Fake devices on strings', area: 'subject', refs: ['r1', 'r7'],
      seen: 'The Bain stage shows jointed figures hung on strings (r1); the R.U.R. poster makes a machine into a character (r7).',
      rule: 'The hypervisor shows guests devices that are only performed: a puppet is a device that moves because something above pulls.',
      apply: 'A spinning-platter disk, a lit screen and a network card with a cable tail, each with wooden arms, legs and a stencilled label.' },
    { id: 'Z3', name: 'No hands on the rig', area: 'form', refs: ['r5', 'r7'],
      seen: 'Line shafting runs a whole room from one motor (r5); the poster\u2019s machine has gears and no maker in sight (r7).',
      rule: 'The puppeteer is the machine: say it with the drive, not a person.',
      apply: 'A rail with trolleys, three control bars, a camshaft with cranks and push rods, a flywheel and a motor.' },
    { id: 'Z4', name: 'Footlights as the sun', area: 'light', refs: ['r3', 'r6'],
      seen: 'Piranesi lights a vault from one low lamp (r6); the Morosco stage is black beyond the arch (r3).',
      rule: 'Light from below, in a row, is the stage\u2019s own: faces glow, shadows leap up the back wall, the hold stays black.',
      apply: 'Nine sodium bulbs in a trough, three point lights (the middle casts), two sconces; the roof falls to black.' },
    { id: 'Z5', name: 'A painted sea behind', area: 'texture', refs: ['r1', 'r8'],
      seen: 'Stage flats are painted cloth with one pale light source in them (r1); the hive is a few near-blacks and one amber (r8).',
      rule: 'A painted sea on a flat is the fake of the real one outside the hull.',
      apply: 'A night-sea backdrop: moon, schooner and shrinking wave rows, framed by battens.' },
    { id: 'Z7', name: 'A rig that runs by itself', area: 'motion', refs: ['r5', 'r7'],
      seen: 'Shafting and belts drive a whole floor with nobody in sight (r5); the R.U.R. machine is all gear and teeth (r7).',
      rule: 'Motion is the puppeteer: slow, mechanical, looping, and calm at the cursor lane.',
      apply: 'Flywheel and camshaft turn, cranks push the bars to roll and nod, puppets swing arms and legs, the disk platter spins; loops every 12 s.' },
    { id: 'Z6', name: 'Sodium, mostly black', area: 'palette', refs: ['r8', 'r9'],
      seen: 'The hive is near-black with amber (r8); plywood has pale warm grain (r9).',
      rule: 'Black carries the room; gold only where light lands; pale only in bulbs, strings and the screen.',
      apply: 'Sodium four colours; strings and the screen are the palest things after the bulbs.' },
  ],
  thumbs: [
    { label: 'front on and close: the stage, the three marionettes and the apron (the pick)', cx: 0, cz: 3.5, yaw: 0, eye: 3.2, vx: 170, vy: 75, f: 210, floor: [0, 300, 140, 149] },
    { label: 'front on, nearer: the puppets from the apron', cx: 0, cz: 5.6, yaw: 0, eye: 2.6, vx: 170, vy: 82, f: 230, floor: [0, 300, 145, 154] },
    { label: 'front on and high: the rig above the stage', cx: 0, cz: 3.0, yaw: 0, eye: 4.4, vx: 170, vy: 62, f: 200, floor: [0, 300, 144, 162] },
    { label: 'the disk and the screen up close, square to them', cx: -1.5, cz: 6.8, yaw: 0, eye: 2.0, vx: 170, vy: 85, f: 280, floor: [0, 300, 150, 166] },
    { label: 'low from the audience floor', cx: 0, cz: 2.0, yaw: 0, eye: 1.5, vx: 170, vy: 88, f: 190, floor: [0, 300, 143, 160] },
    { label: 'from the right of the stage, a quarter view', cx: 4.0, cz: 4.0, yaw: 0.5, eye: 2.8, vx: 170, vy: 78, f: 190, floor: [0, 300, 143, 160] },
  ],
  titleCase: true,
  titles: [
    { id: 'T1', name: 'Painted nameboard over the stage', how: 'Round 17: a black board with gilt letters in the game\u2019s own title face, shaded and with a painted shadow as a signwriter would do it, like a travelling puppet show\u2019s name board, in a raised moulded rim, hung on two chains from a deck beam just in front of the stage and lit by two small hooded show lamps on brass arms over it.', rec: true, why: 'It is the largest and plainest of the three, hangs where a show\u2019s name board would, covers nothing but the dark deck above the rig, and its own lamps light the gilt evenly so the fine letters read crisply against the black.' },
    { id: 'T2', name: 'Lit letters on the fly rail', how: 'Round 17: lamp-box capitals in the game\u2019s title face, like the lit name over a fairground ride, set on brackets resting on the rail that carries the puppets\u2019 trolleys, one word either side of the keel beam, each box as wide as its word.' },
    { id: 'T3', name: 'Letter flags on a line', how: 'Round 17: cloth flags with one letter each in the game\u2019s title face, like a fete\u2019s bunting, slung on a line under a deck beam above the stage, swaying a little, lit by a work lamp hung in front of them.' },
  ],
  pick: 0, pickWhy: 'The owner picked the high close view of the stage (shot 8) and asked for it front on: from a little above the footlights, square to the stage, the three marionettes fill the middle, the rig and the sea backdrop frame them, and the apron in front is clear floor for the props.',
  landed: {
    Z8: 'yes: the puppets are jointed (body, upper and lower arms, thighs and shins, knees bending one way) and swing on a baked pendulum/spring simulation; see the motion frames.',
    Z9: 'yes: the camera is close and square to the stage; the apron in front of the puppets holds the props.',
    Z1: 'yes: a framed, lit stage with posts, a scalloped valance and wings sits inside a ribbed hold with a plank deck overhead; the audience floor in front is bare',
    Z2: 'yes: a platter disk that spins, a lit screen with text lines and a network card with a cable tail hang as puppets with wooden arms and legs; the stencils read at close range, less so in the pick',
    Z3: 'yes: trolleys on a rail, three control bars, cords and strings, a camshaft with cranks and a flywheel are visible above the stage; no person anywhere',
    Z4: 'partly: nine sodium footlights (the two nearest the cursor lane dead) light the puppets from below and the roof falls to black; the shadows on the backdrop are weak',
    Z5: 'partly: the painted night-sea backdrop shows its moon and a few wave rows between the puppets, but is mostly dark in the pick',
    Z6: 'yes: dark values dominate, gold only where the footlights land, pale only in bulbs, strings and the screen',
    Z7: 'yes: the platter turns, the bars roll and nod, arms and legs swing and the flywheel spins; it loops every 12 s; the cursor lane holds the dark apron and floor',
  },
  render() { return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
