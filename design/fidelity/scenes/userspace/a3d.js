{
// Light plan: a late afternoon in the city, the sun low in the west, behind the camera and to the right, so it is the
// warm key: it rakes the face of the left-hand row, lit above the shadow the right-hand row throws across the avenue,
// and strikes the spire at the end of the avenue (the brightest thing, at about x 215, outside the cursor lane). The
// avenue floor and the El's underside stay in blue shade, with a stripe of sun where a cross street lets it through. The
// sky is the cool fill. Brick goes orange where the sun lands and dark blue in shade (the layer's cga16). In the game
// pass the city dims behind the props with the base's per-material ramps.
const base = SCENES['userspace/a'];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const fr = (v) => v - Math.floor(v);
const CAMX = -2.5, EYE = 1.7;
const SUN = (() => { const v = [0.8, -0.36, -0.45], l = Math.hypot(...v); return v.map((a) => a / l); })();
const BOXES = [];
const bx = (x0, y0, z0, x1, y1, z1, m, o = {}) => BOXES.push({ lo: [x0, y0, z0], hi: [x1, y1, z1], m, ...o });
const PITCH = 14.5;
for (let k = 0; k < 7; k++) for (const s of [-1, 1]) {
  const z0 = 7 + k * PITCH + (s > 0 ? 3 : 0), len = 11.5 - (hash2(k, s + 4) > 0.8 ? 4 : 0), H = (s < 0 ? 28 : 9) + hash2(k * 3 + s + 9, 4) * (s < 0 ? 26 : 10), set = hash2(k, 7 + s) * 1.2, xf = s * (9 + set);
  const mat = hash2(k * 5 + s, 8) > 0.45 ? 'brick' : 'stone';
  const lo = s < 0 ? -26 : xf, hi = s < 0 ? xf : 26;
  bx(lo, -Math.min(H, 24), z0, hi, EYE, z0 + len, mat, { lot: k * 2 + (s > 0 ? 1 : 0) });
  if (H > 24) { const sb = s * 2.5, lo2 = s < 0 ? -26 : xf + sb, hi2 = s < 0 ? xf + sb : 26; bx(lo2, -H, z0 + 0.8, hi2, -24, z0 + len - 0.8, mat, { lot: k * 2 + (s > 0 ? 1 : 0), upper: 1 }); }
}
for (let k = 0; k < 12; k++) { const z = 8 + k * 9; for (const x of [5.5, 8.2]) bx(x, -6.2, z, x + 0.6, EYE, z + 0.6, 'tank'); bx(5.3, -6.2, z - 0.1, 8.9, -5.4, z + 0.8, 'tank'); }
bx(5.3, -5.4, 4, 8.9, -4.9, 112, 'tank', { deck: 1 }); bx(5.3, -6.1, 4, 5.55, -5.4, 112, 'tank'); bx(8.65, -6.1, 4, 8.9, -5.4, 112, 'tank');
const SPZ = 112; // the spire at the end of the avenue: tiers, a crown and a needle
bx(-6, -26, SPZ - 6, 6, EYE, SPZ + 6, 'spire'); bx(-4.2, -44, SPZ - 4.2, 4.2, -26, SPZ + 4.2, 'spire'); bx(-3, -60, SPZ - 3, 3, -44, SPZ + 3, 'spire'); bx(-1.8, -70, SPZ - 1.8, 1.8, -60, SPZ + 1.8, 'spire'); bx(-1.3, -78, SPZ - 1.3, 1.3, -70, SPZ + 1.3, 'crown'); bx(-0.2, -88, SPZ - 0.15, 0.2, -78, SPZ + 0.15, 'steel');
for (let k = 0; k < 14; k++) { const z = 128 + hash2(k, 3) * 40, xx = -55 + k * 8.5 + hash2(k, 9) * 4, hh = 20 + hash2(k, 5) * 48; if (Math.abs(xx) < 9) continue; bx(xx, -hh, z, xx + 8, EYE, z + 10, 'far'); }

function rayBox(b, ox, oy, oz, dx, dy, dz) {
  let tn = -1e9, tf = 1e9, ax = -1, sg = 0; const o = [ox, oy, oz], d = [dx, dy, dz];
  for (let k = 0; k < 3; k++) {
    if (Math.abs(d[k]) < 1e-9) { if (o[k] < b.lo[k] || o[k] > b.hi[k]) return null; continue; }
    let t1 = (b.lo[k] - o[k]) / d[k], t2 = (b.hi[k] - o[k]) / d[k], s = -1;
    if (t1 > t2) { const q = t1; t1 = t2; t2 = q; s = 1; }
    if (t1 > tn) { tn = t1; ax = k; sg = s; } if (t2 < tf) tf = t2; if (tn > tf || tf < 0) return null;
  }
  return tn > 1e-4 ? { t: tn, ax, sg } : null;
}
function trace(ox, oy, oz, dx, dy, dz) {
  let best = { t: 1e9, kind: 0 };
  for (const b of BOXES) { const r = rayBox(b, ox, oy, oz, dx, dy, dz); if (r && r.t < best.t) best = { t: r.t, kind: 3, ax: r.ax, sg: r.sg, b }; }
  if (dy > 1e-9) { const t = (EYE - oy) / dy; if (t < best.t) best = { t, kind: 1, ax: 1, sg: -1 }; }
  return best;
}
const shadowed = (X, Y, Z) => { for (const b of BOXES) if (rayBox(b, X, Y, Z, SUN[0], SUN[1], SUN[2])) return true; return false; };
function surface(h, X, Y, Z, tex) {
  let ramp = 'street', tone = 0, n = [0, 0, 0];
  if (h.kind === 1) { n = [0, -1, 0]; ramp = 'street'; tone = -0.05; if (Math.abs(X - 0) < 3.0 && Math.abs(fr(Z / 7) - 0.5) < 0.04) tone = 0.2; if (tex) { tone += (vnoise(X * 2, Z * 0.7) - 0.5) * 0.12 + (fr(Z / 3.2) < 0.03 ? -0.12 : 0) + (fr(X / 1.8 + Math.floor(Z / 3.2) * 0.5) < 0.03 ? -0.1 : 0); if (Math.abs(X + 0.4) < 0.08 && fr(Z / 3) < 0.55) tone += 0.25; } if (Math.abs(X) > 8.6 && Math.abs(X) < 9.2) { tone = 0.12; } }
  else {
    const b = h.b; n = [h.ax === 0 ? h.sg : 0, h.ax === 1 ? h.sg : 0, h.ax === 2 ? h.sg : 0]; ramp = b.m; tone = (hash2(b.lot ?? 3, 12) - 0.5) * 0.1;
    if (b.m === 'brick' || b.m === 'stone') {
      if (h.ax === 1) { ramp = 'roof'; tone = 0.05; }
      else {
        const u = h.ax === 0 ? Z : X, fz = fr(u / 2.6), fy = fr(Y / 3.6);
        if (Y > -3.4) { ramp = 'tank'; tone = -0.05 + (fr(u / 0.55) < 0.12 ? -0.14 : 0) + (fr(Y / 0.9) < 0.06 ? -0.1 : 0) + (fr(u / 5) > 0.62 && fr(u / 5) < 0.92 && Y > -2.4 && Y < -0.4 ? 0.2 : 0); if (Y < -2.4 && fr(u / 5) < 0.55) { ramp = 'car'; tone = 0; } else if (Y > -2.4 && (fr(u / 5) < 0.06 || fr(u / 5) > 0.94)) { ramp = b.m; tone = 0; } else if (Y > -0.2) { ramp = b.m; tone = -0.1; } }
        else if (fz > 0.22 && fz < 0.78 && fy > 0.2 && fy < 0.78) { ramp = 'steel'; tone = -0.1; if (hash2(Math.floor(u / 2.6) + (b.lot ?? 0) * 31, Math.floor(Y / 3.6)) > 0.8) { ramp = 'hat'; tone = 0.2; } }
        else if (fy < 0.05) tone += 0.14; else if (fz > 0.1 && fz < 0.9 && fy >= 0.78 && fy < 0.88) tone += 0.22; else if (fz > 0.1 && fz < 0.9 && fy >= 0.2 - 0.1 && fy < 0.2) tone += 0.18; else if (tex) { const row = Math.floor(Y / 0.45); tone += (vnoise(u * 3, Y * 0.5) - 0.5) * 0.12 + (fr(Y / 0.45) < 0.14 ? -0.17 : 0) + (fr(u / 0.9 + (row % 2) * 0.5) < 0.07 ? -0.12 : 0) + (b.m === 'brick' && hash2(Math.floor(u / 0.9), row) > 0.85 ? 0.1 : 0); }
      }
    } else if (b.m === 'steel') { tone = (h.ax === 1 ? 0.05 : -0.05); if (b.deck && h.ax === 1) tone = -0.05; }
  }
  return { ramp, tone, n };
}
const N = W * H;
let G = null;
const mk = () => ({ t: new Float32Array(N), kind: new Uint8Array(N), rid: new Int16Array(N), tone: new Float32Array(N), nx: new Float32Array(N), ny: new Float32Array(N), nz: new Float32Array(N), I: new Float32Array(N), Wm: new Float32Array(N), key: '', cloud: new Float32Array(N) });
function lit(X, Y, Z, n) {
  const sunN = Math.max(0, n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2]);
  const sh = sunN > 0 && shadowed(X + n[0] * 0.02, Y + n[1] * 0.02, Z + n[2] * 0.02) ? 0 : sunN;
  return [0.26 + 0.1 * Math.max(0, -n[1]) + 1.05 * sh, 0.9 * sh];
}
function buildStatic(P, tex) {
  const g = mk();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, dx = (x + 0.5 - P.vx) / P.f, dy = (y + 0.5 - P.vy) / P.f;
    const h = trace(CAMX, 0, 0, dx, dy, 1); g.t[i] = h.t; g.kind[i] = h.kind;
    if (h.kind === 0) { g.rid[i] = -1; g.cloud[i] = vnoise(x * 0.03 + 4, y * 0.07); continue; }
    const X = CAMX + h.t * dx, Y = h.t * dy, Z = h.t, s = surface(h, X, Y, Z, tex);
    g.rid[i] = RID[s.ramp]; g.tone[i] = s.tone; g.nx[i] = s.n[0]; g.ny[i] = s.n[1]; g.nz[i] = s.n[2];
    const [I, Wm] = lit(X, Y, Z, s.n); g.I[i] = I; g.Wm[i] = Wm;
  }
  return g;
}
function render(F, flags, P, t) {
  const key = JSON.stringify(P) + (flags.tex ? 'T' : '');
  if (!G || G.key !== key) { G = buildStatic(P, flags.tex); G.key = key; }
  const g = G, tt = flags.motion ? t : 0;
  for (let i = 0; i < N; i++) {
    const x = i % W, y = (i / W) | 0;
    if (g.rid[i] < 0) {
      const v = clamp(y / Math.max(1, P.vy), 0, 1), cl = vnoise(x * 0.03 + 4 + tt * 0.35, y * 0.07);
      if (cl > 0.66 && y < P.vy - 6) { F.ramp[i] = RID.cloud; F.tone[i] = clamp((cl - 0.66) * 2.4, 0, 0.5) - 0.1; F.depth[i] = 1; F.nrm[i * 3 + 2] = 1; F.glow[i] = 0; g.kind[i] = 7; continue; }
      g.kind[i] = 0; F.ramp[i] = RID.sky; F.glow[i] = 0.08 + 0.92 * v ** 1.6; F.glowR[i] = RID.sky; F.depth[i] = 1; continue;
    }
    F.ramp[i] = g.rid[i]; F.tone[i] = g.tone[i]; F.depth[i] = clamp(g.t[i] / 150, 0, 1); F.spec[i] = 0;
    F.nrm[i * 3] = g.nx[i]; F.nrm[i * 3 + 1] = g.ny[i]; F.nrm[i * 3 + 2] = -g.nz[i];
  }
  // the train on the viaduct: two red cars, in the world, rolling away along the deck
  const z0 = 18 + 70 * fr(tt / 60), cars = [], len = 12;
  for (let c = 0; c < 2; c++) cars.push({ lo: [5.9, -8.6, z0 + c * (len + 0.7)], hi: [8.3, -5.4, z0 + c * (len + 0.7) + len], m: 'car' });
  const minx = [], ko = [];
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const a of [5.9, 8.3]) for (const b of [-8.6, -5.4]) for (const c of [18, 18 + 70 + 2 * len + 0.7]) { const sx = P.vx + (P.f * (a - CAMX)) / c, sy = P.vy + (P.f * b) / c; x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
  ko.push({ x: Math.max(0, Math.floor(x0) - 2), y: Math.max(0, Math.floor(y0) - 2), w: Math.min(W, Math.ceil(x1) + 2) - Math.max(0, Math.floor(x0) - 2), h: Math.min(H, Math.ceil(y1) + 2) - Math.max(0, Math.floor(y0) - 2) });
  const bx0 = Math.max(0, Math.floor(x0) - 2), bx1 = Math.min(W, Math.ceil(x1) + 2), by0 = Math.max(0, Math.floor(y0) - 2), by1 = Math.min(H, Math.ceil(y1) + 2);
  if (flags.light) for (let i = 0; i < N; i++) g.I[i] = g.I[i]; // static light is kept
  g.over = new Map();
  for (let y = by0; y < by1; y++) for (let x = bx0; x < bx1; x++) {
    const i = y * W + x, dx = (x + 0.5 - P.vx) / P.f, dy = (y + 0.5 - P.vy) / P.f;
    for (const b of cars) {
      const r = rayBox(b, CAMX, 0, 0, dx, dy, 1); if (!r) continue;
      const tcur = g.over.has(i) ? g.over.get(i).t : g.t[i]; if (r.t >= tcur) continue;
      const X = CAMX + r.t * dx, Y = r.t * dy, Z = r.t, n = [r.ax === 0 ? r.sg : 0, r.ax === 1 ? r.sg : 0, r.ax === 2 ? r.sg : 0];
      let ramp = 'car', tone = 0; if (r.ax === 0 && Y > -7.7 && Y < -6.5 && fr(Z / 1.8) > 0.2) { ramp = 'steel'; tone = -0.1; } else if (fr(Z / (len + 0.7)) < 0.04) tone = -0.1;
      F.ramp[i] = RID[ramp]; F.tone[i] = tone; F.glow[i] = 0; F.depth[i] = clamp(r.t / 150, 0, 1); F.nrm[i * 3] = n[0]; F.nrm[i * 3 + 1] = n[1]; F.nrm[i * 3 + 2] = -n[2];
      const [I, Wm] = lit(X, Y, Z, n); g.over.set(i, { t: r.t, I, Wm });
    }
  }
  // two roof vents on the left row breathe steam: soft puffs climbing and thinning, drifting right with the wind
  g.steam = [];
  for (const [wx, wy, wz] of [[-9.3, -23.5, 35], [-9.6, -26, 66]]) {
    const sx = P.vx + (P.f * (wx - CAMX)) / wz, sy0 = P.vy + (P.f * wy) / wz, sc = P.f / wz;
    for (let k = 0; k < 9; k++) {
      const u = fr(tt / 14 + k / 9), cx = sx + u * 16 * sc + Math.sin(u * 5 + k) * 2 * sc, cy = sy0 - u * 26 * sc, r = (1.6 + u * 4.2) * sc * 0.9, a = (1 - u) * Math.min(1, u * 6);
      if (a < 0.08) continue;
      for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
        if (x < 0 || x >= W || y < 0 || y >= H) continue;
        const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / r; if (d > 1) continue;
        const i = y * W + x; if (BAYER[(y & 3) * 4 + (x & 3)] + 0.5 > a * (1 - d * 0.5)) continue;
        F.ramp[i] = RID.steam; F.tone[i] = 0.05; F.glow[i] = 0; F.depth[i] = 0.3; F.nrm[i * 3] = 0; F.nrm[i * 3 + 1] = -0.3; F.nrm[i * 3 + 2] = 1; g.steam.push(i);
      }
    }
  }
  return { L: { amb: 0.2, key: { dir: [0, -1, 0.2], i: 0 }, points: [], haze: { pos: 0.62, amt: 0.5 } }, keepOut: ko, notes: [] };
}
function post(F, flags, P, t, ex) {
  if (!flags.light) return;
  const g = G;
  for (let i = 0; i < N; i++) {
    if (g.rid[i] < 0) { F.I[i] = g.kind[i] === 7 ? 0.7 : 0; continue; }
    const o = g.over.get(i);
    F.I[i] = o ? o.I : g.I[i]; F.warm[i] = 0;
  }
  for (const i of g.steam) F.I[i] = 0.85;
}

