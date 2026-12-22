// Kernel a2: the engine room of version a with a live fire. The firebox is bigger, its door is open, and the fire inside
// is the fire lab's 2D fluid (velocity, heat, vorticity, pressure solve), walled in by the firebox and drawn up a flue.
// Heat maps to the kernel's fire ramp, embers ride the sim's velocity, the room's warm light breathes with its heat.
{
const A = SCENES['kernel/a'], { rrectD, boxGeom, inMouth, firePlate, iron, bolts, coalBed } = A.lib;

// ---- the sim -------------------------------------------------------------------------------------------------------
// The fire lab's Fluid, adapted: solid side walls and crown (free-slip, Neumann pressure), air coming in through the
// grate at the bottom, and one opening in the crown, the throat of the flue, where the pressure is held at zero and a
// draught pulls the top rows toward it. One step is 1/12 s. Speeds are in cells per step (one cell = one scene pixel).
const SIM_HZ = 12;
const K = { up: 0.3, jit: 0.25, buoy: 0.12, draught: 0.22, vort: 0.3, damp: 0.985, cool: 0.965, drop: 0.006, inflow: 0.1 };
class FireSim {
  constructor(w, h, th0, th1) {
    this.w = w; this.h = h; this.th0 = th0; this.th1 = th1; const N = w * h;
    // T is the flame's heat (what glows); G is the hot gas it leaves, which cools slowly and is what the flue draws off
    for (const f of ['vx', 'vy', 'T', 'G', 't2', 'a', 'b', 'p', 'div', 'curl']) this[f] = new Float32Array(N);
    this.embers = []; this.tick = 0; this.heat = 0; this.flow = 0;
  }
  sample(f, x, y) { const { w, h } = this; x = Math.max(0, Math.min(w - 1.001, x)); y = Math.max(0, Math.min(h - 1.001, y)); const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = y0 * w + x0; return (f[i] * (1 - fx) + f[i + 1] * fx) * (1 - fy) + (f[i + w] * (1 - fx) + f[i + w + 1] * fx) * fy; }
  advect(s, d) { const { w, h, vx, vy } = this; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; d[i] = this.sample(s, x - vx[i], y - vy[i]); } }
  step() {
    const { w, h, vx, vy, T, curl, p, div, th0, th1 } = this, tk = ++this.tick, cx = (w - 1) / 2, tc = (th0 + th1) / 2;
    // the grate: heat and lift over the bed, patchy along it (hot spots wander slowly), flickering per cell
    for (let y = h - 3; y < h; y++) for (let x = 2; x < w - 2; x++) {
      const i = y * w + x, e = 0.6 + 0.4 * (1 - Math.abs(x - cx) / (cx - 1)), spot = vnoise(x * 0.3, tk * 0.035), r = hash2(x * 7 + tk * 17, y + tk * 31);
      T[i] = Math.max(T[i], Math.min(1, e * (0.35 + 0.8 * spot) * (0.8 + 0.35 * r)));
      vy[i] -= K.up * e * spot; vx[i] += (r - 0.5) * K.jit;
    }
    for (let i = 0; i < w * h; i++) vy[i] -= K.buoy * T[i];
    // the flue's draught: the top rows lean toward the throat and rise up it
    for (let y = 0; y < 7; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x, pull = (1 - y / 7) * K.draught;
      vx[i] += Math.max(-1, Math.min(1, (tc - x) * 0.08)) * pull * 0.5;
      if (x >= th0 && x <= th1) vy[i] -= pull;
    }
    // vorticity confinement puts back the curling tongues the grid smooths away
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; curl[i] = (vy[i + 1] - vy[i - 1] - vx[i + w] + vx[i - w]) * 0.5; }
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      const i = y * w + x; let nx = (Math.abs(curl[i + 1]) - Math.abs(curl[i - 1])) * 0.5, ny = (Math.abs(curl[i + w]) - Math.abs(curl[i - w])) * 0.5;
      const l = Math.hypot(nx, ny) + 1e-5; vx[i] += K.vort * (ny / l) * curl[i]; vy[i] -= K.vort * (nx / l) * curl[i];
    }
    this.advect(vx, this.a); this.advect(vy, this.b); vx.set(this.a); vy.set(this.b);
    for (let i = 0; i < w * h; i++) { vx[i] *= K.damp; vy[i] *= K.damp; }
    this.walls();
    // pressure: walls are Neumann, the throat is open (p = 0)
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; div[i] = (vx[i + 1] - vx[i - 1] + vy[i + w] - vy[i - w]) * 0.5; }
    p.fill(0);
    for (let it = 0; it < 20; it++) {
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; p[i] = (p[i - 1] + p[i + 1] + p[i - w] + p[i + w] - div[i]) * 0.25; }
      for (let y = 0; y < h; y++) { p[y * w] = p[y * w + 1]; p[y * w + w - 1] = p[y * w + w - 2]; }
      for (let x = 0; x < w; x++) { p[(h - 1) * w + x] = p[(h - 2) * w + x]; p[x] = x >= th0 && x <= th1 ? 0 : p[w + x]; }
    }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; vx[i] -= (p[i + 1] - p[i - 1]) * 0.5; vy[i] -= (p[i + w] - p[i - w]) * 0.5; }
    this.walls();
    this.advect(T, this.t2);
    for (let i = 0; i < w * h; i++) T[i] = Math.max(0, this.t2[i] * K.cool - K.drop);
    const Gf = this.G; this.advect(Gf, this.t2);
    for (let i = 0; i < w * h; i++) Gf[i] = Math.max(this.t2[i] * 0.985, T[i]);
    // what leaves by the throat, and the fire's total heat, both smoothed over about a second (the light follows them)
    let out = 0, tot = 0;
    for (let x = th0; x <= th1; x++) { out += Gf[x + w] * Math.max(0, -vy[x + w]); Gf[x] *= 0.5; T[x] *= 0.5; }
    for (let i = 0; i < w * h; i++) tot += T[i];
    const a = 1 / (SIM_HZ * 1.2);
    this.flow += (out - this.flow) * a; this.heat += (tot - this.heat) * a;
    this.stepEmbers();
  }
  walls() {
    const { w, h, vx, vy, th0, th1 } = this;
    for (let y = 0; y < h; y++) { vx[y * w] = 0; vx[y * w + w - 1] = 0; }
    for (let x = 0; x < w; x++) { if (x < th0 || x > th1) vy[x] = Math.max(0, vy[x]); vy[(h - 1) * w + x] = -K.inflow; }
  }
  // embers: born on the bed at hash-chosen moments, carried by the sim's own velocity, cooling as they climb
  stepEmbers() {
    const { w, h, tick: tk } = this;
    if (hash2(tk, 901) < 0.3) this.embers.push({ x: 3 + hash2(tk, 902) * (w - 6), y: h - 3, age: 0, life: 18 + hash2(tk, 903) * 22 });
    for (const e of this.embers) {
      e.x += this.sample(this.vx, e.x, e.y) * 0.9 + (hash2(tk, e.life * 97 | 0) - 0.5) * 0.4;
      e.y += this.sample(this.vy, e.x, e.y) * 0.9 - 0.12;
      e.age++;
    }
    this.embers = this.embers.filter((e) => e.age < e.life && e.y > 0 && e.x > 0 && e.x < w - 1);
  }
  save() { const s = { tick: this.tick, heat: this.heat, flow: this.flow, embers: this.embers.map((e) => ({ ...e })) }; for (const f of ['vx', 'vy', 'T', 'G']) s[f] = this[f].slice(); return s; }
  load(s) { this.tick = s.tick; this.heat = s.heat; this.flow = s.flow; this.embers = s.embers.map((e) => ({ ...e })); for (const f of ['vx', 'vy', 'T', 'G']) this[f].set(s[f]); }
}

