// Kernel: the rope-drive engine room under everything. One drive: the rope drum turns, its ropes climb through the
// ceiling to the floors above, one rope turns the line shaft, the line shaft's belt turns the movement's gear train.
{
const K = {};

// ---- geometry helpers ------------------------------------------------------------------------------------------------
const segD = (ax, ay, bx, by, r) => (x, y) => {
  const vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy, u = clamp01(((x - ax) * vx + (y - ay) * vy) / l2);
  return r - Math.hypot(x - ax - vx * u, y - ay - vy * u);
};
// rounded-top frame (take K1): outer arch minus inner arch
const archD = (x0, y0, x1, y1, rad) => (x, y) => {
  const cy = y0 + rad;
  if (y < cy) {
    const cx = x < x0 + rad ? x0 + rad : x > x1 - rad ? x1 - rad : x;
    return Math.min(rad - Math.hypot(x - cx, y - cy), y1 - y);
  }
  return Math.min(x - x0, x1 - x, y1 - y);
};
// open belt between two pulleys: the two tangent runs (pulley arcs are covered by the pulleys)
function beltRuns(c1, r1, c2, r2) {
  const dx = c2.x - c1.x, dy = c2.y - c1.y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, k = (r1 - r2) / d, s = Math.sqrt(1 - k * k);
  return [1, -1].map((sg) => {
    const nx = k * ux - sg * s * uy, ny = k * uy + sg * s * ux;
    return [c1.x + r1 * nx, c1.y + r1 * ny, c2.x + r2 * nx, c2.y + r2 * ny];
  });
}
// tangent from a far point Q to a circle (the rope leaving the drum toward a floor above)
function ropeFrom(c, r, qx, qy, side) {
  const dx = qx - c.x, dy = qy - c.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos(r / d) * side;
  return [c.x + r * Math.cos(a + b), c.y + r * Math.sin(a + b), qx, qy];
}
// a spoked wheel without teeth (drum, pulley): rim, arms, hub
function wheelD(cx, cy, R, rim, arms, rot, hubR) {
  const rimIn = R - rim, aw = Math.max(1.6, R * 0.07);
  return (x, y) => {
    const dx = x - cx, dy = y - cy, rho = Math.hypot(dx, dy);
    if (rho > R + 1) return -1;
    let d = Math.min(R - rho, rho - rimIn);
    d = Math.max(d, hubR - rho);
    if (rho < rimIn + 1) {
      const th = Math.atan2(dy, dx) - rot;
      for (let k = 0; k < arms; k++) {
        const a = th - (k * TAU) / arms, along = rho * Math.cos(a), across = Math.abs(rho * Math.sin(a));
        // arms taper outward (cast-iron arms are thicker at the hub)
        if (along > 0) d = Math.max(d, Math.min(aw * (1.5 - 0.6 * along / rimIn) - across, rimIn + 2 - rho));
      }
    }
    return d;
  };
}

// An iron wheel with a solid 4 px rim, short teeth, three-px arms and a big hub (gearD's mesh convention, so the
// meshing formula holds): reads as a cast wheel, not wire.
function wheelGearD(g, rot) {
  const { x: cx, y: cy, n, m, spokes } = g;
  const rp = (m * n) / 2, rOut = rp + 0.9 * m, rRoot = rp - 1.1 * m, rimIn = rRoot - 5, hubR = Math.max(4, rp * 0.3), sw = 4;
  return (x, y) => {
    const dx = x - cx, dy = y - cy, rho = Math.hypot(dx, dy);
    if (rho > rOut + 1) return -1;
    const th = Math.atan2(dy, dx) - rot;
    const f = (((th * n) / TAU) % 1 + 1) % 1, tooth = clamp01(1.8 - Math.abs(f - 0.5) * 4.4);
    let d = Math.min(rRoot + (rOut - rRoot) * tooth - rho, rho - rimIn);
    d = Math.max(d, hubR - rho);
    if (spokes === 0) d = Math.max(d, rimIn + 1 - rho);
    else if (rho < rimIn + 1) for (let k = 0; k < spokes; k++) {
      const a = th - (k * TAU) / spokes, along = rho * Math.cos(a), across = Math.abs(rho * Math.sin(a));
      if (along > 0) d = Math.max(d, Math.min(sw / 2 - across, rimIn + 2 - rho));
    }
    return d;
  };
}

// mirrored drawing: every coordinate goes through the thumbnail's mirror flag
function mk(F, flags, P) {
  const m = !!P.mirror;
  return (box, d, mat, o) => m
    ? shape(F, flags, [W - box[2], box[1], W - box[0], box[3]], (x, y) => d(W - x, y), (x, y, h, oo, fl) => mat(W - 1 - x, y, h, oo, fl), o)
    : shape(F, flags, box, d, mat, o);
}

// ---- materials ---------------------------------------------------------------------------------------------------------
// K7: rust streaks run down from fixings and top edges (stretched in y), not round blobs.
function iron(x, y, h, o, fl, kind) {
  o.r = kind || 'iron'; o.s = 0.08;
  if (!fl.tex) return;
  const streak = vnoise(x * 0.7, y * 0.045) * 0.75 + vnoise(x * 0.11, y * 0.03) * 0.25;
  o.t = (vnoise(x * 0.3, y * 0.3) - 0.5) * 0.06;
  if (streak > 0.74) { o.t -= 0.1 + (streak - 0.74) * 0.5; o.s = 0.05; } // a darker run of rust and grime below
}
// K6: bolt heads on a regular pitch, each a domed spec dot
function bolts(sh, pts, r = 0.75) {
  for (const [bx, by] of pts) sh([bx - 2, by - 2, bx + 3, by + 3], discD(bx + 0.5, by + 0.5, r), (x, y, h, o) => { o.r = 'iron'; o.s = 0.9; o.t = 0.06; }, { depth: 0.2, bevel: 1.2 });
}

// ---- static layers, cached (the back wall and the front frame don't move) ------------------------------------------
const FIELDS = ['nrm', 'ramp', 'tone', 'glow', 'glowR', 'spec', 'depth'];
// one entry per scene, shot and pass (variants share this render, so the key carries the scene's title)
const CACHE = new Map(); let scratch = null;
function snapAll(F) { const s = {}; for (const f of FIELDS) s[f] = F[f].slice(); return s; }
function restoreAll(F, s) { for (const f of FIELDS) F[f].set(s[f]); }
function captureFront(fn) {
  scratch ??= new Frame(); scratch.clear(); scratch.ramp.fill(-1); fn(scratch);
  const idx = []; for (let i = 0; i < W * H; i++) if (scratch.ramp[i] >= 0) idx.push(i);
  const I = Int32Array.from(idx), s = { I };
  for (const f of FIELDS) { const n = f === 'nrm' ? 3 : 1, a = new scratch[f].constructor(I.length * n); I.forEach((i, k) => { for (let j = 0; j < n; j++) a[k * n + j] = scratch[f][i * n + j]; }); s[f] = a; }
  return s;
}
function applyFront(F, s) {
  const I = s.I;
  for (let k = 0; k < I.length; k++) {
    const i = I[k];
    for (const f of FIELDS) { const n = f === 'nrm' ? 3 : 1; for (let j = 0; j < n; j++) F[f][i * n + j] = s[f][k * n + j]; }
  }
}

// ---- layout per thumbnail ------------------------------------------------------------------------------------------
function layout(P) {
  const floorY = P.floor ?? 150, shaftY = 24;
  const drum = P.drum === 'none' ? null : P.drum === 'small'
    ? { x: 250, y: floorY - 44, R: 38, rim: 6 }
    : P.drum === 'top' ? { x: 150, y: -30, R: 92, rim: 9 } : { x: 262, y: floorY - 42, R: 66, rim: 9 };
  const mx0 = P.mvx ?? 40, mv = P.movement === false ? null : { x0: mx0, x1: mx0 + 74, y0: 46, y1: floorY };
  return { floorY, shaftY, drum, mv };
}

// The one drive (take K10): drum angle -> rope speed -> line shaft -> belt -> gear train, all from one clock.
function drive(t, Lo, P) {
  const wd = P.motionOff ? 0 : 0.11; // drum rad/s (about one turn a minute)
  const R = Lo.drum ? Lo.drum.R : 40, v = wd * R; // rope speed, px/s
  const rLs = 7, wLs = v / rLs; // line-shaft pulley the rope turns
  const rBeltA = 6, vBelt = wLs * rBeltA; // line-shaft pulley for the movement belt
  const rBeltB = 9, wC = vBelt / rBeltB; // pulley on the movement's top arbor
  return { aD: wd * t, v, aLs: wLs * t, vBelt, aC: wC * t, rLs, rBeltA, rBeltB };
}

// Flat faces sit at a ramp step's centre, so they don't stipple (the libraries scene's flatten, copied in here).
// The warm ramp is chosen here, haze is baked in, and each pixel is pulled 80% of the way to its step.
function flatten(F, flags) {
  const len = [], warm = [];
  // in the props pass the engine swaps in '<name>~s2' or scales by this.s2[name] (SCENES.md, S2); step centres follow it
  const sc2 = [], len2 = [];
  for (const [nm, id] of Object.entries(RID)) {
    len[id] = this.ramps[nm].length - 1; warm[id] = RID[nm + '~w'] ?? -1;
    const own = this.ramps[nm + '~s2'], base = nm.replace(/~(w|s2)$/, '');
    sc2[id] = own || nm.endsWith('~s2') ? 1 : (this.s2?.[nm] ?? this.s2?.[base] ?? this.s2?.default ?? S2_DIM);
    len2[id] = own ? own.length - 1 : len[id];
  }
  const HZ = 0.2, HA = 0.3, PULL = 0.8;
  for (let i = 0; i < W * H; i++) {
    if (F.glow[i] > 0.06) continue;
    let rid = F.ramp[i];
    if (F.warm[i] > 0.45 && F.I[i] > 0.3 && warm[rid] >= 0) rid = warm[rid];
    F.ramp[i] = rid; F.warm[i] = 0;
    let pos = Math.min(1, F.I[i] * 0.9 + F.tone[i]);
    pos += (HZ - pos) * F.depth[i] * HA;
    const s2 = flags.s2 ? sc2[rid] : 1, n = flags.s2 ? len2[rid] : len[rid]; if (!n) continue;
    const v = pos * s2 * n, q = Math.round(v), tgt = q + (v - q) * (1 - PULL);
    F.I[i] = (tgt / n / s2 - F.tone[i]) / 0.9;
  }
}

// ---- the firebox -------------------------------------------------------------------------------------------------------
// A boiler-front plate set into the wall (Hine's riveted plate, r4): rounded corners, a rivet border on a 6 px pitch, the
// fire-door mouth with a lip, the door swung open on its left hinge, an ash-pit slot under the grate. Sizes per version.
const rrectD = (x0, y0, x1, y1, r) => (x, y) => {
  const cx = Math.max(x0 + r, Math.min(x1 - r, x)), cy = Math.max(y0 + r, Math.min(y1 - r, y));
  const corner = (x < x0 + r || x > x1 - r) && (y < y0 + r || y > y1 - r);
  return corner ? r - Math.hypot(x - cx, y - cy) : Math.min(x - x0, x1 - x, y - y0, y1 - y);
};
function boxGeom(fx, fy, s) {
  // s: half-width and height of the plate, the mouth's half-width, top and bottom
  return { fx, fy, plate: [fx - s.pw, fy - s.ph, fx + s.pw, fy], mouth: [fx - s.mw, fy - s.mt, fx + s.mw, fy - s.mb], r: s.r };
}
// the plate's pixels outside the mouth and its lip: their face can't see the fire behind them, so post() takes most
// of the fire's light off them (the engine's point light sits in front of the wall)
const SHADE = new Map();
function plateShade(B, mir) {
  const k = B.plate.join() + B.mouth.join() + mir;
  if (SHADE.has(k)) return SHADE.get(k);
  const [px0, py0, px1, py1] = B.plate, [mx0, my0, mx1, my1] = B.mouth, lip = mouthD(B, 0.5), plate = rrectD(px0, py0, px1, py1 + 2, 4), out = [];
  for (let y = py0; y < py1; y++) for (let x = px0; x < px1; x++) if (plate(x + 0.5, y + 0.5) > 0 && lip(x + 0.5, y + 0.5) <= 0) out.push(y * W + (mir ? W - 1 - x : x));
  const a = Int32Array.from(out); SHADE.set(k, a); return a;
}
// the mouth is round-topped (a firedoor, not a screen): grow g widens it into its lip
const mouthD = (B, g = 0) => { const [x0, y0, x1, y1] = B.mouth; return archD(x0 - g, y0 - g, x1 + g, y1 + g, (x1 - x0) / 2 + g); };
const inMouth = (B) => { const d = mouthD(B); return (x, y) => d(x + 0.5, y + 0.5) > 0; };
function firePlate(sh, B) {
  const [px0, py0, px1, py1] = B.plate, [mx0, my0, mx1, my1] = B.mouth;
  const plate = rrectD(px0, py0, px1, py1 + 2, 4), mouth = mouthD(B, 2);
  // the plate faces the room, not the fire behind it: dark, lit only along its bevels
  sh([px0, py0, px1, py1], (x, y) => Math.min(plate(x, y), -mouth(x, y)), (x, y, h, o, fl) => { iron(x, y, h, o, fl, fl.light ? 'dark' : 'iron'); o.t -= fl.light ? 0.28 : 0.225; }, { depth: 0.8, bevel: 2 });
  // the mouth's cast lip, a ring standing proud of the plate
  const lipO = mouthD(B, 2), lipI = mouthD(B);
  sh([mx0 - 3, my0 - 3, mx1 + 3, my1 + 3], (x, y) => Math.min(lipO(x, y), -lipI(x, y)), (x, y, h, o, fl) => { iron(x, y, h, o, fl); o.t += 0.06; o.s = 0.2; }, { depth: 0.79, bevel: 1.4 });
  // rivets on a pitch around the border (K6)
  const pts = [];
  for (let x = px0 + 3; x <= px1 - 3; x += 6) pts.push([x, py0 + 2]);
  for (let y = py0 + 8; y <= py1 - 4; y += 6) pts.push([px0 + 2, y], [px1 - 3, y]);
  bolts(sh, pts);
  // the ash-pit slot under the grate: a dark gap with a dull glow of fallen ash
  sh([mx0 + 2, py1 - 4, mx1 - 2, py1 - 1], rectD(mx0 + 3, py1 - 3.5, mx1 - 3, py1 - 1), (x, y, h, o) => { o.r = 'dark'; o.gr = 'fire'; o.g = 0.12 + hash2(x, 41) * 0.12; }, { depth: 0.81, bevel: 0.6 });
  // the door, swung open toward the viewer on its left hinge: seen nearly edge-on, a narrow plate with a latch
  const dx0 = px0 + 1, dx1 = mx0 - 1;
  sh([dx0, my0 - 3, dx1 + 1, my1 + 3], (x, y) => Math.min(rectD(dx0, my0 - 2 + (x - dx0) * 0.4, dx1, my1 + 2 - (x - dx0) * 0.4)(x, y)), (x, y, h, o, fl) => { iron(x, y, h, o, fl, 'dark'); o.t += 0.15; }, { depth: 0.7, bevel: 1.2 });
  bolts(sh, [[dx0 + 1, Math.round((my0 + my1) / 2)]], 0.9);
}
// The banked fire (version a): a bed of coal lumps glowing hottest in the gaps, low tongues lifted by slow noise.
function coalBed(B, x, y, top) {
  // lumps: a jittered 4 px grid; brightness by distance to the lump's own centre, gaps between lumps glow hottest
  const gx = Math.floor(x / 4), gy = Math.floor(y / 3);
  let d1 = 9, d2 = 9, id = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cx = (gx + i) * 4 + hash2(gx + i, gy + j) * 4, cy = (gy + j) * 3 + hash2(gx + i + 7, gy + j) * 3, d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.2);
    if (d < d1) { d2 = d1; d1 = d; id = hash2(gx + i, gy + j + 3); } else if (d < d2) d2 = d;
  }
  const gap = clamp01(1 - (d2 - d1) * 0.8), deep = clamp01((y - top) / 6);
  return clamp01(0.08 + gap ** 1.5 * 0.85 + deep * 0.12 - id * 0.1);
}
const FIRE_BANKED = {
  fxEmbers: true,
  notes(box, ex) { const [x0, y0, x1, y1] = ex.box.plate; box('K15', x0, y0, x1 - x0, y1 - y0, 'firedoor in a riveted plate'); },
  box: (fx, fy) => boxGeom(fx, fy, { pw: 15, ph: 27, mw: 10, mt: 21, mb: 5, r: 5 }),
  frame(F, flags, P, t, Lo, sh) {
    const B = this.box(P.fire ?? 70, Lo.floorY), [mx0, my0, mx1, my1] = B.mouth, bed = my1 - 6, inM = inMouth(B), mir = !!P.mirror;
    for (let y = my0; y < my1; y++) for (let x = mx0; x < mx1; x++) {
      if (!inM(x, y)) continue;
      const X = mir ? W - 1 - x : x, i = y * W + X;
      let g;
      if (y >= bed) g = 0.25 + 0.75 * coalBed(B, x, y, bed) * (0.95 + 0.05 * Math.sin(t * 0.7 + x * 0.3));
      else {
        // the firebrick crown, dim red, lit by the bed below it; low tongues rise off the bed and fade with height
        const hb = (bed - y) / (bed - my0), joint = ((Math.floor(y / 3) % 2 ? x + 2 : x) % 6 === 0) || y % 3 === 0;
        // tongues: noise stretched upright (narrow in x, long in y) and drifting up, thresholded so they stand apart
        const tongue = flags.tex ? clamp01((fbm(x * 0.5, (y + t * 4) * 0.11) - 0.42) * 4 - hb * 1.0) : 0;
        // the crown is sooted black; only the firebrick just above the bed catches its glow
        if (tongue < 0.25 && (joint || hb > 0.4 + hash2(x, 5) * 0.15)) { F.ramp[i] = RID.dark; F.glow[i] = 1; F.glowR[i] = RID.soot; continue; }
        g = Math.max(0.2, tongue * 0.85);
      }
      F.ramp[i] = RID.dark; F.glow[i] = g; F.glowR[i] = RID.fire; F.depth[i] = 0.8; F.tone[i] = 0;
    }
    return { box: B, shade: plateShade(B, mir), lightScale: 1 + 0.05 * Math.sin(t * 0.8) + 0.03 * Math.sin(t * 1.9 + 1) };
  },
};

