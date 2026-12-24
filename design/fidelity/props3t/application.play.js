// Application on the layers page: where critters stand on the square, and the three things that are a prop and a critter in one (owner, 2026-12-24:
// "yes to the prop wakes up idea"). A pair is made once: the prop is the critter's own drawing with the creature away (k 0), so they always match.
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k, sc = (o, k) => { o.visible = k > 0.02; o.scale.multiplyScalar(Math.max(k, 1e-3)); };
const VID = 'application/z4-3t', { THREE } = T3, kitOf = () => window.SP_KIT;
// a thing carried over: from its stand (a point of the drawing's own space) to where the creature wears it
const carry = (G, thing, from, k) => { if (k >= 1) return; G.updateMatrixWorld(true); const own = thing.getWorldPosition(new THREE.Vector3()); G.worldToLocal(own); const a = new THREE.Vector3(...from), p = a.lerp(own, k); p.y += 0.5 * Math.sin(Math.PI * k); G.localToWorld(p); thing.parent.worldToLocal(p); thing.position.copy(p); };
const born = (k) => st(0.02, 0.16, k); // a creature that comes to its prop grows out of its puff, and shrinks into it
const add = (M, name, make) => (M.pairParts ??= {})[name] ??= make();
const PAIRS = {
  'bin-bot-application': { prop: 'app-trash', rest: 0.97, kind: 'wakes up', on: 'It wakes up', off: 'Back to a bin',
    pose(M, k) { // eyes open, then it stands up on its feet; the ball of paper only comes once it is up
      const R = M.G.children[0], [T, paper] = R.children, B = T.children[0], eyes = B.children.slice(-2), up = st(0.3, 0.62, k), hop = Math.sin(Math.PI * st(0.3, 0.85, k)) * 0.16;
      T.position.y = -0.22 * (1 - up) + (k < 1 ? hop : 0); T.rotation.z += k < 1 ? 0.07 * Math.sin(k * 40) * st(0, 0.1, k) * (1 - st(0.2, 0.34, k)) : 0;
      if (k < 1) { const open = st(0.1, 0.28, k); eyes.forEach((e) => { e.visible = open > 0.02; e.scale.y *= Math.max(0.02, open); }); paper.visible = paper.visible && k > 0.8; if (k > 0.8) paper.scale.multiplyScalar(st(0.8, 1, k)); } else eyes.forEach((e) => { e.visible = true; });
    } },
  'bell-bird-application': { prop: 'app-bell', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k, t, live) { // the bell hangs on its stand; the bird flies in, takes it on its collar, and hangs it back before it goes
      const { rod, ball, bx, grp } = kitOf(), R = M.G.children[0], X = 0.72, F = R.children.find((c) => c.children.length > 4), B = F.children[0], bell = B.children[4];
      add(M, 'stand', () => { const g = grp(R, X, 0, -0.3); bx(g, '#8a5a30', 0.62, 0.1, 0.42, 0, 0.05, 0); rod(g, '#a87040', [-0.2, 0.1, 0], [-0.2, 1.02, 0], 0.045); rod(g, '#a87040', [-0.2, 1.0, 0], [0.24, 1.0, 0], 0.045); ball(g, '#ffd23a', 0.06, 0.16, 0.94, 0); return g; });
      const home = (M.bellHome ??= bell.position.clone()); bell.position.copy(home); if (k >= 1) { F.visible = true; F.scale.setScalar(1); bell.scale.setScalar(1); B.children.forEach((c) => { c.visible = true; }); return; }
      const come = st(0, 0.62, k); F.position.x += -3.2 * (1 - come); F.position.y += 1.5 * (1 - come) + 0.12 * Math.sin(k * 60) * (1 - come); 
      F.children.forEach((c) => { if (c !== B) c.visible = k > 0.02; }); B.children.forEach((c) => { if (c !== bell) c.visible = k > 0.02; });
      if (k < 0.02) { B.rotation.set(0, 0, 0); B.scale.setScalar(1); bell.rotation.set(0, 0, 0); }
      const q = Math.max(0.01, k < 0.02 ? 1 : born(k)); F.scale.setScalar(q); if (k > 0) live?.puff?.(F);
      const gr = M.G.children[0]; carry(gr, bell, [X + 0.16, 0.92, -0.3], st(0.66, 0.95, k)); bell.scale.setScalar(mix(1.55, 1, st(0.66, 0.95, k)) / q);
    } },
  'loading-hen-application': { prop: 'app-spinner', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k, t, live) { // the ring of dots turns on its stand; the hen walks up, and it becomes her tail
      const { rod, bx, grp } = kitOf(), R = M.G.children[0], X = -0.62, H = R.children[0], B = H.children[0], tail = B.children[2], stalk = B.children[1];
      add(M, 'stand', () => { const g = grp(R, X, 0, -0.35); bx(g, '#4a4a5a', 0.5, 0.1, 0.36, 0, 0.05, 0); rod(g, '#4a4a5a', [0, 0.1, 0], [0, 0.62, 0], 0.05); return g; });
      const home = (M.tailHome ??= tail.position.clone()); tail.position.copy(home); if (k >= 1) { H.position.set(0, 0, 0); H.scale.setScalar(1); tail.scale.setScalar(1); [...H.children, ...B.children].forEach((c) => { c.visible = true; }); return; }
      const come = st(0, 0.62, k); H.position.x = 3.0 * (1 - come); H.position.y = Math.abs(Math.sin(k * 26)) * 0.09 * (1 - come); H.rotation.y += Math.PI * (1 - st(0.5, 0.75, k));
      [...H.children, ...B.children].forEach((c) => { if (c !== B && c !== tail) c.visible = k > 0.02; }); stalk.visible = k > 0.9; tail.rotation.y = 0.4 - H.rotation.y;
      const dots = tail.children.slice(1), lit = new THREE.Color('#ffe64a'), dim = new THREE.Color('#5a6284'); dots.forEach((d, i) => { const q = Math.max(0, Math.cos(6.283 * (t / 1.1 - i / 8))) ** 3; d.material.color.copy(dim).lerp(lit, q); d.scale.setScalar(1 + 0.3 * q); });
      if (k < 0.02) B.rotation.set(0, 0, 0), B.scale.setScalar(1); const q = Math.max(0.01, k < 0.02 ? 1 : born(k)); H.scale.setScalar(q); tail.scale.setScalar(1 / q); if (k > 0) live?.puff?.(H); carry(R, tail, [X, 0.92, -0.35], st(0.66, 0.95, k));
    } },
};
// the billboard (owner, 2026-12-24): drawn larger than the others, one random ad at a time. It stands behind the square, before the shop on the
// right, and the props of that corner stay away that day. Its drawing is three rounds of eyes, ad, eyes: each round here is one drawn at random.
const hash = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
P3C.layer('application', { vid: VID, own: { 'billboard-internet': { id: 'big', px: [234, 114], w: 96, h: 76, clears: ['dock', 'edge', 'ridge'] } },
  loop: { 'billboard-internet': (T, o) => { const c = o.secs / 3, i = Math.floor(T / c); return (Math.floor(hash(i + (window.SP_PLAYER?.cur().day ?? 0) * 31) * 3) + (T / c - i)) / 3; } },
  mine: { 'crit-songbird': {}, 'crit-butterfly': {} }, title: 'Application', still: { 'hermit-window': 0.1, 'marmot-internet': 0.1, 'kitsune-browser': 0.1, 'mojibake-fish-libraries': 0.1, 'billboard-internet': 0.3 }, floor: 0.04, critters: window.SP_ROSTER.application, pairs: PAIRS, 
  // who walks across the square, and the rows they walk on: between the near and the far places, then behind the far ones
  walk: { like: { id: 'l1', px: [60, 140], w: 50, h: 38 }, lanes: [4.1, 7.2, 8.0, 8.8, 9.6].map((z, i) => ({ id: 'row' + (i + 1), z, start: 0.3 })), who: {
    'possum-internet': { heading: 0.15, pace: 1.3, hide: ['dcefff'], d: (u) => 4.08 * u }, // six strides of 0.34 a side
    'private-fox-browser': { heading: -0.05, hide: ['c4cde0'], d: (u) => 1.26 * u }, // its prints stay behind it on the ground
    'squeezebox-internet': { heading: 0.12, pace: 1.5, d: (u) => 1.36 * u },
    'full-windsock-internet': { heading: 0.2, hide: ['dcefff'], d: (u) => 3.2 * u },
    'frozen-snail-application': { heading: -0.25, pace: 1.2, d: (u) => 0.62 * Math.min(1, u / 0.2) + [0.68, 0.76, 0.84].reduce((v, a) => v + 0.41333 * st(a - 0.036, a + 0.036, u), 0) + 0.62 * Math.max(0, (u - 0.88) / 0.12) }, // stops when it freezes
    'ant-libraries': { heading: 0, pace: 1.4, hide: ['3a2630'], d: (u) => 0.76 * st(0.6, 0.72, u) }, // its second walk went back on the card; now it goes on
    'hoop-snake-browser': { heading: 0, d: (u) => 6.28318 * 0.7 * st(0.02, 0.46, u), after: (M, u) => { const a = -6.28318 * st(0.02, 0.46, u), x = 0.5 * Math.sin(st(0.02, 0.52, u) * 6.28318), y = 0.9; M.G.rotation.z = a; M.G.position.set(x - x * Math.cos(a) + y * Math.sin(a), y - x * Math.sin(a) - y * Math.cos(a), 0); } }, // one whole turn of its hoop, before it lets go
  } },
  spots: [
  // three on each side of the cursor's lane (x 128 to 172): two further back, one nearer between them
  { id: 'l1', px: [27, 133], w: 47, h: 36 }, { id: 'l2', px: [99, 133], w: 47, h: 36 }, { id: 'l3', px: [62, 168], w: 58, h: 41 },
  { id: 'r1', px: [201, 133], w: 47, h: 36 }, { id: 'r2', px: [273, 133], w: 47, h: 36 }, { id: 'r3', px: [238, 168], w: 58, h: 41 } ] });
