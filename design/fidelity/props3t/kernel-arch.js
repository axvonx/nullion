// The interrupt room's props as three.js objects on the signal gantry's floor (kernel-arch/z5-3t). The game's own prop types (src/layers/kernel-arch.ts, their Field Manual entries), each the same thing as its 2D drawing,
// built as large as railway furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// An old signal works' things: grey steel, cream enamel, brass, with the three lenses' colours only where something is lit. The room's walls are dark red, so no prop is mostly red.
// The shot: eye 2.2 m at x -2, z -4; screen x = 140 + 96 (x + 2) / (z + 4), y = 92 + 96 (2.2 - y) / (z + 4). The gantry's posts at x -9.2 and 4.6, z 4.6; the brick piers at x -11.5 and 5.6, z 0.7 to 1.4;
// a wet patch x -8.5 to 1.5, z 0.6 to 3.4; drums at x -8.4, z 3 and 4.6, z 3.4. The cursor's lane (x 128 to 172) is x -2.7 to 0 at z 2.
{
const K = T3, { THREE, box, V } = K, VID = 'kernel-arch/z5-3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const ring = (r, q, m, arc = 2 * PI) => new THREE.Mesh(new THREE.TorusGeometry(r, q, 8, 26, arc), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ steel: M('steel', { colour: '#8c929a', fill: 0.3 }), steelHi: M('critter', { colour: '#a4a8ae', fill: 0.26 }), steelLo: M('steel', { colour: '#4e535b', fill: 0.3 }), ink: M('steel', { colour: '#1c1e24', fill: 0.3 }),
  cream: M('critter', { colour: '#cfc6ae', fill: 0.26 }), brass: M('brass', { colour: '#c8923e', fill: 0.3 }), brassLo: M('brass', { colour: '#7e5a24', fill: 0.3 }), red: M('critter', { colour: '#b84438', fill: 0.3 }), redLo: M('signal', { colour: '#6e2820', fill: 0.3 }),
  litR: M('lensR', { colour: '#ff9078', emissive: '#d04834' }), litA: M('lensA', { colour: '#ffd860', emissive: '#c89430' }), litG: M('lensG', { colour: '#98f088', emissive: '#48a848' }), offA: M('paint', { colour: '#5a4018', fill: 0.3 }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'kernel-arch', name, game, mount: 'floor', how, build });

// The interrupt controller's bank: the 2D drawing's console, hooded lamps along its top, rows of tiles; one tile after another lights, and the lamp over its column with it.
def('ka-apicbank', 'Board of call tiles', 'Vector Annunciator', 'A steel board of small tiles, one for every thing that may call the processor: keyboard, disk, network, clock. When one of them wants attention its tile lights up, and somebody goes to see.', ({ M }) => {
  const c = pal(M), P = [box(-1.12, 1.12, 0.62, 1.98, -0.12, 0.22, c.steel), box(-1.18, 1.18, 1.96, 2.06, -0.18, 0.26, c.steelHi), box(-1.18, 1.18, 0.55, 0.65, -0.18, 0.26, c.steelHi), box(-1.02, 1.02, 0.72, 1.88, -0.14, -0.12, c.ink)];
  for (const s of [-1, 1]) P.push(box(s * 0.94 - 0.09, s * 0.94 + 0.09, 0, 0.58, -0.05, 0.15, c.steelLo), box(s * 0.94 - 0.14, s * 0.94 + 0.14, 0, 0.08, -0.36, 0.44, c.steelLo));
  const X = [-0.8, -0.4, 0, 0.4, 0.8], Y = [1.68, 1.3, 0.92], lit = [], top = [];
  X.forEach((x) => { P.push(box(x - 0.15, x + 0.15, 2.05, 2.12, -0.12, 0.16, c.steelLo), at(cylY(0.09, 0.14, c.offA, 14), x, 2.18, 0.02), box(x - 0.14, x + 0.14, 2.27, 2.31, -0.16, 0.18, c.steelHi)); const b = at(cylY(0.1, 0.14, c.litA, 14), x, 2.18, 0.02); top.push(b); P.push(b);
    Y.forEach((y, j) => { P.push(box(x - 0.17, x + 0.17, y - 0.15, y + 0.15, -0.17, -0.14, c.cream), box(x - 0.1, x + 0.1, y - 0.08, y - 0.04, -0.18, -0.17, c.ink)); const l = box(x - 0.17, x + 0.17, y - 0.15, y + 0.15, -0.19, -0.165, (j + X.indexOf(x)) % 2 ? c.litR : c.litA); lit.push(l); P.push(l); }); });
  const RUN = [7, 3, 11, 1, 13, 5, 9]; return { obj: group(P), tick: (t) => { const u = mod(t / 1.6, RUN.length), n = RUN[Math.floor(u)], on = u % 1 < 0.72; lit.forEach((l, i) => { l.visible = on && i === n; }); top.forEach((l, i) => { l.visible = on && i === Math.floor(n / 3); }); } };
});

