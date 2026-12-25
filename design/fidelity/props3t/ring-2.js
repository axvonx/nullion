// Ring -2's props as three.js objects in the stopped-time chamber (ring-2/a3t, the picked shot). The game's own prop types (src/layers/ring-2.ts, their
// Field Manual entries), each the same thing as its 2D drawing, and big enough to be read (owner: "props should never grow tiny, when too small, just make
// the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24). In this room time has stopped: every one of them is
// caught in the middle of something, and none of them moves.
// The shot: eye 1.6 m at x 0, z 0; screen x = 150 + 150 x / z, y = 108 + 150 (1.6 - y) / z. The floor runs to z 6.2, three steps up to the dais (0.66) from
// z 7 to the far wall at z 9; niches x 4.4 to 7.6 either side; the dial's bezel is 3.6 m about (0, 4.25). The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'ring-2/a3t', RAD = Math.PI / 180;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, r2 = r) => new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), m); // r2: its top
const cylZ = (r, h, m, seg = 24) => { const c = cylY(r, h, m, seg); c.rotation.x = Math.PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const hoop = (r, w, m) => new THREE.Mesh(new THREE.TorusGeometry(r, w, 8, 36), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
// a flat outline (x, y) made solid from scene z0 to z1
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
// a jagged line of one width through these points, its corners filled
const jag = (pts, w, z0, z1, m) => { const off = (s) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (s * w * (b[1] - a[1])) / L / 2, p[1] + (s * w * (b[0] - a[0])) / L / 2]; }); return flat([...off(1), ...off(-1).reverse()], z0, z1, m); };
const bar = (a, b, w, z0, z1, m) => jag([a, b], w, z0, z1, m);
const greys = (M) => ({ pale: M('steel', { colour: '#c4c4c4', fill: 0.24 }), light: M('steel', { colour: '#9c9c9c', fill: 0.22 }), mid: M('steel', { colour: '#727272', fill: 0.2 }), low: M('stone', { colour: '#505050', fill: 0.2 }), dark: M('iron', { colour: '#0c0c0c', fill: 0 }), lit: M('lamp', { colour: '#f0f0f0', emissive: '#f0f0f0' }) });

P3.def('r2-metronome', { layer: 'ring-2', name: 'Stopped metronome', game: 'Stopped Metronome', mount: 'floor',
  how: 'A tall metronome, its arm held at the far end of a swing. The next tick is due, and has been due ever since the room stopped.',
  build: ({ M }) => {
    const { pale, light, mid, low, dark, lit } = greys(M), P = [];
    P.push(box(-0.72, 0.72, 0, 0.16, -0.46, 0.46, mid), flat([[-0.62, 0.16], [0.62, 0.16], [0.3, 1.72], [-0.3, 1.72]], -0.36, 0.36, light), box(-0.34, 0.34, 1.72, 1.82, -0.4, 0.4, mid));
    P.push(flat([[-0.36, 0.42], [0.36, 0.42], [0.19, 1.6], [-0.19, 1.6]], -0.385, -0.36, dark)); // the open front; its scale beside the arm
    for (let k = 0; k < 4; k++) P.push(box(0.0, 0.17 - k * 0.02, 0.8 + k * 0.2, 0.84 + k * 0.2, -0.4, -0.385, mid));
    const a = group(bar([0, 0], [0, 1.72], 0.075, -0.47, -0.43, lit), flat([[-0.13, 0.98], [0.13, 0.98], [0.19, 1.28], [-0.19, 1.28]], -0.52, -0.4, pale)); at(a, 0, 0.42, 0); a.rotation.z = 26 * RAD; P.push(a, at(cylZ(0.09, 0.14, mid, 14), 0, 0.42, -0.43));
    for (const s of [-1, 1]) for (const z of [-0.3, 0.3]) P.push(box(s * 0.58 - 0.09, s * 0.58 + 0.09, 0, 0.05, z - 0.09, z + 0.09, low));
    const g = group(P); g.scale.setScalar(0.92); return group(g); // 1.8 m tall
  } });

