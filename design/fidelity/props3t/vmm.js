// The virtual machines' props as three.js objects on the puppet stage (vmm/z4-3t). The game's own prop types (src/layers/vmm.ts, their Field Manual entries), each the same thing as its 2D drawing, made like a toy theatre's
// stage properties: painted wood and card, brass, all in the scene's one sodium colour, so light against dark does all the telling. A prop stays in its place and has no face (owner, 2026-12-24).
// The shot: screen x = 170 + 210 x / (z - 3.5), y = 75 + 210 (3.2 - y) / (z - 3.5). The stage is at y 0.7; behind the footlights' reflectors (z 9.5) and before the marionettes (z 11.7) lies the only clear strip, one row deep.
// The three that wake (the phantom card, the balloon pump, the instant camera) are made from their critters in vmm.play.js.
{
const K = T3, { THREE, box, V } = K, VID = 'vmm/z4-3t', PI = Math.PI, F = 0.7;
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
const pal = (M) => ({ hi: M('paint', { colour: '#707070', fill: 0.14 }), mid: M('paint', { colour: '#464646', fill: 0.12 }), lo: M('timber', { colour: '#282828', fill: 0.1 }), ink: M('dark', { colour: '#0a0a0a' }), brass: M('brass', { colour: '#525252', fill: 0.12 }), brassLo: M('brass', { colour: '#484848', fill: 0.12 }), lit: M('lamp', { colour: '#ffffff', emissive: '#909090' }) }); // the footlights are strong: pale paint would burn out before them
const def = (id, name, game, how, build) => P3.def(id, { layer: 'vmm', name, game, mount: 'floor', how, build });

// The machine emulator: the 2D drawing's cabinet with two machine bays, a keyboard shelf, four feet. In each bay a whole small computer.
def('vmm-qemu', 'Cabinet of two computers', 'Machine Emulator', 'One cabinet with two small computers inside, each on its own shelf. Neither can tell that it is in a cabinet: each believes that it is a whole machine.', ({ M }) => {
  const c = pal(M), P = [box(-0.98, 0.98, 0.2, 0.3, -0.34, 0.36, c.mid), box(-0.98, 0.98, 2.1, 2.2, -0.34, 0.36, c.mid), box(-0.94, 0.94, 0.3, 2.1, 0.28, 0.34, c.ink)], screens = [];
  for (const x of [-0.93, 0, 0.93]) P.push(box(x - 0.05, x + 0.05, 0.3, 2.1, -0.32, 0.34, c.mid)); for (const x of [-0.84, 0.84]) P.push(box(x - 0.09, x + 0.09, 0, 0.2, -0.28, 0.28, c.lo));
  for (const s of [-1, 1]) { const x = s * 0.465; P.push(box(x - 0.36, x + 0.36, 1.1, 1.86, -0.24, 0.2, c.hi), box(x - 0.28, x + 0.28, 1.24, 1.78, -0.26, -0.23, c.ink), box(x - 0.13, x + 0.13, 0.98, 1.1, -0.1, 0.14, c.mid), box(x - 0.36, x + 0.36, 0.76, 0.98, -0.26, 0.2, c.hi), box(x + 0.02, x + 0.28, 0.86, 0.89, -0.275, -0.255, c.ink), box(x - 0.36, x + 0.36, 0.42, 0.5, -0.46, -0.1, c.hi)); for (let k = 0; k < 4; k++) P.push(box(x - 0.29 + k * 0.155, x - 0.18 + k * 0.155, 0.49, 0.53, -0.4, -0.18, c.lo));
    const L = [0, 1, 2].map((k) => { const m = box(0, 1, 1.62 - k * 0.15, 1.69 - k * 0.15, -0.275, -0.26, c.lit); m.position.x = x - 0.23; P.push(m); return m; }); screens.push(L); }
  return { obj: group(P), tick: (t) => screens.forEach((L, j) => { const u = mod(t * 0.9 + j * 2.1, 5); L.forEach((m, k) => { m.scale.x = Math.max(0.001, [0.44, 0.26, 0.36][(k + j) % 3] * smooth(k, k + 0.8, u)); }); }) };
});

// Paravirtual devices: the 2D drawing's belt on two rollers with crates.
def('vmm-virtio', 'Conveyor belt', 'Ring Conveyor', 'A small conveyor belt with crates on it. A guest that knows it is a guest need not play at real hardware: it puts its requests on a shared belt, and the host takes them off at the other end.', ({ M }) => {
  const c = pal(M), P = [box(-0.9, 0.9, 0.86, 0.98, -0.3, 0.3, c.mid), box(-0.9, 0.9, 0.6, 0.72, -0.3, 0.3, c.mid)], R = [], T = [];
  for (const x of [-0.9, 0.9]) { P.push(at(cylZ(0.19, 0.6, c.mid, 20), x, 0.79, 0)); const w = at(group(cylZ(0.15, 0.66, c.ink, 20), box(-0.12, 0.12, -0.03, 0.03, -0.35, -0.32, c.lit), box(-0.03, 0.03, -0.12, 0.12, -0.35, -0.32, c.lit)), x, 0.79, 0); R.push(w); P.push(w); }
  P.push(box(-0.72, 0.72, 0.72, 0.86, -0.24, 0.24, c.ink)); for (const x of [-0.62, 0.62]) P.push(rod([x, 0.76, -0.33], [x - 0.22, 0, -0.33], 0.05, c.hi, 6), rod([x, 0.76, -0.33], [x + 0.22, 0, -0.33], 0.05, c.hi, 6), rod([x, 0.76, 0.28], [x, 0, 0.28], 0.05, c.lo, 6), box(x - 0.3, x + 0.3, 0, 0.07, -0.4, 0.34, c.lo));
  const B = [0, 1, 2].map((k) => { const g = group(box(-0.27, 0.27, 0, 0.54, -0.24, 0.24, k % 2 ? c.brass : c.hi)); for (const y of [0, 0.46]) g.add(box(-0.29, 0.29, y, y + 0.08, -0.26, -0.22, c.lo)); g.add(rod([-0.24, 0.07, -0.25], [0.24, 0.47, -0.25], 0.035, c.lo, 4)); P.push(g); return g; });
  for (let k = 0; k < 5; k++) { const m = box(-0.04, 0.04, 0.955, 1.0, -0.31, 0.31, c.lo); T.push(m); P.push(m); }
  return { obj: group(P), tick: (t) => { const s = t * 0.22; R.forEach((w) => { w.rotation.z = -s / 0.19; }); T.forEach((m, k) => { m.position.x = mod(s + k * 0.36, 1.8) - 0.9; }); B.forEach((g, k) => { const x = mod(s + k * 0.72, 2.16) - 1.08, q = smooth(-1.08, -0.86, x) * (1 - smooth(0.86, 1.08, x)); g.position.set(x, 0.98, 0); g.scale.setScalar(Math.max(0.001, q)); }); } };
});

// The virtual machine's firmware: the 2D drawing's chunky game cartridge with a ribbed grip.
def('vmm-ovmf', 'Cartridge in its slot', 'Boot Cartridge', 'A game cartridge standing in its slot, with an arrow on its label. A virtual machine has no chip on its board to start from, so its first program is a file that is plugged in like this.', ({ M }) => {
  const c = pal(M), P = [box(-1.0, 1.0, 0, 0.36, -0.42, 0.42, c.lo), box(-1.04, 1.04, 0.3, 0.4, -0.46, 0.46, c.mid), box(-0.86, 0.86, 0.38, 0.42, -0.24, 0.24, c.ink)], lamp = box(0.72, 0.86, 0.12, 0.24, -0.45, -0.41, c.lit); P.push(lamp, box(-0.88, -0.4, 0.13, 0.22, -0.45, -0.41, c.ink));
  const C = group(box(-0.78, 0.78, 0.12, 1.66, -0.17, 0.17, c.hi), box(-0.66, 0.66, 1.66, 1.98, -0.17, 0.17, c.hi), box(-0.6, 0.6, 0.32, 1.42, -0.2, -0.16, c.ink), box(-0.54, 0.54, 0.38, 1.36, -0.215, -0.19, c.mid)); for (let k = 0; k < 5; k++) C.add(box(-0.56, 0.56, 1.52 + k * 0.095, 1.565 + k * 0.095, -0.2, -0.16, c.lo));
  C.add(flat([[0, 0.5], [0.34, 0.86], [0.13, 0.86], [0.13, 1.24], [-0.13, 1.24], [-0.13, 0.86], [-0.34, 0.86]], -0.25, -0.21, c.ink)); for (let k = 0; k < 8; k++) C.add(box(-0.62 + k * 0.165, -0.53 + k * 0.165, -0.06, 0.12, -0.1, 0.1, c.brass)); P.push(C);
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), up = smooth(5.4, 5.9, u) * (1 - smooth(6.8, 7, u)); C.position.y = 0.3 + 0.34 * up; lamp.visible = up < 0.02 && (u > 1.6 || mod(u, 0.4) < 0.2); } };
});

