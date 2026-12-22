{
// Light plan: inside the sealed vault, no daylight, ever. One caged lamp on a rod hangs in the aisle left of the cursor
// lane and sways a few degrees; it is the brightest thing (x about 112, outside the lane), a pool on the box wall, the
// floor plates and the door's near edge. A second, wall-bracket lamp far down the aisle (also left of the lane) gives
// the aisle its rhythm. Everything else falls into shade with distance (haze to the darkest level); the lane holds only
// floor and the far dark. Green phosphor: lit faces on G2/G3, shade on G0/G1. In the game pass the room dims behind
// the props (rule S2) with the base's per-material scales, so the door and plates stay on G1 with G2 edges.
const base = SCENES['firmware/a'], { G0, G1, G2, G3 } = base.lib;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const fr = (v) => v - Math.floor(v);
const HWR = 1.6, HWL = 1.0, HF = 1.0, HC = -1.7, ZEND = 16; // aisle: right wall X, left wall X, floor Y, ceiling Y (Y down), far wall Z
const YC = -0.1, RD = 0.9; // the door: centre height and radius, in the right wall
const PLANES = [ // nearest first: the door's frame steps out toward the aisle, the slab sits back in it
  { e: 0.12, r0: 1.22, r1: 1.42, k: 3 }, { e: 0.08, r0: 1.1, r1: 1.22, k: 2 }, { e: 0.045, r0: 0.99, r1: 1.1, k: 1 }, { e: 0.01, r0: 0, r1: 0.99, k: 0 },
];
const LAMP1 = [0.2, -1.0, 3.4], LAMP2 = [-0.95, -0.9, 6.0];
const N = W * H;
let G = null; // world position and normal of every pixel
const mk = () => ({ px: new Float32Array(N), py: new Float32Array(N), pz: new Float32Array(N), nx: new Float32Array(N), ny: new Float32Array(N), nz: new Float32Array(N), key: '' });

function render(F, flags, P, t) {
  if (!G) G = mk();
  const mot = flags.motion ? base.lib.motion(t, true) : { wheel: 0 }, wheel = mot.wheel + 0.3;
  const sw = flags.motion ? 0.1 * Math.sin((t * TAU) / 7) : 0;
  const zc = P.zc, tex = flags.tex;
  const lamps = [[LAMP1[0] + sw, LAMP1[1], LAMP1[2]], LAMP2];
  G.lamps = lamps; G.P = P;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, xs = P.mirror ? W - 1 - x : x;
    const dx = (xs + 0.5 - P.vx) / P.f, dy = (y + 0.5 - P.vy) / P.f;
    let t0 = ZEND, kind = 4;
    if (dy > 1e-6) { const q = HF / dy; if (q < t0) { t0 = q; kind = 0; } } else if (dy < -1e-6) { const q = HC / dy; if (q < t0) { t0 = q; kind = 1; } }
    if (dx > 1e-6) { const q = HWR / dx; if (q < t0) { t0 = q; kind = 2; } } else if (dx < -1e-6) { const q = -HWL / dx; if (q < t0) { t0 = q; kind = 3; } }
    let pl = null;
    if (dx > 1e-6) for (const c of PLANES) {
      const q = (HWR - c.e) / dx; if (q >= t0) continue;
      const r = Math.hypot(q - zc, q * dy - YC) / RD;
      if (r >= c.r0 && r < c.r1) { t0 = q; kind = 5; pl = c; break; }
    }
    const X = t0 * dx, Y = t0 * dy, Z = t0;
    let nx = 0, ny = 0, nz = 0, ramp = 'plate', tone = 0, spec = 0;
    if (kind === 0) { // floor plates
      ny = -1; const fx = fr((X + 5) / 0.9), fz = fr(Z / 0.9);
      if (fx < 0.03 || fz < 0.03) ramp = 'seam'; else { tone = -0.12 + (Math.abs(X) < 0.35 ? 0.1 : 0); if (tex) tone += (hash2(Math.floor((X + 5) / 0.9), Math.floor(Z / 0.9)) - 0.5) * 0.12; }
      if (tex && ramp !== 'seam' && (fx < 0.12 || fx > 0.88) && fr(Z / 0.3) < 0.2) ramp = 'rivet';
    } else if (kind === 1) { // ceiling with ribs
      ny = 1; tone = -0.15; const fz = fr(Z / 2.4);
      if (fz < 0.09) { ramp = 'steel'; tone = -0.05; nz = (fz / 0.09 - 0.5) * 1.2; } else if (fz > 0.97) ramp = 'seam';
    } else if (kind === 2) { // right wall: panels, a conduit and a kick plate
      nx = -1; const fz = fr(Z / 2.0), fy = fr((Y + 2) / 1.3);
      if (fz < 0.014 || fz > 0.986) ramp = 'seam';
      else if (Y > -1.5 && Y < -1.3) { ramp = 'pipe'; const s = (Y + 1.4) / 0.1; ny = s * 0.8; tone = 0.05; if (tex && fr(Z / 0.6) < 0.05) ramp = 'seam'; }
      else if (Y > 0.8) { ramp = 'steel'; tone = -0.2; }
      else { tone = -0.08; if (tex) { if (fy < 0.015) ramp = 'seam'; else if (fz > 0.04 && fz < 0.07 && fr(Y / 0.28) < 0.3) ramp = 'rivet'; tone += (vnoise(Z * 9, Y * 1.3) - 0.5) * 0.1; } }
    } else if (kind === 3) { // left wall: deposit boxes
      nx = 1; const cu = Z / 0.24, cv = (HF - Y) / 0.34, fu = fr(cu), fv = fr(cv), id = Math.floor(cu) * 17 + Math.floor(cv);
      if (Y < HC + 0.02 || Y > HF - 0.0) ramp = 'seam';
      else if (Y < -1.45) { ramp = 'steel'; tone = -0.1; }
      else {
        ramp = 'box'; tone = -0.05 + (hash2(id, 3) - 0.5) * 0.12;
        const eu = Math.min(fu, 1 - fu), ev = Math.min(fv, 1 - fv);
        if (eu < 0.07 || ev < 0.07) { ramp = 'seam'; }
        else if (eu < 0.15 || ev < 0.15) { nz = fu < 0.5 ? -0.5 : 0.5; ny = fv < 0.5 ? 0.5 : -0.5; if (eu >= ev) { nz = 0; } else { ny = 0; } if (eu < ev) { ny = 0; nz = fu < 0.5 ? 0.6 : -0.6; } else { nz = 0; ny = fv < 0.5 ? -0.6 : 0.6; } }
        if (tex && ramp === 'box') {
          if (Math.abs(fu - 0.5) < 0.12 && Math.abs(fv - 0.4) < 0.07) ramp = 'seam';        // keyhole
          if (fu > 0.28 && fu < 0.72 && fv > 0.68 && fv < 0.82) tone += 0.14;               // number plate
        }
      }
    } else if (kind === 4) { ramp = 'plate'; nz = -1; tone = -0.4; if (Math.abs(X) < 0.5 && Y > -0.2 && Y < 1) { ramp = 'dark'; } }
    else { // the door and its frame, in the right wall
      nx = -1; const u = Z - zc, v = Y - YC, r = Math.hypot(u, v) / RD, a = Math.atan2(v, u), ru = u / (r * RD || 1), rv = v / (r * RD || 1);
      const tiltR = (c) => { nz += ru * c; ny += rv * c; };
      const tiltT = (s, c) => { nz += -rv * s * c; ny += ru * s * c; };
      const k = pl.k;
      if (k === 3) { ramp = 'jamb'; tone = 0.02; if (r < 1.25) tiltR(-0.7); else if (r > 1.38) tiltR(0.7); if (tex && Math.abs(fr(a / TAU * 20) - 0.5) < 0.12 && r > 1.28 && r < 1.34) ramp = 'rivet'; }
      else if (k === 2) { ramp = 'jamb'; tone = -0.08; if (r < 1.12) tiltR(-0.9); else if (r > 1.2) tiltR(0.9); }
      else if (k === 1) { ramp = 'jamb'; tone = -0.14; if (r < 1.02) tiltR(-0.9); }
      else { // the slab
        if (r > 0.86) { ramp = 'steel'; tone = 0; if (r < 0.88) tiltR(-0.8); else if (r > 0.96) tiltR(0.8); }
        else if (r > 0.47) {
          const f = fr(a / TAU * 24 + 0.5 + wheel * 0), s = (f - 0.5) * 2;
          if (Math.abs(s) < 0.64 && r < 0.855) { ramp = 'bolt'; tiltT(s, 0.9); tone = 0.02; if (r > 0.8) tone += 0.06; }
          else { ramp = 'dark'; tone = -0.1; }
        } else if (r > 0.43) {
          const f = fr(a / TAU * 16);
          if (Math.abs(f - 0.5) < 0.22) { ramp = 'rivet'; tiltR(0.5); tone = 0.04; } else ramp = 'dark';
        } else if (r > 0.3) { ramp = 'steel'; tone = -0.04; if (r > 0.38) tiltR(0.8); }
        else if (r > 0.16) { ramp = 'steel'; tone = 0.02; if (r > 0.28) tiltR(0.8); else if (r < 0.18) tiltR(-0.8); }
        else { ramp = 'wheel'; tiltR(r / 0.16 * 0.8); tone = 0.06; }
        // the five-spoke spinner over the bolts
        if (r < 0.6) {
          for (let sp = 0; sp < 5; sp++) {
            const ak = wheel + sp * TAU / 5, along = r * Math.cos(a - ak), lat = r * Math.sin(a - ak);
            const ball = Math.hypot(along - 0.5, lat) < 0.065;
            if (ball) { ramp = 'wheel'; tiltR(0); nz = -rv * 0 + ru * ((along - 0.5) / 0.065) * 0.7; ny = rv * ((along - 0.5) / 0.065) * 0.7 * 0 + (lat / 0.065) * 0.7 * ru * 0; tone = 0.1; spec = 0.3; break; }
            if (along > 0.1 && along < 0.5 && Math.abs(lat) < 0.045) { ramp = 'wheel'; tone = 0.05; spec = 0.3; nz = 0; ny = 0; const s2 = lat / 0.045; nz += Math.sin(ak) * -s2 * 0.9 * 0 + (-Math.sin(ak)) * s2 * 0.9; ny += Math.cos(ak) * s2 * 0.9; break; }
          }
        }
      }
    }
    const nl = Math.hypot(nx, ny, nz) || 1;
    G.px[i] = X; G.py[i] = Y; G.pz[i] = Z;
    // the lit side is toward the aisle; keep the stored normal normalised and facing the eye
    G.nx[i] = nx / nl; G.ny[i] = ny / nl; G.nz[i] = nz / nl;
    const rid = RID[ramp]; if (rid === undefined) throw new Error('unknown ramp ' + ramp);
    F.ramp[i] = rid; F.tone[i] = tone; F.spec[i] = 0; F.depth[i] = clamp(Z / 13, 0, 1);
    F.nrm[i * 3] = (P.mirror ? -nx : nx) / nl; F.nrm[i * 3 + 1] = ny / nl; F.nrm[i * 3 + 2] = -nz / nl;
  }
  // the lamps themselves: a rod, a cage and a bulb, glowing
  const mir = (sx) => (P.mirror ? W - 1 - sx : sx);
  lamps.forEach((L, li) => {
    const Z = L[2], sx = P.vx + (P.f * (P.mirror ? L[0] : L[0])) / Z, sy = P.vy + (P.f * L[1]) / Z, rr = Math.max(1.6, (P.f * 0.1) / Z) * (li ? 0.8 : 1);
    const cx = P.mirror ? W - sx : sx;
    if (li === 0) for (let yy = 0; yy < sy - rr; yy++) { const i = Math.floor(yy) * W + Math.floor(cx); if (i >= 0 && i < N) { F.ramp[i] = RID.steel; F.tone[i] = 0; F.depth[i] = 0.2; F.nrm[i * 3] = 0; F.nrm[i * 3 + 1] = 0; F.nrm[i * 3 + 2] = 1; G.pz[i] = 0; } }
    for (let yy = Math.floor(sy - rr - 2); yy <= sy + rr + 2; yy++) for (let xx = Math.floor(cx - rr - 2); xx <= cx + rr + 2; xx++) {
      if (xx < 0 || xx >= W || yy < 0 || yy >= H) continue;
      const d = Math.hypot(xx + 0.5 - cx, yy + 0.5 - sy), i = yy * W + xx;
      if (d < rr) { F.ramp[i] = RID.bulb; F.tone[i] = 0.2; F.glow[i] = 1; F.glowR[i] = RID.bulb; F.depth[i] = 0.1; F.nrm[i * 3] = 0; F.nrm[i * 3 + 1] = 0; F.nrm[i * 3 + 2] = 1; G.px[i] = 1e3; }
      else if (d < rr + 1.4 && li === 0) { F.ramp[i] = RID.dark; F.tone[i] = 0; F.depth[i] = 0.1; G.px[i] = 1e3; }
    }
  });
  // keepOut: the lamp's swing, and the door with its frame (the wheel turns there)
  const ko = [], bx = (x0, y0, x1, y1) => { x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); if (x1 > x0 && y1 > y0) ko.push({ x: P.mirror ? W - x1 : x0, y: y0, w: x1 - x0, h: y1 - y0 }); };
  bx(P.vx + (P.f * LAMP1[0]) / LAMP1[2] - 14, 0, P.vx + (P.f * LAMP1[0]) / LAMP1[2] + 14, P.vy + (P.f * LAMP1[1]) / LAMP1[2] + 12);
  { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let k = -10; k <= 10; k++) { const z = zc + (k / 10) * RD * 1.0, h = Math.sqrt(Math.max(0, (RD * 1.0) ** 2 - (z - zc) ** 2)), x = P.vx + (P.f * HWR) / z; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, P.vy + (P.f * (YC - h)) / z); y1 = Math.max(y1, P.vy + (P.f * (YC + h)) / z); } bx(x0, y0, x1, y1); }
  return { L: { amb: 0.1, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: { pos: 0.08, amt: 0.6 } }, keepOut: ko, notes: [] };
}

