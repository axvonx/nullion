// Browser's critters in 3D (browser/y3t, the mountain town's market square; critters only, no props on this layer): the
// game's Floating Div (src/layers/browser.ts critters; Field Manual crit-browser, writing/manual/browser). The sprite,
// kept: a 6 x 7 rounded box body whose colour glows back and forth between blue and green, an orange tab on the upper
// corner toward where it is going, two ink eyes, a pale bar of a mouth, two little dark feet that swap while it moves.
// Motion, kept: Fly + Perch (it floats in a gently bobbing line, glides down onto a prop top, rests, takes off again).
// Three out at once, as the game's count; each has its own perch in the square (two crate stacks and the fountain's rim)
// and its own loop of the air around it.
// (The manual text calls it a hollow square; the game draws it filled, and this follows the game.)
// Size: 0.8 m wide, 0.85 m to the tab's tip, "logically larger" than a bug: about 9 to 13 px in the 300 x 170 frame, the
// sprite's own size a little up. checkRoutes() throws at load if two come near each other, leave the frame or meet the
// square's solids.
{
const K = T3, { THREE, V } = K;
const L = 'browser', VID = 'browser/y3t';
const TP = 24;
const F = 92, VX = 150, VY = 90, EYE = 1.7, EZ = -17; // the terraces shot's pinhole (the eye at x 0, z -17)
const CAM = [0, EZ];
const DEG = 180 / Math.PI;
const c01 = (v) => Math.min(1, Math.max(0, v));
const sstep = (a, b, x) => { const u = c01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG;
const lerpAng = (a, b, u) => a + ((((b - a) % 360) + 540) % 360 - 180) * u;
const bez = (p, u) => [0, 1, 2].map((k) => { const v = 1 - u; return v * v * v * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u * u * u * p[3][k]; });

// ---- the routes: a perch (feet on a prop top; heights measured on the built scene) and the loop flown from it ---------
const PERCH = { crateL: [-5.55, 1.20, -8.05], rim: [-1.0, 0.80, -6.8], crateR: [7.45, 1.20, -7.45] };
// each leg: perch `rest` s on `from`, or fly through the waypoint `at` without stopping; then `fly` s along the curve to
// the next leg's start
const BUGS = [
  [ { from: 'crateL', rest: 3.2, c: [[-5.55, 2.7, -8.1], [-6.6, 2.9, -9.6]], fly: 3.2 },
    { at: [-5.4, 2.0, -10.4], c: [[-4.4, 1.3, -11.0], [-3.2, 1.6, -10.4]], fly: 3.0 },
    { at: [-3.4, 2.7, -9.4], c: [[-3.6, 3.6, -8.6], [-5.55, 2.9, -8.0]], fly: 3.0 } ],
  [ { from: 'rim', rest: 3.0, c: [[-1.0, 2.6, -6.9], [-2.0, 3.0, -8.4]], fly: 3.0 },
    { at: [-0.6, 2.4, -10.2], c: [[0.6, 1.9, -11.6], [2.2, 2.0, -11.0]], fly: 3.2 },
    { at: [1.8, 3.0, -9.0], c: [[1.5, 3.8, -7.6], [-1.0, 2.6, -6.6]], fly: 3.0 } ],
  [ { from: 'crateR', rest: 2.8, c: [[7.45, 2.8, -7.5], [8.6, 3.0, -9.0]], fly: 3.0 },
    { at: [6.6, 2.2, -10.2], c: [[5.0, 1.6, -11.2], [3.8, 1.9, -10.2]], fly: 3.4 },
    { at: [4.4, 2.9, -9.0], c: [[5.0, 3.7, -8.0], [7.45, 3.0, -7.4]], fly: 3.2 } ],
];
const PHASE = [0, 8.4, 16.2];
const TL = BUGS.map((legs, k) => {
  const n = legs.length, pos = (l) => (l.from ? PERCH[l.from] : l.at);
  const spare = TP - legs.reduce((s, l) => s + (l.rest ?? 0) + l.fly, 0), perches = legs.filter((l) => l.from).length;
  if (spare < 0) throw new Error(`browser critters: bug ${k}'s legs run past the ${TP} s loop`);
  let t0 = 0;
  return legs.map((l, i) => {
    const next = legs[(i + 1) % n], rest = l.from ? l.rest + spare / perches : 0;
    const out = { ...l, rest, t0, p: [pos(l), l.c[0], l.c[1], pos(next)], perchHere: !!l.from, perchNext: !!next.from, };
    t0 += rest + l.fly; return out;
  }).map((l, i, all) => Object.assign(l, { prev: all[(i + all.length - 1) % all.length] }));
});
const head = (p, u) => { const a = bez(p, Math.max(0, u - 0.02)), b = bez(p, Math.min(1, u + 0.02)); const dx = b[0] - a[0], dz = b[2] - a[2]; return Math.hypot(dx, dz) > 0.01 ? [dx, dz] : [p[3][0] - p[0][0], p[3][2] - p[0][2]]; };
// facing: to the eye, turned toward the way it goes (the sprite keeps its face to us and puts its tab forward)
const faceYaw = (at, d) => { const c = [CAM[0] - at[0], CAM[1] - at[2]], cl = Math.hypot(...c), dl = Math.hypot(...d) || 1; return yawOf(c[0] / cl + 0.7 * d[0] / dl, c[1] / cl + 0.7 * d[1] / dl); };
function bug(k, t) {
  const legs = TL[k], u = (((t + PHASE[k]) % TP) + TP) % TP;
  const l = legs.find((x) => u < x.t0 + x.rest + x.fly) ?? legs[legs.length - 1];
  const tau = u - l.t0, side = (d) => (d[0] >= 0 ? 1 : -1); // which screen side its tab leads on (+x is screen right)
  if (tau < l.rest) {
    const arr = head(l.prev.p, 0.97), next = head(l.p, 0.05), w = sstep(l.rest * 0.55, l.rest * 0.75, tau);
    const yaw = lerpAng(faceYaw(l.p[0], arr), faceYaw(l.p[0], next), w);
    return { at: l.p[0], yaw, fly: 0, perch: tau, left: l.rest - tau, dir: w < 0.5 ? side(arr) : side(next), climb: 0 };
  }
  const s = (tau - l.rest) / l.fly;
  const e0 = l.perchHere ? s * s : s, e1 = l.perchNext ? 1 - (1 - s) * (1 - s) : s, w = sstep(0.25, 0.75, s);
  const f = 0.55 * s + 0.45 * (e0 * (1 - w) + e1 * w);
  const at = bez(l.p, f), h = head(l.p, f);
  const air = Math.min(l.perchHere ? sstep(0, 0.12, s) : 1, l.perchNext ? 1 - sstep(0.9, 1, s) : 1);
  return { at, yaw: faceYaw(at, h), fly: air, perch: -1, left: -1, dir: side(h), climb: bez(l.p, Math.min(1, f + 0.02))[1] - bez(l.p, Math.max(0, f - 0.02))[1], vx: h[0] };
}

// ---- load-time checks ------------------------------------------------------------------------------------------------
const BR = 0.45;
const KEEP = [ // solids near their heights (x0 x1 y0 y1 z0 z1); the mesh check of the built scene is the fuller one
  { n: 'the fountain\u2019s pillar and bowl', b: [-1.6, -0.4, 0, 2.45, -5.95, -4.85] }, { n: 'the market tent', b: [-23.6, -8.4, 0, 5.8, -8.85, -3.4] },
  { n: 'the clock tower', b: [13.4, 20.9, 0, 30, -0.4, 9] }, { n: 'the square\u2019s bunting', b: [-8, 30, 2.6, 4.2, -5.0, -3.8] },
];
function checkRoutes() {
  for (let i = 0; i < 960; i++) {
    const t = (i / 960) * TP, P = [0, 1, 2].map((k) => bug(k, t));
    P.forEach((p, k) => {
      const [x, y, z] = p.at, d = z - EZ, sx = VX + (F * x) / d, sy = VY - (F * (y + 0.4 - EYE)) / d;
      if (!(d > 3 && sx > 6 && sx < 294 && sy > 30 && sy < 165)) throw new Error(`browser critters: bug ${k} leaves the frame at t ${t.toFixed(2)} (screen ${sx.toFixed(0)}, ${sy.toFixed(0)})`);
      for (const O of KEEP) { const [x0, x1, y0, y1, z0, z1] = O.b; if (Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - (y + 0.4), 0, (y + 0.4) - y1), Math.max(z0 - z, 0, z - z1)) < BR) throw new Error(`browser critters: bug ${k} meets ${O.n} at t ${t.toFixed(2)}`); }
    });
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) {
      const d = Math.hypot(...[0, 1, 2].map((c) => P[a].at[c] - P[b].at[c]));
      if (d < 2 * BR + 0.1) throw new Error(`browser critters: bugs ${a} and ${b} come within ${d.toFixed(2)} m at t ${t.toFixed(2)}`);
    }
  }
}
checkRoutes();

