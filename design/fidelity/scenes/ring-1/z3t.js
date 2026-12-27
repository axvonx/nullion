// ring-1/z3t (from y3t) (round 9: X made richer: tile joints, strata, stains, cable trays, wet floor, circuit-trace floor with packets) / ring-1/x3t: the hall that holds the guests (version X, the descent, band 4 into 5). A great cut chamber under the
// mountain: board-marked concrete walls to nine metres, raw cut rock above and at the far end, a gantry crane on rails,
// sodium work lamps on chains. On the floor stand the guests, each a small world on its own steel pad plugged into
// the one cable trunk: a site cabin, a model town with a train, a tower block, a lit glass room, a cottage.
// Seen from the gallery along the south wall (and from the crane cab, and from the floor), 3/4 and wide.
// Hall coordinates (m): x across, y up from the floor, z away from the gallery; the camera is moved into it per shot.
{
const K = T3, { THREE, V, box, poly, mat } = K;
const I0 = '#020610', I1 = '#102c56', I2 = '#3c82c8', I3 = '#bae6ff';
const ALL = [I0, I1, I2, I3];
const R = {
  back: ALL, conc: ALL, floor: ALL, rock: [I0, I0, I1, I2], steel: ALL, cabin: ALL, roof: ALL, brick: ALL, bulb: [I2, I3], cable: [I0, I1, I2],
  glass: [I1, I2, I3], plate: ALL, timber: ALL, brass: ALL, marble: ALL, cloth: ALL, crit: ALL,
};
const BANDS = Object.keys(R).map((n) => ({ name: n, ramp: n, ramps: [R[n]], cool: false }));
const HX = 24, HZ0 = -4, HZ1 = 50, HY = 19, GY = 9.0;                  // the hall: half width, south wall, north wall, roof, gallery floor
let PAL = null, MT = null;
const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'ice' });
  // board-marked concrete: boards 0.14 m high, one step of tone per board, tie holes every 1.2 m
  const board = K.canvasTex(128, (x, y) => {
    const r = Math.floor(y / 8), u = (x + Math.floor(K.hash2(r, 3) * 128)) % 128;
    let v = 0.86 + (K.hash2(r, 9) - 0.5) * 0.14 + n01(x / 16, y / 6, 8) * 0.06;
    if (y % 8 === 0) v -= 0.12;
    if (u % 64 === 0) v -= 0.1;
    if (x % 64 === 20 && y % 64 === 28) v -= 0.4;
    if (n01(x / 3, y / 40, 5.1) > 0.12) v -= 0.14 * (1 - y / 128);   // water stains running down from the joints
    if (n01(x / 14, y / 14, 2.2) > 0.2) v += 0.07;
    return v;
  });
  const slab = K.canvasTex(64, (x, y) => { const tx = Math.floor(x / 32), ty = Math.floor(y / 32); let v = (x < 1 || y < 1 ? 0.6 : 0.92 + n01(x / 10, y / 10, 6.4) * 0.1 + (K.hash2(x, y) - 0.5) * 0.04) - (K.hash2(tx, ty + 7) - 0.5) * 0.16; if (x % 32 === 0 || y % 32 === 0) v -= 0.16; if (n01(x / 6, y / 6, 3.3) > 0.2) v -= 0.1; return v; });
  const rock = K.canvasTex(64, (x, y) => { const st = Math.sin((y + n01(x / 20, y / 9, 4.2) * 40) * 0.5); let v = 0.8 + n01(x / 7, y / 7, 9.14) * 0.34 + n01(x / 2.5, y / 2.5, 25.6) * 0.1 + st * 0.07; if (Math.abs(n01(x / 9, y / 22, 7.7)) < 0.015) v -= 0.4; if (n01(x / 5, y / 5, 12.5) > 0.3) v += 0.12; return v; });
  const corr = K.canvasTex(32, (x, y) => (x % 8 < 2 ? 0.7 : x % 8 < 5 ? 1.0 : 0.86) + (K.hash2(x, y) - 0.5) * 0.03);
  const tread = K.canvasTex(32, (x, y) => (((x + y) % 8) < 2 ? 0.62 : 0.94) - (K.hash2(x, y) > 0.93 ? 0.2 : 0) - (x % 16 === 0 && y % 16 === 0 ? 0.4 : 0));
  const roofT = K.canvasTex(64, (x, y) => (x % 16 < 2 ? 0.66 : 0.92) + (K.hash2(x, y) - 0.5) * 0.04);
  const brickT = K.canvasTex(64, (x, y) => { const r = Math.floor(y / 8), o = (r % 2) * 8; if (y % 8 === 0 || (x + o) % 16 === 0) return 0.6; return 0.88 + (K.hash2(Math.floor((x + o) / 16), r) - 0.5) * 0.2; });
  const marble = K.canvasTex(64, (x, y) => 0.9 + n01(x / 14, y / 14, 4.4) * 0.12 - (Math.abs(Math.sin((x * 0.5 + y * 0.35 + n01(x / 9, y / 9, 8.8) * 30) * 0.4)) < 0.06 ? 0.3 : 0));
  const banner = K.canvasTex(64, (x, y) => { const c = Math.floor(x / 16); let v = c % 2 ? 0.95 : 0.6; if (y > 40 && y < 52 && x % 8 > 2) v = 1; if (y % 4 === 0) v -= 0.06; if (y > 58) v = y % 2 ? 0.5 : 0.9; return v; });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  MT = {
    conc: M('conc', '#7a9cc8', { map: board }), floor: M('floor', '#26426e', { map: slab }), rock: M('rock', '#4a6a98', { map: rock }),
    ceil: M('rock', '#2a4676', { map: rock }), steel: M('steel', '#6a8cba', { map: tread }), steelPlain: M('steel', '#7a9cc8'), dark: M('steel', '#14284a'),
    cabin: M('cabin', '#b4d6f4', { map: corr }), cabinB: M('cabin', '#6c92c4', { map: corr }), roof: M('roof', '#8aaedc', { map: roofT }),
    brick: M('brick', '#8cb0de', { map: brickT }), timber: M('timber', '#7aa2d2', { map: corr }), trace: M('bulb', '#d0ecff', { emissive: '#58b0f0' }), trace2: M('bulb', '#ffffff', { emissive: '#e8f8ff' }), pipe: M('steel', '#8ab0dc'), brass: M('brass', '#c4e0fa', { phong: true, shininess: 140, specular: 0xffffff }), marble: M('marble', '#e0f0ff', { map: marble, phong: true, shininess: 70, specular: 0xaaccff }),
    cloth: M('cloth', '#8ab4e8', { map: banner, side: THREE.DoubleSide }), dome: M('glass', '#d8eeff', { phong: true, shininess: 160, specular: 0xffffff, emissive: '#10306a', transparent: true, opacity: 0.2, depthWrite: false }),
    screen: M('bulb', '#e8f6ff', { emissive: '#a0d4ff' }), neon: M('bulb', '#ffffff', { emissive: '#ffffff' }), plate: M('plate', '#5a7cac', { map: tread }),
    bulb: M('bulb', '#ffffff', { emissive: '#e8f6ff' }), win: M('bulb', '#d8eeff', { emissive: '#8cc4f4' }), winDim: M('bulb', '#7ab0e4', { emissive: '#3470b4' }),
    cable: M('cable', '#6890c4'), glass: M('glass', '#b8dcff', { emissive: '#24508c', transparent: true, opacity: 0.35, depthWrite: false }),
    tunnel: M('conc', '#0a1832', { side: THREE.DoubleSide }),
    wispB: M('bulb', '#a8d8ff', { emissive: '#7cc0ff', transparent: true, opacity: 0.8 }), wispC: M('bulb', '#e8fbff', { emissive: '#bfeaff' }),
    shell: M('crit', '#5c9ae0', { phong: true, shininess: 60, specular: 0x9cc8ff, emissive: '#0c2c66' }), shellD: M('crit', '#244c8c'), leg: M('crit', '#8cbcf0'),
  };
}
const bx = (G, x0, x1, y0, y1, z0, z1, m, uv = 2) => G.add(box(x0, x1, y0, y1, z0, z1, m, { uv: uv ? [uv, uv] : null }));
function cyl(G, x, y0, y1, z, r, m, seg = 14, r2 = r) {
  const g = new THREE.CylinderGeometry(r2, r, y1 - y0, seg), me = K.shadowed(new THREE.Mesh(g, m)); me.position.copy(V(x, (y0 + y1) / 2, z)); G.add(me); return me;
}
function rod(G, a, b, r, m, cast = true) {
  const A = V(...a), B = V(...b), d = B.clone().sub(A), me = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), m));
  me.castShadow = cast; me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); G.add(me); return me;
}
function wire(G, pts, r, m) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(...p)));
  const me = K.shadowed(new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(8, pts.length * 8), r, 5), m)); me.castShadow = false; G.add(me); return me;
}
// a lit window: a pane just proud of a wall face. face: 'n' | 's' | 'e' | 'w' (the way the wall looks)
function win(G, face, cx, cy, cz, w, h, m = MT.win) {
  const e = 0.03;
  if (face === 's') bx(G, cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2, cz - e, cz, m, 0);
  if (face === 'n') bx(G, cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2, cz, cz + e, m, 0);
  if (face === 'w') bx(G, cx - e, cx, cy - h / 2, cy + h / 2, cz - w / 2, cz + w / 2, m, 0);
  if (face === 'e') bx(G, cx, cx + e, cy - h / 2, cy + h / 2, cz - w / 2, cz + w / 2, m, 0);
}
// ---- the chamber -----------------------------------------------------------------------------------------------------
const WALL_H = 9.5;
function rockPlane(G, w, h, pts, m) {                                   // a rough cut face: a displaced grid
  const nx = 30, ny = 14, pos = [], idx = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const u = i / nx, v = j / ny, p = pts(u, v), d = (K.tnoise(i * 0.7, j * 0.9, 64) - 0.5) * 1.6 + (K.tnoise(i * 2.1, j * 2.3, 64) - 0.5) * 0.5;
    pos.push(p[0], p[1], -(p[2] + d));
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; idx.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); K.worldUV(g, 4, 4);
  const me = K.shadowed(new THREE.Mesh(g, m)); me.material = m.clone(); me.material.side = THREE.DoubleSide; G.add(me);
}
function chamber(G, anim) {
  G.add(poly([[-HX, 0, HZ0], [HX, 0, HZ0], [HX, 0, HZ1], [-HX, 0, HZ1]], MT.floor, { uv: [4, 4], face: [0, 1, 0] }));
  // side walls: concrete to WALL_H, raw rock above, with ribs and a base kerb
  for (const s of [-1, 1]) {
    bx(G, s * HX, s * (HX + 0.4), 0, WALL_H, HZ0, HZ1, MT.conc, 2);
    rockPlane(G, 1, 1, (u, v) => [s * (HX + 0.3 - 1.8 * v * v), WALL_H + (HY - WALL_H + 3) * v, HZ0 + (HZ1 - HZ0) * u], MT.rock);
    for (let z = 3; z < HZ1; z += 8) {
      bx(G, s * (HX - 1.1), s * HX, 0, WALL_H, z - 0.6, z + 0.6, MT.conc, 2);                           // pilaster
      bx(G, s * (HX - 1.4), s * (HX - 1.1), WALL_H - 0.5, WALL_H, z - 0.8, z + 0.8, MT.conc, 2);       // its corbel
      bx(G, s * (HX - 0.7), s * HX, 0.5, 4.4, z + 3.3, z + 3.5, MT.dark, 0);                            // a ladder rail pair
    }
    bx(G, s * (HX - 0.5), s * HX, 0, 0.35, HZ0, HZ1, MT.steelPlain, 0);                                // kerb
    // the crane rail on a bracket course
    bx(G, s * (HX - 1.6), s * (HX - 0.4), 11.8, 12.4, HZ0, HZ1, MT.steelPlain, 0);
    bx(G, s * (HX - 1.2), s * (HX - 0.8), 12.4, 12.7, HZ0, HZ1, MT.steel, 0);
  }
  // the roof: rough rock vault with concrete ribs
  bx(G, -HX - 0.4, HX + 0.4, HY, HY + 1, HZ0, HZ1, MT.ceil, 4);
  for (let z = 2; z < HZ1; z += 6) bx(G, -HX, HX, HY - 1.6, HY, z - 0.7, z + 0.7, MT.conc, 2);
  // the south wall: the gallery (a concrete floor and a parapet with a steel rail) over a blank wall
  bx(G, -HX, HX, 0, HZ0 + 0.0, HZ0 - 0.4, HZ0, MT.conc, 2);
  bx(G, -HX, HX, 0, GY, HZ0, 0.6, MT.conc, 2);                                    // the gallery's face down to the floor
  bx(G, -HX, HX, GY - 0.2, GY, HZ0, 0.9, MT.plate, 2);
  bx(G, -HX, HX, GY, GY + 0.6, 0.5, 0.9, MT.conc, 2);                              // parapet
  bx(G, -HX, HX, GY + 0.6, GY + 0.68, 0.45, 0.95, MT.steelPlain, 0);               // its cap
  bx(G, -HX, HX, GY, GY + 10, HZ0 - 0.4, HZ0, MT.conc, 2);                         // the wall behind it
  for (let x = -HX + 2; x < HX; x += 4) bx(G, x - 0.2, x + 0.2, GY, GY + 1.5, 0.5, 0.9, MT.steelPlain, 0);
  // the north end: a cut rock face with a portal to a lit tunnel
  rockPlane(G, 1, 1, (u, v) => [-HX + 2 * HX * u, 0 + (HY + 1) * v, HZ1], MT.rock);
  bx(G, -5, 5, 0, 8, HZ1 - 2.2, HZ1 - 1.6, MT.conc, 2);                           // the portal lining: a frame
  bx(G, -5, -3.6, 0, 8, HZ1 - 2.2, HZ1 - 0.2, MT.conc, 2); bx(G, 3.6, 5, 0, 8, HZ1 - 2.2, HZ1 - 0.2, MT.conc, 2);
  bx(G, -5, 5, 6.6, 8, HZ1 - 2.2, HZ1 - 0.2, MT.conc, 2);
  bx(G, -3.6, 3.6, 0, 6.6, HZ1 - 0.5, HZ1 - 0.2, MT.tunnel, 0);
  for (const x of [-3.2, 3.2]) { bx(G, x - 0.12, x + 0.12, 0, 5.6, HZ1 - 0.9, HZ1 - 0.6, MT.steelPlain, 0); }
  // the crane: bridge across on the two rails, a trolley, a hoist rope and a hook
  const crane = new THREE.Group(); G.add(crane);
  bx(crane, -HX + 1.4, HX - 1.4, 12.7, 13.6, -0.5, 0.5, MT.steelPlain, 0);          // the bridge girder (built about z=0, moved by the animation)
  bx(crane, -HX + 1.4, HX - 1.4, 13.6, 13.75, -0.55, 0.55, MT.steel, 0);
  for (const s of [-1, 1]) bx(crane, s * (HX - 1.6), s * (HX - 0.4), 12.4, 12.9, -1.2, 1.2, MT.dark, 0);
  const tro = new THREE.Group(); crane.add(tro);
  bx(tro, -1.1, 1.1, 11.9, 12.7, -0.9, 0.9, MT.steelPlain, 0); bx(tro, -0.7, 0.7, 11.2, 11.9, -0.5, 0.5, MT.dark, 0);
  const hoist = new THREE.Group(); hoist.position.set(0, 0, 0); tro.add(hoist);
  rod(hoist, [0, 11.2, 0], [0, 7.2, 0], 0.05, MT.dark, false);
  bx(hoist, -0.3, 0.3, 6.5, 7.2, -0.3, 0.3, MT.steelPlain, 0); bx(hoist, -0.1, 0.1, 5.7, 6.5, -0.1, 0.1, MT.dark, 0);
  const cab = new THREE.Group(); crane.add(cab); bx(cab, -3.0, -0.6, 10.6, 12.6, -1.1, 1.1, MT.dark, 0);
  win(cab, 's', -1.8, 11.7, -1.1, 1.6, 0.8, MT.winDim);
  anim.push((t) => {
    crane.position.z = -(42 + 4 * Math.sin(t * 0.18)); // box() flips z: hall z 38 to 46, the far end (owner, 2026-12-22: in frame but far from the camera, clear of the set pieces)
    tro.position.x = 6 * Math.sin(t * 0.13 + 1.2);
    hoist.position.y = 0.6 * Math.sin(t * 0.3);
  });
}
// a sodium work lamp: a deep reflector on two chains, bulb and a glow; with its light
const lampPts = [];
function lamp(G0, x, z, anim) {
  const G = new THREE.Group(); G.position.copy(V(x, HY - 1.5, z)); G0.add(G); const ox = x, oz = z, oy = HY - 1.5;
  anim.push((t) => { G.rotation.z = 0.035 * Math.sin(t * 0.7 + x); G.rotation.x = 0.025 * Math.sin(t * 0.5 + z); });
  x = 0; z = 0; const HYs = HY; const dy = -oy;
  rod(G, [x - 0.5, 0, z], [x - 0.15, 15.8 + dy, z], 0.02, MT.dark, false); rod(G, [x + 0.5, 0, z], [x + 0.15, 15.8 + dy, z], 0.02, MT.dark, false);
  const sh = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 1.1, 0.9, 16, 1, true), MT.steelPlain)); sh.material = MT.steelPlain.clone(); sh.material.side = THREE.DoubleSide;
  sh.position.copy(V(x, 15.4 + dy, z)); G.add(sh);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), MT.bulb); b.position.copy(V(x, 15.05 + dy, z)); b.castShadow = false; G.add(b);
  lampPts.push([ox, oz]);
}
// ---- the guests ------------------------------------------------------------------------------------------------------
function pad(G, cx, cz, w, d, name) {                                   // a steel pad, a step up from the floor, with a plate that carries the name
  bx(G, cx - w / 2, cx + w / 2, 0, 0.35, cz - d / 2, cz + d / 2, MT.plate, 1.5);
  bx(G, cx - w / 2 - 0.2, cx + w / 2 + 0.2, 0, 0.12, cz - d / 2 - 0.2, cz + d / 2 + 0.2, MT.dark, 0);
  bx(G, cx - 0.6, cx + 0.6, 0.35, 0.42, cz - d / 2 - 0.15, cz - d / 2 + 0.02, MT.steelPlain, 0);
}
function cabin(G, cx, cz) {                                             // a site cabin on blocks, two lit windows, a door, steps, a flat roof with a vent
  pad(G, cx, cz, 10, 5);
  const x0 = cx - 4, x1 = cx + 4, z0 = cz - 1.5, z1 = cz + 1.5, y0 = 0.7, y1 = 3.4;
  bx(G, x0, x1, y0, y1, z0, z1, MT.cabin, 2.4); bx(G, x0 - 0.15, x1 + 0.15, y1, y1 + 0.18, z0 - 0.15, z1 + 0.15, MT.roof, 2);
  bx(G, x0, x1, 0.35, y0, z0 + 0.3, z1 - 0.3, MT.dark, 0);
  for (const wx of [-2.6, 0.6, 2.8]) { win(G, 's', cx + wx, 2.1, z0, 1.5, 1.0); bx(G, cx + wx - 0.85, cx + wx + 0.85, 1.55, 1.6, z0 - 0.05, z0, MT.steelPlain, 0); }
  win(G, 'n', cx - 2, 2.1, z1, 1.5, 1.0); win(G, 'n', cx + 2, 2.1, z1, 1.5, 1.0);
  bx(G, cx - 1.6, cx - 0.5, y0, 3.1, z0 - 0.06, z0, MT.cabinB, 0);       // the door, a step and a rail
  bx(G, cx - 1.9, cx - 0.2, 0.35, 0.7, z0 - 1.0, z0, MT.steel, 0); bx(G, cx - 1.9, cx - 1.85, 0.7, 1.6, z0 - 1.0, z0, MT.steelPlain, 0);
  cyl(G, cx + 3, y1 + 0.18, y1 + 0.9, cz, 0.28, MT.steelPlain);          // flue
  win(G, 'w', x0, 2.1, cz, 1.5, 1.0); win(G, 'e', x1, 2.1, cz, 1.5, 1.0);
  return [cx, cz];
}
function town(G, cx, cz, anim) {                                       // a model town on a table: houses, a church, a loop of track with a train
  pad(G, cx, cz, 11, 9);
  bx(G, cx - 5, cx + 5, 0.35, 1.0, cz - 4, cz + 4, MT.timber, 0);
  bx(G, cx - 5.2, cx + 5.2, 0.95, 1.05, cz - 4.2, cz + 4.2, MT.plate, 2);
  const T = 1.05;
  const house = (x, z, w, d, h, rotRoof) => {
    bx(G, x, x + w, T, T + h, z, z + d, MT.brick, 1);
    // a pitched roof along x
    const rh = 0.55 * Math.min(w, d);
    G.add(poly([[x - 0.1, T + h, z - 0.1], [x + w + 0.1, T + h, z - 0.1], [x + w + 0.1, T + h + rh, z + d / 2], [x - 0.1, T + h + rh, z + d / 2]], MT.roof, { uv: [1, 1], face: [0, 0.6, -1] }));
    G.add(poly([[x - 0.1, T + h, z + d + 0.1], [x + w + 0.1, T + h, z + d + 0.1], [x + w + 0.1, T + h + rh, z + d / 2], [x - 0.1, T + h + rh, z + d / 2]], MT.roof, { uv: [1, 1], face: [0, 0.6, 1] }));
    G.add(poly([[x - 0.1, T + h, z - 0.1], [x - 0.1, T + h, z + d + 0.1], [x - 0.1, T + h + rh, z + d / 2]], MT.brick, { uv: [1, 1], face: [-1, 0, 0] }));
    G.add(poly([[x + w + 0.1, T + h, z - 0.1], [x + w + 0.1, T + h, z + d + 0.1], [x + w + 0.1, T + h + rh, z + d / 2]], MT.brick, { uv: [1, 1], face: [1, 0, 0] }));
    win(G, 's', x + w * 0.3, T + h * 0.55, z, 0.45, 0.5); win(G, 's', x + w * 0.7, T + h * 0.55, z, 0.45, 0.5, MT.winDim);
    return rh;
  };
  house(cx - 4.4, cz - 3.4, 2.2, 1.6, 1.0); house(cx - 1.8, cz - 3.5, 1.6, 1.8, 1.3); house(cx + 0.1, cz - 3.4, 2.4, 1.6, 0.9); house(cx + 2.9, cz - 3.5, 1.8, 1.8, 1.2);
  house(cx - 4.4, cz + 1.8, 1.8, 1.8, 1.1); house(cx + 3.0, cz + 1.9, 1.9, 1.7, 1.0);
  // a church: a nave, a tower with a spire
  bx(G, cx - 1.6, cx + 0.4, T, T + 1.1, cz + 1.6, cz + 3.6, MT.brick, 1); bx(G, cx - 1.9, cx - 1.1, T, T + 2.5, cz + 1.7, cz + 2.5, MT.brick, 1);
  G.add(poly([[cx - 1.9, T + 2.5, cz + 1.7], [cx - 1.1, T + 2.5, cz + 1.7], [cx - 1.5, T + 3.7, cz + 2.1]], MT.roof, { uv: [1, 1], face: [0, 1, -1] }));
  win(G, 's', cx - 1.5, T + 1.9, cz + 1.7, 0.3, 0.6); win(G, 's', cx - 0.4, T + 0.6, cz + 1.6, 0.4, 0.55);
  // track: an oval, rails as thin boxes; a little train that goes round
  const trk = 2.4, trz = 1.2;
  for (let k = 0; k < 40; k++) {
    const a = (k / 40) * Math.PI * 2, x = cx + 0.6 + trk * 1.3 * Math.cos(a), z = cz + 0.4 + trz * 1.15 * Math.sin(a);
    const tie = box(x - 0.14, x + 0.14, T, T + 0.04, z - 0.04, z + 0.04, MT.dark); tie.rotation.y = -Math.atan2(trz * Math.cos(a), -trk * Math.sin(a)) * 0; G.add(tie);
  }
  const tr = new THREE.Group(); G.add(tr);
  bx(tr, -0.35, 0.35, T + 0.05, T + 0.35, -0.13, 0.13, MT.cabinB, 0); bx(tr, 0.4, 1.0, T + 0.05, T + 0.3, -0.13, 0.13, MT.cabin, 0); bx(tr, 1.05, 1.65, T + 0.05, T + 0.3, -0.13, 0.13, MT.cabin, 0);
  win(tr, 's', 0, T + 0.22, -0.13, 0.2, 0.1);
  anim.push((t) => {
    const a = t * 0.35, x = cx + 0.6 + trk * 1.3 * Math.cos(a), z = cz + 0.4 + trz * 1.15 * Math.sin(a), dx = -trk * 1.3 * Math.sin(a), dz = trz * 1.15 * Math.cos(a);
    tr.position.copy(V(x, 0, z)); tr.rotation.y = Math.atan2(dz, dx);
  });
}
function tower(G, cx, cz, anim) {                                       // a tower block: a grid of lit windows, a roof plant and a turning dish
  pad(G, cx, cz, 8, 8);
  const x0 = cx - 2.2, x1 = cx + 2.2, z0 = cz - 2.2, z1 = cz + 2.2, y1 = 13.5;
  bx(G, x0, x1, 0.35, y1, z0, z1, MT.conc, 2);
  bx(G, x0 - 0.2, x1 + 0.2, y1, y1 + 0.3, z0 - 0.2, z1 + 0.2, MT.steelPlain, 0);
  const wins = K.boxes(MT.win), dim = K.boxes(MT.winDim);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 4; c++) {
    const y = 1.5 + r * 1.0, lit = K.hash2(r * 5 + c, Math.round(cx)) > 0.45 ? wins : dim, u = -1.65 + c * 1.1;
    lit.add(cx + u - 0.3, cx + u + 0.3, y, y + 0.55, z0 - 0.03, z0);
    lit.add(cx + u - 0.3, cx + u + 0.3, y, y + 0.55, z1, z1 + 0.03);
    lit.add(x0 - 0.03, x0, y, y + 0.55, cz + u - 0.3, cz + u + 0.3);
    lit.add(x1, x1 + 0.03, y, y + 0.55, cz + u - 0.3, cz + u + 0.3);
  }
  G.add(wins.build(), dim.build());
  bx(G, cx - 1.2, cx + 0.2, y1 + 0.3, y1 + 1.5, cz - 1, cz + 0.4, MT.dark, 0); rod(G, [cx + 1.4, y1 + 0.3, cz + 1], [cx + 1.4, y1 + 3.6, cz + 1], 0.06, MT.steelPlain);
  const dish = new THREE.Group(); dish.position.copy(V(cx - 0.5, y1 + 1.5, cz - 1.4)); G.add(dish);
  const bowl = K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(1.0, 14, 8, 0, Math.PI * 2, 0, 1.0), MT.steelPlain)); bowl.material = MT.steelPlain.clone(); bowl.material.side = THREE.DoubleSide;
  bowl.rotation.x = -Math.PI / 2 + 0.5; bowl.position.set(0, 0.6, 0); dish.add(bowl); cyl(dish, 0, -0.6, 0.4, 0, 0.1, MT.dark, 6);
  anim.push((t) => { dish.rotation.y = 0.4 * Math.sin(t * 0.3) + 0.4; });
}
function glassRoom(G, cx, cz) {                                        // a glass room: a bed, a desk and a lamp, all lit, behind panes
  pad(G, cx, cz, 8, 8);
  const x0 = cx - 3, x1 = cx + 3, z0 = cz - 3, z1 = cz + 3, y1 = 4.8;
  bx(G, x0, x1, 0.35, 0.5, z0, z1, MT.timber, 1);
  for (const [a, b, c, d] of [[x0, x1, z0, z0 + 0.1], [x0, x1, z1 - 0.1, z1], [x0, x0 + 0.1, z0, z1], [x1 - 0.1, x1, z0, z1]]) bx(G, a, b, 0.5, y1, c, d, MT.glass, 0);
  for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) bx(G, x - 0.1, x + 0.1, 0.35, y1 + 0.2, z - 0.1, z + 0.1, MT.steelPlain, 0);
  bx(G, x0 - 0.15, x1 + 0.15, y1, y1 + 0.2, z0 - 0.15, z1 + 0.15, MT.steelPlain, 0);
  bx(G, cx - 2.6, cx - 0.4, 0.5, 1.0, cz + 0.3, cz + 2.6, MT.timber, 0); bx(G, cx - 2.6, cx - 0.4, 1.0, 1.25, cz + 0.3, cz + 2.6, MT.cabinB, 0);    // the bed
  bx(G, cx + 0.8, cx + 2.6, 0.5, 1.5, cz - 2.6, cz - 1.4, MT.timber, 0); bx(G, cx + 1.0, cx + 2.4, 1.5, 1.6, cz - 2.6, cz - 0.9, MT.timber, 0);  // the desk
  win(G, 's', cx + 1.6, 1.9, cz - 2.58, 1.0, 0.6); rod(G, [cx + 2.2, 1.6, cz - 1.2], [cx + 2.2, 2.3, cz - 1.2], 0.03, MT.dark);
  const lb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), MT.bulb); lb.position.copy(V(cx + 2.2, 2.4, cz - 1.2)); lb.castShadow = false; G.add(lb);
  bx(G, cx - 1.8, cx - 0.2, 3.0, 3.8, cz + 2.9, cz + 2.95, MT.win, 0);       // a picture on the back wall
}
function cottage(G, cx, cz) {                                          // a small cottage with a chimney and a lit door
  pad(G, cx, cz, 7, 6);
  const x0 = cx - 2, x1 = cx + 2, z0 = cz - 1.6, z1 = cz + 1.6, y0 = 0.35, y1 = 2.6;
  bx(G, x0, x1, y0, y1, z0, z1, MT.brick, 1.4);
  G.add(poly([[x0 - 0.3, y1, z0 - 0.3], [x1 + 0.3, y1, z0 - 0.3], [x1 + 0.3, y1 + 1.8, cz], [x0 - 0.3, y1 + 1.8, cz]], MT.roof, { uv: [1.2, 1.2], face: [0, 0.7, -1] }));
  G.add(poly([[x0 - 0.3, y1, z1 + 0.3], [x1 + 0.3, y1, z1 + 0.3], [x1 + 0.3, y1 + 1.8, cz], [x0 - 0.3, y1 + 1.8, cz]], MT.roof, { uv: [1.2, 1.2], face: [0, 0.7, 1] }));
  G.add(poly([[x0 - 0.3, y1, z0 - 0.3], [x0 - 0.3, y1, z1 + 0.3], [x0 - 0.3, y1 + 1.8, cz]], MT.brick, { uv: [1, 1], face: [-1, 0, 0] }));
  G.add(poly([[x1 + 0.3, y1, z0 - 0.3], [x1 + 0.3, y1, z1 + 0.3], [x1 + 0.3, y1 + 1.8, cz]], MT.brick, { uv: [1, 1], face: [1, 0, 0] }));
  bx(G, x1 - 0.9, x1 - 0.3, y1, y1 + 2.4, cz - 0.3, cz + 0.3, MT.brick, 1);
  win(G, 's', cx - 1.0, 1.6, z0, 0.8, 0.8); win(G, 's', cx + 1.1, 1.6, z0, 0.8, 0.8, MT.winDim);
  bx(G, cx - 0.3, cx + 0.3, y0, 1.9, z0 - 0.05, z0, MT.win, 0);
}
// the cable trunk: a raised steel duct down the middle with a lid every 4 m, and a drop from it to every guest
function trunk(G, guests) {
  bx(G, -0.9, 0.9, 0, 0.45, 4, HZ1 - 3, MT.plate, 1.5); G.children.at(-1).userData.alone = true; // its top is level with the disc's
  for (let z = 6; z < HZ1 - 3; z += 4) bx(G, -1.0, 1.0, 0.45, 0.52, z, z + 0.15, MT.steelPlain, 0);
  for (const [gx, gz, w] of guests) {
    const sx = gx > 0 ? 1 : -1, ex = gx - sx * (w / 2 + 0.2);
    wire(G, [[sx * 0.9, 0.3, gz], [sx * 1.5, 0.2, gz], [(sx * 1.5 + ex) / 2, 0.12, gz + 0.3], [ex, 0.2, gz + 0.2], [ex + (gx > 0 ? -0.1 : 0.1), 0.45, gz]], 0.1, MT.cable);
  }
}
// Y's additions: cable trays and pipe runs on the walls, ceiling light strips, the floor traces with packets, puddles
function richer(G, anim) {
  for (const s of [-1, 1]) {
    // a cable tray at 6.2 m with three cables and brackets, a pipe run at 3.4 m, a glowing status strip along the kerb
    bx(G, s * (HX - 0.9), s * (HX - 0.1), 6.0, 6.15, HZ0, HZ1, MT.steelPlain, 0);
    for (const dy of [0.12, 0.3, 0.48]) wire(G, [[s * (HX - 0.6), 6.15 + dy, HZ0 + 1], [s * (HX - 0.6), 6.15 + dy - 0.08, 22], [s * (HX - 0.6), 6.15 + dy, HZ1 - 1]], 0.07, MT.cable);
    for (let z = 3; z < HZ1; z += 4) bx(G, s * (HX - 0.9), s * (HX - 0.1), 5.6, 6.0, z - 0.05, z + 0.05, MT.dark, 0);
    rod(G, [s * (HX - 0.5), 3.4, HZ0 + 0.5], [s * (HX - 0.5), 3.4, HZ1 - 0.5], 0.22, MT.pipe);
    rod(G, [s * (HX - 0.5), 2.7, HZ0 + 0.5], [s * (HX - 0.5), 2.7, HZ1 - 0.5], 0.12, MT.steelPlain);
    for (let z = 5; z < HZ1; z += 6) { bx(G, s * (HX - 0.7), s * (HX - 0.2), 2.5, 3.7, z - 0.1, z + 0.1, MT.dark, 0); bx(G, s * (HX - 0.4), s * (HX - 0.3), 3.1, 3.7, z - 0.25, z + 0.25, MT.trace, 0); }
    bx(G, s * (HX - 0.55), s * (HX - 0.5), 0.36, 0.5, HZ0, HZ1, MT.trace, 0);
  }
  // ceiling light strips between the ribs, lit panels
  for (let z = 5; z < HZ1; z += 6) for (const x of [-14, 0, 14]) bx(G, x - 3, x + 3, HY - 1.75, HY - 1.6, z - 0.2, z + 0.2, MT.trace2, 0);
  // dark skirts: contact darkening along the walls and under the trunk
  bx(G, -HX, HX, 0.01, 0.02, HZ1 - 2, HZ1, MT.tunnel, 0);
  // the trunk and the drops as glowing traces on the floor: a centre line, side lines, and a packet train per drop
  const trace = (pts, r = 0.07) => wire(G, pts.map(([x, z]) => [x, 0.1, z]), r, MT.trace);
  trace([[0, 5], [0, HZ1 - 4]], 0.09);
  for (const s of [-1, 1]) trace([[s * 1.35, 5], [s * 1.35, HZ1 - 4]], 0.05);
  for (const [gx, gz, w] of GUESTS) {
    const sx = gx > 0 ? 1 : -1, ex = gx - sx * (w / 2 + 0.6);
    trace([[sx * 1.35, gz + 1.6], [(sx * 1.35 + ex) / 2, gz + 1.6], [ex, gz + 1.6], [ex, gz + 0.2]], 0.05);
    trace([[ex, gz + 0.2], [gx - sx * (w / 2 - 0.2), gz + 0.2]], 0.05);
  }
  const packets = [], holder = new THREE.Group(); G.add(holder);
  for (let i = 0; i < 14; i++) { const m = box(-0.12, 0.12, 0.1, 0.32, -0.3, 0.3, MT.trace2); holder.add(m); packets.push(m); }
  anim.push((t) => packets.forEach((m, i) => { const u = (t * 0.045 + i / 14) % 1; m.position.set(0, 0, -(5 + u * (HZ1 - 9))); }));
  // puddles: wet patches that mirror the lamps
  const wm = K.water('glass', '#2a4c82', { shine: 120, dark: 0.55 }), edge = mat('glass', '#8cb8ec', { emissive: '#1c3c6c' });
  const ws = [[-6.5, -2.5, 27, 32], [3, 7.5, 24, 26.5], [-5, -2, 10, 14], [9, 13.5, 38, 43], [-20, -15, 30, 34]].map(([a, b, c, d]) => K.waterSurface(a, b, c, d, 0.03, wm, edge, { edgeW: 0.06 }));
  for (const w of ws) G.add(w.group);
  anim.push((t) => ws[0].tick(t));
}
// the two hero objects: an armillary of nested rings (rings inside rings: the hypervisor's levels, a lit core as the host)
// and a glass dome over the model town (a guest kept under glass)
function heroes(G, anim) {
  const cx = -2, cz = 27, cy = 8.2;
  cyl(G, cx, 0, 1.2, cz, 1.6, MT.marble, 16, 1.3); cyl(G, cx, 1.2, 1.5, cz, 1.9, MT.brass, 16);
  rod(G, [cx, 1.5, cz], [cx, cy - 1.2, cz], 0.18, MT.brass);
  const core = new THREE.Mesh(new THREE.SphereGeometry(1.25, 16, 12), MT.neon); core.position.copy(V(cx, cy, cz)); core.castShadow = false; G.add(core);
  const pl = new THREE.PointLight(0xbfe4ff, 120, 22, 1.5); pl.position.copy(V(cx, cy, cz)); G.add(pl);
  const rings = [];
  for (const [r, tube, tx, tz, spd] of [[6.5, 0.38, 0.0, 0.0, 0.12], [5.0, 0.32, 1.2, 0.2, -0.2], [3.6, 0.28, 0.4, 1.3, 0.31]]) {
    const g = new THREE.Group(); g.position.copy(V(cx, cy, cz)); G.add(g);
    const ring = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 56), MT.brass)); g.add(ring);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(r - 0.3, 0.05, 6, 56), MT.neon); inner.castShadow = false; g.add(inner);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, t = box(-0.14, 0.14, -0.14, 0.14, -0.3, 0.3, MT.neon); t.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); g.add(t); }
    g.rotation.x = tx; g.rotation.z = tz; rings.push([g, spd, tx, tz]);
  }
  anim.push((t) => rings.forEach(([g, spd, tx, tz], i) => { g.rotation.y = t * spd; g.rotation.x = tx + 0.25 * Math.sin(t * 0.2 + i); }));
  // glass dome over the town
  const dx = 8, dz = 17, dome = new THREE.Mesh(new THREE.SphereGeometry(7.4, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), MT.dome);
  dome.visible = false;
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI; const rb = new THREE.Mesh(new THREE.TorusGeometry(7.4, 0.16, 6, 32, Math.PI), MT.brass); rb.scale.y = 0.62; rb.position.copy(V(dx, 0.4, dz)); rb.rotation.y = a; G.add(rb); }
  for (const [h, rr] of [[0.25, 0.97], [0.55, 0.83], [0.8, 0.6]]) { const lr = new THREE.Mesh(new THREE.TorusGeometry(7.4 * rr, 0.13, 6, 40), MT.brass); lr.rotation.x = Math.PI / 2; lr.position.copy(V(dx, 0.4 + 7.4 * 0.62 * h * 1.15, dz)); G.add(lr); }
  cyl(G, dx, 0, 0.45, dz, 7.7, MT.brass, 32).userData.alone = true; cyl(G, dx, 0.45, 0.55, dz, 7.5, MT.neon, 32, 7.5);
  // hanging banners with painted signage and a neon frame round the portal, screens on the gallery wall
  for (const [bxx, bzz] of [[-17, 8], [17, 8], [-17, 30], [17, 30]]) { bx(G, bxx - 1.2, bxx + 1.2, 6.2, 12.2, bzz - 0.05, bzz + 0.05, MT.cloth, 0); bx(G, bxx - 1.3, bxx + 1.3, 12.2, 12.4, bzz - 0.1, bzz + 0.1, MT.brass, 0); }
  bx(G, -5.2, 5.2, 0, 0.2, HZ1 - 2.3, HZ1 - 2.1, MT.neon, 0); bx(G, -5.2, -5.0, 0, 8.2, HZ1 - 2.3, HZ1 - 2.1, MT.neon, 0); bx(G, 5.0, 5.2, 0, 8.2, HZ1 - 2.3, HZ1 - 2.1, MT.neon, 0); bx(G, -5.2, 5.2, 8.0, 8.2, HZ1 - 2.3, HZ1 - 2.1, MT.neon, 0);
  for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) { bx(G, sx * (10 + i * 2.2) - 0.8, sx * (10 + i * 2.2) + 0.8, 15.8, 17.2, HZ0 + 0.0, HZ0 + 0.08, K.hash2(i, sx + 3) > 0.4 ? MT.screen : MT.winDim, 0); }
  bx(G, -HX, HX, GY + 0.62, GY + 0.7, 0.45, 0.95, MT.marble, 1);
}

