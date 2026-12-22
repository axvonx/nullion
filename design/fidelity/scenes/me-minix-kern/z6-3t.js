// me-minix-kern/z6-3t (Z6 = Z5 with the governor back over the turntable's centre, carried on a four-legged iron gantry above the cars and tracks). Was: me-minix-kern/z5-3t (Z5 = Z4 with train cars for the messages: a lit van and open wagons with a glowing crate, on heavier rails; the van drives in, is turned and drives out forward; the governor stands beside the pit). Was: me-minix-kern/z4-3t (Z4 = Z with the room built larger: floor 14.5, wall 15.5, walls 21 high, tunnels 2.8 wide, so a camera on the ledge can sit back and the turntable no longer fills the frame). Was: me-minix-kern/z3t (Y = X richer: warmer and darker oxide-amber, brick-lined tunnels, strata rock, riveted turntable, wet flags with puddles, glowing circuit traces in wall and floor with tokens running on them): the hub. Band 5, raw geology: a round cavern cut in the rock like a roundhouse, with a rail turntable in its
// stone floor and five tunnel mouths round the rim, each leading on a rail to a small lit chamber of its own (a ledger, a furnace,
// pigeonholes, lit slits, a lantern). A message is a glowing capsule on a flat car: it rolls in along one rail, the turntable
// swings it round, it rolls out along another. A pendant lamp over the hub and a lamp in each chamber are the only light. Seen from a
// ledge above the hub, a little to the left. The hub is the microkernel: it does one thing, passing messages between rooms. Needs `T3`.
{
const K = T3, { THREE, V, mat } = K;
const A0 = '#060100', A1 = '#4a1604', A2 = '#b04a0a', A3 = '#ffa83a';
const h2 = K.hash2, vn = K.vnoise, TAU = Math.PI * 2, DEG = Math.PI / 180;
const NQ = { cool: false, s2To: A1, s2k: 0.1, s2s: 0.9 };
const BANDS = [
  { name: 'brick', ramps: [[A0, A1, A2]], ...NQ },
  { name: 'void', ramps: [[A0, A1]], cool: false, s2k: 0, s2s: 1 },
  { name: 'rock', ramps: [[A0, A1, A2]], ...NQ }, { name: 'floor', ramps: [[A0, A1, A2, A3]], ...NQ }, { name: 'wood', ramps: [[A0, A1, A2]], ...NQ },
  { name: 'iron', ramps: [[A0, A1, A2]], ...NQ }, { name: 'brass', ramps: [[A1, A2, A3]], ...NQ },
  { name: 'lamp', ramps: [[A2, A3]], cool: false, s2k: 0, s2s: 1 }, { name: 'flame', ramps: [[A2, A3]], cool: false, s2k: 0, s2s: 1 },
];
const HUB = { x: 0, z: 27, r: 14.5, rw: 15.5, hw: 21, mouthH: 5.6, mouthW: 2.8 };    // hub centre, floor radius, rock wall radius, wall height, mouth size (half width)
const SPOKES = [-98, -49, 0, 49, 98].map((a) => a * DEG);                           // from +z, toward +x
const LEDGE_Y = 9.0;
const TUN = 13, CH = 7;                                                               // tunnel length, chamber depth
const SEQ = [[0, 3], [1, 4], [4, 0], [3, 1]];                                         // the main car: arrives on a, leaves on b
let PAL = null, MT = null, CUT = false, GOV = null;   // CUT: a cutaway camera: the near wall, the bay and the roof are left out
function init() {
  if (PAL) return;
  PAL = K.palette(BANDS, { mode: 'amber' });
  const M = (band, colour, o) => mat(PAL.band(band), colour, o);
  const n01 = (x, y, p) => K.tnoise(x, y, p) - 0.5;
  const flags = K.canvasTex(64, (x, y) => { const u = x & 15, v = y & 15; return u === 0 || v === 0 ? 0.45 : 0.78 + (h2(x >> 4, y >> 4) - 0.5) * 0.34 + n01(x / 9, y / 9, 5) * 0.1; });
  const rockT = K.canvasTex(64, (x, y) => { const band = 0.5 + 0.5 * Math.sin(y * 0.55 + n01(x / 20, y / 9, 3) * 6); const crack = ((x * 3 + y * 2) % 47 === 0 && h2(x >> 3, y >> 3) > 0.7) ? 0.45 : 1; return crack * (0.72 + 0.2 * band + n01(x / 12, y / 12, 4) * 0.25); });
  const brickT = K.canvasTex(64, (x, y) => { const row = y >> 3, xo = (x + (row & 1) * 8) & 15; return (y & 7) === 0 || xo === 0 ? 0.42 : 0.86 + (h2((x + (row & 1) * 8) >> 4, row) - 0.5) * 0.3 + n01(x / 6, y / 6, 4) * 0.08; });
  const plank = K.canvasTex(32, (x, y) => ((x & 7) === 0 ? 0.62 : 0.9 + (h2(x >> 3, 5) - 0.5) * 0.12 + n01(x / 5, y / 14, 4) * 0.06));
  MT = {
    brick: M('brick', '#b8602a', { map: brickT }),
    rock: M('rock', '#965a10', { map: rockT, side: THREE.DoubleSide }), floor: M('floor', '#c88028', { map: flags }), wood: M('wood', '#c47210', { map: plank }),
    iron: M('iron', '#9a5a18', { phong: true, shininess: 18, specular: 0x30200a }), brass: M('brass', '#ffd060', { phong: true, shininess: 50, specular: 0x6a4a18 }),
    dark: M('void', A0), lamp: M('lamp', A3, { emissive: A3 }), flame: M('flame', A3, { emissive: A3 }), glow: M('lamp', A2, { emissive: '#c47210' }),
  };
  MT.marble = M('floor', '#e8c8a0', { map: K.canvasTex(64, (x, y) => { const v = Math.abs(Math.sin((x * 0.5 + y * 0.9) * 0.22 + n01(x / 18, y / 18, 4) * 7)); return 0.82 + 0.12 * n01(x / 7, y / 7, 5) - (v < 0.08 ? 0.3 : 0); }), phong: true, shininess: 70, specular: 0x805828 });
  MT.glass = M('lamp', '#ffc070', { phong: true, shininess: 90, specular: 0xffe0a0, transparent: true, opacity: 0.32, depthWrite: false });
  MT.cloth = M('wood', '#c04818', { map: K.canvasTex(32, (x, y) => ((x + y) & 3) < 2 ? 0.92 : 0.7 + 0.06 * (h2(x >> 1, y >> 1) - 0.5)) , side: THREE.DoubleSide });
  MT.enamel = M('brass', '#fff0c0', { phong: true, shininess: 100, specular: 0xffffff });
  MT.screen = M('lamp', A3, { emissive: A3, map: K.canvasTex(64, (x, y) => { const row = y >> 3, on = h2(x >> 2, row + 40) > 0.45 && (y & 7) < 5 && ((x >> 2) & 7) < 6 + (row & 1); return on ? 1 : 0.38; }) }); MT.screen.fog = false;
  MT.tile = M('floor', '#d89a50', { map: K.canvasTex(32, (x, y) => ((x & 7) === 0 || (y & 7) === 0 ? 0.5 : (((x >> 3) + (y >> 3)) & 1 ? 0.95 : 0.72))), phong: true, shininess: 40, specular: 0x402808 });
  MT.rail = M('brass', '#c8803a', { phong: true, shininess: 60, specular: 0x805020 });   // Z5: worn rail heads catch the lamp
  MT.paint = M('brick', '#a84a18', { map: K.canvasTex(32, (x, y) => ((x & 7) === 0 ? 0.6 : 0.9 + (h2(x >> 3, 7) - 0.5) * 0.1)) });   // Z5: a car's planked sides
  MT.crystal = M('flame', '#ffb048', { emissive: '#ff9a30', phong: true, shininess: 120 }); MT.crystal.fog = false;
  MT.rock.flatShading = true; MT.water = K.water(PAL.band('floor'), '#c87020', { shine: 120, dark: 0.35 }); MT.trace = M('lamp', A3, { emissive: A3 }); MT.trace.fog = false; MT.lamp.fog = false; MT.flame.fog = false;
}
const mesh = (g, m, cast = true) => { const o = K.shadowed(new THREE.Mesh(g, m)); o.castShadow = cast; return o; };
function surf(nu, nv, fn, m) {
  const pos = [], P = (i, j) => { const [x, y, z] = fn(i / nu, j / nv); return [x, y, -z]; };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = P(i, j), b = P(i + 1, j), c = P(i, j + 1), d = P(i + 1, j + 1); if (CUT && -(a[2] + d[2]) / 2 < HUB.z - 7) continue; pos.push(...a, ...b, ...c, ...b, ...d, ...c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); K.worldUV(g, 6, 6);
  return mesh(g, m);
}
// a point on the hub wall at angle a (from +z toward +x), height y: roughness by noise
const wallPt = (a, y) => { const dq = Math.abs(((a - Math.PI) % TAU + 3 * Math.PI) % TAU - Math.PI), kq = Math.max(0, Math.min(1, (dq - 0.6) / 0.4)), rr = HUB.rw + kq * (1.3 * (vn(a * 5 + 3, y * 0.25) - 0.5) * 2 + 0.5 * vn(a * 17, y * 0.8)), x = HUB.x + rr * Math.sin(a), z = HUB.z + rr * Math.cos(a); return [x, y, z]; };
function buildWalls(G) {
  const am = Math.atan2(HUB.mouthW + 0.5, HUB.rw);
  // above the mouths, all round
  // (the front, toward the viewer, is open above the ledge: a bay cut in the wall)
  G.add(surf(120, 4, (u, v) => wallPt(u * TAU, HUB.mouthH + (LEDGE_Y - HUB.mouthH) * v), MT.rock));
  { const a0 = Math.PI + 0.75, a1 = 3 * Math.PI - 0.75; G.add(surf(100, 8, (u, v) => wallPt(a0 + (a1 - a0) * u, LEDGE_Y + (HUB.hw - LEDGE_Y) * v), MT.rock)); }
  // between the mouths, below the lintel
  const marks = SPOKES.map((s) => s + 0).sort((a, b) => a - b), edges = [];
  for (let k = 0; k <= marks.length; k++) {
    const a0 = k === 0 ? marks[marks.length - 1] + am - TAU : marks[k - 1] + am, a1 = k === marks.length ? marks[0] - am + TAU : marks[k] - am;
    if (k === marks.length) continue;
    edges.push([a0, a1]);
  }
  edges.push([marks[marks.length - 1] + am, marks[0] - am + TAU]);
  for (const [a0, a1] of edges) G.add(surf(Math.max(2, Math.round((a1 - a0) * 8)), 3, (u, v) => wallPt(a0 + (a1 - a0) * u, HUB.mouthH * v), MT.rock));
  // roof: a rough lid, lower toward the rim
  if (!CUT) {
    G.add(surf(40, 40, (u, v) => { const x = -26 + 52 * u, z = HUB.z - 26 + 52 * v, r = Math.hypot(x - HUB.x, z - HUB.z); return [x, HUB.hw + 5 - 4 * Math.min(1, r / 26), z]; }, MT.brick));
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI, rib = mesh(new THREE.BoxGeometry(52, 0.5, 0.5), MT.iron); rib.position.copy(V(HUB.x, HUB.hw + 1.2, HUB.z)); rib.rotation.y = a; rib.castShadow = false; G.add(rib); }
  }
  // the bay: a balcony of stone jutting into the hub, with side walls and a back wall; its front face drops to the floor
  if (CUT) return;
  const zf = HUB.z - HUB.rw, zl = zf + 2.5, zb = zf - 9, ze = HUB.z - HUB.rw * Math.cos(0.75);
  G.add(K.box(-8.6, 8.6, LEDGE_Y - 0.5, LEDGE_Y, zb, zl, MT.rock, { uv: [3, 3] }));
  G.add(K.box(-8.6, 8.6, 0, LEDGE_Y - 0.5, zl - 1.2, zl, MT.rock, { uv: [3, 3] }));
  for (const sg of [-1, 1]) G.add(surf(6, 8, (u, v) => [sg * (8.6 + 1.2 * (vn(u * 7, v * 5) - 0.5)), LEDGE_Y + (HUB.hw + 3 - LEDGE_Y) * v, zb + (ze - zb) * u], MT.rock));
  G.add(surf(10, 8, (u, v) => [-8.6 + 17.2 * u, LEDGE_Y + (HUB.hw + 3 - LEDGE_Y) * v, zb + 0.8 * (vn(u * 8, v * 5) - 0.5)], MT.rock));
}
// Z5: a simple train car, long along local z (its front toward -z), on two bogies of four wheels riding rails 1.0 apart.
// kind 'van': a closed van with a roof and lit windows (the message, lit from inside); 'wagon': an open wagon carrying a
// glowing crate (a smaller message). Returns { g, wheels, len } (len: buffer to buffer).
function trainCar(kind) {
  const g = new THREE.Group(), wheels = [], van = kind === 'van', L = van ? 3.4 : 2.8, hw = 0.74;
  const B = (sx, sy, sz, x, y, z, m, cast = true) => { const o = mesh(new THREE.BoxGeometry(sx, sy, sz), m, cast); o.position.set(x, y, z); g.add(o); return o; };
  for (const zb of [-L * 0.32, L * 0.32]) {                                   // bogies: a frame and four wheels on the rail line
    B(0.9, 0.16, 1.0, 0, 0.5, zb, MT.iron);
    for (const dz of [-0.33, 0.33]) for (const sx of [-0.5, 0.5]) {
      const w = mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.09, 10), MT.dark); w.rotation.z = Math.PI / 2; w.position.set(sx, 0.42, zb + dz); g.add(w); wheels.push(w);
      const hub = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 6), MT.brass, false); hub.rotation.z = Math.PI / 2; hub.position.set(sx * 1.02, 0.42, zb + dz); g.add(hub);
    }
  }
  B(1.36, 0.16, L - 0.2, 0, 0.66, 0, MT.iron);                               // underframe
  for (const sz of [-1, 1]) {                                                 // couplers and buffers at each end
    B(0.14, 0.14, 0.3, 0, 0.7, sz * (L / 2 + 0.05), MT.iron);
    for (const sx of [-0.42, 0.42]) { const b = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 8), MT.brass); b.rotation.x = Math.PI / 2; b.position.set(sx, 0.7, sz * (L / 2 - 0.02)); g.add(b); }
  }
  if (van) {
    B(hw * 2, 1.1, L - 0.4, 0, 1.3, 0, MT.paint);                            // body 0.75..1.85
    B(hw * 2 + 0.06, 0.1, L - 0.2, 0, 1.9, 0, MT.iron);                       // roof, overhanging the ends a little
    B(hw * 2 - 0.5, 0.1, L - 0.5, 0, 2.0, 0, MT.iron);                        // roof ridge
    for (const sx of [-1, 1]) for (const z of [-0.95, 0, 0.95]) B(0.04, 0.38, 0.55, sx * (hw + 0.02), 1.42, z, MT.lamp, false);   // lit windows
    for (const sz of [-1, 1]) B(0.6, 0.8, 0.04, 0, 1.2, sz * ((L - 0.4) / 2 + 0.02), MT.iron);   // end doors
    B(0.24, 0.2, 0.06, 0, 1.62, -((L - 0.4) / 2 + 0.07), MT.lamp, false);     // a headlamp on the leading end
  } else {
    B(hw * 2, 0.08, L - 0.3, 0, 0.78, 0, MT.wood);                            // deck
    for (const sx of [-1, 1]) B(0.08, 0.5, L - 0.3, sx * (hw - 0.04), 1.05, 0, MT.paint);   // low sides
    for (const sz of [-1, 1]) B(hw * 2 - 0.16, 0.5, 0.08, 0, 1.05, sz * ((L - 0.3) / 2 - 0.04), MT.paint);
    B(0.9, 0.7, 1.2, 0, 1.17, 0, MT.glow, false);                             // the load: a glowing crate
    B(0.96, 0.08, 1.26, 0, 1.56, 0, MT.wood);                                // its lid
  }
  return { g, wheels, len: L + 0.4 };
}
function buildHub(G, anim) {
  // the floor: flagged disc, a ring path, and a dark pit for the turntable
  const fl = mesh(new THREE.CylinderGeometry(HUB.r, HUB.r, 1.0, 56), MT.floor); K.worldUV(fl.geometry, 2.2, 2.2); fl.position.copy(V(HUB.x, -0.5, HUB.z)); fl.castShadow = false; G.add(fl);
  const pit = mesh(new THREE.CylinderGeometry(3.05, 3.05, 0.05, 36), MT.dark); pit.position.copy(V(HUB.x, 0.01, HUB.z)); pit.castShadow = false; G.add(pit);
  const lip = mesh(new THREE.TorusGeometry(3.1, 0.14, 6, 40), MT.iron); lip.rotation.x = Math.PI / 2; lip.position.copy(V(HUB.x, 0.04, HUB.z)); G.add(lip);
  // the turntable
  const tt = new THREE.Group(); tt.position.copy(V(HUB.x, 0, HUB.z)); G.add(tt);
  const plat = mesh(new THREE.CylinderGeometry(2.8, 2.8, 0.16, 32), MT.wood); K.worldUV(plat.geometry, 1.2, 1.2); plat.position.y = -0.04; tt.add(plat);
  for (const s of [-0.5, 0.5]) { const r = mesh(new THREE.BoxGeometry(5.6, 0.12, 0.14), MT.rail); r.position.set(0, 0.1, s); tt.add(r); }
  for (let i = -5; i <= 5; i++) { const sl = mesh(new THREE.BoxGeometry(0.2, 0.06, 1.5), MT.wood); sl.position.set(i * 0.5, 0.05, 0); tt.add(sl); }
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, rv = mesh(new THREE.SphereGeometry(0.07, 5, 4), MT.brass); rv.position.set(2.55 * Math.cos(a), 0.06, 2.55 * Math.sin(a)); rv.castShadow = false; tt.add(rv); }
  { const ring = mesh(new THREE.TorusGeometry(2.5, 0.05, 4, 32), MT.iron); ring.rotation.x = Math.PI / 2; ring.position.y = 0.05; tt.add(ring); }
  const post = mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.6, 10), MT.brass); post.position.set(0, 1.3, 1.5); tt.add(post);
  const wheel = new THREE.Group(); wheel.position.set(0, 2.5, 1.5); tt.add(wheel);
  wheel.add(mesh(new THREE.TorusGeometry(0.75, 0.05, 5, 22), MT.brass));
  for (let k = 0; k < 6; k++) { const sp = mesh(new THREE.BoxGeometry(1.5, 0.05, 0.05), MT.brass); sp.rotation.z = (k * Math.PI) / 6; wheel.add(sp); }
  wheel.rotation.y = Math.PI / 2;
  const arm = mesh(new THREE.BoxGeometry(0.16, 0.16, 3.2), MT.iron); arm.position.set(0, 0.35, 2.2); tt.add(arm);
  const bell = mesh(new THREE.SphereGeometry(0.38, 10, 8, 0, TAU, 0, Math.PI / 2), MT.brass); bell.position.set(0, 2.6, 1.5); tt.add(bell);
  anim.tt = tt; anim.wheel = wheel;
  // the pendant lamp, hanging from the roof on a chain
  // Z6: hung 1.4 higher (shade 10.8), clear over the governor's dome (top 9.04) now that it stands at the centre
  const chain = mesh(new THREE.CylinderGeometry(0.04, 0.04, HUB.hw + 4 - 10.8, 4), MT.iron); chain.position.copy(V(HUB.x, 10.8 + (HUB.hw + 4 - 10.8) / 2, HUB.z)); G.add(chain);
  const shade = mesh(new THREE.ConeGeometry(0.9, 0.7, 12, 1, true), MT.iron); shade.material = MT.iron; shade.position.copy(V(HUB.x, 10.8, HUB.z)); G.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), MT.lamp); bulb.position.copy(V(HUB.x, 10.5, HUB.z)); G.add(bulb);
}
// one spoke: rails, a tunnel and its chamber, in a group turned to the spoke's angle (local: scene z outward from the hub centre)
function buildSpoke(G, k, anim, lights) {
  const g = new THREE.Group(); g.position.copy(V(HUB.x, 0, HUB.z)); g.rotation.y = -SPOKES[k]; G.add(g);
  const add = (m) => { g.add(m); return m; };
  const L = (x0, x1, y0, y1, z0, z1, m) => add(K.box(x0, x1, y0, y1, z0, z1, m, { uv: [2, 2] }));
  const zs = HUB.rw - 0.5, ze = HUB.rw + TUN + CH;
  // rails and sleepers, from the platform's edge to the chamber
  for (const s of [-0.5, 0.5]) { L(s - 0.08, s + 0.08, 0, 0.16, 2.8, ze - 1, MT.rail); L(s - 0.12, s + 0.12, 0, 0.05, 2.8, ze - 1, MT.iron); }   // Z5: heavier rails on a foot
  for (let z = 3.6; z < ze - 1; z += 0.9) L(-0.8, 0.8, 0, 0.05, z, z + 0.2, MT.wood);
  // the tunnel: floor, walls, a flat roof, timber at the mouth
  const w = HUB.mouthW, hh = HUB.mouthH;
  L(-w, w, -0.3, 0, zs, ze, MT.floor);
  for (const s of [-1, 1]) L(s > 0 ? w : -w - 1.2, s > 0 ? w + 1.2 : -w, 0, hh, zs, HUB.rw + TUN, MT.brick);
  for (const z of [zs + 0.2, zs + 0.9]) { L(-w - 0.5, w + 0.5, hh - 0.05, hh + 0.5, z - 0.1, z + 0.55, MT.brick); for (const s of [-1, 1]) L(s > 0 ? w - 0.25 : -w - 0.5, s > 0 ? w + 0.5 : -w + 0.25, 0, hh, z - 0.1, z + 0.55, MT.brick); }
  L(-w - 1.2, w + 1.2, hh, hh + 1.3, zs, HUB.rw + TUN, MT.rock);
  for (const s of [-1, 1]) L(s * (w - 0.1) - 0.17, s * (w - 0.1) + 0.17, 0, hh, HUB.rw - 0.55, HUB.rw - 0.2, MT.wood);
  L(-w, w, hh - 0.35, hh, HUB.rw - 0.55, HUB.rw - 0.2, MT.wood);
  for (const z of [HUB.rw + 3.5, HUB.rw + 8]) { for (const s of [-1, 1]) L(s * (w - 0.3) - 0.12, s * (w - 0.3) + 0.12, 0, hh, z, z + 0.24, MT.wood); L(-w, w, hh - 0.25, hh, z, z + 0.24, MT.wood); }
  // the chamber: wider room, its own lamp and furniture, in a different amber
  const c0 = HUB.rw + TUN, c1 = c0 + CH, cw = 4.2, ch = 5.6;
  L(-cw, cw, -0.3, 0, c0, c1, k % 2 ? MT.tile : MT.floor); L(-cw, cw, ch, ch + 1, c0, c1, MT.rock); L(-cw - 1, cw, 0, ch, c1, c1 + 1, MT.rock);
  L(-cw - 1, -cw, 0, ch, c0, c1 + 1, MT.rock); L(cw, cw + 1, 0, ch, c0, c1 + 1, MT.rock);
  for (const s of [-1, 1]) L(s > 0 ? w : -cw, s > 0 ? cw : -w, 0, ch, c0 - 0.3, c0, MT.rock);
  const lampAt = [c0 + 3.4, 3.4, 0.9 * (k % 2 ? 1 : -1)];
  const lp = new THREE.PointLight(0xffffff, [26, 40, 22, 30, 18][k], [10, 12, 9, 11, 9][k], 1.3); lp.position.set(lampAt[2], lampAt[1], -lampAt[0]); lp.castShadow = false; g.add(lp); lights.push(lp);
  const gl = (x0, x1, y0, y1, z0, z1, m = MT.glow) => L(x0, x1, y0, y1, z0, z1, m);
  const zc = c0 + 3.5;
  if (k === 0) { // a ledger desk: slab, a page and a lamp
    L(-1.6, 1.6, 0.8, 1.0, zc - 0.8, zc + 0.8, MT.wood); for (const x of [-1.4, 1.4]) L(x - 0.1, x + 0.1, 0, 0.8, zc - 0.6, zc + 0.6, MT.wood);
    gl(-0.8, 0.4, 1.0, 1.06, zc - 0.4, zc + 0.4, MT.lamp); const b = mesh(new THREE.SphereGeometry(0.2, 8, 6), MT.lamp); b.position.set(1.0, 1.45, -(zc + 0.2)); b.castShadow = false; g.add(b); L(0.9, 1.1, 1.0, 1.25, zc + 0.1, zc + 0.3, MT.iron);
  } else if (k === 1) { // a furnace: a block with a glowing mouth
    L(-1.6, 1.6, 0, 2.6, c1 - 2.4, c1 - 0.2, MT.iron); gl(-0.9, 0.9, 0.5, 1.4, c1 - 2.45, c1 - 2.38, MT.flame); L(-0.4, 0.4, 2.6, ch, c1 - 1.6, c1 - 0.8, MT.iron);
  } else if (k === 2) { // pigeonholes: a lattice of dark cells, a few lit
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { L(-3 + i - 0.4, -3 + i + 0.4, 0.7 + j * 0.9, 0.7 + j * 0.9 + 0.7, c1 - 0.3, c1 - 0.1, h2(i, j + k * 9) > 0.7 ? MT.glow : MT.dark); }
    L(-3.6, 3.2, 0.2, 0.7, c1 - 0.5, c1 - 0.1, MT.wood);
  } else if (k === 3) { // three lit slits in a stone wall
    for (const x of [-2, 0, 2]) gl(x - 0.12, x + 0.12, 0.8, 3.6, c1 - 0.1, c1 - 0.02, MT.lamp);
    L(-3, 3, 0, 0.6, c1 - 1.8, c1 - 0.5, MT.rock);
  } else { // a lantern on a hook above sacks
    L(-0.04, 0.04, 3.4, ch, zc, zc + 0.08, MT.iron); const b = mesh(new THREE.BoxGeometry(0.4, 0.6, 0.4), MT.lamp); b.position.set(0, 3.2, -zc); b.castShadow = false; g.add(b);
    for (const [x, z] of [[-1.2, 1.2], [-0.4, 1.5], [0.8, 1.0], [1.6, 1.6]]) { const s = mesh(new THREE.SphereGeometry(0.5, 7, 6), MT.wood); s.scale.y = 0.7; s.position.set(x, 0.35, -(c1 - z)); g.add(s); }
  }
  // Z5: the smaller cars are open wagons with a glowing crate. On the back spoke (no main traffic) one comes out into the
  // hub and goes back; on spokes 1 and 4 (shared with the main van) one shunts in the chamber, clear of the van's run.
  if (k === 1 || k === 2 || k === 4) {
    const c = trainCar('wagon'); g.add(c.g);
    const [r0, r1, per] = k === 2 ? [8, 24, 22] : [28, 31.2, 16];
    anim.cars.push((t) => { const u = 0.5 + 0.5 * Math.sin((TAU * t) / per + k * 1.7), r = r0 + (r1 - r0) * u; c.g.position.set(0, 0, -r); c.wheels.forEach((w) => { w.rotation.x = r / 0.26; }); });
  }
  return g;
}
function world(P) {
  init(); CUT = !!P.cut;
  const scene = new THREE.Scene(), G = new THREE.Group(), anim = { cars: [] }, lights = []; scene.add(G);
  buildWalls(G); buildHub(G, anim);
  SPOKES.forEach((a, k) => buildSpoke(G, k, anim, lights));
  // Y: wet flags, puddles that mirror the pendant lamp
  const puddles = [[-8, -4.5, 20.5, 24], [3.5, 6.5, 33.5, 36], [-3.2, -0.8, 36.5, 38], [5, 8, 21, 23.2]];
  const pw = [];
  for (const [x0, x1, z0, z1] of puddles) { const ws = K.waterSurface(x0, x1, z0, z1, 0.03, MT.water, MT.dark, { edgeW: 0.05, edges: '' }); G.add(ws.group); pw.push(ws); }
  anim.cars.push((t) => pw.forEach((w) => w.tick(t)));
  // Y: the abstract blend, the stack's wiring made stone: glowing traces inlaid in the floor and veined through the wall; tokens run along them
  const tubes = [];
  const trace = (pts, r = 0.06) => { const c = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.02); const m = new THREE.Mesh(new THREE.TubeGeometry(c, pts.length * 6, r, 4, false), MT.trace); m.castShadow = false; m.receiveShadow = false; G.add(m); tubes.push(c); return c; };
  const rad = (a, r, y) => V(HUB.x + r * Math.sin(a), y, HUB.z + r * Math.cos(a));
  for (let k = 0; k < 5; k++) for (const sg of [-1, 1]) {
    const a = SPOKES[k] + sg * 0.34;
    trace([rad(a, 3.5, 0.04), rad(a, 6.5, 0.04), rad(a + sg * 0.12, 7.4, 0.04), rad(a + sg * 0.12, 10.2, 0.04)], 0.045);
    const nd = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), MT.trace); nd.position.copy(rad(a + sg * 0.12, 10.4, 0.1)); nd.castShadow = false; G.add(nd);
  }
  { for (const rr of [7.4, 11.6]) { const pts = []; for (let i = 0; i <= 64; i++) pts.push(rad((i / 64) * TAU, rr, 0.04)); trace(pts, 0.035); } }
  // wall veins, stepped like board traces, above and beside each mouth
  const inward = (a, y, d) => { const p = wallPt(a, y); return V(p[0] - d * Math.sin(a), p[1], p[2] - d * Math.cos(a)); };
  for (let k = 0; k < 5; k++) for (const sg of [-1, 1]) {
    const s0 = SPOKES[k], hh = HUB.mouthH;
    trace([inward(s0 + sg * 0.22, hh + 0.4, 0.5), inward(s0 + sg * 0.22, hh + 1.6, 0.5), inward(s0 + sg * 0.34, hh + 1.6, 0.5), inward(s0 + sg * 0.34, hh + 3.4, 0.5), inward(s0 + sg * 0.5, hh + 3.4, 0.5), inward(s0 + sg * 0.5, hh + 4.4, 0.5)], 0.07);
  }
  const toks = []; for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 5), MT.lamp); b.castShadow = false; G.add(b); toks.push([b, i]); }
  anim.cars.push((t) => toks.forEach(([b, i]) => { const c = tubes[i % tubes.length]; b.position.copy(c.getPoint(((t * 0.07 + i * 0.173) % 1))); }));
  // Y: hanging rock teeth in the lid, a pipe run and crates for depth
  // Z: no hanging rock teeth
  { const pipe = mesh(new THREE.CylinderGeometry(0.22, 0.22, 20, 8), MT.iron); pipe.rotation.z = Math.PI / 2; pipe.position.copy(V(HUB.x, 6.2, HUB.z + 11.2)); pipe.castShadow = false; G.add(pipe); for (const x of [-8, -3, 2, 7]) { const f = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 8), MT.brass); f.rotation.z = Math.PI / 2; f.position.copy(V(x, 6.2, HUB.z + 11.2)); f.castShadow = false; G.add(f); } }
  // Z: no stray crates
  // Y heroes and materials: the governor over the turntable (brass, glass), the marble portal with its lit screen on the back mouth
  // Z6 (owner, round 13: "move that big spinny thing back to the middle, you can make it stand on multiple legs and
  // thus be able to be above the trains and tracks"): the governor is back over the turntable's centre, carried on an
  // iron gantry of four splayed legs whose feet stand on the floor between the tracks, outside the pit. Each leg rises
  // to a knee on a ring at GAN.y, and four girders run from the knees to a hub plate over the centre, so the van and
  // the table's post and handwheel pass beneath (clearances in the card).
  { const GAN = { y: 3.75, t: 0.32, rk: 4.3, rf: 6.6, ang: [24.5, -24.5, 142, -142].map((a) => a * DEG) };
    const gt = new THREE.Group(); gt.position.copy(V(HUB.x, 0, HUB.z)); G.add(gt);
    const beam = (a, b, w, cast = true, m = MT.iron) => { const d = new THREE.Vector3().subVectors(b, a), o = mesh(new THREE.BoxGeometry(w, w, d.length()), m, cast); o.position.copy(a).addScaledVector(d, 0.5); o.lookAt(b.clone().add(gt.position)); gt.add(o); return o; };
    const at = (ang, r, y) => new THREE.Vector3(r * Math.sin(ang), y, -r * Math.cos(ang));
    for (const ang of GAN.ang) {
      const foot = at(ang, GAN.rf, 0), knee = at(ang, GAN.rk, GAN.y + GAN.t / 2);
      beam(foot, knee, 0.36);                                                                                  // the splayed leg
      const pad = mesh(new THREE.BoxGeometry(0.7, 0.18, 0.7), MT.iron); pad.position.copy(foot).setY(0.09); pad.rotation.y = -ang; gt.add(pad);   // its foot plate
      beam(at(ang, GAN.rk + 0.1, GAN.y + GAN.t / 2), at(ang, 0.45, GAN.y + GAN.t / 2), GAN.t, false);   // (no shadow: under the pendant lamp it would bar the table)              // the girder to the hub
      beam(at(ang, (GAN.rf + GAN.rk) / 2, GAN.y * 0.5), at(ang, GAN.rk - 0.9, GAN.y), 0.14, false);                   // a knee brace
    }
    { const ring = mesh(new THREE.TorusGeometry(GAN.rk, 0.11, 5, 48), MT.iron, false); ring.rotation.x = Math.PI / 2; ring.position.y = GAN.y + GAN.t / 2; gt.add(ring); }
    const plate = mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.22, 16), MT.iron); plate.position.y = GAN.y + GAN.t + 0.11; gt.add(plate);
    // the governor stands on the hub plate: a short column, two enamel collars, the flyballs, the glass dome and its crystal
    const gv = new THREE.Group(); gv.position.copy(V(HUB.x, GAN.y + GAN.t + 0.22, HUB.z)); G.add(gv);
    const col = mesh(new THREE.CylinderGeometry(0.3, 0.45, 3.0, 10), MT.brass); col.position.y = 1.5; gv.add(col);
    for (const y of [0.35, 2.3]) { const r = mesh(new THREE.TorusGeometry(0.55, 0.09, 6, 14), MT.enamel); r.rotation.x = Math.PI / 2; r.position.y = y; gv.add(r); }
    const spin = new THREE.Group(); spin.position.y = 1.9; gv.add(spin);
    for (const sg of [-1, 1]) { const arm = mesh(new THREE.BoxGeometry(2.7, 0.12, 0.12), MT.iron); arm.position.x = sg * 1.3; arm.rotation.z = sg * 0.28; spin.add(arm); const b = mesh(new THREE.SphereGeometry(0.62, 12, 10), MT.brass); b.position.set(sg * 2.7, -0.55, 0); spin.add(b); }
    anim.cars.push((t) => { spin.rotation.y = t * 1.1; });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.0, 14, 10), MT.glass); dome.position.y = 3.75; dome.castShadow = false; gv.add(dome);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), MT.crystal); core.position.y = 3.75; core.castShadow = false; gv.add(core); anim.cars.push((t) => { core.rotation.y = t * 0.7; });
    const gl = new THREE.PointLight(0xffa850, 20, 12, 1.5); gl.position.y = 3.75; gv.add(gl);
    GOV = { y0: gv.position.y, spinY: gv.position.y + 1.9, domeTop: gv.position.y + 4.75, ballLow: gv.position.y + 1.9 - 0.55 - 0.62, girderLow: GAN.y, GAN }; }
  { const p = new THREE.Group(); p.position.copy(V(HUB.x, 0, HUB.z + HUB.rw - 0.9)); G.add(p);
    for (const sg of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.55, 0.65, 6.2, 12), MT.marble); c.position.set(sg * 3.9, 3.1, 0); p.add(c); const cap = mesh(new THREE.BoxGeometry(1.6, 0.5, 1.6), MT.marble); cap.position.set(sg * 3.9, 6.4, 0); p.add(cap); }
    const arch = mesh(new THREE.BoxGeometry(9.8, 0.9, 1.5), MT.marble); arch.position.set(0, 6.9, 0); p.add(arch);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.3), MT.screen); scr.position.set(0, 8.4, 0.78); scr.rotation.y = Math.PI; scr.castShadow = false; p.add(scr);
    const fr = mesh(new THREE.BoxGeometry(7.5, 2.7, 0.3), MT.brass); fr.position.set(0, 8.4, 0.5); p.add(fr);
    for (let i = 0; i < 5; i++) { const pl = mesh(new THREE.BoxGeometry(0.7, 0.45, 0.1), MT.enamel); pl.position.set(-2.4 + i * 1.2, 5.9, -0.8); p.add(pl); }
    for (const sg of [-1, 1]) { const bn = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 4.2), MT.cloth); bn.position.set(sg * 5.4, 4.2, -0.5); bn.castShadow = false; p.add(bn); } }
  for (let i = 0; i < 6; i++) { const sc = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.8, 7), MT.enamel); sc.rotation.z = Math.PI / 2; sc.position.copy(V(-8.8 + 0.4 * (i % 3), 0.9 * Math.floor(i / 3) + 2.2, HUB.z - 4)); sc.castShadow = false; G.add(sc); }
  // Z: no wall crystals
  // Y: a warm rim from the back and a low fill (no shadows)
  { const rim = new THREE.PointLight(0xff9a40, 40, 30, 1.4); rim.position.copy(V(0, 6, HUB.z + 9)); G.add(rim); const fill = new THREE.PointLight(0xc86020, 22, 26, 1.4); fill.position.copy(V(-5, 2.5, HUB.z - 5)); G.add(fill); }
  // the main car: rides rails, then the turntable, then rails again
  const mc = trainCar('van'), main = mc.g; G.add(main);
  const cl = new THREE.PointLight(0xffc070, 6, 7, 1.4); cl.position.y = 2.6; main.add(cl);   // the van's windows light the rails round it
  const CYC = 13, ease = (u) => u * u * (3 - 2 * u);
  const dirOf = (a) => new THREE.Vector3(Math.sin(a), 0, -Math.cos(a));
  // Z5: the van drives in forward, the table turns it (the short way that never points it at the governor) and it drives
  // out forward. c is the van's heading as a spoke angle; the table's rails turn with it.
  const wrap = (x) => { x = ((x + Math.PI) % TAU + TAU) % TAU - Math.PI; return x; };
  anim.tick = (t0) => {
    const t = t0 + 3, n = Math.floor(t / CYC), u = t - n * CYC, [a, b] = SEQ[((n % 4) + 4) % 4], [, pb] = SEQ[(((n - 1) % 4) + 4) % 4];
    const A = SPOKES[a], Bq = SPOKES[b], Pq = SPOKES[pb], dT = wrap(Bq - A - Math.PI);
    let c, table, r;
    if (u < 5) { r = 22 * (1 - u / 5); c = A + Math.PI; table = u < 3 ? Pq + wrap(A - Pq) * ease(u / 3) : A; main.position.copy(V(HUB.x, 0, HUB.z).addScaledVector(dirOf(A), r)); }
    else if (u < 8) { r = 0; c = A + Math.PI + dT * ease((u - 5) / 3); table = c; main.position.copy(V(HUB.x, 0, HUB.z)); }
    else { r = 22 * ((u - 8) / 5); c = Bq; table = Bq; main.position.copy(V(HUB.x, 0, HUB.z).addScaledVector(dirOf(Bq), r)); }
    main.rotation.y = -c;
    anim.tt.rotation.y = -table + Math.PI / 2; anim.wheel.rotation.x = table * 2 + t * 0.3;
    mc.wheels.forEach((w) => { w.rotation.x = (u < 5 ? 22 - r : 22 + r) / 0.26; });
  };
  const upd = (t) => { anim.tick(t); for (const c of anim.cars) c(t); lights.forEach((l, i) => { l.intensity = [26, 40, 22, 30, 18][i] * (1 + 0.06 * Math.sin(t * (2 + i * 0.7) + i)); }); };
  // the pendant lamp lights the hub and throws shadows of the post, the rails and the cars
  const pl = new THREE.PointLight(0xffc078, 80, 46, 1.5); pl.position.copy(V(HUB.x, 10.4, HUB.z)); pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.bias = -0.003; pl.shadow.normalBias = 0.1; pl.shadow.camera.near = 0.6; pl.shadow.camera.far = 40; G.add(pl);
  scene.add(new THREE.AmbientLight(0xffffff, CUT ? 0.22 : 0.07));
  if (CUT) { const top = new THREE.PointLight(0xffb060, 150, 80, 1.2); top.position.copy(V(HUB.x, 24, HUB.z - 4)); scene.add(top); }
  scene.fog = CUT ? new THREE.Fog(0x120400, 60, 140) : new THREE.Fog(0x120400, 26, 85);
  const cam = K.pinhole(new THREE.PerspectiveCamera(), { vx: P.vx, vy: P.vy, f: P.f, eye: P.eye, ex: P.ex ?? 0, ez: P.ez ?? 0, near: 0.2, far: 200 });
  return { scene, cam, update: upd };
}
const worlds = new Map();
const DEF = { vx: 150, vy: 36, f: 125, eye: 10.5, ex: -4, ez: HUB.z - HUB.rw + 0.95 };
const shot = (P) => ({ ...DEF, ...P });
function paint(img, fl, P, t, mask) {
  const p = shot(P), key = JSON.stringify(p); let w = worlds.get(key); if (!w) { w = world(p); worlds.set(key, w); }
  w.update(fl.motion !== false ? t : 0);
  return K.frame(w.scene, w.cam, img, { fl, pal: PAL, mask, spread: 0.08, grain: 0, edge: 0.45, crease: 0.25, ao: 0.4 });
}
SCENES['me-minix-kern/z6-3t'] = {
  name: 'Governor on legs (Z6)',
  title: 'ME / MINIX microkernel: the roundhouse hub, messages on rails (three.js)',
  card: 'Z6 = Z5 with the governor back in the middle (owner, round 13: "woah, move that big spinny thing back to the middle, you can make it stand on multiple legs and thus be able to be above the trains and tracks"): it now stands on a hub plate over the turntable\u2019s centre, carried by an iron gantry of four splayed legs. The legs\u2019 feet stand on plates on the floor between the tracks, 6.6 m out from the centre (at 24.5 degrees either side of the back spoke and at 142 degrees, the side with no tracks), rise to knees on a ring 4.3 m across at 3.9 m, and four girders run in to the plate. The van, the table\u2019s post and handwheel pass under the girders (gaps: 1.7 m over the van, 0.5 m over the handwheel), the legs stay at least 1.3 m clear of every track\u2019s centre line, and the flyballs spin above it all at 5 m and up. The pendant lamp is hung 1.4 m higher so the governor\u2019s dome clears it, and the gantry\u2019s ring and girders throw no shadows from it (they barred the table). Everything else is Z5. Z5 was Z4 with the owner\u2019s note ("that\u2019s fantastic, just make sure the little things coming in and going out are understandable ... perhaps simple traincars rather than the abstract cylinders"): the messages are now train cars. The main one is a closed van (planked red-brown body, iron roof with a ridge, three lit windows a side, a headlamp, buffers and couplers, two four-wheel bogies whose wheels turn as it rolls); it drives in on one rail, the turntable turns it the short way and it drives out forward on another. Smaller messages are open wagons carrying a glowing crate: one comes out of the back tunnel into the hub and goes back, two shunt in their chambers. The rails are heavier, with a bright worn head on a dark foot, so they read from the tunnel mouths to the table, whose own rails now lie along the car. The governor moved off the turntable onto the floor beside the pit, so the van on the table is seen and nothing sweeps through it; dithering is a little calmer for the finer pixel size. Room, light and camera as Z4. Sound: rock, brick, flagstones, timber, iron wheels on rail, an iron gantry overhead \u00b7 hall \u00b7 the van rolls in under the gantry, turns and rolls out on a 13 s cycle; wagons shunt on 16 and 22 s cycles; the governor spins over the turntable at about one turn in 6 s',
  layer: 'me-minix-kern', mode: 'amber', customPal: null,
  s2: { default: 1 },
  ramps: { void: [A0, A1], rock: [A0, A1, A2], floor: [A0, A1, A2, A3], wood: [A0, A1, A2], iron: [A0, A1, A2], brass: [A1, A2, A3], lamp: [A2, A3], flame: [A2, A3] },
  takes: [
    { id: 'G1', name: 'The governor back at the centre', area: 'form', refs: ['r1', 'r5', 'r2'],
      seen: 'A roundhouse is drawn round its turntable (r1, r2); Piranesi (r5) puts the great machine in the middle of the hall, with the space round it.',
      rule: 'The governor is the hub\u2019s crown: it stands on the turntable\u2019s axis, above the table, not off to one side.',
      apply: 'The governor (column, collars, flyballs, glass dome and crystal) on a hub plate over the turntable\u2019s centre at 4.3 m; the pendant lamp hung 1.4 m higher to clear its dome.' },
    { id: 'G2', name: 'A gantry on splayed legs', area: 'form', refs: ['r2', 'r3', 'r1'],
      seen: 'Yards and pitheads carry machines on iron trestles and headframes whose legs splay out to stand clear of the tracks (r2, r3).',
      rule: 'Four iron legs, splayed, their feet on the floor between the tracks; girders from their knees to the centre; nothing on a car\u2019s path.',
      apply: 'Legs at 24.5 and 142 degrees either side of the back spoke, feet at 6.6 m from the centre on plates, knees on a ring of 4.3 m at 3.9 m high, four girders to a hub plate and a knee brace each.' },
    { id: 'G3', name: 'Cars pass under', area: 'motion', refs: ['r1', 'r12'],
      seen: 'A car runs on under a gantry or a bridge, and that passing is what shows it is high.',
      rule: 'The van and the table\u2019s post and handwheel pass under the gantry with a clear gap; the flyballs spin above it.',
      apply: 'Girders at 3.75 to 4.07 m over a van 2.05 m high and a handwheel 3.25 m high; flyballs lowest at 5.0 m; legs at least 1.3 m from any track centreline (the van is 0.84 m half-wide).' },
    { id: 'T1', name: 'A car, not a capsule', area: 'form', refs: ['r11', 'r12', 'r13'],
      seen: 'The pixel train scene draws a coach as a box, a row of lit windows, a roof line and small wheels; Monet\u2019s cars are dark boxes on rails; the choo-choo says train with wheels and a headlamp alone.',
      rule: 'Every moving message is a train car: a boxy body, a roof, wheels on bogies, couplers; nothing abstract on the rails.',
      apply: 'A van 3.4 long (body, roof and ridge, end doors, buffers, couplers, two bogies of four wheels) and an open wagon 2.8 long with low sides.' },
    { id: 'T2', name: 'Lit from inside', area: 'light', refs: ['r11', 'r12', 'r8'],
      seen: 'A coach at night is known by its row of lit windows; a train coming is known by its lamp.',
      rule: 'The message glows through windows and a headlamp, the wagons carry a glowing crate: the cargo is the bright thing.',
      apply: 'Three lamp windows a side and a headlamp on the van, a warm point light over it; a glow crate with a wooden lid on each wagon.' },
    { id: 'T3', name: 'Rails that read', area: 'texture', refs: ['r1', 'r2', 'r11'],
      seen: 'In the model board and the yard the tracks are the drawing: bright lines running to every bay.',
      rule: 'Rails are a bright worn head on a dark foot, wide enough to show at 300 px, unbroken from tunnel to table.',
      apply: 'Rail heads 0.16 wide in a brass-toned iron on a 0.24 iron foot; the table\u2019s rails the same, turned to lie along the car.' },
    { id: 'T4', name: 'In forward, turned, out forward', area: 'motion', refs: ['r1', 'r12', 'r2'],
      seen: 'A turntable takes a car in, swings it and lets it run off the other way; a train arrives lamp first.',
      rule: 'The van always leads with its lamp: in to the table, turned, out; wheels turn as it rolls; the wagons shuttle on their own slower cycles.',
      apply: 'The 13 s cycle kept; the van faces its travel, the table turns it by the short way (never past the governor\u2019s side); wheel spin from distance.' },
    { id: 'T5', name: 'Clear the table', area: 'camera', refs: ['r1', 'r5'],
      seen: 'A junction is read when nothing stands on it.',
      rule: 'Nothing tall stands on or in front of the turntable: the turn of the van must be seen.',
      apply: 'The governor moved off the table to the floor beside the pit, to the right of the camera\u2019s line.' },
    { id: 'N1', name: 'Build the room larger', area: 'form', refs: ['r1', 'r2', 'r5'],
      seen: 'A roundhouse is a big shed round a small turntable (r1, r2); Piranesi (r5) shows how much room a hall puts round its subject.',
      rule: 'The turntable keeps its size and the cavern grows round it, so the machine is the centre of a place and not the whole picture.',
      apply: 'Floor radius 14.5, wall 15.5, height 21, tunnel mouths 5.6 high and 2.8 half-width, a second trace ring on the floor.' },
    { id: 'N2', name: 'Shot 4, set back', area: 'camera', refs: ['r1', 'r5'],
      seen: 'A yard seen from the gantry shows the turntable with the sheds round it.',
      rule: 'Keep Z shot 4 (low, from the ledge) but sit further back so there is floor and wall above and below the turntable.',
      apply: 'Camera on the ledge at 12.5 high, 17 units from the turntable, lens 155, turntable about 55 px wide.' },
    { id: 'Z1', name: 'Pull back, centre the turntable, clear the clutter', area: 'form', refs: ['r1', 'r2', 'r5'],
      seen: 'A model board and a railway yard are read whole, from above, with the junction in the middle.',
      rule: 'The hub reads as a plan: turntable in the middle, the tunnels round it, nothing scattered to distract.',
      apply: 'Camera moved back and up into the bay with a wider lens; rock teeth, wall crystals and crates removed.' },
    { id: 'X1', name: 'A roundhouse cut in rock', area: 'form', refs: ['r1', 'r2', 'r5'],
      seen: 'A railway roundhouse is a ring of bays round a turntable; here the bays are tunnels cut in the cavern wall.',
      rule: 'One round floor, one turntable, spokes of rail out to separate rooms: the hub reads as the thing everything passes through.',
      apply: 'Flagged disc r 11.5, a pit and turntable at its centre, five timbered tunnel mouths on a rough rock wall, rails to chambers.' },
    { id: 'X2', name: 'Light from lamps, chamber by chamber', area: 'light', refs: ['r3', 'r6', 'r8'],
      seen: 'Underground, each working is known by its own lamp glowing from the end of a drift.',
      rule: 'The pendant lamp lights the hub; each tunnel ends in a different small light, so the rooms are told apart by what glows.',
      apply: 'A shadow-casting pendant lamp, five short-range chamber lamps with their own flicker, a small light on the moving car.' },
    { id: 'X3', name: 'Raw rock, flagged floor, timber', area: 'texture', refs: ['r4', 'r7', 'r9'],
      seen: 'Cut rock, laid flagstones and pit props read as three calm surfaces.',
      rule: 'Faceted rock walls, a flagged floor, plank sleepers and pit-prop timber, no noisy speckle.',
      apply: 'Flat-shaded displaced rock, a flagstone texture on the floor, plank textures on timber and sleepers.' },
    { id: 'X4', name: 'Four ambers, rock dark', area: 'palette', refs: ['r2', 'r10', 'r3'],
      seen: 'A lamp-lit working is brown rock and a few gold lights.',
      rule: 'Rock on the two lowest steps; gold is only lamps, brass and the message capsules.',
      apply: 'The layer\u2019s amber four, lamp and flame bands on the top two.' },
    { id: 'X5', name: 'Messages ride the rails', area: 'motion', refs: ['r1', 'r5', 'r6'],
      seen: 'A turntable swings a car from one track to another.',
      rule: 'The main motion is a capsule arriving, being turned and leaving; smaller cars shuttle in three tunnels; lamps breathe.',
      apply: 'A 13 s cycle: roll in 5 s, turn 3 s, roll out 5 s, four routes in sequence; the post\u2019s wheel turns with the platform.' },
  ],
  thumbs: [
    { label: 'from the ledge, sat back: the turntable with room round it', ex: 0, ez: 10.5, eye: 12.5, vx: 150, vy: -5, f: 155, fl: [124, 150, 20, 290], pp: 100 },
    { label: 'a little nearer and lower', ex: 0, ez: 11.5, eye: 11.5, vx: 150, vy: -12, f: 170, fl: [124, 152, 20, 290], pp: 100 },
    { label: 'from the ledge, off to the left', ex: -4, ez: 10.5, eye: 12.5, vx: 160, vy: -5, f: 150, fl: [124, 150, 20, 290], pp: 100 },
    { label: 'higher and further back', ex: 0, ez: 9, eye: 14, vx: 150, vy: -25, f: 150, fl: [100, 156, 20, 290], pp: 50 },
    { label: 'cutaway from high and back (Z\u2019s pick)', cut: 1, ex: 0, ez: HUB.z - 28, eye: 24, vx: 150, vy: -5, f: 130, fl: [105, 160, 90, 210], pp: 40 },
  ],
  pick: 0,
  pickWhy: 'Kept from Z5 so the change is comparable: the governor now rises behind the turntable\u2019s centre on its gantry, its legs straddling the tracks, while the van rolls in on the left rail; in the nearer motion shots the van visibly passes under the girders. (Z5: kept from Z4 (the owner: \u201cthat\u2019s fantastic\u201d): the van rolling in on the left rail and the turntable are both in view. The owner picked Z\u2019s shot 4 (low, from the ledge) but wanted the turntable not to fill the height: the room is now larger, so the camera sits back and the turntable, with tunnel mouths, walls and the pendant lamp, has space above and below it.',
  landed: {
    G1: 'yes: the governor stands on the gantry\u2019s hub plate over the table\u2019s centre; in the pick, seen from high on the ledge, it shows above and behind the table (perspective of a raised object), its dome against the portal; in the nearer motion shots it plainly sits over the table',
    G2: 'partly: the four legs, ring and girders read clearly in the motion shots, feet on the floor between the rails; in the pick they are thin iron lines of the floor\u2019s own amber and read only as a frame round the governor',
    G3: 'yes: in motion shots 3 and 4 the van rolls onto the table between the two front legs and under the ring, and turns beneath the governor with a clear gap; checked by coordinates too (girders 3.75 m over a 2.05 m van and a 3.25 m handwheel, legs 1.3 m or more from every track centre line)',
    T1: 'yes: the van reads as a railway van (box, roof, wheels, lit windows) about 35 px long in the pick; the wagons are smaller and read best at 450',
    T2: 'yes: the van\u2019s window row and headlamp are the brightest small marks on the floor',
    T3: 'partly: the rails show as bright lines from the left and back tunnels to the table; the right-hand rails are lost in the governor\u2019s shade',
    T4: 'yes: the van comes in lamp first, turns on the table and leaves forward; wheel spin is too small to see at 300',
    T5: 'partly: nothing stands on the table or sweeps through the van, but the governor now rises over it on the gantry (Z6), so the table is seen through the legs and under the ring',
    N1: 'yes: floor 14.5 (was 11.5), wall 15.5, height 21, mouths 5.6 by 5.6; the turntable keeps its size, so it is a smaller part of the frame',
    N2: 'yes: the picked camera sits 5 units further from the turntable, low on the ledge, and wall, tunnel mouths and floor show above and below it',
    Z1: 'yes: the turntable is centred with the rails running to the tunnels; the cutaway shot is kept as the last thumb',
    X1: 'yes: a round flagged floor, the turntable with its rails and the tunnel mouths in a rough rock wall read as a roundhouse cut in rock',
    X2: 'partly: the pendant pool and the glowing capsule read; chamber lamps are small glints at the tunnel ends',
    X3: 'yes: faceted rock, a flagstone floor and plank sleepers are three calm surfaces',
    X4: 'partly: the amber four give a dark brown rock and gold lamps, floor and wall near the same step',
    X5: 'yes: the capsule rolls in, the platform turns it and it leaves on another rail; lamps breathe',
  },
  render(F, fl, P) { return { L: { amb: 0.3, key: { dir: [0, -1, 0], i: 0 }, points: [], haze: null }, keepOut: [], notes: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); },
  paint,
};
}