// One sim for the whole page: the picture at t is the warmed-up state stepped floor(t * 12) times. Going back in time
// reloads the warm state and steps again, so the same t always gives the same fire.
const GW = 30, GH = 36, TH0 = 12, TH1 = 17;
let SIM = null;
function simAt(t) {
  if (!SIM) {
    const s = new FireSim(GW, GH, TH0, TH1);
    let sum = 0, fsum = 0;
    for (let k = 0; k < 240; k++) { s.step(); if (k >= 120) { sum += s.heat; fsum += s.flow; } }
    SIM = { s, warm: s.save(), n: 0, mean: sum / 120, flowMean: fsum / 120 };
  }
  const n = Math.max(0, Math.floor(t * SIM_HZ + 1e-6));
  if (n < SIM.n) { SIM.s.load(SIM.warm); SIM.n = 0; }
  while (SIM.n < n) { SIM.s.step(); SIM.n++; }
  return SIM;
}

// the heat as drawn: a 3x3 average, so a tongue is a solid body with a rim, not a scatter of cells
const TB = new Float32Array(GW * GH);
function smooth(T) {
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    let a = 0, n = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const xx = x + i, yy = y + j; if (xx < 0 || yy < 0 || xx >= GW || yy >= GH) continue; const w = i || j ? 1 : 2; a += T[yy * GW + xx] * w; n += w; }
    TB[y * GW + x] = a / n;
  }
  return TB;
}

