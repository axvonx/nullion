// smram/z3t: version Z, the buried ship (owner, 2026-12-21: "Combine C3T and Y3T for a hybridization of the maritime/mining
// themes"). Y3T's strongroom cut into rock, with C3T's ship in it: the back of the room is the planked hull of a ship that
// the mountain closed over, oak frames, brass-ringed portholes onto black water, a tide-mark with barnacles under it, deck
// beams shoring the ceiling like pit timbers, a ship's bell hung from one, and pit props along the rock wall. The chained
// iron door stays cut into the rock at the left. Scene coordinates: x right, y up from the floor, z away from the eye (metres).
{
const K = T3, { THREE, V, box, mat } = K;
const C = ['#0c0a06', '#483c2e', '#86725a', '#c2b096', '#f0e6d2'];
const RM = {
  rock: [C[0], C[0], C[1], C[1], C[2], C[3]], floor: [C[0], C[1], C[2], C[3], C[3]], iron: [C[0], C[0], C[1], C[2], C[3], C[4]],
  wood: [C[0], C[1], C[1], C[2], C[3]], brass: [C[0], C[1], C[2], C[3], C[4]], lamp: [C[3], C[4], C[4]], dark: [C[0], C[1]],
  critter: ['#000000', '#404040', '#808080', '#c0c0c0', '#ffffff'],   // the Vault Core's silvers, only for the critters
};
const BANDS = [
  { name: 'void', ramp: 'dark', ramps: [RM.dark], cool: false },
  { name: 'rock', ramps: [RM.rock], cool: false }, { name: 'dust', ramp: 'floor', ramps: [RM.floor], cool: false },
  { name: 'iron', ramps: [RM.iron], cool: false }, { name: 'wood', ramps: [RM.wood], cool: false },
  { name: 'dark', ramps: [RM.dark], cool: false }, { name: 'lamp', ramps: [RM.lamp], cool: false, s2s: 0.95 },
  { name: 'marble', ramps: [RM.brass], cool: false, s2s: 0.9 }, { name: 'glass', ramps: [RM.lamp], cool: false, s2s: 0.9 }, { name: 'cloth', ramps: [RM.wood], cool: false },
  { name: 'pool', ramps: [RM.floor], cool: false, s2s: 0.9 },
  { name: 'lock', ramp: 'brass', ramps: [RM.brass], cool: false, s2k: 0.12, s2s: 0.98 },
  { name: 'critter', ramps: [RM.critter], cool: false },
];
const h2 = K.hash2, tn = K.tnoise, vn = K.vnoise;
const X0 = -3.4, X1 = 3.4, Y1 = 3.1, ZF = -3.0, ZB = 4.8;      // room: side walls, ceiling, vestibule wall, back rock
const ZD = 4.3, DX = -1.8, DW = 1.1, DH = 2.3;                 // the door's face plane, its centre x, half width, height
let PAL = null, MT = null;
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'sepia' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o), DS = THREE.DoubleSide;
  const rockT = K.canvasTex(128, (x, y) => {
    const pick = ((x * 0.9 + y * 0.5) % 11) < 1.3 && tn(x / 30, y / 30, 4) > 0.5 ? -0.16 : 0;
    const band = Math.sin(y * 0.28 + tn(x / 40, y / 40, 3) * 4) * 0.12, crack = Math.abs(tn(x / 16, y / 22, 41) - 0.5) < 0.018 ? -0.25 : 0;
    return 0.78 + band + crack + (tn(x / 12, y / 12, 10) - 0.5) * 0.45 + (tn(x / 4, y / 4, 32) - 0.5) * 0.1 + (h2(x, y) - 0.5) * 0.06 + pick;
  });
  const dustT = K.canvasTex(128, (x, y) => (x % 64 < 1.5 || y % 64 < 1.5 ? -0.0 : 0) + (x % 64 < 1.5 || y % 64 < 1.5 ? 0.62 : 0.84 + (h2(Math.floor(x / 64), Math.floor(y / 64)) - 0.5) * 0.12) - 0.04 + (tn(x / 24, y / 24, 5) - 0.5) * 0.3 + (tn(x / 5, y / 5, 25) - 0.5) * 0.08 + (h2(x, y) - 0.5) * 0.05);
  const plateT = K.canvasTex(64, (x, y) => { const px = Math.floor(x / 32), py = Math.floor(y / 32); if (x % 32 < 1.5 || y % 32 < 1.5) return 0.55; return 0.88 + (h2(px, py) - 0.5) * 0.16 + (tn(x / 9, y / 9, 7) - 0.5) * 0.1; });
  const ashT = K.canvasTex(64, (x, y) => { const r = Math.floor(y / 16), u = (x + (r % 2) * 16) % 32; if (y % 16 < 1.5 || u < 1.5) return 0.55; return 0.9 + (h2(Math.floor((x + (r % 2) * 16) / 32), r) - 0.5) * 0.18 + (tn(x / 8, y / 8, 8) - 0.5) * 0.08; });
  const plankT = K.canvasTex(64, (x, y) => { const b = Math.floor(y / 16); if (y % 16 < 1.5) return 0.5; return 0.88 + (h2(b, 3) - 0.5) * 0.2 + (tn(x / 24, y / 3, 8) - 0.5) * 0.12; });
  const boardsT = (n, seed) => K.canvasTex(64, (x, y) => { const bh = 64 / n, b = Math.floor(y / bh), v = y - b * bh, off = Math.floor(h2(b, seed) * 64), j = (x + off) % 64; if (v < 1 || j === 0) return 0.6; return 0.9 + (h2(b + seed, 3) - 0.5) * 0.14 + (tn(x / 12, y / 3, 64 / 12 | 0) - 0.5) * 0.08; });
  const oakT = () => K.canvasTex(32, (x, y) => 0.9 + (tn(x / 3, y / 14, 32 / 14 | 0 || 1) - 0.5) * 0.12 + (h2(x, y >> 3) > 0.94 ? -0.06 : 0));
  const plaqueT = K.canvasTex(64, (x, y) => ((y > 10 && y < 14) || (y > 22 && y < 25) || (y > 34 && y < 37) ? (x > 6 && x < 58 - (y % 7) * 4 ? 0.25 : 0.9) : 0.9));
  MT = {
    rock: M('rock', '#8a7660', { map: rockT, side: DS }), floor: M('dust', '#b09c80', { map: dustT }),
    frame: M('marble', '#d8cdb8', { map: ashT, phong: true, shininess: 60, specular: 0x403828 }), iron: M('iron', '#6a5a46', { map: plateT }), ironP: M('iron', '#5a4a3a'), ironHi: M('iron', '#d0b890', { phong: true, shininess: 40, specular: 0x302820 }),
    hull: M('wood', '#b09a7c', { map: boardsT(4, 7), side: DS }), oak: M('wood', '#8c7558', { map: oakT() }), bell: M('lock', '#e0ccaa', { phong: true, shininess: 50, specular: 0x403428, side: DS }), barn: M('rock', '#7a6a54'),
    wood: M('wood', '#9a8266', { map: plankT }), chain: M('iron', '#c0aa88', { phong: true, shininess: 40, specular: 0x403428 }),
    lock: M('lock', '#e0ccaa', { phong: true, shininess: 50, specular: 0x403428 }), dark: M('dark', '#0c0a06', { side: DS }),
    lamp: M('lamp', '#f0e6d2', { emissive: '#f0e6d2' }), marble: M('marble', '#e6dccb', { map: K.canvasTex(128, (x, y) => 0.86 + (tn(x / 30, y / 30, 4) - 0.5) * 0.2 + (Math.abs(Math.sin(x * 0.07 + y * 0.03 + tn(x / 20, y / 20, 9) * 5)) < 0.06 ? -0.2 : 0)), phong: true, shininess: 70, specular: 0x605040 }),
    glass: M('glass', '#d8cdb0', { phong: true, shininess: 150, specular: 0xffffff, emissive: '#2a2216' }), cloth: M('cloth', '#8a6a4a', { map: K.canvasTex(32, (x, y) => 0.8 + (((x + y) % 4) < 2 ? 0.1 : -0.05) + (h2(x, y) - 0.5) * 0.08) }), crystal: M('lamp', '#f4dca0', { emissive: '#e8b868', phong: true, shininess: 150, specular: 0xffffff }),
    paper: M('lock', '#e8dcc0'), vein: M('lamp', '#e8a850', { emissive: '#e8a850' }), brassP: M('lock', '#f0dcb0', { phong: true, shininess: 120, specular: 0x806040 }), plaque: M('lock', '#d8c4a0', { map: plaqueT }), seal: M('lock', '#7a5e46'),
    ttOak: M('wood', '#5c4a36', { map: oakT() }), ttGilt: M('lock', '#f0dcb0', { phong: true, shininess: 90, specular: 0x806040 }), ttInk: M('dark', '#1a140c'), ttBoard: M('wood', '#4a3c2c', { map: plankT }), ttPaint: M('lamp', '#e8dcc4'),
  };
}
const add = (G, m) => { G.add(m); return m; };
const bx = (G, x0, x1, y0, y1, z0, z1, m, uv = 0.8) => add(G, box(x0, x1, y0, y1, z0, z1, m, { uv: [uv, uv] }));
// a rough rock surface: a plane w × h, its far side bumped by noise; oriented by (rx, ry), placed at scene (x, y, z)
function rockPlane(G, w, h, nx, ny, rx, ry, x, y, z, amp, seed, m = MT.rock) {
  const g = new THREE.PlaneGeometry(w, h, nx, ny), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i), v = p.getY(i), e = Math.min(1, Math.min(Math.abs(u - w / 2), Math.abs(u + w / 2), Math.abs(v - h / 2), Math.abs(v + h / 2)) / 0.01 + 1);
    p.setZ(i, (vn(u * 0.9 + seed, v * 0.9) * 0.7 + vn(u * 2.7, v * 2.7 + seed) * 0.3) * amp * (e > 0 ? 1 : 1));
  }
  g.rotateX(rx); g.rotateY(ry); g.translate(x, y, -z); K.worldUV(g, 1.6, 1.6);
  const me = K.shadowed(new THREE.Mesh(g, m)); G.add(me); return me;
}
function chest(G, x, z, w, d, h, yaw, y = 0) {
  const g = new THREE.Group(); g.position.copy(V(x, y, z)); g.rotation.y = -yaw; G.add(g);
  const part = (a, b, c, d2, e, f, m) => { const me = box(a, b, c, d2, e, f, m, { uv: [0.5, 0.5] }); g.add(me); return me; };
  part(-w / 2, w / 2, 0, h * 0.7, -d / 2, d / 2, MT.wood);
  part(-w / 2 - 0.02, w / 2 + 0.02, h * 0.7, h * 0.88, -d / 2 - 0.02, d / 2 + 0.02, MT.wood);
  part(-w * 0.4, w * 0.4, h * 0.88, h, -d * 0.4, d * 0.4, MT.wood);
  for (const sx of [-0.3, 0.3]) { part(w * sx - 0.04, w * sx + 0.04, 0, h * 0.9, -d / 2 - 0.035, d / 2 + 0.035, MT.ironP); part(w * sx - 0.04, w * sx + 0.04, h * 0.9, h * 0.97, -d * 0.42, d * 0.42, MT.ironP); }
  part(-0.05, 0.05, h * 0.6, h * 0.86, -d / 2 - 0.06, -d / 2 - 0.02, MT.lock);                         // hasp and lock on the near face
  part(-0.07, 0.07, h * 0.5, h * 0.62, -d / 2 - 0.1, -d / 2 - 0.05, MT.lock);
  return g;
}
function build(G) {
  // the room: rock on three sides and above, a dust floor, the vestibule wall with its grille behind the eye
  const fl = new THREE.PlaneGeometry(X1 - X0, ZB - ZF - 0.2, 20, 20); fl.rotateX(-Math.PI / 2);
  { const p = fl.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, (vn(p.getX(i) * 0.8, p.getZ(i) * 0.8) - 0.5) * 0.08); }
  fl.translate((X0 + X1) / 2, 0, -(ZF + ZB) / 2); K.worldUV(fl, 1.8, 1.8); add(G, K.shadowed(new THREE.Mesh(fl, MT.floor)));
  rockPlane(G, ZB - ZF + 2, Y1 + 0.4, 40, 14, 0, Math.PI / 2, X0, Y1 / 2, (ZF + ZB) / 2, 0.35, 1);              // left wall (faces +x)
  rockPlane(G, ZB - ZF + 2, Y1 + 0.4, 40, 14, 0, -Math.PI / 2, X1, Y1 / 2, (ZF + ZB) / 2, 0.35, 5);             // right wall
  rockPlane(G, X1 - X0 + 2, ZB - ZF + 2, 30, 30, Math.PI / 2, 0, (X0 + X1) / 2, Y1, (ZF + ZB) / 2, 0.4, 9);      // ceiling
  rockPlane(G, X1 - X0 + 2, Y1 + 0.4, 36, 14, 0, 0, (X0 + X1) / 2, Y1 / 2, ZB, 0.3, 13);                         // back rock
  // the vestibule wall (dressed stone, an opening with a grille of bars) at ZF
  bx(G, X0 - 1, -1.0, 0, Y1 + 0.4, ZF - 0.4, ZF, MT.frame); bx(G, 1.0, X1 + 1, 0, Y1 + 0.4, ZF - 0.4, ZF, MT.frame); bx(G, -1.0, 1.0, 2.2, Y1 + 0.4, ZF - 0.4, ZF, MT.frame);
  for (let k = 0; k <= 8; k++) bx(G, -0.95 + k * 0.2375 - 0.025, -0.95 + k * 0.2375 + 0.025, 0, 2.2, ZF - 0.22, ZF - 0.17, MT.ironHi);
  for (const y of [0.55, 1.4]) bx(G, -1.0, 1.0, y, y + 0.05, ZF - 0.3, ZF - 0.22, MT.ironHi);
  // the door: a dressed-stone frame, a riveted leaf, hinge straps, bolt housings, lock plate, hasp, chain, padlock, seals
  const dl = DX - DW, dr = DX + DW;
  bx(G, dl - 0.3, dl - 0.02, 0, DH + 0.3, ZD - 0.05, ZB + 0.3, MT.frame, 0.5); bx(G, dr + 0.02, dr + 0.3, 0, DH + 0.3, ZD - 0.05, ZB + 0.3, MT.frame, 0.5);
  bx(G, dl - 0.3, dr + 0.3, DH + 0.02, DH + 0.3, ZD - 0.07, ZB + 0.3, MT.frame, 0.5);
  bx(G, dl - 0.02, dr + 0.02, 0, DH + 0.02, ZD, ZD + 0.25, MT.iron, 1.0);
  bx(G, dl + 0.12, dr - 0.12, 0.1, DH - 0.1, ZD - 0.03, ZD + 0.03, MT.ironP, 0.7);                                  // raised centre panel
  for (const y of [0.4, 1.15, 1.9]) bx(G, dl, dl + 0.95, y, y + 0.17, ZD - 0.06, ZD, MT.ironP);                       // hinge straps
  for (const y of [0.4, 1.15, 1.9]) { const kn = add(G, K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.22, 10), MT.ironHi))); kn.position.copy(V(dl - 0.04, y + 0.085, ZD - 0.03)); }
  for (const y of [0.45, 1.15, 1.85]) bx(G, dr - 0.3, dr - 0.04, y, y + 0.2, ZD - 0.08, ZD, MT.ironP);                // bolt housings
  const esc = add(G, K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 16), MT.ironHi))); esc.rotation.x = Math.PI / 2; esc.position.copy(V(DX + 0.4, 1.15, ZD - 0.04));
  const kh = add(G, new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 10), MT.dark)); kh.rotation.x = Math.PI / 2; kh.position.copy(V(DX + 0.4, 1.15, ZD - 0.075));
  const riv = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 5, 3), MT.ironHi, 160), dm = new THREE.Object3D(); let k = 0;
  for (let i = 0; i < 6; i++) for (let j = 0; j < 8 && k < 160; j++) { dm.position.copy(V(dl + 0.16 + i * 0.35 * (DW * 2 - 0.3) / 1.9, 0.2 + j * 0.28, ZD - 0.035)); dm.updateMatrix(); riv.setMatrixAt(k++, dm.matrix); }
  riv.count = k; riv.instanceMatrix.needsUpdate = true; G.add(riv);
  // hasp bar across the door with its staples, two chain runs sagging to the padlock, and the padlock
  bx(G, DX - 0.9, DX + 0.9, 1.5, 1.62, ZD - 0.1, ZD - 0.04, MT.ironHi);
  for (const sx of [-0.8, 0.8]) bx(G, DX + sx - 0.04, DX + sx + 0.04, 1.4, 1.74, ZD - 0.16, ZD - 0.1, MT.ironHi);
  const lg = new THREE.TorusGeometry(0.075, 0.028, 5, 10); lg.scale(1.3, 1, 1);
  const run = (x0, sgn) => { for (let j = 0; j < 7; j++) { const t = j / 6, x = x0 + sgn * (0.8 * t), y = 1.56 - Math.sin(t * Math.PI * 0.5) * 0.52 * (t > 0 ? 1 : 0) - 0.0; const l = K.shadowed(new THREE.Mesh(lg, MT.chain)); l.position.copy(V(x, y, ZD - 0.17)); l.rotation.set(j % 2 ? Math.PI / 2 : 0, 0, Math.atan2(-0.52 * Math.cos(t * Math.PI * 0.5) * 0.5, sgn * 0.8) * 0); G.add(l); } };
  run(DX - 0.8, 1); run(DX + 0.8, -1);
  const lb = add(G, box(DX - 0.17, DX + 0.17, 0.82, 1.12, ZD - 0.37, ZD - 0.17, MT.lock, { uv: [0.5, 0.5] }));
  const sh = add(G, K.shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.045, 6, 14, Math.PI), MT.lock))); sh.position.copy(V(DX, 1.12, ZD - 0.27));
  const ks = add(G, new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 8), MT.dark)); ks.rotation.x = Math.PI / 2; ks.position.copy(V(DX, 0.95, ZD - 0.375));
  // wax seals on cords, one across the door's edge, one over the hasp
  for (const [sx, sy, r] of [[DX + 1.0, 0.8, 0.11], [DX - 0.95, 1.3, 0.09]]) { const s = add(G, K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.1, 0.04, 12), MT.seal))); s.rotation.x = Math.PI / 2; s.position.copy(V(sx, sy, ZD - 0.07)); }
  bx(G, DX - 0.5, DX + 0.5, DH + 0.06, DH + 0.26, ZD - 0.12, ZD - 0.07, MT.plaque, 0.4);                              // the plaque on the lintel
  // strongboxes, stacked and standing on the right, untouched
  chest(G, 1.9, 3.7, 1.15, 0.65, 0.62, 0.15); chest(G, 1.85, 3.72, 0.95, 0.55, 0.5, -0.1, 0.62);
  chest(G, 2.95, 3.4, 0.9, 0.6, 0.55, -0.3); chest(G, 0.95, 3.0, 0.8, 0.55, 0.5, 0.35); chest(G, 2.85, 2.2, 0.75, 0.5, 0.45, 0.1);
  chest(G, 0.55, 4.25, 1.0, 0.55, 0.55, 0.05);
  // a loose coil of chain and a hook on the left, where the stone frame meets the wall; nothing more
  const cg = new THREE.TorusGeometry(0.11, 0.03, 5, 10);
  for (let j = 0; j < 5; j++) { const l = K.shadowed(new THREE.Mesh(cg, MT.chain)); l.position.copy(V(-3.05 + h2(j, 1) * 0.3, 0.03 + (j % 2) * 0.04, 3.1 + j * 0.06)); l.rotation.set(Math.PI / 2, 0, j * 1.1); G.add(l); }
}
function veins(G) {
  // ore veins glowing amber, running through the rock like traces: they enter the wall, bend at right angles and end in the door's circuit inlay
  const seg = (x0, y0, x1, y1, z, side) => { const L = Math.hypot(x1 - x0, y1 - y0), w = 0.035; const m = side === 'L' ? box(-w, w, 0, L, -0.015, 0.015, MT.vein) : box(-w, w, 0, L, -0.015, 0.015, MT.vein); return m; };
  const path = [[-3.38, 0.9, 0.35], [-3.38, 1.6, 0.7], [-3.38, 2.0, 1.1]];
  const trace = (pts, plane, fixed) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1]; const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const me = add(G, box(-Math.max(Math.abs(dx) / 2, 0.025), Math.max(Math.abs(dx) / 2, 0.025), -Math.max(Math.abs(dy) / 2, 0.025), Math.max(Math.abs(dy) / 2, 0.025), -0.012, 0.012, MT.vein)); me.position.copy(plane(mid[0], mid[1])); } };
  // left wall (x = X0): coords (z, y)
  trace([[1.0, 0.5], [1.0, 1.2], [2.0, 1.2], [2.0, 2.0], [3.2, 2.0], [3.2, 1.0], [4.0, 1.0]], (u, v) => V(X0 + 0.2, v, u), 0);
  trace([[2.0, 1.2], [2.6, 1.2], [2.6, 0.4]], (u, v) => V(X0 + 0.2, v, u), 0);
  // back rock beside the door: traces run to the door frame
  trace([[0.2, 0.7], [0.2, 1.8], [1.4, 1.8], [1.4, 2.6], [2.6, 2.6]], (u, v) => V(u + 0.4, v, ZB - 0.1), 0);
  // circuit inlay on the door's raised panel
  const dl = DX - DW, dr = DX + DW;
  trace([[dl + 0.2, 0.3], [dl + 0.2, 0.9], [DX + 0.1, 0.9], [DX + 0.1, 0.55], [dr - 0.2, 0.55]], (u, v) => V(u, v, ZD - 0.045), 0);
  trace([[dl + 0.2, 1.75], [DX - 0.2, 1.75], [DX - 0.2, 2.1], [dr - 0.2, 2.1]], (u, v) => V(u, v, ZD - 0.045), 0);
  for (const [x, y] of [[dl + 0.2, 0.3], [dr - 0.2, 0.55], [dr - 0.2, 2.1]]) { const n = add(G, new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 8), MT.vein)); n.rotation.x = Math.PI / 2; n.position.copy(V(x, y, ZD - 0.05)); }
  const l = new THREE.PointLight(0xffa850, 3.2, 4.5, 1.5); l.position.copy(V(X0 + 0.6, 1.3, 2.2)); G.add(l);
  const l2 = new THREE.PointLight(0xffa850, 2.4, 4, 1.5); l2.position.copy(V(-0.4, 1.6, ZB - 0.5)); G.add(l2);
  return [l, l2];
}
function lampA(G) {
  const g = new THREE.Group(); g.position.copy(V(-1.2, 2.25, 2.9)); G.add(g);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 8), MT.lamp));
  const cap = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.17, 0.1, 8), MT.ironP)); cap.position.y = 0.21; g.add(cap);
  for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.4, b = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.32, 4), MT.ironP); b.position.set(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12); g.add(b); }
  const foot = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 4, 8), MT.ironP); foot.rotation.x = Math.PI / 2; foot.position.y = -0.17; g.add(foot);
  const ch = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, Y1 - 2.25 - 0.26, 4), MT.chain)); ch.position.y = 0.26 + (Y1 - 2.25 - 0.26) / 2; g.add(ch);
  g.traverse((o) => { o.castShadow = false; });                                                                 // the cage must not shade the ceiling it hangs from
  const l = new THREE.PointLight(0xffe8c8, 16, 12, 1.3); l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.002; l.shadow.normalBias = 0.03; l.shadow.camera.near = 0.08; g.add(l);
  return { g, l };
}
function lampB(G) {
  const p = V(X1 - 0.3, 1.75, 2.4), g = new THREE.Group(); g.position.copy(p); G.add(g);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.2, 8), MT.lamp));
  const pl = K.shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.2), MT.ironP)); pl.position.x = 0.18; g.add(pl);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.04), MT.ironP); arm.position.set(0.1, 0.15, 0); g.add(arm);
  const l = new THREE.PointLight(0xffd8a0, 8, 7, 1.3); g.add(l); return { g, l };
}
// ---- the buried ship: its hull makes the back wall right of the door; frames, portholes, tide-mark, barnacles; deck beams and a bell
const HX0 = -0.1, HZ = ZB - 0.04;                               // the hull's inner face spans x HX0..X1 at z HZ
function ship(G) {
  const planks = add(G, box(HX0, X1 + 0.3, 0, Y1 + 0.3, HZ, HZ + 0.12, MT.hull, { uv: [2.6, 0.9] }));
  const fb = K.boxes(MT.oak);                                    // oak frames up the hull, every 0.75 m, and a stringer
  for (let x = HX0 + 0.3; x < X1; x += 0.75) fb.add(x - 0.09, x + 0.09, 0, Y1 + 0.2, HZ - 0.12, HZ);
  fb.add(HX0, X1 + 0.3, 0.02, 0.2, HZ - 0.07, HZ); fb.add(HX0, X1 + 0.3, 2.45, 2.57, HZ - 0.07, HZ);
  G.add(fb.build());
  for (const px of [0.85]) {                              // portholes onto black water: a brass ring over dark glass
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 6, 18), MT.lock); ring.position.copy(V(px, 2.35, HZ - 0.12)); G.add(ring);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(0.19, 18), MT.dark); gl.rotation.y = Math.PI; gl.position.copy(V(px, 2.35, HZ - 0.1)); G.add(gl);
  }
  { // the ship's wheel on the hull: rim, eight spokes with handles, brass hub
    const w = new THREE.Group(); w.position.copy(V(2.1, 2.05, HZ - 0.2)); G.add(w);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 6, 24), MT.oak); w.add(rim);
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, sp = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.035, 0.035), MT.oak); sp.rotation.z = a; w.add(sp); const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.2, 5), MT.oak); hd.position.set(Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0); hd.rotation.z = a + Math.PI / 2; w.add(hd); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.09, 10), MT.lock); hub.rotation.x = Math.PI / 2; w.add(hub);
    bx(G, 2.06, 2.14, 2.05 - 0.05, 2.05 + 0.05, HZ - 0.2, HZ - 0.04, MT.ironP, 0.3);
  }
  bx(G, HX0, X1 + 0.3, 0.86, 0.9, HZ - 0.03, HZ, MT.barn, 0.3);   // the tide-mark: a dark seam of weed along the hull
  const bg = new THREE.DodecahedronGeometry(0.06, 0), bi = new THREE.InstancedMesh(bg, MT.barn, 150), dm = new THREE.Object3D(); let n = 0;
  for (let i = 0; i < 150; i++) { const x = HX0 + h2(i, 31) * (X1 - HX0), y = 0.05 + h2(i, 32) * 0.8; dm.position.copy(V(x, y, HZ - 0.03 - h2(i, 33) * 0.03)); dm.scale.setScalar(0.6 + h2(i, 34)); dm.updateMatrix(); bi.setMatrixAt(n++, dm.matrix); }
  bi.instanceMatrix.needsUpdate = true; G.add(bi);
  const bb = K.boxes(MT.oak);                                    // deck beams shoring the roof, and pit props under their ends
  for (const z of [1.7, 3.7, 4.5]) bb.add(X0, X1, Y1 - 0.34, Y1 - 0.06, z - 0.12, z + 0.12);
  for (const z of [1.7, 3.7]) bb.add(X0 + 0.04, X0 + 0.32, 0, Y1 - 0.34, z - 0.14, z + 0.14);
  G.add(bb.build());
  { // the ship's bell: a lathe, a yoke up to the beam
    const pr = []; for (let y = 0; y <= 0.62; y += 0.03) pr.push(new THREE.Vector2(Math.max(0.012, 0.12 + 0.17 * Math.pow(1 - y / 0.62, 2.2) * 1.0 - 0.0 + (y < 0.04 ? 0.02 : 0)), y));
    const bell = K.shadowed(new THREE.Mesh(new THREE.LatheGeometry(pr, 14), MT.bell)); bell.position.copy(V(1.0, 1.55, 3.7)); bell.scale.setScalar(1.1); G.add(bell);
    bx(G, 0.98, 1.02, 2.2, Y1 - 0.34, 3.68, 3.72, MT.ironP, 0.3);
    const cl = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), MT.ironHi); cl.position.copy(V(1.0, 1.52, 3.7)); G.add(cl);
  }
}
// ---- the titles (round 15, revised round 17): the layer's name in the room, one group per variant -----------------------
// Round 17: the letters are the game's own title face (TK.mask, nullion), one box per glyph pixel, sized so a glyph pixel
// is one screen pixel in the picked shot and laid on the screen's pixel grid; each sign is lit by a lamp of its own.
// The name is an acronym, so every letter case keeps it in capitals.
const TITLE_TEXT = () => TK.cased('smram', 'SMRAM', 'as');
const PICK = { f: 140, eye: 1.15, ex: 0 };                          // the picked shot (DEF below): cells are sized for it
// the mask's ink as relief: centred near (cx, cy) on the plane z (its front face), standing proud toward the eye by depth;
// cell = z / f, so one glyph pixel is one screen pixel, and the corner snaps to the pixel grid. Returns the laid extent.
function pixMask(G, m, cx, cy, z, depth, mt) {
  const c = z / PICK.f, x0 = PICK.ex + Math.round((cx - PICK.ex) / c - m.w / 2) * c, yt = PICK.eye - Math.round((PICK.eye - cy) / c - m.h / 2) * c, b = K.boxes(mt);
  for (let r = 0; r < m.h; r++) for (let q = 0; q < m.w; q++) {
    if (!m.bits[r * m.w + q]) continue; let e = q; while (e + 1 < m.w && m.bits[r * m.w + e + 1]) e++;
    b.add(x0 + q * c, x0 + (e + 1) * c, yt - (r + 1) * c, yt - r * c, z, z + depth); q = e;
  }
  G.add(b.build()); return { x0, x1: x0 + m.w * c, y0: yt - m.h * c, y1: yt, c };
}
// a small brass bulkhead lamp: a cage on a bracket with a lit glass, and its light (the sign's own)
function signLamp(G, x, y, z, i = 1.6, dist = 1.6, at = [x, y - 0.06, z - 0.6]) {
  bx(G, x - 0.02, x + 0.02, y + 0.06, y + 0.16, z - 0.02, z + 0.12, MT.ironP, 0.3);
  bx(G, x - 0.07, x + 0.07, y + 0.06, y + 0.09, z - 0.12, z, MT.brassP, 0.3);
  const glow = box(x - 0.05, x + 0.05, y - 0.02, y + 0.06, z - 0.1, z - 0.02, MT.lamp); glow.castShadow = false; G.add(glow);
  const l = new THREE.PointLight(0xffe0b0, i, dist, 1); l.position.copy(V(...at)); G.add(l);
}
const TITLES = [
  { id: 'T1', name: 'The ship\u2019s nameboard', how: 'Round 17: a dark oak nameboard like the one off a ship\u2019s stern, gilt-edged, fixed across the hull\u2019s frames above the tide-mark; raised gilt letters in the game\u2019s title face, lit by a small brass bulkhead lamp over the board.', rec: true,
    why: 'It makes the name the buried ship\u2019s own, sits at eye level in the calm middle of the shot, nothing passes in front of it, and its own lamp lights the gilt without brightening the room.',
    build: (G) => {
      const z = HZ - 0.12, m = TK.mask(TITLE_TEXT(), { gap: 2 });
      const e = pixMask(G, m, 0.8, 1.24, z - 0.085, 0.025, MT.ttGilt), p = 4 * e.c, cx = (e.x0 + e.x1) / 2;
      const L = e.x0 - p, R = e.x1 + p, B = e.y0 - p, T = e.y1 + p;
      const gilt = MT.ttGiltM ??= mat(PAL.band('lock'), '#e8d4a8', { emissive: '#2a2216' }), oak = MT.ttOakD ??= mat(PAL.band('wood'), '#3e3226'), q = 0.1;   // matte gilt, so the rim reads all round
      bx(G, L - q, R + q, B - q, T + q, z - 0.07, z, gilt, 0.3);                                                // the board, gilt at the edge
      bx(G, L, R, B, T, z - 0.0705, z - 0.05, oak, 0.4);                                                           // its dark face, flush with the gilt
      signLamp(G, L + 0.18, T + 0.14, z - 0.02, 8, 1.8, [cx - 0.15, (B + T) / 2 + 0.1, z - 0.32]);   // at the left end: the bell hangs in front of the board's middle
    } },
  { id: 'T2', name: 'Brass plate on the lintel', how: 'Round 17: a cast brass plate like a bank vault\u2019s maker\u2019s plate, bolted across the head of the iron door and its stone lintel like a seal, the letters in the game\u2019s title face sunk dark into it and lit by the door lamp.',
    build: (G) => {
      const z = ZD - 0.16, m = TK.mask(TITLE_TEXT(), { gap: 2 });
      const e = pixMask(G, m, DX, DH - 0.03, z - 0.012, 0.012, MT.ttInk), p = 5 * e.c, L = e.x0 - p, R = e.x1 + p, B = e.y0 - 3 * e.c, T = e.y1 + 3 * e.c;
      bx(G, L, R, B, T, z, ZD - 0.03, MT.brassP, 0.3);
      for (const sx of [L + 2 * e.c, R - 2 * e.c]) for (const sy of [B + 2 * e.c, T - 2 * e.c]) { const r = add(G, new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 6), MT.ironP)); r.rotation.x = Math.PI / 2; r.position.copy(V(sx, sy, z - 0.01)); }
    } },
  { id: 'T3', name: 'Painted board on chains', how: 'Round 17: a miner\u2019s level board with a dark frame, hung on two chains from the deck beam over the boxes, the name painted pale on dark planks in the game\u2019s title face.',
    build: (G) => {
      const z = 3.66, yb = Y1 - 0.34, m = TK.mask(TITLE_TEXT(), { gap: 2 });
      const e = pixMask(G, m, -0.2, 2.33, z - 0.004, 0.004, MT.ttPaint), p = 4 * e.c, L = e.x0 - p, R = e.x1 + p, B = e.y0 - 3 * e.c, T = e.y1 + 3 * e.c, cx = (L + R) / 2;
      bx(G, L, R, B, T, z, z + 0.05, MT.ttBoard, 0.4);
      bx(G, L - 0.025, R + 0.025, T, T + 0.025, z - 0.01, z + 0.06, MT.ironP, 0.3); bx(G, L - 0.025, R + 0.025, B - 0.025, B, z - 0.01, z + 0.06, MT.ironP, 0.3);
      for (const sx of [L + 0.1, R - 0.1]) { const ch = add(G, new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, yb - T, 4), MT.chain)); ch.position.copy(V(sx, (yb + T) / 2, z + 0.025)); }
    } },
];
const TITLE_REC = TITLES.find((v) => v.rec).id;
function buildTitles(G) {
  return TITLES.map((v) => { const g = new THREE.Group(); g.visible = false; G.add(g); v.build(g); return [v.id, g]; });
}
const worlds = new Map();
TK.onCase('smram', () => worlds.clear());
function world(P) {
  init();
  const key = JSON.stringify(P); if (worlds.has(key)) return worlds.get(key);
  const scene = new THREE.Scene(), G = new THREE.Group(); scene.add(G);
  build(G); ship(G); const a = lampA(G), b = lampB(G), vs = veins(G), titleGroups = buildTitles(G);
  // extra: pale polished brass bar on the floor, a dust-drift of fallen rock, more chests and a sack pile
  chest(G, -2.9, 2.6, 0.8, 0.5, 0.5, 0.3); chest(G, 1.2, 1.9, 0.7, 0.45, 0.4, -0.4); chest(G, -0.2, 3.9, 0.9, 0.55, 0.45, 0.2);
  for (let i = 0; i < 14; i++) { const r = K.shadowed(new THREE.Mesh(new THREE.DodecahedronGeometry(0.05 + h2(i, 4) * 0.1, 0), MT.rock)); r.position.copy(V(-2.8 + h2(i, 5) * 1.6, 0.04, 0.5 + h2(i, 6) * 3)); r.scale.y = 0.6; G.add(r); }
  // hero 2: a tall glass case on a marble plinth holding a lattice of glowing crystal (the kept memory), right of the lane
  { const hx = 2.5, hz = 3.9, CS = 0.62; const G = new THREE.Group(); bx(G, hx - 0.85, hx + 0.85, 0, 0.55, hz - 0.5, hz + 0.5, MT.frame, 0.6); bx(G, hx - 0.9, hx + 0.9, 0.55, 0.62, hz - 0.55, hz + 0.55, MT.frame, 0.6);
    const gl = add(G, new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.7, 0.9), MT.glass)); gl.material = MT.glass.clone(); gl.material.transparent = true; gl.material.opacity = 0.28; gl.material.depthWrite = false; gl.position.copy(V(hx, 0.62 + 0.85, hz));
    for (const [dx, dz] of [[-0.75, -0.45], [0.75, -0.45], [-0.75, 0.45], [0.75, 0.45]]) bx(G, hx + dx - 0.03, hx + dx + 0.03, 0.62, 2.32, hz + dz - 0.03, hz + dz + 0.03, MT.brassP, 0.3);
    bx(G, hx - 0.78, hx + 0.78, 2.32, 2.4, hz - 0.48, hz + 0.48, MT.brassP, 0.3);
    const cg = new THREE.OctahedronGeometry(0.2, 0); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k2 = 0; k2 < 2; k2++) { const c = new THREE.Mesh(cg, MT.crystal); c.scale.set(0.8, 1.2, 0.8); c.position.copy(V(hx - 0.5 + i * 0.5, 0.95 + j * 0.42, hz - 0.2 + k2 * 0.4)); c.rotation.y = i + j; G.add(c); }
    const lc = new THREE.PointLight(0xffd890, 5, 5, 1.4); lc.position.copy(V(hx, 1.6, hz - 0.8)); G.add(lc); G.position.set(hx * (1 - CS), 0, -hz * (1 - CS)); G.scale.setScalar(CS); scene.children[0].add(G); }
  // a puddle of water on the floor in the lamp's pool, a paper scroll, a cloth over a chest
  { const w = K.waterSurface(-1.2, 0.4, 1.6, 2.6, 0.012, K.water('pool', '#6a5a40', { shine: 120 }), MT.floor, { edgeW: 0.03 }); G.add(w.group); }
  { const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 8), MT.paper); sc.rotation.z = Math.PI / 2; sc.rotation.y = 0.5; sc.position.copy(V(-2.4, 0.07, 1.9)); G.add(sc); }
  bx(G, 0.7, 1.3, 0.5, 0.56, 2.72, 3.28, MT.cloth, 0.3);
  // contact shadows: dark pads under the chests and the door
  { const pad = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.7), MT.dark); pad.rotation.x = -Math.PI / 2; pad.position.copy(V(DX, 0.004, ZD - 0.35)); G.add(pad); }
  scene.add(new THREE.AmbientLight(0xffe8d0, 0.12)); scene.fog = new THREE.Fog(0x1a1409, 7, 17);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex, ez: P.ez, near: 0.08, far: 60 });
  const pr = ((P.pitch ?? 0) * Math.PI) / 180, yw = ((P.yaw ?? 0) * Math.PI) / 180;
  cam.lookAt(P.ex + Math.sin(yw) * Math.cos(pr) * 10, P.eye + Math.sin(pr) * 10, -P.ez - Math.cos(yw) * Math.cos(pr) * 10); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const w = { scene, cam, titleGroups, update: (t) => {
    a.l.intensity = 16 * (1 + 0.05 * Math.sin(t * 9.1) * Math.sin(t * 2.3)); b.l.intensity = 8 * (1 + 0.06 * Math.sin(t * 7.3 + 1)); vs[0].intensity = 3.2 * (1 + 0.08 * Math.sin(t * 1.7)); vs[1].intensity = 2.4 * (1 + 0.08 * Math.sin(t * 1.3 + 2));
    a.g.rotation.z = 0.04 * Math.sin(t * 0.9); a.g.rotation.x = 0.03 * Math.sin(t * 0.7 + 1);
  } };
  worlds.set(key, w); return w;
}
const DEF = { vx: 150, vy: 85, f: 140, eye: 1.15, ex: 0, ez: 0, pitch: 0, yaw: 0 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const w = world(shot(P));
  const cur = window.SP_TITLE?.['smram'] ?? TITLE_REC;
  if (!TITLES.some((v) => v.id === cur)) throw new Error(`smram/z3t: no title variant ${cur}`);
  for (const [id, g] of w.titleGroups) g.visible = id === cur;
  w.update(fl.motion !== false ? t : 0);
  if (window.SP_MODE === 'props') { w.scene.updateMatrixWorld(); P3.furnish('smram/z3t', w.scene, w.cam, fl.motion !== false ? t : 0, { K, PAL: PAL, R: RM }); } // the props page: the layer's critters (props3t/smram.critters.js)
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.13, grain: 0.012, edge: 0.4, crease: 0.2, ao: 0.4 });
}
SCENES['smram/z3t'] = {
  title: 'SMRAM: the buried ship, Z (three.js)',
  name: 'The buried ship: Z (three.js)',
  card: 'NEW (three.js): Y3T and C3T combined (owner: maritime and mining together). Y3T\u2019s strongroom cut into pick-marked rock, with its chained iron door at the left, glowing ore veins and the glass case of kept crystal, now has a ship in it: the back wall right of the door is the planked hull of a vessel the mountain closed over, with oak frames, two brass-ringed portholes onto black water, a weedy tide-mark with barnacles under it. Deck beams shore the roof like pit timbers on props, and a ship\u2019s bell hangs from one over the strongboxes. Meaning: SMRAM is memory only System Management Mode can open; a hold buried and shut inside the mountain, kept and hidden from everything above. Motion: the lamp sways and breathes, the veins pulse. Round 15, titles: the layer\u2019s name was added in the room in several variants; the recommended one is shown by default. Round 17: the letters were redrawn in the game\u2019s title face, finer, and the nameboard has its own lamp.',
  layer: 'smram', titleCase: true, mode: 'sepia', customPal: null,
  s2: { default: 0.78, lamp: 0.95, iron: 0.85, brass: 0.97 },
  ramps: RM,
  takes: [
    { id: 'Z1', name: 'A ship the mountain closed over', area: 'form', refs: ['r3', 'r4', 'r12'], seen: 'Ship holds (r3, r4) are planked rooms of frames and beams; the salt-mine chambers (r12) are rooms cut into the earth.', rule: 'The two places share one room: a hull wall set into the rock, so a viewer reads both a ship and a mine in one look.', apply: 'The back wall right of the door is planked hull with oak frames; the walls and ceiling stay pick-marked rock.' },
    { id: 'Z2', name: 'Maritime notes: porthole, wheel, bell, tide-mark', area: 'form', refs: ['r3', 'r4'], seen: 'Brass-ringed ports, a wheel, a bell and a weed line are what a hold keeps.', rule: 'Each maritime prop says ship in one look and sits on the hull or hangs in the room, never on the floor in the way.', apply: 'A brass-ringed porthole onto black water, a spoked wheel, a bell from a beam, a dark tide-mark with barnacles under it.' },
    { id: 'Z3', name: 'Deck beams as pit timbers', area: 'texture', refs: ['r12', 'r13', 'r14'], seen: 'Timber props and cross-beams shore the salt chambers (r12 to r14).', rule: 'One member does both jobs: a beam is a ship\u2019s deck beam and a miner\u2019s roof timber.', apply: 'Oak beams span the roof over the hull, and two pit props hold their ends on the left wall.' },
    { id: 'Z4', name: 'Sealed, chained, kept', area: 'form', refs: ['r1', 'r2', 'r9'], seen: 'Chain, padlock and vault plates (r1, r2, r9).', rule: 'SMRAM is memory nobody else can open: the door stays chained, padlocked and sealed, and the crystal case is kept small beside the hull.', apply: 'Y3T\u2019s riveted door with hasp, chain runs, padlock and wax seals; a small glass case of crystal on the right.' },
    { id: 'Z5', name: 'Two working lights, one amber', area: 'light', refs: ['r7', 'r8'], seen: 'Candle and forge light (r7, r8): small sources, big dark.', rule: 'A caged lamp and a niche lamp light the door and the floor; the ore veins glow amber and carry the sci-fi note.', apply: 'Point lights with a shadowed key, two amber vein lights, a dim crystal light; the room is otherwise dark.' },
    { id: 'Z6', name: 'Sepia ladder', area: 'palette', refs: ['r7'], seen: 'One hue in a few steps.', rule: 'Rock on the dark steps, hull and oak in the middle, lamp and brass at the top.', apply: 'The SMRAM sepia ramps, as in Y3T; the hull is a step lighter than the rock so the two read apart.' },
    { id: 'Z7', name: 'The lamp sways and the veins pulse', area: 'motion', refs: ['r7'], seen: 'A hung lamp moves a hair; its shadows move.', rule: 'Only the lamp and the glow move; the hull, door and boxes are still.', apply: 'A slow sway, a 5 percent flicker and a slow pulse in the two vein lights.' },
  ],
  thumbs: [
    { label: 'the door left, the boxes right', ...DEF },
    { label: 'close on the lock', vx: 150, vy: 90, f: 160, eye: 1.25, ex: -0.9, ez: 2.5, pitch: 0, yaw: -14, pf: [[[152, 168], [20, 118]]] },
    { label: 'from the corner, high', vx: 150, vy: 85, f: 120, eye: 2.4, ex: -3.0, ez: -2.5, pitch: -14, yaw: 30 },
    { label: 'low, through the chests', vx: 150, vy: 85, f: 130, eye: 0.45, ex: 0.3, ez: 1.4, pitch: 4, yaw: 38 },
    { label: 'through the grille', vx: 150, vy: 90, f: 110, eye: 1.2, ex: 0.1, ez: -3.9, pitch: 0, yaw: 6 },
    { label: 'under the lamp, up at the lintel', vx: 150, vy: 80, f: 125, eye: 0.9, ex: -2.3, ez: 1.8, pitch: 20, yaw: -10, pf: [[[148, 168], [20, 118]]] },
  ],
  pick: 0, pickWhy: 'Square on from low down: the chained door is on the left and the buried hull on the right, with the porthole, wheel and bell above the boxes; the dust floor between stays dark and calm for the cursor.',
  landed: { Z1: 'partly: the planked hull with frames reads as wood against the rock, and the wheel and port tell ship, but the hull is a small patch of the back wall at the pick', Z2: 'yes: the porthole, wheel and bell are all visible in the pick above the boxes; the tide-mark and barnacles read only in close shots', Z3: 'yes: beams cross the roof and the pit props stand at the left edge', Z4: 'yes: the chained door is unchanged and still the hero at the left; the case is small and dim', Z5: 'yes: the lamp pool and amber veins keep the room dark and moody', Z6: 'partly: hull and rock are close in value, so the split is by texture, not light', Z7: 'yes: the lamp swings and its shadows move; the rest holds still' },
  render() { return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
  titles: TITLES.map(({ build, ...v }) => v),
};
}
