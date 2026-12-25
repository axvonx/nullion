// The virtual file system's props as three.js objects in the shaft station (kernel-vfs/z4-3t). The game's own prop types (src/layers/kernel-vfs.ts, their Field Manual entries), each the same thing as its 2D drawing,
// built as large as station furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// An old archive's things: oak, paper, enamel and stone, with the three drifts' own colours for what belongs to one filesystem or another: amber, green, blue.
// The shot: eye 1.6 m at x 0, z -2.5; screen x = 150 + 125 x / (z + 2.5), y = 88 + 125 (1.6 - y) / (z + 2.5). The track runs up the cursor's lane (x 128 to 172) and fans out from z 1.6; the cage's pit x -6.6 to -4,
// z 0.9 to 3.3; the switchboard's posts at x -3.2 and 3.6, z 3.4; the clerk's desk x 4.2 to 6.4, z 3.9 to 5.3; the points' lever at x 0.95, z 1.4.
{
const K = T3, { THREE, box, V } = K, VID = 'kernel-vfs/z4-3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const ring = (r, q, m, arc = 2 * PI) => new THREE.Mesh(new THREE.TorusGeometry(r, q, 8, 22, arc), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ oak: M('oak', { colour: '#9a5a2a', fill: 0.3 }), oakHi: M('oak', { colour: '#c07c40', fill: 0.32 }), oakLo: M('oak', { colour: '#5f3518', fill: 0.3 }), brass: M('brass', { colour: '#d8b060', fill: 0.34 }), brassLo: M('brass', { colour: '#8a6828', fill: 0.3 }),
  paper: M('paper', { colour: '#efe4c8', fill: 0.42 }), ink: M('steel', { colour: '#241c18', fill: 0.3 }), steel: M('steel', { colour: '#8d857c', fill: 0.32 }), steelLo: M('steel', { colour: '#544c46', fill: 0.32 }), stone: M('marble', { colour: '#a8a49c', fill: 0.26 }), stoneHi: M('marble', { colour: '#dcd6ca', fill: 0.3 }), stoneLo: M('marble', { colour: '#6e6a66', fill: 0.26 }),
  amber: M('glowW', { colour: '#d8963c', fill: 0.4 }), green: M('glowG', { colour: '#5fae72', fill: 0.4 }), blue: M('glowB', { colour: '#5c86c8', fill: 0.42 }), red: M('red', { colour: '#c04a3a', fill: 0.42 }), litW: M('token', { colour: '#ffe2a0', emissive: '#e0a040' }), litG: M('glowG', { colour: '#b0f4cc', emissive: '#50c080' }), litB: M('glowB', { colour: '#cfe0ff', emissive: '#6090e0' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'kernel-vfs', name, game, mount: 'floor', how, build });
// a number of little blocks, three by five, on a face that looks to the front: cx, cy its middle, z its front, s the size of a block
const ROWS = { 0: [7, 5, 5, 5, 7], 1: [2, 6, 2, 2, 7], 2: [7, 1, 7, 4, 7], 3: [7, 1, 7, 1, 7], 4: [5, 5, 7, 1, 1], 5: [7, 4, 7, 1, 7], 7: [7, 1, 2, 2, 2], 9: [7, 5, 7, 1, 7] };
const digit = (n, cx, cy, z, s, m) => { const g = new THREE.Group(); ROWS[n].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r & (4 >> i)) g.add(box(cx + (i - 1.5) * s, cx + (i - 0.5) * s, cy + (1.5 - j) * s, cy + (2.5 - j) * s, z - 0.012, z, m)); }); return g; };

