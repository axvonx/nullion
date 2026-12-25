// Userspace's props as three.js objects on the avenue at night (userspace/a3t, the picked shot). The game's own prop types
// (src/layers/userspace.ts, their Field Manual entries), each the same thing as its 2D drawing, built as street furniture
// and big enough to be read (owner: "props should never grow tiny, when too small, just make the model itself logically
// larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// The shot: eye 1.7 m at x -2.5, z 0; screen x = 215 + 130 (x + 2.5) / z, y = 98 + 130 (1.7 - y) / z. Left pavement top 0.15
// from x -8.3 out, its kerb x -8.3 to -8.0 (0.16); the corner building's front at z 7 (left of x -9), its street side at
// x -9 from z 7; the El's near girder x 5.3 to 5.5, top 7.5, its bents at z 8, 17, 26. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'userspace/a3t';
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, r2 = r) => new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), m); // r2: its top
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = Math.PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = Math.PI / 2; return c; };
const dome = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
// a flat outline (three's x, y) made solid from scene z0 to z1
const solid = (shape, z0, z1, m, seg = 10) => { const g = new THREE.ExtrudeGeometry(shape, { depth: z1 - z0, bevelEnabled: false, curveSegments: seg }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return solid(s, z0, z1, m); };
// a box whose top (r) and bottom (b) corners are rounded, seen from the front
const rbox = (x0, x1, y0, y1, z0, z1, r, m, b = r) => {
  const s = new THREE.Shape(), Q = Math.PI / 2; s.moveTo(x0 + b, y0); s.lineTo(x1 - b, y0); if (b) s.absarc(x1 - b, y0 + b, b, -Q, 0); s.lineTo(x1, y1 - r); s.absarc(x1 - r, y1 - r, r, 0, Q);
  s.lineTo(x0 + r, y1); s.absarc(x0 + r, y1 - r, r, Q, 2 * Q); s.lineTo(x0, y0 + b); if (b) s.absarc(x0 + b, y0 + b, b, 2 * Q, 3 * Q);
  return solid(s, z0, z1, m, 5);
};
// a strip of paper: its middle line in x, y, this thick, as wide as z0 to z1
const ribbon = (pts, th, z0, z1, m) => {
  const side = (s) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (s * th * (b[1] - a[1])) / L / 2, p[1] + (s * th * (b[0] - a[0])) / L / 2]; });
  return flat([...side(1), ...side(-1).reverse()], z0, z1, m);
};
const smooth = (u) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const DIGIT = ['####.##.##.####', '.#.##..#..#.###', '###..#####..###', '###..####..####', '#.##.####..#..#', '####..###..####', '####..####.####', '###..#..#..#..#', '####.#####.####', '####.####..####']; // 3 x 5
/** One numeral as small blocks, c metres a block, its left bottom corner at x, y, its face on z. */
const numeral = (n, x, y, c, z, m, d = 0.02) => { const B = K.boxes(m); [...DIGIT[n]].forEach((q, i) => { if (q === '#') { const X = x + (i % 3) * c, Y = y + (4 - Math.floor(i / 3)) * c; B.add(X, X + c, Y, Y + c, z, z + d); } }); return B.build(); };

