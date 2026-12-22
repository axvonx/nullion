{
// Firmware: inside the vault, looking back at the round door's boltwork. Green phosphor, four levels only, so every
// material separates by pattern and direction (take F6): plate courses and vertical streaks on the wall, lathe rings
// on the door, radial bolts between them, stepped rings at the jamb.

const G0 = '#020e06', G1 = '#0a461e', G2 = '#1ea046', G3 = '#8cff9c';
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const ri = Math.round;
const NB = 24; // bolts round the door (r3: 24 on the JP Morgan door)

// One cycle of the motion (take F8): the handwheel turns half a turn (the cause), the bolts follow a beat later
// (follow-through), rest, and it all runs back. Seamless: u wraps at 1.
const PERIOD = 16;
const ease = (v) => { const t = clamp01(v); return t * t * (3 - 2 * t); };
function motion(t, on) {
  if (!on) return { wheel: 0, throw: 0 };
  const u = ((t / PERIOD) % 1 + 1) % 1;
  const wheelPhase = ease(u / 0.3) - ease((u - 0.5) / 0.3); // 0 → 1, hold, 1 → 0, hold
  const boltPhase = ease((u - 0.08) / 0.28) - ease((u - 0.58) / 0.28); // a beat behind the wheel
  return { wheel: wheelPhase * (TAU / 3), throw: boltPhase };
}

// ---- geometry of one layout ---------------------------------------------------------------------------------------
function geo(P) {
  const R = P.R, cx = P.dx, cy = P.dy;
  return {
    cx, cy, R,
    rimIn: R * 0.86, boltIn: R * 0.47, studR: R * 0.445, hubR: R * 0.4, hub2: R * 0.3, boss: R * 0.16,
    wheelR: R * 0.52, jamb: R + 16,
    hingeX: P.hinge === 'L' ? cx - R - 17 : cx + R + 17,
    // the free wall: the side of the frame away from the door; the time lock hangs there under the lamp
    tlx: ri(cx > W / 2 ? Math.max(40, (cx - R - 40) / 2) : Math.min(W - 40, (cx + R + 40 + W) / 2)), tly: 60,
  };
}
const lampX = (P, g) => P.lamp ?? g.tlx;
// the pendant swings a little on its rod (r1's pendant; secondary motion): period 7 s, about 3 degrees
const swing = (t, on) => (on ? 0.055 * Math.sin((t * TAU) / 7) : 0);
const ROD = 18;

// a vertical cylinder (hinge knuckle): rounded across x, flat ends
const cylD = (x0, y0, x1, y1) => (x, y) => Math.min(x - x0, x1 - x, (y - y0) * 3, (y1 - y) * 3);

// ---- static layer: wall, jamb, door body, hub, hinge, lamp, floor -------------------------------------------------
function drawStatic(F, fl, P) {
  const g = geo(P), { cx, cy, R } = g;
  const floorY = H - (P.floor ?? 0);
  // wall: plate courses (take F4), seams are the gaps between beveled plates
  shape(F, fl, [0, 0, W, H], () => 9, (x, y, h, o) => { o.r = 'seam'; }, { depth: 1, bevel: 1 });
  const PW = 48, PH = 85, SX = 20; // tall panels in stack bond (r1's side walls); seams at x 28/76/124/172/220/268, none inside the lane
  if (P.wall === 'boxes') {
    // safe-deposit boxes (r1: the drawers behind the day gate), a grid of small doors with two keyholes each
    const BW = 15, BH = 10;
    shape(F, fl, [0, 0, W, floorY], (x, y) => {
      const bx = ((x % BW) + BW) % BW, by = ((y % BH) + BH) % BH;
      return Math.min(bx - 0.6, BW - 0.6 - bx, by - 0.6, BH - 0.6 - by);
    }, (x, y, h, o, f) => {
      const bx = ((x % BW) + BW) % BW, by = ((y % BH) + BH) % BH, id = Math.floor(x / BW) * 31 + Math.floor(y / BH);
      o.r = 'box'; o.t = -0.1 + (hash2(id, 5) - 0.5) * 0.08;
      if ((by === 5 && (bx === 4 || bx === 10))) o.r = 'seam'; // keyholes
      if (by >= 2 && by <= 3 && bx >= 6 && bx <= 8) o.t += 0.12; // number plate
      if (f.tex) o.t += (vnoise(x * 0.7, y * 0.05) - 0.5) * 0.12;
      o.s = 0.15;
    }, { depth: 0.85, bevel: 1.2 });
  } else {
    shape(F, fl, [0, 0, W, floorY], (x, y) => {
      const row = Math.floor(y / PH), off = 0, bx = (((x + off + SX) % PW) + PW) % PW, by = ((y % PH) + PH) % PH;
      return Math.min(bx - 0.5, PW - 0.5 - bx, by - 0.5, PH - 0.5 - by);
    }, (x, y, h, o, f) => {
      const row = Math.floor(y / PH), id = Math.floor((x + SX) / PW) * 17 + row;
      o.r = 'plate'; o.t = -0.08 + (hash2(id, 3) - 0.5) * 0.05;
      if (f.tex) {
        // r12: long vertical weathering streaks and a few darker blooms where water ran
        o.t -= 0.13 * smooth(0.5, 0.85, vnoise(x * 0.16, y * 0.018 + id * 3)); // broad, soft runs
        o.t += (vnoise(x * 0.9, y * 0.03 + id) - 0.5) * 0.05;
      }
      o.s = 0.1;
    }, { depth: 0.4, bevel: 1.4 });
    // rivets: a row inside every plate edge, every 7 px (r1's frame plates); r11's 2×2 corner clusters read as '#'
    // glyphs at one pixel per rivet, so they were dropped after the first build
    const riv = (rx, ry) => {
      if (rx < -2 || rx > W + 2 || ry > floorY - 2 || Math.hypot(rx - cx, ry - cy) < g.jamb + 3) return;
      shape(F, fl, [rx - 2, ry - 2, rx + 2, ry + 2], discD(rx, ry, 1.15), (x, y, h, o) => { o.r = 'rivet'; o.t = 0.02; o.s = 0.35; }, { depth: 0.39, bevel: 1.15 });
    };
    for (let row = 0; row * PH < floorY; row++) {
      const off = 0, y0 = row * PH;
      for (let k = -1; k * PW - off - SX < W; k++) {
        const x0 = k * PW - off - SX;
        for (let rx = x0 + 4.5; rx < x0 + PW - 3; rx += 7) { riv(rx, y0 + 3.5); riv(rx, y0 + PH - 3.5); }
        for (let ry = y0 + 10.5; ry < y0 + PH - 8; ry += 7) { riv(x0 + 3.5, ry); riv(x0 + PW - 3.5, ry); }
      }
    }
  }
  // conduit: from the jamb to an alarm contact box on the wall (r2: the cable and box left of the jamb), clamped
  if (P.conduit !== false) {
    const py = cy + R * 0.62, bx0 = g.tlx - 10, bx1 = bx0 + 20;
    const px0 = cx > W / 2 ? bx1 : cx + R, px1 = cx > W / 2 ? cx - R : bx0;
    shape(F, fl, [px0, py - 4, px1, py + 4], (x, y) => Math.min(3.2 - Math.abs(y - py), x - px0 + 3, px1 - x + 3), (x, y, h, o, f) => { o.r = 'pipe'; o.t = 0.08; o.s = 0.5; if (f.tex) o.t += (vnoise(x * 0.2, 3) - 0.5) * 0.06; }, { depth: 0.6, bevel: 3.2 });
    for (let x = px0 + 14; x < px1 - 6; x += 30) shape(F, fl, [x - 3, py - 6, x + 3, py + 6], rectD(x - 2, py - 5, x + 2, py + 5), (xx, yy, h, o) => { o.r = 'rivet'; o.t = -0.02; o.s = 0.3; }, { depth: 0.69, bevel: 1.2 });
    shape(F, fl, [bx0 - 1, py - 12, bx1 + 1, py + 10], rectD(bx0, py - 11, bx1, py + 9), (x, y, h, o, f) => { o.r = 'steel'; o.t = -0.04; o.s = 0.3; if (f.tex) o.t += (vnoise(x * 0.3, y * 0.08) - 0.5) * 0.06; }, { depth: 0.6, bevel: 2 });
    for (const [ax, ay] of [[bx0 + 3, py - 8], [bx1 - 3, py - 8], [bx0 + 3, py + 6], [bx1 - 3, py + 6]]) shape(F, fl, [ax - 2, ay - 2, ax + 2, ay + 2], discD(ax, ay, 1.2), (x, y, h, o) => { o.r = 'rivet'; o.s = 0.4; }, { depth: 0.68, bevel: 1.2 });
    g.alarm = [(bx0 + bx1) / 2, py + 4];
    shape(F, fl, [bx0 + 6, py - 5, bx1 - 6, py + 3], rectD(bx0 + 5, py - 6, bx1 - 5, py - 3), (x, y, h, o) => { o.r = 'dark'; o.t = -0.05; }, { depth: 0.68, bevel: 1 });
  }
  // floor: a plinth with a stud row along its flange (r8, the split flange)
  if (P.floor) {
    shape(F, fl, [0, floorY, W, H], rectD(0, floorY, W, H + 4), (x, y, h, o, f) => { o.r = 'plate'; o.t = -0.22 + (f.tex ? (vnoise(x * 0.3, y * 0.6) - 0.5) * 0.1 : 0); }, { depth: 0.5, bevel: 2 });
    shape(F, fl, [0, floorY, W, floorY + 5], rectD(-2, floorY, W + 2, floorY + 4), (x, y, h, o) => { o.r = 'steel'; o.t = -0.12; o.s = 0.3; }, { depth: 0.5, bevel: 1.5 });
    for (let x = 6; x < W; x += 12) shape(F, fl, [x - 3, floorY - 4, x + 3, floorY + 3], rectD(x - 1.6, floorY - 3.5, x + 1.6, floorY + 1), (xx, yy, h, o) => { o.r = 'rivet'; o.s = 0.4; }, { depth: 0.49, bevel: 1.5 });
  }
  // jamb: three stepped rings (r1, r2: the door edge and frame are stepped like a stack of plates)
  const steps = [[g.jamb, 'jamb', -0.1], [R + 12, 'void', 0], [R + 11, 'jamb', -0.04], [R + 7, 'void', 0], [R + 6, 'jamb', 0.02], [R + 2, 'void', 0]];
  for (const [rr, m, tt] of steps) shape(F, fl, [cx - rr - 1, cy - rr - 1, cx + rr + 1, cy + rr + 1], discD(cx, cy, rr), (x, y, h, o) => { o.r = m; o.t = tt; o.s = m === 'steel' ? 0.4 : 0.15; }, { depth: 0.4, bevel: 2.2 });
  // hinge on the far side (r4, r5): a mounting plate, two knuckles with collars, the pin between them
  const hx = g.hingeX, side = P.hinge === 'L' ? -1 : 1;
  const plateX0 = Math.min(hx - 10 * side, hx + 13 * side), plateX1 = Math.max(hx - 10 * side, hx + 13 * side);
  shape(F, fl, [plateX0 - 1, cy - R * 0.85, plateX1 + 1, cy + R * 0.85], rectD(plateX0, cy - R * 0.8, plateX1, cy + R * 0.8), (x, y, h, o, f) => { o.r = 'dark'; o.t = 0.05; o.s = 0.2; if (f.tex) o.t += (vnoise(x * 0.4, y * 0.06) - 0.5) * 0.1; }, { depth: 0.38, bevel: 2 });
  for (let yy = cy - R * 0.72; yy < cy + R * 0.75; yy += 9) for (const xx of [plateX0 + 3, plateX1 - 3]) shape(F, fl, [xx - 2, yy - 2, xx + 2, yy + 2], rectD(xx - 1.5, yy - 1.5, xx + 1.5, yy + 1.5), (x, y, h, o) => { o.r = 'rivet'; o.s = 0.4; }, { depth: 0.37, bevel: 1.5 });
  shape(F, fl, [hx - 4, cy - R * 0.6, hx + 4, cy + R * 0.6], cylD(hx - 3, cy - R * 0.6, hx + 3, cy + R * 0.6), (x, y, h, o) => { o.r = 'steel'; o.t = -0.05; o.s = 0.5; }, { depth: 0.3, bevel: 2 });
  for (const ky of [cy - R * 0.5, cy + R * 0.5]) {
    shape(F, fl, [hx - 9, ky - 15, hx + 9, ky + 15], cylD(hx - 8, ky - 14, hx + 8, ky + 14), (x, y, h, o, f) => { o.r = 'steel'; o.t = 0; o.s = 0.6; if (f.tex) o.t += (Math.abs(((y - ky) % 6 + 6) % 6 - 3) < 0.6 ? -0.12 : 0); }, { depth: 0.29, bevel: 8 });
    for (const cyy of [ky - 14, ky + 14]) shape(F, fl, [hx - 10, cyy - 2, hx + 10, cyy + 2], cylD(hx - 9.5, cyy - 1.6, hx + 9.5, cyy + 1.6), (x, y, h, o) => { o.r = 'steel'; o.t = 0.05; o.s = 0.7; }, { depth: 0.28, bevel: 9 });
    // the strap from knuckle to door (r4's arm, flattened to the front view)
    const sx0 = side > 0 ? cx + R * 0.7 : hx + 8, sx1 = side > 0 ? hx - 8 : cx - R * 0.7;
    // r4's arm is as deep as the knuckle is tall: the strap is a heavy bar, bolted to the door's rim with three heads
    shape(F, fl, [sx0 - 1, ky - 10, sx1 + 1, ky + 10], rectD(sx0, ky - 9, sx1, ky + 9), (x, y, h, o, f) => { o.r = 'steel'; o.t = -0.06; o.s = 0.45; if (f.tex) o.t += (vnoise(x * 0.12, y * 0.9) - 0.5) * 0.05; }, { depth: 0.27, bevel: 3.5 });
    const bxh = side > 0 ? sx0 + 5 : sx1 - 5;
    for (const by of [ky - 5, ky, ky + 5]) shape(F, fl, [bxh - 3, by - 3, bxh + 3, by + 3], discD(bxh, by, 1.9), (x, y, h, o) => { o.r = 'rivet'; o.t = 0.04; o.s = 0.5; }, { depth: 0.26, bevel: 1.9 });
  }
  // door body: bolt cavity, then the rim ring over it, the stud ring and the hub (r3's proportions)
  shape(F, fl, [cx - R - 1, cy - R - 1, cx + R + 1, cy + R + 1], discD(cx, cy, R), (x, y, h, o, f) => {
    const rho = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
    o.r = 'dark'; o.t = -0.12;
    if (rho > g.rimIn) { o.r = 'steel'; o.t = -0.02; o.s = 0.35; if (f.tex) o.t += Math.sin(rho * 2.3) * 0.05; }
  }, { depth: 0.3, bevel: 2.5 });
  // the rim's inner lip: a ring step so the bolts read as running under it
  shape(F, fl, [cx - R, cy - R, cx + R, cy + R], (x, y) => { const rho = Math.hypot(x - cx, y - cy); return Math.min(R - 1.5 - rho, rho - g.rimIn); }, (x, y, h, o, f) => {
    const rho = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); o.r = 'steel'; o.t = 0.02; o.s = 0.4;
    if (f.tex) o.t += Math.sin(rho * 2.6) * 0.06 + (vnoise(Math.atan2(y - cy, x - cx) * 30, rho * 0.3) - 0.5) * 0.05; // lathe rings (F5)
  }, { depth: 0.29, bevel: 2 });
  // stud ring: a narrow band with 20 diamond studs (r3)
  shape(F, fl, [cx - g.boltIn - 2, cy - g.boltIn - 2, cx + g.boltIn + 2, cy + g.boltIn + 2], (x, y) => { const rho = Math.hypot(x - cx, y - cy); return Math.min(g.boltIn + 0.5 - rho, rho - g.hubR + 0.5); }, (x, y, h, o) => { o.r = 'steel'; o.t = -0.1; o.s = 0.3; }, { depth: 0.28, bevel: 1.5 });
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * TAU, sx = cx + Math.cos(a) * g.studR, sy = cy + Math.sin(a) * g.studR;
    shape(F, fl, [sx - 3, sy - 3, sx + 3, sy + 3], (x, y) => 2.3 - Math.abs(x - sx) - Math.abs(y - sy), (x, y, h, o) => { o.r = 'rivet'; o.t = 0.05; o.s = 0.5; }, { depth: 0.27, bevel: 2.3 });
  }
  // hub: plate, a step, the boss (lathe rings on the plate)
  shape(F, fl, [cx - g.hubR, cy - g.hubR, cx + g.hubR, cy + g.hubR], discD(cx, cy, g.hubR), (x, y, h, o, f) => { const rho = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); o.r = 'dark'; o.t = 0.02; o.s = 0.15; if (f.tex) o.t += Math.sin(rho * 2.4) * 0.05; }, { depth: 0.26, bevel: 2 });
  shape(F, fl, [cx - g.hub2, cy - g.hub2, cx + g.hub2, cy + g.hub2], discD(cx, cy, g.hub2), (x, y, h, o, f) => { const rho = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); o.r = 'dark'; o.t = -0.08; o.s = 0.1; if (f.tex) o.t += Math.sin(rho * 2.4 + 1) * 0.04; }, { depth: 0.25, bevel: 1.6 });
  // two dial plates on the hub, the combination locks (r5, r10), above and left of the boss
  for (const [ox, oy] of [[-0.5, -0.42], [0.08, -0.62]]) {
    const px = cx + ox * g.hubR * 1.2, py = cy + oy * g.hubR * 1.2, s = Math.max(3, R * 0.07);
    shape(F, fl, [px - s - 1, py - s - 1, px + s + 1, py + s + 1], rectD(px - s, py - s * 0.8, px + s, py + s * 0.8), (x, y, h, o, f) => { o.r = 'dark'; o.t = 0.1; o.s = 0.3; if (f.tex && hash2(x * 3, y * 7) > 0.7) o.t += 0.08; }, { depth: 0.24, bevel: 1.2 });
  }
  // time lock (r2: the glass case above the BEP door holds the clockwork that alone may open the vault): a steel
  // case, a glass front, three clock movements behind it; the hands are drawn in the moving layer
  {
    const x0 = g.tlx - 27, x1 = g.tlx + 27, y0 = g.tly, y1 = g.tly + 30;
    shape(F, fl, [x0 - 1, y0 - 1, x1 + 1, y1 + 1], rectD(x0, y0, x1, y1), (x, y, h, o, f) => { o.r = 'steel'; o.t = -0.06; o.s = 0.45; }, { depth: 0.55, bevel: 2 });
    shape(F, fl, [x0 + 3, y0 + 3, x1 - 3, y1 - 3], rectD(x0 + 3, y0 + 3, x1 - 3, y1 - 3), (x, y, h, o, f) => {
      o.r = 'glass'; o.t = -0.05;
      const u = (x - x0) - (y - y0) * 0.8; if (f.tex && u > 30 && u < 34) o.t += 0.18; // one glint across the glass
    }, { depth: 0.56, bevel: 0.8 });
    for (let k = 0; k < 3; k++) {
      const dx0 = x0 + 10 + k * 17, dy0 = y0 + 15;
      shape(F, fl, [dx0 - 8, dy0 - 8, dx0 + 8, dy0 + 8], discD(dx0, dy0, 6.6), (x, y, h, o, f) => {
        const rho = Math.hypot(x + 0.5 - dx0, y + 0.5 - dy0), a = Math.atan2(y + 0.5 - dy0, x + 0.5 - dx0);
        o.r = 'dial'; o.t = 0.02; o.s = 0.3;
        if (rho > 4.6 && Math.abs(((a / TAU) * 12 % 1 + 1) % 1 - 0.5) > 0.38) o.t -= 0.35; // hour ticks
      }, { depth: 0.57, bevel: 1.4 });
    }
    for (const [ax, ay] of [[x0 + 1.5, y0 + 1.5], [x1 - 1.5, y0 + 1.5], [x0 + 1.5, y1 - 1.5], [x1 - 1.5, y1 - 1.5]]) shape(F, fl, [ax - 2, ay - 2, ax + 2, ay + 2], discD(ax, ay, 1.1), (x, y, h, o) => { o.r = 'rivet'; o.s = 0.4; }, { depth: 0.54, bevel: 1.1 });
  }
  return g;
}