// Read-copy-update: the 2D drawing's points lever on a riveted plate, a red grip, two short rails that part. The lever waits a long while before it goes over: nobody may still be on the old track.
def('ka-rcu', 'Points lever and two rails', 'Grace-Period Switch', 'A railway lever by two short rails. The new track is laid beside the old one, and the lever goes over at once; the old one is taken up only when the last who was still on it has left.', ({ M }) => {
  const c = pal(M), P = [box(-1.2, 1.2, 0, 0.1, -0.62, 0.62, c.steelLo)]; for (const x of [-1.08, 1.08]) for (const z of [-0.5, 0.5]) P.push(at(cylY(0.06, 0.05, c.steelHi, 8), x, 0.12, z));
  for (let k = 0; k < 4; k++) P.push(box(-0.02 + k * 0.3, 0.14 + k * 0.3, 0.1, 0.16, -0.5, 0.56, c.brassLo)); // sleepers
  P.push(rod([-0.05, 0.22, -0.36], [1.14, 0.22, -0.36], 0.05, c.steelHi, 6), rod([-0.05, 0.22, 0.02], [1.14, 0.22, 0.44], 0.05, c.steelHi, 6)); const tongue = at(group(rod([0, 0, 0], [0.72, 0, 0], 0.04, c.cream, 6)), 0.02, 0.24, -0.2); P.push(tongue);
  P.push(box(-0.98, -0.34, 0.1, 0.5, -0.24, 0.24, c.steel), at(cylZ(0.34, 0.12, c.steelLo, 22), -0.66, 0.5, -0.12), at(cylZ(0.34, 0.12, c.steelLo, 22), -0.66, 0.5, 0.12), at(cylZ(0.08, 0.42, c.brass, 12), -0.66, 0.5, 0)); // the quadrant
  const arm = group(box(-0.055, 0.055, 0, 1.3, -0.035, 0.035, c.steelHi), box(-0.11, 0.11, 1.24, 1.72, -0.07, 0.07, c.red), box(-0.12, 0.12, 1.2, 1.26, -0.08, 0.08, c.brass), rod([0.1, 1.02, 0], [0.17, 1.44, 0], 0.03, c.brass, 6), at(ball(0.13, c.red), 0, 1.74, 0)); P.push(at(arm, -0.66, 0.5, 0));
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), k = smooth(3.2, 3.8, u) * (1 - smooth(8.2, 8.8, u)); arm.rotation.z = 0.5 - 0.95 * k; tongue.rotation.y = -0.34 * k; } };
});