P3.def('r2-spark', { layer: 'ring-2', name: 'Held spark', game: 'Latched Pulse', mount: 'floor',
  how: 'A spark jumping between two metal balls, held half way across. It is still as bright as the moment it was caught.',
  build: ({ M }) => {
    const { pale, light, mid, low, lit } = greys(M), P = [];
    P.push(box(-1.0, 1.0, 0, 0.12, -0.42, 0.42, low), box(-0.92, 0.92, 0.12, 0.26, -0.36, 0.36, light));
    for (const s of [-1, 1]) { P.push(at(cylY(0.17, 0.1, mid), s * 0.66, 0.31, 0), at(cylY(0.075, 0.86, mid, 12), s * 0.66, 0.75, 0), at(ball(0.27, pale), s * 0.66, 1.36, 0)); for (let k = 0; k < 3; k++) P.push(at(cylY(0.16, 0.08, light, 18), s * 0.66, 0.5 + k * 0.19, 0)); } // ribbed insulators
    P.push(jag([[-0.44, 1.36], [-0.24, 1.56], [-0.14, 1.26], [0.06, 1.52], [0.16, 1.2], [0.44, 1.36]], 0.1, -0.05, 0.05, lit));
    return group(P);
  } });

P3.def('r2-smbase', { layer: 'ring-2', name: 'Marker flag', game: 'SMBASE Stake', mount: 'floor',
  how: 'A flag on a stake, stopped in the middle of a flap in a wind that is not there any more. It marks where the hidden mode starts reading.',
  build: ({ M }) => {
    const { light, mid, low } = greys(M), P = [], cloth = M('steel', { colour: '#b8b8b8', fill: 0.24, side: THREE.DoubleSide }), hem = M('steel', { colour: '#5c5c5c', side: THREE.DoubleSide });
    P.push(at(cylY(0.52, 0.16, low, 8), 0, 0.08, 0), at(cylY(0.36, 0.16, mid, 8, 0.28), 0, 0.24, 0), at(cylY(0.06, 2.5, light, 12), 0, 1.5, 0), at(ball(0.11, light), 0, 2.8, 0));
    const strip = (a, b, m) => { const N = 12, g = new THREE.BufferGeometry(), p = [], idx = []; for (let i = 0; i <= N; i++) { const u = i / N, w = Math.min(1, u * 2.5), x = -0.05 - 1.5 * u + 0.07 * w * Math.sin(u * 9), z = 0.2 * w * Math.sin(u * 8.5), h = 0.98 - 0.12 * u, y0 = 1.72 + 0.14 * w * Math.sin(u * 8.5 + 0.8) + 0.05 * u; p.push(x, y0 + h * a, z, x, y0 + h * b, z); if (i < N) { const q = 2 * i; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); return new THREE.Mesh(g, m); };
    P.push(strip(0, 0.32, cloth), strip(0.32, 0.66, hem), strip(0.66, 1, cloth)); // three bands of one cloth, sharing their seams
    return group(P);
  } });

P3.def('r2-domino', { layer: 'ring-2', name: 'Dominoes in mid-fall', game: 'Mid-Cascade', mount: 'floor',
  how: 'A row of dominoes, the first ones falling and the last not hit yet. They have been about to finish for as long as anybody remembers.',
  build: ({ M }) => {
    const { pale, dark } = greys(M), H = 0.86, T = 0.13, W = 0.46, S = 0.36, N = 4, g = group(), th = Array(N).fill(0);
    // each leans on the next one's face: its top corner lies on that face, found by halving
    const over = (a, n) => { const px = H * Math.sin(a), py = H * Math.cos(a), qx = S - T * Math.cos(n), qy = T * Math.sin(n); return (px - qx) * Math.cos(n) - (py - qy) * Math.sin(n); }; // > 0: through the face
    for (let i = N - 3; i >= 0; i--) { let lo = 0, hi = Math.PI / 2; for (let k = 0; k < 40; k++) { const c = (lo + hi) / 2; if (over(c, th[i + 1]) > 0) hi = c; else lo = c; } th[i] = lo; }
    for (let i = 0; i < N; i++) { const d = group(box(-T, 0, 0, H, -W / 2, W / 2, pale), box(-T - 0.012, -T, H / 2 - 0.025, H / 2 + 0.025, -W / 2 + 0.04, W / 2 - 0.04, dark)); // turns about its lower right edge
      const n = [3, 5, 2, 4, 6][i], m = [5, 2, 6, 1, 3][i], at6 = (k) => ({ 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] })[k];
      for (const [k, y] of [[n, H * 0.75], [m, H * 0.25]]) for (const [a, b] of at6(k)) d.add(box(-T - 0.012, -T, y + b * 0.13 - 0.045, y + b * 0.13 + 0.045, a * 0.13 - 0.045, a * 0.13 + 0.045, dark));
      at(d, (i - (N - 1) / 2) * S - 0.1, 0, 0); d.rotation.z = -th[i]; g.add(d); }
    g.rotation.y = 46 * RAD; return group(g);
  } });

