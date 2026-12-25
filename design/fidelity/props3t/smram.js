// SMRAM's props as three.js objects in the buried ship's hold (smram/z3t). The game's own prop types (src/layers/smram.ts, their Field Manual entries), each the same thing as its 2D drawing, built as large as a
// strongbox (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// The hold is one brown from soot to lamplight, so a prop is told by its outline: dark iron with pale edges, and polished brass on the one part that matters. They keep still most of the time: here everything else has
// been stopped. The padlock, which wakes up as the lock that eats its key, is in smram.play.js.
// The shot: eye 1.15 m at x 0, z 0, straight ahead; screen x = 150 + 140 x / z, y = 85 + 140 (1.15 - y) / z. The door is at x -2.9 to -0.7, z 4.13 with its chain; strongboxes with free lids at x 0.95, z 3.0 (0.56 with
// its cloth), x 1.2, z 1.9 (0.4) and x 2.95, z 3.4 (0.55); the glass case's top at x 2.5, z 3.9 (1.49). The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'smram/z3t', PI = Math.PI;
// the scene hands its props its ramps by name; its brass is painted in the band called lock
const furnish = P3.furnish; P3.furnish = (vid, scene, cam, t, kit) => furnish(vid, scene, cam, t, vid === VID ? { ...kit, R: { ...kit.R, lock: kit.R.brass } } : kit);
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const quiet = (o) => { o.traverse((m) => { m.userData.noShadow = true; }); return o; };
const pal = (M) => ({ iron: M('iron', { colour: '#54473a', fill: 0.22 }), ironHi: M('iron', { colour: '#7c6a54', fill: 0.16 }), ironLo: M('iron', { colour: '#2c251c', fill: 0.2 }), edge: M('iron', { colour: '#a8967a', fill: 0.16 }), brass: M('lock', { colour: '#94805f', fill: 0.18, phong: true, shininess: 60, specular: 0x403428 }),
  brassHi: M('lock', { colour: '#d8c8a8', fill: 0.22 }), brassLo: M('lock', { colour: '#7e6a50', fill: 0.22 }), oak: M('wood', { colour: '#6e5a44', fill: 0.22 }), oakHi: M('wood', { colour: '#7c684e', fill: 0.18 }), dark: M('dark', { colour: '#0c0a06', fill: 0 }), paper: M('lock', { colour: '#e8dcc0', fill: 0.26 }), lit: M('lamp', { colour: '#f0e6d2', emissive: '#f0e6d2' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'smram', name, game, mount: 'floor', how, build: (kit) => { const o = build(kit); o.tick?.(0); return o; } }); // posed before it is measured
const rivets = (P, c, xs, ys, z, r = 0.028) => { for (const x of xs) for (const y of ys) P.push(at(ball(r, c.edge), x, y, z)); };

// What was saved: the 2D drawing's heavy steel drawer on a low base, a pull in front, four index plates standing out of its top. One plate comes up a little and goes back.
def('sm-savestate', 'Steel drawer with index plates', 'Save-State Drawer', 'A steel drawer with an index plate for every register. The moment the machine is stopped, each core puts everything it was holding away in here, to pick it up again later.', ({ M }) => {
  const c = pal(M), P = [box(-0.56, 0.56, 0, 0.07, -0.3, 0.3, c.ironLo), box(-0.5, 0.5, 0.07, 0.4, 0.26, 0.29, c.iron), box(-0.5, -0.46, 0.07, 0.4, -0.27, 0.27, c.iron), box(0.46, 0.5, 0.07, 0.4, -0.27, 0.27, c.iron), box(-0.46, 0.46, 0.07, 0.3, -0.25, 0.26, c.dark), box(-0.53, 0.53, 0.07, 0.43, -0.3, -0.25, c.ironHi), box(-0.55, 0.55, 0.4, 0.44, -0.32, -0.24, c.edge)];
  P.push(box(-0.16, 0.16, 0.18, 0.3, -0.31, -0.29, c.ironLo), box(-0.13, 0.13, 0.17, 0.21, -0.37, -0.3, c.brassHi), box(-0.1, 0.1, 0.32, 0.38, -0.31, -0.295, c.paper)); rivets(P, c, [-0.46, 0.46], [0.13, 0.35], -0.3);
  const T = [-0.33, -0.11, 0.11, 0.33].map((x, i) => { const z = -0.12 + i * 0.09, g = group(box(-0.1, 0.1, 0, 0.36, -0.015, 0.015, c.brass), box(-0.1, 0.1, 0.31, 0.37, -0.02, 0.02, c.brassHi), box(-0.06, 0.06, 0.22, 0.25, -0.018, -0.014, c.ironLo)); g.userData.y = 0.24 + (i % 2) * 0.05; at(g, x, g.userData.y, z); P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 4), u = t - n * 4, k = smooth(1.4, 1.9, u) * (1 - smooth(3.0, 3.6, u)); T.forEach((g, i) => { g.position.y = g.userData.y + (mod(n * 3 + 1, 4) === i ? 0.13 * k : 0); }); } };
});

// Going back: the 2D drawing's spring latch, a bolt across a plate and a slanted lever that lets it go. On an iron block, as a ship's hatch has it.
def('sm-rsm', 'Bolt with its release lever', 'RSM Latch', 'A heavy bolt with one lever. There is a single instruction that ends the stop: everything is put back as it was, and the machine goes on without knowing it was ever held.', ({ M }) => {
  const c = pal(M), P = [box(-0.52, 0.52, 0, 0.09, -0.24, 0.24, c.ironLo), box(-0.44, 0.44, 0.09, 0.62, -0.05, 0.16, c.iron), box(-0.47, 0.47, 0.58, 0.64, -0.08, 0.18, c.edge), box(-0.38, -0.22, 0.22, 0.48, -0.17, -0.05, c.ironHi), box(0.04, 0.2, 0.22, 0.48, -0.17, -0.05, c.ironHi), box(0.44, 0.52, 0.09, 0.62, -0.18, 0.16, c.ironHi), box(0.43, 0.45, 0.27, 0.43, -0.16, -0.02, c.dark)]; rivets(P, c, [-0.4, 0.38], [0.15, 0.54], -0.055);
  const bolt = group(at(cylX(0.075, 0.86, c.brassHi, 14), 0, 0, 0), at(cylX(0.1, 0.05, c.brass, 14), -0.44, 0, 0)); at(bolt, 0.02, 0.35, -0.12); const lev = group(rod([0, 0, 0], [0.2, 0.42, 0], 0.028, c.brassHi, 8), at(ball(0.06, c.brassHi), 0.21, 0.44, 0), at(cylZ(0.06, 0.08, c.brass, 12), 0, 0, 0)); at(lev, -0.08, 0.36, -0.22); P.push(bolt, lev);
  return { obj: group(P), tick: (t) => { const u = mod(t, 6), k = smooth(2.2, 3.0, u) * (1 - smooth(4.4, 4.6, u)); bolt.position.x = 0.02 - 0.17 * k; lev.rotation.z = 0.75 * k; } };
});

// The shielded region: the 2D drawing's tall riveted bulkhead, a thick flange on top and at its foot, one dark seam down the middle, shut.
def('sm-tseg', 'Riveted bulkhead', 'TSEG Bulkhead', 'A ship\'s bulkhead, riveted and shut. The top of the memory is fenced off while the machine starts, and from then on nothing outside can read what is behind this.', ({ M }) => {
  const c = pal(M), P = [box(-0.46, 0.46, 0, 0.1, -0.24, 0.24, c.ironLo), box(-0.4, -0.05, 0.1, 1.06, -0.12, 0.12, c.iron), box(0.05, 0.4, 0.1, 1.06, -0.12, 0.12, c.iron), box(-0.05, 0.05, 0.1, 1.06, -0.04, 0.08, c.dark), box(-0.46, 0.46, 1.04, 1.16, -0.2, 0.2, c.ironHi), box(-0.48, 0.48, 1.14, 1.18, -0.22, 0.22, c.edge)];
  for (const s of [-1, 1]) { P.push(box(s * 0.225 - 0.13, s * 0.225 + 0.13, 0.2, 0.96, -0.14, -0.12, c.ironHi), box(s * 0.225 - 0.09, s * 0.225 + 0.09, 0.25, 0.91, -0.145, -0.135, c.iron)); rivets(P, c, [s * 0.375, s * 0.075], [0.16, 0.32, 0.48, 0.64, 0.8, 0.96], -0.125, 0.022); } P.push(box(-0.13, 0.13, 0.52, 0.62, -0.19, -0.12, c.brassHi), box(-0.1, 0.1, 0.545, 0.595, -0.2, -0.19, c.brassLo)); // the bar across the seam
  return group(P);
});

// Where it all begins: the 2D drawing's surveyor's dial on a stubby tripod, one bright needle. The needle swings, and comes to rest somewhere else: the base can be moved.
def('sm-smbase', 'Compass on a tripod', 'SMBASE Compass', 'A ship\'s compass on three legs. Its needle points to where this hidden room begins in memory; each core has its own, and the first thing done with it is to move it.', ({ M }) => {
  const c = pal(M), P = [], Y = 0.78; for (const a of [PI / 2, PI / 2 + 2.1, PI / 2 - 2.1]) P.push(rod([Math.cos(a) * 0.36, 0, -Math.sin(a) * 0.3], [Math.cos(a) * 0.07, 0.6, -Math.sin(a) * 0.07], 0.035, c.oakHi, 8), at(cylY(0.05, 0.05, c.brassLo, 10), Math.cos(a) * 0.36, 0.025, -Math.sin(a) * 0.3)); P.push(at(cylY(0.13, 0.08, c.brassLo, 16), 0, 0.6, 0), at(cylY(0.05, 0.12, c.brass, 12), 0, 0.68, 0));
  const D = group(at(cylZ(0.36, 0.12, c.brass, 28), 0, 0, 0), at(cylZ(0.3, 0.02, c.ironLo, 28), 0, 0, -0.07)); for (let k = 0; k < 8; k++) { const a = k * PI / 4, l = k % 2 ? 0.03 : 0.055; const m = box(-0.014, 0.014, 0.28 - l, 0.28, -0.09, -0.08, c.brassHi), g = group(m); g.rotation.z = a; D.add(g); }
  const n = group(flat([[-0.035, 0], [0, 0.24], [0.035, 0]], -0.012, 0, c.lit), flat([[-0.035, 0], [0, -0.17], [0.035, 0]], -0.012, 0, c.brassLo), at(cylZ(0.035, 0.05, c.brassHi, 12), 0, 0, 0)); at(n, 0, 0, -0.1); D.add(n); D.rotation.x = 0.45; at(D, 0, Y + 0.26, 0); P.push(D);
  const WAY = [-0.7, 0.9, 2.3, 0.2]; return { obj: group(P), tick: (t) => { const i = Math.floor(t / 5), u = t - i * 5, a = WAY[mod(i, 4)], b = WAY[mod(i + 1, 4)], k = smooth(3.2, 4, u); n.rotation.z = a + (b - a) * k + (u < 1.6 ? 0.25 * Math.exp(-u * 2.2) * Math.sin(u * 9) : 0); } };
});

// The one that cannot be refused: the 2D drawing's alarm bell, a round dome over its striker. Mounted on a post, its dome to the eye.
def('sm-smi-bell', 'Alarm bell on a post', 'SMI# Klaxon', 'An alarm bell on an iron post. When it rings, every core stops where it stands and comes in here; no program can put it off, or even hear it.', ({ M }) => {
  const c = pal(M), Y = 0.84, P = [box(-0.32, 0.32, 0, 0.09, -0.26, 0.26, c.ironLo), box(-0.07, 0.07, 0.09, 0.62, -0.02, 0.12, c.iron), box(-0.26, 0.26, 0.44, 1.22, 0.02, 0.12, c.oak), box(-0.29, 0.29, 1.18, 1.24, 0.0, 0.14, c.edge)];
  const dome = lathe([[0.34, 0], [0.35, 0.03], [0.32, 0.1], [0.24, 0.18], [0.12, 0.225], [0, 0.235]], M('iron', { colour: '#4a3c2c', fill: 0.12, phong: true, shininess: 40, specular: 0x584832 }), 26); dome.rotation.x = -PI / 2; const B = group(dome, at(new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.028, 8, 30), c.brass), 0, 0, -0.03), at(cylZ(0.055, 0.05, c.brassHi, 12), 0, 0, -0.24)); at(B, 0, Y, 0); P.push(B);
  const h = group(rod([0, 0, 0], [0.16, 0.0, 0], 0.02, c.edge, 6), at(ball(0.055, c.edge), 0.17, 0, 0)); at(h, 0.02, Y - 0.38, -0.06); P.push(h, box(-0.09, 0.06, Y - 0.44, Y - 0.33, -0.08, 0.02, c.ironHi)); const lamp = quiet(at(ball(0.05, c.lit), 0, 1.29, 0.06)), off = at(ball(0.048, c.brassLo), 0, 1.29, 0.06); P.push(lamp, off);
  return { obj: group(P), tick: (t) => { const u = mod(t, 7), on = u > 3 && u < 4.6; h.rotation.z = on ? 0.5 + 0.35 * Math.sin(t * 38) : 0.15; B.rotation.z = on ? 0.03 * Math.sin(t * 38) : 0; lamp.visible = on; off.visible = !on; } };
});

