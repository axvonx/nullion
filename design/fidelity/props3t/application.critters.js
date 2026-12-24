// Application's critters in 3D (application/z4-3t, the alpine station): the game's Sky Sprites (src/layers/application.ts
// critters; Field Manual crit-songbird: "Glides lazily over sunlit app windows and perches on anything with a flat
// titlebar") and their rare alternate, the butterfly (critters.alt: "only flutters, never lands").
// The sprite, kept: a round body with a paler belly, a head with one dark eye a side, an orange beak, a short tail, white
// wings that flap (about 4.5 a second) and fold against the body when perched, two orange feet when perched, a crest on
// variants 0 and 2. Core individuals show the game's variants 0, 2 and 4 (odd variants are the butterfly): pink, cyan,
// purple. The butterfly: pink wing on the left, gold on the right, a cream body with two ink eyes.
// Motion, kept: Fly + Perch (glides in, lands, sits, takes off); the butterfly only flutters.
{
const K = T3, { THREE, V } = K;
const L = 'application', VID = 'application/z4-3t';
const TP = 16;                    // one loop for every individual (s)
const DEG = 180 / Math.PI;
const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG;        // yaw 0 faces the eye (-z), + turns right
const lerpAng = (a, b, u) => a + (((b - a) % 360 + 540) % 360 - 180) * u;
const GY = 0.04;                  // the pavement's top
const SIZE = 1.25;                // the bird's model (0.7 m long) enlarged so the far ones read as birds, about the sprite's 9 px

// ---- the birds' loops: perch, fly (a quadratic bezier through `via`), perch ... ---------------------------------------
const FLAG_R = [11, 5, 12];       // the top of a flag pole on the right (flags() poles are y 0..5); the left ones stand behind the title
const G0 = [-2.7, GY, 5.6], G1 = [2.9, GY, 5.0], G2 = [-0.3, GY, 7.8], G3 = [2.3, GY, 9.0], G4 = [-5.2, GY, 7.3];
// legs: ['perch', at, seconds, face] (face: the yaw it sits at) or ['fly', to, seconds, via]
// on the layers page other critters stand on the square, so there the bird goes from its flag pole round the sky and back
const LOOPS = [
  window.SP_PLAY ? { phase: 1, legs: [['perch', FLAG_R, 4.6, -82], ['fly', [3.7, 4.3, 7.6], 3.8, [8.1, 7.2, 9.3]], ['fly', [-2.1, 4.5, 6], 3.8, [-0.2, 4.7, 7.6]], ['fly', FLAG_R, 3.8, [9, 6.1, 6.7]]] }
    : { phase: 6.3, legs: [['perch', FLAG_R, 2.8, -82], ['fly', G1, 3.8, [7.6, 6.2, 7.5]], ['perch', G1, 5.6, -70], ['fly', FLAG_R, 3.8, [8.2, 7.4, 8.5]]] },
  { phase: 0, legs: [['perch', G4, 4.2, 65], ['fly', G0, 3.6, [-4.6, 3.6, 6.0]], ['perch', G0, 4.4, -65], ['fly', G4, 3.8, [-3.2, 3.2, 7.6]]] },
  { phase: 2.4, legs: [['perch', G2, 3.4, 65], ['fly', G3, 4.2, [0.4, 3.6, 9.6]], ['perch', G3, 3.8, -65], ['fly', G2, 4.6, [2.6, 2.9, 7.4]]] },
];
const BIRDS = LOOPS.map((Lp) => {
  let t0 = 0, at = null;
  const legs = Lp.legs.map((g) => {
    const [kind, p, dur, x] = g;
    const leg = kind === 'perch' ? { kind, at: p, dur, face: x, t0 } : { kind, to: p, from: at, dur, via: x, t0 };
    at = p; t0 += dur; return leg;
  });
  if (Math.abs(t0 - TP) > 1e-6) throw new Error(`application critters: a bird's loop is ${t0} s, want ${TP}`);
  // where one flight runs into the next, it faces halfway between the way it came and the way it goes
  const head = (a, b) => yawOf(b[0] - a[0], b[2] - a[2]);
  legs.forEach((g, i) => { const n = legs[(i + 1) % legs.length]; if (g.kind === 'fly' && n.kind === 'fly') g.out = n.in = lerpAng(head(g.via, g.to), head(n.from, n.via), 0.5); });
  return { legs, phase: Lp.phase };
});
const bez = (a, c, b, u) => [0, 1, 2].map((i) => (1 - u) * (1 - u) * a[i] + 2 * (1 - u) * u * c[i] + u * u * b[i]);
function bird(k, t) {
  const B = BIRDS[k]; if (!B) throw new Error(`application critters: no route for bird ${k}`);
  const u = (((t + B.phase) % TP) + TP) % TP;
  let i = B.legs.length - 1; while (B.legs[i].t0 > u) i--;
  const g = B.legs[i], w = u - g.t0, prev = B.legs[(i + 3) % 4], next = B.legs[(i + 1) % 4];
  if (g.kind === 'perch') return { at: g.at, yaw: g.face, mode: 'perch', w, left: g.dur - w, pitch: 0 };
  const s = w / g.dur, e = 0.5 * s + 0.5 * s * s * (3 - 2 * s);
  const at = bez(g.from, g.via, g.to, e), ahead = bez(g.from, g.via, g.to, Math.min(1, e + 0.02)), behind = bez(g.from, g.via, g.to, Math.max(0, e - 0.02));
  const vx = ahead[0] - behind[0], vy = ahead[1] - behind[1], vz = ahead[2] - behind[2];
  let yaw = yawOf(vx, vz);
  yaw = lerpAng(lerpAng(g.in ?? prev.face, yaw, sstep(0, 0.16, s)), g.out ?? next.face, sstep(0.8, 1, s));
  if (!Number.isFinite(yaw)) throw new Error(`application critters: bird ${k} has no heading at t ${t}`);
  const pitch = -Math.atan2(vy, Math.hypot(vx, vz)) * DEG * 0.55 * sstep(0, 0.12, s) * (1 - sstep(0.82, 1, s));
  return { at, yaw, mode: 'fly', s, w, pitch, dur: g.dur };
}

// ---- the butterfly: a flutter, never landing: one closed loop over the middle of the square -----------------------------
const TAU = Math.PI * 2;
function moth(t) {
  const u = (t / TP) * TAU;
  const pos = (v) => [1.1 + 1.7 * Math.sin(v) + 0.25 * Math.sin(v * 5), 2.35 + 0.45 * Math.sin(v * 3 + 1) + 0.12 * Math.sin(v * 14), 6.6 + 1.1 * Math.sin(v * 2)];
  const at = pos(u), b = pos(u + 0.04);
  const yaw = lerpAng(0, yawOf(b[0] - at[0], b[2] - at[2]), 0.3);   // it faces mostly out, turned toward where it goes
  return { at, yaw };
}

// ---- clearances: the flag poles (tops at y 5), their flags, the bunting, each other, the frame ---------------------------
const POLES = [[-11, 9], [-8, 12], [-5, 15], [11, 12], [14, 15]];
const FLAGS = [[-10.25, 9], [-7.25, 12], [-4.25, 15], [10.25, 12], [13.25, 15]];
const bunt = [];
for (const [a, b, sag] of [[[-20, 6, 12], [-4, 6, 15], 1.6], [[-4, 6, 15], [14, 6, 16], 1.4]]) for (let i = 0; i <= 40; i++) { const u = i / 40; bunt.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u) - 0.35, a[2] + (b[2] - a[2]) * u]); }
const onScreen = (p, what, t) => {
  const sx = 150 + 118 * p[0] / p[2], sy = 92 - 118 * (p[1] + 0.35 - 1.7) / p[2];
  if (p[2] < 3.5 || sx < 8 || sx > 292 || sy < 12 || sy > 162) throw new Error(`application critters: ${what} leaves the frame at t ${t.toFixed(2)} (screen ${sx.toFixed(0)}, ${sy.toFixed(0)}, z ${p[2].toFixed(1)})`);
};
function solid(p, r, what, t) {
  const c = [p[0], p[1] + 0.33, p[2]];       // the body's middle
  if (p[1] < GY - 1e-6) throw new Error(`application critters: ${what} is under the pavement at t ${t.toFixed(2)}`);
  for (const [x, z] of POLES) if (p[1] < 4.93 && Math.hypot(p[0] - x, p[2] - z) < r) throw new Error(`application critters: ${what} meets the pole at ${x}, ${z} (t ${t.toFixed(2)})`);
  for (const [x, z] of FLAGS) if (Math.hypot(Math.max(0, Math.abs(c[0] - x) - 0.75), Math.max(0, 3.95 - c[1], c[1] - 4.85), Math.abs(c[2] - z) - 0.15) < (p[1] > 4.95 ? 0.4 : r)) throw new Error(`application critters: ${what} meets the flag at ${x}, ${z} (t ${t.toFixed(2)}, ${c.map((v) => v.toFixed(2))})`);
  for (const q of bunt) if (Math.hypot(c[0] - q[0], c[1] - q[1], c[2] - q[2]) < r + 0.4) throw new Error(`application critters: ${what} meets the bunting (t ${t.toFixed(2)}, ${c.map((v) => v.toFixed(2))})`);
}
for (let i = 0; i < 640; i++) {
  const t = (i / 640) * TP, all = [0, 1, 2].map((k) => bird(k, t).at), m = moth(t).at;
  all.forEach((p, k) => { solid(p, 0.72, `bird ${k}`, t); onScreen(p, `bird ${k}`, t); });
  solid(m, 0.52, 'the butterfly', t); onScreen(m, 'the butterfly', t);
  for (let a = 0; a < 3; a++) {
    for (let b = a + 1; b < 3; b++) if (Math.hypot(all[a][0] - all[b][0], all[a][1] - all[b][1], all[a][2] - all[b][2]) < 1.2) throw new Error(`application critters: birds ${a} and ${b} meet at t ${t.toFixed(2)}`);
    if (Math.hypot(all[a][0] - m[0], all[a][1] + 0.33 - m[1], all[a][2] - m[2]) < 1.0) throw new Error(`application critters: bird ${a} meets the butterfly at t ${t.toFixed(2)}`);
  }
}