// The dentry cache: the 2D drawing's card catalogue on its stand. A drawer comes out, the cards lean, it goes in again.
def('kv-dentry-drawer', 'Card catalogue', 'Dentry Drawers', 'An oak card catalogue, one drawer sliding open. Every name that was looked up lately is kept on a card, with where it leads, so that the next one who asks need not walk all the way to the disk.', ({ M }) => {
  const c = pal(M), P = [box(-0.86, 0.86, 0.36, 1.5, -0.3, 0.36, c.oak), box(-0.94, 0.94, 1.5, 1.6, -0.38, 0.42, c.oakHi), box(-0.92, 0.92, 0.28, 0.37, -0.35, 0.4, c.oakHi)]; for (const x of [-0.78, 0.78]) for (const z of [-0.22, 0.28]) P.push(box(x - 0.07, x + 0.07, 0, 0.28, z - 0.07, z + 0.07, c.oakLo));
  const front = (g, x, y) => { g.add(box(x - 0.24, x + 0.24, y - 0.155, y + 0.155, -0.36, -0.29, c.oakHi), box(x - 0.13, x + 0.13, y + 0.0, y + 0.1, -0.375, -0.36, c.paper), box(x - 0.07, x + 0.07, y - 0.1, y - 0.045, -0.43, -0.36, c.brass)); return g; };
  const X = [-0.55, 0, 0.55], Y = [1.3, 0.935, 0.57], open = [[1, 0], [2, 1], [0, 1]].map(([i, j], n) => { const g = front(new THREE.Group(), X[i], Y[j]); g.add(box(X[i] - 0.22, X[i] + 0.22, Y[j] - 0.14, Y[j] - 0.11, -0.3, 0.3, c.oakLo), box(X[i] - 0.23, X[i] - 0.2, Y[j] - 0.14, Y[j] + 0.06, -0.3, 0.3, c.oakLo), box(X[i] + 0.2, X[i] + 0.23, Y[j] - 0.14, Y[j] + 0.06, -0.3, 0.3, c.oakLo));
    for (let k = 0; k < 6; k++) { const z = -0.24 + k * 0.08, tab = -0.14 + (k % 3) * 0.13; g.add(box(X[i] - 0.18, X[i] + 0.18, Y[j] - 0.11, Y[j] + 0.1, z, z + 0.03, c.paper), box(X[i] + tab - 0.05, X[i] + tab + 0.07, Y[j] + 0.1, Y[j] + 0.145, z, z + 0.03, [c.amber, c.green, c.blue][(k + n) % 3])); } P.push(g); return [i + 3 * j, g]; });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { P.push(box(X[i] - 0.25, X[i] + 0.25, Y[j] - 0.165, Y[j] + 0.165, -0.305, -0.3, c.ink)); if (!open.some(([k]) => k === i + 3 * j)) P.push(front(new THREE.Group(), X[i], Y[j])); }
  return { obj: group(P), tick: (t) => { const u = mod(t, 12); open.forEach(([, g], n) => { const v = u - n * 4; g.position.z = 0.42 * smooth(0.4, 1.3, v) * (1 - smooth(2.9, 3.7, v)); }); } };
});

// Inodes: the 2D drawing's row of numbered luggage tags on a rail, one per file. They swing a little, one after another.
def('kv-inode-rack', 'Rail of numbered luggage tags', 'Inode Tag Rack', 'Four luggage tags on a rail, each with a number. To the system a file is its number: the tag says who owns it, how big it is and where its pieces lie. The one thing not written on it is the name.', ({ M }) => {
  const c = pal(M), P = [rod([-0.96, 1.66, 0], [0.96, 1.66, 0], 0.045, c.steel, 12)]; for (const s of [-1, 1]) P.push(box(s * 0.9 - 0.05, s * 0.9 + 0.05, 0.08, 1.72, -0.05, 0.05, c.steel), box(s * 0.9 - 0.09, s * 0.9 + 0.09, 0, 0.09, -0.36, 0.36, c.steelLo), at(ball(0.08, c.brass), s * 0.9, 1.76, 0)); P.push(box(-0.88, 0.88, 0.2, 0.26, -0.03, 0.03, c.steelLo));
  const tags = [[-0.63, 0.86, c.paper, [2]], [-0.21, 1.08, c.amber, [7]], [0.21, 0.8, c.green, [1]], [0.63, 0.98, c.blue, [4]]].map(([x, h, m, n], i) => { const g = group(rod([0, 0, 0], [0, -0.2, 0], 0.014, c.ink, 6), flat([[-0.18, -0.16 - h], [0.18, -0.16 - h], [0.18, -0.3], [0.09, -0.16], [-0.09, -0.16], [-0.18, -0.3]], -0.03, 0.03, m), at(cylZ(0.04, 0.02, c.ink, 12), 0, -0.24, -0.032), digit(n[0], 0, -0.5, -0.03, 0.07, c.ink)); 
    for (let k = 0; k < (h > 0.9 ? 3 : 2); k++) g.add(box(-0.12, 0.12 - (k === 1 ? 0.08 : 0), -0.78 - k * 0.1, -0.74 - k * 0.1, -0.04, -0.03, c.steelLo)); P.push(at(g, x, 1.62, -0.0)); return g; });
  return { obj: group(P), tick: (t) => tags.forEach((g, i) => { g.rotation.z = 0.05 * Math.sin(t * 1.4 - i * 0.7); g.rotation.x = 0.05 * Math.sin(t * 1.1 - i); }) };
});