// ---- moving layer: the bolts (clipped to the cavity) and the handwheel --------------------------------------------
function drawBolts(F, fl, g, thr) {
  const { cx, cy, R } = g, bw = R * 0.15, slide = R * 0.07 * thr;
  const r0 = g.boltIn + 2.5 + slide, r1 = g.rimIn + 6;
  shape(F, fl, [cx - g.rimIn, cy - g.rimIn, cx + g.rimIn, cy + g.rimIn], (x, y) => {
    const dx = x - cx, dy = y - cy, rho = Math.hypot(dx, dy);
    if (rho > g.rimIn || rho < g.boltIn) return -1;
    const th = Math.atan2(dy, dx), k = Math.round((th / TAU) * NB), a = th - (k * TAU) / NB;
    const along = rho * Math.cos(a), across = Math.abs(rho * Math.sin(a));
    const cap = along - r0; // rounded inner end
    const dEnd = cap < bw / 2 ? bw / 2 - Math.hypot(bw / 2 - cap, across) : bw / 2 - across;
    return Math.min(dEnd, r1 - along, g.rimIn - rho + 3);
  }, (x, y, h, o, f) => {
    o.r = 'bolt'; o.t = -0.08; o.s = 0.45;
    if (f.tex) { const rho = Math.hypot(x - cx, y - cy); o.t += (vnoise(rho * 0.25, Math.atan2(y - cy, x - cx) * 40) - 0.5) * 0.08; }
  }, { depth: 0.29, bevel: bw / 2 });
}
function drawWheel(F, fl, g, ang) {
  // r6 (the Bode-Panzer door's spinner) and r5 (the Marble Room handles): five spokes, no rim, a ball on each end, long
  // enough to cross the stud ring onto the bolts. The rimmed six-spoke wheel of the first build read as a ship's wheel
  // or a valve; the rimless spinner is the sign of a safe at a glance.
  const { cx, cy } = g, wr = g.wheelR, n = 5, sw = Math.max(2.2, g.R * 0.06), ball = Math.max(3.2, g.R * 0.085);
  shape(F, fl, [cx - wr - ball - 2, cy - wr - ball - 2, cx + wr + ball + 2, cy + wr + ball + 2], (x, y) => {
    const dx = x - cx, dy = y - cy, rho = Math.hypot(dx, dy);
    const th = Math.atan2(dy, dx) - ang, k = Math.round((th / TAU) * n), a = th - (k * TAU) / n;
    const along = rho * Math.cos(a), across = Math.abs(rho * Math.sin(a));
    let d = -1;
    if (along > 0) {
      d = Math.max(d, Math.min(sw / 2 + (wr - along) * 0.025 - across, wr - along)); // spoke, tapering a little outward
      d = Math.max(d, ball - Math.hypot(along - wr, across)); // ball end
    }
    d = Math.max(d, g.boss - rho); // boss
    return d;
  }, (x, y, h, o, f) => {
    const rho = Math.hypot(x - cx, y - cy);
    o.r = 'wheel'; o.t = 0.04; o.s = 0.8;
    if (f.tex && rho > wr - ball) o.t += 0.08; // the ball ends are polished by hands (wear where touched)
    if (f.tex && rho < g.boss && rho > g.boss - 2) o.t -= 0.1; // the boss's collar
  }, { depth: 0.2, bevel: ball * 0.95 });
}

