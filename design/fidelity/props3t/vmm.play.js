// Virtual machines on the layers page (see application.play.js): where critters stand on the puppet stage, one row behind the footlights and before the marionettes, and the three props with a critter: the phantom card and the
// balloon pump wake up; to the instant camera the stack of blocks comes (owner, 2026-12-24).
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'vmm/z4-3t', own = (o) => (o.userData.s0 ??= o.scale.clone()), grow = (o, k) => { o.visible = k > 0.02; o.scale.multiplyScalar(Math.max(k, 1e-3)); }, set = (o, k) => { const s = own(o); o.visible = k > 0.02; o.scale.copy(s).multiplyScalar(Math.max(k, 1e-3)); }; // grow: its size is set each moment; set: it keeps the size it was made with
const PAIRS = {
  'b6-vmm-costume-vmm': { prop: 'vmm-ghostcard', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a card',
    pose(M, k) { // an old network card stands on its edge; it shakes, two feet push it up, and out come glasses, brows and a moustache
      const P = M.G.children[0].children[0], B = P.children.find((c) => c.isGroup && c.children.length > 20), Q = (M.Q ??= (() => { const face = B.children.filter((c) => c.position.y > 1.3 && c.position.z > 0.26), feet = P.children.filter((c) => c !== B); if (face.length < 8 || feet.length !== 4) throw new Error(`grandpa suit: its parts are not where they were drawn (${face.length}, ${feet.length})`); return { face, feet, eyes: face.filter((c) => c.isGroup && Math.abs(c.position.y - 1.75) < 0.01) }; })());
      const up = st(0.2, 0.45, k), f = st(0.5, 0.85, k); for (const c of Q.face) { if (Q.eyes.includes(c)) { c.visible = f > 0.02; c.scale.x = c.scale.z = Math.max(f, 1e-3); if (f < 1) c.scale.y *= Math.max(f, 1e-3); } else set(c, f); } Q.feet.forEach((c) => { c.visible = up > 0.05; }); if (k >= 1) return;
      B.position.y = mix(0, B.position.y, up); B.rotation.z += 0.06 * Math.sin(k * 50) * st(0, 0.06, k) * (1 - st(0.2, 0.3, k));
    } },
  'puffer-vmm': { prop: 'vmm-balloon', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a bellows',
    pose(M, k) { // a bellows hangs from its wooden cross, folded; it takes a breath, and tail, fins, and at last the face come out of it
      const P = M.G.children.find((c) => c.isGroup && c.children.length > 10), Q = (M.Q ??= (() => { const c = P.children, r = { discs: c.slice(0, 7), snout: c[7], face: c[8], tail: c[9], fins: c.slice(10, 12) }; if (!r.snout.isMesh || !r.face.isGroup || r.tail.children.length !== 1) throw new Error('bellows puffer: its parts are not where they were drawn'); return r; })());
      const a = st(0.3, 0.55, k), f = st(0.55, 0.85, k); set(Q.tail, a); Q.fins.forEach((c) => set(c, a)); Q.discs.forEach((d) => set(d.children.at(-1), a)); if (k >= 1) { Q.face.visible = Q.snout.visible = true; return; } grow(Q.snout, f); grow(Q.face, f);
      const br = Math.sin(Math.PI * st(0.05, 0.5, k)); Q.discs.forEach((d) => { d.position.x *= mix(1.9, 1, a) + 0.35 * br; d.scale.x *= mix(0.62, 1, a); d.scale.y *= mix(1.25, 1, a) + 0.12 * br; d.scale.z *= mix(1.25, 1, a) + 0.12 * br; }); // asleep its ribs stand apart, and its pale belly is folded away
    } },
  'snapshot-stack-vmm': { prop: 'vmm-snapshot', rest: 0, kind: 'comes to it', on: 'The blocks come', off: 'The blocks go',
    pose(M, k, t, live) { // the camera stands alone; the three blocks take shape beside it, hop up one on another, and stand for their picture
      const R = M.G.children[0], bl = R.children.slice(0, 3); bl.forEach((b, i) => { b.visible = k > 0.02; if (!b.isGroup) throw new Error('instant photo: its blocks are not where they were drawn'); if (k >= 1) { b.scale.x = b.scale.z = 1; return; }
        const q = Math.max(1e-3, st(0.02, 0.16, k)), h = st(0.18 + i * 0.22, 0.42 + i * 0.22, k), y = b.position.y; b.scale.set(q, q * b.scale.y, q); b.position.x += [0, 0.5, -0.45][i] * (1 - h); b.position.z += [0, 0.5, 0.45][i] * (1 - h); b.position.y = mix([0.22, 0.24, 0.17][i], y, h) + (i ? 0.45 : 0.12) * Math.sin(Math.PI * h); }); if (k > 0 && k < 1) live?.puff?.(bl[0]);
    } },
};
// The scene moves its stage before a camera that stays at the origin, and critters are placed by the camera: it is handed over as the stage sees it.
const { choose } = P3; P3.choose = (a) => { if (a.vid !== VID || !P3C.state.vmm) return choose(a); const { scene, camera } = a, q = a.camera.clone(); scene.updateWorldMatrix(true, false); q.matrixWorld.copy(scene.matrixWorld).invert().multiply(camera.matrixWorld); q.matrixWorldInverse.copy(q.matrixWorld).invert(); q.position.setFromMatrixPosition(q.matrixWorld); q.projectionMatrix.copy(camera.projectionMatrix); q.projectionMatrixInverse.copy(camera.projectionMatrixInverse); return choose({ ...a, camera: q }); };
P3C.layer('vmm', { vid: VID, title: 'Virtual machines', solo: 'r1', glow: 0.8, gain: 1.05, tone: { ramp: ['#1c1500', '#b88c14', '#fff0a0'], keep: 0.14, keepOf: { 'b6-vmm-costume-vmm': 0.45 } }, floor: 0.7, critters: window.SP_ROSTER['vmm'], pairs: PAIRS, still: {}, mine: { 'crit-vmm': { day: 1, takes: ['l3'], clears: ['moon'] } },
  size: { 'puffer-vmm': 1.05 },
  spots: [ // one row, not quite straight; the first is right of the painted wing (its edge is at x 38), which stands in the strip; where one stands, the prop of that place is away
    { id: 'l1', px: [56, 146], w: 28, h: 35, clears: ['wing'] }, { id: 'l2', px: [83, 144], w: 30, h: 35, clears: ['disk'] }, { id: 'l3', px: [112, 145], w: 29, h: 35, clears: ['moon'] },
    { id: 'r1', px: [195, 147], w: 35, h: 35, clears: ['screen'] }, { id: 'r2', px: [231, 145], w: 37, h: 35, clears: ['gap'] }, { id: 'r3', px: [269, 148], w: 37, h: 35, clears: ['card'] } ] });
