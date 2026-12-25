// SMRAM on the layers page (see application.play.js): where critters stand in the buried ship's hold, and the padlock that wakes up as the lock that eats its key (owner, 2026-12-24: "Wakes up"; as in ring-2.play.js).
// The strongboxes leave little floor: three places on the left, one before the boxes, one on the near box's lid and one on the front edge of the crystal case (its top is above the eye, so anything further back would lose its feet).
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'smram/z3t';
const PAIRS = {
  'b6-r2-padlock-ring-2': { prop: 'sm-dlck', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a padlock',
    pose(M, k) { // it stands shut on the floor, a keyhole and nothing else; it rattles, stretches up on two feet, two eyes open, the shackle springs up, and the key drops out
      const P = (M.parts ??= (() => { const [R, again] = M.G.children, [C, key] = R.children, B = C.children.find((c) => c.isGroup && c.children.length > 6), legs = C.children.filter((c) => c !== B), gr = B?.children.filter((c) => c.isGroup) ?? [];
        if (!key || !again || legs.length !== 4 || gr.length !== 4) throw new Error(`padlock: its parts are not where they were drawn (${legs.length} ${gr.length})`);
        const [sh, e1, e2, mouth] = gr; return { C, B, key, legs, sh, eyes: [e1, e2], mouth, plain: new Map([B, ...legs].map((o) => [o, o.scale.clone()])) }; })());
      const { C, B, key, legs, sh, eyes, mouth } = P; for (const o of legs) { o.visible = true; const q = P.plain.get(o); if (o.geometry.type === 'SphereGeometry') o.scale.copy(q); else o.scale.x = o.scale.z = q.x; } for (const e of eyes) { e.visible = true; e.scale.x = e.scale.z = 1; } key.visible = true; if (k >= 1) return; // the drawing itself sets only some of these sizes anew each moment
      const up = st(0.2, 0.42, k), look = st(0.4, 0.56, k), open = st(0.56, 0.66, k), drop = st(0.68, 0.92, k), rattle = Math.sin(k * 80) * st(0.02, 0.06, k) * (1 - st(0.14, 0.2, k));
      C.position.x = mix(-0.3, C.position.x, st(0.7, 1, k)); B.position.y = mix(0, B.position.y, up) + 0.1 * Math.sin(Math.PI * open); B.rotation.z += 0.05 * rattle; sh.position.y = mix(1.2, sh.position.y, open); mouth.scale.setScalar(1.12 + 0.7 * Math.sin(Math.PI * drop));
      for (const o of legs) { o.visible = up > 0.03; o.position.y *= up; o.scale.multiplyScalar(Math.max(up, 1e-3)); }
      for (const e of eyes) { e.visible = look > 0.03; e.scale.multiplyScalar(Math.max(look, 1e-3)); }
      key.visible = drop > 0.02; const a = [C.position.x, B.position.y + 0.27, 0.34], b = key.position.clone(); key.position.set(mix(a[0], b.x, drop), mix(a[1], b.y, drop) + 0.45 * Math.sin(Math.PI * drop), mix(a[2], b.z, drop)); key.rotation.z = -Math.PI * 2 * (1 - drop); key.scale.multiplyScalar(Math.max(st(0, 0.3, drop), 1e-3));
    } },
};
P3C.layer('smram', { vid: VID, title: 'SMRAM', solo: 'l2', glow: 0.72, floor: 0.012, critters: window.SP_ROSTER['smram'], pairs: PAIRS, still: {}, mine: { 'crit-smram': { day: ['crit0'] } }, // one core sweeps to and fro in the air before the door and needs no floor (the other one hung in front of the ship's bell)
  tone: { ramp: ['#120e08', '#8e7a5e', '#f0e6d2'], keep: 0.68, keepOf: { 'picture-over-safe-smram': 0.85, 'sixteen-again-smram': 0.85 } }, // one brown all through: a drawing keeps two thirds of its own hue
  size: { 'peek-chest-smram': 0.95, 'space-goose-smram': 0.95 },
  spots: [
    { id: 'l1', px: [25, 160], w: 36, h: 28 }, { id: 'l2', px: [80, 153], floor: 0.03, w: 34, h: 27 }, { id: 'l3', px: [111, 167], w: 31, h: 27 },
    { id: 'r1', px: [189, 164], w: 29, h: 25 }, { id: 'r2', at: [1.2, 0.4, 1.9], room: [0.52, 0.56, 0.3], w: 42, h: 31 }, { id: 'r3', at: [2.5, 1.5, 3.74], room: [0.9, 0.9, 0.26], w: 32, h: 25 } ] });
P3.def('sm-dlck', { layer: 'smram', name: 'Padlock', game: 'One-Way Latch', mount: 'floor', how: 'A big padlock, shut, with a keyhole and no key. It can wake up: then it is the lock that eats its key.', build: P3C.asProp('b6-r2-padlock-ring-2', { size: 0.95, pair: PAIRS['b6-r2-padlock-ring-2'], turn: 0 }) });
for (const s of P3.seats[VID]) { if (s.id === 'near') s.prefer = [...s.prefer, 'sm-dlck']; else if (s.id.startsWith('door') || s.id === 'far-box') s.only = [...s.only, 'sm-dlck']; if (s.mount === 'roam') s.scale = 0.75; }
}