// ---- secondary life: the swinging pendant, the time lock's hands, the alarm box's status lamp ----------------------
function drawLife(F, fl, P, g, t, a = swing(t, fl.motion)) {
  const on = fl.motion;
  // pendant (r1): ceiling rod, dome shade, caged bulb; it swings from the ceiling mount (angle a, radians)
  const lx = lampX(P, g), bx = lx + Math.sin(a) * ROD, by = Math.cos(a) * ROD;
  const segD = (x0, y0, x1, y1, hw) => { const dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy; return (x, y) => { const u = clamp01(((x - x0) * dx + (y - y0) * dy) / L2); return hw - Math.hypot(x - x0 - u * dx, y - y0 - u * dy); }; };
  shape(F, fl, [lx - 4, 0, lx + 4, by], segD(lx, -1, bx, by - 3, 0.9), (x, y, h, o) => { o.r = 'dark'; o.t = 0.12; }, { depth: 0.6, bevel: 0.9 });
  shape(F, fl, [bx - 11, by - 8, bx + 11, by + 2], (x, y) => Math.min(9.5 - Math.hypot(x - bx, (y - by) * 1.3), by + 0.5 - y), (x, y, h, o) => { o.r = 'steel'; o.t = -0.02; o.s = 0.5; }, { depth: 0.6, bevel: 2 });
  shape(F, fl, [bx - 5, by, bx + 5, by + 6], discD(bx, by + 1, 3.6), (x, y, h, o) => { o.r = 'dark'; o.g = 0.95 - Math.hypot(x - bx, y - by) * 0.08; o.gr = 'bulb'; if (Math.abs(x + 0.5 - bx) > 1.2 && Math.abs(x + 0.5 - bx) < 2.2) o.g = 0; }, { depth: 0.6, bevel: 1 });
  // time-lock hands: three movements at different rates, slow sweeps (one turn in 60, 90 and 120 s)
  const x0 = g.tlx - 27, y0 = g.tly;
  for (let k = 0; k < 3; k++) {
    const dx0 = x0 + 10 + k * 17, dy0 = y0 + 15, ang = (on ? (t * TAU) / [60, 90, 120][k] : 0) + k * 2.1 - 1.2;
    const hx = dx0 + Math.cos(ang) * 5, hy = dy0 + Math.sin(ang) * 5;
    shape(F, fl, [dx0 - 7, dy0 - 7, dx0 + 7, dy0 + 7], (x, y) => Math.max(segD(dx0, dy0, hx, hy, 0.75)(x, y), 1.3 - Math.hypot(x - dx0, y - dy0)), (x, y, h, o) => { o.r = 'void'; o.t = 0; }, { depth: 0.56, bevel: 0.7 });
  }
  // alarm contact box status lamp (my addition to r2's box): it breathes, it never blinks
  if (g.alarm) {
    const [sx, sy] = g.alarm, v = on ? 0.5 + 0.25 * Math.sin((t * TAU) / 6) : 0.5;
    shape(F, fl, [sx - 3, sy - 3, sx + 3, sy + 3], discD(sx, sy, 2.1), (x, y, h, o) => { o.r = 'dark'; o.g = v; o.gr = 'led'; }, { depth: 0.58, bevel: 1 });
  }
}

