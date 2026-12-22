// Transistors' critters in 3D (critters batch, 2026-12-22): the game's two species on cmos (src/layers/cmos.ts critters; Field
// Manual crit-cmos "Stray Electron": "a tiny orange hollow square with one-pixel side lugs ... scuttling or floating"; "electron-
// hole charge carrier").
// Stray Electron (core sprite, kept): a copper-orange rounded shell 6 x 6 px with its two top corners cut, a cream glint
// upper left, two ink eyes, two darker-orange side lugs on each flank that step alternately. Motion: Scuttle and Float; four
// out as the game's count: two scuttle the quarry floor, two float before the face.
// Electron-hole pair (alt, the game's odd variants, its rarer species here: in the mix about 1 day in 3, always viewable
// alone): the teal mite: the same rounded body in teal, pale glint, two eyes set lower, a short tail trailing behind with a
// tip that flicks. Motion: Float. Two out, the game's share of the four.
{
const K = T3, { THREE, box } = K;
const L = 'cmos', VID = 'cmos/z3t', TP = 24, W0 = (Math.PI * 2) / TP, PX = 0.17;       // one sprite pixel = 0.17 m
const FOOT = 0.14;                                                                     // the shell's clearance over the floor
const wrap = (a, m) => ((a % m) + m) % m;

// Scuttle: back and forth at an even pace between x0 and x1, a short turn at each end; faces the eye, leaning into the run
function scuttle(x0, x1, y, z, trips, ph) {
  const T = TP / trips, leg = T / 2, TURN = 0.35;
  return (t) => {
    const u = wrap(t + ph, T), back = u >= leg, s = back ? u - leg : u, f = Math.min(1, s / (leg - TURN)), dir = back ? -1 : 1, w = Math.max(0, (s - (leg - TURN)) / TURN);
    const from = back ? x1 : x0, to = back ? x0 : x1, lean = dir * (1 - 2 * w * w * (3 - 2 * w));   // the facing swings over at each turn
    return { x: from + (to - from) * f, y, z, yaw: 30 * lean, dir: lean >= 0 ? 1 : -1, lean, moving: f < 1, dist: (back ? Math.abs(x1 - x0) : 0) + Math.abs(x1 - x0) * f };
  };
}
// Float: a slow, even sweep (near-constant speed, easing only at the ends) with a small bob
function float(x0, x1, y, z, sweeps, ph, bob = 0.18) {
  return (t) => {
    const u = sweeps * W0 * t + ph, tri = Math.asin(0.985 * Math.sin(u)) / Math.asin(0.985), c = Math.cos(u);
    const lean = Math.tanh(4 * c);
    return { x: (x0 + x1) / 2 + ((x1 - x0) / 2) * tri, y: y + bob * Math.sin(2 * sweeps * W0 * t + ph), z, yaw: 22 * lean, dir: lean >= 0 ? 1 : -1, lean, moving: true, dist: 0 };
  };
}
// quarry floor under the face: the tiled apron (top y 0.06) and the bare rock (y 0); scene metres
const CORE = [
  { id: 'e-floor-left', walk: true, f: scuttle(-8.3, -2.8, 0.06, 11.85, 3, 0), label: 'scuttling the tiled apron, left of the lane' },
  { id: 'e-float-left', walk: false, f: float(-7.6, -3.4, 1.9, 12.4, 2, 0.4), label: 'floating before the n wells' },
  { id: 'e-floor-right', walk: true, f: scuttle(2.6, 8.4, 0, 9.9, 3, 2.1), label: 'scuttling the bare rock in front of the apron, right' },
  { id: 'e-float-right', walk: false, f: float(3.2, 7.8, 2.15, 10.8, 2, 2.6), label: 'floating low before the p wells, in front of the level screen' },
];
const PAIR = [
  { id: 'h-left', walk: false, f: float(-7.2, -1.6, 4.5, 13.0, 1, 1.9, 0.25), label: 'drifting across the left of the face, high' },
  { id: 'h-right', walk: false, f: float(1.8, 7.4, 3.9, 12.6, 1, 4.4, 0.2), label: 'drifting across the right, before the orange gate' },
];

// ---- the body: the sprite's rounded square, top corners cut, front profile extruded with a bevel --------------------------
function shell(m) {
  const s = new THREE.Shape(), p = (x, y) => [(x - 3) * PX, FOOT + (6 - y) * PX];                  // sprite (x right, y down) -> metres
  const pts = [[1.15, 0.15], [4.85, 0.15], [4.85, 1.15], [5.85, 1.15], [5.85, 5.85], [0.15, 5.85], [0.15, 1.15], [1.15, 1.15]];
  pts.forEach(([x, y], i) => (i ? s.lineTo(...p(x, y)) : s.moveTo(...p(x, y))));
  const r = 0.05, d = 4 * PX;
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.8, bevelSegments: 2 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return new THREE.Mesh(g, m);
}
const FRONT = 2 * PX;                                                        // half depth: the face, toward the eye (scene -z)
// a flat plate on the face over sprite cells x0..x1, y0..y1
const plate = (B, x0, x1, y0, y1, m, out = 0.02) => B.add(box((x0 - 3) * PX, (x1 - 3) * PX, FOOT + (6 - y1) * PX, FOOT + (6 - y0) * PX, -FRONT - out, -FRONT + 0.03, m));

P3.def('crit-cmos', { layer: L, name: 'Stray Electron', game: 'Stray Electron', mount: 'roam', count: 4,
  how: 'The game\u2019s copper-clad mite: a rounded orange shell with its top corners cut, a cream glint, two dark eyes and two little side lugs each side; two scuttle the quarry floor on their lugs, two float before the face with them tucked.',
  build: ({ M, k }) => {
    const shellM = M('critter', { colour: '#e88438' }), hi = M('critter', { colour: '#ffd0a0', emissive: '#6a3010' }), ink = M('critter', { colour: '#000000', fill: 0 }), lug = M('critter', { colour: '#b85a1c' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    B.add(shell(shellM));
    plate(B, 1, 3, 1.15, 2, hi);
    plate(B, 1, 2, 2.1, 3.1, ink, 0.03); plate(B, 4, 5, 2.1, 3.1, ink, 0.03);
    // the side lugs: the upper pair are short nubs (sprite row 2); the lower pair (row 4) bend down to feet, front and back
    const nubs = [], legs = [];
    for (const sx of [-1, 1]) {
      const n = new THREE.Group(); B.add(n);
      n.add(box(Math.min(sx * 2.8 * PX, sx * 4 * PX), Math.max(sx * 2.8 * PX, sx * 4 * PX), FOOT + 3 * PX, FOOT + 4 * PX, -0.09, 0.09, lug));
      nubs.push([n, sx]);
      for (const [j, z] of [[0, -0.17], [1, 0.17]]) {
        const g = new THREE.Group(); G.add(g);                                   // hip at the flank, foot on the ground
        const hipY = FOOT + 1.4 * PX, xo = sx * 3.75 * PX;
        g.add(box(Math.min(sx * 2.8 * PX, xo), Math.max(sx * 2.8 * PX, xo), hipY - 0.05, hipY + 0.07, z - 0.06, z + 0.06, lug));
        g.add(box(xo - 0.065, xo + 0.065, 0, hipY + 0.07, z - 0.065, z + 0.065, lug));
        legs.push([g, (j + (sx > 0 ? 1 : 0)) % 2]);
      }
    }
    const r = CORE[k];
    return { obj: G, tick: (t) => {
      const s = r.f(t), ph = r.walk ? (s.dist / 0.28) * Math.PI : 9 * W0 * t * 4 + k;                // a step each 0.28 m
      for (const [g, grp] of legs) g.position.set(0, r.walk ? (s.moving ? 0.07 * Math.max(0, Math.sin(ph + grp * Math.PI)) : 0) : 0.12, 0);  // floating: the feet tuck up
      for (const [n, sx] of nubs) n.position.y = (Math.floor(t * 9 + k) % 2 ? 1 : -1) * sx * 0.03;    // the sprite's alternating lugs
      B.position.y = r.walk && s.moving ? 0.02 * Math.abs(Math.sin(ph)) : 0;
    } };
  } });

P3.def('crit-cmos-pair', { layer: L, name: 'Electron-hole pair', game: 'Electron-Hole Pair', mount: 'roam', count: 2, rare: 3,
  how: 'The rarer carrier, the teal silicon mite: the same rounded body in teal with a pale glint, two eyes set low and a short tail trailing behind it with a tip that flicks; it drifts.',
  build: ({ M, k }) => {
    const teal = M('critter', { colour: '#24989c' }), hi = M('critter', { colour: '#8ff0ee', emissive: '#24989c' }), ink = M('critter', { colour: '#000000', fill: 0 }), tl = M('critter', { colour: '#24989c' }), tip = M('critter', { colour: '#8ff0ee', emissive: '#24989c' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    B.add(shell(teal));
    plate(B, 1, 3, 1.15, 2, hi);
    plate(B, 1, 2, 3.1, 4.1, ink, 0.03); plate(B, 4, 5, 3.1, 4.1, ink, 0.03);
    // the tail: built along +x from inside the body; it swings round behind (through the back) to trail the way it drifts from
    const T = new THREE.Group(); B.add(T); const y = FOOT + 1.5 * PX;                                  // sprite row 4
    T.add(box(1.5 * PX, 5 * PX, y - 0.07, y + 0.07, -0.07, 0.07, tl));
    T.add(box(4.8 * PX, 6 * PX, y - 0.055, y + 0.055, -0.055, 0.055, tl));
    const F = new THREE.Group(); F.position.set(5.9 * PX, y, 0); T.add(F);                             // the flicking tip, hinged on the tail's end
    F.add(box(-0.04, 1 * PX, -0.045, 0.045, -0.045, 0.045, tl));
    F.add(box(0.8 * PX, 1.9 * PX, -0.08, 0.08, -0.08, 0.08, tip));
    const r = PAIR[k];
    return { obj: G, tick: (t) => {
      const s = r.f(t), a = ((1 + s.lean) / 2) * Math.PI;                                              // lean 1 (going right): the tail points left
      T.rotation.y = a;                                                                                 // local +x swung round through the back
      F.rotation.z = (Math.floor(t * 8 + k * 0.5) % 2 ? 1 : 0) * 0.55;                                  // the sprite's tick: the tip up a pixel
    } };
  } });

const route = (id, r, only) => ({ id, mount: 'roam', walk: r.walk, only: [only], label: r.label, path: (t) => { const s = r.f(t); return { at: [s.x, s.y, s.z], yaw: s.yaw }; } });
P3.seat(VID, [...CORE.map((r) => route(r.id, r, 'crit-cmos')), ...PAIR.map((r) => route(r.id, r, 'crit-cmos-pair'))]);
}
