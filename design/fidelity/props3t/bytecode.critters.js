// Bytecode's critters in 3D (bytecode/y3t, the water mill): the game's Gilded Nodelets (src/layers/bytecode.ts critters;
// Field Manual crit-bytecode: "A tiny dark-navy rectangular frame enclosing a bright yellow core, flanked by two pale-yellow
// single-pixel side tabs like stubby wings. Stands for syntax-tree node token") and their rare alternate, the opcode byte
// (critters.alt: "discrete steps").
// The sprite, kept: a 4 x 6 navy frame around a 2 x 4 yellow core, a pale yellow tab each side at the middle; the byte is a
// 6 x 6 navy block with a yellow 1 x 2 bar and a green 2 x 2 square. Motion, kept: Hop + Perch (arced jumps between spots,
// a rest between) and Grid (orthogonal steps snapped to a grid, no arcs).
{
const K = T3, { THREE, V } = K;
const L = 'bytecode', VID = 'bytecode/y3t';
const TP = 12;                                                    // one loop for every individual (s)
const DEG = 180 / Math.PI, TAU = Math.PI * 2;
const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG;             // yaw 0 faces the eye (-z), + turns right
const lerpAng = (a, b, u) => a + (((b - a) % 360 + 540) % 360 - 180) * u;
// the accepted camera (shot 5 of the scene's THUMBS): where it stands and its yaw
const EYE = { x: -2.0, z: 0.8, y: 1.3, yaw: -17 / DEG, f: 130, vx: 150, vy: 80 };
const FWD = [Math.sin(EYE.yaw), Math.cos(EYE.yaw)], RGT = [Math.cos(EYE.yaw), -Math.sin(EYE.yaw)];
const at = (d, s) => [EYE.x + d * FWD[0] + s * RGT[0], EYE.z + d * FWD[1] + s * RGT[1]];  // d metres ahead, s to the right
const toEye = (x, z) => yawOf(EYE.x - x, EYE.z - z);

// ---- nodelets: perch at each spot for its seconds, hop to the next -----------------------------------------------------
const HOP = 0.72;                                                  // one hop (s)
const LOOPS = [                                                     // the left one stays near and hops low: its top never rises over the title cloth
  { phase: 0, arc: 0.18, spots: [[at(3.0, -1.9), 3.6], [at(3.15, -2.6), 2.4], [at(3.15, -1.35), 3.84]] },
  { phase: 4.3, arc: 0.7, spots: [[at(3.2, -0.25), 2.6], [at(4.5, -0.55), 3.4], [at(4.4, 0.55), 3.84]] },
  { phase: 8.1, arc: 0.58, spots: [[at(3.1, 1.65), 3.2], [at(3.9, 2.55), 2.9], [at(4.2, 1.95), 3.74]] },
];
const SCHED = LOOPS.map((Lp) => {
  let t0 = 0;
  const legs = Lp.spots.map(([p, rest]) => { const l = { p, rest, t0 }; t0 += rest + HOP; return l; });
  if (Math.abs(t0 - TP) > 1e-6) throw new Error(`bytecode critters: a nodelet's loop is ${t0.toFixed(2)} s, want ${TP}`);
  return { legs, arc: Lp.arc, phase: Lp.phase };
});
function node(k, t) {
  const S = SCHED[k]; if (!S) throw new Error(`bytecode critters: no route for nodelet ${k}`);
  const u = (((t + S.phase) % TP) + TP) % TP;
  let i = 2; while (S.legs[i].t0 > u) i--;
  const g = S.legs[i], nx = S.legs[(i + 1) % 3].p, prev = S.legs[(i + 2) % 3].p, a = g.p, w = u - g.t0;
  const face = (from, to, p) => lerpAng(toEye(...p), yawOf(to[0] - from[0], to[1] - from[1]), 0.35);
  const yIn = face(prev, a, a), yOut = face(a, nx, a);
  if (w < g.rest) return { at: [a[0], 0, a[1]], yaw: lerpAng(yIn, yOut, sstep(g.rest * 0.35, g.rest * 0.8, w)), hop: -1, w, left: g.rest - w };
  const p = (w - g.rest) / HOP;
  return { at: [a[0] + (nx[0] - a[0]) * p, Math.sin(p * Math.PI) * S.arc, a[1] + (nx[1] - a[1]) * p], yaw: yOut, hop: p, w: -1, left: -1 };
}

// ---- the byte: a notched rectangle of single grid steps on the boards, seen between the middle and right nodelets ---------------------------------------------
const STEP = 0.3, BX = -2.7, BZ = 5.9;
const PATH = [];
{ let ix = 0, iz = 0; const go = (dx, dz, n) => { for (let i = 0; i < n; i++) { PATH.push([ix, iz]); ix += dx; iz += dz; } };
  go(1, 0, 2); go(0, 1, 1); go(1, 0, 2); go(0, 1, 2); go(-1, 0, 4); go(0, -1, 3);
  if (ix || iz) throw new Error('bytecode critters: the byte\u2019s grid walk does not close'); }
function byte(t) {
  const n = PATH.length, u = (((t / TP) * n) % n + n) % n, i = Math.floor(u), f = u - i;
  const a = PATH[i], b = PATH[(i + 1) % n], m = sstep(0.66, 0.94, f);   // hold, then snap one cell on
  const x = BX + (a[0] + (b[0] - a[0]) * m) * STEP, z = BZ + (a[1] + (b[1] - a[1]) * m) * STEP;
  return { at: [x, Math.sin(m * Math.PI) * 0.05, z], yaw: toEye(x, z), m, f };
}

// ---- clearances: the loom, the loom rows, the barrels; each other; the frame --------------------------------------------
const BOXES = [['the Jacquard loom', -10.2, -5.0, 5.9, 9.6], ['the loom rows', 4.6, 8.2, -0.2, 11], ['the barrels', -2.1, -0.2, 10.3, 11.7], ['the near wall', -11, 11, -9, -7.2], ['the river wall', -11, 11, 12.0, 14]];
function clear(p, r, what, t) {
  for (const [n, x0, x1, z0, z1] of BOXES) if (Math.hypot(Math.max(x0 - p[0], 0, p[0] - x1), Math.max(z0 - p[2], 0, p[2] - z1)) < r) throw new Error(`bytecode critters: ${what} meets ${n} at t ${t.toFixed(2)}`);
  const rx = p[0] - EYE.x, rz = p[2] - EYE.z, d = rx * FWD[0] + rz * FWD[1], s = rx * RGT[0] + rz * RGT[1];
  const sx = EYE.vx + (EYE.f * s) / d, sy = EYE.vy - (EYE.f * (p[1] + 0.33 - EYE.y)) / d;
  if (d < 2.6 || sx < 14 || sx > 286 || sy < 14 || sy > 158) throw new Error(`bytecode critters: ${what} leaves the frame at t ${t.toFixed(2)} (screen ${sx.toFixed(0)}, ${sy.toFixed(0)}, ${d.toFixed(1)} m)`);
}
for (let i = 0; i < 720; i++) {
  const t = (i / 720) * TP, all = [0, 1, 2].map((k) => node(k, t).at), b = byte(t).at;
  all.forEach((p, k) => clear(p, 0.42, `nodelet ${k}`, t)); clear(b, 0.45, 'the byte', t);
  for (let a = 0; a < 3; a++) {
    for (let c = a + 1; c < 3; c++) if (Math.hypot(all[a][0] - all[c][0], all[a][1] - all[c][1], all[a][2] - all[c][2]) < 0.8) throw new Error(`bytecode critters: nodelets ${a} and ${c} meet at t ${t.toFixed(2)}`);
    if (Math.hypot(all[a][0] - b[0], all[a][1] - b[1], all[a][2] - b[2]) < 0.85) throw new Error(`bytecode critters: nodelet ${a} meets the byte at t ${t.toFixed(2)}`);
  }
}

// ---- the models (three local: +z the front, origin on the floor under the middle) --------------------------------------
// a flat slab with chamfered edges: a w x h front outline, `hole` an inner w x h cut through it; bottom at y0
function slab(w, h, d, m, y0, hole = null, bv = 0.014) {
  const rect = (path, x, y, ww, hh) => { path.moveTo(x, y); path.lineTo(x + ww, y); path.lineTo(x + ww, y + hh); path.lineTo(x, y + hh); path.lineTo(x, y); return path; };
  const s = rect(new THREE.Shape(), -w / 2 + bv, bv, w - 2 * bv, h - 2 * bv);
  if (hole) s.holes.push(rect(new THREE.Path(), -hole[0] / 2 - bv, (h - hole[1]) / 2 - bv, hole[0] + 2 * bv, hole[1] + 2 * bv));
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 1 });
  g.translate(0, y0, -(d - 2 * bv) / 2);
  return new THREE.Mesh(g, m);
}
const block = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; };

