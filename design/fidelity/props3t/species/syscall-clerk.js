// The Syscall Clerk and its alternate, the hooded courier (src/layers/kernel-entry.ts critters; kernel-vfs and kernel-block
// spread them), in 3D. Shared by the three layers: P3Syscall.register(layer, vid, { scale, clerks, courier }).
// Clerk, the sprite kept: a little upright gatekeeper beetle, 7 x 7 px: a wide cyan shell with a brass key-crest (the T:
// a bar three wide on a three-deep shaft), a grey head with two dark eyes on top, two dark feet that shuffle in and out
// nine times a second. Motion: Patrol (a brisk walk at a steady pace) and Perch (it stops, settles, faces the eye).
// Courier, the sprite kept: a robed 6 x 7 hooded figure: magenta hood, purple robe, a pale face window with two ink eyes, a
// white scroll with a red wax seal under the leading arm, one grey foot after the other. Motion: Hop and Perch, mostly
// sitting. (The game's source comments the alternate's motion "padlock": the sprite was a padlock until it was redrawn as
// this courier on 2026-11-27.) Loaded before the layers (build.py loads props3t/species/ first).
{
const K = T3, { THREE, V, box } = K;
const sh = K.shadowed;
const TP = 12;                     // one loop for every route (s)
const RAD = { clerk: 0.42, courier: 0.5 }, HIGH = { clerk: 0.78, courier: 0.83 }; // footprint and height at scale 1 (m)
const DEG = 180 / Math.PI;
const mod = (v, m) => ((v % m) + m) % m;
const smooth = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const wrapDeg = (a) => mod(a + 180, 360) - 180;
const turnTo = (a, b, k) => a + wrapDeg(b - a) * k;
// the walker's face: it turns toward where it goes, but never more than 60 degrees from the eye, so the key stays in sight
const faceYaw = (dx) => (dx >= 0 ? 55 : -55);

/** Patrol and Perch: a closed loop of walks between stops [x, z, rest weight]; y is the floor (0). */
function walk(stops, { phase = 0, speed = 0.75 } = {}) {
  const n = stops.length, legs = [];
  for (let i = 0; i < n; i++) {
    const a = stops[i], b = stops[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (!(Math.abs(b[0] - a[0]) > 0.2)) throw new Error('syscall clerk: a walk needs to go sideways (the face turns on it)');
    legs.push({ a, b, d, D: d / speed, yaw: faceYaw(b[0] - a[0]), dir: Math.sign(b[0] - a[0]) });
  }
  const spare = TP - legs.reduce((s, l) => s + l.D, 0), wsum = stops.reduce((s, x) => s + x[2], 0);
  if (spare < n * 0.7) throw new Error(`syscall clerk: walks take ${(TP - spare).toFixed(2)} s of the ${TP} s loop: no room to perch`);
  let t0 = 0;
  for (const l of legs) { l.t0 = t0; t0 += l.D; l.R = (spare * l.b[2]) / wsum; t0 += l.R; }
  return (t) => {
    const u = mod(t + phase, TP), l = legs.find((x) => u < x.t0 + x.D + x.R) ?? legs[n - 1], tau = u - l.t0;
    if (tau < l.D) {
      const f = tau / l.D, prev = legs[(legs.indexOf(l) + n - 1) % n];
      return { x: l.a[0] + (l.b[0] - l.a[0]) * f, y: 0, z: l.a[1] + (l.b[1] - l.a[1]) * f, yaw: turnTo(0, l.yaw, smooth(0, 0.25, tau)), mode: 'walk', tau, D: l.D, dir: l.dir };
    }
    const r = tau - l.D;
    return { x: l.b[0], y: 0, z: l.b[1], yaw: turnTo(l.yaw, 0, smooth(0, 0.3, r)), mode: 'rest', tau: r, D: l.R, dir: l.dir };
  };
}

/** Hop and Perch: a closed loop of spots [{ at: [x, y, z], rest (weight) }] joined by arced jumps. */
function hop(spots, { phase = 0, dur = 0.8, arc = 0.55 } = {}) {
  const n = spots.length, spare = TP - n * dur, wsum = spots.reduce((s, x) => s + x.rest, 0);
  let t0 = 0;
  const legs = spots.map((a, i) => { const b = spots[(i + 1) % n], R = (spare * a.rest) / wsum, l = { a: a.at, b: b.at, t0, R }; t0 += R + dur; return l; });
  return (t) => {
    const u = mod(t + phase, TP), i = legs.findIndex((x) => u < x.t0 + x.R + dur), l = legs[i < 0 ? n - 1 : i], tau = u - l.t0;
    const [x0, y0, z0] = l.a, [x1, y1, z1] = l.b, dir = Math.sign(x1 - x0) || 1;
    if (tau < l.R) return { x: x0, y: y0, z: z0, yaw: turnTo(faceYaw(x0 - legs[(legs.indexOf(l) + n - 1) % n].a[0]), faceYaw(dir), smooth(l.R - 0.3, l.R, tau)), mode: 'rest', tau, D: l.R, dir };
    const p = (tau - l.R) / dur, up = y1 > y0, down = y1 < y0;
    // up: rise first, then cross (the edge is cleared before the body is over it); down: cross first, then drop
    const f = up ? smooth(0.3, 1, p) : down ? smooth(0, 0.7, p) : p;
    const base = up ? y0 + (y1 - y0) * smooth(0, 0.5, p) : down ? y1 + (y0 - y1) * smooth(0, 0.5, 1 - p) : y0;
    return { x: x0 + (x1 - x0) * f, y: base + 4 * arc * p * (1 - p), z: z0 + (z1 - z0) * f, yaw: faceYaw(dir), mode: 'hop', tau: p * dur, D: dur, dir };
  };
}

// a rounded box front-to-back: a rounded profile (x, y) with bevelled edges, extruded along z; its bottom on y 0
function shell(w, h, d, r, m) {
  const s = new THREE.Shape(), x = w / 2 - r, y0 = r, y1 = h - r, c = Math.min(0.12, x * 0.8);
  s.moveTo(-x + c, y0); s.lineTo(x - c, y0); s.quadraticCurveTo(x, y0, x, y0 + c); s.lineTo(x, y1 - c); s.quadraticCurveTo(x, y1, x - c, y1);
  s.lineTo(-x + c, y1); s.quadraticCurveTo(-x, y1, -x, y1 - c); s.lineTo(-x, y0 + c); s.quadraticCurveTo(-x, y0, -x + c, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 5 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return sh(new THREE.Mesh(g, m));
}
// The courier's coat says which layer it is at work in (owner, 2026-12-28: "painted in a few different colors for the different layers so it
// doesn't look identical"): the sprite's magenta at the system call's desk, signal green on the railway, blue in the block layer's bunkers.
const COATS = {
  'kernel-entry': { hood: '#b074aa', robe: '#8c4f8a', robeD: '#633360' },
  // strong enough that the rooms' own colours keep them green and blue: a quieter coat is drawn grey there
  'kernel-vfs': { hood: '#58c470', robe: '#2e9a48', robeD: '#1c6430' },
  'kernel-block': { hood: '#5a8ff0', robe: '#2d5fd0', robeD: '#1c3c8c' },
};
const mats = (M, coat = COATS['kernel-entry']) => {
  const c = (colour, o = {}) => M('critter', { colour, fill: 0.34, ...o });
  return { cyan: c('#5ba7a9'), cyanD: c('#367e84'), brass: c('#deb95c', { emissive: '#6a5220' }), grey: c('#b3b1aa', { fill: 0.62 }), greyD: c('#595e64'), ink: c('#08090c', { fill: 0 }),
    hood: c(coat.hood), robe: c(coat.robe), robeD: c(coat.robeD), face: c('#efdf91', { fill: 0.45 }), paper: c('#e1ded5', { fill: 0.4 }), seal: c('#bd6251', { fill: 0.45 }) };
};

// ---- the clerk: sprite rows 0-1 head (5 px), 2-5 shell (7 px), 6 feet; 1 px = 0.11 m at scale 1 --------------------------
function clerk({ M }, state, scale) {
  const m = mats(M), G = new THREE.Group(), R = new THREE.Group(); G.add(R);
  // feet: two dark boots, each with a toe toward the eye and a heel behind, under the shell's two ends
  const feet = [-1, 1].map((sx) => {
    const f = new THREE.Group(); R.add(f); f.position.copy(V(sx * 0.27, 0, 0));
    f.add(box(-0.065, 0.065, 0, 0.14, -0.2, -0.04, m.greyD)); f.add(box(-0.065, 0.065, 0, 0.14, 0.04, 0.18, m.greyD));
    f.add(box(-0.075, 0.075, 0, 0.035, -0.24, 0.2, M('critter', { colour: '#1f2227' })));
    return f;
  });
  const B = new THREE.Group(); B.position.y = 0.11; R.add(B);
  const body = shell(0.78, 0.45, 0.54, 0.075, m.cyan); B.add(body);
  B.add(box(-0.012, 0.012, 0.1, 0.452, 0.05, 0.274, m.cyanD));                              // the wing cases' seam down the back
  B.add(box(-0.008, 0.008, 0.447, 0.458, -0.2, 0.27, m.cyanD));
  B.add(box(-0.26, 0.26, 0.035, 0.07, -0.278, -0.262, m.cyanD));                            // the shell's lower lip
  // the key-crest, proud of the face: the bar (3 px wide, row 3) on the shaft (rows 3-5)
  B.add(box(-0.17, 0.17, 0.25, 0.34, -0.3, -0.262, m.brass));
  B.add(box(-0.055, 0.055, 0.06, 0.25, -0.3, -0.262, m.brass));
  // the head: a grey block on the shell, two dark eyes set in its face
  const H = new THREE.Group(); H.position.y = 0.45; B.add(H);
  H.add(shell(0.55, 0.23, 0.38, 0.05, m.grey)); H.children[0].position.copy(V(0, -0.01, -0.03));
  // (K.box bakes its place into the geometry, so a part the tick moves or scales is built about 0 and then placed)
  const eyes = [-1, 1].map((sx) => { const e = box(-0.05, 0.05, -0.048, 0.048, -0.232, -0.214, m.ink); e.position.set(sx * 0.13, 0.108, 0); H.add(e); return e; });
  // two wire antennae off the head's top, each bent once and ending in a bead (owner, 2026-12-22: "just two wires")
  const wires = [-1, 1].map((sx) => {
    const g = new THREE.Group(); g.position.copy(V(sx * 0.13, 0.205, -0.05)); H.add(g);
    const seg = (x0, y0, x1, y1) => { const d = Math.hypot(x1 - x0, y1 - y0), w = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, d + 0.012, 6), m.greyD)); w.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); w.rotation.z = -Math.atan2(x1 - x0, y1 - y0); g.add(w); };
    seg(0, -0.03, sx * 0.03, 0.13); seg(sx * 0.03, 0.13, sx * 0.11, 0.23);
    const bead = sh(new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), m.brass)); bead.position.set(sx * 0.11, 0.235, 0); g.add(bead);
    return { g, sx };
  });
  G.scale.setScalar(scale);
  return { obj: G, tick: (t) => {
    const s = state(t), walking = s.mode === 'walk';
    for (const { g, sx } of wires) { g.rotation.z = walking ? 0.1 * Math.sin(t * 28 + sx) : 0.05 * Math.sin(t * 2.2 + sx * 1.4); g.rotation.x = walking ? 0.16 : 0.05 * Math.sin(t * 1.7 + sx); }
    const leg = walking ? Math.floor(t * 9) % 2 : 0;
    // the sprite's feet step one pixel inward and back, in turn
    feet.forEach((f, i) => { const sx = i === 0 ? -1 : 1, in_ = i === 0 ? leg : 1 - leg; f.position.x = sx * (walking ? 0.27 - 0.06 * in_ : 0.27); f.position.y = walking && in_ ? 0.03 : 0; });
    const settle = walking ? 0 : smooth(0, 0.3, s.tau) * (1 - smooth(s.D - 0.25, s.D, s.tau));
    B.position.y = 0.11 - 0.045 * settle + (walking ? 0.015 * leg : 0);
    B.rotation.z = walking ? (leg ? 0.035 : -0.035) : 0;
    const blink = !walking && mod(s.tau, 1.4) > 1.24;
    for (const e of eyes) e.scale.y = blink ? 0.25 : 1;
  } };
}