// ---- the firebox, drawn around the sim ---------------------------------------------------------------------------
const box = (fx, fy) => boxGeom(fx, fy, { pw: 19, ph: 42, mw: 13, mt: 32, mb: 6, r: 6 });
// the sim's grid in scene pixels: its bottom row is the grate, its top row the crown above the mouth
const grid = (B) => ({ x0: B.fx - GW / 2, y0: B.fy - 6 - GH });

const FIRE_SIM = {
  box,
  // the plate of version a, bigger, and a flue from its top through the girder (the throat's way out)
  plate(sh, B, Lo) {
    firePlate(sh, B);
    const fx = B.fx, top = B.plate[1], fl0 = fx - 5.5, fl1 = fx + 5.5;
    // the uptake: a conical hood off the plate (r17's transition), then an 11 px stack through the girder
    const cone = (x, y) => { const u = clamp01((top + 1 - y) / 8), hw = 9 - u * 3.5; return Math.min(hw - Math.abs(x - fx), top + 1 - y, y - top + 9); };
    sh([fx - 10, top - 9, fx + 10, top + 1], cone, (x, y, h, o, f) => { o.r = 'steel'; o.t = f.light ? -0.12 : 0.11; o.s = 0.3; }, { depth: 0.75, bevel: 3 });
    sh([fl0 - 1, 10, fl1 + 1, top - 7], (x, y) => Math.min(x - fl0, fl1 - x, y - 10, top - 7 - y), (x, y, h, o, f) => { o.r = 'steel'; o.t = f.light ? -0.12 : 0.11; o.s = 0.3; }, { depth: 0.75, bevel: 5 });
    for (const y of [top - 9, top - 40, top - 72]) sh([fl0 - 3, y - 2, fl1 + 3, y + 2], (x, yy) => Math.min(x - fl0 + 2, fl1 + 2 - x, yy - y + 1.5, y + 1.5 - yy), (x, yy, h, o, f) => iron(x, yy, h, o, f), { depth: 0.74, bevel: 1 });
    bolts(sh, [[fl0 - 1, top - 40], [fl1, top - 40], [fl0 - 1, top - 72], [fl1, top - 72]]);
    sh([fl1, top - 26, fl1 + 6, top - 23], (x, y) => Math.min(x - fl1, fl1 + 6 - x, y - top + 26, top - 23 - y), (x, y, h, o) => { o.r = 'steel'; o.t = 0.1; }, { depth: 0.73, bevel: 0.8 });
  },
  frame(F, flags, P, t, Lo) {
    const B = this.box(P.fire ?? 70, Lo.floorY), [mx0, my0, mx1, my1] = B.mouth, G = grid(B), inM = inMouth(B), mir = !!P.mirror;
    const S = simAt(t), s = S.s, bed = my1 - 4, Tb = smooth(s.T);
    for (let y = my0; y < my1; y++) for (let x = mx0; x < mx1; x++) {
      if (!inM(x, y)) continue;
      const X = mir ? W - 1 - x : x, i = y * W + X, cx = x - G.x0, cy = y - G.y0;
      const heat = Tb[Math.max(0, Math.min(GH - 1, cy)) * GW + Math.max(0, Math.min(GW - 1, cx))], flame = Math.min(1, 1.4 * heat ** 0.6);
      let g;
      // the bed: dark lumps with the hottest light in the gaps between them (the coal photo); flames rise off it
      if (y >= bed) g = 0.22 + 0.78 * coalBed(B, x, y, bed) * (0.75 + 0.25 * Math.min(1, heat));
      else {
        // the sooted crown shows where no flame is; the firebrick just above the bed catches the glow
        const hb = (bed - y) / (bed - my0), joint = ((Math.floor(y / 3) % 2 ? x + 2 : x) % 6 === 0) || y % 3 === 0;
        if (flame < 0.18 && (joint || hb > 0.12 + hash2(x, 5) * 0.1)) { F.ramp[i] = RID.dark; F.glow[i] = 1; F.glowR[i] = RID.soot; continue; }
        g = Math.max(0.2, flame);
      }
      F.ramp[i] = RID.dark; F.glow[i] = g; F.glowR[i] = RID.flame; F.depth[i] = 0.8; F.tone[i] = 0;
    }
    // embers (on the scene grid, so the palette and the in-game dim apply): seen only through the open door
    if (flags.motion) for (const e of s.embers) {
      const x = Math.round(G.x0 + e.x), y = Math.round(G.y0 + e.y);
      if (!inM(x, y)) continue;
      const X = mir ? W - 1 - x : x, i = y * W + X, a = e.age / e.life;
      F.glow[i] = a < 0.4 ? 1 : a < 0.75 ? 0.7 : 0.38; F.glowR[i] = RID.flame;
    }
    // the hood's seam over the plate glows dull red while hot gas goes up; how high the glow climbs follows the draw-off
    { const top = B.plate[1], len = Math.round(2 + 5 * Math.min(1.6, flags.motion ? S.s.flow / S.flowMean : 1));
      for (let y = top - len; y < top; y++) { const hw = Math.round(8 - (top - y) * 0.45); for (let x = B.fx - hw; x <= B.fx + hw; x++) { const X = mir ? W - 1 - x : x; F.glow[y * W + X] = 0.42 - ((top - y) / len) * 0.12; F.glowR[y * W + X] = RID.fire; } } }
    // the light follows the fire's heat, smoothed over a second: it breathes, never blinks
    const r = S.s.heat / S.mean, lightScale = flags.motion ? Math.max(0.92, Math.min(1.08, 1 + 1.0 * (r - 1))) : 1;
    return { box: B, shade: A.lib.plateShade(B, mir), lightScale, flue: flags.motion ? S.s.flow / S.flowMean : 1, mir };
  },
  notes(box, ex) {
    const [mx0, my0, mx1, my1] = ex.box.mouth, fx = ex.box.fx, top = ex.box.plate[1];
    box('K15', ex.box.plate[0], ex.box.plate[1], ex.box.plate[2] - ex.box.plate[0], ex.box.plate[3] - ex.box.plate[1], 'bright mouth, dark plate');
    box('K16', mx0 + 2, my0, mx1 - mx0 - 4, (my1 - my0) * 0.7, 'tongues rise, curl, tear');
    box('K17', fx - 4, my0 + 2, 8, 8, 'embers ride the draught');
    box('K18', mx1 + 2, my1 - 2, 40, 12, 'the room breathes with the fire');
    box('K19', fx - 9, top - 60, 18, 60, 'heat leaves by the flue');
    box('K20', mx0 + 2, my1 - 5, mx1 - mx0 - 4, 5, 'coal colours in CGA');
  },
  // the fire behind the door and the flue's glowing foot (its length moves with the draw-off)
  keepOut(ko, ex) { const [px0, py0, px1, py1] = ex.box.plate; ko(px0, py0, px1 - px0, py1 - py0); ko(ex.box.fx - 9, py0 - 10, 18, 10); },
};

