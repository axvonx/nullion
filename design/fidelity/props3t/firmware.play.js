// Firmware on the layers page (see application.play.js): where critters stand in the vault aisle, and the two props that wake up: the coin cell (its snail)
// and the chip with a glass window (its beetle). Owner, 2026-12-24: "Wakes up" for both.
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const { THREE } = T3, kitOf = () => window.SP_KIT;
const VID = 'firmware/a3t', grow = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(Math.max(k, 1e-3)); };
const PAIRS = {
  'coin-snail-firmware': { prop: 'fw-cmos', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a coin cell',
    pose(M, k) { // the coin stands on its rim, its hand ticking; a rock, then foot, neck and eyes slide out from behind it, and last its computer comes
      const R = (M.R ??= M.G.children.find((c) => c.children.some((q) => q.children.length > 4)) ?? M.G.children[0]), B = (M.B ??= R.children.find((c) => c.children.length >= 3 && c.position.x < 0)), pc = (M.pc ??= R.children.find((c) => c !== B && c.children.length > 4)), [foot, neck, stL, stR, shell] = parts(M, B);
      const wake = st(0.22, 0.6, k); if (k >= 1) { grow(neck, 1); foot.visible = true; grow(pc, 1); return; }
      shell.position.y = mix(0.71, 0.84, st(0.2, 0.45, k)); shell.rotation.z += 0.09 * Math.sin(k * 44) * st(0, 0.08, k) * (1 - st(0.2, 0.32, k)); foot.scale.multiplyScalar(Math.max(1e-3, wake)); foot.visible = wake > 0.02; grow(neck, st(0.36, 0.68, k)); neck.position.x = mix(0.1, neck.position.x, wake); grow(pc, st(0.72, 1, k));
    } },
  'sun-beetle-firmware': { prop: 'fw-ucode', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a chip',
    pose(M, k) { // the chip stands on its pins; it stretches, and the head comes out of its end
      const R = M.G.children[0], B = R.children[0], body = B.children[0], head = (M.head ??= body.children.find((c) => c.isGroup && Math.abs(c.position.x - 0.78) < 0.02)); if (!head) throw new Error('sun beetle: its head is not where it was drawn');
      if (k >= 1) { grow(head, 1); head.position.x = 0.78; return; } const out = st(0.35, 0.7, k), hop = Math.sin(Math.PI * st(0.7, 0.95, k)) * 0.14; grow(head, out); head.position.x = mix(0.5, 0.78, out); body.position.y += hop - 0.05 * Math.sin(Math.PI * st(0.05, 0.35, k)); body.rotation.z = 0.05 * Math.sin(k * 50) * st(0, 0.06, k) * (1 - st(0.24, 0.34, k));
    } },
};
function parts(M, B) { if (M.bits) return M.bits; const c = B.children; const shell = c.find((q) => Math.abs(q.position.y - 0.84) < 0.03 && q.children.length > 6), foot = c[0], neck = c.find((q) => q.position.x > 0.5); if (!shell || !neck) throw new Error('coin snail: its parts are not where they were drawn'); return (M.bits = [foot, neck, null, null, shell]); }
P3C.layer('firmware', { vid: VID, title: 'Firmware', solo: 'r2', glow: 1, gain: 1.2, tone: { ramp: ['#062c12', '#46e070', '#e4ffe4'], keep: 0.3, keepOf: { 'half-flashed-dodo-firmware': 0.6 } },
  size: { 'boot': 0.75, 'beep-wren-firmware': 0.72, 'sun-beetle-firmware': 0.75, 'coin-snail-firmware': 0.85, 'barnacle-firmware': 0.75, 'tick-clock-kernel-arch': 0.75, 'gremlin-drivers': 0.8, 'f2-key-firmware': 0.8 }, floor: 0, critters: window.SP_ROSTER.firmware, pairs: PAIRS, mine: { 'crit-sentinel': { day: ['drone2'] } }, still: {},
  // a low steel cabinet against the wall by the door, for one to stand on
  dress: ({ K, PAL }) => { const steel = K.mat(PAL.band('steel'), '#40d070', { emissive: '#0f5a28' }), dark = K.mat(PAL.band('steel'), '#0a461e', { emissive: '#04200e' }), front = K.mat(PAL.band('steel'), '#148a3a', { emissive: '#0a3a18' }), out = [], b = (...a) => out.push(K.box(...a));
    b(1.0, 1.75, 0.445, 0.5, 0.98, 1.62, steel); b(1.02, 1.75, 0.2, 0.445, 1.02, 1.6, front); for (const x of [1.05, 1.29]) { b(x, x + 0.21, 0.24, 0.41, 1.005, 1.02, steel); b(x + 0.07, x + 0.14, 0.31, 0.34, 0.99, 1.005, dark); } for (const x of [1.03, 1.5]) b(x, x + 0.05, 0, 0.2, 1.04, 1.09, dark); for (const [x, z, y] of [[1.04, 1.64, 2.3], [-0.23, 2.03, 2.46]]) b(x - 0.012, x + 0.012, y, 2.700, z - 0.012, z + 0.012, front); return out; },
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
    { id: 'l1', at: [0.35, 0, 5.3], room: [1.1, 1, 1], w: 34, h: 26, clears: ['hang-aisle'] }, { id: 'l2', at: [-0.45, 0, 3.3], room: [0.85, 0.8, 0.7], w: 38, h: 29 }, { id: 'l3', at: [-0.4, 0, 2.15], room: [0.75, 0.6, 0.45], w: 46, h: 33 },
    { id: 'r1', at: [1.32, 0, 2.42], room: [0.33, 0.6, 0.42], w: 36, h: 30 }, { id: 'r2', at: [1.15, 0.5, 1.45], room: [0.28, 0.5, 0.32], w: 42, h: 32 }, { id: 'r3', at: [1.12, 0.5, 1.14], room: [0.23, 0.4, 0.26], w: 44, h: 32 } ] });