P3.def('crit-bytecode', { layer: L, name: 'Gilded Nodelet', game: 'Gilded Nodelet', mount: 'roam', count: 3,
  how: 'The syntax token as a little standing frame: a navy rectangle around a glowing yellow core, a pale tab each side like stubby wings; it hops across the boards in arcs, flicking its tabs, and rests where it lands.',
  build({ M, k }) {
    const navy = M('critter', { colour: '#333366' }), navyL = M('critter', { colour: '#4c4c8c' });
    const core = M('critter', { colour: '#ffcc33', emissive: '#c89018' }), pale = M('critter', { colour: '#ffff99', emissive: '#808040' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    const W = 0.44, H = 0.66, D = 0.2;
    B.add(slab(W, H, D, navy, 0, [0.22, 0.44]));
    B.add(slab(0.25, 0.47, 0.17, core, (H - 0.47) / 2, null, 0.012));
    B.add(block(W - 0.08, 0.02, D - 0.06, navyL, 0, H + 0.004, 0));                  // a lit strip on the frame's top
    // two navy eyes on the glowing core, front and back (owner, 2026-12-22: "a bunch of non-blind critters don't have eyes")
    const eyes = []; for (const z of [-1, 1]) for (const sx of [-1, 1]) { const e = block(0.042, 0.1, 0.02, navy, sx * 0.05, 0.41, z * 0.09); e.userData.noShadow = true; B.add(e); eyes.push(e); }
    const tabs = [];
    for (const sx of [-1, 1]) {
      const h = new THREE.Group(); h.position.set(sx * 0.19, H / 2, 0); B.add(h);
      h.add(block(0.18, 0.2, 0.11, pale, sx * 0.07, 0, 0));   // its inner end stays inside the frame's side as it flicks
      tabs.push({ h, sx });
    }
    const tick = (t) => {
      const s = node(k, t);
      let sy = 1, flap = 0;
      if (s.hop >= 0) { sy = 1 + 0.1 * Math.sin(Math.min(1, s.hop / 0.4) * Math.PI / 2) * (1 - sstep(0.7, 0.95, s.hop)); flap = 0.7 * Math.sin(s.hop * TAU * 2.5) * Math.sin(s.hop * Math.PI); }
      else {
        sy = 1 - 0.14 * Math.exp(-s.w * 9) * Math.cos(s.w * 26) - 0.08 * (1 - sstep(0, 0.16, s.left)) + 0.012 * Math.sin(t * 3 + k * 2);
        flap = 0.12 * Math.sin(t * 2.3 + k * 2.1);
      }
      B.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
      const wink = ((t + k * 1.9) % 3.3 + 3.3) % 3.3 < 0.13; for (const e of eyes) e.scale.y = wink ? 0.15 : 1;
      for (const { h, sx } of tabs) h.rotation.z = sx * flap;
    };
    tick(0);
    return { obj: G, tick };
  } });

P3.def('crit-opcodebyte', { layer: L, name: 'Opcode byte', game: 'opcode byte', mount: 'roam', count: 1, rare: 3,
  how: 'The rare alternate: a navy block with a yellow bar and a green square on its face, stepping the boards one square at a time, never in an arc.',
  build({ M }) {
    const navy = M('critter', { colour: '#333366' }), navyL = M('critter', { colour: '#4c4c8c' });
    const yel = M('critter', { colour: '#ffcc33', emissive: '#c89018' }), grn = M('critter', { colour: '#66cc99', emissive: '#3c8c60' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    const W = 0.6, H = 0.6, D = 0.4;
    B.add(slab(W, H, D, navy, 0, null, 0.025));
    B.add(block(W - 0.14, 0.02, D - 0.14, navyL, 0, H + 0.002, 0));
    for (const face of [1, -1]) {                                                       // the same face on both sides
      const z = face * (D / 2 + 0.006);
      B.add(block(0.1, 0.2, 0.026, yel, face * -0.15, 0.3, z));
      B.add(block(0.2, 0.2, 0.026, grn, face * 0.1, 0.3, z));
    }
    const tick = (t) => { const s = byte(t); B.scale.y = 1 - 0.06 * sstep(0.9, 1, s.f) - 0.06 * (1 - sstep(0, 0.12, s.f)); };
    tick(0);
    return { obj: G, tick };
  } });

// ---- the routes --------------------------------------------------------------------------------------------------------
P3.seat(VID, [
  ...[0, 1, 2].map((k) => ({ id: 'node' + k, mount: 'roam', only: ['crit-bytecode'], label: ['the boards before the Jacquard loom, left', 'the middle of the aisle', 'the boards to the right, before the big window'][k], path: (t) => { const s = node(k, t); return { at: s.at, yaw: s.yaw }; } })),
  { id: 'byte', mount: 'roam', only: ['crit-opcodebyte'], label: 'steps a square of the boards between the middle and the right', path: (t) => { const s = byte(t); return { at: s.at, yaw: s.yaw }; } },
]);
}