const D = (id, name, how, k, o) => P3.def(id, { layer: 'application', name, game: name, how, mount: 'floor', build: P3C.asProp(k, o) });
D('app-trash', 'Trash bin', 'A teal bin with its lid on. It can wake up: then it is Bin bot.', 'bin-bot-application', { size: 1.95, rest: 0.97, pair: PAIRS['bin-bot-application'], turn: -0.4 });
D('app-bell', 'Push Chime', 'A golden bell on a small wooden stand. The bell bird comes and wears it.', 'bell-bird-application', { size: 2.7, pair: PAIRS['bell-bird-application'], turn: -0.2 });
D('app-spinner', 'Loading ring', 'A ring of dots on a stand, the light running round it. The hen comes and wears it as her tail.', 'loading-hen-application', { size: 2.5, pair: PAIRS['loading-hen-application'], turn: 0 });
D('app-corner', 'Corner waiter', 'A big screen on two posts: its slab bounces from edge to edge, and now and then hits the corner exactly.', 'bouncing-slab-application', { size: 1.5, plays: true, turn: 0,
  legs: ({ g, s, K, THREE: T, mat }) => { s.position.y = 0.75; for (const x of [-1.5, 1.5]) { const p = new T.Mesh(new T.BoxGeometry(0.16, 0.9, 0.16), mat('metal')); p.position.set(x, 0.45, -0.22); g.add(p); } } });
const three = ['app-trash', 'app-bell', 'app-spinner'];
for (const s of P3.PROP_SEATS[VID]) {
  if (s.id === 'near') s.prefer = [...s.prefer, ...three]; // seen alone; it takes any floor prop
  else if (s.id === 'ridge') { s.only = [...s.only, 'app-corner']; s.prefer = [...(s.prefer ?? []), 'app-corner']; }
  else if (s.id !== 'edge') s.only = [...s.only, ...three];
}
}
