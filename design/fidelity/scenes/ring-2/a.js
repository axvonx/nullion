// Ring −2, version A: the clock room. Inside a tower, behind the great glass dial, while the clock is stopped for
// work: the hands outside hang where they stopped, a pigeon hangs mid-wingbeat in the sky beyond the glass, and the
// keeper's ladder and lamp stand against the wall. The sun comes through the clear panes as shafts that carry the
// dial's tracery and its reversed numerals onto the floor; the only thing that moves is the dust in the light.
{
const K0 = '#0c0c0c', K1 = '#464646', K2 = '#828282', K3 = '#bebebe', K4 = '#f0f0f0';
const ri = Math.round;
const smooth = (a, b, v) => { const q = clamp01((v - a) / (b - a)); return q * q * (3 - 2 * q); };
const segD = (ax, ay, bx, by, r) => (x, y) => {
  const vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy || 1, u = clamp01(((x - ax) * vx + (y - ay) * vy) / l2);
  return r - Math.hypot(x - ax - vx * u, y - ay - vy * u);
};

// ---- the frame's geometry for a shot -----------------------------------------------------------------------------------
// The room is seen square-on: the dial wall is the plane z = 0, the floor meets it at floorY, and a point z in front of
// the wall drops kz px on screen per unit (the floor recedes up toward the wall).
const KZ = 0.45;
function geo(P) {
  const R = P.R ?? 62, cx = P.cx ?? 92, cy = P.cy ?? 78, floorY = P.floorY ?? 148;
  // the sun: rays leave the dial going down (ly per unit z) and sideways (lx per unit z)
  const lx = P.lx ?? 1.35, ly = P.ly ?? 2.3;
  return { R, cx, cy, floorY, lx, ly, twin: P.twin, ladder: P.ladder !== false, side: cx < W / 2 ? 1 : -1 };
}

// ---- the dial: clear panes in iron tracery, numerals reversed (we stand behind it) -----------------------------------
// Roman glyphs as strokes in a numeral's own frame: u across (px), v up away from the centre (px), height 10.
const GL = {
  I: { w: 2, s: [[0, -5, 0, 5]] },
  V: { w: 6, s: [[-3, 5, 0, -5], [3, 5, 0, -5]] },
  X: { w: 6, s: [[-3, 5, 3, -5], [3, 5, -3, -5]] },
};
const HOURS = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
function numeral(str) {
  // lay the glyphs out left to right, then mirror (seen from behind the glass), with a 1 px gap
  const parts = [...str].map((c) => GL[c]); const tot = parts.reduce((a, g) => a + g.w, 0) + (parts.length - 1) * 1.6;
  const segs = []; let u = -tot / 2;
  for (const g of parts) { const c = u + g.w / 2; for (const [a, b, d, e] of g.s) segs.push([-(c + a), b, -(c + d), e]); u += g.w + 1.6; }
  return { segs, half: tot / 2 };
}
const NUMS = HOURS.map(numeral);

// iron distance (> 0 inside iron) for the dial's tracery, numerals and chapter rings; dial-local coordinates
function dialIron(g) {
  const { R } = g, rOut = R, rChapO = R * 0.85, rChapI = R * 0.64, rNum = (rChapO + rChapI) / 2, rHub = R * 0.18;
  const sc = (rChapO - rChapI) / 12.5; // numeral scale from the chapter band
  return (dx, dy) => {
    const rho = Math.hypot(dx, dy);
    if (rho > rOut + 0.5) return -1;
    let d = -9;
    // the frame ring (cast rim) and the two chapter rings
    d = Math.max(d, rho - (rOut - 3.2), 1.0 - Math.abs(rho - rChapO), 1.0 - Math.abs(rho - rChapI), 0.9 - Math.abs(rho - rHub));
    // the centre boss
    d = Math.max(d, R * 0.07 - rho);
    // twelve radial bars from the hub ring to the inner chapter ring, at the half hours (so the numerals sit between)
    const a = Math.atan2(dy, dx);
    const step = TAU / 12;
    // hour positions run anticlockwise from behind: hour k sits at -90deg - k*30deg
    const k = ((Math.round((-Math.PI / 2 - a) / step) % 12) + 12) % 12;
    const ah = -Math.PI / 2 - k * step;
    if (rho > rHub && rho < rChapI) {
      const ab = ah - step / 2, across = Math.abs(rho * Math.sin(a - ab)), along = rho * Math.cos(a - ab);
      if (along > 0) d = Math.max(d, 0.85 - across);
      const ab2 = ah + step / 2, across2 = Math.abs(rho * Math.sin(a - ab2)), along2 = rho * Math.cos(a - ab2);
      if (along2 > 0) d = Math.max(d, 0.85 - across2);
    }
    // the minute ring: a dot every minute between the chapter ring and the rim
    if (rho > rChapO + 1 && rho < rOut - 3.2) {
      const am = Math.round(a / (TAU / 60)) * (TAU / 60), mx = Math.cos(am) * (rChapO + rOut - 3.2) / 2, my = Math.sin(am) * (rChapO + rOut - 3.2) / 2;
      d = Math.max(d, 0.9 - Math.hypot(dx - mx, dy - my));
    }
    // the numeral of the nearest hour, in its own frame (v points away from the centre)
    if (rho > rChapI && rho < rChapO) {
      const ux = -Math.sin(ah), uy = Math.cos(ah); // across: perpendicular to the radius
      const nx0 = Math.cos(ah) * rNum, ny0 = Math.sin(ah) * rNum, px = dx - nx0, py = dy - ny0;
      const u = (px * ux + py * uy) / sc, v = (px * Math.cos(ah) + py * Math.sin(ah)) / sc;
      const N = NUMS[k];
      if (Math.abs(u) < N.half + 2) {
        let nd = -9;
        for (const [ax, ay, bx, by] of N.segs) nd = Math.max(nd, segD(ax, ay, bx, by, 0.95)(u, v));
        // serif bars along the numeral's top and bottom
        if (Math.abs(u) < N.half + 0.8) nd = Math.max(nd, 0.7 - Math.abs(Math.abs(v) - 5));
        d = Math.max(d, nd * sc);
      }
    }
    return d;
  };
}
// the hands outside the glass, stopped (seen from behind: mirrored); dial-local coordinates
function handsD(g) {
  const { R } = g;
  // stopped at 11:07 seen from the front -> mirrored angles from behind
  const am = -Math.PI / 2 - (7 / 60) * TAU, ah = -Math.PI / 2 - ((11 + 7 / 60) / 12) * TAU;
  const hand = (a, len, wd, tail) => (x, y) => {
    const c = Math.cos(a), s = Math.sin(a), along = x * c + y * s, across = Math.abs(-x * s + y * c);
    if (along < -tail || along > len) return -1;
    const taper = wd * (1 - Math.max(0, along) / len * 0.6);
    let d = taper - across;
    // a spade near the hour hand's tip, a counterweight disc on the minute hand's tail
    if (tail > 6) d = Math.max(d, 3.4 - Math.hypot(along + tail * 0.8, across));
    else d = Math.max(d, 4 - Math.hypot(along - len * 0.78, across * 1.3));
    return d;
  };
  const m = hand(am, R * 0.84, 2.2, R * 0.22), h = hand(ah, R * 0.56, 2.8, 4);
  return (x, y) => Math.max(m(x, y), h(x, y));
}

// the town seen through the lower panes: roofs, a dome, chimneys (heights from a fixed hash, so it never changes)
function skyline(x, top) {
  const col = Math.floor(x / 7), h = 6 + hash2(col, 3) * 9 + (hash2(col, 5) > 0.82 ? 6 : 0);
  let y = top - h;
  if (hash2(col, 9) > 0.7 && ((x % 7) + 7) % 7 === 3) y -= 4; // a chimney
  return y;
}

// ---- static cache --------------------------------------------------------------------------------------------------
const FIELDS = ['nrm', 'ramp', 'tone', 'glow', 'glowR', 'spec', 'depth'];
let cache = { key: null };
function snapAll(F) { const s = {}; for (const f of FIELDS) s[f] = F[f].slice(); return s; }
function restoreAll(F, s) { for (const f of FIELDS) F[f].set(s[f]); }

// The sun through the dial: a mask of clear glass over the dial (1 = light passes), then per screen pixel the fraction
// of the air in front of it that is lit (the shafts), and whether the floor there is lit (the pool).
function lightMaps(g, dialsFn) {
  const glass = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) glass[y * W + x] = dialsFn(x + 0.5, y + 0.5) ? 1 : 0;
  const lit = (x, y) => { const xi = ri(x - 0.5), yi = ri(y - 0.5); return xi >= 0 && xi < W && yi >= 0 && yi < H && glass[yi * W + xi] === 1; };
  const shaft = new Float32Array(W * H), pool = new Float32Array(W * H);
  const NS = 24, zMax = 70, k = KZ + g.ly;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const zf = y > g.floorY ? (y - g.floorY) / KZ : 0;
    if (y > g.floorY && lit(x - g.lx * zf, g.floorY - g.ly * zf)) pool[i] = 1;
    let n = 0;
    for (let j = 0; j < NS; j++) { const z = zf + ((j + 0.5) / NS) * (zMax - zf); if (lit(x - g.lx * z, y - k * z)) n++; }
    shaft[i] = n / NS;
  }
  return { glass, shaft, pool };
}

