// Internet's critters in 3D (internet/y3t, the ridge-top relay above the clouds; critters only, no props on this layer):
// the game's RFC 1149 Carrier (src/layers/internet.ts critters; Field Manual crit-internet, writing/manual/internet:
// "a tiny white flying bird with a blue head and beak and a two-pixel cyan contrail trailing behind it") and its rare
// alternate, the drone (critters.alt: "hovers in place").
// The bird's sprite, kept: a white body 6 wide by 4 high with a paler swept wing top, a blue patch at the leading end
// (head), a pale beak-and-feet line below, and a cyan dot trailing only while it flies. Motion, kept: Fly + Perch (the
// game glides it in a gently bobbing line, then glides down to land on a prop top, rests 1.4-3.2 s, takes off again).
// Here it flies gliding curves over the snow and lands on two boulders by the hut and the lip of the dish's terrace. 3 out at once.
// The drone's sprite, kept: a white box, a blue block on each top corner (rotors), a lamp underneath blinking amber and
// green (tick: 4 Hz). Motion, kept: Float, a rigid metronomic sweep that never lands. 1 at a time, on about 1 day in 3
// (the game's odd variants), always viewable alone.
// Size: the bird is about 1.65 m across the wings and 1.2 m nose to tail, "logically larger" than a pigeon so it reads in
// the 300 x 170 frame (about 23 px at 9 m); the drone about 1.4 m across its rotor guards. checkRoutes() throws at load if
// two of them come near each other, leave the frame, or enter one of the set's solids near their height.
{
const K = T3, { THREE, V } = K;
const L = 'internet', VID = 'internet/y3t';
const TP = 16;                       // one loop for every route (s)
const F = 124, VX = 150, VY = 86, EYE = 1.7, CAM = [0, 0]; // the ridge shot's pinhole (scene plan: eye at x 0, z 0)
const DEG = 180 / Math.PI;
const c01 = (v) => Math.min(1, Math.max(0, v));
const sstep = (a, b, x) => { const u = c01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG;
const lerpAng = (a, b, u) => a + ((((b - a) % 360) + 540) % 360 - 180) * u;
const bez = (p, u) => [0, 1, 2].map((k) => { const v = 1 - u; return v * v * v * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u * u * u * p[3][k]; });

// ---- the birds' routes: perch spots (feet height = the surface's top) and the gliding curves between them ------------
// The frame decides where they go (white birds vanish on the pale dish and the snow): every route stays in the blue sky,
// before the brown hut or before the darker hills, the dish and the name board left alone, the three spread left, middle
// and right. at(sx, sy, z) is the scene point where a bird's middle shows at that screen pixel at depth z.
const UP = 0.45; // a bird's middle above its feet (m)
const at = (sx, sy, z) => [((sx - VX) * z) / F, EYE + ((VY - sy) * z) / F - UP, z];
// perches: boulder tops and the terrace lip (scene coords, feet on the surface; heights measured on the built scene)
const PERCH = {
  rockW: [-5.95, 0.42, 10],   // the boulder before the hut wall, under the name board
  rockL: [-3.5, 0.87, 9.5],  // the boulder at the hut's right end
  lipR: [9.6, 0.74, 13.2],   // the far right end of the dish's terrace lip, against the dark hill
};
// each leg: perch `rest` s on `from`, or pass the waypoint `at` without stopping; then `fly` s along the curve to the
// next leg's start
const BIRDS = [
  [ { from: 'rockW', rest: 2.4, c: [at(62, 76, 9.6), at(52, 70, 8.8)], fly: 3.0 },
    { at: at(46, 76, 8.4), rest: 0, c: [at(40, 82, 8.4), at(44, 90, 8.2)], fly: 3.4 },
    { at: at(52, 80, 7.8), rest: 0, c: [at(72, 68, 7.6), at(78, 80, 9.6)], fly: 3.2 } ],
  [ { from: 'rockL', rest: 2.4, c: [at(104, 72, 9.5), at(108, 48, 9)], fly: 3.0 },
    { at: at(128, 48, 8.6), rest: 0, c: [at(144, 42, 8.4), at(150, 58, 8.2)], fly: 3.2 },
    { at: at(132, 68, 8), rest: 0, c: [at(118, 76, 8), at(104, 72, 9.5)], fly: 3.0 } ],
  [ { from: 'lipR', rest: 2.4, c: [at(240, 68, 13), at(248, 52, 10)], fly: 3.0 },
    { at: at(262, 36, 9), rest: 0, c: [at(276, 22, 8), at(284, 48, 8)], fly: 3.4 },
    { at: at(268, 66, 9), rest: 0, c: [at(254, 80, 10), at(240, 72, 13)], fly: 3.2 } ],
];
const PHASE = [0, 6.1, 10.4];
const TL = BIRDS.map((legs, k) => {
  const n = legs.length, pos = (l) => (l.from ? PERCH[l.from] : l.at);
  const used = legs.reduce((s, l) => s + l.rest + l.fly, 0), perches = legs.filter((l) => l.from).length;
  const spare = TP - used;
  if (spare < 0) throw new Error(`internet critters: bird ${k} needs ${used.toFixed(1)} s of a ${TP} s loop`);
  let t0 = 0;
  return legs.map((l, i) => {
    const next = legs[(i + 1) % n], rest = l.rest + (l.from ? spare / perches : 0);
    const out = { ...l, rest, t0, p: [pos(l), l.c[0], l.c[1], pos(next)], perchHere: !!l.from, perchNext: !!next.from, };
    t0 += rest + l.fly; return out;
  }).map((l, i, all) => Object.assign(l, { prev: all[(i + all.length - 1) % all.length] }));
});
// heading of a curve at u (plan); near a vertical stretch the whole chord's heading
const head = (p, u) => { const a = bez(p, Math.max(0, u - 0.02)), b = bez(p, Math.min(1, u + 0.02)); const dx = b[0] - a[0], dz = b[2] - a[2]; return Math.hypot(dx, dz) > 0.01 ? [dx, dz] : [p[3][0] - p[0][0], p[3][2] - p[0][2]]; };
// facing while perched: toward the eye, turned toward where it goes next
const perchYaw = (at, to) => { const c = [CAM[0] - at[0], CAM[1] - at[2]], d = [to[0] - at[0], to[2] - at[2]], cl = Math.hypot(...c), dl = Math.hypot(...d) || 1; return yawOf(c[0] / cl + 1.4 * d[0] / dl, c[1] / cl + 1.4 * d[1] / dl); };
function bird(k, t) {
  const legs = TL[k], u = (((t + PHASE[k]) % TP) + TP) % TP;
  const l = legs.find((x) => u < x.t0 + x.rest + x.fly) ?? legs[legs.length - 1];
  const tau = u - l.t0;
  if (tau < l.rest) {
    const prevEnd = l.prev.p, back = head(prevEnd, 0.97), arr = yawOf(...back);
    const yaw = lerpAng(arr, perchYaw(l.p[0], l.p[3]), sstep(0, 0.7, tau));
    return { at: l.p[0], yaw, fly: 0, perch: tau, left: l.rest - tau, climb: 0 };
  }
  const s = (tau - l.rest) / l.fly;
  // ease out of a perch and into one; a waypoint (no perch) is flown through at pace
  const e0 = l.perchHere ? s * s : s, e1 = l.perchNext ? 1 - (1 - s) * (1 - s) : s, w = sstep(0.25, 0.75, s);
  const f = 0.55 * s + 0.45 * (e0 * (1 - w) + e1 * w);
  const at = bez(l.p, f), h = head(l.p, f), yawH = yawOf(...h);
  let yaw = yawH;
  if (l.perchHere) yaw = lerpAng(perchYaw(l.p[0], l.p[3]), yaw, sstep(0, 0.22, s));
  const climb = bez(l.p, Math.min(1, f + 0.02))[1] - bez(l.p, Math.max(0, f - 0.02))[1];
  // flight amount: 0 standing, 1 in full flight (wings out, legs tucked, contrail on)
  const air = Math.min(l.perchHere ? sstep(0, 0.12, s) : 1, l.perchNext ? 1 - sstep(0.9, 1, s) : 1);
  return { at, yaw, fly: air, perch: -1, left: -1, climb, roll: 0 };
}
// the drone: a triangle sweep (constant pace, quick turns) at one height, in the sky left of the dish
const DR = { x0: -7.9, x1: -0.7, y: 4.5, z: 9, T: 16 }; // over the hut and the gap beside it, clear of the dish
function drone(t) {
  const u = (((t % DR.T) + DR.T) % DR.T) / DR.T, tri = u < 0.5 ? u * 2 : 2 - u * 2;
  const round = (v) => { const e = 0.07; return v < e ? (v * v) / (2 * e) + e / 2 : v > 1 - e ? 1 - ((1 - v) ** 2) / (2 * e) - e / 2 : v; };
  const f = (round(tri) - 0.035) / 0.93;
  return { at: [DR.x0 + (DR.x1 - DR.x0) * f, DR.y, DR.z], dir: u < 0.5 ? 1 : -1 };
}

// ---- load-time checks ------------------------------------------------------------------------------------------------
// the set's solids near their heights (x0 x1 y0 y1 z0 z1); the mesh check of the built scene is the fuller one
const KEEP = [
  { n: 'the hut and its roof', b: [-15.6, -5.9, -1, 6.4, 13.4, 20] }, { n: 'the mast', b: [-21, -18, -1, 16, 16, 20] },
  { n: 'the weather mast', b: [-1.2, 0.2, -1, 4.9, 18.6, 19.4] }, { n: 'the hero dish', b: [-1, 12.6, -1, 13.5, 15, 22] }, { n: 'the left marker pole', b: [-8.1, -7.9, -1, 3.3, 7.4, 7.6] },
];
const BR = 0.85; // a bird's reach round its middle (wings out, the contrail behind)
// what a flier may not cover on screen (x0 x1 y0 y1 of the 300 x 170 frame): the name board and the pale dish
const SIGN = [23, 93, 51, 63], DISH = [155, 232, 15, 76];
function checkRoutes() {
  for (let i = 0; i < 960; i++) {
    const t = (i / 960) * TP, P = [0, 1, 2].map((k) => ({ n: `bird ${k}`, ...bird(k, t), r: BR, hw: 0.8, hh: 0.45, up: UP })).concat({ n: 'the drone', ...drone(t), r: 0.72, hw: 0.7, hh: 0.25, up: 0.4 });
    for (const p of P) {
      const [x, y, z] = p.at, cy = y + p.up, sx = VX + (F * x) / z, sy = VY - (F * (cy - EYE)) / z, w = (F * p.hw) / z, h = (F * p.hh) / z;
      const where = `at t ${t.toFixed(2)} (screen ${sx.toFixed(0)}, ${sy.toFixed(0)})`;
      if (!(z > 3 && sx - w > 0 && sx + w < 300 && sy - h > 8 && sy + h < 160)) throw new Error(`internet critters: ${p.n} leaves the frame ${where}`);
      for (const [name, [x0, x1, y0, y1]] of [['the name board', SIGN], ['the dish', DISH]]) if (sx + w * 0.6 > x0 && sx - w * 0.6 < x1 && sy + h > y0 && sy - h < y1) throw new Error(`internet critters: ${p.n} covers ${name} ${where}`);
      for (const O of KEEP) { const [x0, x1, y0, y1, z0, z1] = O.b; if (Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - cy, 0, cy - y1), Math.max(z0 - z, 0, z - z1)) < p.r) throw new Error(`internet critters: ${p.n} meets ${O.n} ${where}`); }
    }
    for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) {
      const d = Math.hypot(P[a].at[0] - P[b].at[0], P[a].at[1] + P[a].up - P[b].at[1] - P[b].up, P[a].at[2] - P[b].at[2]);
      if (d < P[a].r + P[b].r + 0.1) throw new Error(`internet critters: ${P[a].n} and ${P[b].n} come within ${d.toFixed(2)} m at t ${t.toFixed(2)}`);
    }
  }
}
checkRoutes();

