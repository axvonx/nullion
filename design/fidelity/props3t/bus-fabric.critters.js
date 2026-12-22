// Bus fabric's critters in 3D: the game's Bus Flit (src/layers/bus-fabric.ts critters; Field Manual crit-bus-fabric,
// which stands for a PCIe Transaction Layer Packet). The sprite, kept: a 6 x 6 magenta body whose leading half is white,
// two dark eyes on that white half, a short 2 x 2 trailing fin at mid height. The sprite has no feet; here it runs on
// four stubby dark legs, so it scuttles on the walkway instead of hovering. The motion, kept: Scuttle (a fast, even run
// to and fro with a quick about-turn) and Zip (a dart that stops dead, then a pause). The game has four out at once:
// two scuttle and two zip, each on its own strip of the grating walkway in bus-fabric/d3t (the props page, no props).
{
const K = T3, { THREE, V, box } = K;
const sh = K.shadowed, L = 'bus-fabric', VID = 'bus-fabric/d3t';
const TP = 12;                   // one loop (s)
const DEG = Math.PI / 180;
// size (metres): body 0.34 wide, 0.34 high, 0.44 long on 0.09 legs; 0.43 high overall, 0.58 with the fin. "Logically
// larger" than a packet: about 14 px long at the far strip, 20 px at the near one.
const BW = 0.34, BH = 0.34, BD = 0.44, LEG = 0.09, HALF_LEN = 0.36, HALF_W = 0.19;
// ---- routes: four strips of the walkway (grating, y 0), at four depths, scene coords ------------------------------------
// scuttle: [z, x0, x1, periods per loop, phase 0..1]; zip: [z, [x stops], phase s] walked there and back
const SCUTTLE = [[3.45, -2.7, -0.75, 2, 0.0], [5.0, -0.7, 1.6, 2, 0.0]];
const ZIP = [[4.2, [1.6, 2.4, 3.2, 3.9], 0.0], [5.55, [2.3, 3.0, 3.8, 4.6], 2.0]];
const ang = (dx) => (dx >= 0 ? 90 : -90);          // yaw that runs along +x / -x (0 faces the eye)
function scuttle([z, x0, x1, n, ph], t) {
  const u = (2 * Math.PI * (n * t)) / TP + 2 * Math.PI * ph, a = (x1 - x0) / 2;
  const x = (x0 + x1) / 2 + a * (2 / Math.PI) * Math.asin(0.985 * Math.sin(u));  // an even pace, slowing only to turn
  return { x, z, yaw: 90 * Math.tanh(7 * Math.cos(u)), speed: 1, dash: true };  // turns through the eye
}
const TA = 0.12, VMAX = 2.0, TURN = 0.2;
function zipTimeline([z, xs, ph]) {
  const path = [...xs, ...xs.slice(1, -1).reverse()], n = path.length, legs = [];
  for (let i = 0; i < n; i++) {
    const a = path[i], b = path[(i + 1) % n], d = Math.abs(b - a);
    legs.push({ a, b, d, D: d / VMAX + TA, yaw: ang(b - a) });
  }
  const rest = (TP - legs.reduce((s, l) => s + l.D, 0)) / n;
  if (rest < 0.3) throw new Error(`bus-fabric critters: a zip route's darts leave ${rest.toFixed(2)} s to pause`);
  let t0 = 0;
  for (let i = 0; i < n; i++) { const l = legs[i]; l.t0 = t0; l.R = rest; l.next = legs[(i + 1) % n]; t0 += l.D + rest; }
  return { z, ph, legs };
}
const ZT = ZIP.map(zipTimeline);
function zip(r, t) {
  const u = (((t + r.ph) % TP) + TP) % TP, l = r.legs.find((x) => u < x.t0 + x.D + x.R) ?? r.legs[r.legs.length - 1], tau = u - l.t0, v = l.d / (l.D - TA);
  if (tau < l.D) {
    const s = tau < TA ? (0.5 * v * tau * tau) / TA : tau < l.D - TA ? 0.5 * v * TA + v * (tau - TA) : l.d - (0.5 * v * (l.D - tau) ** 2) / TA;
    return { x: l.a + (l.b - l.a) * (s / l.d), z: r.z, yaw: l.yaw, speed: Math.min(1, tau / TA, (l.D - tau) / TA), dash: true, tau };
  }
  const w = Math.min(1, Math.max(0, (tau - l.D - (l.R - TURN)) / TURN)), e = w * w * (3 - 2 * w);
  return { x: l.b, z: r.z, yaw: l.yaw + (l.next.yaw - l.yaw) * e, speed: 0, dash: false, tau: tau - l.D };
}
const STATE = [(t) => scuttle(SCUTTLE[0], t), (t) => zip(ZT[0], t), (t) => scuttle(SCUTTLE[1], t), (t) => zip(ZT[1], t)];

// ---- the clearance check: the walkway, the gutter's edge, the frame, and each other ----------------------------------------
// The d3t camera: a point (x, y, z) lands at sx = 125 + 135 x / z, sy = 104 + 135 (1.5 - y) / z. The gutter opens at z 6.
for (let i = 0; i < 960; i++) {
  const t = (i / 960) * TP, p = STATE.map((f) => f(t));
  // each flit's footprint on the floor, turned with its yaw (90 = along x)
  const e = p.map((a) => { const c = Math.abs(Math.cos(a.yaw * DEG)), s = Math.abs(Math.sin(a.yaw * DEG)); return { hx: s * HALF_LEN + c * HALF_W, hz: c * HALF_LEN + s * HALF_W }; });
  p.forEach((a, k) => {
    const fail = (m) => { throw new Error(`bus-fabric critters: flit ${k} ${m} at t ${t.toFixed(2)} s (x ${a.x.toFixed(2)}, z ${a.z.toFixed(2)})`); };
    if (a.z + e[k].hz > 6.0 || a.z - e[k].hz < 3.0) fail('leaves the walkway');
    const sx = 125 + (135 * a.x) / a.z, sy = 104 + (135 * 1.5) / a.z;
    if (sx < 10 || sx > 290 || sy > 168) fail(`leaves the frame (${sx.toFixed(0)}, ${sy.toFixed(0)})`);
    for (let j = k + 1; j < 4; j++) if (Math.abs(a.z - p[j].z) < e[k].hz + e[j].hz + 0.03 && Math.abs(a.x - p[j].x) < e[k].hx + e[j].hx + 0.03) fail(`meets flit ${j}`);
  });
}

// ---- the flit: built facing the eye (scene -z is forward) --------------------------------------------------------------
function shell(w, h, d, r, m, z) {
  const s = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = r, y1 = h - r;
  s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.lineTo(x0, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  const me = sh(new THREE.Mesh(g, m)); me.position.copy(V(0, 0, z)); return me;
}
P3.def('crit-bus-fabric', { layer: L, name: 'Bus Flit', game: 'Bus Flit', mount: 'roam', count: 4,
  how: 'A small magenta packet on four legs with a white leading half, two dark eyes on each side of it and a stubby fin trailing behind: two of them run the grating to and fro without stopping, two dart and stop dead: PCIe packets crossing the bus.',
  build: ({ M, k }) => {
    const mag = M('critter', { colour: '#ff55ff' }), white = M('critter', { colour: '#ffffff' }), ink = M('critter', { colour: '#05070d', fill: 0 }), leg = M('critter', { colour: '#8f538a' });
    const G = new THREE.Group();
    // legs: four stubs, swung from the top; a diagonal pair at a time
    const legs = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const lg = new THREE.Group(); lg.position.copy(V(sx * 0.11, LEG, sz * 0.13)); G.add(lg);
      lg.add(box(-0.035, 0.035, -LEG, 0.03, -0.03, 0.03, leg));
      lg.add(box(-0.04, 0.04, -LEG, -LEG + 0.025, -0.055, 0.035, ink));
      legs.push([lg, sx * sz]);
    }
    const B = new THREE.Group(); B.position.y = LEG; G.add(B);
    // body: the rear half magenta, the front half white (a hair larger, so their overlap cannot fight)
    B.add(shell(BW, BH, BD / 2 + 0.04, 0.05, mag, BD / 4 - 0.02));
    B.add(shell(BW + 0.012, BH + 0.008, BD / 2 + 0.01, 0.05, white, -BD / 4 + 0.005));
    // two eyes on each flank of the white half (the sprite's two), set in the flat of the side
    for (const s of [-1, 1]) for (const z of [-0.15, -0.055]) B.add(box(s > 0 ? BW / 2 - 0.01 : -BW / 2 - 0.018, s > 0 ? BW / 2 + 0.018 : -BW / 2 + 0.01, BH * 0.52, BH * 0.72, z - 0.028, z + 0.028, ink));
    // the fin: a short swept blade off the back at mid height, its root inside the body
    const fs = new THREE.Shape(); fs.moveTo(0, -0.07); fs.lineTo(0, 0.07); fs.lineTo(0.17, 0.11); fs.lineTo(0.15, 0.02); fs.lineTo(0, -0.07);
    const fg = new THREE.ExtrudeGeometry(fs, { depth: 0.05, bevelEnabled: false }); fg.translate(0, 0, -0.025); fg.rotateY(Math.PI / 2); // shape x runs back
    const fin = sh(new THREE.Mesh(fg, mag)); fin.position.copy(V(0, BH * 0.5, BD / 2 - 0.04)); B.add(fin);
    return { obj: G, tick: (t) => {
      const st = STATE[k](t), run = st.dash ? st.speed : 0;
      for (const [lg, grp] of legs) lg.rotation.x = 0.45 * run * grp * Math.sin((2 * Math.PI * 60 * t) / TP);
      B.position.y = LEG + 0.012 * run * Math.abs(Math.sin((2 * Math.PI * 60 * t) / TP));
      B.rotation.x = st.dash ? 0.06 * run : -0.09 * Math.exp(-(st.tau ?? 0) * 7) * Math.cos((st.tau ?? 0) * 20); // the dead stop's wobble
    } };
  } });

const LABEL = ['the near walkway, on the left', 'the walkway right of the lane, darting', 'the middle walkway, across the lane\u2019s left side', 'the far walkway by the gutter, darting'];
P3.seat(VID, STATE.map((f, k) => ({ id: 'flit' + k, mount: 'roam', only: ['crit-bus-fabric'], label: LABEL[k], path: (t) => { const s = f(t); return { at: [s.x, 0, s.z], yaw: s.yaw }; } })));
}