// ---- the courier: hood rows 0-1, robe 2-5, face window rows 2-3, scroll at the leading side -----------------------------
function courier({ M }, state, scale, coat) {
  const m = mats(M, coat), G = new THREE.Group(), R = new THREE.Group(); G.add(R);
  const lathe = (pts, mat) => sh(new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 20), mat));
  const feet = [-1, 1].map((sx) => { const f = box(-0.07, 0.07, 0, 0.11, -0.2, 0.08, m.greyD); f.position.x = sx * 0.13; R.add(f); return f; });
  const B = new THREE.Group(); R.add(B);
  // the robe: a bell closed below, and the hood over it with a brim and a little peak (both drawn bottom to top: outward)
  B.add(lathe([[0.001, 0.09], [0.3, 0.09], [0.33, 0.14], [0.29, 0.34], [0.27, 0.56], [0.001, 0.57]], m.robe));
  B.add(lathe([[0.001, 0.535], [0.33, 0.55], [0.3, 0.64], [0.23, 0.72], [0.14, 0.78], [0.07, 0.83], [0.001, 0.84]], m.hood));
  // the face window: a pale curved panel on the front of the robe under the brim, two ink eyes on it
  const face = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.21, 16, 1, true, -0.78, 1.56), m.face)); face.position.y = 0.44; B.add(face);
  for (const s of [-1, 1]) { const a = s * 0.27, e = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.09, 0.03), m.ink); e.position.set(Math.sin(a) * 0.303, 0.455, Math.cos(a) * 0.303); e.rotation.y = a; B.add(e); }
  const sash = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.299, 0.305, 0.036, 20, 1, true), m.robeD)); sash.position.y = 0.305; B.add(sash); // the sash round the robe
  // the scroll under one arm: a sleeve from the robe, the rolled paper, the red wax seal at its outer end
  const S = new THREE.Group(); S.position.y = 0.3; B.add(S);
  S.add(box(0.2, 0.34, -0.04, 0.07, -0.19, -0.05, m.robeD));
  const roll = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.3, 12), m.paper)); roll.rotation.z = Math.PI / 2; roll.position.copy(V(0.38, -0.02, -0.17)); S.add(roll);
  const seal = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.055, 12), m.seal)); seal.rotation.z = Math.PI / 2; seal.position.copy(V(0.555, -0.02, -0.17)); S.add(seal);
  G.scale.setScalar(scale);
  return { obj: G, tick: (t) => {
    const s = state(t), hopping = s.mode === 'hop';
    S.scale.x = s.dir >= 0 ? 1 : -1;                                                          // the scroll leads, as the sprite's
    const tick = Math.floor(t * 8) % 2;
    feet.forEach((f, i) => { f.position.y = (hopping ? 0.03 : 0) + (!hopping && i === tick && mod(t, 3) < 0.75 ? 0.035 : 0); });
    // it sits: the robe sinks onto its hem; a squat before the jump and on landing, stretched in the air
    const land = s.mode === 'rest' ? Math.exp(-s.tau * 9) : 0, crouch = s.mode === 'rest' ? smooth(s.D - 0.25, s.D, s.tau) : 0;
    const sit = s.mode === 'rest' ? smooth(0.2, 0.6, s.tau) * (1 - crouch) : 0;
    B.position.y = -0.07 * sit - 0.05 * (land + crouch);
    B.scale.set(1 + 0.08 * (land + crouch), 1 - 0.09 * (land + crouch) + (hopping ? 0.06 * Math.sin((Math.PI * s.tau) / s.D) : 0), 1 + 0.08 * (land + crouch));
    B.rotation.x = hopping ? 0.18 * Math.sin((Math.PI * s.tau) / s.D) : 0;
  } };
}