// ---- the models (three local: +z the critter's front, origin at its feet) ------------------------------------------------
// a flat plate from a plan outline, thickness th, centred on y = 0 (the outline is [x, z] pairs)
function plate(pts, th, m) {
  const s = new THREE.Shape(); pts.forEach(([x, z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z)));
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelThickness: th * 0.35, bevelSize: th * 0.35, bevelSegments: 1, curveSegments: 6 });
  g.rotateX(-Math.PI / 2); g.translate(0, -th / 2, 0);
  return new THREE.Mesh(g, m);
}
const ball = (r, sx, sy, sz, m, x, y, z, seg = 18) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); return o; };
const cone = (r, h, m, x, y, z, rx = 0, rz = 0) => { const o = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); return o; };

// [ramp, body colour, belly colour] per variant: the game's 0, 2, 4
const BODIES = [['#ff5f7a', '#ffd6e0'], ['#4cc9f0', '#d4f3ff'], ['#c58bff', '#ecdcff']];

P3.def('crit-songbird', { layer: L, name: 'Sky Sprite', game: 'Sky Sprite', mount: 'roam', count: 3,
  how: 'The game\u2019s little songbird in 3D: a round body with a pale belly, orange beak and feet, white wings that beat in the air and fold when it sits, a tuft on two of the three. It glides between the flag poles and the pavement and perches.',
  build({ M, k }) {
    const [bc, bl] = BODIES[k % BODIES.length];
    const body = M('critter', { colour: bc }), belly = M('critter', { colour: bl }), white = M('critter', { colour: '#ffffff' });
    const wingTip = M('critter', { colour: '#c4d0e8' }), orange = M('critter', { colour: '#ffb000' }), ink = M('critter', { colour: '#14121e', fill: 0 });
    const G = new THREE.Group(), B = new THREE.Group(), S = new THREE.Group(); S.add(G); S.scale.setScalar(SIZE); G.add(B);
    B.add(ball(1, 0.2, 0.19, 0.27, body, 0, 0.31, 0));
    B.add(ball(1, 0.155, 0.135, 0.205, belly, 0, 0.265, 0.095));
    B.add(ball(1, 0.165, 0.16, 0.16, body, 0, 0.48, 0.17));
    for (const sx of [-1, 1]) {
      B.add(ball(0.038, 1, 1.15, 1, ink, sx * 0.093, 0.515, 0.29, 10));
      B.add(ball(0.012, 1, 1, 1, white, sx * 0.107, 0.528, 0.323, 6));
    }
    B.add(cone(0.062, 0.17, orange, 0, 0.465, 0.375, Math.PI / 2));
    if (k < 2) { B.add(cone(0.04, 0.14, body, -0.02, 0.66, 0.16, -0.3, 0.15)); B.add(cone(0.032, 0.11, body, 0.04, 0.645, 0.12, -0.7, -0.35)); }  // the tuft (variants 0 and 2)
    // the tail: a fan behind, its root inside the body, tipped up
    const tail = new THREE.Group(); tail.position.set(0, 0.34, -0.2); B.add(tail);
    tail.add(plate([[-0.06, 0.04], [0.06, 0.04], [0.13, -0.24], [0, -0.21], [-0.13, -0.24]], 0.035, body));
    tail.rotation.x = 0.35;
    // wings spread (in the air), hinged inside the body's shoulders
    const spread = [], folded = [];
    for (const sx of [-1, 1]) {
      const h = new THREE.Group(); h.position.set(sx * 0.14, 0.4, 0.0); B.add(h);
      const w = plate([[0, 0.12], [sx * 0.22, 0.14], [sx * 0.46, 0.04], [sx * 0.52, -0.06], [sx * 0.34, -0.08], [sx * 0.3, -0.14], [sx * 0.18, -0.11], [sx * 0.12, -0.16], [0, -0.09]], 0.035, white);
      h.add(w);
      const tip = plate([[sx * 0.34, 0.075], [sx * 0.46, 0.04], [sx * 0.52, -0.06], [sx * 0.38, -0.072]], 0.05, wingTip); h.add(tip);
      spread.push({ h, sx });
      // folded: a teardrop of white lying on the flank, its point toward the tail
      const f = new THREE.Group(); f.position.set(sx * 0.185, 0.345, -0.03); f.rotation.x = 0.18; B.add(f);
      f.add(ball(1, 0.045, 0.1, 0.17, white, 0, 0, 0, 14));
      f.add(cone(0.05, 0.19, wingTip, sx * -0.008, -0.01, -0.21, -Math.PI / 2));
      folded.push(f);
    }
    // the feet: legs into the belly, three toes forward and one back
    const feet = new THREE.Group(); G.add(feet);
    for (const sx of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.17, 7), orange); leg.position.set(sx * 0.055, 0.095, 0.02); feet.add(leg);
      for (const a of [-0.5, 0, 0.5, Math.PI]) {
        const toe = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.026, 0.09), orange); toe.position.set(sx * 0.055 + Math.sin(a) * 0.04, 0.013, 0.02 + Math.cos(a) * 0.04); toe.rotation.y = a; feet.add(toe);
      }
    }
    return { obj: S, tick: (t) => {
      const st = bird(k, t), air = st.mode === 'fly';
      for (const { h } of spread) h.visible = air;
      for (const f of folded) f.visible = !air;
      feet.visible = !air || st.s < 0.06 || st.s > 0.9;
      B.rotation.x = 0; B.position.set(0, 0, 0);
      if (air) {
        const beat = Math.sin(t * TAU * 4.5 + k);
        const glide = sstep(0.42, 0.52, st.s) * (1 - sstep(0.66, 0.74, st.s));       // a lazy glide mid-flight
        const a = 0.75 * beat * (1 - glide) + 0.12 * glide;
        for (const { h, sx } of spread) h.rotation.z = sx * a;
        B.position.y = 0.03 * beat * (1 - glide);
        // pitch about the body's middle, so it noses up and down with its path
        const p = st.pitch / DEG; B.rotation.x = p;
        B.position.y += 0.32 * (1 - Math.cos(p)); B.position.z = -0.32 * Math.sin(p);
      } else {
        const land = Math.exp(-st.w * 7) * Math.cos(st.w * 18);                       // the landing's bob
        const hopup = 1 - sstep(0, 0.18, st.left);
        B.position.y = -0.03 * Math.abs(land) - 0.03 * hopup + 0.006 * Math.sin(t * 4 + k);
        const peck = Math.max(0, Math.sin((st.w * 0.9 + k) * TAU / 2.2)) ** 12;       // now and then it dips its head
        B.rotation.x = k === 2 || st.at[1] < 1 ? 0.28 * peck : 0; B.position.z = -0.31 * Math.sin(B.rotation.x) * 0.6;
      }
    } };
  } });