// The memory barrier: the 2D drawing's crossing gate, a hinge post with a lantern, a striped arm, a forked post that catches it.
def('ka-fence', 'Crossing gate', 'Memory Barrier', 'A crossing gate with a striped arm. A processor shuffles its reads and writes to save time; at the gate that ends: all that came before must be through before anything behind it may go.', ({ M }) => {
  const c = pal(M), P = [box(-1.3, 1.3, 0, 0.07, -0.34, 0.34, c.steelLo), box(-1.26, -0.92, 0.07, 1.26, -0.16, 0.2, c.steel), box(-1.3, -0.88, 1.24, 1.34, -0.2, 0.24, c.steelHi), box(1.0, 1.2, 0.07, 0.74, -0.09, 0.09, c.steel), box(0.98, 1.05, 0.72, 1.06, -0.09, 0.09, c.steelHi), box(1.15, 1.22, 0.72, 1.06, -0.09, 0.09, c.steelHi), box(0.98, 1.22, 0.7, 0.77, -0.1, 0.1, c.steelHi)];
  P.push(at(cylY(0.13, 0.06, c.brass, 14), -1.09, 1.37, 0.02), at(cylY(0.17, 0.06, c.brass, 14, 0.06), -1.09, 1.74, 0.02), at(cylY(0.13, 0.3, c.offA, 14), -1.09, 1.55, 0.02)); const lamp = at(cylY(0.14, 0.3, c.litR, 14), -1.09, 1.55, 0.02); P.push(lamp);
  const arm = new THREE.Group(); for (let k = 0; k < 8; k++) arm.add(box(0.12 + k * 0.27, 0.12 + (k + 1) * 0.27, -0.1, 0.1, -0.06, 0.06, k % 2 ? c.red : c.cream)); arm.add(box(-0.5, 0.12, -0.14, 0.14, -0.08, 0.08, c.steelLo), at(cylZ(0.12, 0.2, c.brass, 16), 0, 0, 0)); P.push(at(arm, -1.09, 0.93, -0.26));
  P[4].position.z += 0; for (const m of P.slice(4, 7)) m.position.z = 0.26; // the fork stands in the arm's own plane
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), k = smooth(5.2, 6.4, u) * (1 - smooth(8, 8.8, u)); arm.rotation.z = 1.05 * k; lamp.visible = k < 0.02 || mod(t, 0.7) < 0.4; } };
});

// The inter-processor interrupt: the 2D drawing's telegraph key on a dark plinth with two binding posts. It taps twice, and a small spark jumps at the contact.
def('ka-ipi', 'Telegraph key', 'Core Telegraph', 'A telegraph key on a stone plinth. One processor taps, and another drops what it was doing and listens: that is how the cores of one machine call each other.', ({ M }) => {
  const c = pal(M), P = [box(-1.1, 1.1, 0, 0.1, -0.52, 0.52, c.steelLo), box(-1.0, 1.0, 0.1, 0.36, -0.44, 0.44, c.steel), box(-1.05, 1.05, 0.34, 0.42, -0.48, 0.48, c.steelHi)];
  for (const s of [-1, 1]) P.push(box(-0.2, 0.14, 0.42, 1.2, s * 0.3 - 0.06, s * 0.3 + 0.06, c.brass)); P.push(at(cylZ(0.07, 0.76, c.steelHi, 10), -0.03, 1.06, 0)); // the yoke
  for (const z of [-0.3, 0.3]) P.push(at(cylY(0.13, 0.12, c.brassLo, 12), -0.84, 0.48, z), at(cylY(0.065, 0.36, c.brass, 10), -0.84, 0.7, z), at(cylY(0.14, 0.12, c.brass, 12), -0.84, 0.9, z)); // binding posts
  const beam = group(box(-0.9, 0.9, -0.08, 0.08, -0.12, 0.12, c.brass), at(cylY(0.055, 0.34, c.steelHi, 8), 0.4, -0.16, 0), at(cylY(0.07, 0.24, c.steelHi, 8), 0.72, 0.18, 0), at(cylY(0.34, 0.12, c.ink, 22, 0.28), 0.72, 0.34, 0), at(cylY(0.27, 0.1, c.cream, 22, 0.2), 0.72, 0.44, 0), at(cylY(0.09, 0.2, c.steelHi, 10), -0.64, 0.08, 0)); P.push(at(beam, -0.03, 1.06, 0)); P.push(at(cylY(0.11, 0.18, c.brassLo, 12), 0.37, 0.5, 0));
  const S = flat([[0, 0.26], [0.06, 0.06], [0.26, 0], [0.06, -0.06], [0, -0.26], [-0.06, -0.06], [-0.26, 0], [-0.06, 0.06]], -0.02, 0.02, c.litA); P.push(at(S, 0.4, 0.66, -0.4));
  return { obj: group(P), tick: (t) => { const u = mod(t, 4), d = (a) => smooth(a, a + 0.1, u) * (1 - smooth(a + 0.24, a + 0.4, u)), k = Math.max(d(1), d(1.5), d(2.4)); beam.rotation.z = 0.14 - 0.2 * k; S.visible = k > 0.7; } };
});

