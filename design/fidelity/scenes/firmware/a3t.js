// firmware/a3t: the a3d vault aisle rebuilt in three.js (three/kit.js): two point lamps with real cube shadow maps
// (the caged lamp's bars stripe the room), noisy brushed-steel, plate and box-door textures, deposit boxes, ribs,
// conduit, bolts and spinner as geometry. Same camera, layout and light positions as a3d. Needs `T3` in scope.
{
const K = T3, { THREE, V, box, poly, mat } = K;
const base = SCENES['firmware/a'], { G0, G1, G2, G3 } = base.lib;
// a3d's aisle, converted to scene coords (y up from the floor, eye at 1.0): a3d Y (down from the eye) -> y = 1 - Y
const EYE = 1.0, HWR = 1.6, HWL = -1.0, YC = 2.7, ZEND = 16, DY = 1.1, RD = 0.9;
const LAMP1 = [0.2, 2.0, 3.4], LAMP2 = [-0.95, 1.9, 6.0];
const fr = (v) => v - Math.floor(v), h2 = K.hash2, tn = K.tnoise;
// ---- bands: the base's ramps (green mode snaps every colour to the four greens anyway) -------------------------------
const RM = base.ramps;
const S2 = (n) => base.s2[n] ?? 0.86;
const BANDS = ['void', 'plate', 'box', 'steel', 'rivet', 'dark', 'jamb', 'wheel', 'bolt', 'pipe', 'bulb', 'seam'].map((n) => (
  { name: n, ramps: [RM[n]], cool: false, s2To: G1, s2k: 0.25, s2s: n === 'bulb' ? 0.9 : S2(n) + 0.08 }));
// the critters' own band (props3t/firmware.critters.js): the Sentinel Drone sprite's two greens, its white eye and dark eye; unused by the set piece
const CRIT = [['#020e06', '#0a461e', '#1ea046', '#8cff9c'], ['#1ea046', '#8cff9c', '#ffffff']];
BANDS.push({ name: 'critter', ramps: CRIT, cool: false, s2To: G1, s2k: 0.25, s2s: 0.9 });
let PAL = null, MT = null;
// ---- textures: light noise everywhere, no flat fills ---------------------------------------------------------------
// floor: 4 × 4 plates per repeat (3.6 m), seams, edge rivets, per-plate tone, brushing that alternates per plate, scuffs
function plateTex() {
  const S = 128, c = 32;
  return K.canvasTex(S, (x, y) => {
    const i = Math.floor(x / c), j = Math.floor(y / c), u = x % c, v = y % c;
    if (u <= 1 || v <= 1) return 0.3;
    if (u === 2 || v === 2) return 1.0;                                     // lit lip of each plate
    const rv = (u < 5 || u > 27) && v % 11 === 5;
    if (rv) return 1.08;
    if ((u < 5 || u > 27) && v % 11 === 6) return 0.62;                       // rivet's shadow side
    const brush = (i + j) & 1 ? h2(x * 0.15 | 0, y + 9) : h2(x, (y * 0.15) | 0);
    let t = 0.86 + (h2(i + 3, j + 7) - 0.5) * 0.12 + (brush - 0.5) * 0.08 + (tn(x / 8, y / 8, 16) - 0.5) * 0.12 + (h2(x, y) - 0.5) * 0.05;
    if (tn(x / 20 + 3, y / 20, 128 / 20) > 0.72) t -= 0.1;                  // oil stains
    return t;
  });
}
// the right wall: panels 2.0 m (u) × 1.3 m (v, two per repeat), seams, a rivet column, horizontal brushing, runs of grime
function wallTex() {
  const S = 128;
  return K.canvasTex(S, (x, y) => {
    const v = y % 64;
    if (x === 0 || v === 0) return 0.45;
    if (x === 1 || v === 1) return 0.98;
    if (x >= 4 && x <= 5 && v % 9 === 4) return 1.1;
    if (x >= 4 && x <= 5 && v % 9 === 5) return 0.66;
    const brush = h2((x * 0.12) | 0, y + 31) * 0.6 + h2(x, y) * 0.4;
    let t = 0.86 + (brush - 0.5) * 0.12 + (tn(x / 10, y / 7, 12.8) - 0.5) * 0.14;
    const run = h2((x / 3) | 0, 77); if (run > 0.82) t -= 0.12 * (1 - v / 64) * (run - 0.82) / 0.18; // grime running down from each seam
    return t;
  });
}
// one deposit-box door (uv 0..1 on its face): bevel, a number plate, a keyhole, brushed steel, one in eight scratched
function doorTex(seed) {
  const Wd = 24, Hd = 34;
  return K.canvasTex(Wd, (x, y) => {
    const yy = Hd - 1 - y;                                                    // yy up
    if (x === 0 || yy === Hd - 1) return 1.06;                               // lit lip (top, aisle side)
    if (x === Wd - 1 || yy === 0) return 0.6;
    if (x >= 9 && x <= 14 && yy >= 22 && yy <= 26) return (x === 9 || yy === 26 ? 0.8 : 1.12) + (h2(x, yy + seed) - 0.5) * 0.06; // number plate
    if (x >= 11 && x <= 12 && yy >= 12 && yy <= 15) return 0.18;             // keyhole
    if (x >= 10 && x <= 13 && yy === 16) return 0.55;
    let t = 0.88 + (h2((x * 0.2) | 0, yy + seed) - 0.5) * 0.12 + (h2(x + seed, yy) - 0.5) * 0.08 + (tn(x / 6, yy / 6, 4) - 0.5) * 0.1;
    if (seed % 8 === 3 && Math.abs(x - yy * 0.5 - 2) < 0.6) t -= 0.14;
    return t;
  }, { h: Hd });
}
// generic brushed / mottled steel and turned (lathe) steel
const steelTex = (seed) => K.canvasTex(64, (x, y) => 0.88 + (h2((x * 0.1) | 0, y + seed) - 0.5) * 0.14 + (tn(x / 9, y / 9, 64 / 9 | 0 || 7) - 0.5) * 0.12 + (h2(x + seed, y) - 0.5) * 0.06);
const turnedTex = () => K.canvasTex(64, (x, y) => 0.86 + (h2(y, 5) - 0.5) * 0.18 + (h2(x, y) - 0.5) * 0.06 + (tn(x / 8, y / 8, 8) - 0.5) * 0.1);
const concreteTex = () => K.canvasTex(64, (x, y) => 0.84 + (tn(x / 6, y / 6, 64 / 6 | 0) - 0.5) * 0.2 + (h2(x, y) - 0.5) * 0.12 - (h2(x * 7, y * 3) > 0.96 ? 0.15 : 0));
const doorTexs = [];
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'green' });
  const B = (n) => PAL.band(n), M = (band, colour, o) => mat(B(band), colour, o);
  const plateT = plateTex(), wallT = wallTex(), steelT = steelTex(3), steel2 = steelTex(9), turned = turnedTex(), conc = concreteTex();
  for (let k = 0; k < 4; k++) doorTexs.push(doorTex(k * 5 + 1));
  const DS = THREE.DoubleSide;
  MT = {
    floor: M('plate', '#2fb85a', { map: plateT }),
    wall: M('plate', '#2aa852', { map: wallT }),
    ceil: M('plate', '#20904a', { map: conc }),
    rib: M('steel', '#30b05a', { map: steel2 }),
    kick: M('steel', '#1c8a40', { map: steelT }),
    pipe: M('pipe', '#38c066', { map: steel2, phong: true, shininess: 30, specular: 0x224422 }),
    back: M('seam', G0),
    boxes: doorTexs.map((t) => M('box', '#3ac466', { map: t })),
    boxTop: M('steel', '#22984a', { map: steelT }),
    far: M('plate', '#1a8040', { map: wallT }), farDark: M('dark', '#0c3a1a', { map: conc }),
    jamb: M('jamb', '#34bc5e', { map: turned, side: DS }),
    rim: M('steel', '#40d070', { map: turned, side: DS, phong: true, shininess: 24, specular: 0x335533 }),
    slabDark: M('dark', '#0c4a22', { map: steelT, side: DS }),
    hub: M('steel', '#3ccc6a', { map: turned, side: DS, phong: true, shininess: 24, specular: 0x335533 }),
    bolt: M('bolt', '#48d878', { map: steel2, phong: true, shininess: 40, specular: 0x446644 }),
    rivet: M('rivet', '#50e080', { phong: true, shininess: 40, specular: 0x446644 }),
    wheel: M('wheel', '#70f096', { map: steel2, phong: true, shininess: 50, specular: 0x557755, emissive: '#26903f' }),
    lampMetal: M('dark', '#1a7a3a'),
    bulb: M('bulb', G3, { emissive: G3 }),
  };
  MT.wear = M('plate', '#3cc86a', { map: plateT }); MT.wear.polygonOffset = true; MT.wear.polygonOffsetFactor = -2; MT.wear.polygonOffsetUnits = -2;
}
// a rod between two scene points
function rod(a, b, r, m, segs = 6) {
  const A = V(...a), Bv = V(...b), d = Bv.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), segs);
  const mesh = K.shadowed(new THREE.Mesh(g, m)); mesh.position.copy(A).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return mesh;
}
// ---- the room ---------------------------------------------------------------------------------------------------------
function buildRoom(G) {
  // floor, with the worn walkway down the middle (a3d's lighter |X| < 0.35)
  G.add(poly([[HWL, 0, -1], [HWR, 0, -1], [HWR, 0, ZEND], [HWL, 0, ZEND]], MT.floor, { uv: [3.6, 3.6], face: [0, 1, 0] }));
  G.add(poly([[-0.35, 0, -1], [0.35, 0, -1], [0.35, 0, ZEND], [-0.35, 0, ZEND]], MT.wear, { uv: [3.6, 3.6], face: [0, 1, 0] }));
  // ceiling and its ribs every 2.4 m (they hang 0.12 and throw the lamp's shadow forward)
  G.add(poly([[HWL, YC, -1], [HWR, YC, -1], [HWR, YC, ZEND], [HWL, YC, ZEND]], MT.ceil, { uv: [1.5, 1.5], face: [0, -1, 0] }));
  for (let z = 0; z < ZEND; z += 2.4) G.add(box(HWL, HWR, YC - 0.12, YC, z, z + 0.22, MT.rib, { uv: [0.8, 0.8] }));
  // right wall: panels, kick plate, conduit on brackets
  G.add(poly([[HWR, 0, -1], [HWR, YC, -1], [HWR, YC, ZEND], [HWR, 0, ZEND]], MT.wall, { uv: [2.0, 2.6], face: [-1, 0, 0] }));
  G.add(box(HWR - 0.04, HWR, 0, 0.2, -1, ZEND, MT.kick, { uv: [0.6, 0.6] }));
  const pipe = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, ZEND + 1, 10), MT.pipe));
  pipe.rotation.x = Math.PI / 2; pipe.position.copy(V(HWR - 0.11, 2.4, (ZEND - 1) / 2)); G.add(pipe);
  for (let z = 0.3; z < ZEND; z += 0.6) G.add(box(HWR - 0.2, HWR, 2.31, 2.33, z, z + 0.05, MT.kick));
  for (let z = 0.3; z < ZEND; z += 1.8) G.add(box(HWR - 0.19, HWR, 2.32, 2.48, z - 0.02, z + 0.07, MT.kick)); // clamps round the pipe
  // left wall: deposit boxes, 0.24 × 0.34 doors that stand 0.03 proud, each its own tone
  G.add(poly([[HWL, 0, -1], [HWL, YC, -1], [HWL, YC, ZEND], [HWL, 0, ZEND]], MT.back, { face: [1, 0, 0] }));
  G.add(box(HWL, HWL + 0.02, 2.4, YC, -1, ZEND, MT.boxTop, { uv: [0.8, 0.8] }));
  const geo = new THREE.BoxGeometry(1, 1, 1), o = new THREE.Object3D(), per = doorTexs.map(() => []);
  for (let c = -4; c * 0.24 < ZEND; c++) for (let r = 0; r < 7; r++) {
    const id = (c + 40) * 17 + r; per[Math.floor(h2(id, 11) * per.length)].push([c, r, id]);
  }
  per.forEach((list, k) => {
    const m = K.shadowed(new THREE.InstancedMesh(geo, MT.boxes[k], list.length)), col = new THREE.Color();
    list.forEach(([c, r, id], i) => {
      const proud = 0.022 + h2(id, 5) * 0.012;
      o.position.copy(V(HWL + proud / 2, r * 0.34 + 0.17 + 0.005, c * 0.24 + 0.12)); o.scale.set(proud, 0.29, 0.2); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      const tone = 0.88 + (h2(id, 3) - 0.5) * 0.34; m.setColorAt(i, col.setRGB(tone, tone, tone));
    });
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; G.add(m);
  });
  // the far end: a plate wall with a dark opening
  G.add(poly([[HWL, 0, ZEND], [HWR, 0, ZEND], [HWR, YC, ZEND], [HWL, YC, ZEND]], MT.far, { uv: [2.0, 2.6], face: [0, 0, -1] }));
  G.add(box(-0.5, 0.5, 0, 1.2, ZEND - 0.05, ZEND, MT.farDark, { uv: [1, 1] }));
}
// ---- the door: a lathe of stepped frame and slab in the right wall; bolts, studs and spinner as parts -----------------
// local frame: y = out of the wall toward the aisle, x/z in the wall plane; turned so local y -> scene -x
function buildDoor(G, zc, anim) {
  const D = new THREE.Group(); D.rotation.z = Math.PI / 2; D.position.copy(V(HWR, DY, zc)); G.add(D);
  const lathe = (pts, m, segs = 48) => { const g = new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r * RD, h)), segs); const ms = K.shadowed(new THREE.Mesh(g, m)); D.add(ms); return ms; };
  // the jamb: three tiers stepping out of the wall (a3d's 0.12 / 0.08 / 0.045 / 0.01, deepened half again so the steps throw shadows)
  lathe([[1.42, 0], [1.42, 0.18], [1.22, 0.18], [1.22, 0.12], [1.1, 0.12], [1.1, 0.068], [0.99, 0.068], [0.99, 0.015]], MT.jamb);
  // the slab: rim, the dark bolt field, stud ring, two hub steps, the boss
  lathe([[0.99, 0.015], [0.97, 0.05], [0.88, 0.05], [0.86, 0.02]], MT.rim);
  lathe([[0.86, 0.02], [0.43, 0.02]], MT.slabDark);
  lathe([[0.43, 0.02], [0.41, 0.06], [0.3, 0.06], [0.29, 0.09], [0.17, 0.09], [0.16, 0.11], [0.08, 0.15], [0.0, 0.16]], MT.hub);
  // 20 rivets round the outer tier, 24 radial bolts, 16 studs
  const sph = new THREE.SphereGeometry(1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2, r = 1.31 * RD, s = K.shadowed(new THREE.Mesh(sph, MT.rivet)); s.scale.setScalar(0.028); s.position.set(Math.cos(a) * r, 0.18, Math.sin(a) * r); D.add(s); }
  const bg = new THREE.CylinderGeometry(0.042, 0.042, (0.855 - 0.48) * RD, 8);
  const bolts = [];
  for (let k = 0; k < 24; k++) { const a = ((k + 0.5) / 24) * Math.PI * 2, r = 0.665 * RD, b = K.shadowed(new THREE.Mesh(bg, MT.bolt)); b.position.set(Math.cos(a) * r, 0.055, Math.sin(a) * r); b.rotation.set(0, -a, Math.PI / 2); D.add(b); bolts.push([b, a]); }
  // the bolts draw a beat behind the wheel (base a's motion().throw: 0 home, 1 drawn) and slide out into the rim's bores,
  // as in a (owner, 2026-12-21, via the audio session: "yes" to the bolts sliding when the wheel turns; a sound needs a
  // bolt that visibly starts, travels and stops)
  anim.push((t, m) => { const r = (0.665 + 0.08 * m.thr) * RD; for (const [b, a] of bolts) b.position.set(Math.cos(a) * r, 0.055, Math.sin(a) * r); });
  for (let k = 0; k < 16; k++) { const a = ((k + 0.5) / 16) * Math.PI * 2, r = 0.45 * RD, s = K.shadowed(new THREE.Mesh(sph, MT.rivet)); s.scale.setScalar(0.022); s.position.set(Math.cos(a) * r, 0.02, Math.sin(a) * r); D.add(s); }
  // the five-spoke spinner, standing off the hub so its spokes shade the slab
  const SP = new THREE.Group(); D.add(SP);
  const spoke = new THREE.CylinderGeometry(0.038, 0.038, 0.4 * RD, 8), ball = new THREE.SphereGeometry(0.065, 12, 8);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2, s = K.shadowed(new THREE.Mesh(spoke, MT.wheel));
    s.position.set(Math.cos(a) * 0.3 * RD, 0.24, Math.sin(a) * 0.3 * RD); s.rotation.set(0, -a, Math.PI / 2); SP.add(s);
    const b = K.shadowed(new THREE.Mesh(ball, MT.wheel)); b.position.set(Math.cos(a) * 0.52 * RD, 0.24, Math.sin(a) * 0.52 * RD); SP.add(b);
  }
  const cap = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.08, 14), MT.wheel)); cap.position.set(0, 0.24, 0); SP.add(cap);
  anim.push((t, m) => { SP.rotation.y = -m.wheel; });
}
// ---- the lamps: a caged pendant on a rod (point light, its bars cast) and a wall bracket lamp ---------------------------
function buildLamps(G, anim) {
  const L1 = new THREE.Group(); G.add(L1);
  L1.add(rod([0, YC, 0], [0, 0.16, 0], 0.016, MT.lampMetal));                  // placeholder positions: set per frame
  const rodMesh = L1.children[0];
  const shade = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.16, 0.09, 14, 1, true), MT.lampMetal)); shade.material = MT.lampMetal; L1.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), MT.bulb); L1.add(bulb);
  const cage = [];
  for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.6; cage.push([Math.cos(a) * 0.14, Math.sin(a) * 0.14]); }
  const bars = cage.map(([cx, cz]) => { const b = rod([cx, -0.02, cz], [cx * 0.6, -0.2, cz * 0.6], 0.008, MT.lampMetal, 4); L1.add(b); return b; });
  const ring = K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.01, 4, 16), MT.lampMetal)); ring.rotation.x = Math.PI / 2; L1.add(ring);
  const P1 = new THREE.PointLight(0xffffff, 7.5, 9, 1.35); P1.castShadow = true; P1.shadow.mapSize.set(512, 512); P1.shadow.bias = -0.002; P1.shadow.normalBias = 0.03; P1.shadow.camera.near = 0.06; L1.add(P1);
  // the group's origin is the lamp; local offsets above (rod drawn from the ceiling) are rebuilt as the group moves
  rodMesh.geometry.dispose(); rodMesh.geometry = new THREE.CylinderGeometry(0.016, 0.016, YC - LAMP1[1] - 0.08, 6);
  rodMesh.quaternion.identity(); rodMesh.position.set(0, (YC - LAMP1[1]) / 2 + 0.04, 0);
  shade.position.set(0, 0.06, 0); bulb.position.set(0, -0.08, 0); ring.position.set(0, -0.2, 0); P1.position.set(0, -0.06, 0);
  bars.forEach((b) => b.position.add(new THREE.Vector3(0, 0, 0)));
  bulb.castShadow = bulb.receiveShadow = false; shade.castShadow = true;
  // the rod hangs from a pivot on the ceiling: swing it as a pendulum so the rod stays attached
  const pivot = new THREE.Group(); pivot.position.copy(V(LAMP1[0], YC, LAMP1[2])); G.add(pivot); G.remove(L1); pivot.add(L1);
  L1.position.set(0, -(YC - LAMP1[1]), 0);
  anim.push((t, m) => { pivot.rotation.z = Math.asin(m.sw / (YC - LAMP1[1])); });
  // the wall bracket lamp, far down the aisle on the box wall
  const L2 = new THREE.Group(); L2.position.copy(V(...LAMP2)); G.add(L2);
  L2.add(box(-0.05 - 0.0, 0.07, -0.03, 0.03, -0.03, 0.03, MT.lampMetal));
  const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 6), MT.bulb); b2.position.set(0.1, -0.05, 0); L2.add(b2);
  const sh2 = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.11, 0.07, 12, 1, true), MT.lampMetal)); sh2.position.set(0.1, 0.01, 0); L2.add(sh2);
  const P2 = new THREE.PointLight(0xffffff, 4.2, 8, 1.4); P2.castShadow = true; P2.shadow.mapSize.set(512, 512); P2.shadow.bias = -0.002; P2.shadow.normalBias = 0.03; P2.shadow.camera.near = 0.06; P2.position.set(0.12, -0.08, 0); L2.add(P2);
}
// ---- titles (round 15): the layer's name in the room, one group per variant and per name --------------------------------
const TITLE_TEXT = { daily: 'Firmware', endless: 'UEFI' };
// hand-made 5 x 7 dot-matrix capitals (the POST screen's face)
const DOTS = {
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'], I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'], M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  W: ['10001', '10001', '10001', '10101', '10101', '10101', '01010'], A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'], U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
};
// round 17: the dot capitals as a kit mask (5 x 7 a glyph, one column apart), for a texture at one texel a dot
function dotMask(text) {
  const n = [...text].length, w = n * 6 - 1, bits = new Uint8Array(w * 7);
  [...text].forEach((ch, k) => { const rows = DOTS[ch]; if (!rows) throw new Error(`firmware/a3t titles: no dot glyph for ${ch}`); rows.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === '1') bits[j * w + k * 6 + i] = 1; }); });
  return { w, h: 7, bits };
}
// a face-on plane (normal -z in scene coords, toward the camera) from x0..x1, y0..y1 at depth z
function facePlane(x0, x1, y0, y1, z, m) {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), m);
  p.position.copy(V((x0 + x1) / 2, (y0 + y1) / 2, z)); p.receiveShadow = true; return p;
}
const TITLES = [
  { id: 'T1', name: 'Enamel blade sign off the box wall', designed: 'upper',
    how: 'Round 17: a bigger dark enamel plate in a raised steel frame with pale letters in the game\u2019s own title face, drawn about as fine as the screen shows, hung on two hooks from an arm bolted to the deposit-box wall near the camera and lit by its own hooded lamp, like a blade sign on a station platform.',
    build(G, text) {
      // round 17 (round 15 noted this was small, at the edge of readable): the letters are a kit face at about one texel a
      // screen pixel, taller than before, on a plate sized from them; the lamp, not a glow, lights them
      const m = TK.mask(text, T1FACE), t = 0.0131, pad = 5, z = 1.9, X0 = HWL + 0.04, X1 = X0 + (m.w + pad * 2) * t, Y1 = 1.85, Y0 = Y1 - (m.h + pad * 2) * t;
      G.add(box(HWL, HWL + 0.02, Y1 - 0.02, 2.22, z - 0.06, z + 0.06, MT.kick));
      G.add(box(HWL, X1 + 0.03, 2.11, 2.15, z - 0.018, z + 0.018, MT.lampMetal));
      G.add(rod([HWL + 0.01, 2.0, z], [HWL + 0.3, 2.125, z], 0.012, MT.lampMetal, 4));
      for (const x of [X0 + 0.07, X1 - 0.07]) G.add(rod([x, 2.11, z], [x, Y1 + 0.01, z], 0.008, MT.lampMetal, 4));
      // the plate: a steel back, a raised frame round the enamel face
      G.add(K.shadowed(box(X0 - 0.02, X1 + 0.02, Y0 - 0.02, Y1 + 0.02, z, z + 0.02, MT.kick)));
      for (const [a, b, c, d] of [[X0 - 0.02, X1 + 0.02, Y1, Y1 + 0.02], [X0 - 0.02, X1 + 0.02, Y0 - 0.02, Y0], [X0 - 0.02, X0, Y0, Y1], [X1, X1 + 0.02, Y0, Y1]])
        G.add(box(a, b, c, d, z - 0.014, z, MT.lampMetal));
      const c = TK.canvasOf(m, { ink: '#ffffff', ground: '#262626', pad }), tx = TK.texture(THREE, c); tx.userData.colour = false;
      G.add(facePlane(X0, X1, Y0, Y1, z - 0.002, mat(PAL.band('wheel'), '#86f4a6', { map: tx })));
      // the sign's own lamp: a hooded bulb on a bent arm out in front of the plate's middle, a point light without shadows
      const lx = (X0 + X1) / 2, ly = Y1 + 0.1, lz = z - 0.26;
      G.add(rod([lx, 2.13, z], [lx, 2.13, lz + 0.02], 0.009, MT.lampMetal, 4), rod([lx, 2.13, lz + 0.02], [lx, ly + 0.04, lz], 0.009, MT.lampMetal, 4));
      const hood = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.06, 0.05, 10, 1, true), MT.lampMetal)); hood.position.copy(V(lx, ly + 0.02, lz)); G.add(hood);
      const bb = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), MT.bulb); bb.position.copy(V(lx, ly - 0.005, lz)); G.add(bb);
      const pl = new THREE.PointLight(0xffffff, T1LAMP, 1.6, 1.4); pl.position.copy(V(lx, ly - 0.04, lz - 0.04)); G.add(pl);
    } },
  // T2's dot-matrix glyphs are hand-made capitals only: it keeps its case whatever the owner picks
  { id: 'T2', name: 'Nameboard hung from a ceiling rib', designed: 'upper', fixedCase: true,
    how: 'Round 17: a long steel nameboard with painted dot-matrix letters, now drawn a dot to a screen pixel, hung on two chains from a ceiling rib down the aisle and lit by the bracket lamp, like an aisle sign in a vault or a warehouse.',
    build(G, text) {
      const z = 7.2, wide = text.length > 5, X0 = wide ? -0.92 : -0.42, X1 = wide ? 1.52 : 1.02, Y0 = 1.86, Y1 = 2.42;
      for (const x of [X0 + 0.12, X1 - 0.12]) for (let y = Y1; y < YC - 0.12; y += 0.06) G.add(box(x - 0.008, x + 0.008, y, y + 0.045, z + 0.1, z + 0.116, MT.lampMetal));
      G.add(K.shadowed(box(X0, X1, Y0, Y1, z, z + 0.04, MT.kick)));
      // round 17: the dot-matrix capitals at one texel a dot, about a screen pixel each from the camera, centred on the board
      const dm = dotMask(text), c = TK.canvasOf(dm, { ink: '#ffffff', ground: '#242424', pad: 0 }), tex = TK.texture(THREE, c); tex.userData.colour = false;
      const t = 0.05, cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2;
      G.add(facePlane(X0, X1, Y0, Y1, z - 0.002, MT.lampMetal));
      G.add(facePlane(cx - (dm.w * t) / 2, cx + (dm.w * t) / 2, cy - (dm.h * t) / 2, cy + (dm.h * t) / 2, z - 0.004, mat(PAL.band('wheel'), '#78f09c', { map: tex })));
      // a 1 px-ish rim: top and bottom battens
      G.add(box(X0 - 0.02, X1 + 0.02, Y1, Y1 + 0.03, z - 0.01, z + 0.05, MT.lampMetal), box(X0 - 0.02, X1 + 0.02, Y0 - 0.03, Y0, z - 0.01, z + 0.05, MT.lampMetal));
    } },
  { id: 'T3', name: 'Brass sign on a stand in the aisle', designed: 'upper',
    how: 'Round 17: a cast plate with raised letters in the game\u2019s own title face, one block per letter pixel, on a two-legged floor stand beside the walkway, like the easel sign at the door of a bank vault.',
    build(G, text) {
      const z = 2.45, wide = text.length > 5, X0 = wide ? 0.12 : 0.5, X1 = wide ? 1.32 : 1.16, Y0 = 0.5, Y1 = 0.78;
      // two legs on round feet, a crossbar
      for (const x of [X0 + 0.1, X1 - 0.1]) {
        G.add(rod([x, 0, z + 0.03], [x, Y1 - 0.02, z + 0.03], 0.014, MT.pipe, 6));
        const foot = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.02, 12), MT.rim)); foot.position.copy(V(x, 0.01, z + 0.03)); G.add(foot);
      }
      G.add(rod([X0 + 0.1, 0.24, z + 0.03], [X1 - 0.1, 0.24, z + 0.03], 0.01, MT.pipe, 6));
      G.add(K.shadowed(box(X0, X1, Y0, Y1, z, z + 0.025, MT.rim)));
      // round 17: raised letters in the game's title face, one block per letter pixel (about a screen pixel each) standing
      // proud of a dark ground inside the rim, catching the pendant lamp on their tops
      const m = TK.mask(text, { font: 'nullion' }), t = 0.0168, cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2, lx = cx - (m.w * t) / 2, ly = cy + (m.h * t) / 2;
      G.add(box(X0 + 0.03, X1 - 0.03, Y0 + 0.03, Y1 - 0.03, z - 0.003, z, MT.lampMetal));
      const bl = K.boxes(MT.wheel);
      for (let j = 0; j < m.h; j++) for (let i = 0; i < m.w; i++) if (m.bits[j * m.w + i]) bl.add(lx + i * t, lx + (i + 1) * t, ly - (j + 1) * t, ly - j * t, z - 0.012, z - 0.003);
      G.add(bl.build());
    } },
];
const TITLE_REC = 'T1';
const T1FACE = { font: 'nullion' }, T1LAMP = 3.0;
function buildTitles(G) {
  const groups = {};
  for (const v of TITLES) for (const mode of ['daily', 'endless']) {
    const g = new THREE.Group(); g.name = `title ${v.id} ${mode}`; v.build(g, v.fixedCase ? TITLE_TEXT[mode].toUpperCase() : TK.cased('firmware', TITLE_TEXT[mode], v.designed)); G.add(g); (groups[v.id] ??= {})[mode] = g;
  }
  return () => {
    const cur = window.SP_TITLE?.firmware ?? TITLE_REC, mode = window.SP_TITLE_MODE === 'endless' ? 'endless' : 'daily';
    if (!groups[cur]) throw new Error(`firmware/a3t: no title variant ${cur}`);
    for (const [id, gm] of Object.entries(groups)) for (const [md, g] of Object.entries(gm)) g.visible = id === cur && md === mode;
  };
}
// one world per shot
const worlds = new Map();
TK.onCase('firmware', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = []; scene.add(G);
  if (P.mirror) G.scale.x = -1;                                               // the mirrored thumb: the whole room flips
  buildRoom(G); buildDoor(G, P.zc, anim); buildLamps(G, anim);
  const showTitle = buildTitles(G);
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  scene.fog = new THREE.Fog(0x020e06, 5, 19);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.mirror ? W - P.vx : P.vx, vy: P.vy, f: P.f, eye: EYE, near: 0.1, far: 60 });
  const w = { scene, cam, update: (t, m) => { showTitle(); for (const a of anim) a(t, m); } };
  worlds.set(key, w); return w;
}
const shot = (P) => ({ vx: 100, vy: 80, f: 160, zc: 2.3, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), w = world(p), on = fl.motion !== false;
  const mo = base.lib.motion(t, on), m = { wheel: mo.wheel + 0.3, thr: mo.throw, sw: on ? 0.1 * Math.sin((t * TAU) / 7) : 0 };
  w.update(on ? t : 0, m);
  if (window.SP_MODE === 'props') P3.furnish('firmware/a3t', w.scene, w.cam, on ? t : 0, { K, PAL, R: { ...RM, critter: CRIT[0] } });
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.15, grain: 0.045, edge: 0.45, crease: 0.2, ao: 0.4 });
}
SCENES['firmware/a3t'] = {
  title: 'Firmware: inside the vault, in depth (three.js)',
  name: 'The vault door: textured (three.js)',
  card: 'NEW (three.js): the same vault aisle as A3D, rebuilt as real 3D in three.js: the caged lamp and the bracket lamp are point lights with cube shadow maps, so the cage bars, the ceiling ribs, the conduit, the box doors and the door\u2019s tiers, bolts and spinner throw real shadows; brushed-steel, plate and box-door textures carry light noise, with screen AO, a 1 px edge, grain and a Bayer dither onto the four greens. The handwheel turns a third of a turn and the lamp swings. Round 12 (owner, via the audio session): the 24 bolts slide out into the rim a beat behind the wheel and back (16 s loop: out from 1.3 s, seated 5.8 s; back from 9.3 s, home 13.8 s), as base A\u2019s motion has them. Round 15 (titles): the layer\u2019s name was added to the room in three variants (an enamel blade sign, a hung nameboard, a brass floor sign); the recommended one is shown by default.',
  layer: 'firmware', mode: 'green', customPal: null,
  s2: base.s2,
  ramps: SCENES['firmware/a3d'].ramps,
  takes: [
    { id: 'DT1', name: 'The door is a wheel in the wall', area: 'form', refs: ['r3', 'r1'],
      seen: 'The JP Morgan door seen from the aisle is a wheel set in the wall: a stepped frame, then a plain rim, 24 radial bolts, a stud ring and a hub.',
      rule: 'A vault door is read by its rings, and stays readable when seen at a slant.',
      apply: 'A lathe of jamb tiers and slab rings in the right wall, with 24 round bolts, 16 studs, 20 frame rivets and the five-spoke spinner as meshes.' },
    { id: 'DT2', name: 'Stepped frame stands out of the wall', area: 'form', refs: ['r2', 'r4'],
      seen: 'The frames of the Bureau of Engraving and Cleveland doors step out from the wall in tiers.',
      rule: 'The jamb tiers are deep enough to show their sides and throw a shadow on the next tier.',
      apply: 'A3D\u2019s tier depths deepened by half (0.18 at most); the lamp\u2019s cube shadow lands on the inner tiers.' },
    { id: 'DT3', name: 'Rows of boxes, converging', area: 'texture', refs: ['r1', 'r9', 'r11'],
      seen: 'Old Colony and the Ocean National engraving line the aisle with deposit boxes in rows that converge.',
      rule: 'The aisle wall is a grid of small doors; their size is the distance.',
      apply: 'Seven rows of instanced box doors standing 2\u20133 cm proud, each its own tone, with a textured bevel, number plate and keyhole.' },
    { id: 'DT4', name: 'One lamp, real shadows', area: 'light', refs: ['r7', 'r9', 'r8'],
      seen: 'Piranesi and the Ocean National engraving light a long space from one point and let the far end fall away.',
      rule: 'A point lamp with falloff makes the brightest place, its cage and the ribs stripe the room, and the far aisle goes dark.',
      apply: 'Two point lights with shadow maps at a3d\u2019s lamp positions, a dim ambient, and fog to the darkest green.' },
    { id: 'DT5', name: 'No smooth flats', area: 'texture', refs: ['r12', 'r13', 'r10'],
      seen: 'Metal plates run in streaks; the dithered Hercules image separates parts by density alone.',
      rule: 'Every surface carries light noise: brushing, seams, rivets, stains; four greens are reached by dither density.',
      apply: 'Floor plates with alternating brushing and oil stains, panelled wall with grime runs, mottled ceiling, turned steel on the door; a wider Bayer spread and grain in the post pass.' },
    { id: 'DT6', name: 'Cause, then the room answers', area: 'motion', refs: ['r6', 'r5'],
      seen: 'The handwheel is what moves the bolts.',
      rule: 'The wheel turns; the lamp sways on its rod and the shadows swing with it.',
      apply: 'The spinner turns a third of a turn in a 16 s loop; the pendant swings 0.1 m on a 7 s period and its light and cage shadows move.' },
    { id: 'DT7', name: 'Materials keep their greens', area: 'palette', refs: ['r13', 'r12'],
      seen: 'The dithered Hercules image separates parts by density alone.',
      rule: 'Each material dithers only within its own ramp of the four greens; only steel, bolts, the spinner and the bulb reach G3.',
      apply: 'One palette band per a3d ramp (box, plate, steel, bolt, wheel, dark, jamb, pipe, bulb), snapped to the green mode.' },
  ],
  thumbs: SCENES['firmware/a3d'].thumbs,
  pick: 0, pickWhy: 'Same as A3D, so the two renderers can be compared shot for shot.',
  titleCase: true,
  titles: TITLES.map(({ build, designed, fixedCase, ...v }) => (v.id === TITLE_REC ? { ...v, rec: true, why: 'It hangs near and square to the camera in the dark upper left, clear of the door and the props; it is now bigger, its letters crisp and pale on dark enamel and lit by its own hooded lamp, so the name reads plainly the whole loop.' } : v)),
  landed: {
    DT1: 'yes: rim, 24 round bolts with dark gaps, studs, hub and the spinner read as a wheel foreshortened in the wall; the spinner is less crisp than A3D\u2019s, as its own shadow falls on the hub',
    DT2: 'yes: the deeper tiers show their sides and the lamp\u2019s shadow steps across them',
    DT3: 'partly: near doors read as a grid with dark gaps and varied tones; past a few metres the vertical gaps merge and the rows read as converging stripes',
    DT4: 'yes: the pendant is the brightest thing, its shade and cage throw a pool and bar shadows on the floor and boxes, ribs and conduit shade, and the far end fades to the darkest green',
    DT5: 'yes: no flat area left: brushing, seams, rivets and stains break every surface into dither',
    DT6: 'yes: the spinner turns and the pendant swings from its ceiling pivot; the pool and shadows move with it',
    DT7: 'yes: every pixel is one of the four greens within its material\u2019s ramp; G3 only on bulb, spinner and lit bolt and rim edges',
  },
  // the engine path draws nothing; the three.js frame is written in postSnap, honouring the pass flags
  render(F, fl, P) {
    P = shot(P);
    const ko = [], bx = (x0, y0, x1, y1) => { x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); if (x1 > x0 && y1 > y0) ko.push({ x: P.mirror ? W - x1 : x0, y: y0, w: x1 - x0, h: y1 - y0 }); };
    const lx = P.vx + (P.f * LAMP1[0]) / LAMP1[2], ly = P.vy + (P.f * (EYE - LAMP1[1])) / LAMP1[2];
    bx(lx - 14, 0, lx + 14, ly + 12);
    { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let k = -10; k <= 10; k++) { const z = P.zc + (k / 10) * RD, h = Math.sqrt(Math.max(0, RD ** 2 - (z - P.zc) ** 2)), x = P.vx + (P.f * HWR) / z, yc = EYE - DY; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, P.vy + (P.f * (yc - h)) / z); y1 = Math.max(y1, P.vy + (P.f * (yc + h)) / z); } bx(x0, y0, x1, y1); }
    return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: { pos: 0.08, amt: 0.6 } }, keepOut: ko, notes: [] };
  },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