// Path walk: the 2D drawing's stepping stones, each with a small lamp, lit one after another.
def('kv-pathwalk', 'Four steps, each with a lamp', 'Pathwalk Stepping Stones', 'Four stone steps with a lamp on each, lit one after another. A path is walked one name at a time, from the slash at the start: open this folder, find the next, and only then go on.', ({ M }) => {
  const c = pal(M), P = [], on = [], lens = [c.litW, c.litG, c.litB, c.litW]; for (let k = 0; k < 4; k++) { const x = -0.78 + k * 0.52, h = 0.24 + k * 0.24; P.push(box(x - 0.23, x + 0.23, 0, h - 0.07, -0.36, 0.36, c.stone), box(x - 0.26, x + 0.26, h - 0.07, h, -0.4, 0.4, c.stoneHi)); if (k) P.push(box(x - 0.235, x + 0.235, h - 0.36, h - 0.335, -0.365, 0.3, c.stoneLo));
    P.push(at(cylY(0.09, 0.05, c.brassLo, 12), x, h + 0.025, 0.12), at(cylY(0.028, 0.46, c.brass, 10), x, h + 0.25, 0.12), at(cylY(0.09, 0.04, c.brass, 12), x, h + 0.48, 0.12), at(ball(0.115, c.steelLo), x, h + 0.6, 0.12), at(cylY(0.13, 0.07, c.brass, 12, 0.04), x, h + 0.74, 0.12)); const b = at(ball(0.125, lens[k]), x, h + 0.6, 0.12); on.push(b); P.push(b); }
  return { obj: group(P), tick: (t) => { const u = mod(t * 1.1, 6); on.forEach((b, k) => { b.visible = u >= k && u < 5.4; }); } };
});

// File operations: the 2D drawing's wall plate of rotary switches; here the plate stands on two legs like a control desk of the station.
def('kv-fileops', 'Board of four rotary switches', 'File Operations Switchboard', 'A board with four rotary switches and a lamp over each. Every kind of file brings its own set of these: how to open it, read it, write it. The program turns the same switch, whatever lies behind it.', ({ M }) => {
  const c = pal(M), P = [box(-0.92, 0.92, 0.62, 1.62, -0.08, 0.1, c.steelLo), box(-0.98, 0.98, 1.6, 1.68, -0.14, 0.14, c.steel), box(-0.98, 0.98, 0.56, 0.64, -0.14, 0.14, c.steel), box(-0.86, 0.86, 0.72, 1.54, -0.1, -0.08, c.green)]; for (const s of [-1, 1]) P.push(box(s * 0.78 - 0.06, s * 0.78 + 0.06, 0, 0.6, -0.06, 0.06, c.steel), box(s * 0.78 - 0.1, s * 0.78 + 0.1, 0, 0.08, -0.34, 0.34, c.steelLo), box(s * 0.95 - 0.03, s * 0.95 + 0.03, 0.6, 1.64, -0.12, 0.12, c.steel));
  const X = [-0.63, -0.21, 0.21, 0.63], knobs = X.map((x) => { P.push(at(cylZ(0.17, 0.03, c.paper, 20), x, 1.02, -0.11)); for (let k = -1; k <= 1; k++) P.push(box(x + k * 0.13 - 0.02, x + k * 0.13 + 0.02, 1.2 - Math.abs(k) * 0.04, 1.25 - Math.abs(k) * 0.04, -0.12, -0.1, c.paper)); const g = group(cylZ(0.1, 0.1, c.ink, 16), box(-0.035, 0.035, -0.1, 0.165, -0.1, -0.04, c.red)); P.push(at(g, x, 1.02, -0.15)); return g; });
  const lamps = X.map((x, i) => { P.push(at(cylZ(0.075, 0.05, c.ink, 14), x, 1.4, -0.11)); const b = at(cylZ(0.06, 0.05, c.litW, 14), x, 1.4, -0.125); P.push(b); return b; }); for (const x of X) P.push(box(x - 0.13, x + 0.13, 0.75, 0.81, -0.11, -0.1, c.paper));
  return { obj: group(P), tick: (t) => { const u = mod(t, 8); knobs.forEach((g, i) => { const v = u - i * 2, on = smooth(0.2, 0.5, v) * (1 - smooth(1.7, 2, v)); g.rotation.z = 0.8 - 1.6 * on; lamps[i].visible = on > 0.6; }); } };
});