// dust: motes carried by a slow curl-noise draught, integrated in fixed steps (12 a second), so the frame at t is the
// same however it was reached
const RATE = 12, NM = 70;
function curl(x, y, t) {
  const e = 1.5, s = 0.035, n = (a, b) => vnoise(a * s + t * 0.03, b * s - t * 0.02);
  return [(n(x, y + e) - n(x, y - e)) / (2 * e) * 90, -(n(x + e, y) - n(x - e, y)) / (2 * e) * 90];
}
class Dust {
  constructor(g) { this.g = g; this.reset(); }
  reset() {
    this.n = 0; this.p = [];
    for (let k = 0; k < NM; k++) this.p.push([hash2(k, 1) * W, 10 + hash2(k, 2) * (this.g.floorY - 10), 4 + hash2(k, 3) * 50]);
  }
  advanceTo(t) {
    const target = Math.floor(Math.max(0, t) * RATE);
    if (target < this.n) this.reset();
    while (this.n < target) {
      const T = this.n / RATE;
      for (const p of this.p) {
        const [vx, vy] = curl(p[0], p[1] + p[2] * 3, T);
        p[0] += (vx * 0.6 + 0.25) / RATE; p[1] += (vy * 0.6 + 0.35) / RATE; // a slow sink and a faint draught to the side
        if (p[1] > this.g.floorY + 4) { p[1] = 8; } if (p[0] > W + 2) p[0] = -2; if (p[0] < -2) p[0] = W + 2;
      }
      this.n++;
    }
  }
}