P3.def('r2-tseg-fence', { layer: 'ring-2', name: 'Fence round nothing', game: 'TSEG Barricade', mount: 'floor',
  how: 'A short iron fence with a heavy clasp. What it keeps you out of cannot be seen, which is how you know it works.',
  build: ({ M }) => {
    const { pale, light, mid, low, dark } = greys(M), P = [box(-0.72, 0.72, 0, 0.09, -0.2, 0.2, low)];
    for (let k = 0; k < 4; k++) { const x = -0.57 + k * 0.38; P.push(flat([[x - 0.085, 0.09], [x + 0.085, 0.09], [x + 0.085, 0.8], [x, 0.97], [x - 0.085, 0.8]], -0.05, 0.05, light)); }
    for (const y of [0.24, 0.6]) P.push(box(-0.7, 0.7, y, y + 0.1, 0.05, 0.11, mid)); // the rails behind
    P.push(box(-0.27, 0.27, 0.3, 0.68, -0.14, -0.05, mid), box(-0.2, 0.2, 0.36, 0.62, -0.17, -0.14, pale), box(-0.04, 0.04, 0.42, 0.56, -0.18, -0.17, dark));
    return group(P);
  } });

P3.def('r2-coin', { layer: 'ring-2', name: 'Coin on its edge', game: 'Unresolved Bit', mount: 'floor',
  how: 'A big coin standing on its edge in a slot, neither heads nor tails: a bit that has not made up its mind.',
  build: ({ M }) => {
    const { pale, light, mid, low, dark } = greys(M), c = group(cylZ(0.4, 0.1, light, 36), at(hoop(0.35, 0.045, pale), 0, 0, -0.05), at(hoop(0.35, 0.045, pale), 0, 0, 0.05), box(-0.05, 0.07, -0.2, 0.2, -0.075, -0.05, dark), box(-0.15, -0.05, 0.08, 0.16, -0.075, -0.05, dark), box(-0.15, 0.17, -0.26, -0.18, -0.075, -0.05, dark)); // a 1 on this side
    at(c, 0, 0.57, 0); c.rotation.y = 24 * RAD; c.rotation.order = 'YXZ';
    return group(c, box(-0.52, 0.52, 0, 0.08, -0.3, 0.3, low), box(-0.42, 0.42, 0.08, 0.24, -0.24, 0.24, mid));
  } });

P3.def('r2-cracks', { layer: 'ring-2', name: 'Cracked pocket watch', game: 'Skewed Chrono', mount: 'wall',
  how: 'A pocket watch as big as a plate, hung on a nail, its glass cracked right across. It is wrong by an amount nobody can agree on.',
  build: ({ M }) => {
    const { pale, light, mid, dark, lit } = greys(M), P = [], y = -0.16;
    P.push(at(cylZ(0.045, 0.2, mid, 8), 0, 0.72, -0.08), at(hoop(0.13, 0.035, light), 0, 0.6, -0.08), at(cylY(0.075, 0.12, pale, 12), 0, 0.42, -0.08)); // nail, bow, crown
    P.push(at(cylZ(0.54, 0.14, mid, 40), 0, y, -0.07), at(hoop(0.5, 0.065, pale), 0, y, -0.14), at(cylZ(0.45, 0.02, dark, 36), 0, y, -0.15));
    for (let k = 0; k < 12; k += 3) { const a = k * 30 * RAD; P.push(at(box(-0.03, 0.03, -0.03, 0.03, -0.01, 0.01, light), Math.sin(a) * 0.36, y + Math.cos(a) * 0.36, -0.17)); }
    P.push(bar([0, y], [-0.2, y + 0.14], 0.075, -0.18, -0.165, light), bar([0, y], [-0.06, y - 0.32], 0.05, -0.18, -0.165, light));
    P.push(jag([[0.12, y + 0.46], [0.2, y + 0.24], [0.06, y + 0.12], [0.24, y - 0.06], [0.14, y - 0.2], [0.3, y - 0.36]], 0.055, -0.2, -0.185, lit));
    return group(P);
  } });