// ELOOP: the 2D drawing's signpost whose arrow curls round and points back at itself. A light runs along the arrow, round and round.
def('kv-eloop', 'Signpost that points at itself', 'Eloop Signpost', 'A signpost whose arrow goes up, round and back to its own board. A link can point to a link that points to the first; after forty of them the system stops following and says: too many levels.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.36, 0.1, c.steelLo, 20), 0, 0.05, 0), at(cylY(0.26, 0.08, c.steel, 20), 0, 0.14, 0), at(cylY(0.06, 0.8, c.steel, 12), 0, 0.55, 0), box(-0.66, 0.66, 0.84, 1.18, -0.07, 0.07, c.red), box(-0.7, 0.7, 0.8, 0.85, -0.085, 0.085, c.paper), box(-0.7, 0.7, 1.17, 1.22, -0.085, 0.085, c.paper), box(-0.7, -0.65, 0.8, 1.22, -0.085, 0.085, c.paper), box(0.65, 0.7, 0.8, 1.22, -0.085, 0.085, c.paper)];
  const R0 = 0.4; P.push(rod([0.4, 1.2, 0], [0.4, 1.4, 0], 0.065, c.paper, 12), at(ring(R0, 0.065, c.paper, PI), 0, 1.4, 0), rod([-0.4, 1.4, 0], [-0.4, 1.36, 0], 0.065, c.paper, 12), flat([[-0.6, 1.42], [-0.2, 1.42], [-0.4, 1.21]], -0.07, 0.07, c.paper)); // up out of the board on the right, over, and its head down on the board at the left
  for (const x of [-0.36, -0.12, 0.12, 0.36]) P.push(flat([[x - 0.1, 0.92], [x - 0.02, 0.92], [x + 0.1, 1.01], [x - 0.02, 1.1], [x - 0.1, 1.1], [x + 0.02, 1.01]], -0.09, -0.07, c.paper)); // chevrons along the board, toward the arrow's root
  const bead = ball(0.1, c.litW); P.push(bead); return { obj: group(P), tick: (t) => { const u = mod(t / 2.6, 1), a = PI * smooth(0, 0.62, u); if (u < 0.62) at(bead, Math.cos(a) * R0, 1.4 + Math.sin(a) * R0, -0.03); else at(bead, -0.4 + 0.8 * ((u - 0.62) / 0.38), 1.01, -0.1); } };
});

// The table of open files: the 2D drawing's ticket dispenser with a bright stub sticking out of its slot; here on a pole. 0, 1 and 2 are always taken, so the next number is 3.
def('ke-fdtable', 'Ticket dispenser on a pole', 'FD Ticket Dispenser', 'A dispenser that hands out numbers. A program that opens a file gets a small number to ask for it by. The first three are taken before it begins, so the first ticket it draws is nearly always a 3.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.38, 0.09, c.steelLo, 20), 0, 0.045, 0), at(cylY(0.055, 0.86, c.steel, 12), 0, 0.5, 0), at(cylX(0.38, 0.4, c.red, 24), 0, 1.24, 0), at(cylX(0.4, 0.05, c.steel, 24), -0.21, 1.24, 0), at(cylX(0.4, 0.05, c.steel, 24), 0.21, 1.24, 0), box(-0.2, 0.2, 0.92, 1.33, -0.44, 0.0, c.red), box(-0.23, 0.23, 0.9, 0.95, -0.47, 0.0, c.steel)];
  P.push(box(-0.035, 0.035, 1.55, 1.8, -0.02, 0.03, c.steel), box(-0.36, 0.36, 1.76, 2.2, -0.05, 0.04, c.steel), box(-0.31, 0.31, 1.81, 2.15, -0.065, -0.05, c.ink), digit(3, 0, 1.98, -0.066, 0.056, c.litG)); // the sign above, with the number that is next
  const stub = group(box(-0.15, 0.15, -0.4, 0, -0.02, 0.0, c.paper), box(-0.15, 0.15, -0.4, -0.37, -0.025, 0.0, c.red), digit(3, 0, -0.21, -0.021, 0.045, c.ink)); P.push(at(stub, 0, 0.95, -0.4));
  return { obj: group(P), tick: (t) => { const u = mod(t, 5); stub.position.y = 0.95 + 0.34 * (1 - smooth(0.4, 1.4, u)); stub.rotation.x = -0.08 * Math.sin(t * 2) * smooth(1.4, 1.8, u); stub.position.y += 0.34 * smooth(4.7, 5, u); } };
});

