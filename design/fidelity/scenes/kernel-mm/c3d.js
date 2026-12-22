// Light plan (c3d): no daylight anywhere; the hold is lit by the working lights of the crew. The key is a cargo lamp
// lowered on its cable into the open ballast tank (tank 1, near left): the water glows cyan from inside and is the
// brightest thing in the frame (x 20 to 125, left of the lane); its light leaves the tank through the hatch opening and
// throws a rippling rectangle of cyan onto the deck beams and frames above it. A warm lantern hangs from a beam on the
// right half-way down the hold (x about 235) and pools on the tank top under it; a dim lamp over the watertight door at
// the far end. Everything else falls to the materials' own dark hues (blue hull plates, brown beams, red tank lids, grey
// frames), never one colour. In the game pass each material keeps its hue a step darker; the pool stays the brightest.
// Kernel, memory management, version c3d: the ballast tanks. The bottom of the ship: a long hold over a row of numbered
// ballast tanks. A tank is a page frame; filling one from the sea and pumping another dry is paging in and out.
{
// ---- the hold, in metres: x right, y up, z away from the eye ----------------------------------------------------------
const WF = 4.0, SL = 0.3, HT = 4.4, ZEND = 21, FR = 1.3, F0 = 1.1, RD = 0.2, RW = 0.2, BD = 0.32, BW = 0.22;
const PX0 = -3.6, PX1 = -0.9, PZ0 = 2.0, PZ1 = 5.8, WL = -0.4, WB = -2.2; // tank 1, open: its rim, the water, its floor
const LAMP = [-2.95, WL - 0.85, 3.8]; // the cargo lamp, under water, hung from the beam at z 3.7
const UP = [-2.6, WL + 0.02, 3.8]; // where the lamp's light leaves the water
const LANT = [-1.3, 3.0, 10.3], LANT2 = [2.2, 2.05, 3.3], DOORL = [0.0, 2.45, ZEND - 0.3];
const HATCH = [7.6, 10.2, 12.8, 15.4, 18.0]; // tanks 2 to 6: lids on the tank top, 1.4 m long
const SPOUT = 3.0, PUMP = [2.9, 5.6], PIVOT = [1.85, 2.25, 5.6];
const halfAt = (y) => WF + SL * y;
const BX0 = 0.65, BX1 = 2.85, BY0 = 2.45, BY1 = 3.8, BZ = 3.7; // the tank level board, hung under the beam at z 3.7
// tank levels over time: tank 1 filling, tank 2 emptying, the rest still
const LEVEL = (k, t) => (k === 0 ? 0.35 + 0.5 * ((t / 24) % 1) : k === 1 ? 0.85 - 0.6 * ((t / 24) % 1) : [0, 0, 0.3, 0.65, 0.9, 0.15][k]);
// the level board's face, 96 x 48 cells: an up-arrow over tank 1 and a down-arrow over tank 2, six gauge glasses, the tank numbers
const LETTER = { i: ['010', '000', '010', '010', '010'], n: ['000', '110', '101', '101', '101'], o: ['000', '010', '101', '101', '010'], u: ['000', '101', '101', '101', '011'], t: ['010', '111', '010', '010', '001'] };
const word = (w, cx, x, y) => { const cw = 3, ch = 2.4, x0 = cx - (w.length * 4 - 1) * cw / 2, gx = Math.floor((x - x0) / cw), gv = Math.floor((y - 1) / ch), li = Math.floor(gx / 4), gu = gx % 4;
  return gx >= 0 && li < w.length && gu < 3 && gv >= 0 && gv < 5 && LETTER[w[li]][gv][gu] === '1'; };
function boardAt(x, y, t) {
  const k = Math.floor((x - 4) / 15), u = x - 4 - k * 15;
  if (y < 13.5) { // an arrow over glass 1 (filling, up) and over glass 2 (emptying, down)
    const arrow = (cx, up) => { const dx = Math.abs(x - cx), v = up ? y - 2 : 12 - y; return v >= 0 && v < 10 && (v < 5 ? dx < v * 0.9 + 0.5 : dx < 1.3); };
    return arrow(11, true) || arrow(26, false) ? 'label' : 'plate';
  }
  if (k >= 0 && k < 6 && u >= 3 && u < 11 && y >= 14 && y < 38) {
    if (u < 4 || u >= 10 || y < 15 || y >= 37) return 'glass';
    const lv = 37 - LEVEL(k, t) * 22; return y >= lv ? (y < lv + 1.5 ? 'surface' : 'water') : 'empty';
  }
  if (k >= 0 && k < 6 && y >= 39 && y < 48) { const g = GLYPH[k + 1], gu = Math.floor((u - 4) / 2), gv = Math.floor((y - 39) / 1.8); if (gu >= 0 && gu < 3 && gv >= 0 && gv < 5 && g[gv][gu] === '1') return 'num'; }
  return (Math.floor(x) + Math.floor(y) * 3) % 23 === 0 ? 'bolt' : 'plate';
}
// working lamps down the hold, short range (owner, round 6: "more point lighting"): pools of light, dark between them.
// [x, y, z, hooded]: open lamps on the right frames and the pump; hooded lamps low on the left hull over the lids, whose
// shades face the eye so the cursor lane gets the pool on the lid, not the bulb
const LAMPS = [[-3.75, 1.7, 4.6, 0], [2.35, 1.85, 4.85, 0], [3.75, 2.0, 7.4, 0], [-3.55, 1.25, 9.6, 1], [3.75, 2.0, 11.6, 0], [-3.55, 1.25, 14.7, 1], [3.6, 2.0, 18.0, 0]];
// the hose: tank 2 is pumped out through it into tank 1 (a page leaves one frame and comes into another)
const HOSE = [[-2.05, 0.28, 8.1], [-1.75, 0.08, 7.55], [-1.35, 0.06, 6.9], [-1.2, 0.1, 6.25], [-1.35, 0.32, 5.85], [-1.6, 0.18, 5.55]];

// a 3 x 5 digit font for the stencilled tank numbers
const GLYPH = { 1: ['010', '110', '010', '010', '111'], 2: ['111', '001', '111', '100', '111'], 3: ['111', '001', '011', '001', '111'], 4: ['101', '101', '111', '001', '001'], 5: ['111', '100', '111', '001', '111'], 6: ['111', '100', '111', '101', '111'] };
const glyphAt = (n, u, v) => { if (u < 0 || u >= 1 || v < 0 || v >= 1) return false; const g = GLYPH[n]; return g[Math.floor(v * 5)][Math.floor(u * 3)] === '1'; };
// the caustic net: two warped sine fields, bright where both cross zero
const caus = (x, z, t) => {
  const a1 = Math.sin(x * 3.1 + Math.sin(z * 1.7 + t * 0.55) * 1.3 + t * 0.42), a2 = Math.sin(z * 3.6 - x * 1.1 + Math.sin(x * 1.3 - t * 0.37) * 1.4 - t * 0.5);
  return Math.max(0, 1 - Math.abs(a1 * a2) * 1.6);
};
// ---- primitives (axis-aligned boxes, vertical cylinders, wheels in a plane x = const) ---------------------------------
function prims() {
  const L = [];
  const bx = (x0, x1, y0, y1, z0, z1, m, o = {}) => L.push({ k: 'box', x0, x1, y0, y1, z0, z1, m, ...o });
  // deck beams across the head, one on every frame
  for (let z = F0; z < ZEND; z += FR) bx(-halfAt(HT), halfAt(HT), HT - BD, HT, z, z + BW, 'timber', { beam: 1 });
  // a raised rim round the open tank
  bx(PX0 - 0.12, PX1 + 0.12, 0, 0.14, PZ0 - 0.12, PZ0, 'rib'); bx(PX0 - 0.12, PX1 + 0.12, 0, 0.14, PZ1, PZ1 + 0.12, 'rib');
  bx(PX0 - 0.12, PX0, 0, 0.14, PZ0, PZ1, 'rib'); bx(PX1, PX1 + 0.12, 0, 0.14, PZ0, PZ1, 'rib');
  // the lids of tanks 2 to 6: a coaming and a bolted red lid with its number
  HATCH.forEach((z, k) => { bx(-3.5, -1.8, 0, 0.2, z, z + 1.4, 'rib'); bx(-3.45, -1.85, 0.2, 0.27, z + 0.05, z + 1.35, 'rust', { lid: k + 2 }); });
  // the pump: a red barrel on a plinth, its post and the walking beam's pivot; a pipe along the tank top to tank 1
  bx(PUMP[0] - 0.45, PUMP[0] + 0.45, 0, 0.18, PUMP[1] - 0.45, PUMP[1] + 0.45, 'rib');
  L.push({ k: 'cyl', cx: PUMP[0], cz: PUMP[1], r: 0.33, y0: 0.18, y1: 1.45, m: 'rust', pump: 1 });
  L.push({ k: 'cyl', cx: PUMP[0], cz: PUMP[1], r: 0.38, y0: 1.45, y1: 1.55, m: 'rib' });
  bx(PIVOT[0] - 0.08, PIVOT[0] + 0.08, 0, PIVOT[1], PIVOT[2] - 0.08, PIVOT[2] + 0.08, 'rib');
  // the sea inlet: a pipe down the left hull that turns over the rim of tank 1 and pours into it
  bx(-halfAt(0.4) + 0.05, -halfAt(0.4) + 0.22, 0.14, 1.9, SPOUT - 0.08, SPOUT + 0.08, 'rust', { pipe: 1 });
  bx(-halfAt(0.4) + 0.05, PX0 + 0.3, 0.3, 0.46, SPOUT - 0.08, SPOUT + 0.08, 'rust', { pipe: 1 });
  // the valve chest on the right hull: a brass pipe along the hold, four red handwheels and their branch pipes
  const xr = (y) => halfAt(y) - 0.22;
  bx(xr(1.0) - 0.12, xr(1.0), 0.92, 1.08, 7.0, 13.4, 'brass');
  for (let k = 0; k < 4; k++) {
    const z = 7.6 + k * 1.5;
    bx(xr(0.5) - 0.12, xr(0.5), 0, 0.92, z - 0.06, z + 0.06, 'brass');
    L.push({ k: 'wheel', x: xr(1.0) - 0.32, cy: 1.0, cz: z, r: 0.26, m: 'rust', n: k + 2 });
    bx(xr(1.0) - 0.32, xr(1.0) - 0.12, 0.97, 1.03, z - 0.03, z + 0.03, 'rib');
  }
  // a gauge on the valve chest
  L.push({ k: 'wheel', x: xr(1.6) - 0.06, cy: 1.6, cz: 6.7, r: 0.17, m: 'paint', gauge: 1 });
  // a ladder up to a shut hatch in the deckhead, right, two-thirds of the way down
  for (const z of [13.9, 14.45]) bx(3.25, 3.32, 0, HT, z, z + 0.06, 'rib');
  for (let y = 0.3; y < HT; y += 0.32) bx(3.26, 3.31, y, y + 0.05, 13.9, 14.5, 'rib');
  // the cargo lamp's cage at the water; a ladder down into tank 1 on its far wall
  L.push({ k: 'cyl', cx: LAMP[0], cz: LAMP[2], r: 0.11, y0: WL - 0.05, y1: WL + 0.22, m: 'brass', lantern: 1 });
  for (const x of [-2.3, -1.85]) bx(x - 0.03, x + 0.03, WB, 0.75, PZ1 - 0.1, PZ1 - 0.04, 'rib');
  for (let y = WL - 1.2; y < 0.7; y += 0.3) bx(-2.3, -1.85, y, y + 0.04, PZ1 - 0.1, PZ1 - 0.05, 'rib');
  // the tank level board: six gauge glasses, one per tank, on a plate hung from the beam
  bx(BX0 - 0.06, BX1 + 0.06, BY0 - 0.06, BY1 + 0.06, BZ, BZ + 0.06, 'rib', { board: 1 });
  for (const x of [BX0 + 0.1, BX1 - 0.1]) bx(x - 0.012, x + 0.012, BY1 + 0.06, HT - BD, BZ + 0.02, BZ + 0.04, 'rib');
  // the working lamps: open ones glow; hooded ones show their dark shade
  for (const [x, y, z, hood] of LAMPS) {
    L.push({ k: 'cyl', cx: x, cz: z, r: hood ? 0.2 : 0.07, y0: y - (hood ? 0.04 : 0.12), y1: y + (hood ? 0.14 : 0.1), m: hood ? 'rib' : 'brass', lantern: hood ? 0 : 1 });
    const wx = Math.sign(x) * (halfAt(y) - 0.02); bx(Math.min(x, wx), Math.max(x, wx), y + 0.12, y + 0.16, z - 0.02, z + 0.02, 'rib');
  }
  // the lantern (frame) and the cargo lamp's cable
  L.push({ k: 'cyl', cx: LANT2[0], cz: LANT2[2], r: 0.12, y0: LANT2[1] - 0.2, y1: LANT2[1] + 0.18, m: 'brass', lantern: 1 });
  bx(LANT2[0] - 0.015, LANT2[0] + 0.015, LANT2[1] + 0.18, HT - BD, LANT2[2] - 0.015, LANT2[2] + 0.015, 'rib');
  L.push({ k: 'cyl', cx: LANT[0], cz: LANT[2], r: 0.13, y0: LANT[1] - 0.22, y1: LANT[1] + 0.2, m: 'brass', lantern: 1 });
  bx(LANT[0] - 0.015, LANT[0] + 0.015, LANT[1] + 0.2, HT - BD, LANT[2] - 0.015, LANT[2] + 0.015, 'rib');
  bx(LAMP[0] - 0.025, LAMP[0] + 0.025, WL, HT - BD, LAMP[2] - 0.025, LAMP[2] + 0.025, 'rib', { cable: 1 });
  // the watertight door in the far bulkhead: its frame and dogs
  bx(-0.7, 0.7, 0.2, 2.15, ZEND - 0.08, ZEND, 'rib', { door: 1 });
  return L;
}
function hitBox(b, ox, oy, oz, dx, dy, dz) {
  let t0 = -1e9, t1 = 1e9, nA = 0;
  const ax = [[b.x0, b.x1, ox, dx], [b.y0, b.y1, oy, dy], [b.z0, b.z1, oz, dz]];
  for (let a = 0; a < 3; a++) {
    const [lo, hi, o, d] = ax[a];
    if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) return null; continue; }
    let ta = (lo - o) / d, tb = (hi - o) / d, s = -1; if (ta > tb) { const q = ta; ta = tb; tb = q; s = 1; }
    if (ta > t0) { t0 = ta; nA = (a + 1) * s; } if (tb < t1) t1 = tb;
    if (t0 > t1) return null;
  }
  if (t0 <= 1e-4) return null;
  const n = [0, 0, 0]; n[Math.abs(nA) - 1] = Math.sign(nA); return { t: t0, n };
}
function hitCyl(c, ox, oy, oz, dx, dy, dz) {
  const fx = ox - c.cx, fz = oz - c.cz, A = dx * dx + dz * dz, B = 2 * (fx * dx + fz * dz), C = fx * fx + fz * fz - c.r * c.r, D = B * B - 4 * A * C;
  let best = null;
  if (D >= 0 && A > 1e-9) { const t = (-B - Math.sqrt(D)) / (2 * A), y = oy + dy * t; if (t > 1e-4 && y >= c.y0 && y <= c.y1) best = { t, n: [(fx + dx * t) / c.r, 0, (fz + dz * t) / c.r] }; }
  if (Math.abs(dy) > 1e-9) { const t = (c.y1 - oy) / dy, x = ox + dx * t - c.cx, z = oz + dz * t - c.cz; if (t > 1e-4 && x * x + z * z <= c.r * c.r && (!best || t < best.t)) best = { t, n: [0, 1, 0], top: 1 }; }
  return best;
}
function hitWheel(w, ox, oy, oz, dx, dy, dz) {
  if (Math.abs(dx) < 1e-9) return null;
  const t = (w.x - ox) / dx; if (t <= 1e-4) return null;
  const v = oy + dy * t - w.cy, u = oz + dz * t - w.cz, r = Math.hypot(u, v);
  if (w.gauge) return r <= w.r ? { t, n: [-1, 0, 0], u, v, r } : null;
  const rim = Math.abs(r - w.r * 0.85) < w.r * 0.16, hub = r < w.r * 0.2;
  const a = Math.atan2(v, u), sp = r < w.r && Math.abs(Math.sin(a * 2.5 + 0.4)) * r < 0.035;
  return rim || hub || sp ? { t, n: [-1, 0, 0] } : null;
}
// ---- the cast: geometry per pixel, cached per shot ---------------------------------------------------------------------
const CACHE = new Map();
const shotOf = (P) => ({ vx: 222, vy: 34, f: 92, ex: 2.6, ey: 2.9, ...P });
function trace(P) {
  const key = JSON.stringify(P); if (CACHE.has(key)) return CACHE.get(key);
  const { vx, vy, f, ex, ey } = shotOf(P), PR = prims(), N = W * H;
  const G = { mat: new Array(N), tone: new Float32Array(N), stat: new Float32Array(N), up: new Float32Array(N), warm: new Float32Array(N),
    hx: new Float32Array(N), hz: new Float32Array(N), t: new Float32Array(N), pool: new Uint8Array(N), U: new Float32Array(N), halo: new Float32Array(N), core: new Float32Array(N), P: shotOf(P) };
  const shadowed = (px, py, pz, L, skip) => { // is the segment from a point to a light blocked by a primitive?
    const dx = L[0] - px, dy = L[1] - py, dz = L[2] - pz;
    for (const p of PR) {
      if (p === skip || p.cable || p.lantern) continue;
      const h = p.k === 'box' ? hitBox(p, px, py, pz, dx, dy, dz) : p.k === 'cyl' ? hitCyl(p, px, py, pz, dx, dy, dz) : null;
      if (h && h.t < 0.999) return true;
    }
    return false;
  };
  const point = (px, py, pz, n, L, I, R) => { // a point light with a soft falloff and a Lambert term
    const dx = L[0] - px, dy = L[1] - py, dz = L[2] - pz, d = Math.hypot(dx, dy, dz);
    const lam = Math.max(0, (n[0] * dx + n[1] * dy + n[2] * dz) / d);
    return (I * lam) / (1 + (d / R) ** 2);
  };
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const i = py * W + px, dx = (px + 0.5 - vx) / f, dy = -(py + 0.5 - vy) / f, dz = 1;
    // the room: tank top, hull sides that flare out as they rise, the deckhead, the far bulkhead
    let t = ZEND, m = 'hull', n = [0, 0, -1], kind = 'end';
    const cand = (tt, mm, nn, kk) => { if (tt > 1e-4 && tt < t) { t = tt; m = mm; n = nn; kind = kk; } };
    if (dy < 0) cand(-ey / dy, 'plate', [0, 1, 0], 'floor');
    if (dy > 0) cand((HT - ey) / dy, 'timber', [0, -1, 0], 'head');
    { const den = dx + SL * dy; if (den < 0) cand(-(WF + SL * ey + ex) / den, 'hull', [1 / 1.044, SL / 1.044, 0], 'left'); }
    { const den = dx - SL * dy; if (den > 0) cand((WF + SL * ey - ex) / den, 'hull', [-1 / 1.044, SL / 1.044, 0], 'right'); }
    // frames (ribs) stand RD proud of the hull on every frame line
    if (kind === 'left' || kind === 'right') {
      const s = kind === 'left' ? -1 : 1, den = s < 0 ? dx + SL * dy : dx - SL * dy;
      const t1 = s < 0 ? -(WF - RD + SL * ey + ex) / den : (WF - RD + SL * ey - ex) / den;
      const fz = (z) => ((z - F0) % FR + FR) % FR;
      if (t1 > 0 && fz(t1) < RW && ey + dy * t1 > 0 && ey + dy * t1 < HT - BD) { t = t1; m = 'rib'; kind = 'ribface'; }
      else if (t1 > 0) { const zn = F0 + Math.ceil((t1 - F0) / FR) * FR; if (zn < t) { const y = ey + dy * zn; if (y > 0 && y < HT - BD) { t = zn; m = 'rib'; n = [0, 0, -1]; kind = 'ribside'; } } }
    }
    let hit = null;
    for (const p of PR) {
      const h = p.k === 'box' ? hitBox(p, ex, ey, 0, dx, dy, dz) : p.k === 'cyl' ? hitCyl(p, ex, ey, 0, dx, dy, dz) : hitWheel(p, ex, ey, 0, dx, dy, dz);
      if (h && h.t < t && (!hit || h.t < hit.h.t)) hit = { p, h };
    }
    let X = ex + dx * t, Y = ey + dy * t, Z = t, tone = 0, inPool = false;
    if (hit) { t = hit.h.t; n = hit.h.n; m = hit.p.m; kind = 'prim'; X = ex + dx * t; Y = ey + dy * t; Z = t; }
    // into tank 1: the rim's inside walls above the water, then the water
    if (kind === 'floor' && X > PX0 && X < PX1 && Z > PZ0 && Z < PZ1) {
      const tw = (WL - ey) / dy, xw = ex + dx * tw;
      let tt = 1e9;
      const tf = PZ1, yf = ey + dy * tf, xf = ex + dx * tf; if (yf > WL && yf < 0 && xf > PX0 && xf < PX1) { tt = tf; n = [0, 0, -1]; }
      const tl = (PX0 - ex) / dx, yl = ey + dy * tl; if (tl > 0 && yl > WL && yl < 0 && tl > PZ0 && tl < PZ1 && tl < tt) { tt = tl; n = [1, 0, 0]; }
      if (tt < tw) { t = tt; X = ex + dx * t; Y = ey + dy * t; Z = t; m = Y < WL + 0.22 ? 'slime' : 'hull'; kind = 'tankwall'; }
      else {
        t = tw; X = xw; Y = WL; Z = tw; m = 'water'; kind = 'water'; inPool = true; n = [0, 1, 0];
        // under the surface: on to the tank's floor or its walls; light from the lamp, dimmed by the water it crosses
        const rdy = dy * 1.35; // refraction steepens the ray
        let tb = (WB - WL) / rdy, bx = xw + dx * tb, bz = Z + tb, wall = false;
        if (bx < PX0) { tb = (PX0 - xw) / dx; wall = true; } if (bz > PZ1) { const q = PZ1 - Z; if (q < tb) { tb = q; wall = true; } }
        bx = xw + dx * tb; bz = Z + tb; const by = WL + rdy * tb;
        const dl = Math.hypot(bx - LAMP[0], by - LAMP[1], bz - LAMP[2]), path = Math.hypot(dx * tb, rdy * tb, tb);
        let U = 1.0 / (1 + (dl / 0.75) ** 2) * Math.exp(-0.32 * path) + 0.03 * Math.exp(-0.2 * path);
        if (!wall && (((bz - PZ0) % 0.95) + 0.95) % 0.95 < 0.12) U *= 0.55; // the tank floor's own frames
        if (wall && Math.abs(by - (WB + 0.9)) < 0.08) U *= 0.6; // a stringer round the tank wall
        // the lamp itself and the glow it makes in the water: nearest approach of the underwater ray to the lamp
        const sx = LAMP[0] - xw, sy = LAMP[1] - WL, sz = LAMP[2] - Z, rl = Math.hypot(dx, rdy, 1), ux = dx / rl, uy = rdy / rl, uz = 1 / rl;
        const along = Math.max(0, Math.min(path, sx * ux + sy * uy + sz * uz)), dmin = Math.hypot(sx - ux * along, sy - uy * along, sz - uz * along);
        G.U[i] = U; G.halo[i] = 0.5 * Math.exp(-dmin * 2.6); G.core[i] = dmin < 0.16 ? 1 : 0;
        // the cable down to the lamp, seen through the water
        if (Math.abs(LAMP[0] - xw) < 0.05 && Math.abs(LAMP[2] - Z) < 0.06 && 0) G.U[i] *= 0.5;
      }
    }
    // surface texture (one step of contrast: seams, rivets, planks, tread, stencils)
    const fzf = ((Z - F0) % FR + FR) % FR;
    if (kind === 'left' || kind === 'right') {
      const strake = Math.abs(((Y + 0.1) % 0.9 + 0.9) % 0.9 - 0.45) > 0.42, butt = Math.abs(fzf - FR * 0.6) < 0.03;
      tone += strake || butt ? -0.1 : 0;
      if (strake && ((Z * 7) | 0) % 2 === 0) tone += 0.08; // rivet heads along the seam
      tone += (hash2((Z * 1.3) | 0, ((Y + 0.1) / 0.9) | 0) - 0.5) * 0.08; // plate to plate
      if (Y < 0.35) { m = 'slime'; tone -= 0.05; } // bilge growth along the foot of the hull
      tone -= 0.12 * clamp01(fbm(Z * 1.5, Y * 0.6) * 2 - 1); // rust streaks
      // the tank numbers, stencilled on the left hull above each lid
      if (kind === 'left') for (const [k, zc] of [[1, (PZ0 + PZ1) / 2], ...HATCH.map((h, j) => [j + 2, h + 0.7])]) {
        const u = (Z - (zc - 0.27)) / 0.54, v = (2.55 - Y) / 0.85;
        if (glyphAt(k, u, v)) { m = 'paint'; tone = -0.05; }
      }
    } else if (kind === 'floor') {
      const seam = Math.abs(((X + 4) % 1.2) - 0.6) > 0.58 || Math.abs(fzf - 0.3) < 0.025;
      const tread = (((X * 9) | 0) + ((Z * 9) | 0)) % 2 === 0 && Math.abs(Math.sin(X * 28 + Z * 28)) > 0.6;
      tone += (seam ? -0.12 : 0) + (tread && Z < 9 ? 0.05 : 0) + (fbm(X * 0.9, Z * 0.9) - 0.5) * 0.16;
      if (Math.hypot(X - PX0 - 0.95, (Z - (PZ0 + PZ1) / 2) * 0.6) < 2.4 && fbm(X * 2, Z * 2) > 0.52) { m = 'slime'; } // wet growth round the open tank
    } else if (kind === 'head') {
      tone += Math.abs(((X + 8) % 0.26) - 0.13) > 0.115 ? -0.14 : (hash2(((X + 8) / 0.26) | 0, 7) - 0.5) * 0.1;
      if (X > 2.0 && X < 3.4 && Z > 13.6 && Z < 14.9) { m = 'rib'; tone = -0.25; } // the shut hatch above the ladder
    } else if (kind === 'end') {
      tone += Math.abs(((X + 8) % 1.2) - 0.6) > 0.56 || Math.abs(((Y + 8) % 0.9) - 0.45) > 0.42 ? -0.12 : 0;
      if (Math.hypot(X / 0.62, (Y - 1.2) / 0.9) < 1) { m = 'rib'; tone = 0.05; } // the oval door leaf
    } else if (kind === 'prim') {
      const p = hit.p;
      if (p.lid) { // the bolted lid: a darker band of bolts round it, and its number in white
        const u = (X + 3.45) / 1.6, v = (Z - (HATCH[p.lid - 2] + 0.05)) / 1.3;
        if (n[1] > 0.5) { if (u < 0.06 || u > 0.94 || v < 0.06 || v > 0.94) tone -= 0.1; if (glyphAt(p.lid, (u - 0.36) / 0.28, (v - 0.25) / 0.5)) { m = 'paint'; tone = 0; } }
      }
      if (p.beam) tone += (hash2(((Z - F0) / FR) | 0, 3) - 0.5) * 0.12 + (Math.abs(((X + 8) % 2.4) - 1.2) < 0.03 ? -0.12 : 0);
      if (p.pump && n[1] === 0) tone += Math.abs(((Y % 0.4) + 0.4) % 0.4 - 0.2) > 0.18 ? -0.12 : 0; // the barrel's hoops
      if (p.gauge) { const h = hit.h; m = h.r > p.r * 0.82 ? 'brass' : 'paint'; const a = Math.atan2(h.v, h.u); if (h.r < p.r * 0.7 && Math.abs(a - 0.6) < 0.12) { m = 'rust'; tone = 0.15; } }
      if (p.door) tone -= 0.05;
      if (p.board && n[2] < -0.5) { G.pool[i] = 2; G.U[i] = (X - BX0) / (BX1 - BX0); G.halo[i] = (BY1 - Y) / (BY1 - BY0); }
      if (p.lantern) { m = 'lamp'; }
    }
    // light: ambient, the lantern, the door lamp; the pool's light (animated later) through the tank opening
    let s = 0.03, w = 0, up = 0;
    if (kind !== 'water') {
      const lp = [X + n[0] * 0.02, Y + n[1] * 0.02, Z + n[2] * 0.02];
      const lw = point(...lp, n, LANT, 0.6, 1.5) * (shadowed(...lp, LANT, hit?.p) ? 0.15 : 1), ld = point(...lp, n, DOORL, 0.4, 1.1);
      const l2 = point(...lp, n, LANT2, 0.3, 1.2) * (shadowed(...lp, LANT2, hit?.p) ? 0.15 : 1);
      let lm = 0; for (const [lx, ly, lz, hood] of LAMPS) lm += point(...lp, n, [lx, ly - (hood ? 0.12 : 0), lz], hood ? 0.9 : 0.75, 0.62);
      s += lw + ld + l2 + lm; w = lw + ld + l2 + lm;
      if (Y > WL - 0.01) {
        // the light leaves through the tank opening: the segment to the light must cross y = 0 inside the rim
        const k = (0 - UP[1]) / (lp[1] - UP[1]);
        let open = 1;
        if (kind !== 'tankwall' && lp[1] > 0.01) { const cx = UP[0] + (lp[0] - UP[0]) * k, cz = UP[2] + (lp[2] - UP[2]) * k; const out = Math.max(PX0 - cx, cx - PX1, PZ0 - cz, cz - PZ1, 0); open = clamp01(1 - out / 0.35); }
        if (open > 0 && shadowed(...lp, UP, hit?.p)) open *= 0.12;
        up = open * point(...lp, n, UP, kind === 'head' || hit?.p.beam ? 2.2 : 0.4, 2.6);
      }
    }
    G.mat[i] = m; G.tone[i] = tone; G.stat[i] = s; G.up[i] = up; G.warm[i] = w; G.hx[i] = X; G.hz[i] = Z; G.t[i] = t; if (inPool) G.pool[i] = 1;
  }
  if (CACHE.size > 8) CACHE.delete(CACHE.keys().next().value);
  CACHE.set(key, G); return G;
}
// ---- per-frame colour from the cached cast --------------------------------------------------------------------------------
const FLAT = { hull: 0.45, rib: 0.5, plate: 0.45, timber: 0.5, rust: 0.6, slime: 0.55, water: 0.6, foam: 0.7, brass: 0.6, lamp: 0.8, paint: 0.7 };
const WARMOF = { hull: 'hull~w', rib: 'rib~w', plate: 'plate~w' }, COOLOF = { hull: 'hull~c', rib: 'rib~c', timber: 'timber~c', plate: 'rib~c' };
function shade(G, i, fl, t) {
  const m = G.mat[i], o = { r: m, t: 0, g: 0 };
  if (!fl.light) { o.t = FLAT[m] - 0.558 + (fl.tex ? G.tone[i] * 0.6 : 0); return o; }
  const tx = fl.tex ? G.tone[i] : 0;
  if (G.pool[i] === 2) { // the level board (boardAt, as c3t draws it)
    const lit = Math.min(0.5, G.stat[i]), k = boardAt(G.U[i] * 96, G.halo[i] * 48, t);
    const M = { plate: ['rib', 0.15 + lit], bolt: ['rib', 0.45 + lit], label: ['paint', 0.7 + lit], glass: ['paint', 0.3 + lit], surface: ['water', 0.95], water: ['water', 0.45 + lit * 0.5], empty: ['rib', 0.02], num: ['paint', 0.7 + lit] }[k];
    o.r = M[0]; o.t = M[1] - (fl.light ? 0 : 0.3);
    return o;
  }
  if (G.pool[i]) {
    const c = fl.tex ? caus(G.hx[i] * 1.3, G.hz[i] * 1.3, t) : 0.4;
    const v = G.U[i] * (0.72 + 0.55 * c) + G.halo[i];
    if (G.core[i]) { o.r = 'foam'; o.g = 0.95; return o; }
    o.r = v > 0.95 ? 'foam' : 'water'; o.t = v > 0.95 ? Math.min(1, (v - 0.95) * 2 + 0.3) : Math.min(1, 0.02 + 1.02 * v ** 1.35);
    return o;
  }
  if (m === 'lamp') { o.g = 0.9; o.t = 0.9; return o; }
  const c = G.up[i] > 0.01 ? (fl.tex ? 0.55 + 0.75 * caus(G.hx[i] * 0.9, G.hz[i] * 0.9, t) : 0.9) : 0;
  const v = G.stat[i] + G.up[i] * c;
  const bd = BAYER[(((i / W) | 0) & 3) * 4 + ((i % W) & 3)] * 0.16; // ramp changes dither across a band, never a hard edge
  if (WARMOF[m] && G.warm[i] > 0.14 + bd && G.warm[i] > G.up[i] * c) o.r = WARMOF[m];
  else if (COOLOF[m] && G.up[i] * c > 0.2 + bd && G.up[i] * c > G.warm[i]) o.r = COOLOF[m];
  o.t = Math.min(1, 0.04 + v * 0.95 + tx);
  return o;
}
SCENES['kernel-mm/c3d'] = {
  title: 'Kernel, memory management: the ballast tanks',
  name: 'The ballast tanks: in depth',
  card: 'The bottom of the ship, below every deck: a long dark hold over a row of numbered ballast tanks. Tank 1 stands open near the left; the crew have lowered a cargo lamp into it on its cable, so the water glows from inside and throws a rippling patch of light onto the beams above. A red pump on the right fills it from the sea while tanks 2 to 6 wait under bolted red lids; a valve chest with red handwheels runs along the right hull, a lantern hangs half-way down, a board of six numbered gauge glasses hangs over the tank top showing tank 1 filling while tank 2 is pumped down into it through a hose, a ladder climbs to a shut hatch, and the far bulkhead holds a watertight door. Slow motion: light rippling on the water and on the beams, the pump beam rocking, water pouring in. No people.',
  layer: 'kernel-mm',
  mode: 'cga16-muted',
  ramps: {
    void: ['#08090c', '#0f1836'],
    hull: ['#08090c', '#0f1836', '#1e2f60', '#334c8c'],
    'hull~w': ['#08090c', '#4c2817', '#79421e', '#a36328'],
    rib: ['#08090c', '#1f2227', '#3c4046', '#81878c'],
    'rib~w': ['#08090c', '#4c2817', '#a36328', '#c68b39'],
    plate: ['#08090c', '#1f2227', '#3c4046', '#595e64'],
    'plate~w': ['#08090c', '#4c2817', '#79421e', '#a36328'],
    timber: ['#08090c', '#4c2817', '#79421e', '#a36328'],
    'timber~c': ['#08090c', '#12333a', '#1f565e', '#367e84'],
    'hull~c': ['#08090c', '#12333a', '#1f565e', '#367e84'],
    'rib~c': ['#08090c', '#1f2227', '#367e84', '#5ba7a9'],
    rust: ['#08090c', '#451816', '#702722', '#993a31'],
    slime: ['#08090c', '#15301b', '#29522f', '#437746'],
    water: ['#12333a', '#367e84', '#5ba7a9', '#93cecc'],
    foam: ['#5ba7a9', '#93cecc', '#e1ded5'],
    brass: ['#4c2817', '#a36328', '#deb95c', '#efdf91'],
    lamp: ['#c68b39', '#deb95c', '#efdf91'],
    paint: ['#1f2227', '#81878c', '#b3b1aa', '#e1ded5'],
  },
  s2: { default: 0.8, water: 0.88, foam: 0.9, lamp: 0.95 },
  takes: [
    { id: 'BT1', name: 'Dark masses round a lit well', area: 'form', refs: ['r1', 'r2'],
      seen: 'Piranesi\'s Well (Carceri plate 13) frames a lit middle with near masses of near-black timber and stone; heavy beams cross overhead and a bucket hangs on a rope into the well. The Pier with a Lamp puts one hanging lamp in a vault of arches.',
      rule: 'A dark room reads when the near masses are darkest, the lit place sits in the middle distance, and beams and a hanging line lead the eye down into it.',
      apply: 'The deck beams cross the head on every frame and the cargo lamp hangs on its cable from one of them straight down into tank 1; the near hull and the head stay in their darkest steps.' },
    { id: 'BT2', name: 'A ship\'s frames', area: 'form', refs: ['r3', 'r4'],
      seen: 'In the Virginia V hold the valves sit in a row on one manifold, each with its own handle, a gauge above; pipes run along the hull. Hine\'s steam pump is riveted iron with a ring of bolts.',
      rule: 'Inside a hull the frames repeat at one pitch and the sides flare out as they rise; plant sits in rows along the sides.',
      apply: 'Hull sides flare out 0.3 m per metre; a frame every 1.3 m stands proud of the plating with a deck beam over it; the valve chest is one brass pipe with four red handwheels and a gauge along the right hull.' },
    { id: 'BT3', name: 'Light from under the water', area: 'light', refs: ['r6', 'r8', 'r9'],
      seen: 'The iceberg photo shows the submerged mass glowing turquoise through clear water, brightest near the surface; Whistler\'s nocturne has a few lights over dark water and their columns.',
      rule: 'Lit water is brightest round its source and falls off with depth; its light leaves through the opening and lands above as a soft-edged patch.',
      apply: 'The lamp lights the tank\'s walls and floor through the water (dimmed with path length), a halo round the lamp, and a light that reaches the beams and frames only through the tank\'s rectangular opening, as a patch with soft edges.' },
    { id: 'BT4', name: 'Plates, seams and growth', area: 'texture', refs: ['r4', 'r7'],
      seen: 'The rusted container sign: paint over plate, rust running in streaks, patches where the paint has gone; Hine\'s pump: a ring of rivets.',
      rule: 'Iron plate in the wet: seams and rivet lines at a regular pitch, rust in vertical streaks, green growth at the foot; one step of contrast.',
      apply: 'Strakes every 0.9 m with rivet heads and butts on the frame lines, rust streaks from fbm, green growth along the hull\'s foot and round the open tank, tread plate on the tank top, planks on the deckhead.' },
    { id: 'BT5', name: 'Cold water, warm lamps, red lids', area: 'palette', refs: ['r6', 'r8', 'r10'],
      seen: 'Whistler\'s nocturne is blue-black with two warm lights; the pixel underwater scene keeps blue darks, green growth and one warm lamp; the Virginia V\'s handles are red against grey pipe.',
      rule: 'Every material keeps its own dark hue (blue hull, brown timber, grey iron, red lids, green growth), so the dark is not one colour; cyan only on and above the water, warm only round the lanterns.',
      apply: 'Ramps start at black and step through each material\'s family: hull blue, frames grey, beams and planks brown, lids and wheels and pump red, growth green, the water cyan; hull and frames turn brown where the lantern rules.' },
    { id: 'BT6', name: 'Paging water in', area: 'motion', refs: ['r5', 'r2'],
      seen: 'At Weston Lock the paddles are open and the water boils in white through the gate; De re metallica\'s pump train rocks its beams to lift water up a shaft.',
      rule: 'The one slow motion is the water: the pump rocks and water pours in, and the light on the water and above it moves with the ripple.',
      apply: 'The caustic net drifts on the water and on the patch of light above; the walking beam rocks once every seven seconds; a stream pours from the spout into the far end of the tank.' },
    { id: 'BT7', name: 'The tank level board', area: 'form', refs: ['r3', 'r10'],
      seen: 'In the Virginia V hold a gauge sits over the row of valves, one dial for the line, each valve with its own handle.',
      rule: 'A row of identical numbered gauges, one per tank, says what the tanks are for faster than the tanks do: which are full, which are being emptied.',
      apply: 'A board of six gauge glasses numbered 1 to 6 hangs from the beam over the tank top (right of the lane); tank 1 slowly fills while tank 4 is pumped down.' },
  ],
  thumbs: [
    { label: 'from the grating by the pump: tank 1 big at the bottom left, the hold running away right of the lane', vx: 222, vy: 34, f: 92, ex: 2.6, ey: 2.9 },
    { label: 'standing on the tank top: more beams and frames, the tank a band of light', vx: 224, vy: 54, f: 92, ex: 2.6, ey: 2.1 },
    { label: 'from the deckhead hatch: looking down into the tank', vx: 218, vy: 12, f: 92, ex: 2.3, ey: 3.7 },
    { label: 'wider: more of the hold and the lids, the tank smaller', vx: 220, vy: 38, f: 74, ex: 2.7, ey: 2.9 },
    { label: 'closer: the tank fills the bottom left, the far hold a dark slot', vx: 228, vy: 28, f: 116, ex: 2.9, ey: 2.9 },
  ],
  pick: 0,
  pickWhy: "Agent's pick: the open tank is big and near in the left half, the hold runs away to a vanishing point right of the lane, and the lane falls on dark tank top and the far rows of lids.",
  landed: {
    BT1: 'yes: the beams cross the head on every frame and the cargo lamp hangs on its cable from one of them into tank 1; near hull and head stay in their darkest steps.',
    BT2: 'yes: the hull flares out with a frame every 1.3 m and a beam over each; partly for the valve chest, whose red wheels read only as small marks far down the right hull.',
    BT3: 'yes: the water glows round the lamp and dims toward the far end and the edges; the light leaves through the opening as a rippling cyan patch, but in the picked shot it lands mostly on the left frames, since the beams over the tank are above the frame.',
    BT4: 'partly: plate seams, rust streaks, growth at the hull foot and the tread read near; far plates fall into the dark and go flat.',
    BT5: 'yes: blue hull, grey frames, brown beams, red lids and pipe, green growth, cyan water, warm lanterns; nothing dominant but the pool.',
    BT6: 'partly: the water and its light drift, the stream pours, the beam rocks across the hold; the beam is small at this distance.',
    BT7: 'yes: the six numbered glasses read at 300 px, tank 1 rising and tank 2 falling; added after a fresh reader called the first build a generic hallway.',
  },
  render(F, flags, P, t) {
    const G = trace(P), tt = flags.motion ? t : 0, { vx, vy, f, ex, ey } = G.P;
    shape(F, flags, [0, 0, W, H], () => 9, (x, y, h, o) => {
      const s = shade(G, y * W + x, flags, tt);
      o.r = s.r; o.t = s.t; if (s.g) { o.g = s.g; o.gr = s.r; }
    }, { depth: 0.5, bevel: 0.5, relief: 0 });
    // moving parts drawn over the cast with a depth test: the walking beam and its rod, the stream from the spout
    const proj = (X, Y, Z) => [vx + (f * (X - ex)) / Z, vy - (f * (Y - ey)) / Z];
    const segD = (a, b, r0) => (x, y) => { const ux = b[0] - a[0], uy = b[1] - a[1], l2 = ux * ux + uy * uy || 1, u = clamp01(((x - a[0]) * ux + (y - a[1]) * uy) / l2); return r0 - Math.hypot(x - a[0] - ux * u, y - a[1] - uy * u); };
    const ztest = (Z, d) => (x, y) => { const xi = x | 0, yi = y | 0; if (xi < 0 || yi < 0 || xi >= W || yi >= H || G.t[yi * W + xi] < Z) return -1; return d(x, y); };
    const th = 0.2 * Math.sin((tt / 7) * TAU), ca = Math.cos(th), sa = Math.sin(th);
    const A = [PIVOT[0] + 1.05 * ca, PIVOT[1] + 1.05 * sa, PIVOT[2]], B = [PIVOT[0] - 1.15 * ca, PIVOT[1] - 1.15 * sa, PIVOT[2]]; // across the hold: the pump end and the counterweight
    const lit = (base, Z) => (x, y, h, o) => { o.r = 'rib'; o.t = base + (flags.light ? 0 : 0.1); };
    const a2 = proj(...A), b2 = proj(...B), rod = proj(PUMP[0], 1.55, PUMP[1]);
    const sw = Math.max(1, (f * 0.07) / PIVOT[2]);
    const bb = (p, q, r) => [Math.min(p[0], q[0]) - r - 1, Math.min(p[1], q[1]) - r - 1, Math.max(p[0], q[0]) + r + 1, Math.max(p[1], q[1]) + r + 1];
    shape(F, flags, bb(a2, rod, sw), ztest(PUMP[1] - 0.1, segD(a2, rod, sw * 0.5)), lit(0.25), { depth: 0.4, bevel: 0.5, relief: 0 });
    shape(F, flags, bb(a2, b2, sw * 1.4), ztest(PIVOT[2] - 0.1, segD(a2, b2, sw * 1.2)), (x, y, h, o) => { o.r = 'timber'; o.t = 0.3 + (flags.light ? 0.25 * clamp01(1 - Math.hypot(x - 60, y - 40) / 260) : 0); }, { depth: 0.4, bevel: 0.5, relief: 0 });
    const cw = proj(B[0], B[1] - 0.25, B[2]); const cr = Math.max(1.5, (f * 0.2) / B[2]);
    shape(F, flags, [cw[0] - cr - 1, cw[1] - cr - 1, cw[0] + cr + 1, cw[1] + cr + 1], ztest(B[2] - 0.3, (x, y) => Math.min(cr - Math.abs(x - cw[0]), cr - Math.abs(y - cw[1]))), (x, y, h, o) => { o.r = 'rust'; o.t = 0.3; }, { depth: 0.4, bevel: 0.5, relief: 0 });
    // the hose from tank 2 over the tank top into tank 1, with a depth test
    for (let k = 0; k + 1 < HOSE.length; k++) {
      const p0 = proj(...HOSE[k]), p1 = proj(...HOSE[k + 1]), zz = Math.min(HOSE[k][2], HOSE[k + 1][2]), r = Math.max(0.8, (f * 0.06) / zz);
      shape(F, flags, bb(p0, p1, r), ztest(zz - 0.15, segD(p0, p1, r)), (x, y, h, o) => { o.r = 'slime'; o.t = flags.light ? 0.3 : 0.0; }, { depth: 0.4, bevel: 0.5, relief: 0 });
    }
    { const e = HOSE[HOSE.length - 1], h0 = proj(e[0], e[1], e[2]), h1 = proj(e[0], WL, e[2]), hw = Math.max(1, (f * 0.06) / e[2]);
      shape(F, flags, bb(h0, h1, hw + 2), segD(h0, h1, hw), (x, y, h, o) => { const ph = flags.motion ? (((y - h0[1]) * 0.4 - tt * 1.2) % 1 + 1) % 1 : 0.5; o.r = 'foam'; o.t = flags.light ? 0.2 + (ph < 0.5 ? 0.35 : 0) : 0.15; }, { depth: 0.35, bevel: 0.5, relief: 0 });
      const sr = Math.max(2, (f * 0.2) / e[2]); shape(F, flags, [h1[0] - sr - 1, h1[1] - sr * 0.5 - 1, h1[0] + sr + 1, h1[1] + sr * 0.5 + 1], (x, y) => { const r = Math.hypot((x - h1[0]) / sr, (y - h1[1]) / (sr * 0.4)); return r < 1 && r > 0.45 ? 1 : -1; }, (x, y, h, o) => { o.r = 'foam'; o.t = flags.light ? 0.4 : 0.15; }, { depth: 0.34, bevel: 0.5, relief: 0 }); }
    // the stream: from the spout over the far rim down to the water, broken into falling dashes
    const s0 = proj(PX0 + 0.3, 0.32, SPOUT), s1 = proj(PX0 + 0.55, WL, SPOUT), swd = Math.max(1, (f * 0.07) / SPOUT);
    shape(F, flags, bb(s0, s1, swd), segD(s0, s1, swd), (x, y, h, o) => {
      const u = (y - s0[1]) / Math.max(1, s1[1] - s0[1]), ph = flags.motion ? ((u * 3 - tt * 1.2) % 1 + 1) % 1 : 0.5;
      o.r = 'foam'; o.t = flags.light ? 0.2 + (ph < 0.5 ? 0.35 : 0) : 0.15;
    }, { depth: 0.35, bevel: 0.5, relief: 0 });
    const B2 = { notes: [], keepOut: [] };
    const box2 = (p, q, r) => { const [x0, y0, x1, y1] = bb(p, q, r); B2.keepOut.push({ x: Math.max(0, Math.round(x0)), y: Math.max(0, Math.round(y0)), w: Math.round(x1 - x0), h: Math.round(y1 - y0) }); };
    box2(proj(PIVOT[0] - 1.45, PIVOT[1] + 0.35, PIVOT[2]), proj(PIVOT[0] + 1.1, 1.4, PIVOT[2]), 3);
    box2(s0, s1, swd + 2);
    { const e = HOSE[HOSE.length - 1]; box2(proj(e[0], e[1], e[2]), proj(e[0], WL, e[2]), 4); }
    const L = { amb: 0, key: { dir: [0, 0, 1], i: 0 }, points: [], haze: { pos: 0, amt: 0 } };
    return { L, notes: [], keepOut: B2.keepOut, G };
  },
};
}
