// Libraries y: a2's long crimson room (same hall, camera, beam, dust and motes) with its surfaces made of things.
// Spines: sets bound alike, six leathers, uneven heights, missing volumes, gilt bands and titles. Cases: grain on the
// boards and uprights, glazed doors with brass bars in some bays. Floor: boards with grain, a patterned crimson runner
// with a gold border, a brass inlay line. Plaster and moulding: dentilled cornice, gilt-edged ribs, a damask end wall
// with an architrave round the rose. Brass: newel posts, plinths, shelf plates. Shadow: the gallery's, the walls', the
// ladder's and trolley's on the floor. The polished floor mirrors the beam as well as the rose.
{
const A2 = SCENES['libraries/a2'], L = A2.lib, K = L.K;

// ---- ramps for the new materials: all the room's own hues (crimson, gold, brown), with a few cool leathers ---------------
const RAMPS = {
  oxblood: ['#000000', '#550000', '#aa0000', '#ff5555'],
  bottle: ['#000000', '#005500', '#005500', '#00aa00'],
  navy: ['#000000', '#000055', '#000055', '#0000aa'],
  ebony: ['#000000', '#000000', '#550000', '#555555'],
  gilt: ['#000000', '#550000', '#aa5500', '#ffaa00'],
  'gilt~s2': ['#000000', '#000000', '#555500', '#555500'],
  carpet: ['#000000', '#550000', '#aa0000', '#ff5500', '#ffaa55'],
  damask: ['#000000', '#550000', '#550000', '#aa0000', '#aa0000'],
  plaster: ['#000000', '#550000', '#aa5500', '#ffaa55', '#ffffaa'],
};

// ---- the material pass: once per camera, from the static frame -----------------------------------------------------------
const OV = new Map();
const SET = ['tan', 'calf', 'oxblood', 'morocco', 'vellum', 'olive', 'bottle', 'navy', 'ebony', 'oxblood'];   // the accents; tan carries the room
function spineColour(bi, row, salt) {
  const block = hash2(Math.floor(bi / 6) + row * 17 + salt * 3, 63), own = hash2(bi * 7 + row * 13 + salt, 41);
  const h = hash2(bi, row + 11 + salt) < 0.6 ? block : own;
  if (h < 0.62) return 'tan'; if (h < 0.76) return 'calf';
  return SET[2 + Math.floor((h - 0.76) / 0.24 * (SET.length - 2)) % (SET.length - 2)];
}
function materialPass(c, flags, P) {
  const G = c.G, n = W * H, R = { ...RID }, ramp = c.ramp.slice(), tone = c.tone.slice(), spec = c.spec.slice();
  const BOOK = new Set(['tan', 'calf', 'vellum', 'olive', 'morocco', 'gap'].map((s) => R[s])), PIER = R.pier, OAK = R.oak, FLOOR = R.floor;
  const lowerTop = G.gallery ? G.gY + G.st : -G.hs + G.ch, bw = 0.012, pitch = G.sh;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, Z = c.Zb[i]; if (!Z) continue;
    const k = c.kind[i], dx = (x + 0.5 - G.vx) / G.f, dy = (y + 0.5 - G.vy) / G.f, X = dx * Z, Y = dy * Z, fp = Z / G.f, r0 = ramp[i];
    const side = X < 0 ? 0 : 1;
    const set = (name, t, s) => { ramp[i] = R[name]; if (t !== undefined) tone[i] = t; if (s !== undefined) spec[i] = s; };
    if (k === K.CASE || k === K.PIERS) {
      const along = k === K.CASE ? Z : Math.abs(X), key = k === K.CASE ? Math.round((Z - G.B * 0.5) / G.B) * 2 + side : Math.round((Z - G.B * 0.5) / G.B) * 2 + side + 500;
      const row = Math.floor((Y - lowerTop) / pitch), v = (Y - lowerTop) / pitch - row, px = pitch / fp;
      if (BOOK.has(r0) && Y < G.hf - 0.06) {
        if (px < 2.2) {
          // too far for spines: a mosaic of bindings, a cell a few pixels wide, so the far wall is not one flat leather
          const cell = Math.floor(along / Math.max(0.05, fp * 2.6)), nm = SET[Math.floor(hash2(cell + key * 5, row + 3) * SET.length) % SET.length];
          set(nm === 'vellum' || nm === 'olive' || nm === 'ebony' || nm === 'navy' ? 'tan' : nm, tone[i] + (hash2(cell, row * 3 + key) - 0.5) * 0.08);
          continue;
        }
        const bi = Math.floor(along / bw + vnoise(row * 3.1, along * 9) * 0.8), hb = hash2(bi * 13 + row, key * 31), top = 0.1 + hash2(bi, row + 99) * hash2(bi + 5, row) * 0.3;
        const extra = hash2(bi * 3 + 1, row + 7) < 0.5 ? hash2(bi + 2, row * 5 + key) * 0.09 : 0;      // a shorter volume
        if (v < top) { set('gap', 0); continue; }
        if (v < top + extra || hash2(bi * 5, row * 3 + key) < 0.02) { set('pier', -0.12); continue; }                     // a shorter volume, or a gap: the shelf's back board shows
        const nm = spineColour(bi, row, key), edge = ((along / bw) % 1 + 1) % 1, wpx = bw / fp, bandY = top + extra + (1 - top - extra) * 0.18;
        set(nm, (nm === 'tan' || nm === 'calf' ? 0 : 0.1) + (hash2(bi, row * 7) - 0.5) * 0.1 + (0.5 - Math.abs(edge - 0.5)) * 0.1);               // the rounded spine catches light in its middle
        if (edge < 0.18 && fp < bw * 0.6) tone[i] -= 0.1;
        if (nm !== 'vellum') {
          if (Math.abs(v - bandY) < 0.05 && wpx >= 1.4 && px > 3.5) { set('gilt', -0.02, 0.5); continue; }                    // gilt band at the head
          if (v > 0.78 && v < 0.84 && hb > 0.5 && wpx >= 1.4 && px > 3.5) { set('gilt', -0.04, 0.5); continue; }             // and one at the foot
          if (wpx >= 2.6 && hb > 0.35 && edge > 0.28 && edge < 0.72 && v > bandY + 0.1 && v < bandY + 0.55 && px > 4.5 && hash2(bi * 3 + Math.floor((v - bandY) * px / 1.6), 17) > 0.5) { set('gilt', -0.08, 0.5); continue; } // a gilt title
          if ((nm === 'tan' || nm === 'calf' || nm === 'oxblood') && hb > 0.55 && v > bandY + 0.08 && v < bandY + 0.22 && px > 4.5) set('vellum', -0.12);   // paper label
        }
        // the top of a volume is lit, its foot sits in the shelf's shadow
        if (v > 0.74) tone[i] -= 0.06 * (v - 0.74) / 0.12;
        continue;
      }
      if (r0 === PIER || r0 === OAK) tone[i] += (vnoise(along * 6, Y * 120) - 0.5) * 0.14 * clamp01(1.5 - fp / 0.02);   // grain along the shelf boards
      // glazed doors on some lower bays: brass astragals, a diagonal sheen
      if (k === K.CASE && Y > G.hf - 0.4 && Y < G.hf - 0.08) {
        const pc = L.pierC(G, Z), u = (Z - pc) / G.B, au = Math.abs(u), alc = Math.round(Z / G.B);
        if (hash2(alc * 3 + side, 21) > 0.55 && au > 0.14 && au < 0.47 && Math.abs(u) > 0.02 + G.pw / G.B) {
          const wF = Math.max(0.011, fp * 0.9), ed = Math.min(au - 0.14, 0.47 - au) * G.B, yd = Math.min(Y - (G.hf - 0.4), G.hf - 0.08 - Y);
          const bar = Math.abs(au - 0.305) * G.B < wF * 0.6 || Math.abs(Y - (G.hf - 0.24)) < wF * 0.6;
          if (ed < wF || yd < wF || bar) { set('gilt', -0.08, 0.7); continue; }
          if (BOOK.has(r0) || ramp[i] !== R.pier) { const s = ((Z * 7 + Y * 9) % 1 + 1) % 1; tone[i] += s < 0.14 ? 0.16 : -0.04; spec[i] = Math.max(spec[i], 0.6); }
        }
      }
      continue;
    }
    if (k === K.FLOOR && r0 === FLOOR) {
      const near = clamp01(1.5 - fp / 0.014), au = Math.abs(X);
      if (au < 0.1) {
        // the runner: crimson, a gold border, a lozenge in each repeat
        const u = au / 0.1, wide = 0.1 / fp;
        let nm = 'carpet', t = -0.02 + (hash2(Math.floor(X * 30), Math.floor(Z * 30)) - 0.5) * 0.05 * near, sp = 0;
        if (wide > 4) {
          if (u > 0.9) t = -0.18; else if (u > 0.8) { nm = 'gilt'; t = -0.05; sp = 0.4; } else if (u > 0.74) t = -0.2;
          else {
            const fx = ((u * 3) % 1), fz = (((Z / 0.34) % 1) + 1) % 1, d = Math.abs(fx - 0.5) + Math.abs(fz - 0.5);
            if (d < 0.26) t += 0.12; if (d < 0.1) { nm = 'gilt'; t = -0.12; sp = 0.3; }
          }
        }
        set(nm, t, sp); continue;
      }
      if (au < 0.125 && fp < 0.02) { set('gilt', -0.12, 0.8); continue; }                                  // brass inlay hugging the runner
      tone[i] += ((vnoise(X * 38, Z * 1.6) - 0.5) * 0.08 + (vnoise(X * 90, Z * 6) - 0.5) * 0.04) * near;      // grain along the boards
      spec[i] = 1; continue;
    }
    if (k === K.VAULT && r0 === OAK) {
      const pc = L.pierC(G, Z), dz = Math.abs(Z - pc), th = Math.atan2(Y + G.hs, X), bi = Math.floor(th / (Math.PI / 30));
      if (dz < 0.045) { if (dz > 0.034 && fp < 0.03) set('gilt', 0.02, 0.4); else set('plaster', -0.12); continue; }    // the ribs: plaster with a gilt bead
      if (!(G.sky && Math.abs(X) < 0.16)) tone[i] += (hash2(bi, 5) - 0.5) * 0.08 + (vnoise(th * 40, Z * 1.1) - 0.5) * 0.1 * clamp01(1.6 - fp / 0.03);
      continue;
    }
    if (k === K.CORN) {
      const q = (Y + G.hs) / G.ch;
      set('plaster', q < 0.2 ? 0.16 : q < 0.35 ? -0.22 : q < 0.58 ? (((Z / 0.045) % 1 + 1) % 1 < 0.5 ? 0.12 : -0.18) : 0.04);   // fillet, cove, dentils, crown
      continue;
    }
        if (k === K.BAL) {
      const pc = L.pierC(G, Z);
      if (r0 === OAK) { tone[i] += (vnoise(Z * 8, Y * 60) - 0.5) * 0.12; continue; }
      if (Math.abs(Z - pc) < 0.035) { set('gilt', 0.0, 0.7); continue; }                                  // a brass newel at every pier
      continue;
    }
    if (k === K.PIERF) {
      if (r0 === R.vellum) { set('gilt', -0.02, 0.5); continue; }                                           // the shelf letters are gilt
      if (Y > G.hf - 0.13 && Y < G.hf - 0.095) { set('gilt', -0.08, 0.6); continue; }                      // a brass kick strip
      if (r0 === PIER) tone[i] += (vnoise(Z * 160, Y * 5) - 0.5) * 0.14 * clamp01(1.5 - fp / 0.02);
      continue;
    }
    if (k === K.END) {
      const w = L.endWindow(G, X, Y); if (w !== 0) continue;
      const cy = L.winY(G), rr = Math.hypot(X, Y - cy), R0 = G.end === 'lunette' ? 0.86 : G.rose;
      if (Y < -G.hs) {                                                                                      // the plastered tympanum, an architrave round the rose
        if (rr < R0 + 0.07 && rr > R0 + 0.02) set('plaster', 0.18, 0.2); else if (rr < R0 + 0.11 && rr > R0 + 0.07) set('plaster', -0.2);
        else set('plaster', tone[i] + 0.04 + (vnoise(X * 24, Y * 24) - 0.5) * 0.1);
      } else {                                                                                              // damask above a panelled dado
        if (Y > G.hf - 0.26) { set('oak', tone[i] + (Math.abs(((X / 0.25) % 1 + 1) % 1 - 0.5) > 0.4 ? -0.12 : 0.04) + (Y > G.hf - 0.265 && Y < G.hf - 0.235 ? 0.14 : 0)); }
        else { const a = ((X / 0.2) % 1 + 1) % 1, b = (((Y - 0.1) / 0.24) % 1 + 1) % 1, d = Math.abs(a - 0.5) + Math.abs(b - 0.5); set('damask', tone[i] + (d < 0.3 ? 0.1 : d < 0.4 ? -0.04 : -0.1)); }
      }
    }
  }
  return { ramp, tone, spec };
}