// ---- annotation layer: where each take landed, from the layout so it follows the shot --------------------------------
function notesFor(P, g) {
  const { cx, cy, R } = g, n = [];
  const box = (take, x0, y0, x1, y1, text) => {
    [x0, x1] = [Math.min(x0, x1), Math.max(x0, x1)]; [y0, y1] = [Math.min(y0, y1), Math.max(y0, y1)];
    x0 = Math.max(0, Math.round(x0)); y0 = Math.max(0, Math.round(y0)); x1 = Math.min(W, Math.round(x1)); y1 = Math.min(H, Math.round(y1));
    if (!(x1 - x0 >= 4 && y1 - y0 >= 4)) throw new Error(`firmware/a: note ${take} falls outside the frame in this shot (${x0},${y0},${x1},${y1})`);
    n.push({ take, x: x0, y: y0, w: x1 - x0, h: y1 - y0, text });
  };
  const toward = cx > W / 2 ? -1 : 1; // the door's side that faces the room
  box('F1', cx + R * 0.1, cy - R * 0.86, cx + R * 0.86, cy - R * 0.1, '24 bolts between rim and hub (r3)');
  { // the jamb's lit arc, up and toward the room: the box bounds the three rings between 205 and 245 degrees (mirrored)
    const xs = [], ys = [];
    for (let a = 205; a <= 245; a += 5) for (const rr of [R + 2, R + 16]) { const th = (a * Math.PI) / 180; xs.push(cx - toward * Math.cos(th) * rr); ys.push(cy + Math.sin(th) * rr); }
    box('F2', Math.min(...xs) - 1, Math.min(...ys) - 1, Math.max(...xs) + 1, Math.max(...ys) + 1, 'stepped jamb rings (r1, r2)');
  }
  box('F3', g.hingeX - 12, cy - R * 0.8, g.hingeX + 12, cy + R * 0.8, 'hinge knuckles (r4, r5)');
  const wx0 = cx > W / 2 ? 2 : cx + R + 34, wx1 = cx > W / 2 ? cx - R - 34 : W - 2;
  box('F4', wx0, H - 44, Math.min(wx1, wx0 + 90), H - 4, 'riveted plate courses (r1, r11)');
  box('F5', cx + toward * R * 0.91 - R * 0.07 - 4, cy - R * 0.25, cx + toward * R * 0.91 + R * 0.07 + 4, cy + R * 0.25, 'lathe rings and radial bolts (r3, r12)');
  box('F6', cx + toward * R * 0.55 - R * 0.3, cy + R * 0.25, cx + toward * R * 0.55 + R * 0.3, cy + R * 0.8, 'metal on the middle levels (r1, r8)');
  box('F7', g.tlx - 44, 10, g.tlx + 44, 58, 'pendant lamp and its pool (r1, r7)');
  box('F8', cx - g.wheelR - 3, cy - g.wheelR - 3, cx + g.wheelR + 3, cy + g.wheelR + 3, 'the spinner drives the bolts (r6, r5)');
  box('F9', cx > W / 2 ? W - 30 : 0, cy - R, cx > W / 2 ? W : 30, cy + R, 'cut by the frame (r7, r8)');
  if (g.alarm) box('F10', g.alarm[0] - 14, g.alarm[1] - 18, g.alarm[0] + 14, g.alarm[1] + 8, 'alarm box on its conduit (r2)');
  box('F11', g.tlx - 28, g.tly - 1, g.tlx + 28, g.tly + 31, 'time lock behind glass (r2)');
  return n;
}