// ---- the carrier -----------------------------------------------------------------------------------------------------
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const ball = (r, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = mesh(new THREE.SphereGeometry(r, 16, 12), m, x, y, z); o.scale.set(sx, sy, sz); return o; };
// a flat plate from a plan outline [x, z] (three coords, forward +z), th thick, its middle on y 0
function plate(pts, th, m) {
  const s = new THREE.Shape(); pts.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z))); s.lineTo(...pts[0]);
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }); g.rotateX(Math.PI / 2); g.translate(0, th / 2, 0);
  return mesh(g, m);
}
P3.def('crit-internet', { layer: L, name: 'Carrier bird', game: 'RFC 1149 Carrier', mount: 'roam', count: 3,
  how: 'A plump white carrier bird with a blue head and a pale beak, swept paper-plane wings and a fan tail; it beats its wings in gliding curves over the snow with a thin cyan contrail drawn out behind it, then folds up and rests on a boulder or the terrace’s edge before setting off again.',
  build: ({ M, k }) => {
    const white = M('critter', { colour: '#f2f5fc' }), pale = M('critter', { colour: '#c4d0e8' }), blue = M('critter', { colour: '#5b8ee6' });
    const beak = M('critter', { colour: '#c8d6f0' }), ink = M('critter', { colour: '#1a1e30', fill: 0 });
    const cyan = M('critter', { colour: '#5fd3e0', emissive: '#5fd3e0' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    B.add(ball(1, white, 0, 0.3, -0.02, 0.19, 0.17, 0.28));                         // body
    B.add(ball(1, white, 0, 0.31, 0.13, 0.15, 0.15, 0.15));                          // breast
    const headG = new THREE.Group(); headG.position.set(0, 0.45, 0.2); B.add(headG);
    headG.add(ball(0.14, blue, 0, 0.02, 0.01));
    const bk = mesh(new THREE.ConeGeometry(0.05, 0.15, 8), beak, 0, 0, 0.195); bk.rotation.x = Math.PI / 2; headG.add(bk);
    for (const sx of [-1, 1]) headG.add(ball(0.032, ink, sx * 0.092, 0.05, 0.095));
    // tail: a swept fan, raised a little, its root inside the body
    const tail = new THREE.Group(); tail.position.set(0, 0.33, -0.2); tail.rotation.x = 0.28; B.add(tail);
    tail.add(plate([[-0.05, 0.04], [0.05, 0.04], [0.15, -0.26], [0, -0.2], [-0.15, -0.26]], 0.035, pale));
    // wings: hinge (beat, roll) -> sweep (fold back) -> plate; a pale leading band over a white blade (the sprite's wing top)
    const wings = [1, -1].map((sx) => {
      const hinge = new THREE.Group(); hinge.position.set(sx * 0.14, 0.37, 0); B.add(hinge);
      const sweep = new THREE.Group(); hinge.add(sweep);
      sweep.add(plate([[0, 0.12], [sx * 0.2, 0.09], [sx * 0.5, -0.17], [sx * 0.24, -0.11], [0, -0.13]], 0.035, white));
      const top = plate([[sx * 0.02, 0.105], [sx * 0.2, 0.08], [sx * 0.43, -0.12], [sx * 0.2, 0.0], [sx * 0.02, 0.02]], 0.02, pale); top.position.y += 0.022; sweep.add(top);
      return { hinge, sweep, sx };
    });
    // legs and feet (the sprite's pale line underneath), swung back and tucked in flight
    const legs = [-1, 1].map((sx) => {
      const g = new THREE.Group(); g.position.set(sx * 0.042, 0.18, 0); B.add(g);
      g.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.17, 6), beak, 0, -0.085, 0));
      g.add(mesh(new THREE.BoxGeometry(0.05, 0.025, 0.12), beak, 0, -0.1675, 0.025));
      return g;
    });
    // the contrail: a tapered cyan streak drawn from the tail
    const trail = new THREE.Group(); trail.position.set(0, 0.385, -0.4); B.add(trail);
    for (const [len, z, r0, r1] of [[0.22, -0.1, 0.014, 0.036], [0.2, -0.3, 0.004, 0.02]]) {
      const c = mesh(new THREE.CylinderGeometry(r0, r1, len, 8), cyan, 0, 0, z); c.rotation.x = -Math.PI / 2; c.userData.noShadow = true; trail.add(c);
    }
    const root = new THREE.Group(); G.scale.setScalar(1.5); root.add(G);
    return { obj: root, tick: (t) => {
      const s = bird(k, t), air = s.fly;
      const beat = Math.sin(t * 2 * Math.PI * 2.7 + k * 2.1), glide = sstep(-0.2, 0.3, Math.sin(t * 1.4 + k * 2)) * (s.climb < 0 ? 1 : 0.35);
      const flap = air * (0.14 + 0.62 * beat * (1 - 0.8 * glide));
      for (const w of wings) {
        w.hinge.rotation.z = w.sx * (flap - (1 - air) * 1.15);
        w.sweep.rotation.y = w.sx * (1 - air) * 1.35;
      }
      for (const g of legs) g.rotation.x = air * 1.35;
      trail.visible = air > 0.6; trail.scale.z = 0.85 + 0.15 * Math.sin(t * 9 + k);
      B.rotation.x = -c01(s.climb * 6) * 0.3 * air + c01(-s.climb * 6) * 0.25 * air;
      B.position.y = air * 0.035 * -beat;
      // a perched bird looks about now and then
      const look = s.perch >= 0 ? Math.sin(t * 1.3 + k * 4) : 0;
      headG.rotation.y = Math.abs(look) > 0.7 ? Math.sign(look) * 0.45 : 0;
      headG.rotation.x = s.perch >= 0 && s.perch < 0.35 ? 0.25 * Math.sin((s.perch / 0.35) * Math.PI) : 0;
    } };
  } });