const D = (id, name, how, k, o) => P3.def(id, { layer: 'firmware', name, game: name, how, mount: window.P3.defs['floppy-relic'].mount, build: P3C.asProp(k, o) });
const boxed = ({ g, s, mat }) => { g.add(P3.fwBox(mat)); s.position.x = 0.07; }; // in the pulled-out box, like the floppy: they do not float by the wall
D('fw-cmos', 'Coin cell', 'The coin cell that keeps the clock while the machine is off, its red hand ticking. It can wake up: then it is the snail that wears it.', 'coin-snail-firmware', { size: 0.23, pair: PAIRS['coin-snail-firmware'], turn: 0, legs: boxed });
D('fw-ucode', 'Chip with a glass window', 'A memory chip with a glass window: light wipes what it holds. It can wake up: then it is the beetle with a glass back.', 'sun-beetle-firmware', { size: 0.24, pair: PAIRS['sun-beetle-firmware'], turn: -0.55, legs: boxed });
// this aisle is narrow, so its props hung close to the eye and filled the picture (owner, 2026-12-24: "space them out and also make some critters and props naturally smaller"): smaller, and still fixed to the wall and ceiling
for (const s of P3.seats[VID]) { const reach = { 'wall-near': 0.3, box: 0.41 }[s.id]; if (reach) { s.scale = 0.72; s.at = [-1 + reach * 0.72, s.at[1], s.at[2] + 0.12]; } else if (s.id === 'hang-door' || s.id === 'hang-aisle') { s.scale = 0.76; s.at = [s.at[0], s.at[1] - (s.id === 'hang-door' ? 0.4 : 0.24), s.at[2]]; } } // lower too, on the rods of the dress below
for (const s of P3.seats[VID]) if (s.mount === P3.defs['floppy-relic'].mount) { s.only = [...s.only, 'fw-cmos', 'fw-ucode']; if (s.prefer) s.prefer = [...s.prefer, 'fw-cmos', 'fw-ucode']; }
}
