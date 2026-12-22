// The Thread-Bot, Kernel's critter (src/layers/kernel.ts critters; Field Manual crit-threadbot), shown in Kernel and in
// the sublayers that spread its critters (kernel-mm, kernel-sched). Moved here from props3t/kernel.critters.js so every
// layer builds the same bot; each layer keeps its own def, materials, routes and checks.
//   P3.species.threadbot.build({ mats, state, k, scale }) -> { obj, tick }
//     mats   { steel, steelD, dark, black, lit, dim, red, yel, sole }: the layer's materials (lit, dim: this bot's visor)
//     state  (t) => this bot's state, from walker()
//     scale  size factor on the 0.86 m bot (default 1)
//   P3.species.threadbot.walker({ stops, phase, tag }) -> (k, t) => state: Zip bursts and pauses round closed loops of stops
{
P3.species ??= {};
if (P3.species.threadbot) throw new Error('species threadbot: defined twice');
const TP = 12;            // one loop for every bot (s); 60 blinks of 0.2 s, so the antenna's blink closes the loop too
const VMAX = 1.5;         // cruising pace of a burst (m/s), about the game's 32 px/s at Kernel's depth
const TA = 0.16;          // a burst's run-up and stop (s): brisk, nearly dead stops like the sprite's
const TURN = 0.22;        // the snap turn at the end of a pause (s)
// The bot's size (metres): body 0.6 wide x 0.52 high x 0.46 deep on legs 0.09 high, antenna 0.17 and its tip; 0.86 m
// overall. The sprite's 7:6 body, 2 px antenna + 1 px tip over 6 px of body, 1 px feet.
const BW = 0.6, BH = 0.52, BD = 0.46, LEG = 0.09, AH = 0.17, TIPR = 0.045;
const ang = (dx, dz) => Math.atan2(dx, -dz) * 180 / Math.PI; // yaw that faces (dx, dz): yaw 0 faces the eye (-z), + turns right
const wrapDeg = (a) => ((a + 540) % 360) - 180;

// ---- the walk: closed loops of bursts and pauses (scene x, z). Each stop: [x, z, rest weight, perch?]. A burst runs from
// one stop to the next; the loop's spare time is shared out as the stops' rests by weight.
function timeline(stops, tag) {
  const n = stops.length, legs = [];
  for (let i = 0; i < n; i++) {
    const a = stops[i], b = stops[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (d < 0.3) throw new Error(`${tag}: a burst of ${d.toFixed(2)} m is too short`);
    legs.push({ a, b, d, D: d / VMAX + TA, yaw: ang(b[0] - a[0], b[1] - a[1]) });
  }
  const spare = TP - legs.reduce((s, l) => s + l.D, 0), wsum = stops.reduce((s, x) => s + x[2], 0);
  if (spare < n * 0.5) throw new Error(`${tag}: a route's bursts take ${(TP - spare).toFixed(2)} s of the ${TP} s loop: no room to pause`);
  let t0 = 0;
  for (let i = 0; i < n; i++) { const l = legs[i]; l.t0 = t0; t0 += l.D; l.R = (spare * l.b[2]) / wsum; l.perch = !!l.b[3]; l.next = legs[(i + 1) % n]; t0 += l.R; }
  return legs;
}
/** where bot k is at t: { x, z, yaw, mode: 'dash' | 'rest' | 'perch', tau: time into the mode, D: the mode's length, s: speed 0..1 } */
function walker({ stops, phase, tag }) {
  const TL = stops.map((s) => timeline(s, tag));
  return (k, t) => {
    const legs = TL[k], u = (((t + phase[k]) % TP) + TP) % TP;
    const l = legs.find((x) => u < x.t0 + x.D + x.R) ?? legs[legs.length - 1];
    const tau = u - l.t0, v = l.d / (l.D - TA);
    if (tau < l.D) {
      const s = tau < TA ? (0.5 * v * tau * tau) / TA : tau < l.D - TA ? 0.5 * v * TA + v * (tau - TA) : l.d - (0.5 * v * (l.D - tau) ** 2) / TA;
      const sp = tau < TA ? tau / TA : tau < l.D - TA ? 1 : (l.D - tau) / TA, f = s / l.d;
      return { x: l.a[0] + (l.b[0] - l.a[0]) * f, z: l.a[1] + (l.b[1] - l.a[1]) * f, yaw: l.yaw, mode: 'dash', tau, D: l.D, s: sp, acc: tau < TA ? 1 : tau < l.D - TA ? 0 : -1 };
    }
    const r = tau - l.D, w = Math.min(1, Math.max(0, (r - (l.R - TURN)) / TURN)), e = w * w * (3 - 2 * w);
    return { x: l.b[0], z: l.b[1], yaw: l.yaw + wrapDeg(l.next.yaw - l.yaw) * e, mode: l.perch ? 'perch' : 'rest', tau: r, D: l.R, s: 0, acc: 0 };
  };
}

// ---- the bot ---------------------------------------------------------------------------------------------------------
function build({ mats, state, k, scale = 1 }) {
  const { THREE, V, box, shadowed: sh } = T3;
  const { steel, steelD, dark, black, lit, dim, red, yel, sole } = mats;
  // a rounded box: a front profile (x, y) with bevelled edges, extruded front to back
  function shell(w, h, d, r, m) {
    const s = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = r, y1 = h - r;
    s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.lineTo(x0, y0);
    const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 4 });
    g.translate(0, 0, -(d - 2 * r) / 2);
    return sh(new THREE.Mesh(g, m));
  }
  const G = new THREE.Group();                        // the bot: origin on the floor under its centre
  // legs: four stubby dark blocks under the body's corners (the sprite's two feet, from the side and from the front)
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const lg = new THREE.Group(); lg.position.copy(V(sx * (BW / 2 - 0.1), 0, sz * (BD / 2 - 0.1))); G.add(lg);
    lg.add(box(-0.065, 0.065, 0, LEG + 0.07, -0.07, 0.07, dark));                 // up into the body (it hides there as the body leans or sinks)
    lg.add(box(-0.075, 0.075, 0, 0.025, -0.09, 0.09, sole));                      // a sole, a little longer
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
  // two dark eyes on the visor (owner, 2026-12-22: "give it some eyes"); they blink, and narrow while it yields
  const eyes = [-1, 1].map((sx) => { const e = box(-0.042, 0.042, -0.066, 0.066, -BD / 2 - 0.032, -BD / 2 - 0.016, black); e.position.set(sx * 0.115, (VY0 + VY1) / 2, 0); e.userData.noShadow = true; B.add(e); return e; });
  // the antenna: a socket on the lid, a thin mast, the blinking tip (two lamps, one shown at a time)
  const A = new THREE.Group(); A.position.copy(V(0, BH, 0.04)); B.add(A);
  A.add(box(-0.04, 0.04, -0.01, 0.03, -0.04, 0.04, dark));
  const mast = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, AH, 6), steelD)); mast.position.y = 0.03 + AH / 2; A.add(mast);
  const tips = [red, yel].map((m) => { const s = new THREE.Mesh(new THREE.SphereGeometry(TIPR, 8, 6), m); s.position.y = 0.03 + AH + TIPR * 0.7; s.userData.noShadow = true; A.add(s); return s; });
  G.scale.setScalar(scale);
  return { obj: G, tick: (t) => {
    const st = state(t);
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
    const nap = st.mode === 'perch' && st.tau > 0.25 && st.tau < st.D - 0.2, wink = ((t + k * 1.3) % 3.1 + 3.1) % 3.1 < 0.13;
    for (const e of eyes) e.scale.y = nap ? 0.3 : wink ? 0.15 : 1;
    const on = (Math.floor(t * 5 + k) % 2 + 2) % 2 === 0;                            // the game's blink: floor(t * 5 + phase) % 2
    tips[0].visible = on; tips[1].visible = !on;
  } };
}
P3.species.threadbot = { build, walker, TP };
}