// Flat faces sit at a ramp step's centre so they don't stipple (kernel/a's flatten, copied in): each pixel is pulled
// 80% of the way to its step; the shafts are added after, so only their edges dither.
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
    const rid = F.ramp[i], s2 = flags.s2 ? sc2[rid] : 1, n = flags.s2 ? len2[rid] : len[rid]; if (!n) continue;
    const pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]), v = pos * s2 * n, q = Math.round(v), tgt = q + (v - q) * 0.2;
    F.I[i] = (tgt / n / s2 - F.tone[i]) / 0.9;
  }
}

SCENES['ring-2/a'] = {
  title: 'Ring −2: the clock room',
  name: 'The clock room',
  card: 'The room behind a tower clock’s great glass dial, while the clock is stopped for work: outside, the hands hang where they stopped and a pigeon hangs mid-wingbeat over the town; inside, the keeper’s ladder and lamp lean on the wall. Stone, timber, cast iron and clear glass. The sun comes through the panes in shafts that carry the reversed numerals onto the floor; the only thing that moves is the dust drifting through the light.',
  layer: 'ring-2',
  mode: 'gray',
  ramps: {
    stone: [K0, K1, K2, K3],
    wood: [K0, K1, K2, K3, K4],
    iron: [K0, K0, K1, K2],
    sky: [K1, K2, K3, K3, K4],
    'sky~s2': [K1, K1, K2, K2, K3],
    town: [K1, K2, K2, K3],
    'town~s2': [K1, K1, K1, K2],
    bird: [K0, K1],
    lamp: [K2, K3, K4],
    mote: [K1, K2, K3],
    'mote~s2': [K1, K1, K2],
    'lamp~s2': [K1, K2, K2],
  },
  s2: { default: 0.6, stone: 0.66, wood: 0.66 },
  takes: [
    { id: 'A1', name: 'Clear panes, the city behind', area: 'form', refs: ['r5', 'r2'],
      seen: 'At the Musée d’Orsay the dial is a ring of numerals and a dot per minute around clear panes; the city shows through the lower third; the dial is about 85% of the frame height and its rim nearly meets the floor.',
      rule: 'A dial seen from inside reads as a window, not a symbol, when you can see the world through it: sky above, roofs low.',
      apply: 'The dial (R 56, two thirds of the frame height) is clear glass: a pale sky over a skyline of roofs, a dome and chimneys across its lower third; its rim stands 12 px above the floor.' },
    { id: 'A2', name: 'Reversed numerals between two rings', area: 'form', refs: ['r3', 'r5'],
      seen: 'At Caledonian Road the numerals are radial, their feet toward the centre, read backwards from inside, set between two thin rings; thin bars run from a hub ring out to the inner ring.',
      rule: 'Backwards numerals running anticlockwise are what says “behind the clock” at a glance; the tracery is thin next to the numerals.',
      apply: 'dialIron(): twelve mirrored numerals (IIII, not IV) between chapter rings at 0.64 R and 0.85 R, anticlockwise from XII; twelve 2 px bars at the half hours; a dot per minute; a 3 px rim; the hands outside, stopped at 11:07, show through the glass as dark silhouettes.' },
    { id: 'A3', name: 'The dial in a deep stone reveal', area: 'form', refs: ['r1', 'r4'],
      seen: 'At Pollokshaws the dial sits at the back of a round-headed recess in rough stone, about a tenth of the dial deep, its voussoirs radial; a timber post and a steel bar cross in front of the glass.',
      rule: 'A thick wall around the glass makes it a tower; the reveal catches the dial’s light on its inner faces.',
      apply: 'Rough ashlar around a reveal 9 px wide with radial joints; the reveal’s normals face the centre so a point light at the dial lights its inner edge; the motion-work rod leaves the arbor across the wall on two hangers.' },
    { id: 'A4', name: 'Work while the clock is stopped', area: 'form', refs: ['r4', 'r1'],
      seen: 'In the Great Lakes clock tower two men work on the inside of two dials from a stepladder and a scaffold; tools, a lamp and a radio stand on a shelf; the motion works hang on the arbor at the centre.',
      rule: 'The hidden worker is shown by what he left, not by a figure: a ladder against the dial, a lamp hung on it.',
      apply: 'A ladder leans from the floor to the dial’s rim, its rails and rungs dark against the glass; a lamp hangs from its top rung; the motion-works box sits on the arbor with its leading-off rod running out of the frame.' },
    { id: 'A5', name: 'Shafts that carry the tracery', area: 'light', refs: ['r6'],
      seen: 'In Hammershøi’s Dust Motes the light enters as two pale diagonal bands at about 40° from vertical, streaked by the glazing bars, and lands far from the window as a sharp sheared copy of the panes.',
      rule: 'The window’s pattern is in the light: shafts streaked by its bars, and a sheared copy of its panes on the floor.',
      apply: 'lightMaps(): each air pixel integrates 24 samples along its view ray, each traced back along the sun’s ray to the dial’s glass mask; the floor pixel traces its own point; so the shafts carry the bars and the pool is the dial, sheared and squashed, numerals and all.' },
    { id: 'A6', name: 'Hammershøi’s greys, the dial the only light', area: 'palette', refs: ['r6', 'r5', 'r1'],
      seen: 'Grey histograms: Dust Motes sits 74% in the mid step and has no black; Orsay is 54% near-black with the dial the only light; at Pollokshaws 65% is dark stone and 12% is the glowing dial.',
      rule: 'Mostly dark grey with no flat black, the glass and the pool the only light steps; the light comes from one window.',
      apply: 'Ambient 0.12 and a weak fill; the room is lit by the dial: a broad point light at the glass that falls off toward the far wall, and a close one on the reveal; only the sky, the pool and the lamp reach the top two greys.' },
    { id: 'A7', name: 'Rough stone, worn boards', area: 'texture', refs: ['r7', 'r8', 'r1'],
      seen: 'In Bricks 112 B and at Pollokshaws the ashlar is uneven blocks with soft, rounded arrises and dark joints; in Wood Floor 041 the boards are long planks with knots, darker in the joints.',
      rule: 'Texture at the scale it is seen: block-sized tone changes and joints, not per-pixel noise; boards run toward the wall.',
      apply: 'Stone courses 13 px high of blocks 20–34 px long, each block bevelled from its own joints so lit arrises and dark joints come from the light, a tone per block; boards run to a vanishing point at the dial’s centre with a tone per board and a few knots.' },
    { id: 'A8', name: 'Dust is the only thing moving', area: 'motion', refs: ['r6'],
      seen: 'The painting is named for the dust motes: the shafts are visible only because the air holds dust, brighter where it thickens.',
      rule: 'Time is stopped outside; inside, the dust drifts. Motes show only where they cross a shaft.',
      apply: 'Seventy motes drift on a slow curl-noise draught, stepped 12 times a second; each shows as a light pixel only inside a shaft, and the shafts’ density swells and thins as a slow noise drifts through them.' },
    { id: 'A9', name: 'A bird stopped mid-wingbeat', area: 'form', refs: ['r9', 'r5'],
      seen: 'In the Safety Last still the clock face hangs over a street where every car and figure is caught mid-motion by the shutter; in the Orsay photo the figures are flat silhouettes against the glass.',
      rule: 'One thing caught mid-motion beyond the glass tells that time stopped: a silhouette, not a detailed figure.',
      apply: 'A pigeon with its wings raised hangs in the sky in the dial’s upper right panes, flat dark grey; another, smaller, farther off near XII.' },
  ],
  thumbs: [
    { label: 'dial left of the lane, shafts to the right', cx: 88, cy: 66, R: 56, floorY: 134, lx: 1.8, ly: 1.5 },
    { label: 'dial centred over the lane', cx: 150, cy: 76, R: 64, lx: 1.1 },
    { label: 'dial cut by the left edge, big', cx: 40, cy: 74, R: 80, lx: 1.6 },
    { label: 'dial right, shafts to the left', cx: 210, cy: 78, R: 62, lx: -1.35 },
    { label: 'dial high, cut by the top; a long floor', cx: 96, cy: 40, R: 60, floorY: 124, lx: 1.6, ly: 1.3 },
    { label: 'small dial on a far wall, no ladder', cx: 92, cy: 84, R: 46, ladder: false },
  ],
  pick: 0,
  pickWhy: "Agent's pick: the dial sits whole to the left of the lane, so it reads at once as a clock seen from behind; its shafts fall right across the floor, and the lane holds only wall, rod and the edge of the light.",
  landed: {
    A1: 'yes: the dial is clear glass with a pale sky and a band of grey roofs across its lower third; it reads as a window onto a town; the dome barely reads at ×1.',
    A2: 'yes: twelve mirrored numerals run anticlockwise (XII at the top reads IIX) between two rings, with bars and minute dots; at ×1 they read as a numeral ring, which is enough to say "clock"; the stopped hands show as dark silhouettes.',
    A3: 'yes: a ring of lit voussoirs frames the glass and the dial sits back in rough stone; it reads as a thick tower wall.',
    A4: 'partly: the ladder reads as a ladder against the rim and the motion-works box and rod read at ×3, but the lamp is a 3 px mark that does not read as a lamp. Next: a lantern 5 × 8 with its own small pool on the ladder rails.',
    A5: 'partly: after the review the pool was dimmed (0.75 to 0.5) so the dial leads; it is a sheared copy of the dial carrying the numerals and the hands’ shadow, still lying across the cursor lane; the shafts are a dithered band from the dial to the pool rather than distinct streaked beams as in Hammershøi.',
    A6: 'partly: after the review the key light was halved (0.3 to 0.15) so the dial is the only light; measured on v3: K0 45%, K1 33%, K2 11%, K3 10%, K4 2%: Orsay’s near-black rather than Hammershøi’s mid grey, so the rule’s no flat black does not hold.',
    A7: 'partly: the wall reads as coursed stone with lit arrises, but regular enough to read as large bricks; the boards show only as converging joints in the dark floor.',
    A8: 'partly: motes drift and glint only inside the shaft and the shaft’s density swells slowly; it is visible at ×3 and calm; at ×1 the motion is too small to notice.',
    A9: 'partly: a pigeon with raised wings hangs beside the hour hand; at ×3 it is a dark mark that could be a bird; at ×1 it does not read.',
  },

  render(F, flags, P, t) {
    const g = geo(P);
    const key = JSON.stringify(P) + flags.light + flags.tex;
    if (cache.key !== key) {
      F.clear();
      const { R, cx, cy, floorY } = g;
      const iron = dialIron(g), hands = handsD(g);
      const rReveal = R + 9;
      // the back wall: rough ashlar (take A7), blocks with a tone each and soft broken joints
      // each block is its own bevelled slab: the distance to its nearest joint is the height, so the key light from the
      // upper left catches its top and left edges and its lower edges fall dark, as at Pollokshaws
      const block = (x, y) => {
        // rough ashlar: courses 13 px high, blocks 20-34 px long, each course offset (Pollokshaws, Bricks 112 B)
        const row = Math.floor(y / 13), off = hash2(row, 7) * 40, u = x + off, c0 = Math.floor(u / 27);
        // block joints at a jittered pitch: joint k sits at 27k + jitter(k)
        const jit = (k) => 27 * k + (hash2(k, row * 5 + 1) - 0.5) * 12;
        const col = u < jit(c0) ? c0 - 1 : u >= jit(c0 + 1) ? c0 + 1 : c0, a = jit(col), b = jit(col + 1);
        return { row, col, bx: u - a, by: y - row * 13, bw: b - a };
      };
      shape(F, flags, [0, 0, W, floorY], (x, y) => {
        const b = block(x, y); return 0.4 + Math.min(b.bx, b.bw - b.bx, b.by, 13 - b.by);
      }, (x, y, h, o, fl) => {
        const b = block(x, y);
        o.r = 'stone'; o.t = -0.06 + (hash2(b.col, b.row) - 0.5) * 0.14;
        if (fl.tex) o.t += (fbm(x * 0.15, y * 0.15) - 0.5) * 0.04;
      }, { depth: 0.95, bevel: 1.8, relief: 1.8 });
      // the reveal (take A3): a ring of voussoirs between the wall and the dial, its faces turned toward the glass
      shape(F, flags, [cx - rReveal - 2, cy - rReveal - 2, cx + rReveal + 2, cy + rReveal + 2], (x, y) => {
        const r = Math.hypot(x - cx, y - cy); return Math.min(rReveal - r, r - (R - 2));
      }, (x, y, h, o, fl) => {
        const a = Math.atan2(y - cy, x - cx), seg = Math.floor(((a + Math.PI) / TAU) * 22);
        o.r = 'stone'; o.t = 0.04 + (hash2(seg, 41) - 0.5) * 0.12;
        if (fl.tex && Math.abs(((((a + Math.PI) / TAU) * 22) % 1) - 0.5) > 0.44) o.t -= 0.2; // radial joints
      }, { depth: 0.9, bevel: 6, relief: -1.4 });
      // the glass: the sky beyond, the town in its lower third, one pigeon stopped mid-wingbeat (A1, A9)
      const townTop = cy + R * 0.62;
      const birds = [{ x: cx + R * 0.36, y: cy - R * 0.13, s: 1.3 }, { x: cx - R * 0.08, y: cy - R * 0.48, s: 0.75 }];
      shape(F, flags, [cx - R, cy - R, cx + R, cy + R], discD(cx, cy, R - 1), (x, y, h, o, fl) => {
        const v = (y - (cy - R)) / (2 * R);
        // the sky glows from outside: the room's lights don't touch it (glow, not lit)
        o.r = 'sky'; o.gr = 'sky'; o.g = 0.92 - v * 0.3;
        if (fl.tex) o.g += (fbm(x * 0.03 + 4, y * 0.08) - 0.5) * 0.12; // a thin high haze
        { const v4 = o.g * 4, q = Math.round(v4); o.g = (q + (v4 - q) * 0.25) / 4; } // flat steps, dither only at their edges
        const dome = { x: cx + R * 0.32, y: townTop + 2 };
        if (y > skyline(x, townTop + 10) || (Math.hypot(x - dome.x, (y - dome.y) * 1.2) < 8 && y < dome.y + 6)) {
          o.r = 'town'; o.gr = 'town'; o.g = 0.62 - (y - townTop) * 0.006 + (fl.tex && hash2(Math.floor(x / 3), Math.floor(y / 3)) > 0.86 ? -0.3 : 0);
        }
        for (const b of birds) {
          const dx = (x - b.x) / b.s, dy = (y - b.y) / b.s, ax = Math.abs(dx);
          // a pigeon at the top of its wingbeat: body, tail, and both wings raised and swept up from the shoulders
          const body = Math.hypot(dx * 0.55, dy - 0.5) < 1.7, tail = dy > 1 && dy < 4 && ax < 1.2 - (dy - 1) * 0.15;
          const wing = ax > 0.8 && ax < 7.5 && Math.abs(dy + (ax - 0.8) * 0.95 - 0.3 + (ax > 5 ? (ax - 5) * 0.5 : 0)) < 1.25 - ax * 0.06;
          if (body || tail || wing) { o.r = 'bird'; o.g = 0; o.t = -0.1; }
        }
      }, { depth: 0.98, bevel: 1, relief: 0 });
      // the hands outside, seen through the glass as flat dark silhouettes (stopped)
      shape(F, flags, [cx - R, cy - R, cx + R, cy + R], (x, y) => hands(x - cx, y - cy), (x, y, h, o) => { o.r = 'iron'; o.t = -0.3; }, { depth: 0.97, bevel: 0.6, relief: 0.2 });
      // the tracery and numerals (A2), lit from behind: only their inner edges catch the room's light
      shape(F, flags, [cx - R - 1, cy - R - 1, cx + R + 1, cy + R + 1], (x, y) => iron(x - cx, y - cy), (x, y, h, o, fl) => {
        o.r = 'iron'; o.t = -0.05; o.s = 0.2;
        if (fl.tex) o.t += (vnoise(x * 0.5, y * 0.5) - 0.5) * 0.06;
      }, { depth: 0.9, bevel: 1.3 });
      // a twin dial on the side wall (seen edge-on as a narrow ellipse), for the corner shot
      // the motion works on the arbor (A4): a small box, two wheels, and the leading-off rod running out of frame
      const side = g.side;
      shape(F, flags, [cx - 8, cy - 7, cx + 8, cy + 9], rectD(cx - 6, cy - 5, cx + 6, cy + 7), (x, y, h, o, fl) => { o.r = 'iron'; o.t = 0.12; o.s = 0.3; }, { depth: 0.5, bevel: 1.6 });
      for (const [gx, gy, gr] of [[cx - 2, cy + 1, 4.5], [cx + 3, cy - 2, 3]]) {
        shape(F, flags, [gx - gr - 1, gy - gr - 1, gx + gr + 1, gy + gr + 1], (x, y) => {
          const r = Math.hypot(x - gx, y - gy), a = Math.atan2(y - gy, x - gx);
          return Math.max(Math.min(gr - 0.6 + 0.6 * Math.cos(a * 14) - r, r - gr + 1.8), 1.2 - r);
        }, (x, y, h, o) => { o.r = 'iron'; o.t = 0.2; o.s = 0.6; }, { depth: 0.48, bevel: 1 });
      }
      const rodX1 = side > 0 ? W + 2 : -2;
      shape(F, flags, [Math.min(cx, rodX1) - 2, cy - 1, Math.max(cx, rodX1) + 2, cy + 4], segD(cx, cy + 1.5, rodX1, cy + 1.5, 1.9), (x, y, h, o) => { o.r = 'iron'; o.t = 0.05; o.s = 0.6; }, { depth: 0.46, bevel: 1.9 });
      // the rod's hanger brackets from the ceiling beam
      for (const hx of side > 0 ? [cx + R + 30, cx + R + 92] : [cx - R - 30, cx - R - 92]) if (hx > 2 && hx < W - 2) {
        shape(F, flags, [hx - 3, 6, hx + 3, cy + 6], (x, y) => Math.max(segD(hx, 8, hx, cy + 1, 1.5)(x, y), discD(hx, cy + 1.5, 2.8)(x, y)), (x, y, h, o) => { o.r = 'iron'; o.t = 0.05; }, { depth: 0.47, bevel: 1 });
      }
      // ceiling: a heavy timber beam across the top and a post at the far side, timber like the floor
      const wood = (x, y, h, o, fl, base = 0) => {
        o.r = 'wood'; o.t = base;
        if (fl.tex) o.t += (vnoise(x * 0.08, y * 0.9) - 0.5) * 0.16 + (vnoise(x * 0.6, y * 3) > 0.8 ? -0.1 : 0);
      };
      shape(F, flags, [0, 0, W, 10], rectD(-1, -1, W + 1, 8), (x, y, h, o, fl) => wood(x, y, h, o, fl, -0.12), { depth: 0.5, bevel: 2 });
      const postX = side > 0 ? 268 : 32;
      shape(F, flags, [postX - 7, 0, postX + 7, floorY + 2], rectD(postX - 5, 0, postX + 5, floorY + 1), (x, y, h, o, fl) => {
        o.r = 'wood'; o.t = -0.05; if (fl.tex) o.t += (vnoise(x * 0.9, y * 0.06) - 0.5) * 0.18;
      }, { depth: 0.45, bevel: 2.2 });
      // the floor: boards running to a vanishing point at the dial's centre (A7)
      shape(F, flags, [0, floorY, W, H], (x, y) => y - floorY + 0.5, (x, y, h, o, fl) => {
        const z = (y - floorY) / KZ, u = (x - cx) / (1 + z * 0.02), board = Math.floor(u / 9);
        o.r = 'wood'; o.t = -0.32 + (hash2(board, 77) - 0.5) * 0.12;
        if (fl.tex) {
          if (((u % 9) + 9) % 9 < 0.9) o.t -= 0.16;
          o.t += (vnoise(u * 0.9, z * 0.05 + board * 3) - 0.5) * 0.1;
          if (hash2(board, Math.floor(z / 9)) > 0.93 && Math.abs(((z % 9) + 9) % 9 - 4) < 0.8) o.t -= 0.12; // a knot
        }
      }, { depth: 0.2, bevel: 1, relief: 0 });
      shape(F, flags, [0, floorY - 2, W, floorY + 1], rectD(-1, floorY - 2, W + 1, floorY + 0.5), (x, y, h, o, fl) => wood(x, y, h, o, fl, -0.2), { depth: 0.6, bevel: 1 });
      // the keeper's ladder against the dial's rim and his lamp hung from it (A4)
      if (g.ladder) {
        const bx = cx - side * R * 0.95, tx = cx - side * R * 0.62, ty = cy - R * 0.55, bY = floorY + 10;
        for (const off of [-5, 5]) shape(F, flags, [Math.min(bx, tx) - 8, ty - 2, Math.max(bx, tx) + 8, bY + 1], segD(bx + off, bY, tx + off * 0.8, ty, 1.7), (x, y, h, o, fl) => wood(x, y, h, o, fl, -0.3), { depth: 0.3, bevel: 1.3 });
        for (let k = 1; k < 9; k++) {
          const u = k / 9, rx = bx + (tx - bx) * u, ry = bY + (ty - bY) * u;
          shape(F, flags, [rx - 7, ry - 2, rx + 7, ry + 2], segD(rx - 5 + u, ry, rx + 5 - u, ry, 1.0), (x, y, h, o, fl) => wood(x, y, h, o, fl, -0.3), { depth: 0.31, bevel: 0.8 });
        }
        const lx = tx + 7 * side, ly = ty + 14;
        shape(F, flags, [lx - 2, ty, lx + 2, ly - 2], segD(tx + 5 * side, ty + 1, lx, ly - 3, 0.6), (x, y, h, o) => { o.r = 'iron'; o.t = 0.1; }, { depth: 0.28, bevel: 0.5 });
        shape(F, flags, [lx - 4, ly - 4, lx + 4, ly + 5], (x, y) => Math.min(3 - Math.abs(x - lx), y - (ly - 3), ly + 4 - y), (x, y, h, o) => { o.r = 'iron'; o.t = 0.05; }, { depth: 0.27, bevel: 1 });
        shape(F, flags, [lx - 2, ly - 2, lx + 2, ly + 3], rectD(lx - 1.5, ly - 1.5, lx + 1.5, ly + 3), (x, y, h, o) => { o.r = 'lamp'; o.gr = 'lamp'; o.g = 0.7; }, { depth: 0.26, bevel: 0.5 });
        g.lamp = { x: lx, y: ly + 1 };
      }
      const statics = snapAll(F);
      // the light through the glass: everything inside the dial that is not iron or hand
      const maps = lightMaps(g, (x, y) => {
        const dx = x - cx, dy = y - cy; if (Math.hypot(dx, dy) > R - 1) return false;
        return iron(dx, dy) <= 0 && hands(dx, dy) <= 0;
      });
      // the ladder and post stand in front: they block the light too (their silhouettes are in the shafts)
      cache = { key, statics, maps, dust: new Dust(g), lamp: g.lamp };
    }
    restoreAll(F, cache.statics);
    const { R, cx, cy, floorY } = g;
    const L = {
      amb: P.amb ?? 0.12,
      // a weak fill from the dial's side and above; the dial itself is the room's light: a broad glow on the wall around
      // it (falling off toward the far side, as at Orsay) and a close one that lights the reveal's inner faces
      key: { dir: [-0.5 * g.side, -0.7, 0.5], i: P.key ?? 0.15 },
      points: [{ x: cx, y: cy, z: 30, i: P.glow ?? 1.5, r: 190, warm: false }, { x: cx, y: cy, z: 6, i: 1.2, r: R * 1.4, warm: false }],
      haze: { pos: 0.3, amt: 0 },
    };
    if (cache.lamp) L.points.push({ x: cache.lamp.x, y: cache.lamp.y, z: 8, i: 0.8, r: 40, warm: false });
    const notes = [], box = (take, x, y, w, h, text) => {
      x = Math.max(0, ri(x)); y = Math.max(0, ri(y)); w = Math.min(W - x, ri(w)); h = Math.min(H - y, ri(h));
      notes.push({ take, x, y, w, h, text });
    };
    box('A1', cx - R * 0.8, cy + R * 0.45, R * 1.6, R * 0.4, 'the town through the glass');
    box('A2', cx - R, cy - R, R * 0.6, R * 0.6, 'reversed numerals');
    box('A3', cx + R - 4, cy - 20, 14, 40, 'stone reveal');
    if (cache.lamp) box('A4', cache.lamp.x - 12, cache.lamp.y - 30, 24, 60, 'ladder and lamp');
    box('A5', cx + R * 0.4, floorY - 30, 110, H - floorY + 30, 'shafts and the pool');
    box('A6', cx - 30, cy - 30, 60, 60, 'the dial the only light');
    box('A7', 0, floorY, 120, H - floorY, 'boards to the wall');
    box('A8', cx + R * 0.7, cy + 4, 40, floorY - cy - 4, 'dust in the light');
    box('A9', cx + R * 0.36 - 10, cy - R * 0.13 - 7, 20, 14, 'a pigeon, stopped');
    return { L, notes, keepOut: [], g, t };
  },
  post(F, flags, P, t, ex) {
    if (!flags.light) return;
    flatten.call(this, F, flags);
    const { maps } = cache, g = ex.g;
    const tt = flags.motion ? t : 0;
    for (let i = 0; i < W * H; i++) {
      const s = maps.shaft[i], p = maps.pool[i];
      if (!s && !p) continue;
      if (maps.glass[i]) continue;
      const x = i % W, y = (i / W) | 0;
      // dust thickens and thins as a slow noise drifts through the light (A8)
      // (held still inside the cursor lane, x 126–174, so the lane stays calm)
      const lq = clamp01((Math.abs(x - W / 2) - 18) / 8), tl = tt * lq * lq * (3 - 2 * lq);
      const dens = flags.tex ? 0.85 + 0.3 * vnoise(x * 0.03 - tl * 0.25, y * 0.04 + tl * 0.08) : 1;
      F.I[i] += s * 0.55 * dens + p * 0.5;
    }
    // the motes (A8): a light pixel wherever a drifting mote crosses a shaft; the cursor lane stays calm
    if (flags.motion) {
      const d = cache.dust; d.advanceTo(t);
      for (const p of d.p) {
        const x = ri(p[0]), y = ri(p[1]); if (x < 0 || x >= W || y < 0 || y >= H) continue;
        if (Math.abs(p[0] - W / 2) < 24) continue;
        const i = y * W + x, s = maps.shaft[i];
        if (s < 0.3 || maps.glass[i]) continue;
        addGlow(F, i, 0.55 + s * 0.4, 'mote');
      }
    }
  },
};
}