// Left open by mistake: the 2D drawing's key switch, a plate with a slot and a key standing in it. The key turns, and turns back.
def('sm-dopen', 'Key switch on a post', 'D_OPEN Keyway', 'A switch with its key still in it. While the machine starts, one bit lets everybody into this room; it has to be turned back and locked before anything else runs.', ({ M }) => {
  const c = pal(M), Y = 0.74, P = [box(-0.3, 0.3, 0, 0.09, -0.24, 0.24, c.ironLo), box(-0.08, 0.08, 0.09, 0.5, -0.04, 0.12, c.iron), box(-0.27, 0.27, 0.4, 1.1, -0.06, 0.12, c.iron), box(-0.3, 0.3, 1.06, 1.12, -0.08, 0.14, c.edge), box(-0.22, 0.22, 0.45, 1.02, -0.08, -0.06, c.ironLo), at(cylZ(0.15, 0.05, c.brassLo, 22), 0, Y, -0.1), box(-0.025, 0.025, Y - 0.1, Y + 0.1, -0.135, -0.12, c.dark)]; rivets(P, c, [-0.18, 0.18], [0.5, 0.97], -0.085, 0.022);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.034, 8, 20), c.brassHi); const key = group(box(-0.022, 0.022, -0.05, 0.05, -0.2, 0, c.brassHi), at(ring, 0, 0, -0.3), box(-0.03, 0.03, -0.05, 0.05, -0.22, -0.18, c.brassHi)); ring.scale.set(0.72, 1.15, 1); at(key, 0, Y, -0.12); P.push(key);
  return { obj: group(P), tick: (t) => { const u = mod(t, 6.5), k = smooth(1.8, 2.3, u) * (1 - smooth(4.4, 4.9, u)); key.rotation.z = -PI / 2 * k; } };
});