/** Define the two species for a layer and seat their routes (one per individual) on the version. */
function register(layer, vid, { scale, clerks, courier: cr, labels }) {
  const suffix = layer === 'kernel-entry' ? '' : '@' + layer;
  const coat = COATS[layer];
  if (!coat) throw new Error(`syscall clerk: the courier has no coat for ${layer}`);
  const ids = { clerk: 'crit-kernel-entry' + suffix, courier: 'crit-kernel-entry-alt' + suffix };
  if (clerks.length !== 3) throw new Error(`syscall clerk: ${layer} needs 3 clerk routes`);
  // no two ever meet: every pair that shares a height, at every 1/40 s of the loop, keeps its footprints apart
  const all = [...clerks.map((f, i) => ['clerk', f, i]), ['courier', cr, 0]];
  for (let i = 0; i < TP * 40; i++) {
    const t = i / 40, p = all.map(([n, f]) => ({ n, s: f(t) }));
    for (let a = 0; a < p.length; a++) for (let b = a + 1; b < p.length; b++) {
      const A = p[a], B = p[b];
      if (Math.abs(A.s.y - B.s.y) > Math.max(HIGH[A.n], HIGH[B.n]) * scale) continue;
      const d = Math.hypot(A.s.x - B.s.x, A.s.z - B.s.z), min = (RAD[A.n] + RAD[B.n]) * scale;
      if (d < min) throw new Error(`syscall clerk: ${layer}: ${A.n} ${a} and ${B.n} ${b} come within ${d.toFixed(2)} m (need ${min.toFixed(2)}) at t ${t.toFixed(2)} s`);
    }
  }
  P3.def(ids.clerk, { layer, name: 'Syscall Clerk', game: 'Syscall Clerk', mount: 'roam', count: 3,
    how: 'The layer’s own critter: a little upright gatekeeper beetle, cyan shell with a brass key-crest on its front, a grey head with two dark eyes and two thin wire antennae; it patrols the floor at a steady trot, its dark feet stepping in and out, and stops to settle and blink.',
    build: ({ M, k }) => clerk({ M }, clerks[k], scale) });
  P3.def(ids.courier, { layer, name: 'Hooded courier', game: 'Dentry Runner', mount: 'roam', count: 1, rare: 3,
    how: 'The rarer critter: a robed courier in a hood, its coat the colour of its layer, with a pale face window, a wax-sealed scroll under one arm; it sits, then hops to its next spot.',
    build: ({ M }) => courier({ M }, cr, scale, coat) });
  const path = (f) => (t) => { const s = f(t); return { at: [s.x, s.y, s.z], yaw: s.yaw }; };
  P3.seat(vid, [
    ...clerks.map((f, k) => ({ id: 'clerk' + k, mount: 'roam', only: [ids.clerk], label: labels.clerks[k], path: path(f) })),
    { id: 'courier', mount: 'roam', only: [ids.courier], label: labels.courier, path: path(cr) },
  ]);
  (window.P3SyscallRoutes ??= {})[vid] = { clerks, courier: cr, scale, RAD, HIGH, TP };
}
window.P3Syscall = { walk, hop, register };
}