// Standard output: the 2D drawing's red hydrant, bright red caps, dark grey foot. Its front cap carries a 1, stdout's number.
P3.def('us-hydrant', { layer: 'userspace', name: 'Fire hydrant, outlet 1', game: 'Stdout Hydrant', mount: 'floor',
  how: 'A stout red fire hydrant with bright caps on its three outlets. The one in front is number 1: that is where everything comes out.',
  build: ({ M }) => {
    const red = M('car', { colour: '#a83228', fill: 0.35 }), hot = M('beacon', { colour: '#d0604c', fill: 0.45 }), foot = M('steel', { colour: '#5a6068' }), white = M('lamp', { colour: '#f0ece0', fill: 0.8 }), P = [];
    P.push(at(cylY(0.46, 0.12, foot, 20), 0, 0.06, 0), at(cylY(0.36, 0.1, red, 20), 0, 0.17, 0), at(cylY(0.3, 0.8, red, 20), 0, 0.6, 0));
    P.push(at(cylY(0.38, 0.1, hot, 20), 0, 1.05, 0), at(dome(0.33, red), 0, 1.1, 0), at(cylY(0.14, 0.08, hot, 14), 0, 1.44, 0), at(cylY(0.09, 0.12, hot, 5), 0, 1.53, 0));
    P.push(at(cylX(0.16, 0.96, red), 0, 0.72, 0)); for (const s of [-1, 1]) P.push(at(cylX(0.22, 0.12, hot), s * 0.5, 0.72, 0), at(cylX(0.08, 0.08, hot, 5), s * 0.59, 0.72, 0));
    P.push(at(cylZ(0.24, 0.24, red), 0, 0.66, -0.34), at(cylZ(0.3, 0.1, hot, 24), 0, 0.66, -0.47), numeral(1, -0.105, 0.485, 0.07, -0.535, white));
    const g = group(P); g.scale.setScalar(0.82); return group(g); // about 1.3 m tall
  } });

// A system call: the 2D drawing's blue callbox, cyan screen, grey roof edge and a teal beacon that blinks on top.
P3.def('us-callbox', { layer: 'userspace', name: 'Blue call booth', game: 'Syscall Booth', mount: 'floor',
  how: 'A tall blue emergency booth with a lit cyan screen, a handset on its hook under it and a beacon turning over on the roof: pick up, and you are through to the kernel.',
  build: ({ M }) => {
    const blue = M('awnB', { colour: '#4668b4', fill: 0.4 }), deep = M('awnB', { colour: '#24386e' }), grey = M('stone', { colour: '#9a9ea2' }), base = M('steel', { colour: '#4a4e58' }), dark = M('sign', { colour: '#14151c', fill: 0 });
    const lit = M('neonC', { colour: '#93cecc', emissive: '#93cecc' }), dim = M('crown', { colour: '#1f565e', fill: 0.5 }), line = M('crown', { colour: '#1f565e', fill: 0.3 }), P = [];
    P.push(box(-0.52, 0.52, 0, 0.16, -0.46, 0.46, base), box(-0.42, 0.42, 0.16, 2.06, -0.36, 0.36, blue));
    for (const x of [-0.42, 0.42]) for (const z of [-0.36, 0.36]) P.push(box(x - 0.05, x + 0.05, 0.16, 2.06, z - 0.05, z + 0.05, blue)); // corner posts
    P.push(box(-0.3, 0.3, 0.3, 0.78, -0.375, -0.36, deep)); for (const s of [-1, 1]) P.push(box(s * 0.42 - 0.012, s * 0.42 + 0.012, 0.3, 1.9, -0.24, 0.24, deep)); // panels
    P.push(box(-0.35, 0.35, 1.28, 1.94, -0.4, -0.36, dark), box(-0.27, 0.27, 1.36, 1.86, -0.42, -0.4, lit), box(-0.19, 0.19, 1.68, 1.74, -0.432, -0.42, line), box(-0.19, 0.06, 1.5, 1.56, -0.432, -0.42, line));
    // the handset lies across its hook, its two ends turned to the box
    P.push(box(-0.06, 0.06, 0.92, 1.06, -0.46, -0.36, dark), box(-0.3, 0.3, 1.02, 1.12, -0.54, -0.44, grey)); for (const s of [-1, 1]) P.push(box(s * 0.24 - 0.07, s * 0.24 + 0.07, 0.94, 1.12, -0.54, -0.38, grey));
    P.push(box(-0.56, 0.56, 2.06, 2.18, -0.5, 0.5, grey), box(-0.4, 0.4, 2.18, 2.28, -0.34, 0.34, blue), at(cylY(0.19, 0.06, grey), 0, 2.31, 0));
    const lamp = (m) => group(at(cylY(0.14, 0.12, m), 0, 2.4, 0), at(dome(0.14, m), 0, 2.46, 0)), on = lamp(lit), off = lamp(dim); P.push(on, off);
    return { obj: group(P), tick: (t) => { on.visible = (((t / 1.8) % 1) + 1) % 1 < 0.5; off.visible = !on.visible; } }; // the same lamp, lit or not
  } });