// The one who answers: the 2D drawing's dispatch console on four legs, a tilted board, one lit window. Its plugs hang ready.
def('sm-handler', 'Dispatch desk', 'SMI Dispatch Desk', 'A dispatcher\'s desk with one lit window. Whatever set off the alarm is dealt with here: a fan that must speed up, a key press from an old keyboard; then everybody is let go again.', ({ M }) => {
  const c = pal(M), P = []; for (const x of [-0.4, 0.4]) for (const z of [-0.2, 0.2]) P.push(box(x - 0.03, x + 0.03, 0, 0.44, z - 0.03, z + 0.03, c.ironHi)); P.push(box(-0.4, 0.4, 0.14, 0.17, -0.02, 0.02, c.iron), box(-0.47, 0.47, 0.42, 0.49, -0.27, 0.25, c.oakHi), box(-0.44, 0.44, 0.49, 0.92, 0.06, 0.24, c.iron));
  const B = group(box(-0.44, 0.44, 0, 0.46, -0.03, 0.03, c.ironHi), box(-0.4, 0.4, 0.04, 0.42, -0.04, -0.03, c.ironLo), quiet(box(-0.13, 0.13, 0.12, 0.34, -0.055, -0.04, c.lit)), box(-0.015, 0.015, 0.12, 0.34, -0.06, -0.05, c.ironLo)); for (const x of [-0.31, -0.22, 0.22, 0.31]) for (const y of [0.13, 0.23, 0.33]) B.add(at(cylZ(0.024, 0.02, c.brassHi, 8), x, y, -0.045)); B.rotation.x = 0.3; at(B, 0, 0.5, -0.05); P.push(B, box(-0.47, 0.47, 0.9, 0.95, 0.02, 0.27, c.edge));
  P.push(box(0.14, 0.38, 0.49, 0.53, -0.2, -0.1, c.paper), at(cylY(0.04, 0.09, c.brass, 12), -0.3, 0.535, -0.17)); const plug = group(at(cylZ(0.03, 0.07, c.edge, 10), 0, 0, 0)); P.push(plug); const spots = [[-0.31, 0.33], [0.22, 0.23], [-0.22, 0.13], [0.31, 0.33]];
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 2.6), u = t - n * 2.6, a = spots[mod(n, 4)], b = spots[mod(n + 1, 4)], k = smooth(1.9, 2.5, u), x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k; at(plug, x, 0.5 + y * Math.cos(0.3), -0.05 + y * Math.sin(0.3) - 0.085 - 0.08 * Math.sin(PI * k)); plug.rotation.x = 0.3; } };
});

