// kernel-entry/z3t: Z = Y moved into the dark and made physical (round 10). Owner: "dim this more... don't make the kernel bright and
// cheery. here a bright skylight has returned. also, animate the shaft dropping the cage down (fairly quickly) and then raising it
// back up (quickly), with the door opening accordingly. props here are overlapping on top of things to create impossible geometry:
// maybe make them exist in the space, physically".
// What changed from Y: the roof is closed (a tall headframe house, no sky, no sun), the light is a few pendant and wall lamps with
// short ranges and dim fill, accents (cage lamp, signal lamps, cabin screens, trace lines) are emissive for bloom; the cage drops
// down the shaft and comes back up in a looping 6 s cycle, the cage gate and barrier closing before the drop and opening after;
// the camera stands back so the floor in front of the collar is clear for the props, with a pendant lamp over each prop patch;
// brackets, chains, bulbs and board are mounted on real surfaces, the rope meets the sheave at its tangent.
// Scene coordinates: x right, y up from the bank floor, z away from the eye; the shaft is centred on x 0, z 6.
{
const K = T3, { THREE, V, box, mat, hash2, tnoise, canvasTex } = K;
const TAU = Math.PI * 2;
const S = { x: 0, z: 6, hx: 1.7, hz: 1.3 };               // the collar's mouth (half sizes)
const HALL = { x0: -9, x1: 9, z0: -3, z1: 15, roof: 15.6 };   // a tall headframe house: the sheave is under its roof
const CAGE = { hx: 1.35, hz: 1.1, h: 2.4 };
const SHEAVE = { y: 12.0, z: 7.8, r: 1.8 };
const LEG = { x: 3.4, zf: 3.6, zb: 8.4, top: 14.4 };
const CYCLE = 6;   // seconds: rest 0-2.2, close 2.2-2.7, drop 2.7-3.7, below 3.7-4.4, rise 4.4-5.3 (slows at the top), open 5.3-5.8, rest
const R = {
  brick: ['#2a1a14', '#4c2817', '#79421e', '#a3522a', '#c8703a', '#e2a272'],
  steel: ['#1c1410', '#3a2a22', '#5a463a', '#7e6a5a', '#a8927e', '#cfc0ac'],
  iron: ['#1c1410', '#3a2a22', '#5a463a', '#7e6a5a', '#a8927e'],
  timber: ['#1c1410', '#4c2817', '#79421e', '#a36328', '#c68b39'],
  redlead: ['#3a1a10', '#79421e', '#a3522a', '#c8703a', '#e8944e'],
  rock: ['#1c1410', '#3a2a22', '#5a463a', '#4c2817'],
  lamp: ['#79421e', '#a36328', '#c68b39', '#deb95c', '#efdf91'],
  lampG: ['#29522f', '#437746', '#6e9e63', '#a6c78e'],
  lampR: ['#702722', '#993a31', '#bd6251', '#d6917a'],
  glass: ['#243a48', '#4a7088', '#8cb8cc', '#d4eef6'],
  brasz: ['#4c3410', '#79581c', '#b08a30', '#e0bc58', '#f6e49a'],
  stone: ['#3a3430', '#5e564e', '#8a8076', '#b8ae9e', '#e0d8c8'],
  cloth: ['#2a3a2c', '#45603e', '#6e8a50', '#a8bd78'],
  screen: ['#16322c', '#2e7a5c', '#58c090', '#b4f0cc'],
  trace: ['#3a6a80', '#6aa8c0', '#a8dcec', '#e4f8ff'],
  wet: ['#1c1410', '#3a2a22', '#4a5a6a', '#7a96b0'],
};
const BANDS = Object.keys(R).map((name) => ({ name, ramps: [R[name]], cool: false }));
// props page only in effect: the critters' own band (the Syscall Clerk's cyan, brass and grey; the courier's magenta, pale and red),
// used by nothing in the set piece
const CRIT_RAMPS = (() => { const p = SP_PAL['cga16-muted']; return [p.cyan.slice(), p.warm.slice(2), p.grey.slice(2, 6), [p.grey[0], p.grey[1]], p.magenta.slice(), [p.warm[4], p.warm[5], p.grey[6]], p.red.slice(1)]; })();
R.critter = CRIT_RAMPS.flat(); BANDS.push({ name: 'critter', ramp: 'steel', ramps: CRIT_RAMPS, cool: false }); // ramp: the material id the grade sees
let PAL = null, MT = null, PUD = [];
const n01 = (x, y, p) => tnoise(x, y, p) - 0.5;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'cga16-muted' });
  // brick: 0.15 m courses, 0.45 m stretchers, staggered, dark mortar, a patch of soot now and then
  const brick = canvasTex(64, (x, y) => {
    const row = y >> 2, off = (row & 1) * 6, u = (x + off) % 12;
    if (y % 4 === 0 || u === 0) return 0.58;
    const bi = (x + off) / 12 | 0, dia = ((bi + row) % 8 === 0) ? -0.22 : 0;                 // dark glazed bricks in a diamond lattice
    const band = (row % 14 === 12 || row % 14 === 13) ? -0.2 : 0;                              // a glazed course every 14
    return 0.92 + dia + band + (hash2(bi, row) - 0.5) * 0.28 + n01(x / 12, y / 6, 6) * 0.12;
  });
  // timber planks along the length: a seam each board, butts staggered
  const planks = canvasTex(64, (x, y) => { const k = y >> 3; if (y % 8 === 0) return 0.6; if (((x + hash2(k, 3) * 64) % 64) < 1.5) return 0.62; return 0.9 + (hash2(k, 7) - 0.5) * 0.14 + n01(x / 14, y / 8, 4) * 0.08; });
  // riveted plate: a seam every 1.2 m and a row of rivet heads along it
  const plate = canvasTex(64, (x, y) => { if (x % 32 < 1 || y % 32 < 1) return 0.62; if ((x % 32 === 4 || x % 32 === 28) && y % 6 === 3) return 1.0; if (y % 32 === 4 || y % 32 === 28) { if (x % 6 === 3) return 1.0; } return 0.84 + n01(x / 9, y / 9, 7) * 0.12; });
  const checker = canvasTex(64, (x, y) => { const a = ((x >> 3) + (y >> 3)) & 1; return 0.78 + 0.14 * a + n01(x / 9, y / 9, 7) * 0.08; });
  // hazard stripes (diagonal) for the coaming top and barrier posts
  const hazard = canvasTex(64, (x, y) => { const d = ((x + y) >> 3) & 1; return 0.55 + 0.45 * d + n01(x / 8, y / 8, 5) * 0.06; });
  // streaked rust for the iron: vertical runs of staining
  const rustier = canvasTex(32, (x, y) => 0.8 + n01(x / 2, y / 14, 11) * 0.34 + n01(x / 5, y / 5, 3) * 0.1);
  const marbleT = canvasTex(64, (x, y) => 0.86 + n01(x / 16, y / 5, 21) * 0.14 + (Math.abs(Math.sin(x / 9 + n01(x / 20, y / 20, 5) * 6)) < 0.07 ? -0.25 : 0));
  const clothT = canvasTex(32, (x, y) => ((x >> 2) & 1 ? 0.78 : 0.95) + n01(x / 3, y / 3, 9) * 0.1);
  const iron = canvasTex(32, (x, y) => 0.88 + n01(x / 4, y / 6, 8) * 0.16);
  const lining = canvasTex(64, (x, y) => { const row = y >> 3, off = (row & 1) * 8, u = (x + off) % 16; if (y % 8 === 0 || u === 0) return 0.5; return 0.8 + (hash2((x + off) / 16 | 0, row) - 0.5) * 0.25; });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  MT = {
    brick: M('brick', '#d09670', { map: brick }), floor: M('timber', '#a87040', { map: planks, phong: true, shininess: 25, specular: 0x332a22 }), apron: M('steel', '#a09484', { map: checker, phong: true, shininess: 70, specular: 0x777777 }), hazard: M('redlead', '#d08040', { map: hazard }), trace: M('trace', '#bfeaf4', { emissive: '#8fd8ea' }),
    roof: M('timber', '#7a4a26', { map: planks }), plate: M('steel', '#96806c', { map: plate, phong: true, shininess: 30, specular: 0x554a40 }), steel: M('steel', '#8a7664', { map: rustier }), iron: M('iron', '#5e4c40', { map: rustier }),
    redlead: M('redlead', '#d8783c', { map: rustier }), timber: M('timber', '#8a5a30', { map: planks }), lining: M('rock', '#5a4638', { map: lining }),
    rock: M('rock', '#1a1512'), puddle: K.water(PAL.band('wet'), '#6a86a0', { shine: 120, dark: 0.55 }), foam: M('wet', '#b8cad8'), lamp: M('lamp', '#f0d070', { emissive: '#e0a040' }), lampG: M('lampG', '#80d080', { emissive: '#60c060' }), lampR: M('lampR', '#e06050', { emissive: '#c04030' }),
    brass: M('lamp', '#c89040', {}), glass: M('glass', '#3c5866', { phong: true, shininess: 110, specular: 0xffffff, emissive: '#10202a' }), brassP: M('brasz', '#d8b050', { phong: true, shininess: 90, specular: 0xffeeaa }), marble: M('stone', '#d8d0c0', { map: marbleT, phong: true, shininess: 80, specular: 0x998877 }), cloth: M('cloth', '#7a9a58', { map: clothT }), screen: M('screen', '#9ae8c0', { emissive: '#40b080' }), signB: M('glass', '#2c4a5c'), gilt: M('brasz', '#e8c460', { phong: true, shininess: 90, specular: 0xffeeaa, emissive: '#3a2a0c' }), tube: M('trace', '#d4f4fc', { emissive: '#a8e4f2' }), enamel: M('stone', '#e8e0d0', { phong: true, shininess: 100, specular: 0xffffff }), cream: M('stone', '#e8e0d0'), dark: M('rock', '#0c0908'),
  };
}
const bx = (G, x0, x1, y0, y1, z0, z1, m, uv = 1) => G.add(box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }));
function cyl(G, r, len, m, pos, axis = 'y', seg = 8) {
  const c = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m));
  if (axis === 'z') c.rotation.x = Math.PI / 2; else if (axis === 'x') c.rotation.z = Math.PI / 2;
  c.position.copy(V(...pos)); G.add(c); return c;
}
function rod(G, a, b, r, m) {
  const A = V(...a), B = V(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), 5);
  const mesh = K.shadowed(new THREE.Mesh(g, m)); mesh.position.copy(A).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); G.add(mesh); return mesh;
}
// ---- the collar house -----------------------------------------------------------------------------------------------------
function buildHall(G) {
  const { x0, x1, z0, z1, roof } = HALL, mx0 = S.x - S.hx, mx1 = S.x + S.hx, mz0 = S.z - S.hz, mz1 = S.z + S.hz;
  // the bank floor round the mouth (planks), a steel apron 1.1 m wide beside it
  bx(G, x0, x1, -0.4, 0, z0, mz0, MT.floor, 2.4); bx(G, x0, x1, -0.4, 0, mz1, z1, MT.floor, 2.4);
  bx(G, x0, mx0, -0.4, 0, mz0, mz1, MT.floor, 2.4); bx(G, mx1, x1, -0.4, 0, mz0, mz1, MT.floor, 2.4);
  const a = 1.1;
  bx(G, mx0 - a, mx1 + a, 0, 0.03, mz0 - a, mz0, MT.apron, 1.6); bx(G, mx0 - a, mx1 + a, 0, 0.03, mz1, mz1 + a, MT.apron, 1.6);
  bx(G, mx0 - a, mx0, 0, 0.03, mz0, mz1, MT.apron, 1.6); bx(G, mx1, mx1 + a, 0, 0.03, mz0, mz1, MT.apron, 1.6);
  // the kerb: a riveted steel coaming round the mouth (the front is a sill: the cage steps over it)
  bx(G, mx0 - 0.3, mx0, 0, 0.32, mz0 - 0.3, mz1 + 0.3, MT.plate, 1.2); bx(G, mx1, mx1 + 0.3, 0, 0.32, mz0 - 0.3, mz1 + 0.3, MT.plate, 1.2);
  bx(G, mx0 - 0.3, mx0, 0.32, 0.345, mz0 - 0.3, mz1 + 0.3, MT.hazard, 2); bx(G, mx1, mx1 + 0.3, 0.32, 0.345, mz0 - 0.3, mz1 + 0.3, MT.hazard, 2);
  bx(G, mx0, mx1, 0.32, 0.345, mz1, mz1 + 0.3, MT.hazard, 2);
  bx(G, mx0, mx1, 0, 0.32, mz1, mz1 + 0.3, MT.plate, 1.2); bx(G, mx0, mx1, 0, 0.06, mz0 - 0.3, mz0, MT.plate, 1.2);
  // the shaft: a brick lining going down into the dark, the cage's guides on both sides
  bx(G, mx0 - 0.5, mx0, -40, 0, mz0 - 0.5, mz1 + 0.5, MT.lining, 2); bx(G, mx1, mx1 + 0.5, -40, 0, mz0 - 0.5, mz1 + 0.5, MT.lining, 2);
  bx(G, mx0, mx1, -40, 0, mz1, mz1 + 0.5, MT.lining, 2); bx(G, mx0, mx1, -40, 0, mz0 - 0.5, mz0, MT.lining, 2);
  bx(G, mx0, mx1, -40.5, -40, mz0, mz1, MT.rock);
  for (const s of [-1, 1]) bx(G, S.x + s * 1.5 - 0.1, S.x + s * 1.5 + 0.1, -40, 12.5, S.z - 0.14, S.z + 0.14, MT.steel);
  for (let y = -4; y > -36; y -= 3.2) for (const s of [-1, 1]) bx(G, S.x + s * 1.45 - 0.3, S.x + s * 1.45 + 0.3, y, y + 0.14, S.z - 0.5, S.z + 0.5, MT.iron);   // buntons
  // the walls: brick, with steel stanchions every 4.5 m; the back wall is open at the rope's hole
  bx(G, x0 - 0.4, x0, 0, roof, z0, z1, MT.brick, 2.4); bx(G, x1, x1 + 0.4, 0, roof, z0, z1, MT.brick, 2.4);
  const rw = 0.6, ry0 = 6.0, ry1 = 7.6;
  bx(G, x0, -rw, 0, roof, z1, z1 + 0.4, MT.brick, 2.4); bx(G, rw, x1, 0, roof, z1, z1 + 0.4, MT.brick, 2.4);
  bx(G, -rw, rw, 0, ry0, z1, z1 + 0.4, MT.brick, 2.4); bx(G, -rw, rw, ry1, roof, z1, z1 + 0.4, MT.brick, 2.4);
  bx(G, -rw - 0.15, rw + 0.15, ry0 - 0.15, ry0, z1 - 0.1, z1, MT.plate); bx(G, -rw - 0.15, rw + 0.15, ry1, ry1 + 0.15, z1 - 0.1, z1, MT.plate);
  bx(G, -rw, rw, ry0, ry1, z1 + 0.4, z1 + 6, MT.rock);
  for (let x = x0 + 1.5; x < x1; x += 4.5) {
    bx(G, x - 0.2, x + 0.2, 0, roof, z1 - 0.28, z1, MT.steel); bx(G, x - 0.3, x + 0.3, 0, 0.3, z1 - 0.38, z1, MT.plate);
  }
  for (const [xa, xb] of [[x0, x0 + 0.28], [x1 - 0.28, x1]]) for (let z = z0 + 2; z < z1; z += 4.5) bx(G, xa, xb, 0, roof, z - 0.2, z + 0.2, MT.steel);
  // the back wall's upper face is riveted steel plate over the brick, which shows at the corners
  bx(G, x0 + 1.2, x1 - 1.2, 1.6, roof, z1 - 0.1, z1 - 0.02, MT.plate, 1.2);
  // a steel-plate dado, 1.6 m, along the side walls and the back wall
  bx(G, x0, x0 + 0.1, 0, 1.6, z0, z1, MT.plate, 1.2); bx(G, x1 - 0.1, x1, 0, 1.6, z0, z1, MT.plate, 1.2);
  bx(G, x0, -rw, 0, 1.6, z1 - 0.1, z1, MT.plate, 1.2); bx(G, rw, x1, 0, 1.6, z1 - 0.1, z1, MT.plate, 1.2);
  // Y: brick pilasters and a glazed cornice band on the side walls, so the brick is not one flat sheet
  for (const [xa, xb] of [[x0, x0 + 0.5], [x1 - 0.5, x1]]) {
    for (let z = z0 + 1; z < z1; z += 4.5) bx(G, xa, xb, 1.6, roof, z - 0.45, z + 0.45, MT.brick, 1.6);
    bx(G, xa, xb, 5.4, 5.7, z0, z1, MT.plate, 1.2); bx(G, xa, xb, 5.7, 5.8, z0, z1, MT.hazard, 2);
  }
  // Y (the abstract blend): the syscall path, cold glowing trace lines routed at right angles along the walls, down the
  // floor to the coaming and over the shaft lining into the dark
  const tr = (x0_, x1_, y0_, y1_, z0_, z1_) => bx(G, x0_, x1_, y0_, y1_, z0_, z1_, MT.trace);
  for (const [xa, dir] of [[x0 + 0.5, 1], [x1 - 0.5, -1]]) {    // a cable tray on the pilaster faces, with a standoff in each bay
    const xb = xa + dir * 0.04;
    tr(Math.min(xa, xb), Math.max(xa, xb), 2.0, 2.07, z0 + 0.5, z1 - 0.5);
    for (let z = z0 + 0.7; z < z1 - 0.5; z += 1.5) bx(G, Math.min(xa, xa - dir * 0.5), Math.max(xa, xa - dir * 0.5), 1.97, 2.0, z, z + 0.08, MT.iron);
  }
  { for (const sx of [-1, 1]) {   // floor traces: a bus of two lines to each corner of the coaming
    for (const o of [3.0, 3.35]) { tr(sx * o - 0.03, sx * o + 0.03, 0, 0.012, z0, mz0 - 1.1 - (o - 3.0) * 0); tr(Math.min(sx * o, sx * (mx1 + 0.3)) - 0.03, Math.max(sx * o, sx * (mx1 + 0.3)) + 0.03, 0, 0.012, mz0 - 1.1 - (o - 3.0) * 0.2, mz0 - 1.04 - (o - 3.0) * 0.2); }
  } }
  for (const y of [-5, -12, -19, -27]) for (const s of [-1, 1]) {   // the path goes on down the shaft lining
    bx(G, S.x + s * (S.hx - 0.0) - 0.02, S.x + s * (S.hx - 0.0) + 0.02, y - 4, y, S.z - 0.1, S.z - 0.03, MT.trace);
  }
  // Y: two puddles of seep-water at the back of the bank floor that hold the bulbs
  for (const [wx0, wx1, wz0, wz1] of [[-4.8, -2.6, 10.2, 12.4], [3.9, 6.3, 10.6, 12.6]]) {
    const w = K.waterSurface(wx0, wx1, wz0, wz1, 0.012, MT.puddle, MT.foam, { edgeW: 0.06 }); G.add(w.group); PUD.push(w);
  }
  // Y hero 1: a glass signaller's cabin on the left of the bank, lit green by its screens (glass, marble plinth, brass, lit screens)
  { const cx = -7.0, cz0 = 5.0, cz1 = 9.2, ch = 3.6;
    bx(G, cx - 1.7, cx + 1.7, 0, 0.5, cz0 - 0.2, cz1 + 0.2, MT.marble, 1.4);
    for (const [ax, az] of [[-1.7, cz0], [1.7, cz0], [-1.7, cz1], [1.7, cz1]]) bx(G, cx + ax - 0.09, cx + ax + 0.09, 0.5, ch, az - 0.09, az + 0.09, MT.brassP);
    bx(G, cx - 1.8, cx + 1.8, ch, ch + 0.2, cz0 - 0.1, cz1 + 0.1, MT.brassP);
    bx(G, cx - 1.65, cx + 1.65, 1.0, ch - 0.1, cz0, cz0 + 0.04, MT.glass); bx(G, cx - 1.65, cx + 1.65, 1.0, ch - 0.1, cz1, cz1 + 0.04, MT.glass);
    bx(G, cx + 1.65, cx + 1.69, 1.0, ch - 0.1, cz0, cz1, MT.glass); bx(G, cx - 1.69, cx - 1.65, 1.0, ch - 0.1, cz0, cz1, MT.glass);
    bx(G, cx - 1.65, cx + 1.65, 1.0, 1.12, cz0 - 0.03, cz0 + 0.07, MT.brassP);
    bx(G, cx - 1.2, cx + 1.2, 0.5, 1.0, cz0 + 0.8, cz1 - 0.8, MT.enamel);                    // the desk
    for (let k = 0; k < 3; k++) bx(G, cx - 1.1 + k * 0.8, cx - 0.4 + k * 0.8, 1.0, 1.7, cz0 + 1.0, cz0 + 1.08, MT.screen);
    const l = new THREE.PointLight(0x70e0a8, 4, 6, 1.6); l.position.copy(V(cx, 2.4, (cz0 + cz1) / 2)); G.add(l);
    // a cloth pennant on a brass pole over the cabin
    bx(G, cx - 0.03, cx + 0.03, ch + 0.2, ch + 2.0, (cz0 + cz1) / 2 - 0.03, (cz0 + cz1) / 2 + 0.03, MT.brassP); bx(G, cx, cx + 1.0, ch + 1.2, ch + 1.9, (cz0 + cz1) / 2 - 0.02, (cz0 + cz1) / 2 + 0.02, MT.cloth, 1); }
  // Y hero 2: a great brass depth dial with an enamel face on the back wall, a pointer at the first mark
  { const dx = 4.6, dy = 5.3, dz = HALL.z1 - 0.1, face = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.12, 40), MT.enamel);
    face.rotation.x = Math.PI / 2; face.position.copy(V(dx, dy, dz - 0.06)); G.add(face);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.12, 8, 40), MT.brassP); ring.position.copy(V(dx, dy, dz - 0.12)); G.add(ring);
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12, t = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 0.04), MT.iron); t.position.copy(V(dx + Math.sin(a) * 1.15, dy + Math.cos(a) * 1.15, dz - 0.15)); t.rotation.z = -a; G.add(t); }
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.05), MT.lampR); hand.position.copy(V(dx - 0.3, dy + 0.5, dz - 0.18)); hand.rotation.z = 0.5; G.add(hand);
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), MT.brassP); hub.position.copy(V(dx, dy, dz - 0.2)); G.add(hub); }
  // Y: chains hanging from the trusses to the floor hoists, links alternating
  for (const [cx, cz] of [[-4.2, 9.65], [5.8, 9.65]]) for (let y = roof - 0.6, k = 0; y > 3.4; y -= 0.26, k++) bx(G, cx - (k & 1 ? 0.03 : 0.07), cx + (k & 1 ? 0.03 : 0.07), y - 0.2, y, cz - (k & 1 ? 0.07 : 0.03), cz + (k & 1 ? 0.07 : 0.03), MT.iron);
  // the roof: closed, on steel trusses across the hall (no sky comes in)
  const rz0 = z0 - 0.4, rz1 = z1 + 0.4;
  bx(G, x0 - 0.4, x1 + 0.4, roof, roof + 0.25, rz0, rz1, MT.roof, 2.4);
  for (const z of [0.5, 5, 9.5, 13.5]) {
    bx(G, x0, x1, roof - 0.55, roof, z, z + 0.3, MT.steel);                        // the lower chord
    for (let x = x0; x < x1 - 1; x += 1.8) rod(G, [x, roof - 0.5, z + 0.15], [x + 0.9, roof - 0.04, z + 0.15], 0.05, MT.steel), rod(G, [x + 0.9, roof - 0.04, z + 0.15], [x + 1.8, roof - 0.5, z + 0.15], 0.05, MT.steel);
  }
}
// ---- the headframe and its sheave -----------------------------------------------------------------------------------------
function buildHeadframe(G, anim) {
  const T = LEG.top, w = 0.14;
  for (const sx of [-1, 1]) for (const z of [LEG.zf, LEG.zb]) bx(G, sx * LEG.x - w, sx * LEG.x + w, 0, T, z - w, z + w, MT.steel);
  for (const y of [5, 9.5, 14.2]) {
    for (const z of [LEG.zf, LEG.zb]) bx(G, -LEG.x, LEG.x, y, y + 0.22, z - 0.14, z + 0.14, MT.steel);
    for (const sx of [-1, 1]) bx(G, sx * LEG.x - 0.14, sx * LEG.x + 0.14, y, y + 0.22, LEG.zf, LEG.zb, MT.steel);
  }
  // X bracing: on the side faces up to the sheave's level, and a K brace to a bearing post under each end of its shaft; on the end faces only above the cage
  const X = (G, a, b, c, d) => { rod(G, a, d, 0.07, MT.steel); rod(G, b, c, 0.07, MT.steel); };
  for (const sx of [-1, 1]) {
    for (const [y0, y1] of [[0, 5], [5, 9.5]]) { const x = sx * LEG.x; X(G, [x, y0, LEG.zf], [x, y0, LEG.zb], [x, y1, LEG.zf], [x, y1, LEG.zb]); }
    const x = sx * LEG.x, zm = SHEAVE.z;
    bx(G, x - w, x + w, 9.5, 14.2, zm - w, zm + w, MT.steel);                                    // the bearing post, between the 9.5 and 14.2 beams
    rod(G, [x, 9.5, LEG.zf], [x, SHEAVE.y, zm], 0.07, MT.steel); rod(G, [x, 9.5, LEG.zb], [x, SHEAVE.y, zm], 0.07, MT.steel);
    bx(G, x - 0.2, x + 0.2, SHEAVE.y - 0.25, SHEAVE.y + 0.25, zm - 0.25, zm + 0.25, MT.iron);   // the bearing block
  }
  X(G, [-LEG.x, 9.5, LEG.zf], [LEG.x, 9.5, LEG.zf], [-LEG.x, 14.2, LEG.zf], [LEG.x, 14.2, LEG.zf]);
  // the sheave: a rim, a hub and twelve spokes on a shaft through the legs
  const { y, z, r } = SHEAVE, wheel = new THREE.Group(); wheel.position.copy(V(0, y, z)); G.add(wheel);
  const rim = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(r, 0.22, 6, 40), MT.iron));
  const web = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r - 0.1, r - 0.1, 0.1, 32), MT.plate)); web.rotation.z = Math.PI / 2; wheel.add(web); rim.rotation.y = Math.PI / 2; wheel.add(rim);
  const hub = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.5, 10), MT.iron)); hub.rotation.z = Math.PI / 2; wheel.add(hub);
  for (let k = 0; k < 8; k++) {
    const a = k * TAU / 8, sp = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.1, r - 0.25, 0.12), MT.iron));
    sp.position.set(0, Math.cos(a) * (r + 0.3) / 2, Math.sin(a) * (r + 0.3) / 2); sp.rotation.x = -a; wheel.add(sp);
  }
  cyl(G, 0.12, 2 * LEG.x, MT.iron, [0, y, z], 'x', 8);
  anim.push((t, c) => { wheel.rotation.x = -c.cage / r; });
}
// ---- the cage --------------------------------------------------------------------------------------------------------------
function buildCage(P, anim) {
  const cg = new THREE.Group(), { hx, hz, h } = CAGE, zc = S.z;
  const add = (x0, x1, a, b, z0, z1, m, uv) => { cg.add(box(x0, x1, a, b, z0 + zc, z1 + zc, m, { uv: uv ? [uv, uv] : null })); };
  add(-hx, hx, 0, 0.14, -hz, hz, MT.apron, 1.4);                                      // the floor plate
  add(-hx, hx, 0.14, 0.2, -hz, -hz + 0.06, MT.plate, 1.2);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(sx * hx - (sx > 0 ? 0.12 : 0), sx * hx + (sx > 0 ? 0 : 0.12), 0, h, sz * hz - (sz > 0 ? 0.12 : 0), sz * hz + (sz > 0 ? 0 : 0.12), MT.plate, 1);
  add(-hx, hx, h - 0.1, h, -hz, hz, MT.plate, 1.2);                                     // the top frame (its centre cut away below)
  for (const sz of [-1, 1]) add(-hx, hx, 1.0, 1.1, sz * hz - 0.03, sz * hz + 0.03, MT.steel);
  for (const sx of [-1, 1]) add(sx * hx - 0.04, sx * hx + 0.04, 1.0, 1.1, -hz, hz, MT.steel);
  // lattice: upright bars on the sides and the back
  const bars = K.boxes(MT.steel);
  for (let z = -hz + 0.3; z < hz - 0.2; z += 0.26) for (const sx of [-1, 1]) bars.add(sx * hx - 0.03, sx * hx + 0.03, 0.2, h - 0.1, z + zc - 0.03, z + zc + 0.03);
  for (let x = -hx + 0.3; x < hx - 0.2; x += 0.26) bars.add(x - 0.03, x + 0.03, 0.2, h - 0.1, hz + zc - 0.03, hz + zc + 0.03);
  cg.add(bars.build());
  // the gate: two lattice leaves across the front. The right leaf stays; the left leaf slides from the left half (shut) back
  // behind the right one (open), so an open gate leaves the left half of the front clear
  const gz = -hz - 0.05;
  const leaf = () => {
    const gate = K.boxes(MT.redlead);
    for (let x = 0.15; x < hx - 0.1; x += 0.28) gate.add(x - 0.035, x + 0.035, 0.3, h - 0.2, gz + zc - 0.03, gz + zc + 0.03);
    gate.add(0, hx, 0.26, 0.4, gz + zc - 0.04, gz + zc + 0.04); gate.add(0, hx, h - 0.28, h - 0.18, gz + zc - 0.04, gz + zc + 0.04);
    gate.add(0, 0.1, 0.26, h - 0.18, gz + zc - 0.04, gz + zc + 0.04); gate.add(hx - 0.1, hx, 0.26, h - 0.18, gz + zc - 0.04, gz + zc + 0.04);
    gate.add(0, hx, 1.2, 1.28, gz + zc - 0.04, gz + zc + 0.04);
    return gate.build();
  };
  const lA = leaf(), lB = leaf();
  cg.add(lA); cg.add(lB);
  // the bonnet: two sloped plates over the roof, the chains to the hook, the cage's own lamp under it
  for (const s of [-1, 1]) {
    const m = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(hx * 0.5 * 2 + 0.2, 0.07, hz * 2 + 0.3), MT.plate));
    K.worldUV(m.geometry, 1.2, 1.2); m.position.copy(V(s * hx * 0.5, h + 0.18, zc)); m.rotation.z = -s * 0.24; cg.add(m);
  }
  const hookY = h + 1.5;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) rod(cg, [sx * (hx - 0.1), h + 0.05, zc + sz * (hz - 0.1)], [0, hookY, zc], 0.04, MT.iron);
  cyl(cg, 0.2, 0.1, MT.iron, [0, hookY + 0.05, zc], 'y', 8);
  const bulb = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), MT.lamp)); bulb.castShadow = false; bulb.position.copy(V(0, h - 0.3, zc)); cg.add(bulb);
  const light = new THREE.PointLight(0xffc070, 10, 6.5, 1.6); light.position.copy(V(0, h - 0.4, zc)); cg.add(light);
  // the rope: from the hook up to the sheave, its length follows the cage
  const rope = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 5), MT.iron));
  const top = SHEAVE.y;   // the rope leaves the sheave at its tangent, straight above the hook
  cg.add(rope);
  anim.push((t, c) => {
    const bob = c.cage < -0.2 ? 0.05 * Math.sin(t * 1.1) : 0.012 * Math.sin(t * 1.1), yy = c.cage + (c.moving ? 0 : bob);
    cg.position.y = yy; cg.rotation.z = c.moving ? 0 : 0.004 * Math.sin(t * 0.7);
    lB.position.set(-hx * (1 - c.gate), 0, -0.12 * c.gate);
    const len = top - (yy + hookY + 0.1);
    rope.scale.y = len; rope.position.copy(V(0, hookY + 0.1 + len / 2, zc));
  });
  return cg;
}
// the rope from the sheave over the back to the hole in the back wall, and the barrier gates round the mouth
function buildRunAndBarrier(G, P, anim) {
  const { y, z, r } = SHEAVE, a = [0, y + r, z], b = [0, 6.8, HALL.z1 + 0.2];
  rod(G, a, b, 0.05, MT.iron);
  // the barrier: two red-lead leaves on hinges at the front posts; closed across the mouth when the cage is away, swung back along the sides when it is at the bank
  const mx0 = S.x - S.hx, mz0 = S.z - S.hz, hinges = [];
  for (const s of [-1, 1]) {
    const hinge = new THREE.Group(); hinge.position.copy(V(S.x + s * (S.hx + 0.3), 0.32, mz0 - 0.3)); G.add(hinge); hinges.push([hinge, s]);
    const leaf = new THREE.Group(); hinge.add(leaf);
    const len = S.hx + 0.3 - 0.05, bars = K.boxes(MT.redlead);
    for (const yy of [0.12, 0.62, 1.12]) bars.add(0, -s * len, yy, yy + 0.08, -0.03, 0.03);
    for (let k = 0; k <= 6; k++) { const x = -s * (k / 6) * len; bars.add(x - 0.03, x + 0.03, 0.12, 1.2, -0.03, 0.03); }
    leaf.add(bars.build());
    const post = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.3, 0.16), MT.redlead)); post.position.set(0, 0.65, 0); hinge.add(post);
  }
  anim.push((t, c) => { for (const [h, s] of hinges) h.rotation.y = s * Math.PI / 2 * c.bar; });
  // the guard rails along the sides of the mouth start where the open barrier leaf ends (it lies along them, 1.95 m back from the hinge)
  const zr0 = mz0 - 0.3 + S.hx + 0.3 - 0.05 + 0.15;
  for (const sx of [-1, 1]) for (const yy of [0.62, 1.12]) bx(G, S.x + sx * (S.hx + 0.3) - 0.04, S.x + sx * (S.hx + 0.3) + 0.04, 0.32 + yy - 0.04, 0.32 + yy + 0.04, zr0, S.z + S.hz + 0.3, MT.redlead);
  for (const sx of [-1, 1]) bx(G, S.x + sx * (S.hx + 0.3) - 0.06, S.x + sx * (S.hx + 0.3) + 0.06, 0.32, 1.5, S.z + S.hz + 0.24, S.z + S.hz + 0.36, MT.redlead);   // the end post
}
// ---- fittings: bulbs, signal board, bell --------------------------------------------------------------------------------------
// wall lamps on real surfaces: the pilaster faces (side walls, 0.5 m proud of the wall) and the back wall's plate; [x, y, z, wall] with wall = +1/-1 for the side walls, 0 for the back
const PENDANTS = [[-4.6, 0.65, 15.05], [-2.6, 5.15, 15.05], [2.6, 5.15, 15.05]];   // [x, z] of the lamps over the prop patches, on the first truss
const BULBS = [[-9, 5.0, 2.5, 1], [-9, 5.0, 7.0, 1], [-9, 5.0, 11.5, 1], [9, 5.0, 2.5, -1], [9, 5.0, 7.0, -1], [9, 5.0, 11.5, -1], [-5.2, 4.6, 15, 0], [-1.4, 4.6, 15, 0], [7.9, 5.0, 15, 0]];
function buildFittings(G, anim) {
  const lights = [];
  for (const [x, y, z, wall] of BULBS) {
    const bk = wall ? [x + wall * 0.5, y, z] : [x, y, HALL.z1 - 0.1], arm = wall ? [x + wall * 1.0, y, z] : [x, y, HALL.z1 - 0.7];
    rod(G, bk, arm, 0.035, MT.iron);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), MT.lamp); bulb.position.copy(V(...arm)); G.add(bulb);
    const cage = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 6, 1, true), MT.iron)); cage.position.copy(V(arm[0], arm[1] - 0.02, arm[2])); G.add(cage);
    const l = new THREE.PointLight(0xffa850, 6, 7, 1.6); l.position.copy(V(arm[0] + (wall ? wall * 0.1 : 0), arm[1] - 0.1, arm[2] + (wall ? 0 : -0.1))); G.add(l); lights.push(l);
  }
  // pendant lamps from the truss over each prop patch, hung from the lower chord, so the props stand in a lit pool
  for (const [px, pz, ptop] of PENDANTS) {
    const py = 3.9;
    rod(G, [px, ptop, pz], [px, py + 0.35, pz], 0.04, MT.iron);
    const sh = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.3, 10, 1, true), MT.iron)); sh.position.copy(V(px, py + 0.2, pz)); G.add(sh);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), MT.lamp); b.position.copy(V(px, py, pz)); G.add(b);
    const l = new THREE.PointLight(0xffb868, 17, 7.5, 1.6); l.position.copy(V(px, py - 0.3, pz)); G.add(l); lights.push(l);
  }
  // round 17: a floodlamp hung under the headframe's first beam, behind the nameboard, aimed down into the cage at the bank,
  // so the cage and its gate read (the cage's own lamp only lights its roof)
  { const fz = LEG.zf + 0.25;
    bx(G, -0.03, 0.03, 4.75, 5.0, fz - 0.03, fz + 0.03, MT.iron);
    const hood = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.22, 8, 1, true), MT.iron)); hood.castShadow = false;
    hood.position.copy(V(0, 4.68, fz + 0.06)); hood.rotation.x = 0.7; G.add(hood);
    const fl = new THREE.SpotLight(0xffc888, 22, 8, 0.6, 0.6, 1.6); fl.position.copy(V(0, 4.62, fz + 0.1));
    fl.target.position.copy(V(0, 1.1, S.z - 0.2)); G.add(fl); G.add(fl.target); }
  // two work lamps high on the headframe, aimed at nothing: small cold points so the sheave is not lost in the black
  for (const [lx, lz] of [[-3.0, 5.0], [3.0, 5.0]]) { const l = new THREE.PointLight(0xa8c8e0, 6, 6, 1.6); l.position.copy(V(lx * 0.6, 10.6, lz)); G.add(l); }
  anim.push((t) => { lights.forEach((l, k) => { l.intensity = l.userData.i0 ??= l.intensity; l.intensity = l.userData.i0 * (0.97 + 0.03 * Math.sin(t * (1.3 + k * 0.17) + k)); }); });
  // the signal board on the back wall, in front of its plate: three lamps (red, white, green) over a bell on a bracket
  const sx = 7.0, sz = HALL.z1 - 0.1;
  bx(G, sx - 0.55, sx + 0.55, 2.2, 4.3, sz - 0.1, sz, MT.plate);
  const lampAt = (m, y) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 10), m); b.rotation.x = Math.PI / 2; b.position.copy(V(sx, y, sz - 0.15)); G.add(b); };
  lampAt(MT.lampR, 3.9); lampAt(MT.lamp, 3.4); lampAt(MT.lampG, 2.9);
  const bell = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.34, 10, 1, true), MT.brass)); bell.position.copy(V(sx, 1.6, sz - 0.47)); bell.rotation.x = Math.PI; G.add(bell);
  bx(G, sx - 0.03, sx + 0.03, 1.88, 1.94, sz - 0.5, sz - 0.1, MT.iron); bx(G, sx - 0.03, sx + 0.03, 1.77, 1.9, sz - 0.5, sz - 0.44, MT.iron);
  const pl = new THREE.PointLight(0xe07050, 2.2, 3.5, 1.6); pl.position.copy(V(sx - 0.2, 3.7, sz - 0.9)); G.add(pl);
  // a lamp down the shaft every 7 m: bare bulbs on the lining that dwindle into the black (the cage's own light moves over them)
  for (let y = -6; y > -38; y -= 7) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), MT.lamp); b.position.copy(V(S.x - S.hx + 0.1, y, S.z - 0.9)); G.add(b); }
  for (const y of [-7, -15, -26]) { const l = new THREE.PointLight(0xffa850, 5, 10, 1.6); l.position.copy(V(S.x - S.hx + 0.6, y, S.z - 0.8)); G.add(l); }
}
// ---- titles (round 15): the layer's name built into the place, one group per variant, switched every frame ------------------
const TITLE = 'System call entry', TITLE_REC = 'T1';
// round 17: the letters are the game's own title face (TK, 7x9 cells with a lowercase), so the owner's letter case applies;
// each variant was designed in capitals ('upper')
let MIRRORED = false;   // set while a mirrored world builds: its letters are laid in reverse so they read after the flip
const nameText = () => TK.cased('kernel-entry', TITLE, 'upper');
function glyphGrid(text) {
  const m = TK.mask(text, { font: 'nullion' });
  return { w: m.w, h: m.h, on: (x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h && m.bits[y * m.w + x] === 1 };
}
// letters as boxes, one per run of inked cells in a row, on the plane z = zf (faces the eye), centred on cx, top at ytop;
// cell is the size of one glyph pixel in metres (a little over one screen pixel, so no stroke or gap drops out),
// depth how proud of the plane they stand
function letters(G, text, { cell, cx, ytop, zf, depth, m, cellH = cell }) {
  const g0 = glyphGrid(text), gr = MIRRORED ? { ...g0, on: (x, y) => g0.on(g0.w - 1 - x, y) } : g0, b = K.boxes(m), x0 = cx - gr.w * cell / 2;
  for (let y = 0; y < gr.h; y++) for (let x = 0; x < gr.w; x++) {
    if (!gr.on(x, y) || (x > 0 && gr.on(x - 1, y))) continue;
    let e = x; while (e + 1 < gr.w && gr.on(e + 1, y)) e++;
    b.add(x0 + x * cell, x0 + (e + 1) * cell, ytop - (y + 1) * cellH, ytop - y * cellH, zf - depth, zf);
  }
  G.add(b.build()); return { w: gr.w * cell, h: gr.h * cellH };
}
// a gooseneck sign lamp: an arm out from a beam face at z0 to z1, a hooded shade, a soft warm point under it
function signLamp(G, x, y, z0, z1, i, d) {
  rod(G, [x, y, z0], [x, y, z1], 0.03, MT.iron);
  const sh = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.14, 8, 1, true), MT.iron)); sh.position.copy(V(x, y - 0.05, z1)); sh.castShadow = false; G.add(sh);
  const l = new THREE.PointLight(0xffc888, i, d, 1.6); l.position.copy(V(x, y - 0.15, z1 - 0.05)); G.add(l);
}
function buildTitles(root) {
  const T = {}, txt = nameText();
  const grp = (id) => { const g = new THREE.Group(); g.name = 'title ' + id; root.add(g); T[id] = g; return g; };
  // T1: a nameboard bolted across the headframe's front legs under the first beam, cream relief letters on a black plate
  // framed in steel, four gooseneck lamps reaching well out from the beam so the whole board takes the same light
  { const G = grp('T1'), zf = LEG.zf - 0.14, y0 = 3.75, y1 = 4.55;
    bx(G, -LEG.x - 0.2, LEG.x + 0.2, y0, y1, zf - 0.06, zf, MT.dark);
    bx(G, -LEG.x - 0.2, LEG.x + 0.2, y1 - 0.06, y1, zf - 0.09, zf, MT.plate); bx(G, -LEG.x - 0.2, LEG.x + 0.2, y0, y0 + 0.06, zf - 0.09, zf, MT.plate);
    for (const sx of [-1, 1]) bx(G, sx * LEG.x - 0.05, sx * LEG.x + 0.05, y1, 5.0, zf - 0.03, zf, MT.iron);   // hanger straps from the beam at the legs
    letters(G, txt, { cell: 0.041, cx: -0.46, ytop: (y0 + y1) / 2 + 0.185, zf: zf - 0.06, depth: 0.035, m: MT.cream });
    // the cabin's screens and the left wall lamps already light the left end, so the lamps get stronger to the right
    for (const [lx, li] of [[-2.7, 1.6], [-1.0, 2.8], [0.7, 3.6], [2.3, 4.2]]) signLamp(G, lx, 5.0, LEG.zf - 0.14, LEG.zf - 1.15, li, 3.6); }
  // T2: an enamel station sign hung on rods from the nearest roof truss over the bank floor, cream letters on a dark blue field,
  // two hooded lamps on its top bar
  { const G = grp('T2'), zf = 0.62, x0 = -3.3, x1 = -0.3, y0 = 2.72, y1 = 3.26, cx = (x0 + x1) / 2;
    bx(G, x0, x1, y0, y1, zf - 0.04, zf, MT.enamel);
    bx(G, x0 + 0.06, x1 - 0.06, y0 + 0.06, y1 - 0.06, zf - 0.05, zf - 0.04, MT.signB);
    letters(G, txt, { cell: 0.0195, cx, ytop: (y0 + y1) / 2 + 0.088, zf: zf - 0.05, depth: 0.006, m: MT.cream });
    for (const rx of [x0 + 0.3, x1 - 0.3]) rod(G, [rx, y1 + 0.05, zf + 0.15], [rx, HALL.roof - 0.55, zf + 0.15], 0.025, MT.iron);
    bx(G, x0 + 0.2, x1 - 0.2, y1, y1 + 0.05, zf - 0.02, zf + 0.3, MT.iron);
    for (const lx of [cx - 0.75, cx + 0.75]) signLamp(G, lx, y1 + 0.2, zf, zf - 0.55, 2.4, 2.4); }
  // (T3, gilt letters on the cabin glass, dropped in round 17: at that distance the letters could not be drawn crisply)
  // T4: lit tube letters in the trace lines' cold blue, on a rail under the headframe's first beam, no board behind them
  { const G = grp('T4'), zf = LEG.zf - 0.2, yt = 4.4;
    bx(G, -LEG.x, LEG.x, yt + 0.16, yt + 0.24, zf + 0.02, LEG.zf - 0.14, MT.iron);
    letters(G, txt, { cell: 0.041, cx: -0.46, ytop: yt, zf, depth: 0.04, m: MT.tube });
    for (let x = -3.0; x <= 2.5; x += 0.9) bx(G, x - 0.02, x + 0.02, yt, yt + 0.16, zf - 0.02, zf + 0.02, MT.iron);
    const l = new THREE.PointLight(0x8fd8ea, 2.5, 2.4, 1.6); l.position.copy(V(-0.35, 4.2, zf - 0.6)); G.add(l); }
  return () => { const cur = window.SP_TITLE?.['kernel-entry'] ?? TITLE_REC; for (const id in T) T[id].visible = id === cur; };
}
TK.onCase('kernel-entry', () => worlds.clear());
const worlds = new Map();
const shot = (P) => ({ vx: 215, vy: 92, f: 185, eye: 1.7, ex: 0, ez: -2.8, ...P });
const sm = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const DROP = -16;
// the cycle's state: where the cage is, how shut its gate and the barrier are (1 open, 0 shut)
function cycle(t) {
  const u = ((t % CYCLE) + CYCLE) % CYCLE;
  const shut = sm(2.2, 2.7, u) - sm(5.3, 5.8, u);
  let cage = 0;
  if (u >= 2.7 && u < 3.7) { const k = (u - 2.7) / 1.0; cage = DROP * k * k; }                            // falls, speeding up
  else if (u >= 3.7 && u < 4.4) cage = DROP;
  else if (u >= 4.4 && u < 5.3) { const k = (u - 4.4) / 0.9; cage = DROP * (1 - (1 - (1 - k) * (1 - k))); }   // climbs fast, easing in at the top
  return { cage, gate: 1 - shut, bar: 1 - shut, moving: u >= 2.7 && u < 5.3 };
}
function world(P) {
  init(); PUD = [];
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  if (P.mirror) G.scale.x = -1;
  buildHall(G); buildHeadframe(G, anim); buildFittings(G, anim); buildRunAndBarrier(G, P, anim);
  G.add(buildCage(P, anim));
  MIRRORED = !!P.mirror; const showTitle = buildTitles(G); MIRRORED = false;
  // a dim fill only: no sky, no sun. The lamps do the work; emissive accents catch the grade's bloom.
  scene.add(new THREE.HemisphereLight(0x5a6a80, 0x3a2418, 0.55));
  scene.fog = new THREE.Fog(0x0e0a08, 8, 28);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: (P.mirror ? -1 : 1) * P.ex, ez: P.ez, near: 0.1, far: 80 });
  const st = (t) => P.cage === undefined ? cycle(t) : { cage: P.cage, gate: P.gate ?? 1, bar: P.cage > -0.3 ? 1 : 0, moving: false };
  const w = { scene, cam, update: (t) => { showTitle(); const c = st(t); for (const a of anim) a(t, c); for (const q of PUD) q.tick(t); } };
  worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p), tt = fl.motion === false ? 1 : t;
  w.update(tt);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('kernel-entry/z3t', w.scene, w.cam, tt, { K, PAL, R }); }
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.02, grain: 0, edge: 0.4, crease: 0.15, ao: 0.4 });
}
SCENES['kernel-entry/z3t'] = {
  name: 'Shaft collar, in the dark (Z, three.js)',
  title: 'Kernel entry: the shaft collar and the cage, in the dark (Z)',
  card: 'Z (round 10): Y moved into the dark. The roof is closed (a tall headframe house, no sky slot, no sun), light is a few pendant and wall lamps with short ranges over a dim cold fill, and the bright things are the cage lamp, signal lamps, cabin screens and trace lines (for bloom). The cage now drops down the shaft and rises again on a 6 s loop, its gate and the barrier shutting before the drop and opening after. The camera stands back so the floor in front of the collar is clear for the props, each patch under a pendant lamp; chains, brackets, bulbs, the signal board and the sheave rope are fixed to real surfaces. Meaning: the one way down, a syscall; the entry into the kernel is a closed room with one shaft and one gate. Round 15 (titles): the layer\u2019s name was added in the place in four variants (nameboard, enamel sign, cabin glass, tube letters); the recommended one, the headframe nameboard, is shown by default. Round 17 (titles): the letters are the game\u2019s title face and follow the chosen letter case, the nameboard is lit evenly, a floodlamp under the first beam lights the cage, and the cabin glass variant is gone.',
  layer: 'kernel-entry',
  titleCase: true,
  mode: 'cga16-muted',
  ramps: (({ critter, ...set }) => set)(R), // the critters' colours stay out: the in-game and graded passes re-snap the set to these
  s2: { default: 0.8, lamp: 0.85, lampG: 0.85, lampR: 0.85 },
  takes: [
    { id: 'Z1', name: 'No sky below the userspace line', area: 'light', refs: ['r1', 'r6', 'r7'],
      seen: 'r6: Piranesi\u2019s stair hall is lit by a few bright holes in a mass of dark; r7: one lamp makes a small bright pool in a black room; r1: the headframe gloom under its roof.',
      rule: 'The kernel is not bright and cheery: a closed roof, a dim cold fill, light only from a few lamps and glowing accents.',
      apply: 'Roof closed and raised, sun and sky removed, hemisphere fill 0.55, short-range pendant and wall lamps, emissive cage lamp, signals, screens and trace lines.' },
    { id: 'Z2', name: 'The cage drops and returns', area: 'motion', refs: ['r1', 'r2', 'r3'],
      seen: 'r3: the cage rides guides in a square lined shaft; r2: the rope runs over the sheave to the hoist.',
      rule: 'A syscall is a quick trip down and back: gate shuts, cage falls fast, comes up, gate opens.',
      apply: 'A 6 s loop: rest 2.2 s, gate and barrier close 0.5 s, the cage falls in 1 s, waits below, climbs in 0.9 s easing at the top, the gate and barrier open; the sheave turns with the rope and the cage lamp slides over the lining.' },
    { id: 'Z3', name: 'Props stand on clear floor', area: 'form', refs: ['r1', 'r4'],
      seen: 'r1, r4: the bank floor in front of a collar is open planking and apron.',
      rule: 'Whatever the game seats must have floor of its own: nothing in front of it, nothing growing through it.',
      apply: 'The camera stands back to z -2.8; the prop patches sit on the planks in front of the apron, between the legs, each under a pendant lamp; barrier and rails keep to the collar.' },
    { id: 'Z4', name: 'Fixed to the wall, hung from the truss', area: 'form', refs: ['r5', 'r8'],
      seen: 'r5: brackets bolt into plate; r8: boards with seams.',
      rule: 'Every lamp, board and chain has something it hangs from; nothing floats or passes through its neighbour.',
      apply: 'Bulbs on stand-off arms from the pilaster faces and back plate, chains from the truss chord to hoist hooks in clear floor, the board in front of its plate, the sheave on bearing posts, the rope at the wheel tangent.' },
    { id: 'Z6', name: 'Courses and seams, mostly in shadow', area: 'texture', refs: ['r8', 'r5'],
      seen: 'r8: plank seams; r5: rivet rows.',
      rule: 'Texture stays one step of contrast at low frequency, and in this light it shows only inside the lamp pools.',
      apply: 'Y\u2019s brick courses, plank seams, rivet rows and checker apron, unchanged; they surface near the lamps.' },
    { id: 'Z5', name: 'Rust and umber, darker', area: 'palette', refs: ['r1', 'r4', 'r5'],
      seen: 'r4, r5: oxide-red and umber metal.',
      rule: 'Keep Y\u2019s rust hues; let the light, not new colours, make them dark.',
      apply: 'Same ramps; the surfaces only meet light near the lamps, the rest falls into the fog colour.' },
  ],
  thumbs: [
    { label: 'the cage at the bank (loops: shuts, drops, returns), props on the floor before it', id: 'front' },
    { label: 'from the gantry: looking down the shaft as the cage falls and returns', id: 'down', eye: 8, vy: -30, f: 110, ex: 0, ez: 0.5, vx: 150 },
    { label: 'looking up the headframe to the closed roof', id: 'up', cage: 0, eye: 0.9, vy: 148, f: 70, ex: 2.4, ez: -2.2, vx: 150 },
    { label: 'wide: the collar house, signal board and brick', id: 'wide', cage: 0, f: 86, vy: 100, eye: 1.7, ex: -4.6, ez: -2.4, vx: 150 },
    { label: 'the cage sinking below the kerb, barrier shut', id: 'kerb', cage: -2.2, f: 105, vx: 205, eye: 1.5, ex: 2.2, ez: 0.4, vy: 104 },
    { label: 'mirrored: from the right, the rope runs to the wall', id: 'mirror', mirror: true, cage: 0, eye: 1.6, f: 108, vy: 92, ex: -5.0, ez: -2.0, vx: 150 },
    { label: 'the open mouth from the apron: guides and bulbs going down', id: 'deep', cage: -24, eye: 3.0, vy: 70, f: 118, ex: 0.5, ez: 1.0, vx: 150 },
  ],
  titles: [
    { id: 'T1', name: 'Headframe nameboard', how: 'Round 17: cream steel letters in the game\u2019s own title face, standing proud of a black plate framed in steel across the headframe\u2019s front legs, lit evenly by four gooseneck lamps reaching out from the beam, like the name board on a pit headframe; a floodlamp under the same beam now lights the cage.', rec: true, why: 'It sits on the one structure everything else hangs from, right over the cage, and the whole name now takes the same light against its black plate.' },
    { id: 'T2', name: 'Hanging enamel sign', how: 'Round 17: in the game\u2019s own title face, lit by two hooded lamps on its top bar. A cream and dark blue enamel sign, like a railway platform sign, hung on two rods from the nearest roof truss over the left of the bank floor.' },
    { id: 'T4', name: 'Lit tube letters', how: 'Round 17: in the game\u2019s own title face. Letters of glowing tube in the cold blue of the trace lines, fixed to a rail under the headframe\u2019s first beam with no board behind them.' },
  ],
  pick: 0,
  pickWhy: 'The cage at the bank under its pendant lamps with clear lit floor in front for the props; it is the shot that shows the loop.',
  landed: {
    Z1: "yes: the sky slot and sun are gone and the picked shot is mostly dark brown and umber with warm pools round three pendant lamps and the cage lamp; the cyan trace lines and signal lamps are the bright accents. Bloom is not on in the layer's grade yet (GRADE_REC entry suggested), so the lamps do not glow.",
    Z2: 'yes: the motion frames show the cage at the bank with the barrier leaves swung back, then the barrier shut across the mouth and the cage gone below the kerb; the gate and barrier open again on the return. The drop and climb are about one second each, so at 300x170 the cage is visible only for a moment before the coaming hides it; the gantry shot (2) shows the fall into the shaft.',
    Z3: "yes: both prop patches in the picked shot sit on open planks in front of the apron, clear of the legs, rails and cage; the props are about 25 px tall and stand under pendant light. The sorter overlaps the signaller's cabin on screen only because it stands nearer than the cabin.",
    Z4: "partly: lamps, chains, board, bell and sheave rope are mounted on surfaces and the headframe has bearing posts under the sheave shaft; I did not inspect every part at x2, and the signaller's cabin is unchanged from Y.",
    Z5: 'yes: same ramps as Y; the rust-orange brick and umber timber read, only darker.',
    Z6: 'partly: brick courses and plank seams show in the lamp pools (left wall, floor); elsewhere the texture drops into the dark.',
  },
  render(F, fl, P) { return { L: { amb: 0.3, key: { dir: [0.3, -0.5, 0.8], i: 0.5 }, points: [], haze: null }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