// A device passed through to the guest: the 2D drawing's flanged coupling with the pipe going through it. A wall with a hole for one pipe.
def('vmm-vfio', 'Pipe through a wall', 'Passthrough Coupler', 'A piece of wall with one pipe going straight through it. Every other device of a virtual machine is played by the host; this real one is handed over whole, and the guest works it by itself.', ({ M }) => {
  const c = pal(M), P = [box(-0.24, 0.24, 0, 1.98, -0.5, 0.5, c.lo), box(-0.32, 0.32, 1.94, 2.06, -0.56, 0.56, c.mid), box(-0.36, 0.36, 0, 0.12, -0.58, 0.58, c.mid)];
  for (let r = 0; r < 6; r++) for (const k of [0, 1]) { const o = r % 2 ? 0 : 0.12; P.push(box(-0.23 + k * 0.24 - (k ? 0 : 0) + (k ? o - 0.12 : 0), k ? 0.23 : -0.01 + o - 0.12, 0.16 + r * 0.3, 0.42 + r * 0.3, -0.54, -0.48, c.mid)); }
  P.push(at(cylX(0.2, 2.1, c.hi, 20), 0, 1.06, -0.16)); for (const s of [-1, 1]) { P.push(at(cylX(0.38, 0.12, c.brass, 24), s * 0.32, 1.06, -0.16), at(cylX(0.38, 0.1, c.brass, 24), s * 1.0, 1.06, -0.16), box(s * 0.82 - 0.05, s * 0.82 + 0.05, 0, 0.9, -0.22, -0.1, c.lo), box(s * 0.82 - 0.18, s * 0.82 + 0.18, 0, 0.08, -0.4, 0.1, c.lo)); for (let k = 0; k < 6; k++) { const a = k / 6 * 2 * PI; P.push(at(cylX(0.055, 0.08, c.ink, 6), s * 0.41, 1.06 + 0.29 * Math.sin(a), -0.16 + 0.29 * Math.cos(a))); } }
  const pulse = [0, 1].map((k) => { const m = cylX(0.225, 0.2, c.lit, 20); P.push(m); return m; });
  return { obj: group(P), tick: (t) => pulse.forEach((m, k) => { const x = mod(t * 0.5 + k * 0.95, 1.9) - 0.95; at(m, k ? -x : x, 1.06, -0.16); m.visible = k === 0 && Math.abs(x) > 0.36 && Math.abs(x) < 0.86; }) };
});