// fork(): the 2D drawing's grey post with two green and white blades, the upper to the left, the lower to the right.
P3.def('us-fork', { layer: 'userspace', name: 'Signpost with two ways', game: 'Fork Signpost', mount: 'floor',
  how: 'One grey post and two green blades, one pointing left and one right. Whoever comes to it goes both ways.',
  build: ({ M }) => {
    const post = M('stone', { colour: '#90949a' }), foot = M('steel', { colour: '#5a6068' }), green = M('awnG', { colour: '#437746', fill: 0.25 }), white = M('lamp', { colour: '#e1ded5', fill: 0.35 }), P = [];
    P.push(at(cylY(0.26, 0.1, foot), 0, 0.05, 0), at(cylY(0.13, 0.16, foot), 0, 0.17, 0), at(cylY(0.065, 2.56, post, 12), 0, 1.38, 0), at(new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), post), 0, 2.7, 0));
    const blade = (s, y) => { // s: the way it points; the white plate shows as a rim round the green one, an arrow on it
      const p = (x0, x1, h, tip) => [[s * x0, y - h], [s * x1, y - h], [s * (x1 + tip), y], [s * x1, y + h], [s * x0, y + h]];
      P.push(flat(p(-0.16, 0.9, 0.27, 0.3), -0.1, -0.065, white), flat(p(-0.11, 0.875, 0.215, 0.24), -0.12, -0.1, green));
      P.push(box(Math.min(s * 0.08, s * 0.58), Math.max(s * 0.08, s * 0.58), y - 0.055, y + 0.055, -0.14, -0.12, white), flat([[s * 0.56, y - 0.16], [s * 0.86, y], [s * 0.56, y + 0.16]], -0.14, -0.12, white));
      P.push(box(-0.09, 0.09, y - 0.08, y + 0.08, -0.065, 0.085, foot)); // the clamp round the post
    };
    blade(-1, 2.33); blade(1, 1.74);
    return group(P);
  } });

// Resource accounting: the 2D drawing's square grey meter on a post, black face, glowing green readout.
P3.def('us-meter', { layer: 'userspace', name: 'Parking meter for the processor', game: 'Usage Meter', mount: 'floor',
  how: 'A square grey parking meter with a black face. Its green bars rise and fall with how much of the machine you are using, and it charges for all of it.',
  build: ({ M }) => {
    const grey = M('stone', { colour: '#9a9ea2' }), post = M('steel', { colour: '#6a7078' }), dark = M('sign', { colour: '#14151c', fill: 0 }), green = M('awnG', { colour: '#6e9e63', emissive: '#6e9e63' }), brass = M('lampLo', { colour: '#c68b39' }), P = [];
    P.push(at(cylY(0.26, 0.1, post), 0, 0.05, 0), at(cylY(0.085, 1.16, post, 12), 0, 0.68, 0), at(cylY(0.16, 0.12, post), 0, 1.2, 0));
    P.push(rbox(-0.4, 0.4, 1.24, 2.1, -0.22, 0.22, 0.14, grey, 0.05), box(-0.32, 0.32, 1.52, 1.98, -0.245, -0.22, dark));
    P.push(box(-0.03, 0.03, 1.31, 1.45, -0.24, -0.22, dark), at(cylZ(0.07, 0.08, brass, 12), 0.2, 1.38, -0.25)); // coin slot, knob
    const bars = [0, 1, 2, 3].map((k) => { const b = box(-0.055, 0.055, 0, 0.36, -0.265, -0.245, green); at(b, -0.21 + k * 0.14, 1.57, 0); P.push(b); return b; });
    return { obj: group(P), tick: (t) => bars.forEach((b, k) => { b.scale.y = 0.56 + 0.3 * Math.sin(t * (0.9 + 0.23 * k) + k * 1.9) + 0.13 * Math.sin(t * 2.1 + k * 2.6); }) };
  } });