// ---- one frame from the mechanism's state: the wheel's angle, the bolts' throw (0 home, 1 drawn) and the pendant's angle;
// lampMax is the pendant's largest swing, for its keep-out. The variants drive these from their own simulations.
function compose(F, flags, P, t, st) {
  const g = staticLayer(F, flags, P);
  drawBolts(F, flags, g, st.throw);
  drawWheel(F, flags, g, st.wheel);
  drawLife(F, flags, P, g, t, st.lamp);
  // moving parts over their whole travel: no prop sits on them (SCENES.md keepOut)
  const ko = (x0, y0, x1, y1) => { x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); return x1 > x0 && y1 > y0 ? [{ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }] : []; };
  const lx = lampX(P, g), sw = ROD * Math.sin(st.lampMax) + 12;
  const keepOut = [
    ...ko(g.cx - g.R * 1.0, g.cy - g.R * 1.0, g.cx + g.R * 1.0, g.cy + g.R * 1.0), // the bolts' throw and the handwheel
    ...ko(lx - sw, 0, lx + sw, ROD + 4), // the swinging pendant
    ...ko(lx - 30, ROD, lx + 30, ROD + 40), // its pool on the wall
    ...ko(g.tlx - 28, g.tly - 1, g.tlx + 28, g.tly + 31), // the time lock's hands
    ...ko(g.alarm[0] - 5, g.alarm[1] - 5, g.alarm[0] + 5, g.alarm[1] + 5), // the breathing status lamp
  ];
  const L = {
    amb: 0.2,
    key: { dir: [-0.6, -0.65, 0.5], i: P.key ?? 0.72 },
    // the pendant is a real point light in the light pass (F7): the wall, the time lock and the rivets under it brighten
    // by their normals and fall off with distance, instead of a painted pool
    // the light's position snaps to whole pixels, so the pool's dither steps only when the lamp has moved a pixel (AP-8:
    // a sub-pixel sway re-patterned the dither every frame)
    points: [{ x: Math.round(lx + Math.sin(st.lamp) * ROD), y: Math.round(Math.cos(st.lamp) * ROD) + 16, z: 22, i: 1.75 * (P.lampI ?? 1), r: 72, warm: true }],
    haze: { pos: 0.12, amt: 0.35 },
  };
  return { L, g, a: st.lamp, notes: notesFor(P, g), keepOut };
}