// Mount points: the 2D drawing's iron post in a round foot with two blades pointing opposite ways. A third blade is put on the post and taken off again: mount, unmount.
def('ke-vfs-mount', 'Signpost with loose blades', 'VFS Mount Signpost', 'A signpost with blades that slide on and off its post. A disk, a phone or a folder on another machine gets a blade, and from then on it is simply one more way to walk; taken off, the way is gone.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.4, 0.1, c.steelLo, 20), 0, 0.05, 0), at(cylY(0.28, 0.08, c.steel, 20), 0, 0.14, 0), at(cylY(0.06, 1.9, c.steel, 12), 0, 1.05, 0)];
  const blade = (s, m, len) => { const g = group(flat([[-0.16, -0.14], [len - 0.18, -0.14], [len, 0], [len - 0.18, 0.14], [-0.16, 0.14]].map(([x, y]) => [x * s, y]), -0.05, 0.05, m), at(cylY(0.1, 0.34, c.steel, 14), 0, 0, 0)); for (const [a, b] of [[0.18, 0.3], [0.35, 0.56]]) g.add(box(Math.min(a * s, b * s), Math.max(a * s, b * s), -0.035, 0.035, -0.062, -0.05, c.paper)); return g; };
  P.push(at(blade(-1, c.green, 0.86), 0, 0.94, 0), at(blade(1, c.blue, 0.94), 0, 1.3, 0)); const third = at(blade(-1, c.amber, 0.8), 0, 1.66, 0); P.push(third);
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), k = smooth(5.0, 5.8, u) * (1 - smooth(8.0, 8.8, u)); third.position.y = 1.66 + 0.5 * k; third.rotation.y = 0.5 * smooth(5.2, 6.4, u) * (1 - smooth(7.4, 8.4, u)); third.visible = !(u > 6.2 && u < 7.6); } };
});

// The superblock: the 2D drawing's stepped plinth with a brass plaque, and the root folder's slash on top of it as a monument.
def('kv-superblock', 'Stone plinth with a slash on top', 'Superblock Plinth', 'A stone plinth with a brass plaque, and on it a large slash. The first record of a filesystem says what it is, how large its blocks are and where the root is; without it the rest is only bytes.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.16, -0.55, 0.55, c.stoneLo), box(-0.78, 0.78, 0.16, 0.32, -0.45, 0.45, c.stone), box(-0.62, 0.62, 0.32, 1.06, -0.34, 0.34, c.stone), box(-0.72, 0.72, 1.06, 1.17, -0.42, 0.42, c.stoneHi), box(-0.44, 0.44, 0.42, 0.96, -0.38, -0.34, c.brass), box(-0.4, 0.4, 0.46, 0.92, -0.39, -0.38, c.brassLo)];
  for (const [y, w] of [[0.8, 0.6], [0.67, 0.44], [0.54, 0.52]]) P.push(box(-0.3, -0.3 + w, y - 0.03, y + 0.03, -0.4, -0.39, c.paper));
  P.push(box(-0.4, 0.4, 1.17, 1.25, -0.24, 0.24, c.stoneLo), flat([[-0.32, 1.25], [-0.1, 1.25], [0.34, 2.08], [0.12, 2.08]], -0.12, 0.12, c.stoneHi)); const edge = flat([[-0.27, 1.29], [-0.16, 1.29], [0.23, 2.04], [0.12, 2.04]], -0.13, -0.12, c.litW); P.push(edge);
  return { obj: group(P), tick: (t) => { edge.visible = mod(t, 5) < 4.6; } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order. The two signposts never stand in one picture.
const LEFT = ['kv-dentry-drawer', 'kv-inode-rack', 'kv-fileops', 'kv-superblock', 'kv-pathwalk'], ALL = [...LEFT, 'kv-eloop', 'ke-fdtable', 'ke-vfs-mount'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'desk', mount: 'floor', at: [4.72, 0, 2.6], yaw: -18, scale: 0.86, label: 'on the plates before the clerk\'s desk', only: ['ke-fdtable', 'ke-vfs-mount', 'kv-eloop'] },
  { id: 'left', mount: 'floor', at: [-2.55, 0, 2.6], yaw: 14, scale: 0.86, label: 'left of the points, before the switchboard\'s post', only: LEFT },
  { id: 'right', mount: 'floor', at: [2.6, 0, 2.6], yaw: -10, scale: 0.86, label: 'right of the points', only: LEFT },
  // seen alone only: nearer, on the plates
  { id: 'near', mount: 'floor', at: [-1.95, 0, 1.6], yaw: 10, scale: 0.95, label: 'on the plates left of the track', mix: false, prefer: ALL },
];
}
