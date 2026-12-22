// Kernel's critters in 3D (owner, 2026-12-22: "also add critters to this prototype ... make those props in the form of
// critters"): the game's thread-bots (src/layers/kernel.ts critters; Field Manual crit-threadbot: "Zips in short bursts,
// yields politely on a gear, then sprints off on its next time slice"). The sprite, kept: a 7 x 6 steel-grey box body,
// a visor band 4 px wide toward the front in the bot's own colour (cyan, green, yellow, magenta by variant), a one-pixel
// antenna from the top centre whose tip blinks red and yellow five times a second, two dark feet. The motion, kept:
// Zip (a burst at constant pace that stops dead, then a pause: the scheduler's quantum) and Perch (for a bot with no hop,
// the game's Perch is a longer stop where it stands: here it settles down on its legs and dims its visor, yielding).
// Three are out at once, as the game's count, each on its own patch of the hall floor in kernel/z6-3t.
{
const K = T3, { THREE, V, box } = K;
const sh = K.shadowed, L = 'kernel', VID = 'kernel/z6-3t';
const TP = 12;            // one loop for every bot (s); 60 blinks of 0.2 s, so the antenna's blink closes the loop too
const VMAX = 1.5;         // cruising pace of a burst (m/s), about the game's 32 px/s at this depth
const TA = 0.16;          // a burst's run-up and stop (s): brisk, nearly dead stops like the sprite's
const TURN = 0.22;        // the snap turn at the end of a pause (s)
// The bot's size (metres): body 0.6 wide x 0.52 high x 0.46 deep on legs 0.09 high, antenna 0.17 and its tip; 0.86 m
// overall. The sprite's 7:6 body, 2 px antenna + 1 px tip over 6 px of body, 1 px feet. A third of a man's height,
// "logically larger" than a toy so it reads in the 300 x 170 frame (about 24 px tall on the near floor, 12 on the far).
const BW = 0.6, BH = 0.52, BD = 0.46, LEG = 0.09, AH = 0.17, TIPR = 0.045;
// Visor colours by variant (the game's #55ffff, #55ff55, #ffff55, #ff55ff). The hall's ramps have no cyan or magenta, and
// every pixel snaps to its band's ramp: cyan takes the dusk band's blue, green the gauge green, yellow the lamp yellow,
// magenta the alarm pink. Count 3 shows the first three.
const VISOR = [['dusk', '#334c8c'], ['gauge', '#7fc06a'], ['lamp', '#efdf91'], ['alarm', '#ffb0a0']];

// ---- routes: closed loops of bursts and pauses over the hall floor (scene coords, y 0 = the floor's top) ----------------
// Each stop: [x, z, rest weight, perch?]. A burst runs from one stop to the next; the loop's spare time is shared out as
// the stops' rests by weight. Patches (kept apart so the three never meet, and clear of the mix's floor seats: near
// x -2.0..-0.9 z 2.9..3.9, foot x 0.3..1.7 z 4.9..6.3, bearing x 2.0..3.1 z 4.9..6.0; the brake lever x 0.55..1.05
// z 3.4..4.9; the furnace's plinth; the drum's flange and pit, x > 0.2 from z 6.7):
//   0  the near floor in front of the props, from the lever across the lane to the furnace's foot (z 4.1..5.5)
//   1  the middle floor, from the open floor before the drum across the lane's puddle (z 5.25..6.55)
//   2  the far floor beyond the puddle, between the drum's pit and the furnace (z 7.6..8.9)
const STOPS = [
  [[0.0, 4.3, 1.0], [-1.7, 4.4, 0.8], [-3.7, 4.15, 2.4, true], [-3.15, 5.5, 0.9], [-1.9, 4.5, 0.7]],
  [[-0.45, 5.25, 0.9], [-0.5, 6.55, 0.8], [-2.6, 6.45, 2.2, true], [-1.7, 5.4, 0.8]],
  [[-0.3, 7.7, 0.8], [-1.6, 8.9, 2.3, true], [-3.3, 8.05, 0.9], [-2.3, 7.65, 0.8]],
];
const PHASE = [0, 4.1, 7.9]; // each bot's start in the loop (s), so the three do not burst in step
const ang = (dx, dz) => Math.atan2(dx, -dz) * 180 / Math.PI; // yaw that faces (dx, dz): yaw 0 faces the eye (-z), + turns right
const wrapDeg = (a) => ((a + 540) % 360) - 180;
function timeline(stops) {
  const n = stops.length, legs = [];
  for (let i = 0; i < n; i++) {
    const a = stops[i], b = stops[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (d < 0.3) throw new Error(`kernel critters: a burst of ${d.toFixed(2)} m is too short`);
    legs.push({ a, b, d, D: d / VMAX + TA, yaw: ang(b[0] - a[0], b[1] - a[1]) });
  }
  const spare = TP - legs.reduce((s, l) => s + l.D, 0), wsum = stops.reduce((s, x) => s + x[2], 0);
  if (spare < n * 0.5) throw new Error(`kernel critters: a route's bursts take ${(TP - spare).toFixed(2)} s of the ${TP} s loop: no room to pause`);
  let t0 = 0;
  for (let i = 0; i < n; i++) { const l = legs[i]; l.t0 = t0; t0 += l.D; l.R = (spare * l.b[2]) / wsum; l.perch = !!l.b[3]; l.next = legs[(i + 1) % n]; t0 += l.R; }
  return legs;
}
const TL = STOPS.map(timeline);
// where bot k is at t: { x, z, yaw, mode: 'dash' | 'rest' | 'perch', tau: time into the mode, D: the mode's length, s: speed 0..1 }
function state(k, t) {
  const legs = TL[k], u = (((t + PHASE[k]) % TP) + TP) % TP;
  const l = legs.find((x) => u < x.t0 + x.D + x.R) ?? legs[legs.length - 1];
  const tau = u - l.t0, v = l.d / (l.D - TA);
  if (tau < l.D) {
    const s = tau < TA ? (0.5 * v * tau * tau) / TA : tau < l.D - TA ? 0.5 * v * TA + v * (tau - TA) : l.d - (0.5 * v * (l.D - tau) ** 2) / TA;
    const sp = tau < TA ? tau / TA : tau < l.D - TA ? 1 : (l.D - tau) / TA, f = s / l.d;
    return { x: l.a[0] + (l.b[0] - l.a[0]) * f, z: l.a[1] + (l.b[1] - l.a[1]) * f, yaw: l.yaw, mode: 'dash', tau, D: l.D, s: sp, acc: tau < TA ? 1 : tau < l.D - TA ? 0 : -1 };
  }
  const r = tau - l.D, w = Math.min(1, Math.max(0, (r - (l.R - TURN)) / TURN)), e = w * w * (3 - 2 * w);
  return { x: l.b[0], z: l.b[1], yaw: l.yaw + wrapDeg(l.next.yaw - l.yaw) * e, mode: l.perch ? 'perch' : 'rest', tau: r, D: l.R, s: 0, acc: 0 };
}
// The patches must not meet: every pair of bots, at every 1/20 s of the loop, keeps its bodies (a 0.4 m radius each) apart.
for (let i = 0; i < 240; i++) {
  const t = (i / 240) * TP, p = [0, 1, 2].map((k) => state(k, t));
  for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) {
    const d = Math.hypot(p[a].x - p[b].x, p[a].z - p[b].z);
    if (d < 0.9) throw new Error(`kernel critters: bots ${a} and ${b} come within ${d.toFixed(2)} m at t ${t.toFixed(2)} s`);
  }
}

// ---- the bot ---------------------------------------------------------------------------------------------------------
// a rounded box: a front profile (x, y) with bevelled edges, extruded front to back
function shell(w, h, d, r, m) {
  const s = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = r, y1 = h - r;
  s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.lineTo(x0, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return sh(new THREE.Mesh(g, m));
}
P3.def('crit-threadbot', { layer: L, name: 'Thread-bot', game: 'Thread-Bot', mount: 'roam', count: 3,
  how: 'A steel-shelled box robot on four stubby legs, a visor band glowing its own colour across its face and a short antenna whose tip blinks red and yellow; it zips across the hall floor in bursts that stop dead, and now and then settles on its legs and dims its visor: a thread yielding its time slice.',
  build: ({ M, k }) => {
    const [vband, vcol] = VISOR[k % VISOR.length];
    // the steel glows less than the hall's props (fill 0.2, not 0.42): the shell is the brightest thing on the floor, so the light models it
    const steel = M('iron', { colour: '#b3b1aa', fill: 0.2 }), steelD = M('iron', { colour: '#81878c', fill: 0.2 }), dark = M('iron', { colour: '#3c4046' }), black = M('iron', { colour: '#08090c', fill: 0 });
    const lit = M(vband, { colour: vcol, emissive: vcol }), dim = M(vband, { colour: vcol, emissive: '#' + new THREE.Color(vcol).multiplyScalar(0.35).getHexString() });
    const red = M('alarm', { colour: '#d6584a', emissive: '#d6584a' }), yel = M('lamp', { colour: '#efdf91', emissive: '#efdf91' });
    const G = new THREE.Group();                        // the bot: origin on the floor under its centre
    // legs: four stubby dark blocks under the body's corners (the sprite's two feet, from the side and from the front)
    const legs = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const lg = new THREE.Group(); lg.position.copy(V(sx * (BW / 2 - 0.1), 0, sz * (BD / 2 - 0.1))); G.add(lg);
      lg.add(box(-0.065, 0.065, 0, LEG + 0.07, -0.07, 0.07, dark));                 // up into the body (it hides there as the body leans or sinks)
      lg.add(box(-0.075, 0.075, 0, 0.025, -0.09, 0.09, M('iron', { colour: '#1f2227' }))); // a sole, a little longer
      legs.push(lg);
    }
    // the body: on the legs, leaning and sinking as a whole (its pivot at the legs' top)
    const B = new THREE.Group(); B.position.y = LEG; G.add(B);
    B.add(shell(BW, BH, BD, 0.045, steel));
    B.add(box(-BW / 2 - 0.004, BW / 2 + 0.004, 0.13, 0.155, -BD / 2 - 0.004, BD / 2 + 0.004, steelD));  // a seam belt round the shell
    B.add(box(-0.2, 0.2, BH - 0.006, BH + 0.012, -0.12, 0.14, steelD));                                  // a hatch on the lid
    for (const sx of [-1, 1]) for (const z of [0.02, 0.15]) { const rv = sh(new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 4), steelD)); rv.position.copy(V(sx * (BW / 2 + 0.002), 0.45, z)); B.add(rv); } // rivets on the flanks
    // the visor: a black bezel across the face and round the front corners, the glowing band set in it (the sprite's
    // 4 px visor toward the front: from the side it shows at the front end)
    const VY0 = 0.22, VY1 = 0.4, WRAP = 0.15;
    B.add(box(-BW / 2 + 0.06, BW / 2 - 0.06, VY0 - 0.025, VY1 + 0.025, -BD / 2 - 0.012, -BD / 2 + 0.03, black));
    for (const sx of [-1, 1]) B.add(box(sx > 0 ? BW / 2 - 0.03 : -BW / 2 - 0.012, sx > 0 ? BW / 2 + 0.012 : -BW / 2 + 0.03, VY0 - 0.025, VY1 + 0.025, -BD / 2 + 0.05, -BD / 2 + 0.05 + WRAP, black));
    const vis = [box(-BW / 2 + 0.08, BW / 2 - 0.08, VY0, VY1, -BD / 2 - 0.02, -BD / 2 - 0.008, lit)];
    for (const sx of [-1, 1]) vis.push(box(sx > 0 ? BW / 2 + 0.008 : -BW / 2 - 0.02, sx > 0 ? BW / 2 + 0.02 : -BW / 2 - 0.008, VY0, VY1, -BD / 2 + 0.065, -BD / 2 + 0.035 + WRAP, lit));
    for (const v of vis) { v.userData.noShadow = true; B.add(v); }
    // the antenna: a socket on the lid, a thin mast, the blinking tip (two lamps, one shown at a time)
    const A = new THREE.Group(); A.position.copy(V(0, BH, 0.04)); B.add(A);
    A.add(box(-0.04, 0.04, -0.01, 0.03, -0.04, 0.04, dark));
    const mast = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, AH, 6), steelD)); mast.position.y = 0.03 + AH / 2; A.add(mast);
    const tips = [red, yel].map((m) => { const s = new THREE.Mesh(new THREE.SphereGeometry(TIPR, 8, 6), m); s.position.y = 0.03 + AH + TIPR * 0.7; s.userData.noShadow = true; A.add(s); return s; });
    return { obj: G, tick: (t) => {
      const st = state(k, t);
      let lean = 0, sink = 0, bob = 0, aLean = 0;
      if (st.mode === 'dash') {
        lean = st.acc > 0 ? 0.2 * st.s : st.acc < 0 ? -0.16 * (1 - st.s) : 0.09;       // pitched into the burst, rocked back on the stop
        bob = 0.012 * Math.abs(Math.sin(t * 2 * Math.PI * 5));
        aLean = -lean * 1.6;
        legs.forEach((lg, i) => { lg.position.y = st.acc === 0 ? 0.018 * Math.max(0, Math.sin(t * 2 * Math.PI * 5 + (i === 0 || i === 3 ? 0 : Math.PI))) : 0; });
      } else {
        const wob = Math.exp(-st.tau * 7) * Math.cos(st.tau * 20);                     // the dead stop's wobble, dying out
        lean = -0.12 * wob; aLean = 0.35 * wob;
        if (st.mode === 'perch') { const w = Math.min(1, st.tau / 0.3, (st.D - st.tau) / 0.3); sink = 0.06 * w * w * (3 - 2 * w); }
        legs.forEach((lg) => { lg.position.y = 0; });
      }
      B.position.y = LEG - sink + bob; B.rotation.x = lean; A.rotation.x = aLean;
      for (const v of vis) v.material = st.mode === 'perch' && st.tau > 0.25 && st.tau < st.D - 0.2 ? dim : lit;
      const on = (Math.floor(t * 5 + k) % 2 + 2) % 2 === 0;                            // the game's blink: floor(t * 5 + phase) % 2
      tips[0].visible = on; tips[1].visible = !on;
    } };
  } });

// ---- the routes, one per bot, on the version's seat list (props3t/kernel.js declares it) ------------------------------
if (!P3.seats[VID]) throw new Error(`kernel critters: ${VID} has no seats (props3t/kernel.js loads first)`);
const LABEL = ['the near floor, from the brake lever across the lane to the furnace\u2019s foot', 'the middle floor before the drum, across the lane\u2019s puddle', 'the far floor beyond the puddle, between the drum\u2019s pit and the furnace'];
for (let k = 0; k < 3; k++) P3.seats[VID].push({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: ['crit-threadbot'],
  path: (t) => { const s = state(k, t); return { at: [s.x, 0, s.z], yaw: s.yaw }; } });
}