// Process ids: the 2D drawing's red cast-iron ticket machine on a kerb post, a curled white stub hanging from its slot.
P3.def('us-pidpunch', { layer: 'userspace', name: 'Take a number', game: 'PID Ticket Dispenser', mount: 'floor',
  how: 'A red iron ticket machine on a post. It counts up, one number for every program that starts, and a paper ticket curls from its slot. Nobody has ever been served.',
  build: ({ M }) => {
    const red = M('car', { colour: '#a83228', fill: 0.35 }), grey = M('stone', { colour: '#90949a' }), post = M('steel', { colour: '#5a6068' }), dark = M('sign', { colour: '#14151c', fill: 0 }), num = M('lamp', { colour: '#efdf91', emissive: '#d8c070' }), paper = M('stone', { colour: '#e1ded5', fill: 0.6 }), P = [];
    P.push(at(cylY(0.3, 0.1, post, 18), 0, 0.05, 0), at(cylY(0.13, 0.6, post, 12), 0, 0.38, 0), at(cylY(0.13, 0.12, grey, 16, 0.26), 0, 0.72, 0));
    P.push(rbox(-0.38, 0.38, 0.76, 1.9, -0.26, 0.26, 0.3, red, 0.04), rbox(-0.42, 0.42, 0.76, 0.88, -0.3, 0.3, 0.03, grey, 0));
    P.push(box(-0.33, 0.33, 1.32, 1.7, -0.285, -0.26, dark), box(-0.26, 0.26, 1.08, 1.17, -0.3, -0.26, dark), box(-0.3, 0.3, 1.17, 1.22, -0.33, -0.26, grey));
    // the ticket: out of the slot, over, down past the front and curled up at its end; drawn from the side, then turned
    const pts = [[0.24, 1.12], [0.32, 1.13], [0.39, 1.1], [0.42, 1.03], [0.43, 0.9], [0.43, 0.76], [0.44, 0.64], [0.48, 0.56], [0.55, 0.54], [0.6, 0.6], [0.57, 0.67]];
    const curve = new THREE.CatmullRomCurve3(pts.map(([a, b]) => new THREE.Vector3(a, b, 0))).getPoints(36).map((p) => [p.x, p.y]);
    const tk = group(ribbon(curve, 0.02, -0.17, 0.17, paper)); tk.rotation.y = -Math.PI / 2; P.push(tk, box(-0.1, 0.1, 0.84, 0.88, -0.452, -0.44, dark), box(-0.1, 0.1, 0.75, 0.79, -0.452, -0.44, dark));
    const c = 0.054, digits = [0, 1, 2].map((k) => DIGIT.map((_, n) => { const m = numeral(n, -0.297 + k * 4 * c, 1.375, c, -0.305, num); P.push(m); return m; }));
    return { obj: group(P), tick: (t) => { const n = 412 + (((Math.floor(t / 2.4) % 500) + 500) % 500); digits.forEach((d, k) => { const v = Math.floor(n / [100, 10, 1][k]) % 10; d.forEach((m, i) => { m.visible = i === v; }); }); } };
  } });