// ---- the mirrored beam: the length of sunlit air along the ray the polished floor reflects ------------------------------
function reflBeam(G, B, X, Z, dx, dy) {
  const [cx, cy, cz] = B.C, [ux, uy, uz] = B.u, wx = X - cx, wy = G.hf - cy, wz = Z - cz;
  const dX = dx, dY = -dy, dZ = 1, wu = wx * ux + wy * uy + wz * uz, du = dX * ux + dY * uy + dZ * uz;
  const wpx = wx - wu * ux, wpy = wy - wu * uy, wpz = wz - wu * uz, dpx = dX - du * ux, dpy = dY - du * uy, dpz = dZ - du * uz;
  const a = dpx * dpx + dpy * dpy + dpz * dpz, b = 2 * (wpx * dpx + wpy * dpy + wpz * dpz), c = wpx * wpx + wpy * wpy + wpz * wpz - B.R * B.R, disc = b * b - 4 * a * c;
  if (a < 1e-9 || disc <= 0) return 0;
  const sq = Math.sqrt(disc); let s0 = Math.max(0, (-b - sq) / (2 * a)), s1 = (-b + sq) / (2 * a);
  if (du > 1e-9) s0 = Math.max(s0, -wu / du); else if (du < -1e-9) s1 = Math.min(s1, -wu / du); else if (wu < 0) return 0;
  s1 = Math.min(s1, G.zE - Z - 0.05);
  return s1 > s0 ? (s1 - s0) * Math.hypot(dX, dY, dZ) : 0;
}