P3.def('r2-smi-latch', { layer: 'ring-2', name: 'Switch latched down', game: 'SMI Pin Latch', mount: 'wall',
  how: 'A heavy switch on the wall, its lever snapped down and caught in its notch. Somebody pulled it, and everything stopped.',
  build: ({ M }) => {
    const { pale, light, mid, low, dark, lit } = greys(M), P = [box(-0.5, 0.5, -0.72, 0.72, -0.08, 0, mid), box(-0.42, 0.42, -0.64, 0.64, -0.1, -0.08, low)];
    for (const x of [-0.4, 0.4]) for (const y of [-0.62, 0.62]) P.push(at(cylZ(0.055, 0.05, pale, 10), x, y, -0.115));
    P.push(box(-0.28, 0.28, 0.3, 0.52, -0.16, -0.1, light), box(-0.28, -0.12, -0.5, -0.3, -0.16, -0.1, light), box(0.12, 0.28, -0.5, -0.3, -0.16, -0.1, light)); // the open contacts above, the jaws below that have it
    P.push(at(cylZ(0.15, 0.22, light, 16), 0, 0.12, -0.2), box(-0.07, 0.07, -0.44, 0.14, -0.3, -0.2, pale));
    const h = cylY(0.1, 0.6, lit, 12); h.rotation.z = Math.PI / 2; P.push(at(h, 0, -0.5, -0.27)); // the handle across the lever's end
    return group(P);
  } });

P3.def('r2-b2port', { layer: 'ring-2', name: 'Bell push, held in', game: 'B2h Doorbell', mount: 'wall',
  how: 'A round bell push on an iron plate, still pressed in although nobody is there. One write to port B2 and the hidden mode answers the door.',
  build: ({ M }) => {
    const { pale, light, mid, low, dark, lit } = greys(M), P = [box(-0.48, 0.48, -0.62, 0.62, -0.07, 0, light), box(-0.41, 0.41, -0.55, 0.55, -0.09, -0.07, low)];
    for (const x of [-0.33, 0.33]) for (const y of [-0.47, 0.47]) P.push(at(cylZ(0.05, 0.04, pale, 10), x, y, -0.1));
    P.push(at(hoop(0.31, 0.065, pale), 0, 0, -0.11), at(cylZ(0.29, 0.02, dark, 32), 0, 0, -0.1), at(cylZ(0.19, 0.05, lit, 28), 0, 0, -0.12), at(hoop(0.12, 0.018, mid), 0, 0, -0.147));
    return group(P);
  } });

// Joined into the one P3.seat call of this version (ring-2.critters.js). In the mix each seat is filled in this order.
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'dais', mount: 'floor', at: [-2.65, 0.66, 8.2], yaw: 12, label: 'up on the dais, left of the dial\u2019s foot', max: [2.6, 3, 1.4], only: ['r2-metronome', 'r2-spark', 'r2-smbase'], prefer: ['r2-metronome', 'r2-spark', 'r2-smbase'] },
  { id: 'pool', mount: 'floor', at: [1.5, 0, 4.72], yaw: -6, label: 'on the floor, at the edge of the dial\u2019s light', only: ['r2-domino', 'r2-tseg-fence', 'r2-coin'], prefer: ['r2-domino', 'r2-tseg-fence', 'r2-coin'] },
  { id: 'wall-west', mount: 'wall', at: [-8.2, 2.5, 9], yaw: 0, label: 'on the far wall, left of the left niche' },
  { id: 'wall-east', mount: 'wall', at: [8.2, 2.5, 9], yaw: 0, label: 'on the far wall, right of the right niche', prefer: ['r2-cracks', 'r2-smi-latch', 'r2-b2port'] },
];
}