// The terminal: the 2D drawing's grey CRT on a sloped keyboard desk and pedestal, green text and a block cursor.
P3.def('us-tty', { layer: 'userspace', name: 'Terminal on its pedestal', game: 'Teletype Terminal', mount: 'floor',
  how: 'A heavy grey terminal on a pedestal, out on the pavement for anyone to use. Somebody has left it logged in: line after line of green, and a block cursor that never stops.',
  build: ({ M }) => {
    const grey = M('stone', { colour: '#a8aaa8' }), low = M('steel', { colour: '#6a7078' }), dark = M('sign', { colour: '#14151c', fill: 0 }), green = M('awnG', { colour: '#6e9e63', emissive: '#6e9e63' }), P = [];
    P.push(rbox(-0.42, 0.42, 0, 0.1, -0.36, 0.36, 0.04, low, 0), box(-0.24, 0.24, 0.1, 0.64, -0.18, 0.22, low));
    // the desk: its side seen as a wedge, low at the front; keys on the slope
    const desk = group(flat([[-0.32, 0.62], [0.5, 0.62], [0.5, 0.7], [0.08, 0.84], [-0.32, 0.84]], -0.6, 0.6, grey)); desk.rotation.y = -Math.PI / 2; P.push(desk);
    const keys = group(); for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) keys.add(box(-0.5 + k * 0.127, -0.4 + k * 0.127, 0, 0.035, 0.03 + r * 0.115, 0.115 + r * 0.115, dark));
    at(keys, 0, 0.7, -0.49); keys.rotation.x = Math.atan2(0.14, 0.42); P.push(keys);
    // the tube's case, stepped in to the back, a foot under it, the screen sunk in its bezel
    P.push(box(-0.3, 0.3, 0.84, 0.9, -0.02, 0.3, low), box(-0.44, 0.44, 1.0, 1.62, 0.3, 0.52, low), rbox(-0.6, 0.6, 0.9, 1.74, 0, 0.3, 0.08, grey));
    P.push(rbox(-0.6, 0.6, 0.9, 1.74, -0.06, 0, 0.08, grey), box(-0.49, 0.49, 1.03, 1.65, -0.075, -0.06, dark));
    const U = 0.082, X0 = -0.41, bar = (r) => { const b = box(0, 1, 0, 0.075, -0.09, -0.075, green); at(b, X0, 1.52 - r * 0.145, 0); P.push(b); return b; };
    const rows = [0, 1, 2].map(bar), cur = box(0, 0.09, 0, 0.1, -0.092, -0.075, green); P.push(cur);
    const LEN = [6, 3, 8, 4, 7, 2, 5]; // the lines, over and over
    const g = group(P); g.scale.setScalar(1.28); // a public one, 2.2 m tall
    return { obj: group(g), tick: (t) => { // a line is typed at the bottom, then all move up one
      const T = (((t / 3.2) % 7) + 7) % 7, n = Math.floor(T), typed = Math.min(LEN[n], Math.floor(((T - n) / 0.7) * (LEN[n] + 1)));
      rows.forEach((b, r) => { const w = r === 2 ? typed : LEN[(n - 2 + r + 7) % 7]; b.visible = w > 0; b.scale.x = Math.max(0.01, w * U); });
      at(cur, X0 + typed * U + 0.02, 1.52 - 2 * 0.145 - 0.012, 0); cur.visible = T - n < 0.75 || Math.floor(t * 3.8) % 2 === 0;
    } };
  } });

// Signals: the 2D drawing's tall grey pole and its red pennant in two reds, waving.
P3.def('us-signal', { layer: 'userspace', name: 'Red pennant on a pole', game: 'Signal Pennant', mount: 'floor',
  how: 'A long red pennant on a tall grey pole, up where the whole avenue can see it. When it is out, every process drops what it is doing and looks.',
  build: ({ M }) => {
    const pole = M('stone', { colour: '#a8aaa8' }), foot = M('steel', { colour: '#5a6068' }), brass = M('lampLo', { colour: '#deb95c' }), P = [];
    const near = M('beacon', { colour: '#d6705c', fill: 0.7, side: THREE.DoubleSide }), far = M('car', { colour: '#8a2c24', fill: 0.6, side: THREE.DoubleSide });
    P.push(box(-0.2, 0.2, 0, 0.14, -0.2, 0.2, foot), at(cylY(0.13, 0.2, foot), 0, 0.24, 0), at(cylY(0.07, 3.75, pole, 12, 0.055), 0, 1.975, 0), at(new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), brass), 0, 3.92, 0));
    for (const y of [2.62, 3.62]) P.push(at(cylY(0.085, 0.07, foot, 12), 0, y, 0)); // the two rings that hold the cloth
    // the cloth flies to the left: u 0 at the pole, 1 at the tip; two pieces that share their seam
    const LEN = 2.5, N = 16, pieces = [[0, 0.45, near], [0.45, 1, far]].map(([a, b, m]) => {
      const g = new THREE.BufferGeometry(), idx = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3));
      for (let i = 0; i < N; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
      g.setIndex(idx); P.push(new THREE.Mesh(g, m)); return { g, a, b };
    });
    const wave = (t) => { for (const { g, a, b } of pieces) {
      const p = g.attributes.position; for (let i = 0; i <= N; i++) {
        const u = a + ((b - a) * i) / N, amp = Math.min(1, u * 2.2), y = 3.12 - 0.1 * u + 0.13 * amp * Math.sin(t * 2.6 - u * 7), z = 0.24 * amp * Math.sin(t * 2.6 - u * 7 + 1.1), h = 0.5 - 0.36 * u;
        p.setXYZ(2 * i, -0.05 - u * LEN, y + h, z); p.setXYZ(2 * i + 1, -0.05 - u * LEN, y - h, z);
      }
      p.needsUpdate = true; g.computeVertexNormals(); } };
    wave(0); for (const { g } of pieces) { g.boundingBox = new THREE.Box3(new THREE.Vector3(-LEN - 0.05, 2.5, -0.25), new THREE.Vector3(0, 3.7, 0.25)); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere()); } // room for the whole wave
    return { obj: group(P), tick: wave };
  } });