const D = (id, name, game, how, k, o) => P3.def(id, { layer: 'vmm', name, game, how, mount: 'floor', build: P3C.asProp(k, o) });
D('vmm-ghostcard', 'Phantom card', 'Phantom PCI', 'An old network card, standing on its gold edge. No such card is in the machine: the host only acts it, down to its name, and the guest loads a driver for it all the same.', 'b6-vmm-costume-vmm', { size: 0.95, pair: PAIRS['b6-vmm-costume-vmm'], turn: -0.3 });
D('vmm-balloon', 'Bellows on strings', 'Balloon Pump', 'A bellows hanging folded from its wooden cross. When the host runs short of memory, it is blown up inside the guest: it takes up room there, and the guest gives that room back.', 'puffer-vmm', { size: 1.4, pair: PAIRS['puffer-vmm'], turn: -0.3, legs: ({ s }) => { s.position.x = 0.7; s.position.y = -0.75; } });
D('vmm-snapshot', 'Instant camera', 'State Polaroid', 'An instant camera, ready for its picture. A snapshot keeps the whole machine as it stands at one moment, and whatever happens after, it can be put back just so.', 'snapshot-stack-vmm', { size: 1.7, pair: PAIRS['snapshot-stack-vmm'], turn: -0.5, legs: ({ s }) => { s.position.x = -1.2; s.position.z = 0; } });
const more = { wing: ['vmm-ghostcard'], disk: ['vmm-balloon'], moon: ['vmm-snapshot'], screen: ['vmm-balloon'], gap: ['vmm-ghostcard'], card: ['vmm-snapshot'] };
for (const s of P3.seats[VID]) { if (s.id === 'near') s.prefer = [...s.prefer, 'vmm-ghostcard', 'vmm-balloon', 'vmm-snapshot']; else if (more[s.id]) s.only = [...s.only, ...more[s.id]]; }
}