// The virtual serial line: the 2D drawing's nine-pin plug on its boot, with two thumbscrews.
def('vmm-serial', 'Nine-pin plug', 'Null-Modem Plug', 'A big nine-pin plug on the end of its cable. The oldest and simplest way to talk to a machine, so it is the one line that still works when a virtual machine has nothing else to say it with.', ({ M }) => {
  const c = pal(M), P = [], D = (w, h, z0, z1, m) => flat([[-w, h], [w, h], [w * 0.82, -h], [-w * 0.82, -h]].map(([x, y]) => [x, y + 1.1]), z0, z1, m);
  P.push(box(-1.02, 1.02, 0.62, 1.58, -0.12, 0.0, c.mid), box(-0.8, 0.8, 0.56, 1.64, 0, 0.42, c.lo), D(0.66, 0.38, -0.3, -0.12, c.hi), D(0.57, 0.3, -0.32, -0.29, c.ink));
  for (let k = 0; k < 5; k++) P.push(at(cylZ(0.05, 0.16, c.lit, 8), -0.42 + k * 0.21, 1.23, -0.36)); for (let k = 0; k < 4; k++) P.push(at(cylZ(0.05, 0.16, c.lit, 8), -0.315 + k * 0.21, 0.98, -0.36));
  const S = [-1, 1].map((s) => { const g = at(group(cylZ(0.13, 0.2, c.brass, 12), box(-0.1, 0.1, -0.02, 0.02, -0.12, -0.09, c.ink)), s * 0.86, 1.1, -0.2); P.push(g); return g; });
  const cable = new THREE.CatmullRomCurve3([V(0, 1.1, 0.42), V(0.2, 1.0, 0.7), V(0.75, 0.5, 0.72), V(0.9, 0.12, 0.5), V(0.3, 0.1, 0.36), V(-0.7, 0.1, 0.5), V(-1.05, 0.1, 0.1)]); P.push(new THREE.Mesh(new THREE.TubeGeometry(cable, 30, 0.1, 8), c.mid)); for (const x of [-0.6, 0.6]) P.push(box(x - 0.07, x + 0.07, 0, 0.64, -0.08, 0.3, c.lo), box(x - 0.2, x + 0.2, 0, 0.08, -0.3, 0.42, c.lo));
  return { obj: group(P), tick: (t) => { const u = mod(t, 6); S.forEach((g, k) => { g.rotation.z = 2 * PI * smooth(1 + k * 1.6, 2.2 + k * 1.6, u) * (k ? -1 : 1); }); } };
});