// The journal: the 2D drawing's iron teleprinter, a paper reel under glass on top, the strip spilling into a wire basket.
P3.def('us-logdrum', { layer: 'userspace', name: 'Ticker printer and its basket', game: 'Journal Ticker', mount: 'floor',
  how: 'An iron printer with a reel of paper turning under a glass dome. It writes down everything that happens on the avenue, on one endless strip that runs into a wire basket.',
  build: ({ M }) => {
    const iron = M('steel', { colour: '#6a7078' }), edge = M('stone', { colour: '#9a9ea2' }), dark = M('sign', { colour: '#14151c', fill: 0 }), glass = M('crown', { colour: '#367e84', fill: 0.4, side: THREE.DoubleSide }), rim = M('neonC', { colour: '#93cecc', fill: 0.5 });
    const paper = M('stone', { colour: '#e1ded5', fill: 0.6 }), ink = M('sign', { colour: '#1a1a20', fill: 0 }), brass = M('lampLo', { colour: '#c68b39' }), wire = M('stone', { colour: '#90949a' }), P = [];
    for (const x of [-0.6, -0.02]) for (const z of [-0.26, 0.26]) P.push(box(x - 0.08, x + 0.08, 0, 0.14, z - 0.08, z + 0.08, dark));
    P.push(box(-0.7, 0.08, 0.14, 1.22, -0.36, 0.36, iron), box(-0.75, 0.13, 1.22, 1.32, -0.41, 0.41, edge), box(-0.75, 0.13, 0.14, 0.22, -0.41, 0.41, edge));
    P.push(box(-0.62, 0, 0.88, 1.1, -0.385, -0.36, dark)); for (let k = 0; k < 5; k++) P.push(at(cylZ(0.042, 0.06, edge, 10), -0.55 + k * 0.12, 0.66, -0.38), at(cylZ(0.042, 0.06, edge, 10), -0.55 + k * 0.12, 0.5, -0.38)); // the window, two rows of keys
    // the dome: its back half as a shell and a bright hoop, so the reel shows; the reel on a stand, its two slots turning
    const cx = -0.31, cy = 1.72, shell = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 12, Math.PI, Math.PI), glass); at(shell, cx, cy, 0); P.push(shell, at(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 8, 32), rim), cx, cy, 0));
    P.push(box(cx - 0.3, cx + 0.3, 1.32, 1.38, -0.2, 0.2, brass), box(cx - 0.045, cx + 0.045, 1.38, cy, 0.09, 0.14, iron));
    const reel = group(at(cylZ(0.3, 0.14, paper, 28), 0, 0, 0), at(cylZ(0.085, 0.32, iron, 12), 0, 0, 0.0)); for (const k of [-1, 1]) reel.add(box(k * 0.19 - 0.075, k * 0.19 + 0.075, -0.03, 0.03, -0.08, -0.07, ink)); // two slots, on one line through the hub
    P.push(at(reel, cx, cy, 0));
    // the strip: out of the slot in its right side, over and down into the basket; its marks run along with it
    P.push(box(0.08, 0.11, 0.92, 1.04, -0.2, 0.12, dark));
    const C = new THREE.CatmullRomCurve3([[0.04, 0.98], [0.2, 1.0], [0.34, 0.96], [0.42, 0.84], [0.44, 0.66], [0.43, 0.46], [0.46, 0.3], [0.42, 0.14]].map(([a, b]) => new THREE.Vector3(a, b, 0)));
    P.push(ribbon(C.getSpacedPoints(40).map((p) => [p.x, p.y]), 0.024, -0.16, 0.08, paper));
    const marks = [0, 1, 2, 3, 4, 5].map((k) => { const m = box(-0.028, 0.028, 0.008, 0.02, k % 2 ? -0.12 : -0.13, k % 2 ? 0.0 : 0.05, ink); P.push(m); return m; });
    // the basket: rims, corner wires and uprights, a floor, and the paper already in it
    const bx0 = 0.2, bx1 = 0.68, bz = 0.26, w = 0.018, H = 0.56;
    for (const y of [0.03, 0.3, H]) for (const z of [-bz, bz]) P.push(box(bx0 - w, bx1 + w, y - w, y + w, z - w, z + w, wire)); for (const y of [0.03, 0.3, H]) for (const x of [bx0, bx1]) P.push(box(x - w, x + w, y - w, y + w, -bz, bz, wire));
    for (let k = 0; k <= 3; k++) { const x = bx0 + ((bx1 - bx0) * k) / 3; for (const z of [-bz, bz]) P.push(box(x - w, x + w, 0, H, z - w, z + w, wire)); }
    for (const z of [-bz / 3, bz / 3]) P.push(box(bx1 - w, bx1 + w, 0, H, z - w, z + w, wire));
    P.push(box(bx0, bx1, 0.02, 0.045, -bz, bz, wire), ribbon(Array.from({ length: 25 }, (_, i) => [0.24 + (i / 24) * 0.4, 0.15 + 0.075 * Math.sin((i / 24) * Math.PI * 5)]), 0.03, -0.2, 0.16, paper), box(0.24, 0.64, 0.045, 0.09, -0.21, 0.2, paper));
    return { obj: group(P), tick: (t) => {
      reel.rotation.z = -t * 0.9;
      marks.forEach((m, k) => { const u = (((t * 0.09 + k / 6) % 1) + 1) % 1, p = C.getPointAt(u), d = C.getTangentAt(u); m.position.set(p.x, p.y, 0); m.rotation.z = Math.atan2(d.y, d.x); }); // it starts and ends out of sight, inside the printer and in the pile
    } };
  } });