// Compare-and-swap: the 2D drawing's brass lock for two keys on an iron plate. The keys go in from the two sides (two keyholes on its front would be two eyes), and its front bears two arrows, one each way. Both keys go in, and only then the shackle springs.
def('ka-cas', 'Padlock for two keys', 'Swap Interlock', 'A brass padlock that takes two keys at once: the value you think is there, and the one you want instead. If the first no longer fits, nothing moves at all, and you try again.', ({ M }) => {
  const c = pal(M), P = [box(-1.0, 1.0, 0, 0.12, -0.46, 0.46, c.steelLo), box(-0.62, 0.62, 0.12, 1.26, -0.24, 0.24, c.brass), box(-0.68, 0.68, 0.12, 0.28, -0.29, 0.29, c.brassLo), box(-0.68, 0.68, 1.16, 1.28, -0.29, 0.29, c.brassLo)];
  for (const [s, y] of [[1, 0.88], [-1, 0.54]]) P.push(flat([[-0.36, 0.05], [0.1, 0.05], [0.1, 0.14], [0.38, 0], [0.1, -0.14], [0.1, -0.05], [-0.36, -0.05]].map(([x, q]) => [x * s, y + q]), -0.275, -0.24, c.ink));
  const sh = group(at(ring(0.4, 0.09, c.steelHi, PI), 0, 0.42, 0), rod([-0.4, 0, 0], [-0.4, 0.43, 0], 0.09, c.steelHi, 12), rod([0.4, 0, 0], [0.4, 0.43, 0], 0.09, c.steelHi, 12)); P.push(at(sh, 0, 1.14, 0));
  const keys = [[1, c.cream], [-1, c.red]].map(([s, m]) => { const g = group(rod([0, 0, 0], [s * 0.42, 0, 0], 0.05, c.steelHi, 8), at(ring(0.17, 0.06, m), s * 0.6, 0, 0)); P.push(at(cylX(0.13, 0.05, c.ink, 16), s * 0.62, 0.72, 0), at(g, s * 0.62, 0.72, 0)); return [s, g]; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 7), back = smooth(5.6, 6.2, u); keys.forEach(([s, g], i) => { const k = smooth(0.8 + i * 0.9, 1.2 + i * 0.9, u) * (1 - back); g.position.x = s * (0.62 - 0.2 * k); g.rotation.x = PI * smooth(1.2 + i * 0.9, 1.6 + i * 0.9, u) * (1 - back); }); sh.position.y = 1.14 + 0.2 * smooth(2.7, 2.9, u) * (1 - smooth(5.0, 5.4, u)); } };
});

