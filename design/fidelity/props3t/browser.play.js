// Browser on the layers page (see application.play.js): where critters stand on the market square, who walks across it, and the cookie that the cookie mouse comes for (owner: "Comes to it").
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'browser/y3t', { THREE } = T3, kitOf = () => window.SP_KIT, SX = 0.62, SZ = -0.62, TURN = -0.7; // the cookie's stand, in the drawing's own space: behind the way the mouse runs
const PAIRS = {
  'cookie-mouse-browser': { prop: 'br-cookie', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k, t, live) { // the cookie stands in its rack; the mouse runs up, takes it down, and puts it back before it goes
      const { bx, rod, ball } = kitOf(), R = M.G.children[0], Q = (M.parts ??= (() => { // who is who in the drawing
        const F = R.children[0], turn = F.children[0], B = turn.children[0], cookie = B.children.find((c) => c.children[0]?.geometry.type === 'ExtrudeGeometry'); if (!cookie || R.children.length !== 4) throw new Error('cookie mouse: its parts are not where they were drawn');
        const g = new THREE.Group(); R.add(g); g.position.set(SX, 0, SZ); bx(g, '#6e4320', 1.0, 0.1, 0.5, 0, 0.05, 0); bx(g, '#a86a34', 0.8, 0.12, 0.34, 0, 0.16, 0); for (const x of [-0.3, 0.3]) { rod(g, '#a86a34', [x, 0.2, -0.14], [x, 1.0, -0.2], 0.05); rod(g, '#a86a34', [x, 0.2, 0.14], [x, 0.42, 0.16], 0.05); } bx(g, '#6e4320', 0.7, 0.08, 0.06, 0, 0.98, -0.2);
        const chips = [[-0.03, 0], [-0.08, 0.2], [0.19, -0.16], [-0.24, 0.0], [-0.04, -0.24]].map(([x, y], i) => ball(cookie, '#5a3018', i % 2 ? 0.034 : 0.045, x, y, 0.055)); // in its rack it has more chips, so that four of them do not look like a face
        return { F, turn, B, cookie, chips, body: [...turn.children.filter((c) => c !== B), ...B.children.filter((c) => c !== cookie)], crumbs: R.children.slice(1, 4) }; })());
      const { F, B, cookie, body, crumbs, chips } = Q; for (const h of chips) { const q = 1 - st(0.64, 0.95, k); h.visible = q > 0.02; h.scale.setScalar(Math.max(q, 1e-3)); } if (k >= 1) { F.scale.setScalar(1); cookie.scale.setScalar(1); for (const c of body) c.visible = true; return; }
      for (const c of crumbs) c.visible = false; for (const c of body) c.visible = k > 0.02;
      const come = st(0, 0.6, k), run = come * (1 - come) * 4; F.position.x += -2.4 * (1 - come); F.position.y += 0.07 * Math.abs(Math.sin(k * 45)) * run; B.rotation.z -= 0.16 * run;
      const q = Math.max(0.01, k < 0.02 ? 1 : st(0.02, 0.16, k)); F.scale.setScalar(q); if (k > 0) live?.puff?.(F); // it grows out of its puff, and shrinks into it
      const c = st(0.64, 0.95, k); cookie.scale.setScalar(mix(1.5, 1, c) / q); cookie.updateWorldMatrix(true, false); // carried over from the rack to its paws
      const own = R.worldToLocal(cookie.getWorldPosition(new THREE.Vector3())), p = new THREE.Vector3(SX, 0.74, SZ).lerp(own, c); p.y += 0.35 * Math.sin(Math.PI * c); cookie.position.copy(B.worldToLocal(R.localToWorld(p))); if (c < 1) cookie.rotation.z = mix(TURN - B.rotation.z, cookie.rotation.z, c);
    } },
};
P3C.layer('browser', { vid: VID, title: 'Browser', solo: 'r1', glow: 0.8, floor: 0.062, critters: window.SP_ROSTER['browser'], pairs: PAIRS, still: {}, mine: { 'crit-browser': { day: ['bug2'] } },
  // natural sizes: small animals and hand-held things smaller than the big ones
  size: { 'refresh-finch-browser': 0.72, 'cookie-mouse-browser': 0.9, 'dark-mode-pigeon-browser': 0.85, 'mojibake-fish-libraries': 0.8, 'late-frame-browser': 0.9 },
  // who walks across the square, on a floor of its own between the props and the places before them; the second row is for a day when both are out
  walk: { like: { id: 'like', px: [60, 120], w: 36, h: 25 }, lanes: [{ id: 'far', z: -10.9, start: 0.3 }, { id: 'near', z: -11.8, start: 0.62 }], who: {
    'private-fox-browser': { heading: -0.05, hide: ['c4cde0'], d: (u) => 1.26 * u }, // its prints stay behind it on the ground
    'hoop-snake-browser': { heading: 0, d: (u) => 6.28318 * 0.7 * st(0.02, 0.46, u), after: (M, u) => { const a = -6.28318 * st(0.02, 0.46, u), x = 0.5 * Math.sin(st(0.02, 0.52, u) * 6.28318), y = 0.9; M.G.rotation.z = a; M.G.position.set(x - x * Math.cos(a) + y * Math.sin(a), y - x * Math.sin(a) - y * Math.cos(a), 0); } }, // one whole turn of its hoop, before it lets go
  } },
  spots: [ // by eye, as in Application: two further back on each side of the cursor's lane (x 128 to 172), one nearer between them; the finder's far ones would make a pigeon as tall as a stall
    { id: 'l1', px: [30, 134], w: 40, h: 28 }, { id: 'l2', px: [100, 132], w: 40, h: 28 }, { id: 'l3', px: [64, 165], w: 46, h: 33 },
    { id: 'r1', px: [200, 132], w: 40, h: 28 }, { id: 'r2', px: [270, 134], w: 40, h: 28 }, { id: 'r3', px: [236, 165], w: 46, h: 33 } ] });
const D = (id, name, game, how, k, o) => P3.def(id, { layer: 'browser', name, game, how, mount: 'floor', build: P3C.asProp(k, o) });
D('br-cookie', 'Cookie in a rack', 'Third-Party Crumb', 'A cookie as big as a cartwheel, one bite gone, standing in its wooden rack. The cookie mouse comes and carries it off, and brings it back.', 'cookie-mouse-browser', { size: 1.75, pair: PAIRS['cookie-mouse-browser'], turn: -0.2 });
D('br-endless-roll', 'The endless roll', 'The endless roll', 'A roll of pictures on a stand, with a flag at its end that says END. Each time the pointer gets there, the roll lets down more.', 'endless-roll-browser', { size: 1.05, plays: true, turn: -0.3 });
for (const s of P3.seats[VID]) { if (s.id === 'near') s.prefer = [...s.prefer, 'br-cookie', 'br-endless-roll']; else if (['tent', 'fountain', 'tower'].includes(s.id)) s.only = [...s.only, 'br-cookie', ...(s.id === 'fountain' ? [] : ['br-endless-roll'])]; }
}