// ---- the critters (2026-12-21): 3D cousins of the layer's 2D mirror-wisps, plus a bus-beetle and sentinel drones from the
// neighbouring layers. Every path is a whole number of beats of one 24 s period, so the loop is clean. Sizes are
// "logically larger" (a wisp 1.9 m tall, a beetle 1.6 m long) so they read at 300 x 170 from the crane cab.
const TP = 24, W0 = (Math.PI * 2) / TP;
const CS_WISP = 1.6, CS_BEETLE = 1.4, CS_DRONE = 1.3;               // the critters are scaled up as models, not as sprites: they must read from the crane cab
const WISP_X = 10.3, WISP_AX = 0.5, WISP_Z = 28.8, WISP_AZ = 2.4, WISP_R = 1.35;
const wispAt = (t, side) => {                                   // the pair are exact mirrors across the trunk (x -> -x)
  const x = WISP_X + WISP_AX * Math.sin(2 * W0 * t), z = WISP_Z + WISP_AZ * Math.sin(W0 * t);
  const dx = 2 * W0 * WISP_AX * Math.cos(2 * W0 * t), dz = W0 * WISP_AZ * Math.cos(W0 * t);
  return { x: side * x, y: 3.0 + 0.3 * Math.sin(4 * W0 * t), z, h: Math.atan2(dz, side * dx) };
};
const BEETLES = [[-0.35, 15.0, 7.8, 0], [-0.35, 37.5, 6.0, 6]];  // x, centre z, half stroke, phase (s)
const beetleAt = (t, [x, cz, a, ph]) => ({ x, y: 0.52, z: cz + a * Math.sin(W0 * (t + ph)) });
const DRONE_C = [16, 33], DRONE_R = 7.0;
const droneAt = (t, k) => { const a = 2 * W0 * t + k * Math.PI; return { x: DRONE_C[0] + DRONE_R * Math.cos(a), y: 7.9 + 0.3 * Math.sin(3 * W0 * t + k), z: DRONE_C[1] + DRONE_R * Math.sin(a), h: a + Math.PI / 2 }; };
// the solid things on the floor the critters must clear (plan rectangles x0 x1 z0 z1, or discs x z r), with their tops; checked at load,
// and a path that touches one throws
const SOLIDS = [
  { r: [-17.2, -6.8, 19.3, 24.7], top: 4.6 }, { d: [8, 17, 7.7], top: 5.0 }, { r: [11.8, 20.2, 28.8, 37.2], top: 0.5 }, { r: [13.6, 18.4, 30.6, 35.4], top: 17 },
  { r: [-12.2, -3.8, 32.8, 41.2], top: 5.2 }, { r: [-20.7, -13.3, 40.8, 47.2], top: 5.0 }, { d: [-2, 27, 1.95], top: 1.6 }, { d: [-2, 27, 0.2], top: 8.2 },
];
const solidDist = (S, x, z) => S.r ? Math.hypot(Math.max(S.r[0] - x, 0, x - S.r[1]), Math.max(S.r[2] - z, 0, z - S.r[3])) : Math.hypot(x - S.d[0], z - S.d[1]) - S.d[2];
function checkPaths() {
  if (window.SP_GAME) return; // the workshop's check
  for (let i = 0; i < 480; i++) {
    const t = (i / 480) * TP, pts = [];
    for (const side of [-1, 1]) { const w = wispAt(t, side); pts.push(['wisp', w.x, w.y, w.z, WISP_R + 0.1, 1.5]); if (Math.hypot(w.x + 2, w.y - 8.2, w.z - 27) < 6.9 + WISP_R + 0.4 || Math.hypot(w.x + 2, w.z - 27) < 1) throw new Error('ring-1/z3t: a wisp reaches the armillary rings'); }
    for (let k = 0; k < 2; k++) { const d = droneAt(t, k); pts.push(['drone', d.x, d.y, d.z, 0.95 * CS_DRONE + 0.5 * CS_DRONE * 1.35, 0.6]); }
    for (const b of BEETLES) { const c = beetleAt(t, b); for (const dz of [-2.4, 0, 2.4]) pts.push(['beetle', c.x, c.y + 0.3, c.z + dz, dz ? 0.4 : 0.62, 0.8]); }   // a head, a body and a tail
    for (const [n, x, y, z, r, hy] of pts) for (const S of SOLIDS) {
      if (n === 'beetle' && S.d && S.d[2] === 0.2) continue;
      if (solidDist(S, x, z) < r && y - hy < S.top) throw new Error(`ring-1/z3t: a ${n} path meets a solid (t=${t.toFixed(1)} s, at ${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)})`);
    }
  }
}
function wisp(G, anim, side) {
  const g = new THREE.Group(); G.add(g); g.scale.setScalar(CS_WISP);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 12), MT.wispB); body.scale.set(0.85, 1.25, 0.85); g.add(body);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 9), MT.wispC); core.scale.set(1, 1.15, 1); core.position.set(-0.12, -0.1, 0); g.add(core);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), MT.dark); eye.position.set(0.42, 0.7, 0); g.add(eye);
  for (const s of [-1, 1]) { const fin = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 5), MT.wispB); fin.position.set(-0.1, 0.95, s * 0.4); fin.rotation.x = s * 0.45; g.add(fin); }
  const pl = new THREE.PointLight(0x9cd8ff, 14, 7, 1.5); pl.position.y = 0.2; g.add(pl);
  anim.push((t) => { const w = wispAt(t, side); g.position.copy(V(w.x, w.y, w.z)); g.rotation.y = w.h; core.scale.setScalar(1 + 0.12 * Math.sin(6 * W0 * t * 4 + side)); });
}
function beetle(G, anim, cfg) {
  const g = new THREE.Group(); G.add(g); g.scale.setScalar(CS_BEETLE);
  const sh = new THREE.Mesh(new THREE.SphereGeometry(0.8, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), MT.shell); sh.scale.set(1.0, 0.8, 0.62); sh.position.y = 0.2; g.add(sh);
  const under = box(-0.78, 0.78, 0.12, 0.26, -0.48, 0.48, MT.shellD); g.add(under);
  const seam = box(-0.7, 0.7, 0.62, 0.7, -0.03, 0.03, MT.wispC); seam.position.y = -0.04; g.add(seam);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 7), MT.shellD); head.position.set(0.88, 0.3, 0); g.add(head);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), MT.neon); e.position.set(1.12, 0.38, s * 0.17); g.add(e); const a = rod(g, [1.1, 0.5, s * 0.1], [1.7, 0.95, s * 0.38], 0.04, MT.leg, false); a.position.y += 0; }
  const legs = [];
  for (const dxl of [-0.45, 0.1, 0.62]) for (const s of [-1, 1]) {
    const L = new THREE.Group(); L.position.set(dxl, 0.28, s * 0.4); g.add(L);
    const up = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 5), MT.leg); up.position.set(0, -0.0, s * 0.2); up.rotation.x = s * 1.0; L.add(up);
    const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 5), MT.leg); lo.position.set(0, -0.2, s * 0.43); lo.rotation.x = -s * 0.35; L.add(lo);
    legs.push([L, dxl * 5 + s]);
  }
  const ph = cfg[3];
  anim.push((t) => {
    const u = W0 * (t + ph), c = beetleAt(t, cfg);
    g.position.copy(V(c.x, c.y, c.z)); g.rotation.y = (Math.PI / 2) * Math.tanh(7 * Math.cos(u));   // north up the hall, south coming back, turning at each end
    for (const [L, p] of legs) L.rotation.z = 0.5 * Math.sin(40 * W0 * t + p * 2);
    sh.position.y = 0.2 + 0.02 * Math.sin(80 * W0 * t);
  });
}
function drone(G, anim, k) {
  const g = new THREE.Group(); G.add(g); g.scale.setScalar(CS_DRONE);
  const disc = new THREE.Mesh(new THREE.SphereGeometry(0.85, 16, 8), MT.shell); disc.scale.set(1, 0.4, 1); g.add(disc);
  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), MT.wispC); lens.position.set(0.72, -0.02, 0); g.add(lens);
  const rot = [];
  for (const s of [-1, 1]) { rod(g, [0, 0.1, 0], [0, 0.2, s * 1.35], 0.07, MT.shellD, false); const r = box(-0.55, 0.55, 0.2, 0.26, -0.06, 0.06, MT.leg); r.position.set(0, 0, s * 1.35); g.add(r); rot.push(r); }
  rod(g, [0, 0.3, 0], [0, 0.85, 0], 0.05, MT.leg, false); const tip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), MT.neon); tip.position.y = 0.9; g.add(tip);
  const pl = new THREE.PointLight(0xbfe8ff, 10, 6, 1.5); pl.position.y = -0.5; g.add(pl);
  anim.push((t) => { const d = droneAt(t, k); g.position.copy(V(d.x, d.y, d.z)); g.rotation.y = d.h; g.rotation.x = 0.06 * Math.sin(5 * W0 * t); for (const r of rot) r.rotation.y = 60 * W0 * t * 2; });
}
function critters(G, anim) {
  checkPaths();
  if (window.SP_MODE !== 'props') { // on the props page the critters are the props kit's (props3t/ring-1.critters.js), reviewed like props
    wisp(G, anim, 1); wisp(G, anim, -1);
    for (const b of BEETLES) beetle(G, anim, b);
    drone(G, anim, 0); drone(G, anim, 1);
  }
}
const GUESTS = [[-12, 22, 10], [8, 17, 11], [16, 33, 8], [-8, 37, 8], [-17, 44, 7]];
// open floor, for the props: x, z in the hall
const SLOTS = [[-17, 29.5], [16, 23], [3.8, 36], [9.5, 41.5], [-3.4, 44.5], [-17.5, 36], [21, 22], [16.5, 42.5], [22, 41], [-20, 30], [-8.5, 45], [6.5, 41]];
// ---- the titles (round 15): the layer's name in the hall, one group per variant and per name ----------------------------
const TITLE_TEXT = { daily: 'Ring \u22121', endless: 'Hypervisor' };
// lettering (round 17): the game's own title face from the titles kit (TK), drawn texel-exact. The minus sign of
// "Ring −1" is drawn by hand: the face's hyphen is one row thin, so the minus is a bar two rows thick (as thick as the
// face's strokes), as wide as a capital, at the middle of the capitals.
const MINUS = { w: 7, h: 9, bits: Uint8Array.from({ length: 63 }, (_, i) => ((i / 7) | 0) === 3 || ((i / 7) | 0) === 4 ? 1 : 0) };
function nameMask(text, gap = 2) {
  const parts = []; text.split('\u2212').forEach((t, i) => { if (i) parts.push(MINUS); if (t) parts.push(TK.mask(t, { font: 'nullion', gap })); });
  const w = parts.reduce((a, m) => a + m.w, 0) + gap * (parts.length - 1), bits = new Uint8Array(w * 9); let x0 = 0;
  for (const m of parts) { if (m.h !== 9) throw new Error('ring-1/z3t: a title glyph run is not 9 rows'); for (let y = 0; y < 9; y++) for (let x = 0; x < m.w; x++) bits[y * w + x0 + x] = m.bits[y * m.w + x]; x0 += m.w + gap; }
  return { w, h: 9, bits };
}
const fillMask = (g, m, x0, y0) => { for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.bits[y * m.w + x]) g.fillRect(x0 + x, y0 + y, 1, 1); };
// a texture: fn(g, W, H) paints in white on black; the result is thresholded to 0/1 and mapped to [bg, fg] grey values
function letterTex(W, Hh, fn, bg, fg) {
  const c = document.createElement('canvas'); c.width = W; c.height = Hh; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, W, Hh); g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; fn(g, W, Hh);
  const im = g.getImageData(0, 0, W, Hh), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const v = Math.round(255 * (d[i] > 127 ? fg : bg)); d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.userData.colour = false;
  return t;
}
const TYAW = 12 * Math.PI / 180;                                       // the picked shot's yaw: a flat sign turned by it faces the crane cab square on
function chainTo(G, a, b) { rod(G, a, b, 0.035, MT.dark, false); }
// T1: the armillary's horizon ring, a broad brass band round the outside of the turning rings, the name pierced through it so
// the core shines out through the letters; hung from the roof on three rods (clear of the rings, the wisps and the lamps)
function tRing(G, text) {
  const cx = -2, cy = 8.2, cz = 27, r = 7.45, bh = 1.25, front = Math.atan2(2 - cx, -(12 - cz));   // three's angle (atan2(x, z)) toward the crane cab
  // the words run from a little left of the ring's front to a little right of it: that arc faces the cab, and it stays
  // clear of the rope gate on the left and the nesting dolls on the right. The title face at four texels a face pixel
  // (about a screen pixel and a third), set closer if the name is long.
  const W = 2048, Hh = 52, A0 = -34, A1 = 20, span = ((A1 - A0) / 360) * W;
  const fit = [[4, 2], [4, 1], [3, 2]].map(([k, gap]) => ({ k, m: TK.scale(nameMask(text, gap), k) })).find(({ m }) => m.w <= span && m.h <= Hh - 8);
  if (!fit) throw new Error(`ring-1/z3t: ${text} does not fit the horizon ring`);
  const m = fit.m, xs = Math.round(W / 2 + (A0 / 360) * W + (span - m.w) / 2), ys = Math.round((Hh - m.h) / 2);
  const mk = (bg, fg) => letterTex(W, Hh, (g) => fillMask(g, m, xs, ys), bg, fg);
  const band = mat('brass', '#a8c8ec', { map: mk(0.42, 1.0) }); band.emissive = new THREE.Color('#8cc8ff'); band.emissiveMap = mk(0, 1);
  const cyl = new THREE.CylinderGeometry(r, r, bh, 160, 1, true, front - Math.PI, Math.PI * 2);
  const outer = K.shadowed(new THREE.Mesh(cyl, band)); outer.position.copy(V(cx, cy, cz)); G.add(outer);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.08, r - 0.08, bh, 96, 1, true), MT.brass); inner.material = MT.brass.clone(); inner.material.side = THREE.BackSide; inner.position.copy(V(cx, cy, cz)); G.add(inner);
  for (const dy of [-bh / 2, bh / 2]) { const lip = new THREE.Mesh(new THREE.TorusGeometry(r - 0.02, 0.09, 6, 96), MT.brass); lip.rotation.x = Math.PI / 2; lip.position.copy(V(cx, cy + dy, cz)); G.add(lip); }
  for (const k of [0, 1, 2]) {
    const a = front + Math.PI + (k - 1) * (2 * Math.PI / 3), x = cx + r * Math.sin(a), z = cz - r * Math.cos(a);
    rod(G, [x, cy + bh / 2, z], [x, HY, z], 0.07, MT.brass);
  }
}
// T2: an enamel station sign hung on two chains from a roof rib on the left, pale letters on dark enamel with a pale rule,
// a steel frame round it and a hooded lamp on an arm over it
function tEnamel(G, text) {
  const gl = nameMask(text), pad = 4, W = gl.w + pad * 2, Hh = gl.h + pad * 2, s = 0.1;   // a face pixel about a screen pixel and a half
  const tex = letterTex(W, Hh, (g) => { g.fillRect(1, 1, W - 2, 1); g.fillRect(1, Hh - 2, W - 2, 1); g.fillRect(1, 1, 1, Hh - 2); g.fillRect(W - 2, 1, 1, Hh - 2); fillMask(g, gl, pad, pad); }, 0.16, 1.0);
  const m = mat('plate', '#dcefff', { map: tex }); m.emissive = new THREE.Color('#1c3a60'); m.emissiveMap = tex;
  const w = W * s, h = Hh * s, x = -5.5, y = 13.0, z = 19.85;
  const sg = new THREE.Group(); sg.position.copy(V(x, y, z)); sg.rotation.y = TYAW; G.add(sg);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); face.position.z = 0.04; sg.add(face);
  sg.add(box(-w / 2 - 0.06, w / 2 + 0.06, -h / 2 - 0.06, h / 2 + 0.06, -0.04, 0.03, MT.dark));
  for (const [y0, y1] of [[h / 2, h / 2 + 0.08], [-h / 2 - 0.08, -h / 2]]) sg.add(box(-w / 2 - 0.08, w / 2 + 0.08, y0, y1, -0.04, 0.1, MT.dark)); // the frame, proud of the face
  for (const x0 of [-w / 2 - 0.08, w / 2]) sg.add(box(x0, x0 + 0.08, -h / 2 - 0.08, h / 2 + 0.08, -0.04, 0.1, MT.dark));
  sg.add(box(-0.04, 0.04, h / 2 + 0.08, h / 2 + 0.5, -0.04, 0.04, MT.dark)); sg.add(box(-0.04, 0.04, h / 2 + 0.44, h / 2 + 0.5, 0, 1.1, MT.dark));
  sg.add(box(-0.35, 0.35, h / 2 + 0.36, h / 2 + 0.56, 0.95, 1.35, MT.dark));
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), MT.neon); bulb.position.set(0, h / 2 + 0.33, 1.15); sg.add(bulb);
  const pl = new THREE.PointLight(0xe0f0ff, 14, 6, 1.5); pl.position.set(0, h / 2 + 0.25, 1.3); sg.add(pl);
  for (const sx of [-1, 1]) { const ax = x + sx * (w / 2 - 0.4) * Math.cos(TYAW), az = z + sx * (w / 2 - 0.4) * Math.sin(TYAW); chainTo(G, [ax, y + h / 2 + 0.08, az], [ax, HY - 1.6, az]); }
}
const RIBS = []; for (let z = 2; z < HZ1; z += 6) RIBS.push(z);
const hangTop = (z) => (RIBS.some((r) => Math.abs(z - r) < 0.7) ? HY - 1.6 : HY);       // under a rib, a chain stops at the rib; elsewhere at the roof
// T3: a lamp sign: letters made of small bulbs on a dark steel frame, hung from the roof on the right, between the
// armillary and the tower (like a theatre's or a fairground's bulb letters); a hood lamp is not needed, the bulbs are the light
function tBulbs(G, text) {
  const gl = nameMask(text), pitch = 0.13, w = gl.w * pitch + 0.5, h = gl.h * pitch + 0.5;   // one bulb per face pixel
  const x = 6.0, y = 14.9, z = 24.0;
  const sg = new THREE.Group(); sg.position.copy(V(x, y, z)); sg.rotation.y = TYAW; G.add(sg);
  sg.add(box(-w / 2, w / 2, -h / 2, h / 2, -0.06, 0.06, MT.dark));
  const bulbs = K.boxes(MT.neon); let n = 0;
  for (let j = 0; j < gl.h; j++) for (let i = 0; i < gl.w; i++) if (gl.bits[j * gl.w + i]) {
    const bx0 = -w / 2 + 0.25 + i * pitch, by0 = h / 2 - 0.25 - (j + 1) * pitch; bulbs.add(bx0 + 0.012, bx0 + pitch - 0.012, by0 + 0.012, by0 + pitch - 0.012, -0.1, -0.06); n++;
  }
  if (!n) throw new Error('ring-1/z3t: the bulb sign has no bulbs');
  sg.add(bulbs.build());
  const pl = new THREE.PointLight(0xbfe4ff, 8, 6, 1.5); pl.position.set(0, 0, 0.8); sg.add(pl);
  for (const sx of [-1, 1]) { const ax = x + sx * (w / 2 - 0.3) * Math.cos(TYAW), az = z + sx * (w / 2 - 0.3) * Math.sin(TYAW); chainTo(G, [ax, y + h / 2, az], [ax, hangTop(az), az]); }
}
const TITLES = [
  { id: 'T1', name: 'Pierced horizon ring', designed: 'upper', how: 'Round 17: a broad brass band, like the engraved horizon ring of an armillary sphere, circles the turning rings with the name cut through it in the game\u2019s own title face, so the core shines out through the letters.', rec: true, why: 'The name sits on the hall\'s hero object at the middle of the shot, lit from behind by the core it belongs to, so it reads all through the loop without adding a new sign to the hall; the title face keeps every letter crisp on the curve.', build: tRing },
  { id: 'T2', name: 'Enamel hanging sign', designed: 'as', how: 'Round 17: a dark enamel sign with pale letters in the game\u2019s title face, like a railway platform sign, in a steel frame with a hooded lamp on an arm over it, hangs on two chains from a roof rib over the left side of the hall.', build: tEnamel },
  { id: 'T3', name: 'Bulb letters', designed: 'upper', how: 'Round 17: letters made of small lit bulbs, one bulb to each pixel of the game\u2019s title face, on a dark frame, like a theatre or fairground lamp sign, hang from the roof on the right, above the tower side of the hall.', build: tBulbs },
];
const TITLE_REC = TITLES.find((v) => v.rec).id;
function buildTitles(H, anim) {
  const out = [];
  for (const v of TITLES) for (const mode of ['daily', 'endless']) {
    const g = new THREE.Group(); g.visible = false; H.add(g);
    const a = []; v.build(g, TK.cased('ring-1', TITLE_TEXT[mode], v.designed), a);
    anim.push((t) => { if (g.visible) for (const f of a) f(t); });
    out.push([v.id, mode, g]);
  }
  return out;
}
// ---- one world per shot -----------------------------------------------------------------------------------------------
const worlds = new Map();
TK.onCase('ring-1', () => worlds.clear());
const shot = (P) => ({ vx: 150, vy: 80, f: 110, eye: 10.6, ex: 0, ez: -1.0, yaw: 0, ...P });
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), root = new THREE.Group(), H = new THREE.Group(), anim = [];
  root.rotation.y = -(P.yaw * Math.PI) / 180; H.position.set(-P.ex, 0, P.ez); root.add(H); scene.add(root);
  chamber(H, anim);
  for (const [x, z] of [[-10, 12], [10, 12], [-10, 26], [10, 26], [-10, 40], [10, 40]]) lamp(H, x, z, anim);
  cabin(H, -12, 22); town(H, 8, 17, anim); tower(H, 16, 33, anim); glassRoom(H, -8, 37); cottage(H, -17, 44);
  trunk(H, GUESTS); richer(H, anim); heroes(H, anim); critters(H, anim);
  const titleGroups = buildTitles(H, anim);
  // the lamps' pools (shadowed spots from the first four, plain ones from the rest), and each guest's own small light
  lampPts.splice(0);
  for (const [i, [x, z]] of [[-10, 12], [10, 12], [-10, 26], [10, 26], [-10, 40], [10, 40]].entries()) {
    const sp = new THREE.SpotLight(0xe0f0ff, 1700, 0, 0.75, 0.8, 1.4);
    sp.position.copy(V(x, 15.0, z)); sp.target.position.copy(V(x * 0.8, 0, z)); sp.castShadow = i < 4;
    if (sp.castShadow) { sp.shadow.mapSize.set(512, 512); sp.shadow.bias = -0.002; sp.shadow.normalBias = 0.05; sp.shadow.camera.near = 1; sp.shadow.camera.far = 30; }
    H.add(sp, sp.target);
  }
  for (const [x, y, z, c, I, d] of [[-12, 2.4, 22, 0x9cd0ff, 40, 11], [8, 3, 17, 0x9cd0ff, 45, 12], [16, 7, 36, 0x9cd0ff, 35, 14], [-8, 3, 37, 0xbfe0ff, 50, 12], [-17, 2.5, 44, 0x9cd0ff, 30, 10], [0, 6, 47, 0x6aa0e0, 80, 16]]) {
    const pl = new THREE.PointLight(c, I, d, 1.5); pl.position.copy(V(x, y, z)); H.add(pl);
  }
  scene.add(new THREE.HemisphereLight(0x7aa0dc, 0x30487a, 2.0));
  scene.fog = new THREE.Fog(0x08183a, 18, 105);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, near: 0.15, far: 160 });
  const w = { scene, cam, titleGroups, update: (t) => { for (const a of anim) a(t); } }; worlds.set(key, w); return w;
}
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p);
  const cur = window.SP_TITLE?.['ring-1'] ?? TITLE_REC, mode = window.SP_TITLE_MODE === 'endless' ? 'endless' : 'daily';
  if (!TITLES.some((v) => v.id === cur)) throw new Error(`ring-1/z3t: no title variant ${cur}`);
  for (const [id, m, g] of w.titleGroups) g.visible = id === cur && m === mode;
  w.update(fl.motion === false ? 0 : t);
  if (window.SP_MODE === 'props') P3.furnish('ring-1/z3t', w.scene, w.cam, fl.motion === false ? 0 : t, { K, PAL, R }); // the props page: props on seats (props3t/ring-1.js; seats are for the picked shot, thumb 3)
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.05, grain: 0.012, edge: 0.45, crease: 0.18, ao: 0.4 });
}
// hall floor points to the camera's scene coordinates (cm), for the props map
function toCam(p, x, z) {
  const a = (p.yaw * Math.PI) / 180, dx = x - p.ex, dz = z - p.ez;
  return [100 * (dx * Math.cos(a) + dz * Math.sin(a)), 100 * (-dx * Math.sin(a) + dz * Math.cos(a))];
}
window.RING1Z = { shot, toCam, SLOTS };
SCENES['ring-1/z3t'] = {
  title: 'Ring −1: the hall of the guests, from the crane cab, with critters (three.js)',
  name: 'The guest hall, Z: crane-cab view, critters, big props (three.js)',
  card: 'Version Z (round 10, Y with the owner picked shot, the crane cab). Adds three little 3D critters that move about the guests (a mirrored pair of wisps, two beetles on the cable trunk, two sentinel drones round the tower) and enlarges the props 8x so they read (about 20 px or more in the picked shot). Ice blue stays; the hall is unchanged. Round 15 (titles) adds the layer\'s name in three variants (on the armillary\'s horizon ring, on a hanging enamel sign, in bulb letters); the recommended one, the horizon ring, is shown by default. Round 17, titles: the letters are now in the game\u2019s own title face at full detail, with a drawn minus sign, the hanging sign has a lamp of its own, and the name can be shown in any letter case.',
  layer: 'ring-1',
  mode: 'ice',
  ramps: R,
  s2: { default: 0.62, bulb: 1, glass: 1 },
  takes: [
    { id: 'X1', name: 'A hall with worlds on its floor', area: 'form', refs: ['r1', 'r5', 'r9'],
      seen: 'Underground power halls and big works sheds are tall, long chambers with a gantry crane on rails and objects standing far apart on a great floor.',
      rule: 'The hall is the subject first (walls, rock, crane, lamps); the guests are small, whole and clearly separate, each a different building type.',
      apply: 'A 48 x 54 m chamber with five guest worlds on pads, a crane and six lamps.' },
    { id: 'X2', name: 'Concrete below, raw rock above and beyond', area: 'texture', refs: ['r2', 'r3', 'r4'],
      seen: 'Board-marked concrete shows its formwork; cut rock above shotcrete shows its fractures.',
      rule: 'Built surfaces carry boards and tie holes; the cut ones carry irregular blocks. The rock grows toward the ceiling and the far end.',
      apply: 'Walls are board-marked to 9.5 m, then a displaced rock face; the far wall is rock with a lined portal.' },
    { id: 'X3', name: 'Sodium pools and the guests lit from inside', area: 'light', refs: ['r7', 'r1'],
      seen: 'Work lamps leave bright pools and dark between them; lit windows read as small lives.',
      rule: 'Light comes from lamps on chains and from the guests; the rest is dark.',
      apply: 'Six spots with pools on the floor, a small point light inside each guest, the portal glowing at the back.' },
    { id: 'X4', name: 'Pads and a trunk: they are plugged in', area: 'palette', refs: ['r8', 'r7'],
      seen: 'Rigs on test floors stand on plates and plug into ducts.',
      rule: 'Every guest sits on a pad and has a drop cable to the one duct.',
      apply: 'Five steel pads, a raised cable trunk down the hall and a cable from each pad.' },
    { id: 'X5', name: 'The crane, the train, the dish', area: 'motion', refs: ['r6', 'r1'],
      seen: 'A gantry crane crawls the hall; a model train circles; a dish turns.',
      rule: 'Three slow motions, none in the cursor lane.',
      apply: 'The bridge travels along the rails with its trolley, a train circles the town, the tower dish turns.' },
    { id: 'Z1', name: 'Critters from the neighbours, grown to read', area: 'form', refs: ['r6', 'r1'],
      seen: 'A model railway layout is lived in by tiny figures and vehicles that move on their own tracks; the Smithsonian colliery model is crowded with them.',
      rule: 'A critter is a small whole creature in the layer\'s own motif, moving on a fixed path that never meets a guest, a prop or the cursor lane, and big enough to read.',
      apply: 'Twin mirror-wisps (the layer\'s 2D critter) float as exact mirror images either side of the trunk; a bus-beetle from Drivers shuttles along the cable trunk; two Firmware sentinel drones circle the tower. Each is 1.3 to 1.6 times its modelled size and every path is checked at load.' },
    { id: 'Z2', name: 'Props grown, not shrunk', area: 'scale', refs: ['r5', 'r9'],
      seen: 'Piranesi\'s figures and objects stay legible in vast halls because they are drawn large against the architecture.',
      rule: 'A prop never reads as a speck: when the camera seats it small, the model grows (owner note, 2026-12-21).',
      apply: 'The props map scales every prop 8x and seats them on open floor clear of the guests and the critters\' paths; in the picked shot they stand about 20 px or more.' },
  ],
  thumbs: [
    { label: 'gallery, west end, looking diagonally', ex: -16, ez: 0, yaw: 22, vy: 56, f: 105 },
    { label: 'gallery, east end, other diagonal', ex: 17, ez: 0, yaw: -24, vy: 54, f: 100 },
    { label: 'gallery, nearer, tower and town', ex: 4, ez: 0, yaw: -14, vy: 58, f: 130 },
    { label: 'crane cab, high over the town', ex: 2, ez: 12, eye: 12.2, yaw: 12, vy: 46, f: 120 },
    { label: 'on the floor among the guests', ex: -4, ez: 6, eye: 1.7, yaw: 14, vy: 96, f: 105 },
    { label: 'gallery, wide, whole hall', ex: -8, ez: 0, yaw: 8, vy: 62, f: 80 },
    { label: 'low, the twin wisps and a beetle on the trunk', ex: 0, ez: 19, eye: 3.6, yaw: 0, vy: 76, f: 84 },
  ],
  titleCase: true,
  titles: TITLES.map(({ build, designed, ...v }) => v),
  pick: 3,
  pickWhy: 'The owner picked shot 4 (the crane cab): the armillary ring fills the middle, the tower rises on the right and the cabin roof on the left, an imposing, sweeping view that also seats the enlarged props and the wisps on open floor either side of the cursor lane.',
  landed: {
    X1: 'yes: the hall, crane and lamps frame the floor; cabin, tower and the armillary read as separate things (the town sits under the dome, out of this shot).',
    X2: 'partly: boards and rock show near; far walls settle to blue.',
    X3: 'yes: sodium pools, windows lit inside each guest.',
    X4: 'partly: the trunk and pads read as pale strips; the drop cables are thin.',
    X5: 'yes: crane, lamps, train and dish move, and the new critters add their own motion (24 s loop).',
    Z1: 'partly: the wisp pair reads as two pale eared ghosts, exact mirrors either side of the trunk (clearest in the low shot); the drones show as small discs over the tower; the beetles on the trunk are small and dark and hardly read, and the wisps lack a clear face at this size.',
    Z2: 'yes: the rope gate stands about 40 px tall, the dolls and the mask about 20 px, on clear floor.' },
  render(F, fl, P) { return { L: { amb: 0.2, key: { dir: [0.3, -0.6, 0.7], i: 0.2 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