// The interrupt that cannot be masked: the 2D drawing's burst of yellow in a notched crimson ring on a short stem.
def('ka-nmi', 'Alarm beacon', 'Unmaskable Flare', 'An alarm beacon that has no switch. A processor may turn a deaf ear to every other call for a while; this one, kept for failing memory and the like, always gets through.', ({ M }) => {
  const c = pal(M), glow = M('lensA', { colour: '#d8a038', emissive: '#6a4410' }), P = [at(cylY(0.62, 0.12, c.steelLo, 24), 0, 0.06, 0), at(cylY(0.46, 0.12, c.steel, 24), 0, 0.18, 0), at(cylY(0.12, 0.6, c.steelHi, 14), 0, 0.48, 0), at(cylY(0.22, 0.08, c.brass, 16), 0, 0.72, 0)], Y = 1.52, F = group(ring(0.7, 0.13, c.red), at(cylZ(0.66, 0.1, c.redLo, 28), 0, 0, 0.1));
  for (let k = 0; k < 12; k++) { const a = (k / 12) * 2 * PI, b = box(-0.075, 0.075, -0.07, 0.09, -0.13, 0.13, k % 3 ? c.red : c.cream); b.position.set(Math.cos(a) * 0.83, Math.sin(a) * 0.83, 0); b.rotation.z = a - PI / 2; F.add(b); } P.push(at(F, 0, Y, 0));
  const star = (n, r0, r1) => Array.from({ length: n * 2 }, (_, k) => { const a = (k / n) * PI, r = k % 2 ? r0 : r1; return [Math.cos(a) * r, Math.sin(a) * r]; }), burst = group(flat(star(8, 0.27, 0.54), -0.1, 0.02, glow), flat(star(8, 0.16, 0.32), -0.13, -0.1, c.cream)), dim = flat(star(8, 0.27, 0.54), -0.09, 0.02, c.offA); P.push(at(burst, 0, Y, 0), at(dim, 0, Y, 0));
  return { obj: group(P), tick: (t) => { const on = mod(t, 1.8) < 1.15; burst.visible = on; dim.visible = !on; burst.rotation.z = dim.rotation.z = t * 0.5; } };
});

// The spinlock: the 2D drawing's yellow ring going round a red block. A brass handwheel with a grip, on a stand; it turns and turns before a lock that stays shut, stops when a lamp says the lock is free, and starts again.
def('ka-spinlock', 'Handwheel round a red lock', 'Busy Wheel', 'A handwheel spinning round a lock. Whoever waits here does not sit down: it keeps turning and asking, free yet, free yet. For a very short wait that is quicker than going to sleep.', ({ M }) => {
  const c = pal(M), Y = 1.22, P = [box(-0.8, 0.8, 0, 0.12, -0.5, 0.5, c.steelLo)]; for (const s of [-1, 1]) P.push(rod([s * 0.62, 0.1, 0.24], [s * 0.1, Y, 0.24], 0.075, c.steel, 8)); P.push(at(cylZ(0.13, 0.62, c.steelHi, 14), 0, Y, 0.06), box(-0.5, 0.5, 0.46, 0.55, 0.18, 0.3, c.steel));
  const W = group(ring(0.78, 0.09, c.brass)); for (let k = 0; k < 4; k++) { const a = (k / 4) * 2 * PI + PI / 4; W.add(rod([Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0], [Math.cos(a) * 0.76, Math.sin(a) * 0.76, 0], 0.05, c.brassLo, 8)); } W.add(at(cylZ(0.075, 0.36, c.cream, 12), 0, 0.78, -0.2)); P.push(at(W, 0, Y, -0.08));
  P.push(box(-0.25, 0.25, Y - 0.24, Y + 0.18, -0.4, -0.16, c.red), at(ring(0.15, 0.045, c.steelHi, PI), 0, Y + 0.18, -0.28), box(-0.035, 0.035, Y - 0.14, Y + 0.02, -0.41, -0.4, c.ink));
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), n = Math.floor(t / 8), s = u < 6.4 ? u : 6.4 + 0.5 * smooth(6.4, 7.4, u); W.rotation.z = -(n * 2 * PI * 3 + (s / 6.9) * 2 * PI * 3); } };
});