const NAME = 'libraries/y';
SCENES[NAME] = {
  ...A2,
  ramps: { ...A2.ramps, ...RAMPS },
  s2: { ...A2.s2 },
  name: 'The long room, furnished',
  title: 'Libraries: the long room, sun through the rose, textured',
  card: 'The long room of the dust beam, now made of things: spines in six leathers bound in sets, gilt bands and titles, shelf boards and uprights with grain, glazed doors with brass bars, a crimson runner with a gold border over polished boards that mirror the beam, a dentilled plaster cornice, gilt-beaded ribs, a damask end wall, brass newels and plinths, and the shadow of the gallery, the walls and the ladder. The hall, camera, beam and dust are a2’s.',
  pickWhy: 'a2’s camera and composition, unchanged, so a2’s props map seats every prop here.',
  render(F, flags, P, t) {
    const c = L.staticFrame(F, flags, P);
    let ov; const key = JSON.stringify(P) + (flags.tex ? 'T' : '') + (flags.light ? 'L' : '');
    if (flags.tex) { ov = OV.get(key); if (!ov) { ov = materialPass(c, flags, P); if (OV.size > 24) OV.clear(); OV.set(key, ov); } }
    const ex = A2.render.call(this, F, flags, P, t);
    if (ov) for (let i = 0; i < W * H; i++) if (F.ramp[i] === c.ramp[i] && F.tone[i] === c.tone[i] && c.Zb[i]) { F.ramp[i] = ov.ramp[i]; F.tone[i] = ov.tone[i]; F.spec[i] = ov.spec[i]; }
    return ex;
  },
  post(F, flags, P, t, ex) {
    if (!flags.light) return;
    L.relight(F, ex.G, ex.Zb, ex.kind, P, flags, t, ex.lamps);
    const G = ex.G, B = ex.B, CARPET = RID.carpet, lowerTop = G.gallery ? G.gY + G.st : -G.hs + G.ch;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, Z = ex.Zb[i]; if (!Z) continue;
      const k = ex.kind[i], dx = (x + 0.5 - G.vx) / G.f, dy = (y + 0.5 - G.vy) / G.f, X = dx * Z, Y = dy * Z;
      if (k === K.FLOOR) {
        const wall = clamp01((Math.abs(X) - 0.55) / 0.4);
        F.I[i] *= 1 - 0.1 * wall;                                                                         // the walls sit in their own shade
        if (F.ramp[i] !== CARPET && F.glow[i] <= 0.06 && Z > 0.7) {                                          // the beam in the polished boards
          const len = reflBeam(G, B, X, Z, dx, dy);
          if (len > 0.15) {
            const bd = Math.floor((X + 3) / 0.11), pl = Math.floor(Z / 0.7 + hash2(bd, 9)), gloss = flags.tex ? 0.4 + 0.8 * hash2(bd * 7 + pl, 5) : 1;
            const add = 0.3 * clamp01(len / 0.9) * gloss * clamp01((Z - 0.7) / 0.9), I0 = F.I[i];
            F.I[i] = I0 + add; F.warm[i] = clamp01((F.warm[i] * I0 + add * 1.2) / (I0 + add));
          }
        }
      } else if (k === K.CASE || k === K.PIERS || k === K.PIERF) {
        let m = 1;
        if (G.gallery && Y > G.gY + G.st) m *= 0.8 + 0.2 * clamp01((Y - (G.gY + G.st)) / 0.18);          // under the gallery slab
        m *= 0.86 + 0.14 * clamp01((G.hf - Y) / 0.14);                                                     // where the case meets the floor
        const v = ((Y - lowerTop) / G.sh) % 1; if (k === K.CASE && v > 0.86) m *= 0.9;                      // the shelf's own shadow
        F.I[i] = F.I[i] * Math.max(m, 0.9) + 0.07;
      }
    }
    // the ladder and the trolley stand on the floor: a short shadow under their feet
    for (let x = 0; x < W; x++) for (let y = H - 2; y >= 0; y--) {
      if (ex.kind[y * W + x] >= 98) { for (let s = 1; s <= 3 && y + s < H; s++) { const j = (y + s) * W + x; if (ex.kind[j] === K.FLOOR) F.I[j] *= 0.55; } break; }
    }
    L.beamLight(this, F, G, B, ex.Zb, ex.kind, flags);
    L.flatten.call(this, F, flags, G);
  },
};
SCENES[NAME].lib = L;
}