P3.def('crit-butterfly', { layer: L, name: 'Butterfly', game: 'butterfly', mount: 'roam', count: 1, rare: 3,
  how: 'The rare alternate: a butterfly with a pink wing and a gold one, a cream body and two ink eyes. It flutters over the square in loops and never lands.',
  build({ M }) {
    const pink = M('critter', { colour: '#ff9fd0' }), gold = M('critter', { colour: '#ffd166' }), cream = M('critter', { colour: '#fff6e0' });
    const pinkD = M('critter', { colour: '#c0568c' }), goldD = M('critter', { colour: '#b8881c' }), ink = M('critter', { colour: '#14121e', fill: 0 });
    const G = new THREE.Group(), B = new THREE.Group(), S = new THREE.Group(); S.add(G); S.scale.setScalar(1.15); G.add(B);
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.3, 5, 12), cream); body.position.set(0, 0.24, 0); B.add(body);
    B.add(ball(0.095, 1, 1, 1, cream, 0, 0.44, 0.0, 16));
    for (const sx of [-1, 1]) B.add(ball(0.028, 1, 1.2, 1, ink, sx * 0.045, 0.455, 0.084, 8));
    const wings = [];
    // the wing's outline in its own plane (x out from the body, y up): a fore wing and a hind wing, edged a shade darker
    const lobe = (sx, m, pts, th, z) => {
      const s = new THREE.Shape(); s.moveTo(sx * pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i += 2) s.quadraticCurveTo(sx * pts[i][0], pts[i][1], sx * pts[i + 1][0], pts[i + 1][1]);
      const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 1, curveSegments: 10 });
      g.translate(0, 0, z - th / 2); return new THREE.Mesh(g, m);
    };
    for (const [sx, m, d] of [[-1, pink, pinkD], [1, gold, goldD]]) {
      const h = new THREE.Group(); h.position.set(sx * 0.035, 0.27, -0.015); B.add(h);
      h.add(lobe(sx, m, [[0, 0.02], [0.08, 0.33], [0.36, 0.3], [0.45, 0.24], [0.33, 0.06], [0.2, -0.02], [0, 0]], 0.022, 0.006));
      h.add(lobe(sx, m, [[0, 0], [0.3, 0.01], [0.3, -0.13], [0.28, -0.27], [0.13, -0.24], [0.02, -0.17], [0, -0.02]], 0.022, -0.012));
      h.add(ball(0.048, 1, 1, 0.45, d, sx * 0.26, 0.16, 0.012, 10));
      h.add(ball(0.03, 1, 1, 0.5, d, sx * 0.17, -0.13, -0.004, 8));
      wings.push({ h, sx });
    }
    const tick = (t) => {
      const beat = 0.5 + 0.5 * Math.sin(t * TAU * 3.2);
      for (const { h, sx } of wings) h.rotation.y = sx * (0.05 + 0.65 * beat);        // swept back and open again
      B.rotation.x = -0.12 + 0.08 * Math.sin(t * TAU * 1.6); B.position.y = 0.05 * (beat - 0.5) - 0.24;   // the pivot's point is the body's middle
    };
    tick(0);
    return { obj: S, tick };
  } });

// ---- the routes --------------------------------------------------------------------------------------------------------
P3.seat(VID, [
  ...(P3.PROP_SEATS?.[VID] ?? []), // the props' (props3t/application.js)
  ...[0, 1, 2].map((k) => ({ id: 'bird' + k, mount: 'roam', only: ['crit-songbird'], label: ['the right flag pole and the pavement', 'the pavement on the left, spot to spot', 'the middle of the square, spot to spot'][k], path: (t) => { const s = bird(k, t); return { at: s.at, yaw: s.yaw }; } })),
  { id: 'butterfly', mount: 'roam', only: ['crit-butterfly'], label: 'fluttering over the middle of the square', path: (t) => moth(t) },
]);
}
