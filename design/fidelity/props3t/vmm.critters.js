// VMM's critters in 3D: the game's VMM Mimic (src/layers/vmm.ts critters; Field Manual crit-vmm). The sprite, kept: a
// winged visor-beetle: a rounded carapace with a small crest on top, a bright visor band across the middle with two dark
// eyes in it, a wing at each side that flicks between two positions. The motion, kept: Mirror (the pair glides as exact
// mirror images across the middle of the stage, moving apart and together) and Perch (they come down together onto the
// stage floor, wings folded, and lift off again). The layer draws in sodium, so the sprite's greens land on the
// palette's golds here, as they do in the game (game snaps #1ea046 to #544206 and #8cff9c to #c4a020).
// Count 2: one mirrored pair, as Ring −1's wisps (the sprite's mirror() draws each instance twice; a pair reads as that).
{
const K = T3, { THREE, V, box } = K;
const sh = K.shadowed, L = 'vmm', VID = 'vmm/z4-3t';
const TP = 12;                  // one loop (s): the show's
const DEG = Math.PI / 180;
// size (metres): the carapace 0.56 wide, 0.6 high, 0.45 deep on two stubby feet; 1.16 m wingtip to wingtip
const HALF_SPAN = 0.58, HALF_D = 0.24, TOP = 0.74;
const FLOOR = 0.7;              // the stage floor's top (vmm/z4-3t SH)
// ---- the path (scene coords of the hold): side -1 is the left of the pair, +1 the right, both at the same y and z --------
// perched at (±1.5, floor, 11.35) from 11 s to 2.2 s; lift off to the glide height by 3.4 s; glide out and back to 9.8 s;
// settle again by 11 s. The puppets and their strings stand from z 11.7 back; the footlights' trough from z 9.5 forward.
// perched in the dark gaps between the marionettes; the glide is above their heads, against the dark rig, so the pair
// is never gold on gold
const PERCH = { X: 1.5, y: FLOOR, z: 11.35 }, AIR = { X: 2.6, y: 3.95, z: 10.6 };
const ss = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const mix = (a, b, u) => a + (b - a) * u;
function path(t) {
  const u = ((t % TP) + TP) % TP;
  if (u < 2.2 || u >= 11.0) return { ...PERCH, fly: 0, vx: 0 };
  if (u < 3.4) { const e = ss((u - 2.2) / 1.2); return { X: mix(PERCH.X, AIR.X, e), y: mix(PERCH.y, AIR.y, e), z: mix(PERCH.z, AIR.z, e), fly: 1, vx: 0 }; }
  if (u < 9.8) {
    const e = ss((u - 3.4) / 6.4), de = 6 * ((u - 3.4) / 6.4) * (1 - (u - 3.4) / 6.4);
    return { X: AIR.X + 1.3 * Math.sin(2 * Math.PI * e), y: AIR.y + 0.18 * Math.sin(4 * Math.PI * e), z: AIR.z, fly: 1, vx: Math.cos(2 * Math.PI * e) * de };
  }
  const e = ss((u - 9.8) / 1.2);
  return { X: mix(AIR.X, PERCH.X, e), y: mix(AIR.y, PERCH.y, e), z: mix(AIR.z, PERCH.z, e), fly: e < 0.93 ? 1 : 0, vx: 0 };
}
const at = (side, t) => { const p = path(t); return { x: side * p.X, y: p.y, z: p.z, yaw: 18 * Math.tanh(3 * side * p.vx), fly: p.fly }; };
// ---- the clearance check: stage floor, footlights, puppets, posts, frame, the pair -----------------------------------------
// The pick: a point lands at sx = 170 + 210 x / (z - 3.5), sy = 75 + 210 (3.2 - y) / (z - 3.5).
for (let i = 0; i < 1440; i++) {
  const t = (i / 1440) * TP, pair = [at(-1, t), at(1, t)];
  pair.forEach((p, k) => {
    const fail = (m) => { throw new Error(`vmm critters: mimic ${k} ${m} at t ${t.toFixed(2)} s (x ${p.x.toFixed(2)}, y ${p.y.toFixed(2)}, z ${p.z.toFixed(2)})`); };
    const c = Math.abs(Math.cos(p.yaw * DEG)), s = Math.abs(Math.sin(p.yaw * DEG));
    const hx = c * HALF_SPAN + s * HALF_D, hz = c * HALF_D + s * HALF_SPAN;
    if (p.y < FLOOR - 1e-9) fail('sinks into the stage');
    if (p.z - hz < 9.6) fail('meets the footlights');
    if (p.z + hz > 11.7) fail('meets the marionettes');
    if (Math.abs(p.x) + hx > 4.7) fail('meets the proscenium');
    if (p.y + TOP > 4.9) fail('meets the flags and the board');
    if (Math.abs(p.x) - hx < 0.6) fail('closes on its twin');
    const d = p.z - 3.5, sx = 170 + (210 * p.x) / d, sy = 75 + (210 * (3.2 - p.y)) / d;
    if (sx < 12 || sx > 288 || sy > 160 || sy < 30) fail(`leaves the frame (${sx.toFixed(0)}, ${sy.toFixed(0)})`);
  });
}

// ---- the mimic: origin under its feet, front to the eye (scene -z) --------------------------------------------------------
const R0 = 0.3, SX = 0.93, SZ = 0.75, CY = 0.07 + R0;                    // carapace: a squashed ball
P3.def('crit-vmm', { layer: L, name: 'VMM Mimic', game: 'VMM Mimic', mount: 'roam', count: 2,
  how: 'A winged visor-beetle in the stage\u2019s gold: a rounded carapace with a little crest, a bright visor band with two dark eyes, a wing at each side that flicks. A mirrored pair glides apart and together above the stage, then comes down to rest on it, wings folded: a device that copies the real one.',
  build: ({ M, k }) => {
    const c = (colour, o = {}) => M('critter', { colour, ...o });
    const body = c('#1ea046', { phong: true, shininess: 30, specular: 0x554410, emissive: '#0d5a2a' }), light = c('#8cff9c', { emissive: '#5aa868' }), ink = c('#0a461e', { fill: 0 });
    const G = new THREE.Group();
    for (const s of [-1, 1]) G.add(box(s * 0.12 - 0.055, s * 0.12 + 0.055, 0, 0.16, -0.07, 0.07, ink));    // two stubby legs, their tops inside the shell
    const shell = sh(new THREE.Mesh(new THREE.SphereGeometry(R0, 32, 18), body)); shell.scale.set(SX, 1, SZ); shell.position.y = CY; G.add(shell);
    // the visor: a band of the shell, a hair proud of it, with the two eyes standing out of it
    // a closed ring (its two edges turned back into the shell), with the shell's own 32 segments, so no edge of it frays
    const prof = [[0.98, 0.54], [1.025, 0.53], [1.03, 0.47], [1.03, 0.41], [1.025, 0.35], [0.98, 0.34]].map(([f, a]) => new THREE.Vector2(R0 * f * Math.sin(Math.PI * a), R0 * f * Math.cos(Math.PI * a)));
    const band = sh(new THREE.Mesh(new THREE.LatheGeometry(prof, 32), light)); band.scale.set(SX, 1, SZ); band.position.y = CY; G.add(band);
    for (const s of [-1, 1]) G.add(box(s * 0.11 - 0.035, s * 0.11 + 0.035, CY + 0.035, CY + 0.11, -0.238, -0.17, ink));
    // the crest: a short bright knob on the crown
    G.add(box(-0.065, 0.065, CY + R0 - 0.03, CY + R0 + 0.07, -0.05, 0.05, light));
    // the wings: a flat paddle each side on a root inside the shell
    const wings = [-1, 1].map((s) => {
      const hinge = new THREE.Group(); hinge.position.copy(V(s * 0.24, CY + 0.02, 0.03)); G.add(hinge);
      const w = sh(new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), light)); w.scale.set(1, 0.62, 0.18); w.position.x = s * 0.17; hinge.add(w);
      return [hinge, s];
    });
    const side = k === 0 ? -1 : 1;
    return { obj: G, tick: (t) => {
      const fly = at(side, t).fly;
      const up = Math.floor(t * 10) % 2 === 0;                                                     // the game's flick: floor(t * 10 + phase) % 2
      for (const [h, s] of wings) h.rotation.z = fly ? s * (up ? 0.55 : -0.15) : s * -1.05;      // folded down the flanks when it rests
    } };
  } });

P3.seat(VID, [-1, 1].map((side) => ({ id: side < 0 ? 'mimic-left' : 'mimic-right', mount: 'roam', only: ['crit-vmm'],
  label: side < 0 ? 'left of the stage\u2019s middle, its twin\u2019s mirror image' : 'right of the middle',
  path: (t) => { const p = at(side, t); return { at: [p.x, p.y, p.z], yaw: p.yaw }; } })));
}