// Joined into the one P3.seat call of this version (userspace.critters.js). In the mix each seat is filled in this order.
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'el', mount: 'floor', at: [5.4, 7.5, 14.4], yaw: 0, label: 'up on the El, on its near girder', only: ['us-signal', 'us-fork'], prefer: ['us-signal'] },
  { id: 'under-el', mount: 'floor', at: [4.9, 0, 13.2], yaw: -24, label: 'under the El, at the right', only: ['us-tty', 'us-logdrum', 'us-callbox'] },
  { id: 'kerb', mount: 'floor', at: [-8.42, 0.16, 7.5], yaw: 28, label: 'at the kerb, past the corner', only: ['us-hydrant', 'us-meter', 'us-pidpunch'] },
  { id: 'shop', mount: 'floor', at: [-11.05, 0.15, 6.1], yaw: 22, label: 'before the corner shop, at the left', only: ['us-hydrant', 'us-meter', 'us-pidpunch'] },
  // seen alone only: nearer, on the pavement before the lit shop, and at the corner (the pennant has the El)
  { id: 'near', mount: 'floor', at: [-9.2, 0.15, 5.4], yaw: 40, label: 'on the pavement, before the lit shop', mix: false, prefer: ['us-hydrant', 'us-callbox', 'us-meter', 'us-pidpunch', 'us-tty', 'us-logdrum'] },
  { id: 'corner', mount: 'floor', at: [-8.8, 0.15, 6.28], yaw: 24, label: 'on the pavement at the street corner', mix: false, only: ['us-fork'], prefer: ['us-fork'] },
];
}