// The interrupt flag: the 2D drawing's box with four fuses, red and yellow by turns; sparks run between their caps, and a little flag with a bolt snaps up on its arm.
def('ka-apic', 'Relay box with a flag', 'Interrupt Flag', 'A relay box with four fuses and a flag. When a device wants something the sparks jump, and the flag snaps up: the processor puts down its work, sees to it, and picks the work up where it left off.', ({ M }) => {
  const c = pal(M), P = [box(-0.98, 0.98, 0.1, 0.78, -0.34, 0.34, c.steel), box(-1.05, 1.05, 0, 0.12, -0.42, 0.42, c.steelLo), box(-1.04, 1.04, 0.76, 0.86, -0.4, 0.4, c.steelHi), box(-0.8, 0.8, 0.24, 0.64, -0.36, -0.34, c.ink)]; for (let k = 0; k < 5; k++) P.push(box(-0.7 + k * 0.3, -0.52 + k * 0.3, 0.32, 0.56, -0.375, -0.36, k % 2 ? c.brass : c.steelLo));
  const X = [-0.74, -0.32, 0.1, 0.52]; X.forEach((x, i) => { P.push(at(cylY(0.13, 0.08, c.brass, 14), x, 0.9, 0), at(cylY(0.1, 0.56, i % 2 ? c.cream : c.red, 14), x, 1.2, 0), at(cylY(0.13, 0.08, c.brass, 14), x, 1.52, 0), at(ball(0.08, c.steelHi), x, 1.6, 0)); });
  const bolts = [0, 1, 2].map((i) => { const a = X[i] + 0.09, d = 0.24, b = group(rod([a, 1.6, 0], [a + d * 0.35, 1.72, -0.02], 0.028, c.litA, 5), rod([a + d * 0.35, 1.72, -0.02], [a + d * 0.6, 1.58, 0], 0.028, c.litA, 5), rod([a + d * 0.6, 1.58, 0], [a + d, 1.62, 0], 0.028, c.litA, 5)); P.push(b); return b; });
  P.push(at(cylZ(0.09, 0.3, c.brass, 12), 0.72, 0.98, 0.2)); const F = group(rod([0, 0, 0], [0, 1.22, 0], 0.04, c.steelHi, 8), flat([[-0.02, 0.68], [-0.02, 1.2], [0.62, 1.2], [0.48, 0.94], [0.62, 0.68]], -0.03, 0.03, c.cream), flat([[0.36, 1.14], [0.2, 0.92], [0.3, 0.92], [0.24, 0.74], [0.44, 0.98], [0.34, 0.98]], -0.05, -0.03, c.red)); P.push(at(F, 0.72, 0.98, 0.22)); // down, it lies behind the fuses
  return { obj: group(P), tick: (t) => { const u = mod(t, 6), up = smooth(1.5, 1.7, u) * (1 - smooth(4.6, 5.4, u)); F.rotation.z = 1.42 * (1 - up) + 0.12 * Math.sin((u - 1.7) * 14) * Math.exp(-(Math.max(0, u - 1.7)) * 3) * (u > 1.7 ? 1 : 0); bolts.forEach((b, i) => { b.visible = u > 0.5 + i * 0.3 && u < 2.2 && mod(t * 9 + i * 1.7, 2) < 1.2; }); } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order. The gate is the widest and has a side of its own.
const ALL = ['ka-apicbank', 'ka-rcu', 'ka-fence', 'ka-ipi', 'ka-cas', 'ka-nmi', 'ka-spinlock', 'ka-apic'], F = 0.02;
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'cabin', mount: 'floor', at: [-8.0, F, 2.6], yaw: 14, scale: 1.08, label: 'before the signalman\'s cabin', only: ['ka-apicbank', 'ka-nmi', 'ka-spinlock', 'ka-cas', 'ka-apic'] },
  { id: 'stage', mount: 'floor', at: [-4.75, F, 2.6], yaw: 8, scale: 1.04, label: 'under the red lens', only: ['ka-rcu', 'ka-ipi', 'ka-spinlock', 'ka-cas', 'ka-nmi'] },
  { id: 'green', mount: 'floor', at: [1.75, 0, 2.6], yaw: -8, scale: 0.98, label: 'under the green lens', only: ['ka-fence', 'ka-apicbank', 'ka-apic', 'ka-rcu', 'ka-ipi'] },
  { id: 'pier', mount: 'floor', at: [5.2, 0, 2.6], yaw: -14, scale: 1.02, label: 'by the brick pier', only: ['ka-nmi', 'ka-cas', 'ka-spinlock', 'ka-ipi', 'ka-apic'] },
  // seen alone only: nearer, on the open floor
  { id: 'near', mount: 'floor', at: [1.0, 0, 0.6], yaw: -8, scale: 1, label: 'on the open floor', mix: false, prefer: ALL },
];
}