SCENES['userspace/a3d'] = {
  ...base,
  title: 'Userspace: the city, in depth',
  name: 'The city: in depth',
  card: 'The same city of programs from the street: an avenue running away between two rows of brick and stone fronts, an elevated railway overhead on its iron bents, a red train rolling along it, and the PID 1 spire standing at the end with its sunlit crown. The late sun, low behind the viewer, rakes the upper floors of the left row; the avenue lies in the shade of the right. Its slow motion: the train crawls away along the El and clouds drift.',
  takes: [
    { id: 'U3-1', name: 'The avenue runs to one landmark', area: 'form', refs: ['r5', 'r4', 'r8'], seen: 'Seventh Avenue and the Times Building views end the avenue on one tower, the rows converging on it.', rule: 'Two rows of fronts with setbacks lead to the spire at the vanishing point.', apply: 'Lots on both sides with setback tiers, 14.5 m pitch with cross streets, spire at 152 m.' },
    { id: 'U3-2', name: 'The El is a bridge over the street', area: 'form', refs: ['r1', 'r6', 'r9'], seen: 'Church Street El and the Union Loop: a deck on iron bents over the street, the underside seen from below.', rule: 'Columns, girders, a deck and a train; the bents shrink down the street.', apply: 'Bents every 9 m with girders and deck, a parapet, a two-car train on top.' },
    { id: 'U3-3', name: 'Low sun rakes the near row', area: 'light', refs: ['r1', 'r5', 'r13'], seen: 'Long shadows across the avenue and sunlit upper floors in the Cleveland and Seventh Avenue pictures.', rule: 'One low sun; it lights what stands above the shadow and what faces it.', apply: 'A sun vector per pixel with a shadow ray against all boxes; ambient is sky blue.' },
    { id: 'U3-4', name: 'Facades are windows and cornices', area: 'texture', refs: ['r11', 'r3', 'r2'], seen: 'Facade 021 A and Meryon\u2019s etching are rhythms of windows, bands and cornices.', rule: 'Floors, window bays and a shop band on every front, size following distance.', apply: 'Windows on a 2.6 x 3.6 m grid, some lit; a shop band and awnings on the ground floor.' },
    { id: 'U3-5', name: 'Brick orange, shade blue', area: 'palette', refs: ['r10', 'r5'], seen: 'The skyline background and Seventh Avenue: warm brick, blue shadow.', rule: 'Sun on brick lands on orange, shade on dark blue, in the 16 colours.', apply: 'The base ramps; lit by the sun they climb to orange and grey, in shade they stay blue.' },
    { id: 'U3-6', name: 'The train crawls away', area: 'motion', refs: ['r6', 'r12'], seen: 'The El train crossing is the place\u2019s motion.', rule: 'One slow machine; clouds drift behind it.', apply: 'Two red cars run along the deck in a 60 s loop; keepOut covers the whole deck.' },
  ],
  landed: {
    'U3-1': 'yes: the avenue narrows between setback fronts to the spire at x about 215, with a haze of far blocks behind it; the rows and the El converge on one landmark',
    'U3-2': 'yes: iron bents shrink down the right-hand side under a deck and a red train on it; the train is a flat red wedge at this size',
    'U3-3': 'partly: the sun lands on the upper floors of the left row and on the far fronts; the near avenue is evenly lit grey and the shadow of the right row is only a patch, so the low-sun drama is weaker than planned',
    'U3-4': 'partly: window grids and cornice bands recede cleanly and a few windows are lit; the ground-floor band is a flat grey with red awnings and reads as empty',
    'U3-5': 'partly: brick goes orange in sun and blue in shade, the street is grey; the ramp was recut (blue, grey, orange) to stop the dither turning purple',
    'U3-6': 'yes: the train crawls along the El and the roof vents steam while clouds drift (keepOut covers the deck)',
  },
  thumbs: [
    { label: 'down the avenue: the El on the right, the spire ahead', vx: 215, vy: 98, f: 130 },
    { label: 'wider: more of the left row', vx: 220, vy: 94, f: 112 },
    { label: 'telephoto: the spire close', vx: 212, vy: 104, f: 170 },
    { label: 'low: the street at the eye', vx: 216, vy: 110, f: 140 },
  ],
  pick: 0, pickWhy: 'The El and the spire sit right of the lane at the vanishing point, the sunlit left row fills the left, and the lane crosses windows and street only.',
  ramps: { ...base.ramps, ...spCga({ street: ['#000000', '#0000aa', '#555555', '#aaaaaa', '#ffff55'], 'street~s2': ['#000000', '#0000aa', '#555555', '#aaaaaa', '#aaaaaa'], brick: ['#000000', '#0000aa', '#555555', '#aa5500', '#aaaaaa'], 'brick~s2': ['#000000', '#0000aa', '#0000aa', '#555555', '#aa5500'] }) },
  render, post,
};
}