// ---- static cache: the static layer is the same every tick ---------------------------------------------------------
const CACHE = new Map();
const KEYS = ['nrm', 'ramp', 'tone', 'glow', 'glowR', 'spec', 'depth'];
function staticLayer(F, fl, P) {
  if (!fl.motion) return drawStatic(F, fl, P);
  const key = JSON.stringify(P) + (fl.light ? 'L' : '') + (fl.tex ? 'T' : '');
  let c = CACHE.get(key);
  if (!c) { const g = drawStatic(F, fl, P); c = { g }; for (const k of KEYS) c[k] = F[k].slice(); CACHE.set(key, c); return g; }
  for (const k of KEYS) F[k].set(c[k]);
  return c.g;
}

SCENES['firmware/a'] = {
  title: 'Firmware: inside the vault',
  name: 'The vault door',
  card: 'Inside the vault the machine was sealed in at the factory, looking back at the round door that nobody opens after boot: riveted plate, machined steel, a ring of bolts. Heavy, patient, nothing new. Its one motion: the handwheel turns a third of a turn and the bolts draw back a beat later, rest, and throw home again.',
  layer: 'firmware',
  mode: 'green',
  customPal: null,
  // in game (S2): the default 0.62 dim crushed the metal into G0/G1 stipple (the jamb, hinge and bolts dithered and the
  // time lock went black); these scales keep the metal's faces on G1 with G2 edges, while the wall keeps the default (flat G1)
  s2: { steel: 0.8, wheel: 0.84, 'plate~w': 0.82, bolt: 0.78, jamb: 0.8, dial: 0.7, glass: 0.95, pipe: 0.78, box: 0.8, dark: 0.8 },
  ramps: {
    seam: [G0],
    void: [G0, G0, G1],
    plate: [G0, G1, G1, G1, G1, G1, G2, G2],
    // under the lamp the wall takes a short ramp, so its light falls off as a broad band of dither density (r13), not a
    // hard-edged disc (the painted pool of the first build read as a sign, then as a blob)
    'plate~w': [G0, G1, G2],
    // in game the wall is one flat level: the default dim let the weathering runs cross the G0/G1 step and stipple
    'plate~s2': [G0, G1, G1, G1, G1, G1, G1, G1],
    glass: [G0, G0, G1, G1, G2],
    dial: [G0, G1, G2, G2, G2],
    box: [G0, G0, G1, G1, G2, G2],
    rivet: [G0, G1, G1, G2, G2, G3],
    dark: [G0, G0, G1, G1, G2],
    steel: [G0, G1, G1, G2, G2, G3],
    wheel: [G0, G1, G1, G2, G2, G3],
    bolt: [G0, G1, G1, G2, G2, G3],
    bulb: [G1, G2, G3, G3],
    led: [G1, G2],
    jamb: [G0, G1, G1, G1, G1, G2, G2],
    pipe: [G0, G1, G2, G2, G2],
  },
  takes: [
    { id: 'F1', name: 'Bolts as spokes', area: 'form', refs: ['r3', 'r4'],
      seen: 'The JP Morgan door seen from inside is a wheel: 24 round bolts radiate from a stud ring at about 0.45 of the radius to under a plain rim from 0.86 out; a stepped hub fills the middle third. The Cleveland door repeats it with 16.',
      rule: 'Seen from inside, a round vault door is a spoked wheel of bolts between a plain rim and a stepped hub, in those proportions; the rim covers the bolts\u2019 outer ends.',
      apply: 'The door is drawn from inside: 24 rounded bolts in a dark cavity between a lathe-turned rim (0.86R to R) and a stud ring with 16 diamond studs (0.45R; r3 has about 20, fewer and larger so they survive at this size), hub at 0.4R.' },
    { id: 'F2', name: 'Stepped edges', area: 'form', refs: ['r1', 'r2'],
      seen: 'Both doors and both frames are built of thick plates whose edges step back in tiers, so the opening reads as a stack of rings rather than a line.',
      rule: 'The thickness of a vault shows as three or more stepped bands at every edge, each with its own lit lip.',
      apply: 'The jamb is three stepped rings (R+16, R+11, R+6) separated by 1 px dark gaps, each beveled so its top-left lip catches the key.' },
    { id: 'F3', name: 'Hinge as its own machine', area: 'form', refs: ['r4', 'r5'],
      seen: 'The Cleveland door hangs from a massive arm; the Marble Room jamb carries stacked cylinder knuckles with collars, bolted to a plate.',
      rule: 'The hinge is the second-largest mass: knuckles are cylinders with collars, on a riveted plate, with a strap reaching to the door.',
      apply: 'Right of the lane (x 172 and up): a riveted mounting plate, a pin, two collared knuckles and 18 px straps as deep as r4\u2019s arm, each bolted to the rim with three heads.' },
    { id: 'F4', name: 'Riveted wall panels', area: 'texture', refs: ['r11', 'r1'],
      seen: 'Metal Plates 001 lays plates in offset courses about 1.4 wide to 1 tall, with 2\u00d72 rivet clusters at every corner; the Old Colony frame rivets along its plate edges.',
      rule: 'The wall is large riveted panels, seams darker than any plate; the rivets, not the seams, carry the pattern.',
      apply: 'Tall wall panels (48\u00d785) in stack bond like r1\u2019s side walls, seams placed outside the cursor lane, rivet rows every 7 px inside each edge; r11\u2019s offset courses and clusters were tried first.' },
    { id: 'F5', name: 'Direction tells the material', area: 'texture', refs: ['r12', 'r3', 'r13'],
      seen: 'Metal Plates 013 weathers in long vertical streaks; the JP Morgan door\u2019s rim and hub are turned on a lathe, so their grain runs round. The Hercules screen separates the globe\u2019s pieces by dither density alone.',
      rule: 'In a monochrome palette the wall, the door and the bolts must differ by the direction of their grain: vertical streaks, concentric rings, radial cylinders.',
      apply: 'Texture pass: vertical value-noise streaks on the plates, sine lathe rings on rim and hub, along-the-bolt grain on bolts; dither does the blending.' },
    { id: 'F6', name: 'Steel is mid values, gaps are dark', area: 'palette', refs: ['r1', 'r8', 'r13'],
      seen: 'Downsampled to four greys, the Old Colony door is 20% dark, 42% mid-dark, 31% mid-light and 8% light; Hine\u2019s turbine has no true black and 11% light, all on rims and studs.',
      rule: 'With four phosphor levels: the darkest for gaps and cavities only, the two middle levels for all metal, the brightest under a tenth and only on rims and bolt crowns.',
      apply: 'Material ramps run G0 to G2 with G3 only at the top of the steel, rivet and bolt ramps (specular); the S2 pass then drops G3 by itself.' },
    { id: 'F7', name: 'One lamp, dark margins', area: 'light', refs: ['r7', 'r1', 'r9'],
      seen: 'Piranesi lights the wheel from the top and lets the foreground and the margins fall to dense hatching; the Old Colony vault has one pendant lamp over the door; the 1869 engraving darkens the vault\u2019s far corners.',
      rule: 'Key from the top left, one local lamp, and the frame\u2019s far margins fall off, so the door is the lit centre of interest.',
      apply: 'Key light from the top left; a caged pendant over the time lock that swings 3 degrees on a 7 s period and is a point light in the light pass, aimed below the shade; under it the wall takes a short G0\u2013G1\u2013G2 ramp so the light falls off in dither density; haze and a vignette away from the door.' },
    { id: 'F8', name: 'Cause, then effect', area: 'motion', refs: ['r6', 'r5'],
      seen: 'On the glass-backed safe and the Marble Room lock, a handwheel is linked by bars to the bolts: turning it is what moves them.',
      rule: 'The one motion is the mechanism working: the handwheel turns first and the bolts follow a beat later with an ease, then rest; nothing else moves.',
      apply: 'A rimless five-spoke spinner with ball ends (r6), long enough to cross the stud ring onto the bolts, is the sign of a safe at a glance; in a 16 s loop it turns a third of a turn in about 5 s, the bolts slide inward 5 px a beat later, both rest, then run back.' },
    { id: 'F9', name: 'The wheel cut by the frame', area: 'form', refs: ['r7', 'r8'],
      seen: 'Piranesi\u2019s giant wheel is cropped by the plate on three sides; Hine\u2019s turbine housing fills the top half and is bigger than the man.',
      rule: 'The door is bigger than the frame wants: cut it by one edge so it reads colossal, and keep its centre out of the cursor lane.',
      apply: 'Thumbnails vary the cut and the side; the pick puts the door right of the lane, cut by the right edge.' },
    { id: 'F10', name: 'The door is wired', area: 'form', refs: ['r2'],
      seen: 'At the Bureau of Engraving door a cable leaves the jamb and runs along the wall to a small box: the alarm contact.',
      rule: 'A vault wall carries one service line out of the jamb to a box; it gives the bare wall a physical feature that belongs there.',
      apply: 'A clamped conduit from the jamb across the wall (through the lane, as a calm horizontal) to a riveted alarm box; its status lamp breathes slowly (the lamp is my addition, not in r2).' },
    { id: 'F11', name: 'The clock that opens the vault', area: 'motion', refs: ['r2'],
      seen: 'Above the Bureau of Engraving door hangs a glass-fronted steel case with a wheel mechanism inside: the time lock, the clockwork that alone may open the door.',
      rule: 'The vault\u2019s second machine is a clock behind glass; its hands are the slow secondary motion, moving all the time while the door rests.',
      apply: 'A riveted steel case with a glass front on the free wall, three clock movements inside whose hands sweep once in 60, 90 and 120 s; the pendant lamp hangs over it.' },
  ],
  thumbs: [
    { label: 'door right, cut by the frame', dx: 272, dy: 84, R: 70, hinge: 'L', wall: 'plates', floor: 0 },
    { label: 'door left, wall and time lock right', dx: 62, dy: 84, R: 70, hinge: 'R', wall: 'plates', floor: 0 },
    { label: 'colossal: a quarter of the door', dx: 262, dy: 96, R: 96, hinge: 'L', wall: 'plates', floor: 0 },
    { label: 'deposit-box wall', dx: 272, dy: 84, R: 70, hinge: 'L', wall: 'boxes', floor: 0 },
    { label: 'low door on a plinth', dx: 228, dy: 104, R: 60, hinge: 'L', wall: 'plates', floor: 20 },
    { label: 'the lamp leads, door in shadow', dx: 272, dy: 84, R: 70, hinge: 'L', wall: 'plates', lampI: 1.5, key: 0.3, floor: 0 },
  ],
  pick: 0,
  pickWhy: 'The door is cut by the right edge, so it reads bigger than the frame (F9), its busy hub sits far from the cursor lane, and the hinge stays on the lane side as a calm vertical.',
  landed: {
    F1: 'yes: 24 packed bolts with lengthwise shading between a lathe-turned rim and a 16-stud ring read as the inside of a round door in v2 onward; r3 is clearly the source',
    F2: 'partly: three stepped jamb rings with dark gaps show on the lit top-left arc; on the shaded side they merge into one dark band',
    F3: 'partly: the straps are now heavy bolted bars and the hinge reads as the second mass, but seen front-on it is still a column with arms, not r4\u2019s swinging arm',
    F4: 'partly: tall riveted panels in stack bond with rivet rows along every edge (r1\u2019s side walls) read as plate, not brick, and sit flat on one step in game; r11\u2019s offset courses and 2\u00d72 corner clusters were tried first and read as brick and # glyphs',
    F5: 'partly: the bolts\u2019 radial grain and the lathe rings on rim and hub separate the door from the wall; the wall\u2019s vertical runs were softened after review and barely show now that the wall sits on one flat step',
    F6: 'yes: in game (S2 pass) the wall and the door body sit on the two dark levels with G2 only on lit bolt crowns and rims, and the props read above the door; G3 appears only as specular in the unfiltered pass; in game the default dim had crushed the door, jamb and hinge into G0/G1 stipple and the time lock to black: per-material S2 scales now keep their faces on G1 with G2 edges behind the props, and props no longer land on the door, lamp or time lock',
    F7: 'partly: the key from the top left lands; the pendant is now a point light, so its pool falls off in dither density and sways with the lamp, and in game it stays a soft patch behind the props; the pool leans right of the lamp where the left plate\u2019s weathering run is darker',
    F8: 'yes: the rimless spinner crosses onto the bolts and reads as a safe\u2019s handle at 300 px (the rimmed wheel read as a ship\u2019s wheel); it turns a third of a turn and the bolts slide 5 px a beat later, then rest',
    F9: 'yes: the door is cut by the right edge and its hub sits at x 272, out of the lane; the lane holds one plate, the conduit and the hinge plate\u2019s edge',
    F11: 'yes: a glass-fronted riveted case with three clock dials on the free wall; their hands sweep at three slow rates, the life on the left half of the frame',
    F10: 'partly: the conduit (now on its own ramp so it survives the in-game dim), its clamps and the alarm box with a status lamp that breathes in dither density, never a level jump',
  },
  render(F, flags, P, t) {
    const m = motion(t, flags.motion);
    return compose(F, flags, P, t, { wheel: m.wheel + 0.3, throw: m.throw, lamp: swing(t, flags.motion), lampMax: 0.055 });
  },
  post(F, flags, P, t, ex) {
    if (!flags.light) return;
    const { g } = ex;
    // vignette biased to the bottom and the far side from the door (F7)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const dd = Math.hypot((x - g.cx) / 190, (y - g.cy * 0.8) / 150);
      F.I[i] *= 1 - 0.24 * smooth(0.6, 1.45, dd) - 0.05 * smooth(0.75, 1, y / H);
    }
    // the spinner casts a short shadow down-right onto the hub and the bolts (key from the top left)
    const wheel = RID.wheel;
    const wx0 = Math.max(3, Math.floor(g.cx - g.wheelR - 8)), wx1 = Math.min(W, Math.ceil(g.cx + g.wheelR + 12)), wy0 = Math.max(3, Math.floor(g.cy - g.wheelR - 8)), wy1 = Math.min(H, Math.ceil(g.cy + g.wheelR + 12));
    for (let y = wy0; y < wy1; y++) for (let x = wx0; x < wx1; x++) {
      const i = y * W + x;
      if (F.ramp[i] !== wheel && (F.ramp[i - 2 * W - 2] === wheel || F.ramp[i - 3 * W - 3] === wheel)) F.I[i] *= 0.5;
    }
    // bolts cast a short shadow down-right into the cavity
    const bolt = RID.bolt, dark = RID.dark;
    const x0 = Math.max(2, Math.floor(g.cx - g.rimIn)), x1 = Math.min(W, Math.ceil(g.cx + g.rimIn)), y0 = Math.max(2, Math.floor(g.cy - g.rimIn)), y1 = Math.min(H, Math.ceil(g.cy + g.rimIn));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = y * W + x;
      if (F.ramp[i] === dark && Math.abs(F.depth[i] - 0.3) < 1e-3 && (F.ramp[i - W - 1] === bolt || F.ramp[i - 2 * W - 2] === bolt)) F.I[i] *= 0.45;
    }
  },
};
// what the variants (a2, a3) reuse: the mechanism's clock, the layout and the drawing passes
SCENES['firmware/a'].lib = { compose, motion, PERIOD, ease, smooth, geo, swing, ROD, lampX, staticLayer, drawBolts, drawWheel, drawLife, notesFor, G0, G1, G2, G3 };
}