// ---- the drone -------------------------------------------------------------------------------------------------------
P3.def('crit-internet-drone', { layer: L, name: 'Survey drone', game: 'Drone', mount: 'roam', count: 1, rare: 3,
  how: 'The carrier’s rare cousin: a white box drone with a blue rotor on each corner, spinning inside blue guard rings, and a lamp underneath blinking amber and green; it sweeps from side to side at one height at a steady pace and never lands.',
  build: ({ M }) => {
    const white = M('critter', { colour: '#eef1f8' }), pale = M('critter', { colour: '#aab6d0' }), blue = M('critter', { colour: '#5b8ee6' });
    const ink = M('critter', { colour: '#2a2e44', fill: 0 });
    const amber = M('critter', { colour: '#e6a23c', emissive: '#e6a23c' }), green = M('critter', { colour: '#59c08a', emissive: '#59c08a' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    const shell = (() => {
      const w = 0.46, h = 0.24, d = 0.34, r = 0.05, s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
      s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.lineTo(-x, -y);
      const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2 });
      g.translate(0, 0, -(d - 2 * r) / 2); return mesh(g, white, 0, 0.3, 0);
    })();
    B.add(shell);
    B.add(mesh(new THREE.BoxGeometry(0.47, 0.035, 0.35), pale, 0, 0.29, 0));       // a seam belt
    B.add(mesh(new THREE.BoxGeometry(0.16, 0.08, 0.03), ink, 0, 0.32, 0.165));     // the front lens strip
    const rotors = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const hub = [sx * 0.37, 0.45, sz * 0.24], from = [sx * 0.18, 0.38, sz * 0.11];
      const a = new THREE.Vector3(...from), b = new THREE.Vector3(...hub), arm = mesh(new THREE.CylinderGeometry(0.024, 0.03, a.distanceTo(b), 6), pale);
      arm.position.copy(a).add(b).multiplyScalar(0.5); arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); B.add(arm);
      B.add(mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.1, 10), blue, hub[0], hub[1] + 0.02, hub[2]));
      const rot = new THREE.Group(); rot.position.set(hub[0], hub[1] + 0.085, hub[2]); B.add(rot);
      rot.add(mesh(new THREE.BoxGeometry(0.29, 0.012, 0.045), blue)); rot.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.04, 6), pale));
      const ring = mesh(new THREE.TorusGeometry(0.155, 0.018, 6, 24), blue, hub[0], hub[1] + 0.085, hub[2]); ring.rotation.x = Math.PI / 2; B.add(ring);
      for (const ang of [0, 1]) { const sp = mesh(new THREE.BoxGeometry(ang ? 0.012 : 0.31, 0.012, ang ? 0.31 : 0.012), pale, hub[0], hub[1] + 0.062, hub[2]); B.add(sp); } // the guard's spokes
      rotors.push({ rot, dir: sx * sz });
    }
    B.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 12), pale, 0, 0.17, 0));
    const lamps = [amber, green].map((m) => { const o = ball(0.06, m, 0, 0.135, 0); o.userData.noShadow = true; B.add(o); return o; });
    const root = new THREE.Group(); G.scale.setScalar(1.3); root.add(G);
    return { obj: root, tick: (t) => {
      const s = drone(t);
      for (const r of rotors) r.rot.rotation.y = r.dir * t * 23;
      const tick = ((Math.floor(t * 8) % 2) + 2) % 2;
      lamps[0].visible = tick === 1; lamps[1].visible = tick === 0;
      B.rotation.z = -s.dir * 0.07; B.position.y = 0.012 * Math.sin(t * 2 * Math.PI);
    } };
  } });

// ---- the routes, one per individual ----------------------------------------------------------------------------------
const LABEL = ['loops before the hut from the boulder under the name board', 'loops the sky between the hut and the dish from the boulder at the hut\u2019s end', 'loops the right sky from the end of the dish\u2019s terrace'];
P3.seat(VID, [0, 1, 2].map((k) => ({ id: 'bird' + k, mount: 'roam', label: LABEL[k], only: ['crit-internet'],
  path: (t) => { const s = bird(k, t); return { at: s.at, yaw: s.yaw }; } }))
  .concat({ id: 'drone', mount: 'roam', label: 'sweeps the open sky over the ledge', only: ['crit-internet-drone'],
    path: (t) => { const s = drone(t); return { at: s.at, yaw: 25 * s.dir }; } }));
}