// light from the two lamps, computed in the world per pixel: facing, distance falloff; the engine's own pass is replaced
function post(F, flags, P, t, ex) {
  if (!flags.light) return;
  const lamps = G.lamps, I1 = 1.5, I2 = 1.15, R1 = 7.6, R2 = 6.6;
  for (let i = 0; i < N; i++) {
    if (G.px[i] === 1e3) { F.I[i] = 1; continue; }
    if (G.pz[i] === 0 && F.ramp[i] === RID.steel) { F.I[i] = 0.6; continue; }
    let I = 0.24;
    for (let l = 0; l < 2; l++) {
      const L = lamps[l], dx = L[0] - G.px[i], dy = L[1] - G.py[i], dz = L[2] - G.pz[i], d = Math.hypot(dx, dy, dz), R = l ? R2 : R1;
      if (d >= R) continue;
      const c = Math.max(0, (G.nx[i] * dx + G.ny[i] * dy + G.nz[i] * dz) / d);
      I += (l ? I2 : I1) * (1 - d / R) ** 1.6 * c;
    }
    F.I[i] = I; F.warm[i] = 0;
  }
}

SCENES['firmware/a3d'] = {
  title: 'Firmware: inside the vault, in depth',
  name: 'The vault door: in depth',
  card: 'The same vault seen down its aisle: deposit boxes along one wall, plate floor and ribbed ceiling running away to a dark end, and the round door set in the right-hand wall, foreshortened into an ellipse of stepped frame, bolts and handwheel. One caged lamp sways over the aisle; its light is all there is. Its slow motion: the handwheel turns a third of a turn and the lamp swings.',
  layer: 'firmware', mode: 'green', customPal: null,
  s2: base.s2,
  ramps: { ...base.ramps, seam: [G0], jamb: [G0, G1, G1, G2, G2, G3], wheel: [G0, G1, G2, G3, G3] },
  takes: [
    { id: 'D1', name: 'The door is a wheel in the wall', area: 'form', refs: ['r3', 'r1'],
      seen: 'The JP Morgan door seen from the aisle is a wheel set in the wall: a stepped frame, then a plain rim, 24 radial bolts, a stud ring and a hub.',
      rule: 'A vault door is read by its rings, and stays readable when seen at a slant.',
      apply: 'The door lies in the aisle\u2019s right wall and every ring (frame steps, rim, bolts, studs, hub) is cast per pixel on that plane, so the circle is foreshortened by the camera instead of drawn as an ellipse.' },
    { id: 'D2', name: 'Stepped frame stands out of the wall', area: 'form', refs: ['r2', 'r4'],
      seen: 'The frames of the Bureau of Engraving and Cleveland doors step out from the wall in tiers.',
      rule: 'The jamb is three tiers nearer the eye than the wall, each lit on the edge that faces the lamp.',
      apply: 'Three planes at 0.10, 0.18 and 0.26 in front of the wall, with edge normals turned radially.' },
    { id: 'D3', name: 'Rows of boxes, converging', area: 'texture', refs: ['r1', 'r9', 'r11'],
      seen: 'Old Colony and the Ocean National engraving line the aisle with deposit boxes in rows that converge.',
      rule: 'The aisle wall is a grid of small doors; their size is the distance.',
      apply: 'The left wall is eight rows of beveled box doors, keyholes and number plates, in world units, so they shrink with depth.' },
    { id: 'D4', name: 'One lamp, everything else in shade', area: 'light', refs: ['r7', 'r9', 'r8'],
      seen: 'Piranesi and the Ocean National engraving light a long space from one point and let the far end fall away.',
      rule: 'A single lamp with falloff makes the brightest place; the aisle beyond it goes dark.',
      apply: 'Per-pixel light from two lamps with distance falloff and facing; haze takes the far aisle to the darkest level.' },
    { id: 'D5', name: 'Direction tells the material in four levels', area: 'palette', refs: ['r12', 'r13', 'r10'],
      seen: 'Metal plates run in streaks, the dithered Hercules image separates parts by density alone.',
      rule: 'With four greens, floor plates, box doors, pipe and door steel differ by pattern and facing.',
      apply: 'Floor: square plates with rivets; walls: panels, kick plate, a pipe along the wall; door: radial bolts, lathe rings.' },
    { id: 'D6', name: 'Cause, then the room answers', area: 'motion', refs: ['r6', 'r5'],
      seen: 'The handwheel is what moves the bolts.',
      rule: 'The wheel turns; the lamp sways on its rod a few degrees.',
      apply: 'The spinner turns a third of a turn in a 16 s loop; the lamp swings 0.1 units on a 7 s period; the lighting follows it.' },
  ],
  thumbs: [
    { label: 'down the aisle, door on the right', vx: 100, vy: 80, f: 160, zc: 2.3 },
    { label: 'closer: the door towers', vx: 100, vy: 92, f: 185, zc: 2.1 },
    { label: 'deeper aisle: the door further', vx: 90, vy: 76, f: 150, zc: 3.2 },
    { label: 'mirrored: door on the left', vx: 100, vy: 80, f: 160, zc: 2.3, mirror: true },
  ],
  pick: 0, pickWhy: 'The door fills the right third as a slanted ellipse, the vanishing point sits left of the lane at x 100, the lamp and the box wall are left of it, and the lane holds only floor, ribs and the dark far end.',
  landed: {
    D1: 'yes: the door reads as a wheel set in the wall at a slant: frame tiers, rim, a ring of dark-gapped bolts, stud ring, hub and the five-spoke spinner, all foreshortened into an ellipse that fills the right third',
    D2: 'partly: three stepped tiers stand out of the wall and catch the lamp on their lit lips; seen this grazing they merge into one bright band on the top left, and the tiers are shallow (0.12 at most) so no side faces show',
    D3: 'yes: eight rows of beveled box doors shrink toward the vanishing point at x 100, with keyholes and number plates, and read as a vault aisle even at 75 px',
    D4: 'yes: the lamp (x about 112) is the brightest thing with a pool on the boxes and floor; the door catches the rest; the far end falls to the darkest level left of the lane; the lane holds floor plates only',
    D5: 'partly: floor plates, box doors, conduit and door steel separate by pattern and facing in four greens; the ceiling ribs and the wall panels are the weakest and look alike in shade',
    D6: 'yes: the spinner turns a third of a turn over 16 s and the lamp sways on its rod, so the pool and the box wall light move with it; nothing else moves',
  },
  render, post,
};
}
