// Userspace on the layers page (see application.play.js): where critters stand on the avenue, who walks along it, and the shipping container that is a crab's shell
// (owner, 2026-12-24: "Wakes up").
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'userspace/a3t', { THREE } = T3, kitOf = () => window.SP_KIT;
const LIFT = 0.42, SH = 0.5; // how high the crab carries its container; how high the way in is
const PAIRS = {
  'hermit-container': { prop: 'us-container', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a container',
    pose(M, k) { // the container stands on the street, its shutter down; a knock from inside, the shutter runs up, two eyes look out, legs lift it off the ground, and the claws come last
      const { bx, grp } = kitOf(), R = M.G.children[0], [X, ...legs] = R.children, [Sh, B, ...arms] = X.children;
      if (legs.length !== 18 || arms.length !== 8) throw new Error('container crab: its parts are not where they were drawn');
      const P = (M.parts ??= (() => { const z = 0.24 + 0.05, g = grp(Sh, 0, 0.42 + 0.01 + SH, z), slats = Array.from({ length: 5 }, (_, i) => bx(g, i % 2 ? '#2f639c' : '#3f7fc0', 0.98, 0.1, 0.03, 0, -0.05 - i * 0.1, 0)); bx(Sh, '#234a78', 1.04, 0.07, 0.07, 0, 0.42 + 0.04 + SH, z); const bar = bx(g, '#e8e4da', 0.24, 0.04, 0.03, 0, -0.45, 0.02); // a roller shutter over the way in, under its box
        return { g, slats, bar, body: new Map(B.children.map((c) => [c, c.scale.clone()])), b: B.position.clone(), scale: new Map([B, ...arms, ...legs].map((o) => [o, o.scale.clone()])) }; })());
      B.position.copy(P.b); B.scale.setScalar(1); for (const o of [...arms, ...legs]) if (!o.set || o.isGroup) o.scale.copy(P.scale.get(o)); // the bones are set anew every moment by the drawing itself
      const open = st(0.16, 0.34, k), out = st(0.44, 0.66, k), up = st(0.5, 0.74, k), claw = st(0.68, 0.94, k), all = [B, ...arms, ...legs];
      P.slats.forEach((s, i) => { s.visible = (i + 1) / 5 > open + 0.02; }); P.bar.visible = open < 0.98; P.g.position.y = 0.42 + 0.01 + SH; P.slats.forEach((s, i) => { s.position.y = Math.min(-0.05, -0.05 - i * 0.1 + open * SH); }); P.bar.position.y = -0.45 + open * SH;
      for (const o of all) o.visible = true; for (const [c, q] of P.body) { c.visible = true; c.scale.copy(q); } if (k >= 1) return;
      const down = LIFT * (1 - up), knock = Math.sin(k * 70) * st(0, 0.03, k) * (1 - st(0.12, 0.17, k)); X.position.y -= down; Sh.rotation.z = mix(0.028 * knock, Sh.rotation.z, up); if (up < 0.02) Sh.position.y = 0; // the bottom frame lies on the street
      const grow = (o, at, q) => { o.visible = q > 0.03; o.position.sub(at).multiplyScalar(q).add(at); o.scale.multiplyScalar(Math.max(q, 1e-3)); };
      const peek = st(0.3, 0.4, k); B.visible = peek > 0.03; B.position.z = mix(0.3, P.b.z, out); B.position.y = P.b.y - 0.02 + (0.02 + 0.03 * Math.sin(k * 40) * (1 - out)) * peek; // first only the eyes, in the dark of the way in
      for (const c of B.children) { if (c.isGroup) c.scale.setScalar(Math.max(peek, 1e-3)); else { c.visible = out > 0.03; c.scale.copy(P.body.get(c)).multiplyScalar(Math.max(out, 1e-3)); } }
      legs.forEach((o, i) => { const s = i < 9 ? -1 : 1, hip = new THREE.Vector3(X.position.x + s * 0.3, 0.36 - down + 0.03, [0.52, 0.3, 0.08][Math.floor((i % 9) / 3)] * 0.6 + 0.16); grow(o, hip, up); });
      arms.forEach((o, i) => grow(o, new THREE.Vector3((i < 4 ? -1 : 1) * 0.36, 0.42, 0.3), claw));
    } },
};
P3C.layer('userspace', { vid: VID, title: 'Userspace', solo: 'r3', glow: 0.8, floor: 0, critters: window.SP_ROSTER['userspace'], pairs: PAIRS, still: { 'domovoi-userspace': 0.45, 'cricket-me-minix-user': 4, 'fate-kernel-sched': 4 },
  rim: { col: 'own', k: 0.85 }, // the brighter outline round critters (owner, 2026-12-24), tried here first: each in its own colour, lit up
  mine: { 'crit-daemon': { day: ['crit1'], takes: ['r2'] } }, // it patrols the middle of the avenue, and nobody stands there that day
  // natural sizes: small animals and hand-held things smaller than the big ones
  size: { 'dormouse-me-minix-user': 0.85, 'cricket-me-minix-user': 0.72, 'grep-magnet-userspace': 0.95, 'dipping-bird-userspace': 0.8, 'cage-gerbil-userspace': 0.85, 'heisenbug-runtime': 0.75, 'pipe-inchworm-userspace': 0.8, 'lost-film-userspace': 0.9 },
  // night, lit from the shops: brown shadows, lamplight on top
  tone: { ramp: ['#10121c', '#75696a', '#f6e2b8'], keep: 0.82 },
  // who walks along the avenue: rounds between the near and the far places that run out past the picture's right edge, turn there, and come back
  walk: { like: { id: 'like', at: [-1, 0, 6.6], w: 40, h: 30 }, lanes: [{ id: 'near', z: 6.7, r: 0.35, x: [-6.9, 3.0], start: 0.2 }, { id: 'far', z: 11.6, r: 0.55, x: [-6.2, 6.4], start: 0.35 }], who: {
    'echo-hare-internet': { heading: 0.1, hide: ['cfe3ff'], d: (u) => 2.4 * st(0.72, 0.9, u) }, // one leap each time it has heard the answer
    'pipe-inchworm-userspace': { heading: -0.15, pace: 1.3, hide: ['6a6f86'], d: (u) => { const s = u * 6, n = Math.floor(s), f = s - n, a = f < 0.5 ? st(0, 0.5, f) : 1 - st(0.5, 1, f); return 0.55 * n + (f < 0.5 ? 0.2 * a : 0.2 + 0.35 * (1 - a)); } }, // the head holds while the tail draws up, then the tail holds
  } },
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels it may fill
    // by eye, nearer than the finder's: down the avenue, a critter large enough to see would be as tall as a shop
    { id: 'l1', at: [-9.6, 0.15, 6.0], room: [1.7, 2.2, 1.5], w: 34, h: 27 }, // on the pavement before the lit shop
    { id: 'l2', at: [-6.95, 0, 5.2], room: [1.6, 1.7, 1.3], w: 34, h: 29, clears: ['kerb'] }, { id: 'l3', at: [-6.35, 0, 3.5], room: [1.4, 1.3, 0.7], w: 42, h: 30 }, // on the road, by the kerb; nearer
    { id: 'r1', at: [1.75, 0, 9.4], room: [3, 2.6, 2.2], w: 34, h: 26, clears: ['avenue'] }, { id: 'r2', at: [-2.3, 0, 8.2], room: [2.2, 2.2, 1.8], w: 34, h: 27 }, { id: 'r3', at: [-0.75, 0, 4.5], room: [1.7, 1.7, 1.1], w: 46, h: 33 } ] });
P3.def('us-container', { layer: 'userspace', name: 'Shipping container', game: 'Shipping Container', mount: 'floor', how: 'A blue shipping container, its shutter down: everything a program needs, packed in one box. It can wake up: then it is the crab that lives in it.', build: P3C.asProp('hermit-container', { size: 0.62, pair: PAIRS['hermit-container'], turn: 0 }) });
for (const s of P3.seats[VID]) if (s.id === 'shop') s.scale = 0.82; else if (s.id === 'crit1') s.scale = 1.5; // the daemon's far patch: a little larger, so that it is not lost there; the prop by the shop smaller, so that it keeps clear of the critter beside it
P3.seats[VID].push({ id: 'avenue', mount: 'floor', at: [2.2, 0, 15.4], yaw: -24, scale: 3.4, label: 'parked down the avenue, before the El', only: ['us-container'], prefer: ['us-container'] }); // there it is as large as a container is
}
