// Silicon lattice's critter in 3D (critters batch, 2026-12-22): the game's Killer Defect (src/layers/litho.ts critters; Field
// Manual crit-litho: "a tiny ... plus-shaped speck"; "stray EUV exposure photon or airborne cleanroom particle"). The sprite,
// kept: a 6 x 6 violet body that pulses between a lighter and a deeper violet seven times a second, a white crown along the
// top (4 px), two ink eyes, a white 2 px spot low on the face, and a white ray at each side that rides up and down a pixel
// with the pulse. The motion, kept: Fly (gliding curves, the rays beating) and Float (a slow even sweep). Three, as the game's
// count, airborne in the cavern.
{
const K = T3, { THREE, box } = K;
const L = 'litho', VID = 'litho/z5-3t', TP = 24, W0 = (Math.PI * 2) / TP, PX = 0.17;       // one sprite pixel = 0.17 m
const Z = -14.5, EX = -4, EYE = 2.8, VX = 150, VY = 100, F = 200;                          // the accepted shot's camera (SETTLED shot 0)
// a scene point from where it should show: screen (sx, sy) at distance d from the camera
const at = (sx, sy, d) => [EX + ((sx - VX) * d) / F, EYE - ((sy - VY) * d) / F, Z + d];
// Fly: a gliding closed curve (two harmonics of the loop) in screen space at one distance, banking into its heading
function fly(sx, sy, rx, ry, d, n, ph) {
  const p = (t) => { const u = n * W0 * t + ph; return at(sx + rx * Math.sin(u), sy + ry * Math.sin(2 * u), d + 0.6 * Math.cos(u)); };
  return (t) => { const c = Math.cos(n * W0 * t + ph); return { at: p(t), yaw: 30 * Math.tanh(3 * c), bank: -0.25 * c, fly: true }; };
}
// Float: a slow, even sweep, easing only at the ends, with a small bob
function float(sx, sy, rx, d, n, ph) {
  return (t) => {
    const u = n * W0 * t + ph, tri = Math.asin(0.985 * Math.sin(u)) / Math.asin(0.985);
    return { at: at(sx + rx * tri, sy + 3 * Math.sin(2 * n * W0 * t + ph), d), yaw: 20 * Math.tanh(4 * Math.cos(u)), bank: 0, fly: false };
  };
}
const ROUTES = [
  { id: 'k-fly-left', f: fly(62, 80, 34, 12, 12.5, 2, 0), label: 'flying a gliding figure among the crystals, left' },
  { id: 'k-float-low', f: float(96, 122, 26, 11.5, 2, 1.7), label: 'floating low over the die floor, left of the strike' },
  { id: 'k-fly-right', f: fly(186, 85, 17, 8, 11.5, 3, 2.4), label: 'flying a gliding figure in the dark below the title mask, left of the drill' },
];

P3.def('crit-litho', { layer: L, name: 'Killer Defect', game: 'Killer Defect', mount: 'roam', count: 3,
  how: 'The game\u2019s stray speck in the cavern\u2019s air: a small violet body that flickers lighter and deeper, a white crown, two dark eyes, a white spot low on its face and a white ray at each side that beats as it flies.',
  build: ({ M, k }) => {
    const lit = M('critter', { colour: '#777777', emissive: k === 2 ? '#9a9a9a' : '#6e6e6e' }), deep = M('critter', { colour: '#444444', emissive: k === 2 ? '#707070' : '#505050' }); // the right one flies where no lamp reaches
    const white = M('critter', { colour: '#ffffff', emissive: '#aaaaaa' }), ink = M('critter', { colour: '#000000', fill: 0 });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    const x = (c) => (c - 3) * PX, y = (r) => (6 - r) * PX;                                  // sprite column, row -> metres (origin: its underside)
    // the body: rows 1..6, its four corners cut, extruded front to back with a bevel
    const s = new THREE.Shape(), pts = [[0.5, 1], [5.5, 1], [6, 1.5], [6, 5.5], [5.5, 6], [0.5, 6], [0, 5.5], [0, 1.5]];
    pts.forEach(([c, r], i) => (i ? s.lineTo(x(c), y(r)) : s.moveTo(x(c), y(r))));
    const r = 0.05, depth = 4 * PX, g = new THREE.ExtrudeGeometry(s, { depth: depth - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.7, bevelSegments: 2 });
    g.translate(0, 0, -(depth - 2 * r) / 2);
    const body = new THREE.Mesh(g, lit); B.add(body);
    const front = depth / 2, plate = (c0, c1, r0, r1, m, out) => B.add(box(x(c0), x(c1), y(r1), y(r0), -front - out, -front + 0.03, m));
    B.add(box(x(1), x(5), y(1) - 0.02, y(0), -front - 0.015, front + 0.015, white));        // the crown: row 0, columns 1..4; proud of both faces (flush, it z-fought)
    plate(1, 2, 2, 3.1, ink, 0.02); plate(4, 5, 2, 3.1, ink, 0.02);                          // eyes
    plate(2, 4, 4, 5, white, 0.03);                                                          // the spot
    // each ray pivots on a point inside its side of the body, so its root stays buried however it beats
    const rays = [-1, 1].map((sx) => { const R = new THREE.Group(); B.add(R); R.position.set(sx * 2.7 * PX, y(3), 0); R.add(box(Math.min(0, sx * 1.7 * PX), Math.max(0, sx * 1.7 * PX), -PX, PX, -0.08, 0.08, white)); return [R, sx]; });
    const route = ROUTES[k];
    return { obj: G, tick: (t) => {
      const st = route.f(t), pulse = Math.floor(t * 7 + k * 0.7) % 2 === 0;
      body.material = pulse ? lit : deep;
      for (const [R, sx] of rays) {
        R.position.y = y(pulse ? 3 : 4);                                                      // the sprite's rays: rows 2..3, then 3..4
        R.rotation.z = st.fly ? sx * 0.35 * Math.sin(2 * Math.PI * 3 * t + k) : 0;           // and beating, hinged at the body's side, when it flies
      }
      B.rotation.z = st.bank;
    } };
  } });

P3.seat(VID, ROUTES.map((r) => ({ id: r.id, mount: 'roam', only: ['crit-litho'], label: r.label, path: (t) => { const s = r.f(t); return { at: s.at, yaw: s.yaw }; } })));
}