// The door nobody has the key to: the 2D layer's round door with its four-spoked wheel, on a safe that stands by itself. The wheel is tried a quarter turn, and gives nothing.
def('sm-vaultdoor', 'Safe with a round door', 'TSEG Vault Door', 'A safe with a round door and a wheel. The system can try it as often as it likes: once the room is locked, not even the most powerful program is let in, until the machine is switched off.', ({ M }) => {
  const c = pal(M), Y = 0.56, P = [box(-0.47, 0.47, 0.06, 1.04, -0.2, 0.3, c.iron), box(-0.5, 0.5, 1.02, 1.09, -0.24, 0.33, c.edge), box(-0.5, 0.5, 0, 0.08, -0.24, 0.33, c.ironLo), at(cylZ(0.4, 0.08, c.ironHi, 30), 0, Y, -0.22), at(cylZ(0.33, 0.06, c.ironLo, 30), 0, Y, -0.26), box(-0.47, -0.38, Y - 0.24, Y - 0.12, -0.29, -0.2, c.ironHi), box(-0.47, -0.38, Y + 0.12, Y + 0.24, -0.29, -0.2, c.ironHi)];
  for (let k = 0; k < 8; k++) { const a = PI / 8 + k * PI / 4; P.push(at(ball(0.026, c.edge), Math.cos(a) * 0.365, Y + Math.sin(a) * 0.365, -0.265)); } const w = group(at(cylZ(0.075, 0.1, c.brassHi, 14), 0, 0, 0)); for (let k = 0; k < 4; k++) { const a = k * PI / 2; w.add(rod([0, 0, 0], [Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0], 0.03, c.brassHi, 8), at(ball(0.05, c.brassHi), Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0)); } at(w, 0, Y, -0.34); P.push(w);
  return { obj: group(P), tick: (t) => { const u = mod(t, 7); w.rotation.z = -0.35 * (smooth(2, 2.5, u) - smooth(2.7, 2.85, u)) - 0.35 * (smooth(3.2, 3.6, u) - smooth(3.8, 3.95, u)); } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order: two on the floor by the iron door, a low one on the cloth of the middle strongbox (the nameboard hangs behind it), a small one on the far box.
const LOW = ['sm-savestate', 'sm-rsm'], TALL = ['sm-tseg', 'sm-handler', 'sm-vaultdoor', 'sm-smbase', 'sm-smi-bell', 'sm-dopen'], SMALL = ['sm-smbase', 'sm-smi-bell', 'sm-dopen'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'box', mount: 'floor', at: [0.95, 0.56, 3.0], yaw: 14, scale: 0.6, label: 'on the cloth over a strongbox', only: LOW },
  { id: 'far-box', mount: 'floor', at: [2.93, 0.55, 3.38], yaw: -16, scale: 0.62, label: 'on the far strongbox', only: SMALL },
  { id: 'door-left', mount: 'floor', at: [-2.4, 0.01, 3.55], yaw: 14, scale: 0.8, label: 'by the iron door, left', only: TALL },
  { id: 'door-right', mount: 'floor', at: [-0.98, 0.01, 3.55], yaw: 8, scale: 0.8, label: 'by the iron door, right', only: TALL },
  { id: 'near', mount: 'floor', at: [-0.95, 0.02, 2.7], yaw: 10, label: 'on the floor, left of the middle', mix: false, prefer: [...LOW, ...TALL] }, // seen alone only
];
}
