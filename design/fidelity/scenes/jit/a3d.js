// Foundry, in depth. LIGHT PLAN: a winter dusk, the shed's doors shut and no daylight; the furnace at the far end of the hall
// (world x +0.6, left of its centre line, z 6) is the key: a big orange source that rakes the floor, the near flasks and the
// truss undersides toward the viewer; the poured cups are small second suns (red to orange as they cool). The brightest
// place is the furnace mouth, well right of the cursor lane (vanishing point x 215); the near hall and the left wall fall
// into blue-black, so the warm/cool split is orange light against indigo shadow, with haze that goes dark amber with depth.
// In the S2 game pass the whole shed dims one step but the furnace, the stream and the cups stay the lightest.
{
const segD = (ax, ay, bx, by, r) => (x, y) => {
  const vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy || 1, u = clamp01(((x - ax) * vx + (y - ay) * vy) / l2);
  return r - Math.hypot(x - ax - vx * u, y - ay - vy * u);
};
const seg = (sh, ax, ay, bx, by, r, mat, o) => sh([Math.min(ax, bx) - r - 2, Math.min(ay, by) - r - 2, Math.max(ax, bx) + r + 2, Math.max(ay, by) + r + 2], segD(ax, ay, bx, by, r), mat, o);
const frac = (v) => v - Math.floor(v);
const box = (sh, x0, y0, x1, y1, mat, o) => sh([x0 - 1, y0 - 1, x1 + 1, y1 + 1], rectD(x0, y0, x1, y1), mat, o);
function flatten(F, flags) {
  const len = [], sc2 = [], len2 = [];
  for (const [nm, id] of Object.entries(RID)) {
    len[id] = this.ramps[nm].length - 1;
    const own = this.ramps[nm + '~s2'], base = nm.replace(/~(w|s2)$/, '');
    sc2[id] = own || nm.endsWith('~s2') ? 1 : (this.s2?.[nm] ?? this.s2?.[base] ?? this.s2?.default ?? S2_DIM);
    len2[id] = own ? own.length - 1 : len[id];
  }
  for (let i = 0; i < W * H; i++) {
    if (F.glow[i] > 0.06) continue;
    const rid = F.ramp[i], pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]);
    const s2 = flags.s2 ? sc2[rid] : 1, n = flags.s2 ? len2[rid] : len[rid]; if (!n) continue;
    const v = pos * s2 * n, q = Math.round(v), tgt = q + (v - q) * 0.7;
    F.I[i] = (tgt / n / s2 - F.tone[i]) / 0.9;
  }
}
const CH = 1.9, AX = 2.3, Z0 = 6.4, FURN = [0.6, -0.2, 6.2];
const MOULD_X = 0.4, MZ = [1.7, 2.4, 3.1, 3.8, 4.5];
const geom = (P) => ({ f: P.f ?? 95, vx: P.vx ?? 215, vy: P.vy ?? 68, eh: P.eh ?? 1.0 });
const light = (X, Y, Z, n) => {
  const dx = FURN[0] - X, dy = FURN[1] - Y, dz = FURN[2] - Z, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2);
  const c = Math.max(0.15, (n[0] * dx + n[1] * dy + n[2] * dz) / d);
  let I = 0.2 + 1.5 * c / (1 + 0.07 * d2);
  for (const mz of MZ) { const ex = X - MOULD_X, ey = Y - 0.8, ez = Z - mz, e2 = ex * ex + ey * ey * 0.5 + ez * ez; I += 0.5 * Math.max(0.2, -n[1]) / (1 + 2.5 * e2); }
  return I;
};
let CACHE = null;
function castBase(P, flags, ids) {
  const G = geom(P), key = JSON.stringify(P) + flags.light + flags.tex;
  if (CACHE && CACHE.key === key) return CACHE;
  const N = W * H, B = { key, ramp: new Int16Array(N), tone: new Float32Array(N), I: new Float32Array(N), depth: new Float32Array(N), glow: new Float32Array(N), glowR: new Int16Array(N) };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    let dx = (x + 0.5 - G.vx) / G.f; if (P.mirror) dx = -dx;
    const dy = (y + 0.5 - G.vy) / G.f;
    let t = Z0, kind = 'back', n = [0, 0, -1];
    const hit = (tt, k, nn) => { if (tt > 0 && tt < t) { t = tt; kind = k; n = nn; } };
    if (dy > 1e-4) hit(G.eh / dy, 'floor', [0, -1, 0]);
    if (dy < -1e-4) hit(CH / -dy, 'ceil', [0, 1, 0]);
    if (dx < -1e-4) hit(AX / -dx, 'left', [1, 0, 0]);
    if (dx > 1e-4) hit(AX / dx, 'right', [-1, 0, 0]);
    // sand flasks on the floor: three boxes under the rail
    for (const mz of MZ) {
      const x0 = MOULD_X - 0.3, x1 = MOULD_X + 0.3, z0 = mz - 0.3, z1 = mz + 0.3, ytop = G.eh - 0.22;
      if (dy > 1e-4) { const tt = ytop / dy; const X = dx * tt, Z = tt; if (X > x0 && X < x1 && Z > z0 && Z < z1) hit(tt, 'flask', [0, -1, 0]); }
      const tf = z0 / 1; const Xf = dx * tf, Yf = dy * tf; if (Xf > x0 && Xf < x1 && Yf > ytop && Yf < G.eh) hit(tf, 'flaskf', [0, 0, -1]);
      const sx = dx > 0 ? x0 : x1; const ts = sx / dx; if (dx !== 0 && ts > 0) { const Y = dy * ts, Z = ts; if (Y > ytop && Y < G.eh && Z > z0 && Z < z1) hit(ts, 'flaskf', [dx > 0 ? -1 : 1, 0, 0]); }
    }
    const X = dx * t, Y = dy * t, Z = t;
    let r = 'wall', tone = 0, gl = 0, gr = '';
    if (kind === 'floor') { r = 'sand'; tone = flags.tex ? (hash2(Math.floor(X * 40), Math.floor(Z * 40)) - 0.5) * 0.12 + (vnoise(X * 6, Z * 6) - 0.5) * 0.22 + (vnoise(X * 1.5 + 9, Z * 1.5) > 0.62 ? -0.15 : 0) : 0; if (flags.tex && Math.abs(frac(Z / 1.1) - 0.5) > 0.49) tone -= 0.06; }
    else if (kind === 'flask') { r = 'sand'; tone = 0.08; }
    else if (kind === 'flaskf') { r = 'brick'; tone = 0.0; }
    else if (kind === 'ceil') { r = 'wall'; tone = -0.12; if (flags.tex) { const tb = frac(Z / 0.9); if (tb < 0.14) { r = 'iron'; tone = 0; } } }
    else if (kind === 'left' || kind === 'right') {
      r = 'brick'; const row = Math.floor(Y / 0.12), bx = frac((Z + (row & 1) * 0.15) / 0.3);
      tone = flags.tex ? (frac(Y / 0.12) < 0.1 || bx < 0.06 ? -0.1 : 0.0) + (hash2(Math.floor((Z + (row & 1) * 0.15) / 0.3), row) - 0.5) * 0.06 : 0;
      if (Y > -CH + 0.15 && Y < -CH + 0.4) { r = 'iron'; tone = -0.05; }
      // pilasters every 1.6
      if (frac(Z / 1.6) < 0.1) { r = 'iron'; tone = -0.12; }
      if (Y > G.eh - 0.5 && r === 'brick') tone -= 0.12;
    } else {
      r = 'brick'; tone = -0.05;
      // the furnace mouth: an arch of fire
      const fx = X - FURN[0], fy = Y - FURN[1];
      if (Math.abs(fx) < 0.55 && fy > -0.1 - (0.55 - Math.abs(fx)) * 0.0 && fy < 0.8 && !(fy < -0.35)) { r = 'melt'; gl = 0.55 + (flags.tex ? 0.2 * vnoise(X * 14, Y * 14) : 0); gr = 'melt'; }
      if (Math.abs(fx) < 0.75 && fy > -0.35 && fy < 0.82 && Math.abs(fx) >= 0.55) { r = 'iron'; tone = 0; }
      if (fy < -0.35 && fy > -1.2 && Math.abs(fx) < 0.35) { r = 'iron'; tone = -0.1; }   // the stack
    }
    const I = flags.light ? light(X, Y, Z, n) : 0.62;
    B.ramp[i] = ids[r]; B.tone[i] = tone; B.I[i] = Math.min(1.2, I); B.depth[i] = clamp01(t / Z0) * 0.9; B.glow[i] = gl; if (gl) B.glowR[i] = ids[gr];
  }
  CACHE = B; return B;
}
const proj = (G, P, X, Y, Z) => [G.vx + (P.mirror ? -1 : 1) * G.f * X / Z, G.vy + G.f * Y / Z, G.f / Z];
const smooth = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
// the crucible's place and tip at time t: three moulds, 10 s each (2 s travel, 6 s pour, 2 s rest)
function pourState(t) {
  const NM = MZ.length, cyc = ((t % (10 * NM)) + 10 * NM) % (10 * NM), i = Math.floor(cyc / 10), ph = cyc % 10, prev = (i + NM - 1) % NM;
  const z0 = i === 0 ? MZ[0] - 0.9 : MZ[prev], z = ph < 2 ? MZ[i] * smooth(ph / 2) + MZ[prev] * (1 - smooth(ph / 2)) : MZ[i];
  const tip = ph < 2 ? 0 : ph < 3 ? smooth(ph - 2) : ph < 7 ? 1 : ph < 8 ? 1 - smooth(ph - 7) : 0;
  return { i, ph, z, tip, pouring: ph >= 2.6 && ph < 7.4 };
}
SCENES['jit/a3d'] = {
  title: 'JIT: the bronze foundry',
  name: 'Bronze foundry: in depth',
  card: 'The same foundry seen down its length: a furnace glowing at the far end, a monorail along the roof with the crucible hanging from it, and three sand flasks on the floor taking the pour one after another, brick walls and iron trusses fading into the dark.',
  layer: 'jit',
  mode: 'rgb6',
  ramps: {
    wall: ['#000033', '#000066', '#333366', '#663366', '#cc6633', '#ffcc66'],
    iron: ['#000033', '#333366', '#666699', '#9999cc', '#cc9966', '#ffcc66'],
    sand: ['#000033', '#331133', '#663344', '#aa5533', '#dd8844', '#ffcc99'],
    brick: ['#000000', '#330033', '#663333', '#993300', '#cc6600', '#ff9933'],
    bronze: ['#330000', '#663300', '#996600', '#cc9933', '#ffcc66', '#ffffcc'],
    melt: ['#993300', '#cc6600', '#ff9900', '#ffcc33', '#ffff99'],
    'melt~s2': ['#330000', '#663300', '#993300', '#cc6600', '#cc9933'],
  },
  s2: { default: S2_DIM, bronze: 0.85, brick: 0.9, sand: 0.85, wall: 0.9, iron: 0.9 },
  takes: [
    { id: 'K1', name: 'A hall that runs away', area: 'form', refs: ['r1', 'r2', 'r4'],
      seen: 'The foundry photographs (r1, r4) are long sheds: walls, trusses and a floor of flasks running to a bright furnace.',
      rule: 'Floor, walls and truss ribs converge on one vanishing point right of the lane; the flasks sit on the floor in a row and shrink.',
      apply: 'castBase(): planes at fixed world distance; three flasks as boxes.' },
    { id: 'K2', name: 'The furnace is the key light', area: 'light', refs: ['r1', 'r3'],
      seen: 'In r1 everything is lit from the fire: floor sheen and brick edges toward it, the rest blue-black.',
      rule: 'One big warm point source at the far end lights every surface by facing and distance; nothing else lights the hall except the cups.',
      apply: 'light(): 1.6 c / (1 + 0.12 d^2) from the furnace, ambient 0.1.' },
    { id: 'K3', name: 'Brick courses and iron ribs', area: 'texture', refs: ['r5', 'r6'],
      seen: 'Brick in courses with offset joints; iron pilasters and truss ribs.',
      rule: 'Courses are laid out in world units on the wall plane so they foreshorten; ribs every 0.9 on the roof, pilasters every 1.6.',
      apply: 'castBase wall and ceiling branches.' },
    { id: 'K4', name: 'The pour', area: 'motion', refs: ['r2', 'r4'],
      seen: 'A thin stream into a cup on a sand mould (r2).',
      rule: 'The crucible hangs from the roof rail, travels to each flask, tips and pours a thin stream; the cup glows and cools.',
      apply: 'pourState(t); the crucible, its rail and the stream are projected shapes; keepOut covers them.' },
    { id: 'K5', name: 'Indigo shade against orange', area: 'palette', refs: ['r1', 'r5'],
      seen: 'Orange firelight, indigo shade.',
      rule: 'Shadow ramps start in blue-black; the warm end is orange to cream; no neutral grey.',
      apply: 'the base foundry ramps.' },
    { id: 'K6', name: 'Haze goes amber with depth', area: 'light', refs: ['r1', 'r3'],
      seen: 'Smoke between the viewer and the fire lifts the far hall.',
      rule: 'Depth feeds the engine haze so the far wall and furnace soften toward amber.',
      apply: 'render L.haze and the depth plane.' },
  ],
  thumbs: [{ label: 'hall, furnace right of the lane' }, { label: 'mirrored', mirror: true }, { label: 'lower camera', eh: 0.8, vy: 76 }, { label: 'wider lens', f: 80 }],
  pick: 0,
  pickWhy: "Agent's pick: the flasks and rail run down the left of the lane, the furnace glows right of it.",
  landed: {
    K1: 'partly: converging walls, floor and ribs; judged from the shots.',
    K2: 'partly: the furnace is the only key light and rakes the floor; the near hall is dark.',
    K3: 'partly: brick courses foreshorten on both walls; the ribs read.',
    K4: 'partly: the crucible, rail and stream are projected; check the motion shots.',
    K5: 'yes: indigo shade, orange light.',
    K6: 'partly: engine haze on the depth plane.',
  },
  render(F, flags, P, t) {
    const G = geom(P), tt = flags.motion ? t : 14, ids = RID;
    F.clear();
    const B = castBase(P, flags, ids);
    F.ramp.set(B.ramp); F.tone.set(B.tone); F.depth.set(B.depth); F.glow.set(B.glow); F.glowR.set(B.glowR);
    const sh = (box, d, mat, o) => shape(F, flags, box, d, mat, o);
    const ps = pourState(tt + 4);
    // the rail along the roof centre-line over the flasks, and the crucible hanging from a trolley
    const r0 = proj(G, P, MOULD_X, -CH + 0.08, 0.6), r1 = proj(G, P, MOULD_X, -CH + 0.08, 5.6);
    seg(sh, r0[0], r0[1], r1[0], r1[1], 0.8, (x, y, h, o) => { o.r = 'iron'; o.t = -0.05; }, { depth: 0.5, bevel: 0.5 });
    const tr = proj(G, P, MOULD_X, -CH + 0.08, ps.z), s = tr[2];
    const potTop = proj(G, P, MOULD_X, -0.42, ps.z), ang = ps.tip * 1.0;
    seg(sh, tr[0], tr[1], potTop[0], potTop[1] - 0.25 * s, 0.5, (x, y, h, o) => { o.r = 'iron'; o.t = -0.1; }, { depth: 0.5, bevel: 0.5 });
    // the pot: a thick dark cylinder, tipped toward +z (away) by ang
    const pc = [potTop[0], potTop[1] + 0.22 * s], hw = 0.12 * s, hh = 0.16 * s;
    const lipx = pc[0] + (P.mirror ? -1 : 1) * 0 , lipy = pc[1] + hh * 0.9;
    sh([pc[0] - hw - 3, pc[1] - hh - 3, pc[0] + hw + 3, pc[1] + hh + 3], (x, y) => Math.min(hw - Math.abs(x - pc[0]) * (1 + 0.2 * (y - pc[1]) / hh), hh - Math.abs(y - pc[1])),
      (x, y, h, o) => { o.r = 'bronze'; o.t = -0.05 + 0.25 * Math.max(0, (y - pc[1]) / hh); o.s = 0.2; o.gr = 'melt'; o.g = ps.pouring ? 0.12 + 0.2 * Math.max(0, (y - pc[1]) / hh) : 0.06; }, { depth: 0.5, bevel: 1.5 });
    sh([pc[0] - hw * 0.8, pc[1] - hh - 1, pc[0] + hw * 0.8, pc[1] - hh + 2.5], (x, y) => Math.min(hw * 0.8 - Math.abs(x - pc[0]), 2.5 - Math.abs(y - (pc[1] - hh + 1))), (x, y, h, o) => { o.r = 'melt'; o.gr = 'melt'; o.g = 0.7; }, { depth: 0.5 });
    // the stream, flask cups and their heat
    MZ.forEach((mz, k) => {
      const cup = proj(G, P, MOULD_X, 0, mz + 0 , ), top = proj(G, P, MOULD_X, G.eh - 0.22, mz), c = [top[0], top[1] - 0.0];
      const cyc = (((tt + 4) % (10 * MZ.length)) + 10 * MZ.length) % (10 * MZ.length), NMZ = MZ.length;
      let heat = 0; const since = (cyc - (k * 10 + 7) + 10 * NMZ) % (10 * NMZ); if (since < 24 || (k === ps.i && ps.pouring)) heat = k === ps.i && ps.pouring ? 1 : Math.max(0.12, 1 - since / 24);
      const fl = proj(G, P, MOULD_X, G.eh - 0.22, mz);
      sh([c[0] - 5, c[1] - 3, c[0] + 5, c[1] + 3], (x, y) => 1 - Math.hypot((x - c[0]) / 0.1 / fl[2] * 0.3, (y - c[1]) / 0.05 / fl[2] * 0.3), (x, y, h, o) => { o.r = 'melt'; o.gr = 'melt'; o.g = 0.2 + 0.75 * heat; o.t = -0.2 + 0.2 * heat; }, { depth: 0.6, bevel: 0.6 });
      if (k === ps.i && ps.pouring) seg(sh, pc[0] + 0.2 * hw, pc[1] + hh * 0.8, c[0], c[1], 1.3, (x, y, h, o) => { o.r = 'melt'; o.gr = 'melt'; o.g = 1; o.t = 0.5; }, { depth: 0.5 });
    });
    // the shed's things: crates and sand barrels on the left, tongs on the wall, an ingot stack and a water barrel on the right
    const shadowE = (X, Z, rx, rz) => { const q = proj(G, P, X, G.eh, Z); sh([q[0] - rx * q[2] - 2, q[1] - 4, q[0] + rx * q[2] + 2, q[1] + 4], (x, y) => 1 - Math.hypot((x - q[0]) / (rx * q[2]), (y - q[1]) / (rz * q[2] * 0.5)), (x, y, h, o) => { o.r = 'sand'; o.t = -0.22; }, { depth: 0.4, bevel: 1 }); };
    const crate = (X, Z, w, hgt, ramp, tn) => { const q = proj(G, P, X, G.eh - hgt, Z), q2 = proj(G, P, X, G.eh, Z), sw = w * q[2];
      shadowE(X + 0.15, Z + 0.1, w * 0.8, w * 0.5);
      box(sh, q[0] - sw / 2, q[1], q[0] + sw / 2, q2[1], (x, y, h, o) => { o.r = ramp; o.t = tn + (frac((x - q[0]) / (sw / 3)) < 0.06 ? -0.15 : 0) + (y - q[1] < 1.5 ? 0.15 : 0); }, { depth: 0.45, bevel: 1 }); };
    const barrel = (X, Z, r, hgt) => { const q = proj(G, P, X, G.eh - hgt, Z), q2 = proj(G, P, X, G.eh, Z), sr = r * q[2]; shadowE(X + 0.12, Z + 0.08, r * 1.3, r);
      sh([q[0] - sr - 1, q[1] - 1, q[0] + sr + 1, q2[1] + 1], (x, y) => Math.min(sr * (1 - 0.12 * Math.pow((y - (q[1] + q2[1]) / 2) / ((q2[1] - q[1]) / 2 + 0.01), 2)) - Math.abs(x - q[0]), y - q[1], q2[1] - y), (x, y, h, o) => { o.r = 'iron'; o.t = -0.1 + 0.3 * (x - q[0] + sr) / (2 * sr) + (Math.abs((y - q[1]) - (q2[1] - q[1]) * 0.25) < 0.7 || Math.abs((y - q[1]) - (q2[1] - q[1]) * 0.75) < 0.7 ? -0.2 : 0); }, { depth: 0.45, bevel: 1.5 }); };
    const items = [[-1.75, 1.4, 'c'], [-1.8, 2.15, 'b'], [-1.7, 2.9, 'c'], [-1.8, 3.6, 'b'], [-1.7, 4.4, 'c'], [1.75, 1.6, 'i'], [1.8, 2.7, 'w'], [1.75, 3.9, 'i']];
    for (const [X, Z, kd] of items.slice().sort((a, b) => b[1] - a[1])) {
      if (kd === 'c') { crate(X, Z, 0.5, 0.42, 'wall', 0.05); crate(X + 0.02, Z, 0.4, 0.3, 'sand', 0.0); }
      else if (kd === 'b') barrel(X, Z, 0.2, 0.55);
      else if (kd === 'w') barrel(X, Z, 0.22, 0.6);
      else { crate(X, Z, 0.5, 0.16, 'bronze', 0.0); crate(X, Z + 0.02, 0.4, 0.3, 'bronze', 0.05); }
    }
    for (const Z of [1.2, 2.0, 3.0, 4.2]) { const a = proj(G, P, -AX + 0.03, G.eh - 1.5, Z), b = proj(G, P, -AX + 0.03, G.eh - 0.6, Z), cc = proj(G, P, -AX + 0.03, G.eh - 1.2 + 0.03 * Math.sin(tt * 0.9 + Z), Z + 0.15 + 0.06 * Math.sin(tt * 0.7 + Z * 2));
      seg(sh, a[0], a[1], b[0], b[1], 0.012 * a[2] + 0.3, (x, y, h, o) => { o.r = 'iron'; o.t = 0.1; }, { depth: 0.45 });
      seg(sh, a[0], a[1], cc[0], cc[1], 0.01 * a[2] + 0.3, (x, y, h, o) => { o.r = 'iron'; o.t = 0.0; }, { depth: 0.45 }); }
    // furnace flicker and rising embers
    { // the mouth's rectangle on the back wall (the 'melt' arch in castPx): tongues and embers stay inside its iron frame
      const m0 = proj(G, P, FURN[0] - 0.55, FURN[1] - 0.1, Z0), m1 = proj(G, P, FURN[0] + 0.55, FURN[1] + 0.8, Z0);
      const x0 = Math.min(m0[0], m1[0]), x1 = Math.max(m0[0], m1[0]), y0 = Math.min(m0[1], m1[1]), y1 = Math.max(m0[1], m1[1]), mw = x1 - x0, mh = y1 - y0;
      for (let k = 0; k < 10; k++) { const u = ((tt * 0.12 + hash2(k, 21)) % 1), ex = Math.max(x0 + 1, Math.min(x1 - 1, x0 + hash2(k, 22) * mw + 1.5 * Math.sin(tt * 1.3 + k))), ey = y1 - 3 - u * Math.min(25, mh - 4);
        sh([ex - 1, ey - 1, ex + 1, ey + 1], discD(ex, ey, 0.9), (x, y, h, o) => { o.r = 'melt'; o.gr = 'melt'; o.g = 0.8 * (1 - u); }, { depth: 0.6, bevel: 0.5 }); }
      for (let k = 0; k < 4; k++) { const fx = x0 + (k + 0.5) * mw / 4, hw = mw / 8, fh = mh * (0.55 + 0.25 * Math.sin(tt * 3 + k * 2));
        sh([fx - hw - 1, y0, fx + hw + 1, y1], (x, y) => Math.min(hw * (1 - (y1 - y) / fh) - Math.abs(x - fx), y1 - y, y - y0, x - x0, x1 - x), (x, y, h, o) => { o.r = 'melt'; o.gr = 'melt'; o.g = 0.9; o.t = 0.4; }, { depth: 0.6, bevel: 0.8 }); } }
    const L = { amb: 0.3, key: { dir: [0.3, -0.6, 0.7], i: 0.15 }, points: [], haze: { pos: 0.2, amt: 0.2 } };
    const notes = [], nb = (take, x, y, w, h, text) => notes.push({ take, x, y, w, h, text });
    nb('K1', 0, 20, 300, 140, 'hall receding to a vanishing point right of the lane'); nb('K2', 190, 50, 100, 70, 'the furnace key light');
    nb('K3', 0, 10, 130, 90, 'brick courses and iron ribs'); nb('K4', 100, 20, 110, 90, 'rail, crucible, pour');
    nb('K5', 0, 110, 120, 50, 'indigo shade, orange light'); nb('K6', 150, 60, 80, 50, 'amber haze with depth');
    return { L, notes, keepOut: [{ x: 90, y: 22, w: 140, h: 100 }, { x: 220, y: 100, w: 45, h: 38 }], base: B }; // the second: where the pour lands
  },
  post(F, flags, P, t, ex) {
    if (!flags.light) return;
    const B = ex.base;
    for (let i = 0; i < W * H; i++) if (F.ramp[i] === B.ramp[i] && F.tone[i] === B.tone[i] && F.glow[i] === B.glow[i]) { F.I[i] = B.I[i]; F.warm[i] = 0; }
    flatten.call(this, F, flags);
  },
};
}