// a2 keeps a's takes except K14 (its embers on the effects layer), which K17 replaces with embers that ride the sim
const TAKES = [
  { id: 'K15', name: 'The bright mouth in a dark plate', area: 'form', refs: ['r4', 'r13', 'r14', 'r15', 'r21'],
    seen: "Through the open firedoor of r13 the coal bed fills an oval 45% of the frame wide; the door flaps and front around it are dull grey iron in shadow (value 0.02–0.2 beside a mouth at 0.7–0.85). Whistler's furnace (r21) is a bright doorway in a mass of dark hatching. r14 shows the firedoor's ring of domed rivets and the crown curving away above the grate; r15's doors are cast panels with a raised rim, hinged at the side, ash-pit doors below.",
    rule: 'A fire reads at a glance when it is the brightest shape in the room, cut out of something dark and heavy; the frame around the mouth must not take the firelight.',
    apply: 'The firebox grows to a 38 × 42 px riveted plate with a 26 × 26 mouth and a cast lip; the plate faces the room, not the fire, so post() takes the fire’s light off it and it stays near black with lit bevels; the door stands open on its left hinge.' },
  { id: 'K16', name: 'Tongues that rise, curl and tear', area: 'motion', refs: ['r20', 'r22', 'r23'],
    seen: "Turner's flames lean with the wind and tear into separate wisps, red at their fringes, yellow-white at their roots. The sprite fires (r22, r23) build a fire from separate teardrop tongues with a 1 px dark-red rim; between frames the tips detach and drift up while the base stays.",
    rule: 'A living fire is tongues that rise, curl and come apart, from a steady bright base; not a blob that pulses in place.',
    apply: "The fire lab's fluid in a 30 × 36 grid behind the mouth (one cell a pixel, 12 steps a second): heat and lift from the grate with hot spots that wander along it, buoyancy, vorticity confinement 0.3 for the curl, cooling 0.965 a step so tongues fade 10–20 px up." },
  { id: 'K17', name: 'Embers ride the draught', area: 'motion', refs: ['r5', 'r13', 'r19'],
    seen: "Wright's bloom throws sparks that follow the hot air up past the hammer; over Loutherbourg's furnaces the sparks go where the smoke goes. In r13 single bright fragments sit loose on top of the bed.",
    rule: 'An ember is carried by the same air as the flame; it has no path of its own.',
    apply: 'Embers are born on the bed at hash-chosen steps, moved each step by the sim’s own velocity at their position, light grey → brown → red as they age, seen only through the door, and drawn off into the throat.' },
  { id: 'K18', name: 'The room breathes with the fire', area: 'light', refs: ['r18', 'r19', 'r5'],
    seen: 'In the slag photo (r18) the only light is the pour: the fumes above it and the floor around it glow in proportion to it and everything else is black. In Loutherbourg the whole sky takes its light from the furnace.',
    rule: 'The warm light is the fire’s own heat, so it rises and falls with the fire, slowly; it never blinks.',
    apply: 'The firebox’s point light is 3.0 × (1 + 1.2 (H − H̄)/H̄), clamped to ±10%, where H is the sim’s total heat smoothed over 1.2 s and H̄ its mean in the warm-up.' },
  { id: 'K19', name: 'Heat leaves by the flue', area: 'form', refs: ['r16', 'r17'],
    seen: 'The donkey boiler (r17) has its firedoor at the base and its uptake rising straight from the top; in r16 the boiler fronts sit under the brick setting with the flue breeching above them.',
    rule: 'A firebox needs a way out for its gases: show the flue, and let the fire lean toward it.',
    apply: 'A 7 px steel flue on flanges rises from the plate through the girder. The sim’s crown is closed except its throat (pressure held at 0, a draught pulling the top rows in); a slow hot-gas field G leaves there, and the flue’s foot glows dull red over a length that follows the draw-off.' },
  { id: 'K20', name: 'The coal photo’s colours, snapped to CGA', area: 'palette', refs: ['r13', 'r22', 'r5'],
    seen: 'Median-cut on the mouth of r13: dark lumps #541c12 20%, red #b6340e 17%, orange #d9561a 16%, orange-yellow #eea437 18%, yellow #f8ef5d 17%, near-white #fafbc3 12%: the hottest light is in the gaps between lumps.',
    rule: 'Fire is black lumps, dark red, CGA brown for the orange body and yellow only in the hottest gaps; behind the props it stops at brown (S2).',
    apply: 'A flame ramp black, red, red, brown, brown, yellow, yellow for the mouth only (K8’s no-yellow rule still holds for the room); flame~s2 black, red, brown, brown. The bed is lumps with the gaps hottest, the tongues the sim’s heat.' },
];
SCENES['kernel/a2'] = {
  ...A,
  title: 'Kernel: the rope-drive engine room, live fire',
  name: 'Engine room, live fire',
  card: 'The engine room of version a with its fire alive: the firebox door stands open and the fire inside is a live fluid, tongues rising off the coal and curling up toward the flue, embers carried by the same draught, the room’s warm light rising and falling with the fire’s heat. Cast iron, brick, rope and oil; the drive turns as before.',
  fire: FIRE_SIM,
  ramps: {
    ...A.ramps,
    // the live fire's heat (K20): the coal photo's colours snapped to CGA; yellow only for the hottest step, inside the
    // door; the in-game ramp stops at brown (S2)
    flame: ['#000000', '#aa0000', '#aa5500', '#aa5500', '#ffff55', '#ffff55', '#ffff55'],
    'flame~s2': ['#000000', '#aa0000', '#aa5500', '#aa5500'],
  },
  takes: [...A.takes.filter((k) => k.id !== 'K14' && k.id !== 'K15'), ...TAKES],
  landed: (() => { const l = { ...A.landed }; delete l.K14; return Object.assign(l, {
    K4: 'yes: the fire is now the brightest thing in the room (yellow cores, brown bodies); its pool, tighter this round (radius 260), turns the brick and floor red near the firebox and the far right falls to black; the lamp (K13) lights the right half.',
    K15: 'yes: a 26 × 26 round-topped mouth with a light lip in a dark-grey riveted plate (it takes almost none of the fire’s light); at 300 px it reads as a lit firedoor. The open door leaf is only 4 px wide edge-on at the plate’s left and barely shows; a visible leaf would need room the composition does not have.',
    K16: 'yes: across motion 0–3 the tongues change shape and place, rise, lean and break off at the top, from a steady bright bed; the 3 × 3 smoothing of the drawn heat closed the black holes the reviewer saw inside the bodies. In the game they stay as red and brown tongues.',
    K17: 'partly: embers rise from the bed on the sim’s velocity and curl toward the throat, but they live only inside the door window, one scene pixel each, so they read at full size and not at a glance.',
    K18: 'partly: the light rises and falls with the smoothed heat (±8%), slowly; at palette scale it shows as a few brick-edge pixels changing between red and black every second or two, not as a visible brightening.',
    K19: 'partly: an 11 px stack on a conical hood rises from the plate through the girder and the sim draws its gas to the throat; the hood’s seam glows dull red over 2–9 px following the draw-off. Nothing leaves visibly at the ceiling.',
    K20: 'yes: black lumps, red, brown bodies and yellow cores in the gaps and roots, about the photo’s proportions; the room keeps K8 (yellow appears only inside the door); behind the props the flame stops at brown.',
  }); })(),
};
}