// The watchdog: the 2D drawing's desk bell with a striker, made a reception bell as large as a stool: the guest must ring it in time.
def('vmm-watchdog', 'Desk bell', 'Watchdog Bell', 'A desk bell with a small hammer. A healthy guest gives a sign of life every few seconds; when none comes for too long, the bell rings and the whole machine is started again.', ({ M }) => {
  const c = pal(M), P = [box(-0.96, 0.96, 0, 0.16, -0.5, 0.5, c.lo), box(-0.88, 0.88, 0.16, 0.3, -0.44, 0.44, c.mid), at(cylY(0.09, 0.2, c.lo, 10), -0.16, 0.4, 0)];
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.72, 28, 12, 0, 2 * PI, 0, PI / 2), c.brass); dome.scale.y = 0.95; const bell = at(group(dome, at(cylY(0.76, 0.09, c.hi, 28), 0, 0.02, 0), at(cylY(0.09, 0.2, c.lo, 12), 0, 0.76, 0), at(cylY(0.2, 0.1, c.hi, 16), 0, 0.9, 0)), -0.16, 0.5, 0); P.push(bell);
  P.push(box(0.72, 0.86, 0.3, 0.62, -0.1, 0.1, c.lo)); const ham = at(group(rod([0, 0, 0], [0.12, 0.98, 0], 0.05, c.hi, 8), at(ball(0.17, c.hi), 0.1, 1.02, 0), box(-0.09, 0.09, -0.09, 0.09, -0.12, 0.12, c.ink)), 0.79, 0.58, 0); P.push(ham);
  const rays = [[-0.86, 1.32, 2.5], [-0.42, 1.68, 1.9], [0.24, 1.66, 1.1]].map(([x, y, a]) => { const m = at(box(-0.13, 0.13, -0.035, 0.035, -0.02, 0.02, c.lit), x, y, -0.1); m.rotation.z = a; P.push(m); return m; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), hit = (a) => smooth(a - 0.12, a, u) * (1 - smooth(a, a + 0.22, u)), k = Math.max(hit(2.4), hit(2.9), hit(3.4)); ham.rotation.z = 0.45 * k; const on = u > 2.4 && u < 4; bell.rotation.z = on ? 0.03 * Math.sin(u * 50) * (1 - smooth(3.4, 4, u)) : 0; rays.forEach((m) => { m.visible = on; }); } };
});

const ALL = ['vmm-qemu', 'vmm-virtio', 'vmm-ovmf', 'vmm-vfio', 'vmm-serial', 'vmm-watchdog'];
const seat = (id, x, z, yaw, label, only, scale = 0.55) => ({ id, mount: 'floor', at: [x, F, z], yaw, scale, label, only });
(P3.PROP_SEATS ??= {})[VID] = [ // one row along the stage; where a critter stands no prop does (vmm.play.js, clears)
  seat('wing', -3.95, 10.5, 14, 'by the wing', ['vmm-qemu', 'vmm-serial', 'vmm-ovmf'], 0.47), seat('disk', -2.95, 10.8, 10, 'at the disk\'s feet', ['vmm-virtio', 'vmm-watchdog', 'vmm-serial'], 0.47), seat('moon', -2.0, 10.8, 8, 'under the painted moon', ['vmm-ovmf', 'vmm-vfio', 'vmm-qemu'], 0.47),
  seat('screen', 0.85, 10.8, -6, 'at the screen\'s feet', ['vmm-watchdog', 'vmm-qemu', 'vmm-virtio']), seat('gap', 2.15, 10.8, -8, 'between the screen and the network card', ['vmm-serial', 'vmm-ovmf', 'vmm-vfio']), seat('card', 3.5, 10.8, -12, 'at the network card\'s feet', ['vmm-vfio', 'vmm-virtio', 'vmm-watchdog']),
  { ...seat('near', 0.9, 10.7, -6, 'at the front of the stage'), mix: false, prefer: ALL, only: undefined },
];
}