// Meshing (kernel.ts's formula, same tooth convention as gearD): the driven gear's angle from the driver's.
const meshA = (a1, n1, n2, phi) => phi + Math.PI + (Math.PI - n1 * (a1 - phi)) / n2;

SCENES['kernel/a'] = {
  title: 'Kernel: the rope-drive engine room',
  name: 'Engine room',
  card: 'The engine room under everything: a crank turns a rope drum in a brick vault and its ropes climb through the ceiling to drive every floor above, while a line shaft turns a clock-like train of gears in an iron frame. Cast iron, brick, rope and oil, lit from below by a banked firebox and by one hanging lamp; the main motion is the drive itself (crank, drum, ropes, belt, gears, governor), with embers in the draught and dust in the lamplight.',
  layer: 'kernel',
  mode: 'cga16',
  fire: FIRE_BANKED,
  // what the variants (a2, a3) reuse instead of copying
  lib: { segD, archD, rrectD, boxGeom, inMouth, firePlate, plateShade, iron, bolts, mk, coalBed, FIRE_BANKED },
  ramps: {
    wall: ['#000000', '#000000', '#555555'],
    'wall~w': ['#000000', '#000000', '#aa0000', '#aa0000', '#aa5500'],
    mortar: ['#000000'],
    iron: ['#000000', '#555555', '#555555', '#aaaaaa'],
    'iron~w': ['#000000', '#aa0000', '#aa5500', '#aa5500', '#aaaaaa'],
    dark: ['#000000', '#000000', '#555555'],
    'dark~w': ['#000000', '#aa0000', '#aa5500'],
    rope: ['#000000', '#555555', '#aaaaaa'],
    'rope~w': ['#000000', '#aa5500', '#aa5500'],
    belt: ['#000000', '#555555'],
    'belt~w': ['#000000', '#aa0000', '#aa5500'],
    brass: ['#000000', '#555555', '#aa5500', '#aa5500'],
    'brass~w': ['#000000', '#aa5500', '#aa5500', '#aaaaaa'],
    floor: ['#000000', '#555555'],
    'floor~w': ['#000000', '#000000', '#aa0000', '#aa0000', '#aa5500'],
    // the fire's heat (K4, K15): dark red where it is cool, brown, light grey only at the hottest coals; no yellow
    fire: ['#000000', '#aa0000', '#aa0000', '#aa5500', '#aa5500', '#aaaaaa'],
    'fire~s2': ['#000000', '#aa0000', '#aa0000', '#aa5500'],
    soot: ['#000000', '#000000'],
    lamp: ['#000000', '#aa5500', '#aaaaaa'],
    // S2, behind the props: the warm ramps lose their red low steps, so lit iron is grey and brown, not outlined in red,
    // and the fire's pool keeps red only at its hottest
    'wall~w~s2': ['#000000', '#000000', '#000000', '#000000', '#000000', '#aa0000', '#aa0000'],
    'floor~w~s2': ['#000000', '#000000', '#000000', '#555555', '#555555'],
    'iron~w~s2': ['#000000', '#000000', '#555555', '#555555', '#aa5500'],
    'dark~w~s2': ['#000000', '#000000', '#555555'],
    'belt~w~s2': ['#000000', '#000000', '#555555'],
    wheel: ['#000000', '#555555', '#555555', '#aaaaaa'],
    'wheel~w': ['#000000', '#aa0000', '#aa5500', '#aa5500', '#aa5500'],
    'wheel~w~s2': ['#000000', '#000000', '#555555', '#555555', '#aa5500'],
    steel: ['#000000', '#555555', '#aaaaaa', '#aaaaaa'],
    'steel~w': ['#000000', '#aa5500', '#aaaaaa', '#aaaaaa'],
  },
  // S2: behind the props the fire's red pool on brick and floor drops to a few red joints; iron keeps the default
  s2: { default: S2_DIM },
  takes: [
    { id: 'K1', name: 'Movement in a frame', area: 'form', refs: ['r1'],
      seen: 'The Weule tower-clock wheels hang inside a cast frame shaped like a round-topped arch on feet; its bars are about 5% of the frame height; the wheels are brass, thin-rimmed, five or six thin spokes, each arbor in a bolted bushing.',
      rule: 'A gear train reads as a machine, not a symbol, when the frame holding it is the bigger silhouette and every wheel sits on a visible bushing.',
      apply: 'The movement: a 74 × 104 px round-topped frame with 5 px bars, feet and a bolt every 12 px, drawn in front of three wheels on brass bushings (upper wheel, great wheel, pinion).' },
    { id: 'K2', name: 'The wheel bigger than the room', area: 'form', refs: ['r7'],
      seen: "Piranesi's Giant Wheel fills the top half of the plate and leaves it on both sides; only its rim and a few spokes show, over dark heavy masonry.",
      rule: 'Scale comes from the crop: a wheel whose centre is in frame but whose rim leaves it reads larger than the room.',
      apply: 'The rope drum: radius 66 px, cut by the right edge and the floor, on a solid cast pedestal. Thumbnails test it against a small whole drum (#5) and an overhead arc (#4).' },
    { id: 'K3', name: 'Power leaves through the ceiling', area: 'form', refs: ['r2', 'r3'],
      seen: 'In both HAER shops a line shaft runs under the ceiling on drop hangers with pulleys of several sizes; belts fall at angles to the machines or rise to the floor above (r3, top right).',
      rule: "'In charge of everything above' made literal: the room's power is seen leaving upward.",
      apply: 'Three ropes, each in its own groove (offset 5 px for a slight side view), wrap the drum and rise through the girder; a fourth turns a line-shaft pulley; the line shaft hangs on four drop hangers and belts down to the movement.' },
    { id: 'K4', name: 'One low fire, the room falls away', area: 'light', refs: ['r5'],
      seen: "Wright's forge: 85% of pixels sit below quarter value; the brightest cell is low centre (1.0), the top row is 0.09–0.19 of it; only surfaces facing the bar are lit, the figures in front are dark against it.",
      rule: 'One low warm source near the frame edge; light falls off upward so the top third sits near black; whatever stands near the source gets a warm rim, not a lit face.',
      apply: 'A firebox at the lower left whose coal bed is the brightest thing (a light-grey core): one warm point light (z 16, radius 340) pools red over the brick and floor, puts brown on the wheels, frame, ropes and the drum’s fire-facing rim; light scales from 0.5 at the top to 1.05 at the floor, so the far right falls to black.' },
    { id: 'K5', name: 'Haze keeps the far wall legible', area: 'light', refs: ['r6'],
      seen: "Menzel's hall is lighter and flatter high up (cells 0.83–0.97 at the top, 0.53–0.65 at the floor): smoke lifts the far hall to a dim mid-tone and the machinery reads as darker shapes in front of it.",
      rule: 'The far plane keeps a visible texture, so the iron stands in front of something instead of floating on black.',
      apply: "The masonry's joint lips stay dimly grey through a haze toward 0.22 at depth 0.95; the iron reads as solid grey masses in front of the coursed wall." },
    { id: 'K6', name: 'Fixings on a pitch', area: 'texture', refs: ['r4'],
      seen: "Hine's flange ring carries about two dozen domed bolt heads at an even pitch, each with one bright spot on its upper side; the plate between is mid-grey and pitted.",
      rule: 'Iron reads as built, cast and bolted, when fixings repeat on a regular pitch, each a single highlight.',
      apply: 'Rivets every 7 px along the girder, bolts every 12 px up the frame, at both ends of each drum arm and on the pedestal: one domed pixel each (the reviewer read 2 px crosses as a ruler).' },
    { id: 'K7', name: 'Rust runs down', area: 'texture', refs: ['r9', 'r10'],
      seen: 'On the streaked steel, rust is long vertical runs from edges and fixings, not round spots; the fully rusted plate is mottled at a coarse scale.',
      rule: 'Wear on iron is sparse streaks stretched about 15:1 in y, shown as a darkening; in CGA a red streak reads as blood, so rust is a value, not a hue.',
      apply: 'iron(): noise stretched in y (0.7 × 0.045); above 0.74 the tone drops 0.1–0.23. A pass with red rust looked like dripping blood and was dropped.' },
    { id: 'K8', name: "Wright's palette, snapped to CGA", area: 'palette', refs: ['r5'],
      seen: 'k-means on An Iron Forge: near-black 52%, very dark red-brown 35%, mid brown 10%, nothing light.',
      rule: "The kernel's warmth comes only from the fire: black and dark grey where it doesn't reach, CGA red for the lit brick and floor (Wright's dark red-brown), brown on lit iron edges, light grey only at the coal bed; no yellow, no white.",
      apply: 'Warm ramps (name~w) switch in where the fire dominates; flat faces are pulled to ramp step centres (flatten, from the libraries scene) so they sit as solid colour, not stipple.' },
    { id: 'K9', name: 'Backdrop in one family, play on top', area: 'palette', refs: ['r8'],
      seen: 'In the industrial parallax preview the scaffolding backdrop is one dark green family in three values; the play on top is light grey, red and yellow and reads at once.',
      rule: 'A backdrop holds one hue family in two or three values so any prop colour reads on it.',
      apply: 'Black, dark grey and, near the fire, red and brown; light grey only on a few rims and rivet tops; checked with the real props on top.' },
    { id: 'K10', name: 'One drive, everything geared to it', area: 'motion', refs: ['r2', 'r3', 'r1'],
      seen: 'In the line-shaft shops every belt and pulley turns off one shaft, and the only motion a belt shows is its laced joint passing; a clock train turns at rates fixed by its tooth counts.',
      rule: 'One clock drives the room: drum angle sets rope speed, rope sets line shaft, belt sets the upper wheel, tooth counts set the rest; nothing moves on its own timer, nothing blinks.',
      apply: 'drive(): drum 0.11 rad/s (a turn a minute); rope lay notches climb at ω·R; line-shaft pulley ω = v / 7; belt lacing travels at belt speed; wheels mesh by kernel.ts’s formula (18 → 26 → 10 teeth).' },
    { id: 'K11', name: 'The crank at the hub', area: 'form', refs: ['r12'],
      seen: 'In the Mesta-Corliss engine room the flywheel rim is about a tenth of its radius thick and its six arms are broad and tapered; at the hub a crank disc carries the connecting rod off to the crosshead and cylinder.',
      rule: 'A drum turns because something drives it: show the crank and rod at the hub, and give the wheel the weight of cast iron, not wire.',
      apply: 'Drum rim 9 px and arms about 0.07 R wide, tapering outward; a crank disc on the hub whose pin carries a connecting rod out past the right edge, its far end sliding in a guide.' },
    { id: 'K12', name: 'The governor keeps time', area: 'motion', refs: ['r11'],
      seen: 'The flyball governor on the HAER engine: two balls on hinged arms off a vertical spindle, a collar below, a pulley and belt drive beside it.',
      rule: 'Secondary motion is geared too: the governor spins off the same drive, its balls swinging out and in as they pass in front of and behind the spindle.',
      apply: 'A governor on a column in front of the drum’s lower left: spindle turning at 6× the drum, two balls on arms whose projected x follows cos(ωt), the far ball drawn behind the spindle.' },
    { id: 'K13', name: 'A second small lamp', area: 'light', refs: ['r6'],
      seen: 'Menzel’s mill is lit by the furnaces low down and by small hanging lamps further back, each a local pool in the smoke.',
      rule: 'A second, much smaller warm source makes the far half of the room a place instead of black, while the fire stays the brightest thing.',
      apply: 'A lamp hung on a chain from the girder over the drum: a warm point (radius 120) that lights the brick behind the drum red, so the arms read as silhouettes; it sways about 1 px in the draught.' },
    { id: 'K15', name: 'The firedoor in a riveted plate', area: 'form', refs: ['r4', 'r5'],
      seen: "Hine's boiler front is a dark plate edged with domed rivets at an even pitch around a round opening with a raised lip; in Wright the one bright thing is framed by dark masses that do not take its light.",
      rule: 'The fire reads as a firebox, not a glowing dome, when its mouth is cut out of a dark riveted plate: the plate faces the room, so the fire behind it cannot light its face.',
      apply: 'firePlate(): a rounded plate set in the wall with rivets on a 6 px pitch, a cast lip around a 20 × 16 mouth, the door open on its left hinge, an ash-pit slot below; post() takes the fire’s light off the plate’s face. Inside: a sooted crown, firebrick just above the bed, a bed of lumps glowing hottest in the gaps, low tongues lifted by slow noise.' },
    { id: 'K14', name: 'Embers in the draught', area: 'motion', refs: ['r5', 'r6'],
      seen: 'Wright and Menzel both show the heat as something moving above the source: a haze over the bar, sparks flung off the bloom.',
      rule: 'The fire is alive without blinking: embers rise slowly from the firebox and fade; dust drifts in the lamplight.',
      apply: 'On the 2× effects layer: about ten embers lift from the firebox mouth and drift right, brown then red then gone; a few dust motes turn slowly in the lamp’s light. The firelight breathes by about 5% over several seconds.' },
  ],
  thumbs: [
    { label: 'fire at the left edge, drum cut by the right edge', drum: 'big', fire: 20, floor: 150 },
    { label: 'fire behind the drum', drum: 'big', fire: 224, floor: 150 },
    { label: 'small whole drum, more room', drum: 'small', fire: 20, floor: 150 },
    { label: 'no drum: the shafting and the movement', drum: 'none', fire: 20, floor: 150 },
    { label: 'the drum alone, fire under the shaft', drum: 'big', movement: false, fire: 60, floor: 150 },
  ],
  pick: 0,
  pickWhy: "Agent's pick: the drum cut by the right edge gives the scale (K2), the fire at the far left is one low source the room falls away from (K4), and between the two columns the cursor lane holds only wall, shaft and floor.",
  landed: {
    K1: 'yes: a round-topped frame on feet with bolts holds three wheels on brass bushings; the wheels now have solid 4 px rims, big hubs and 3 px arms, lit brown on the fire side and dark on the inner edge.',
    K2: 'yes: the drum, cut by the right edge and the floor, is the biggest thing in the room; #5 (small whole drum) reads as a prop beside it. The pedestal is a dark mass with lit edges, weaker than the drum.',
    K3: 'partly: three 3 px ropes (heavier this round) rise through the girder and a fourth turns the line shaft; they now read as rope, with lay notches climbing; the drum face still shows almost no grooves. Next: grooves cut in the rim where each rope wraps.',
    K4: 'yes: one low fire, its coal bed the brightest thing (brown with light-grey gaps); its pool turns the brick and floor red and puts brown on the wheels, frame, ropes and the drum’s left rim; the top falls to black. In the game the brick keeps a small red pool around the firebox. The lamp (K13) lights the right half.',
    K15: 'partly: the firebox is now a round-topped firedoor with a light lip in a dark-grey riveted plate; inside, a sooted crown, a band of firebrick and a bed of lumps with bright gaps. It replaces the glowing dome of the last round (read as a loaf), but the reviewer still read the plate as a screen at a glance, and at 20 × 16 the banked fire is quieter than the lit brick. Next: a2’s bigger mouth, or vent holes and a lit slit under a closed door.',
    K5: 'partly: the iron now stands in front of lit brick on both sides (the fire’s pool on the left, the lamp’s on the right), but between and above the pools the wall is black as in Wright, not hazy as in Menzel.',
    K6: 'yes: single-pixel rivets on the girder, frame and drum arms; subtle at ×3.',
    K7: 'partly: rust is a darkening in vertical streaks; with flatten it shows as darker runs on the frame and columns only here and there; it does not read as rust at this size.',
    K8: 'yes: black 61%, dark grey 16%, red 12% (lit brick and floor), brown 8% (lit iron edges), light grey 2% (coal bed, mantle, polished rod), no yellow or white (measured on v3). Flat faces are solid steps, without stipple.',
    K9: 'yes: in the in-game pass (engine-dimmed) every prop reads above the backdrop, including the props over the brick pool; the dimmed fire mouth is not loud there.',
    K11: 'yes: a dark crank disc at the hub, a polished rod to a crosshead guide running off the right edge; it swings with the drum, so the drum reads as driven. The drum’s arms are now broad cast iron (0.07 R), not wire.',
    K12: 'yes: a small governor on a column in front of the drum’s lower left; its brass balls swing out and pass behind the steel spindle at 6× the drum’s rate; it reads at ×3 as a governor, small at ×1.',
    K13: 'yes: a hanging lamp over the drum lights the brick behind it red, so the drum’s arms read as dark silhouettes and the right half is no longer empty black (still 62% black, as K4 wants); it sways about a pixel.',
    K14: 'partly: embers lift and fade above the firebox and dust turns in the lamp’s light, and the firelight breathes slowly; the embers are single pixels on the 2× layer and read only at full size. The breathing flips a few step-edge pixels (brick top edge, the line shaft in the lane) every few seconds.',
    K10: 'yes: one clock drives the drum, the ropes’ lay notches, the line-shaft pulleys, the belt’s lacing and three meshing wheels; the motion shots show only the drive changing; nothing in the lane moves.',
  },


  render(F, flags, P, t) {
    const Lo = layout(P), { floorY, shaftY, drum, mv } = Lo;
    const D = drive(flags.motion ? t : 0, Lo, P);
    const key = this.title + JSON.stringify(P) + flags.light + flags.tex;
    const fire = this.fire;
    const sh = mk(F, flags, P);
    const fireX = P.fire ?? 70;

    // pulley positions on the line shaft and the movement's gears (needed by both static and moving parts)
    const lsRope = drum ? { x: drum.x - drum.R + 18, y: shaftY } : { x: 230, y: shaftY };
    const lsBelt = { x: (mv ? mv.x0 : 14) + 34, y: shaftY };
    let gears = null;
    if (mv) {
      const m = 2.05, gA = { x: mv.x0 + 36, y: floorY - 33, n: 26, m, spokes: 6 };
      // the great wheel A low, an upper wheel C above it (driven by the belt), a brass pinion B off A's right side
      const rA = (m * gA.n) / 2, rB = (m * 10) / 2, rC = (m * 18) / 2, pAB = -0.42, pAC = -1.9;
      const gB = { x: gA.x + Math.cos(pAB) * (rA + rB), y: gA.y + Math.sin(pAB) * (rA + rB), n: 10, m, spokes: 0 };
      const gC = { x: gA.x + Math.cos(pAC) * (rA + rC), y: gA.y + Math.sin(pAC) * (rA + rC), n: 18, m, spokes: 5 };
      gears = { gA, gB, gC, pAB, pAC };
    }

    let cached = CACHE.get(key);
    if (!cached) {
      // ---- back: vault wall, piers, ceiling joists, firebox, line shaft and hangers
      F.clear();
      sh([0, 0, W, H], () => 99, (x, y, h, o) => { o.r = 'mortar'; }, { depth: 1 });
      // brick (Wright's wall): 12 x 5 running bond. Joints are drawn sparsely: every head joint, the bed joints only where
      // the mortar is not worn smooth, so the wall reads as staggered brick, not a grid.
      sh([0, 10, W, floorY], () => 9, (x, y, h, o, fl) => {
        const row = Math.floor(y / 5), off = (row % 2) * 6, bx = (((x + off) % 12) + 12) % 12, by = ((y % 5) + 5) % 5, id = Math.floor((x + off) / 12);
        const worn = vnoise(x * 0.09, row * 0.7) < 0.45;
        const joint = bx === 0 || (by === 0 && !worn);
        o.r = joint ? 'mortar' : 'wall';
        o.t = (by === 1 && !worn ? 0.08 : 0) + (hash2(id, row) - 0.5) * 0.16 + (fl.tex ? (fbm(x * 0.05, y * 0.05) - 0.5) * 0.1 : 0);
      }, { depth: 0.95, bevel: 0.5, relief: 0 });
      // relieving arches over the bays (brick vault): darker recesses where the wall steps back
      for (const ax of []) {
        sh([ax - 34, 30, ax + 34, floorY], (x, y) => { const cy = 66; return y < cy ? 30 - Math.hypot(x - ax, y - cy) : Math.min(x - ax + 30, ax + 30 - x); },
          (x, y, h, o, fl) => { const row = Math.floor(y / 5), bx = (((x + (row % 2) * 6) % 12) + 12) % 12; o.r = bx === 0 ? 'mortar' : 'wall'; o.t = -0.12 + (fl.tex ? (fbm(x * 0.05 + 9, y * 0.05) - 0.5) * 0.1 : 0); }, { depth: 1, bevel: 2.5, relief: -1 });
      }
      // firebox (take K4, K15): the riveted front plate set in the wall, its fire door swung open; the fire inside is
      // drawn per frame by this.fire.frame
      (fire.plate ?? firePlate)(sh, fire.box(fireX, floorY), Lo);
      // ceiling: a riveted plate girder (r4's bolt rows) with its lower flange; the ropes pass up through a slot
      sh([0, 0, W, 12], rectD(-1, 1, W + 1, 11), (x, y, h, o, fl) => iron(x, y, h, o, fl, 'dark'), { depth: 0.5, bevel: 1.6 });
      sh([0, 8, W, 13], rectD(-1, 9, W + 1, 12), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.49, bevel: 1.2 });
      { const pts = []; for (let rx = 3; rx < W; rx += 7) pts.push([rx, 4]); bolts(sh, pts); }
      for (let sx = 6; sx < W; sx += 42) sh([sx - 1, 1, sx + 2, 12], rectD(sx - 0.5, 1, sx + 1.5, 11), (x, y, h, o) => { o.r = 'iron'; o.t = -0.05; }, { depth: 0.48, bevel: 1 });
      // cast-iron columns (r2) flanking the cursor lane, with a capital and a brace arch to the ceiling
      for (const cx of [122, 176]) {
        sh([cx - 5, 8, cx + 5, floorY], rectD(cx - 3, 10, cx + 3, floorY), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.6, bevel: 2.2 });
        sh([cx - 7, 9, cx + 7, 16], rectD(cx - 6, 10, cx + 6, 15), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.58, bevel: 1.5 });
        sh([cx - 7, floorY - 6, cx + 7, floorY], rectD(cx - 6, floorY - 5, cx + 6, floorY), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.58, bevel: 1.5 });
      }
      // line shaft on drop hangers (r2, r3)
      for (const hx of [24, 96, 204, 276]) {
        sh([hx - 5, 8, hx + 5, shaftY + 5], (x, y) => Math.max(segD(hx - 3, 10, hx, shaftY, 1.4)(x, y), segD(hx + 3, 10, hx, shaftY, 1.4)(x, y), discD(hx, shaftY, 3.4)(x, y)),
          (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.5, bevel: 1.4 });
      }
      sh([0, shaftY - 2, W, shaftY + 3], rectD(-1, shaftY - 1.5, W + 1, shaftY + 1.5), (x, y, h, o) => { o.r = 'iron'; o.s = 0.7; }, { depth: 0.48, bevel: 1.5 });
      const cacheBack = snapAll(F);

      // ---- front: the movement's frame (in front of its gears), the floor, the pit edge
      const cacheFront = captureFront((G) => {
        const s2 = mk(G, flags, P);
        if (mv) {
          // the movement's cast frame (r1): rounded-top arch, a cross bar at the arbors, bushings, feet
          const fr = archD(mv.x0, mv.y0, mv.x1, mv.y1, 16), inner = archD(mv.x0 + 5, mv.y0 + 5, mv.x1 - 5, mv.y1 + 9, 11);
          s2([mv.x0, mv.y0, mv.x1, mv.y1], (x, y) => Math.min(fr(x, y), -inner(x, y)), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.25, bevel: 2.2 });
          s2([mv.x0 - 4, mv.y1 - 6, mv.x1 + 4, mv.y1], rectD(mv.x0 - 3, mv.y1 - 5, mv.x1 + 3, mv.y1), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.24, bevel: 1.6 });
          const pts = [];
          for (let y = mv.y0 + 22; y < mv.y1 - 8; y += 12) pts.push([mv.x0 + 2, y], [mv.x1 - 3, y]);
          bolts(s2, pts);
          for (const g of [gears.gA, gears.gB, gears.gC]) s2([g.x - 5, g.y - 5, g.x + 5, g.y + 5], discD(g.x, g.y, 3.4), (x, y, h, o) => { o.r = 'brass'; o.s = 0.5; o.t = 0.05; }, { depth: 0.22, bevel: 1.8 });
        }
        // floor: chequer plates over the drum pit (the drum runs down into it)
        s2([0, floorY, W, H], (x, y) => y - floorY + 0.5, (x, y, h, o, fl) => {
          const px = ((x % 24) + 24) % 24, py = y - floorY;
          o.r = 'floor'; o.s = 0; o.t = -0.52 - py * 0.02 - (px === 0 || py === 10 ? 0.3 : 0);
          if (fl.tex) o.t += ((x % 4 === 0 && (y + (x % 8 ? 2 : 0)) % 4 === 0) ? 0.26 : 0) + (fbm(x * 0.06, y * 0.2) - 0.5) * 0.08; // chequer-plate studs
        }, { depth: 0.15, bevel: 1 });
        if (drum) {
          // the drum's bearing pedestal: a cast A-frame from the floor to the hub
          const px0 = drum.x, py0 = drum.y;
          // a solid cast pedestal (a plummer block on a tapered column), narrow at the bearing, wide on the floor
          const ped = (x, y) => { const u = clamp01((y - py0) / (floorY - py0)), hw = 7 + u * u * 12; return Math.min(hw - Math.abs(x - px0), y - py0 + 4, floorY - y); };
          s2([px0 - 20, py0 - 5, px0 + 20, floorY], ped, (x, y, h, o, fl) => { iron(x, y, h, o, fl); o.t -= fl.light ? 0.3 : 0.225; }, { depth: 0.2, bevel: 2.4 });
          s2([px0 - 23, floorY - 5, px0 + 23, floorY], rectD(px0 - 22, floorY - 4, px0 + 22, floorY), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.19, bevel: 1.5 });
          bolts(s2, [[px0 - 18, floorY - 3], [px0 + 17, floorY - 3], [px0 - 5, py0 + 7], [px0 + 4, py0 + 7]]);
          s2([px0 - 7, py0 - 7, px0 + 7, py0 + 7], discD(px0, py0, 5.5), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.19, bevel: 2 });
          s2([px0 - 4, py0 - 4, px0 + 4, py0 + 4], discD(px0, py0, 2.6), (x, y, h, o) => { o.r = 'brass'; o.s = 0.8; }, { depth: 0.18, bevel: 1.5 });
        }
        s2([0, floorY - 1, W, floorY + 2], rectD(-1, floorY - 1, W + 1, floorY + 1.5), (x, y, h, o, fl) => { iron(x, y, h, o, fl); o.s = 0; }, { depth: 0.14, bevel: 1 });
      });
      cached = { back: cacheBack, front: cacheFront };
      if (CACHE.size > 6) CACHE.delete(CACHE.keys().next().value);
      CACHE.set(key, cached);
    }
    restoreAll(F, cached.back);
    // the fire inside the firebox's mouth changes every frame (the banked fire here, the fluid fire in a2)
    const fireEx = fire.frame(F, flags, P, flags.motion ? t : 0, Lo, sh);

    // ---- moving: the drive
    if (drum) {
      // the ropes first, behind the drum's front face (take K3). Each rope runs in its own groove across the drum's width;
      // the room is seen a little from the left, so groove k sits k*5 px left and its rope wraps that ring and rises
      // straight up through the ceiling to a floor above.
      const ropes = [];
      for (const k of [1, 2, 3]) {
        const gx = drum.x - k * 5, rr = drum.R - 2, rx = gx - rr;
        ropes.push([rx, drum.y, rx, -2]);
        // the wrap: the rope's arc on its groove ring, from the left point down toward the floor, where it disappears
        sh([gx - rr - 2, drum.y - 1, gx, Math.min(floorY, drum.y + rr)], (x, y) => {
          const a = Math.atan2(y - drum.y, x - gx); if (a < Math.PI * 0.55 || a > Math.PI) return -1;
          return 1.5 - Math.abs(Math.hypot(x - gx, y - drum.y) - rr);
        }, (x, y, h, o) => { o.r = 'rope'; o.t = 0.02 - k * 0.04; }, { depth: 0.33, bevel: 1.2 });
      }
      const lsRun = beltRuns(drum, drum.R - 2, lsRope, D.rLs)[1];
      for (const [ax, ay, bx, by] of [...ropes, lsRun]) {
        const len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len;
        const y0 = Math.max(0, Math.min(ay, by) - 2), y1 = Math.max(ay, by);
        sh([Math.min(ax, bx) - 3, y0, Math.max(ax, bx) + 3, y1], segD(ax, ay, bx, by, 1.5), (x, y, h, o, fl) => {
          o.r = 'rope'; o.t = 0.1;
          // twist marks travel up with the rope (rope speed D.v)
          if (fl.tex) { const s = (x - ax) * ux + (y - ay) * uy + ((x - ax) * uy - (y - ay) * ux) - D.v * (flags.motion ? t : 0); o.t += ((s % 4) + 4) % 4 < 1 ? -0.3 : 0; } // dark lay notches climb with the rope
        }, { depth: 0.35, bevel: 1.2 });
      }
      // line-shaft pulley the rope turns
      sh([lsRope.x - D.rLs - 1, shaftY - D.rLs - 1, lsRope.x + D.rLs + 1, shaftY + D.rLs + 1], wheelD(lsRope.x, shaftY, D.rLs, 2, 4, D.aLs, 2.2), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.4, bevel: 1.4 });
      // the drum: rope grooves on the rim, eight tapered arms, bolted segment joints (r4's flange)
      const d = wheelD(drum.x, drum.y, drum.R, drum.rim, 8, D.aD, drum.R * 0.16);
      sh([drum.x - drum.R - 1, Math.max(0, drum.y - drum.R - 1), drum.x + drum.R + 1, drum.y + drum.R + 1], d, (x, y, h, o, fl) => {
        iron(x, y, h, o, fl);
        const rho = Math.hypot(x - drum.x, y - drum.y);
        if (rho > drum.R - drum.rim) { o.t = (fl.tex && Math.floor(rho) % 3 === 0 ? -0.12 : 0); }
      }, { depth: 0.3, bevel: 2.4 });
      const bp = [];
      for (let k = 0; k < 8; k++) { const a = D.aD + (k * TAU) / 8; for (const rr of [drum.R - drum.rim - 2, drum.R * 0.16 + 2]) bp.push([Math.round(drum.x + Math.cos(a) * rr - 0.5), Math.round(drum.y + Math.sin(a) * rr - 0.5)]); }
      bolts(sh, bp.filter(([x, y]) => y >= 0 && y < floorY));
      sh([drum.x - 5, drum.y - 5, drum.x + 5, drum.y + 5], discD(drum.x, drum.y, 3.5), (x, y, h, o) => { o.r = 'iron'; o.t = 0.1; }, { depth: 0.28, bevel: 2 });
    }
    if (mv) {
      const { gA, gB, gC, pAB, pAC } = gears;
      // belt from the line shaft down to the movement's top arbor
      for (const [ax, ay, bx, by] of beltRuns(lsBelt, D.rBeltA, gC, D.rBeltB)) {
        sh([Math.min(ax, bx) - 3, ay - 2, Math.max(ax, bx) + 3, by + 2], segD(ax, ay, bx, by, 1.1), (x, y, h, o, fl) => {
          o.r = 'belt'; o.t = 0.42;
          if (fl.tex) { const s = y - D.vBelt * (flags.motion ? t : 0) * (ax < gC.x ? 1 : -1); o.t += (((s % 17) + 17) % 17) < 1.5 ? -0.6 : 0; } // the laced joint travels with the belt
        }, { depth: 0.36, bevel: 1 });
      }
      sh([lsBelt.x - 8, shaftY - 8, lsBelt.x + 8, shaftY + 8], wheelD(lsBelt.x, shaftY, D.rBeltA, 2, 4, D.aLs, 2), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.4, bevel: 1.4 });
      // the pulley on C's arbor sits behind C; the belt ends at it
      sh([gC.x - D.rBeltB - 1, gC.y - D.rBeltB - 1, gC.x + D.rBeltB + 1, gC.y + D.rBeltB + 1], discD(gC.x, gC.y, D.rBeltB), (x, y, h, o, fl) => iron(x, y, h, o, fl, 'dark'), { depth: 0.31, bevel: 1.4 });
      // gear train (r1): the belt turns C, C turns the great wheel A, A turns the pinion B
      const aC = -D.aC, aA = meshA(aC, gC.n, gA.n, pAC + Math.PI), aB = meshA(aA, gA.n, gB.n, pAB);
      for (const [g, a] of [[gA, aA], [gB, aB], [gC, aC]]) {
        const R = gearR(g);
        sh([g.x - R - 1, g.y - R - 1, g.x + R + 1, g.y + R + 1], wheelGearD(g, a), (x, y, h, o, fl) => {
          iron(x, y, h, o, fl, g === gB ? 'brass' : 'wheel');
          if (fl.tex && g !== gB) o.t += -vnoise(Math.hypot(x - g.x, y - g.y) * 0.9, Math.atan2(y - g.y, x - g.x) * 6) * 0.05;
        }, { depth: 0.3, bevel: 1.6 });
      }
    }
    applyFront(F, cached.front);

    // ---- in front of the pedestal: the crank and rod (K11), the governor (K12), the lamp (K13)
    let gov = null, lampP = null;
    if (drum && P.drum === 'big') {
      const cr = 11, pin = { x: drum.x + Math.cos(D.aD) * cr, y: drum.y + Math.sin(D.aD) * cr };
      const xh = { x: pin.x + Math.sqrt(58 * 58 - (pin.y - drum.y) ** 2), y: drum.y }; // crosshead slides on the centre line
      sh([drum.x - 15, drum.y - 15, drum.x + 15, drum.y + 15], discD(drum.x, drum.y, 13.5), (x, y, h, o, fl) => { iron(x, y, h, o, fl); o.t -= fl.light ? 0.32 : 0.225; }, { depth: 0.16, bevel: 2 });
      sh([xh.x - 4, drum.y - 6, W, drum.y + 6], rectD(xh.x - 3, drum.y - 5, W + 2, drum.y + 5), (x, y, h, o, fl) => { iron(x, y, h, o, fl); o.t -= fl.light ? 0.32 : 0.225; }, { depth: 0.15, bevel: 1.5 });
      sh([Math.min(pin.x, xh.x) - 4, drum.y - 15, Math.max(pin.x, xh.x) + 4, drum.y + 15], segD(pin.x, pin.y, xh.x, xh.y, 2.6), (x, y, h, o) => { o.r = 'steel'; o.t = 0.28; o.s = 0.3; }, { depth: 0.14, bevel: 1.8 });
      for (const c of [pin, xh]) sh([c.x - 4, c.y - 4, c.x + 4, c.y + 4], discD(c.x, c.y, 3.2), (x, y, h, o) => { o.r = 'brass'; o.t = 0.05; }, { depth: 0.13, bevel: 1.5 });
      // the governor (K12): a column on the floor, a spindle, two balls on arms
      const gx = 226, top = floorY - 50, wg = D.aD * 6;
      sh([gx - 5, top + 8, gx + 5, floorY], (x, y) => Math.min(2.4 + (y - top) * 0.05 - Math.abs(x - gx), floorY - y, y - top - 8), (x, y, h, o, fl) => { iron(x, y, h, o, fl); o.t -= fl.light ? 0.32 : 0.225; }, { depth: 0.12, bevel: 1.5 });
      sh([gx - 7, floorY - 5, gx + 7, floorY], rectD(gx - 6, floorY - 4, gx + 6, floorY), (x, y, h, o, fl) => iron(x, y, h, o, fl), { depth: 0.12, bevel: 1.2 });
      const balls = [0, Math.PI].map((ph) => { const c = Math.cos(wg + ph); return { x: gx + 9 * c, y: top + 9, front: Math.sin(wg + ph) > 0 }; });
      const drawBall = (b) => {
        sh([Math.min(gx, b.x) - 2, top - 1, Math.max(gx, b.x) + 2, b.y + 1], segD(gx, top, b.x, b.y, 0.9), (x, y, h, o) => { o.r = 'steel'; o.t = 0.28; }, { depth: 0.11, bevel: 1 });
        sh([b.x - 4, b.y - 4, b.x + 4, b.y + 4], discD(b.x, b.y, 3.3), (x, y, h, o) => { o.r = 'brass'; o.s = 0.4; o.t = b.front ? 0.06 : -0.1; }, { depth: 0.11, bevel: 2 });
      };
      for (const b of balls) if (!b.front) drawBall(b);
      sh([gx - 2, top - 3, gx + 2, top + 10], rectD(gx - 1, top - 2, gx + 1, top + 9), (x, y, h, o) => { o.r = 'steel'; o.t = 0.3; }, { depth: 0.1, bevel: 0.8 });
      sh([gx - 3, top + 11, gx + 3, top + 15], rectD(gx - 2.5, top + 11, gx + 2.5, top + 14), (x, y, h, o) => { o.r = 'brass'; }, { depth: 0.1, bevel: 1 });
      for (const b of balls) if (b.front) drawBall(b);
      gov = { x: gx, y: top };
      // the lamp (K13): a chain from the girder, a shade, a lit mantle; it sways about a pixel in the draught
      const sw = flags.motion ? Math.sin(t * 0.55) * 1.2 : 0, lx = 248 + sw, ly = 44;
      sh([lx - 2, 11, lx + 2, ly - 3], segD(248, 12, lx, ly - 4, 0.6), (x, y, h, o) => { o.r = 'iron'; o.t = 0.05; }, { depth: 0.12, bevel: 0.6 });
      sh([lx - 7, ly - 5, lx + 7, ly + 2], (x, y) => Math.min(y - (ly - 4), ly + 1 - y, 2 + (y - ly + 4) * 1.1 - Math.abs(x - lx)), (x, y, h, o, fl) => iron(x, y, h, o, fl, 'dark'), { depth: 0.11, bevel: 1.2 });
      sh([lx - 3, ly + 1, lx + 3, ly + 5], discD(lx, ly + 2, 2.2), (x, y, h, o) => { o.r = 'lamp'; o.gr = 'lamp'; o.g = 0.75; }, { depth: 0.1, bevel: 1 });
      lampP = { x: lx, y: ly + 3 };
    }

    const mx = (x) => (P.mirror ? W - x : x);
    const L = {
      amb: 0.12,
      // a weak cool key from up-left: light falling through the ceiling slots (Menzel's haze, take K5)
      key: { dir: [P.mirror ? 0.5 : -0.5, -0.7, 0.5], i: 0.5 },
      // the firebox (take K4): one warm point with a long reach, low and close to the wall
      points: [{ x: mx(fireX), y: floorY - 8, z: 16, i: 3.0 * fireEx.lightScale, r: 260, warm: true }],
      haze: { pos: 0.2, amt: 0 },
    };
    if (lampP) L.points.push({ x: mx(lampP.x), y: lampP.y, z: 14, i: 1.5, r: 120, warm: true });
    // the annotation layer: one box per landed take, from this shot's layout
    const notes = [], box = (take, x, y, w, h, text) => {
      x = Math.max(0, Math.round(x)); y = Math.max(0, Math.round(y)); w = Math.min(W - x, Math.round(w)); h = Math.min(H - y, Math.round(h));
      notes.push({ take, x: P.mirror ? W - x - w : x, y, w, h, text });
    };
    if (mv) box('K1', mv.x0, mv.y0, mv.x1 - mv.x0, mv.y1 - mv.y0, 'movement in a cast frame');
    if (drum) {
      box('K2', drum.x - drum.R, drum.y - drum.R, drum.R * 2, drum.R * 2, 'the drum, cut by the frame');
      box('K3', drum.x - drum.R - 18, 1, 26, drum.y, 'ropes rise to the floors above');
    }
    box('K4', fireX - 16, floorY - 30, 40, 30, 'the one low fire');
    box('K5', 0, 40, 18, floorY - 40, 'brick legible in the pool');
    box('K6', 0, 1, 110, 12, 'rivets on a pitch');
    box('K7', 119, 30, 7, 110, 'rust as darker runs');
    box('K8', 0, floorY - 10, 90, 20, 'red brick and floor, brown edges');
    box('K9', 128, 30, 44, 110, 'calm lane: props read on it');
    if (mv) box('K10', mv.x0 + 22, 16, 24, 52, 'one drive: belt, shaft, gears');
    if (drum && P.drum === 'big') {
      box('K11', drum.x - 14, drum.y - 14, W - drum.x + 14, 28, 'crank and rod');
      box('K12', gov.x - 13, gov.y - 4, 26, floorY - gov.y + 4, 'governor');
      box('K13', lampP.x - 8, 10, 16, 40, 'hanging lamp');
    }
    if (fire.fxEmbers) box('K14', fireX - 12, floorY - 60, 40, 34, 'embers in the draught');
    fire.notes?.(box, fireEx);
    // keepOut (SCENES.md): every moving part over its whole travel; props never sit there
    const keepOut = [], ko = (x, y, w, h) => { x = Math.max(0, Math.floor(x)); y = Math.max(0, Math.floor(y)); w = Math.min(W - x, Math.ceil(w)); h = Math.min(H - y, Math.ceil(h)); if (w > 0 && h > 0) keepOut.push({ x: P.mirror ? W - x - w : x, y, w, h }); };
    if (drum) {
      ko(drum.x - drum.R, drum.y - drum.R, drum.R * 2, drum.R * 2); // the drum turning
      ko(drum.x - drum.R - 17, 0, 18, floorY); // the three ropes climbing and wrapping
      ko(lsRope.x - D.rLs - 1, shaftY - D.rLs - 1, D.rLs * 2 + 2, D.rLs * 2 + 2); // the pulley they turn
      if (gov) ko(gov.x - 13, gov.y - 4, 26, floorY - gov.y + 4); // the governor's balls
      if (lampP) ko(lampP.x - 9, 10, 18, 42); // the lamp's sway
      if (P.drum === 'big') ko(drum.x - 14, drum.y - 14, W - drum.x + 14, 28); // crank and rod
    }
    if (mv) {
      ko(lsBelt.x - 8, shaftY - 8, 16, 16); // the belt pulley
      const { gA, gB, gC } = gears, bx0 = Math.min(lsBelt.x, gC.x) - 10, bx1 = Math.max(lsBelt.x, gC.x) + 10;
      ko(bx0, shaftY, bx1 - bx0, gC.y - shaftY); // the belt's run
      for (const g of [gA, gB, gC]) { const R = gearR(g); ko(g.x - R, g.y - R, 2 * R, 2 * R); } // the wheels
    }
    if (fire.fxEmbers) ko(fireX - 12, floorY - 60, 40, 60); // the embers rising
    fire.keepOut?.(ko, fireEx);
    return { L, notes, keepOut, fireX, floorY, lampP, fire: fireEx };
  },
  // K14: embers above the firebox and dust in the lamplight, on the 2x effects layer (palette colours, opaque)
  fx(g, flags, P, t, ex) {
    if (!flags.motion) return;
    const X = (x) => Math.round((P.mirror ? W - x : x) * 2);
    if (this.fire.fxEmbers) for (let k = 0; k < 10; k++) {
      const life = 7 + hash2(k, 3) * 4, ph = ((t + hash2(k, 7) * life) % life) / life;
      const x = ex.fireX - 6 + hash2(k, 11) * 12 + ph * 18 + Math.sin(t * 0.6 + k) * 2, y = ex.floorY - 22 - ph * 52;
      if (ph > 0.85) continue;
      g.fillStyle = ph < 0.35 ? '#aa5500' : '#aa0000';
      g.fillRect(X(x), Math.round(y * 2), 1, 1);
    }
    if (ex.lampP) for (let k = 0; k < 8; k++) {
      const a = t * 0.12 + hash2(k, 5) * TAU, r = 6 + hash2(k, 9) * 16;
      const x = ex.lampP.x + Math.cos(a) * r, y = ex.lampP.y + 14 + Math.sin(a * 0.7) * 10 + hash2(k, 13) * 30;
      g.fillStyle = '#555555'; g.fillRect(X(x), Math.round(y * 2), 1, 1);
    }
  },
  // take K4: Wright's falloff. Light dies away from the floor: the top of the room sits near black.
  post(F, flags, P, t, ex) {
    if (!flags.light) return;
    for (const i of ex.fire.shade) { F.I[i] *= 0.5; F.warm[i] = 0; }
    for (let y = 0; y < H; y++) { const f = 0.5 + 0.55 * (y / H); for (let x = 0; x < W; x++) F.I[y * W + x] *= f; }
    flatten.call(this, F, flags);
  },
};
}