// ---- the tab-bug -----------------------------------------------------------------------------------------------------
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
// a rounded box from a front outline, w wide h high (bottom at y 0) d deep (centred)
function block(w, h, d, r, b, m) {
  const s = new THREE.Shape(), x = w / 2 - b, y0 = b, y1 = h - b, c = r;
  s.moveTo(-x + c, y0); s.lineTo(x - c, y0); s.quadraticCurveTo(x, y0, x, y0 + c); s.lineTo(x, y1 - c); s.quadraticCurveTo(x, y1, x - c, y1);
  s.lineTo(-x + c, y1); s.quadraticCurveTo(-x, y1, -x, y1 - c); s.lineTo(-x, y0 + c); s.quadraticCurveTo(-x, y0, -x + c, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * b) / 2);
  return mesh(g, m);
}
const BW = 0.72, BH = 0.6, BD = 0.42, LEG = 0.1;
P3.def('crit-browser', { layer: L, name: 'Tab-bug', game: 'Floating Div', mount: 'roam', count: 3,
  how: 'A little floating box with a browser tab for an ear: a rounded div that glows from blue to green and back, two dark eyes and a pale mouth, two stubby feet that kick as it drifts; it floats over the square, then settles on a crate or the fountain’s rim.',
  build: ({ M, k }) => {
    const blue = M('critter', { colour: '#5b8ee6', emissive: '#1a2a4c' }), green = M('critter', { colour: '#59c08a', emissive: '#173c2a' });
    const orange = M('critter', { colour: '#e6a23c', emissive: '#4a3010' }), ink = M('critter', { colour: '#10121c', fill: 0 });
    const pale = M('critter', { colour: '#dff5e8', emissive: '#5a7a68' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    const body = new THREE.Group(); body.position.y = LEG; B.add(body);
    const skins = [];
    const hull = block(BW, BH, BD, 0.11, 0.05, blue); body.add(hull); skins.push(hull);
    // the tab: a browser tab's slanted shoulders, standing on the upper corner it leads with
    const tab = new THREE.Group(); tab.position.set(0.13, BH - 0.035, 0.02); body.add(tab);
    { const s = new THREE.Shape(); s.moveTo(-0.16, 0); s.lineTo(0.16, 0); s.lineTo(0.11, 0.2); s.quadraticCurveTo(0.1, 0.23, 0.06, 0.23); s.lineTo(-0.06, 0.23); s.quadraticCurveTo(-0.1, 0.23, -0.11, 0.2); s.lineTo(-0.16, 0);
      const g = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1 }); g.translate(0, 0, -0.07); tab.add(mesh(g, orange));
      tab.add(mesh(new THREE.BoxGeometry(0.08, 0.026, 0.02), pale, -0.02, 0.13, 0.09)); }
    // the face, on the front (+z in three.js): two ink eyes and the pale bar
    const eyes = [-0.16, 0.16].map((x) => { const e = block(0.11, 0.13, 0.05, 0.02, 0.012, ink); e.position.set(x, 0.29, BD / 2 - 0.008); e.castShadow = false; body.add(e); return e; });
    body.add(mesh(new THREE.BoxGeometry(0.24, 0.06, 0.03), pale, 0, 0.17, BD / 2 + 0.004));
    // the feet: two stubs that swap forward and back while it drifts
    const feet = [-0.2, 0.2].map((x) => {
      const f = new THREE.Group(); f.position.set(x, LEG + 0.04, 0); B.add(f);
      f.add(mesh(new THREE.BoxGeometry(0.08, 0.14, 0.09), ink, 0, -0.07, 0));
      f.add(mesh(new THREE.BoxGeometry(0.13, 0.05, 0.17), ink, 0, -0.115, 0.03));
      return f;
    });
    return { obj: G, tick: (t) => {
      const s = bug(k, t), air = s.fly;
      // the game's glow: floor(t * 3 + phase) % 2 turns it from green to blue and back, each bug on its own phase
      const glow = ((Math.floor(t * 3 + k * 1.4) % 2) + 2) % 2 === 0;
      for (const m of skins) m.material = glow ? green : blue;
      tab.position.x = s.dir * 0.13;
      const step = ((Math.floor(t * 10 + k * 3) % 2) + 2) % 2;
      feet.forEach((f, i) => { const fwd = air > 0.5 ? (step === i ? 1 : -1) : 0; f.rotation.x = fwd * 0.55; f.position.y = LEG + 0.04; });
      B.position.y = air * 0.05 * Math.sin(t * 5 + k * 2);
      B.rotation.z = -air * 0.13 * Math.sign(s.vx ?? 0) * c01(Math.abs(s.vx ?? 0) * 8);
      // squashes as it settles, breathes while it rests, blinks now and then
      const sy = s.perch >= 0 ? 1 - 0.14 * Math.exp(-s.perch * 8) * Math.cos(s.perch * 26) - 0.07 * (1 - sstep(0, 0.18, s.left)) + 0.015 * Math.sin(t * 3 + k) : 1;
      body.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
      const blink = (t + k * 1.7) % 3.9 < 0.14 ? 0.18 : 1;
      for (const e of eyes) e.scale.y = blink;
    } };
  } });

// ---- the routes, one per bug -----------------------------------------------------------------------------------------
const LABEL = ['floats over the left of the square from a crate stack', 'loops the air over the fountain from its rim', 'floats over the right of the square from a crate stack'];
P3.seat(VID, [0, 1, 2].map((k) => ({ id: 'bug' + k, mount: 'roam', label: LABEL[k], only: ['crit-browser'],
  path: (t) => { const s = bug(k, t); return { at: s.at, yaw: s.yaw }; } })));
}
