// ---- page ----------------------------------------------------------------------------------------------------------
// One section per layer, one viewer per section: pick a version of the set piece (A, B, C…), a shot (its
// compositions, shown in colour) and a pass (the game today, forms, light, texture and motion, in the game). An
// annotation layer marks where each take landed in the picture. A version that throws shows its error in its layer's
// section and in window.SP_ERRORS; tools/check.mjs fails on any.
// Titles mode (round 15, build.py --titles): each layer's accepted version at its accepted shot, in the game, with
// its title variants (scene.titles) as thumbnails; the owner picks one per layer. window.SP_TITLE[layer] is the variant
// the scene shows, window.SP_TITLE_MODE 'endless' shows the Endless name on layers with two names.
// the props page (round 18) is the titles page's layout (accepted versions only) with props in place of title variants
const PROPS = window.SP_MODE === 'props';
const TITLES = window.SP_MODE === 'titles' || PROPS;
const CRIT = !!window.SP_CRITTERS, THING = CRIT ? 'critter' : 'prop'; // the critters page (build.py --critters): the props page, listing and marking only critters
const thingsOf = (layer) => P3.of(layer).filter((d) => !CRIT || d.mount === 'roam');
window.SP_PROP = {}; window.SP_PROP_DAY = {};
const PFB_KEY = window.SP_CRITTERS ? 'nullion.fidelity.cfeedback.2' : 'nullion.fidelity.pfeedback.1', PROP_THUMB_T = 1.5;
const PFB = JSON.parse((() => { try { return localStorage.getItem(PFB_KEY); } catch { return null; } })() ?? '{}'); // layer -> prop id -> { mark, text }
// what the owner accepted on 2026-12-22 (feedback/critters-2026-12-22.txt) opens accepted
const CRIT_ACC = {"internet": ["crit-internet", "crit-internet-drone"], "application": ["crit-songbird", "crit-butterfly"], "bytecode": ["crit-bytecode", "crit-opcodebyte"], "runtime": ["crit-helper"], "libraries": ["crit-bookworm"], "linker": ["crit-linker"], "userspace": ["crit-daemon"], "kernel-entry": ["crit-kernel-entry-alt"], "kernel-vfs": ["crit-kernel-entry@kernel-vfs"], "drivers": ["crit-beetle@drivers"], "vmm": ["crit-vmm"], "ring-1": ["r1-wisp", "r1-beetle", "r1-sentinel"], "ept": ["crit-ept"], "ring-2": ["crit-ghost"], "smram": ["crit-smram"], "ring-3": ["crit-mote"], "microcode": ["crit-uarch@microcode"], "uarch": ["crit-uarch"], "rtl": ["crit-rtl"], "cmos": ["crit-cmos", "crit-cmos-pair"], "litho": ["crit-litho"], "bandgap": ["crit-bandgap"], "landauer": ["crit-demon"]}, CRIT_ACC_LAYERS = ["internet", "application", "bytecode", "runtime", "libraries", "vmm", "ring-1", "ring-3", "microcode", "uarch", "rtl", "cmos"];
if (CRIT) for (const [l, ids] of Object.entries(CRIT_ACC)) for (const id of ids) { PFB[l] ??= {}; PFB[l][id] ??= { mark: 'accept', text: '' }; }
const TITLE_KEY = 'nullion.fidelity.titles.1', TITLE_MODE_KEY = 'nullion.fidelity.titlemode', CASE_KEY = 'nullion.fidelity.titlecase';
// the letter case per layer (round 16): scenes that declare titleCase read window.SP_TITLE_CASE through TK.cased
const CASE_NAMES = { as: 'As designed', upper: 'UPPERCASE', title: 'Title Case', lower: 'lowercase' };
const TITLE_THUMB_T = 1.5; // the moment of the loop the title thumbnails show
const STAGES = [
  { key: 'today', name: 'The game today' },
  { key: 'v1', name: 'Forms', flags: { light: false, tex: false, motion: false } },
  { key: 'v2', name: 'Light', flags: { light: true, tex: false, motion: false } },
  { key: 'v3', name: 'Texture and motion', flags: { light: true, tex: true, motion: true } },
  { key: 'props', name: 'In the game', flags: { light: true, tex: true, motion: true, s2: true } },
  { key: 'props3d', name: 'In the game, new props (picked shot)', flags: { light: true, tex: true, motion: true, s2: true } },
  { key: 'v3g', name: 'Texture and motion, graded', flags: { light: true, tex: true, motion: true } },
  { key: 'p3', name: 'In the game, props in place', flags: { light: true, tex: true, motion: true, s2: true } }, // the props page: the props are in the scene itself
];
// the passes the layer's grade (grade.js) applies to; a grade other than Game today draws them without the in-game dim
const GRADED = new Set(['props', 'props3d', 'v3g', 'p3']);
const NO_DIM = { light: true, tex: true, motion: true, s2: false };
const STAGE = Object.fromEntries(STAGES.map((s) => [s.key, s]));
const LAYER_NAMES = { internet: 'Internet', browser: 'Browser', application: 'Application', bytecode: 'Bytecode', jit: 'JIT compiler',
  runtime: 'Runtime (Garbage collector in Endless)', libraries: 'Libraries', linker: 'Dynamic linker', userspace: 'OS userspace',
  kernel: 'Kernel (Daily)', 'kernel-entry': 'System call entry', 'kernel-vfs': 'Virtual file system', 'kernel-mm': 'Memory management',
  'kernel-block': 'Block layer', 'kernel-sched': 'Scheduler', 'kernel-arch': 'Interrupts', drivers: 'Drivers', 'bus-fabric': 'PCI Express',
  firmware: 'Firmware (UEFI)', vmm: 'Virtual devices', 'ring-1': 'Ring −1 (Hypervisor)', ept: 'Extended page tables',
  'ring-2': 'Ring −2 (System Management Mode)', smram: 'SMRAM', 'ring-3': 'Ring −3 (Management Engine)', 'me-minix-user': 'MINIX 3 userspace',
  'me-minix-kern': 'MINIX 3 microkernel', microcode: 'Microcode', uarch: 'Microarchitecture', rtl: 'Logic gates', cmos: 'Transistors',
  litho: 'Silicon lattice', bandgap: 'Band gap', landauer: 'Landauer limit' };
const AREAS = { form: 'form', light: 'light', texture: 'texture', palette: 'palette', motion: 'motion' };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const KIND = { real: 'the real thing', master: 'master work', cg: 'CG and games', material: 'material' };

// a 3t version (three/kit.js) writes its material ids into F.ramp while the page's target is set
// ---- visibility (round 18, owner 2026-12-22: "the current outstanding issue is differentiating props and critters from
// setpieces and environments. present a section of the page at the top to deliberate on that with options for improving
// visibility ... ideally this control panel should propagate to the whole page, but each layer has its own for small
// tweaks"). The page's settings apply to every layer; a layer with its own settings uses them instead.
// [label, min, max, step, default]; oc is the outline's colour
const VIS = {
  dim: ['Set piece light', 0.4, 1, 0.01, 0.74], mute: ['Set piece colour, muted', 0, 1, 0.01, 0],
  lift: ['Props and critters, brighter', 0, 0.8, 0.01, 0.1], pop: ['Props and critters, more colourful', 0, 1, 0.01, 0],
  bloom: ['Bloom strength', 0, 2.5, 0.01, 0.95], radius: ['Bloom size (pixels)', 1, 6, 0.1, 2.6],
  critter: ['Critters’ bloom, as a share of the props’', 0, 1, 0.01, 0.3], outline: ['Outline', 0, 1, 0.01, 0.55],
};
const VIS_OC = { dark: 'dark', light: 'light', own: 'its own colour, bright' };
const VIS_DEF = () => ({ ...Object.fromEntries(Object.entries(VIS).map(([k, d]) => [k, d[4]])), oc: 'dark' });
// settled (owner, 2026-12-22: "outlining works, just with the thinner outline"): the defaults are the Outlined look with
// the outline at 0.55 (a lighter ring reads thinner at one pixel); the presets stay as starting points for a layer's own
const VIS_PRESETS = {
  now: ['Settled: thin outline', 'A one-pixel dark outline at about half strength, props a little brighter, the soft bloom.', {}],
  bloomonly: ['Bloom only', 'The dim, then a soft bloom from each prop and a lighter one from each critter; no outline.', { outline: 0, lift: 0 }],
  step: ['Set piece steps back', 'The room darker and its colour muted; props and critters as they are.', { dim: 0.6, mute: 0.45 }],
  glow: ['Stronger glow', 'A brighter, wider bloom, critters glowing nearly as much as props.', { bloom: 1.8, radius: 3.6, critter: 0.6 }],
  outline: ['Strong outline', 'The dark one-pixel outline at full strength.', { outline: 0.9 }],
  spot: ['Spotlit', 'Props and critters brighter and more colourful, the room a little darker and muted.', { lift: 0.3, pop: 0.5, dim: 0.64, mute: 0.3, bloom: 0.7 }],
};
const FXPICK_KEY = 'nullion.fidelity.fxpick';
const fxPicks = () => ({ ...P3FX.RECOMMENDED, ...JSON.parse(lsGet(FXPICK_KEY) ?? '{}') }); // the recommendation until picked
const VIS_KEY = 'nullion.fidelity.vis', VIS_LAYER_KEY = (l) => 'nullion.fidelity.vis.' + l;
function checkVis(v, where) {
  for (const [k, d] of Object.entries(VIS)) if (!(typeof v[k] === 'number' && v[k] >= d[1] - 1e-9 && v[k] <= d[2] + 1e-9)) throw new Error(`${where}: visibility ${k} = ${v[k]}, want ${d[1]}..${d[2]}`);
  if (!VIS_OC[v.oc]) throw new Error(`${where}: outline colour ${v.oc}`);
  for (const k of Object.keys(v)) if (k !== 'oc' && !VIS[k]) throw new Error(`${where}: unknown visibility field ${k}`);
  return v;
}
const visPage = () => { const j = lsGet(VIS_KEY); return checkVis(j ? { ...VIS_DEF(), ...JSON.parse(j) } : VIS_DEF(), 'the page'); };
const visOwn = (l) => { const j = lsGet(VIS_LAYER_KEY(l)); return j ? checkVis({ ...VIS_DEF(), ...JSON.parse(j) }, l) : null; };
const visFor = (l) => visOwn(l) ?? visPage();
const visText = (v) => { const d = VIS_DEF(), ch = Object.keys(VIS).filter((k) => Math.abs(v[k] - d[k]) > 1e-9).map((k) => `${VIS[k][0].toLowerCase()} ${+v[k].toFixed(2)}`); if (v.outline > 0) ch.push(`outline colour ${VIS_OC[v.oc]}`); return ch.length ? ch.join(', ') : 'as now'; };
const lum3 = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b;
/** Before the grade: the set piece's colour muted; props and critters brighter and more colourful (mask 1 prop, 2 critter). */
function visPre(canvas, mask, v) {
  if (!mask && !v.mute) return;
  if (!v.mute && !v.lift && !v.pop) return;
  const g = canvas.getContext('2d', { willReadFrequently: true }), img = g.getImageData(0, 0, W, H);
  visPreData(img.data, W * H, mask, v); g.putImageData(img, 0, 0);
}
function visPreData(d, n, mask, v) {
  const lit = mask && (v.lift || v.pop), k = 1 + v.pop, m = 1 + v.lift; if (!v.mute && !lit) return;
  for (let i = 0; i < n; i++) {
    if (!(mask && mask[i])) { if (v.mute) { const p = i * 4, r = d[p], gg = d[p + 1], b = d[p + 2], L = lum3(r, gg, b); d[p] = r + (L - r) * v.mute; d[p + 1] = gg + (L - gg) * v.mute; d[p + 2] = b + (L - b) * v.mute; } continue; }
    const p = i * 4, r = d[p], gg = d[p + 1], b = d[p + 2], L = lum3(r, gg, b);
    d[p] = Math.min(255, (L + (r - L) * k) * m); d[p + 1] = Math.min(255, (L + (gg - L) * k) * m); d[p + 2] = Math.min(255, (L + (b - L) * k) * m);
  }
}
/** Add a W x H x 3 field to a finer frame, blended between its pixels, times k; where `mask` is set, times km. Only where the field has something. */
const SMOOTHS = new Map(); // where each finer pixel falls on the field, per size
function smoothAt(w, h, gw, gh) {
  const key = `${w} ${h} ${gw} ${gh}`; let q = SMOOTHS.get(key); if (q) return q;
  q = { X: new Int32Array(w), AX: new Float32Array(w), A: new Float64Array(w * 3), B: new Float64Array(w * 3) }; SMOOTHS.set(key, q);
  for (let x = 0; x < w; x++) { const fx = Math.max(0, Math.min(gw - 1.001, ((x + 0.5) * gw) / w - 0.5)); q.X[x] = fx | 0; q.AX[x] = fx - q.X[x]; }
  return q;
}
function addSmooth(d, w, h, a, k, mask = null, km = k, gw = W, gh = H) {
  const at = smoothAt(w, h, gw, gh), { X, AX } = at, W3 = gw * 3, lo = new Int32Array(gh).fill(gw), hi = new Int32Array(gh).fill(-1); let A = at.A, B = at.B, ra = -1, rb = -1; // A, B: two rows of the field, already blended across
  for (let y = 0; y < gh; y++) { const r = y * W3, e = r + W3; let x = r; while (x < e && !a[x]) x++; if (x === e) continue; lo[y] = ((x - r) / 3) | 0; x = e - 1; while (!a[x]) x--; hi[y] = ((x - r) / 3) | 0; }
  const across = (R, y) => { const o = y * W3; for (let x = 0, q = 0; x < w; x++, q += 3) { const j = o + X[x] * 3, ax = AX[x], bx = 1 - ax; R[q] = a[j] * bx + a[j + 3] * ax; R[q + 1] = a[j + 1] * bx + a[j + 4] * ax; R[q + 2] = a[j + 2] * bx + a[j + 5] * ax; } };
  for (let y = 0; y < h; y++) {
    const fy = Math.max(0, Math.min(gh - 1.001, ((y + 0.5) * gh) / h - 0.5)), y0 = fy | 0, ay = fy - y0, by = 1 - ay, l = Math.min(lo[y0], lo[y0 + 1]) - 1, r = Math.max(hi[y0], hi[y0 + 1]); if (r < 0) continue;
    if (ra !== y0) { if (rb === y0) { const t = A; A = B; B = t; ra = y0; rb = -1; } else { across(A, y0); ra = y0; } }
    if (rb !== y0 + 1) { across(B, y0 + 1); rb = y0 + 1; }
    let x = 0; while (x < w && X[x] < l) x++;
    for (let q = x * 3, i = y * w + x, p = i * 4; x < w && X[x] <= r; x++, q += 3, i++, p += 4) {
      const q0 = A[q] * by + B[q] * ay, q1 = A[q + 1] * by + B[q + 1] * ay, q2 = A[q + 2] * by + B[q + 2] * ay; if (!q0 && !q1 && !q2) continue;
      const s = mask !== null && mask[i] ? km : k; if (q0) d[p] = d[p] + q0 * s; if (q1) d[p + 1] = d[p + 1] + q1 * s; if (q2) d[p + 2] = d[p + 2] + q2 * s;
    }
  }
}
/** A gaussian over a W x H x 3 field, across then down, in place; only round what is not black. */
const BLURS = new Map(), BLK = 24; // per size: the field blurred across, with r empty rows above and below it; which blocks of 8 pixels of a row hold anything
function blurField(a, BK, gw = W, gh = H) {
  const { r } = BK, k = (BK.f ??= Float64Array.from(BK.k)), n = 2 * r + 1, W3 = gw * 3, nb = Math.ceil(W3 / BLK), key = `${gw} ${gh} ${r}`; let Q = BLURS.get(key);
  if (!Q) BLURS.set(key, (Q = { b: new Float32Array(W3 * (gh + 2 * r)), row: new Float64Array(W3), on: new Uint8Array(nb * (gh + 2 * r)) }));
  const { b, row, on } = Q;
  for (let y = 0; y < gh; y++) { const o = y * W3; let lo = gw, hi = -1;
    for (let x = 0; x < gw; x++) { const s = o + x * 3, c0 = a[s], c1 = a[s + 1], c2 = a[s + 2]; if (!c0 && !c1 && !c2) continue; if (hi < 0) { row.fill(0); lo = x; } hi = x;
      for (let t = Math.max(0, x - r), e = Math.min(gw - 1, x + r), i = t * 3, q = x - t + r; t <= e; t++, i += 3, q--) { const f = k[q]; row[i] += c0 * f; row[i + 1] += c1 * f; row[i + 2] += c2 * f; } }
    if (hi < 0) continue; const B = (y + r) * W3, z = (y + r) * nb;
    for (let c = Math.floor((Math.max(0, lo - r) * 3) / BLK), e = Math.min(W3, (hi + r + 1) * 3); c * BLK < e; c++) { let any = 0; for (let i = c * BLK, f = Math.min(W3, i + BLK); i < f; i++) { const q = row[i]; if (q) any = 1; b[B + i] = q; } on[z + c] = any; } }
  // down: what is empty adds nothing, so only blocks with something above, at or below them are summed, always from the top down
  const [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16] = k, w2 = W3 * 2, w3 = W3 * 3, w4 = W3 * 4, w5 = W3 * 5, w6 = W3 * 6, w7 = W3 * 7, w8 = W3 * 8;
  for (let y = 0; y < gh; y++) for (let c = 0; c < nb; c++) { let any = 0; for (let t = 0, z = y * nb + c; t < n; t++, z += nb) any |= on[z];
    const i0 = c * BLK, i1 = Math.min(W3, i0 + BLK), o = y * W3; if (!any) { a.fill(0, o + i0, o + i1); continue; }
    if (r === 8) for (let i = o + i0, m = i + w8, e = o + i1; i < e; i++, m++) { const l = m + w8; a[i] = b[i] * k0 + b[i + W3] * k1 + b[i + w2] * k2 + b[i + w3] * k3 + b[i + w4] * k4 + b[i + w5] * k5 + b[i + w6] * k6 + b[i + w7] * k7 + b[m] * k8 + b[m + W3] * k9 + b[m + w2] * k10 + b[m + w3] * k11 + b[m + w4] * k12 + b[m + w5] * k13 + b[m + w6] * k14 + b[m + w7] * k15 + b[l] * k16; }
    else for (let i = o + i0, e = o + i1; i < e; i++) { let s = 0; for (let t = 0, j = i; t < n; t++, j += W3) s += b[j] * k[t]; a[i] = s; } }
  for (let y = 0; y < gh; y++) for (let c = 0, z = (y + r) * nb; c < nb; c++) if (on[z + c]) { on[z + c] = 0; const B = (y + r) * W3 + c * BLK; b.fill(0, B, Math.min(B + BLK, (y + r + 1) * W3)); }
}
const BKS = new Map();
const bkernel = (sigma) => { const q = Math.round(sigma * 10); if (!BKS.has(q)) { const r = Math.ceil(sigma * 3), k = []; let s = 0; for (let i = -r; i <= r; i++) { const x = Math.exp(-(i * i) / (2 * sigma * sigma)); k.push(x); s += x; } BKS.set(q, { r, k: k.map((x) => x / s) }); } return BKS.get(q); };
/** After the grade: the bloom (owner: "give them more bloom when rendered. i quite liked that effect"), every prop pixel
 * giving off its own colour blurred (a gaussian), added over the palette like the grade's bloom, stronger around a prop
 * than on it; critters a share of it (the game's critters do not glow); then the outline. */
/** How bright the outline round a layer's critters is, for a layer with `rim` in its play.js (owner, 2026-12-24: the bright one was "slightly too outlined ... drop it in favor of a slider to configure"):
 * null = the settled dark line, else 0 to 1, from that line to one in the critter's own colour, lit up. A prop, and a pair that is still its prop, keeps the dark line (their pixels are flagged in the fx mask, props3t-critters.js). */
const rimFor = (l) => { if (!window.P3C?.L[l]?.rim) return null; const k = window.P3C.rim ?? 0; if (!(k >= 0 && k <= 1)) throw new Error(`the outline's strength ${k}`); return k || null; };
function visPost(canvas, mask, v, rim = null, fx = null) {
  if (!mask) return; // this frame showed no prop
  if (canvas.width !== W || canvas.height !== H) throw new Error(`props visibility wants a ${W}x${H} frame, got ${canvas.width}x${canvas.height}`);
  const g = canvas.getContext('2d', { willReadFrequently: true }), img = g.getImageData(0, 0, W, H), d = img.data;
  if (v.bloom > 0) {
    const BK = bkernel(v.radius), a = new Float32Array(W * H * 3);
    for (let i = 0; i < W * H; i++) if (mask[i]) { const s = mask[i] === 2 ? v.critter : 1; for (let c = 0; c < 3; c++) a[i * 3 + c] = (d[i * 4 + c] / 255) * s; }
    blurField(a, BK);
    for (let i = 0; i < W * H; i++) { const k = (mask[i] ? 0.37 : 1) * v.bloom * 255; for (let c = 0; c < 3; c++) d[i * 4 + c] = Math.min(255, d[i * 4 + c] + a[i * 3 + c] * k); }
  }
  if (v.outline > 0) { // a 1 px ring just outside each prop and critter
    const src = d.slice();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x; if (mask[i]) continue;
      let n = -1; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H && mask[yy * W + xx]) { n = yy * W + xx; break; } }
      if (n < 0) continue;
      const lit = rim && mask[n] === 2 && !fx?.[n], k = lit ? v.outline + (0.85 - v.outline) * rim : v.outline, oc = lit ? 'own' : v.oc, col = oc === 'dark' ? [10, 12, 18] : oc === 'light' ? [242, 244, 248] : (() => { const r = src[n * 4], gg = src[n * 4 + 1], b = src[n * 4 + 2], m = Math.max(r, gg, b, 1); return [r / m * 255, gg / m * 255, b / m * 255]; })(); if (lit) for (let c = 0; c < 3; c++) col[c] = [10, 12, 18][c] * (1 - rim) + col[c] * rim;
      for (let c = 0; c < 3; c++) d[i * 4 + c] = d[i * 4 + c] + (col[c] - d[i * 4 + c]) * k;
    }
  }
  g.putImageData(img, 0, 0);
}
/** visPost for a finer frame: the glow is the same size in the picture, so it is blurred at the game's size and blended
 * up; the outline is `width` of the finer pixels. */
const GRIDS = new Map(); // how many finer pixels each of the glow's own holds, per size
function visPostHi(d, w, h, mask, v, width, rim = null, fx = null, gw = W, gh = H) { // d: the w x h picture's pixels; gw x gh: the glow’s own grid, a game pixel each
  if (v.bloom > 0) {
    const key = `${w} ${h} ${gw} ${gh}`; let Q = GRIDS.get(key);
    if (!Q) { Q = { n: new Uint16Array(gw * gh), cx: Int32Array.from({ length: w }, (_, x) => Math.floor((x * gw) / w)), a: new Float32Array(gw * gh * 3) }; GRIDS.set(key, Q); for (let y = 0; y < h; y++) { const yy = Math.floor((y * gh) / h) * gw; for (let x = 0; x < w; x++) Q.n[yy + Q.cx[x]]++; } }
    const { n, cx, a } = Q; a.fill(0);
    for (let y = 0, i = 0; y < h; y++) { const yy = Math.floor((y * gh) / h) * gw; for (let x = 0; x < w; x++, i++) if (mask[i]) { const j = (yy + cx[x]) * 3, p = i * 4, s = mask[i] === 2 ? v.critter : 1; a[j] += (d[p] / 255) * s; a[j + 1] += (d[p + 1] / 255) * s; a[j + 2] += (d[p + 2] / 255) * s; } }
    for (let j = 0, q = 0; j < gw * gh; j++, q += 3) if (a[q] || a[q + 1] || a[q + 2]) { a[q] /= n[j]; a[q + 1] /= n[j]; a[q + 2] /= n[j]; }
    blurField(a, bkernel(v.radius), gw, gh);
    addSmooth(d, w, h, a, v.bloom * 255, mask, 0.37 * v.bloom * 255, gw, gh);
  }
  if (!(v.outline > 0 && width > 0)) return;
  const DARK = [10, 12, 18], lo = new Int32Array(h).fill(w), hi = new Int32Array(h).fill(-1); // where each row's masked pixels begin and end: the outline is within `width` of them
  for (let y = 0; y < h; y++) { const r = y * w, e = r + w; let x = r; while (x < e && !mask[x]) x++; if (x === e) continue; const l = x - r - width; x = e - 1; while (!mask[x]) x--; const g = x - r + width;
    for (let q = Math.max(0, y - width); q <= Math.min(h - 1, y + width); q++) { if (l < lo[q]) lo[q] = l; if (g > hi[q]) hi[q] = g; } }
  for (let y = 0; y < h; y++) for (let x = Math.max(0, lo[y]), e = Math.min(w - 1, hi[y]), i = y * w + x; x <= e; x++, i++) {
    if (mask[i]) continue;
    let n = -1; for (let r = 1; r <= width && n < 0; r++) { if (x + r < w && mask[i + r]) n = i + r; else if (x >= r && mask[i - r]) n = i - r; else if (y + r < h && mask[i + r * w]) n = i + r * w; else if (y >= r && mask[i - r * w]) n = i - r * w; }
    if (n < 0) continue;
    // a masked pixel is never outlined over, so its own colour can be read from the picture being changed
    const lit = rim && mask[n] === 2 && !fx?.[n], k = lit ? v.outline + (0.85 - v.outline) * rim : v.outline, oc = lit ? 'own' : v.oc, p = i * 4; let col = DARK;
    if (oc === 'light') col = [242, 244, 248]; else if (oc !== 'dark') { const r = d[n * 4], gg = d[n * 4 + 1], b = d[n * 4 + 2], m = Math.max(r, gg, b, 1); col = [r / m * 255, gg / m * 255, b / m * 255]; }
    if (lit) for (let c = 0; c < 3; c++) col[c] = DARK[c] * (1 - rim) + col[c] * rim;
    d[p] += (col[0] - d[p]) * k; d[p + 1] += (col[1] - d[p + 1]) * k; d[p + 2] += (col[2] - d[p + 2]) * k;
  }
}
/** The controls: presets and sliders for one visibility (the page's or a layer's); onChange(v) after every change. */
function visControls(el, get, onChange) {
  const render = () => {
    const v = get();
    el.innerHTML = `<div class="vis-presets">${Object.entries(VIS_PRESETS).map(([k, [n, h]]) => `<button type="button" data-preset="${k}" title="${esc(h)}">${esc(n)}</button>`).join('')}</div>
      <div class="vis-sliders">${Object.entries(VIS).map(([k, [n, lo, hi, st]]) => `<label>${esc(n)} <input type="range" data-k="${k}" min="${lo}" max="${hi}" step="${st}" value="${v[k]}"><output>${+v[k].toFixed(2)}</output></label>`).join('')}
      <label>Outline colour <select data-oc>${Object.entries(VIS_OC).map(([k, n]) => `<option value="${k}"${k === v.oc ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label></div>`;
  };
  el.addEventListener('click', (e) => { const k = e.target.dataset?.preset; if (!k) return; onChange(checkVis({ ...VIS_DEF(), ...VIS_PRESETS[k][2] }, 'preset ' + k)); render(); });
  el.addEventListener('input', (e) => { const k = e.target.dataset?.k; if (!k) return; e.target.nextElementSibling.textContent = +Number(e.target.value).toFixed(2); onChange(checkVis({ ...get(), [k]: Number(e.target.value) }, 'slider')); });
  el.addEventListener('change', (e) => { if (e.target.dataset?.oc === undefined) return; onChange(checkVis({ ...get(), oc: e.target.value }, 'outline colour')); });
  render(); return { render };
}
function kitTarget(F, ids, ramps, shadows) { if (typeof T3 !== 'undefined') T3.target(F, ids, ramps, shadows); }
function makeCanvas(w, h, scale) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.style.width = w * scale + 'px'; c.style.height = h * scale + 'px'; return c; }

function propsLayer(sc, keepOut) {
  // the layer's real props, scattered like a band would (deterministic), drawn on top; never inside the version's
  // keepOut rectangles (its moving parts, over their whole travel)
  kit.setPaint(sc.mode === 'full' ? 'full' : sc.mode, undefined);
  const defs = V4_LIBRARIES[sc.layer].near.filter((d) => !d.text);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const placed = [];
  for (let k = 0, tries = 0; placed.length < 11 && tries < 200; tries++, k++) {
    const def = defs[Math.floor(hash2(k, 77) * defs.length)], b = kit.baked(def, 0, 0);
    const x = Math.round(hash2(k, 13) * (W - b.width)), y = Math.round(10 + hash2(k, 29) * (H - b.height - 14));
    if (Math.abs(x + b.width / 2 - W / 2) < 22) continue; // cursor lane
    if (placed.some(([px, py, pw, ph]) => x < px + pw + 4 && px < x + b.width + 4 && y < py + ph + 4 && py < y + b.height + 4)) continue;
    if (keepOut.some((k) => x < k.x + k.w && k.x < x + b.width && y < k.y + k.h && k.y < y + b.height)) continue;
    placed.push([x, y, b.width, b.height]); g.drawImage(b, x, y);
  }
  return c;
}

// An offscreen renderer for one version: draw(stage, P, t) -> the scene's `extra` (with .notes for annotations).
function makeRenderer(id) {
  const sc = SCENES[id];
  if (!sc) throw new Error(`${id} is listed but scenes/${id}.js did not register SCENES['${id}']`);
  const layer = id.split('/')[0]; PAGE.cur = layer; // the layer's own Colours (DEPTH) while it compiles and draws
  const F = new Frame(), RC = compileRamps(sc);
  const main = document.createElement('canvas'); main.width = W; main.height = H;
  const g = main.getContext('2d', { willReadFrequently: true });
  const fx = document.createElement('canvas'); fx.width = W * 2; fx.height = H * 2;
  const gf = fx.getContext('2d', { willReadFrequently: true });
  const img = g.createImageData(W, H);
  const props = new Map(); // keyed by shot: the keep-out moves with the composition
  const tune = () => { PAGE.cur = layer; T3.setDepth(DEPTH()); T3.setS2Style('rich'); T3.setRichDim(visFor(layer).dim); }; // how the kit draws the props page
  const gradeCache = new Map(); // shot -> { mask, palette } for the grade
  return {
    id, sc, RC, main, fx, F, names: rampNames(RC),
    /** The grade's prop mask and palette for a shot drawn at `stageKey` (draw it first). */
    gradeInfo(stageKey, P) {
      const k = stageKey === 'props' ? P : null;
      if (!gradeCache.has(k)) {
        let mask = null;
        if (k) {
          const d = props.get(P).getContext('2d').getImageData(0, 0, W, H).data; mask = new Uint8Array(W * H);
          for (let i = 0; i < W * H; i++) mask[i] = d[i * 4 + 3] > 0 ? 1 : 0;
        }
        gradeCache.set(k, { mask, palette: gradePalette(RC, main, mask) });
      }
      return gradeCache.get(k);
    },
    /** The props page's scene at a finer size (T3's scale or SP_PHONE, set by the caller), without the game-size frame: nothing drawn in the engine is seen under it.
     * later: do not wait for the graphics chip. Returns { ready(), finish() -> T3.lastHi() }, its `lo` and `md` set when the scene painted on its frame afterwards. */
    /** Build what this picture needs, for `ms`: whether it is done (T3.compile); nothing is drawn. */
    prime(P, t, upTo, ms) { tune(); RID = RC.ids; const fl = STAGE.p3.flags, ex = sc.render(F, fl, P, t); return T3.compile(() => sc.postSnap.call(sc, { width: W, height: H, data: new Uint8ClampedArray(W * H * 4) }, fl, P, t, ex, sc), upTo, ms); },
    fine(P, t, later, mats) {
      tune();
      if (!id.endsWith('3t') || sc.post) throw new Error(`${id}: a finer frame is for a three.js scene`);
      const fl = STAGE.p3.flags, phone = !!window.SP_PHONE; RID = RC.ids; let ex, after = false;
      const paper = { width: W, height: H, get data() { after = true; return paper.d ??= new Uint8ClampedArray(W * H * 4); } }; // a scene that reaches for the pixels wants to paint on them
      const job = T3.shoot(() => { ex = sc.render(F, fl, P, t); if (ex.propMask) throw new Error(`${id}: a finer frame takes no mask`); if (mats) kitTarget(F, RC.ids, sc.rampsGame ?? sc.ramps); try { sc.postSnap.call(sc, paper, fl, P, t, ex, sc); } finally { kitTarget(null); } }, later);
      return { ready: job.ready, finish() {
        if (!after || phone) return job.finish();
        tune(); const hi = job.finish(() => sc.postSnap.call(sc, img, fl, P, t, ex, sc)); hi.md = img.data; return hi; } };
    },
    draw(stageKey, P, t, flOverride) {
      PAGE.cur = layer; if (typeof T3 !== 'undefined') { T3.setDepth(DEPTH()); T3.setS2Style(PROPS ? 'rich' : 'grey'); T3.setRichDim(PROPS ? visFor(layer).dim : 0.74); } // the props page dims without the grey (round 18) // the textured versions' palette follows Colours too
      const fl = flOverride ?? STAGE[stageKey].flags;
      RID = RC.ids; F.clear();
      const ex = sc.render(F, fl, P, t); lightPass(F, fl, ex.L); sc.post?.call(sc, F, fl, P, t, ex);
      snap(F, img, RC, fl, ex.L); kitTarget(F, RC.ids, sc.rampsGame ?? sc.ramps); try { sc.postSnap?.call(sc, img, fl, P, t, ex, sc); } finally { kitTarget(null); } g.putImageData(img, 0, 0);
      if (stageKey === 'props') {
        if (!props.has(P)) {
          for (const k of ex.keepOut ?? []) if (!(k.w > 0 && k.h > 0)) throw new Error(`${id}: keepOut needs {x, y, w, h}, got ${JSON.stringify(k)}`);
          props.set(P, propsLayer(sc, ex.keepOut ?? []));
        }
        g.drawImage(props.get(P), 0, 0);
      }
      gf.clearRect(0, 0, W * 2, H * 2); sc.fx?.call(sc, gf, fl, P, t, ex);
      return ex;
    },
  };
}

/** The page's turn between two steps: whatever waits (a frame, a key) goes first. Not a timer, which after a few in a row waits 4 ms each time. */
const TASKS = new MessageChannel(), WAITING = []; TASKS.port1.onmessage = () => WAITING.shift()();
const nextTask = () => new Promise((k) => { WAITING.push(k); TASKS.port2.postMessage(0); });
const STEP = () => window.SP_TURN?.() ?? 4; // ms: how long building a room may hold the game's page before others have their turn (the game allows more while a dive waits for the room)
function layerSection(host, layer, ids) {
  const A = ASSET(layer + '/');
  const sec = document.createElement('section'); sec.className = 'sp'; sec.id = 'sp-' + layer; host.append(sec);
  // version tabs, then the shots (owner, 2026-12-21: "add a selection at the top so i can pick a shot"); what is selected
  // here is what Queue picks sends (no separate pick row)
  if (TITLES) sec.classList.add('titles');
  if (PROPS) sec.classList.add('props');
  sec.insertAdjacentHTML('beforeend', `<h3>${esc(LAYER_NAMES[layer] ?? layer)}</h3>${TITLES ? '<div class="tvars"></div><p class="tdesc"></p>' : ''}<div class="versions"></div><div class="shots"></div>
    <div class="feedback"><textarea rows="2" placeholder="${PROPS ? 'A note on this layer’s ' + THING + 's as a whole (queued with Queue ' + THING + 's)' : 'Feedback on what this card shows (queued with Queue picks)'}"></textarea><div class="marks"><button type="button" data-mark="accept">Accept this</button><button type="button" data-mark="changes">Request changes</button></div></div>
    ${PROPS ? `<details class="vis vis-layer fx-layer"><summary>In-world indicators on this layer</summary><div class="fx-lrow">${Object.entries(P3FX.TRIGGERS).map(([k, tr]) => `<button type="button" data-t="${k}">${esc(tr.name)}</button>`).join('')}<button type="button" class="fx-stop">Stop</button></div><span class="fx-msg"></span><p class="vis-note">Plays the animation picked at the top, on this layer alone.</p></details>` : ''}
    ${PROPS ? '<details class="vis vis-layer"><summary>Visibility for this layer <span class="vis-state"></span></summary><div class="vis-body"></div><button type="button" class="vis-reset">Use the page’s settings</button></details>' : ''}
    <div class="viewer-wrap"><div class="viewer"><img class="today" loading="lazy" src="${A.now}" alt="the game today"><div class="notes"></div><p class="hand-note" hidden>The new props are placed by hand for this version's ★ shot only: this shot shows today's props.</p></div>
    <div class="controls"><div class="stages">${STAGES.map((s) => `<button data-stage="${s.key}">${s.name}</button>`).join('')}</div>
</div><div class="grade"></div>${PROPS ? '<div class="insp" title="Drag to turn, scroll to zoom, double-click to reset"></div>' : ''}</div>
    <div class="about"></div>`);
  { // feedback: a text and a marker (accept, request changes, or none), kept for the page's life, sent with Queue picks
    const fb = sec.querySelector('.feedback'), ta = fb.querySelector('textarea'), f = feedbackOf(layer);
    ta.value = f.text;
    const marks = () => { for (const b of fb.querySelectorAll('[data-mark]')) b.classList.toggle('on', feedbackOf(layer).mark === b.dataset.mark); };
    ta.addEventListener('input', () => setFeedback(layer, { ...feedbackOf(layer), text: ta.value }));
    for (const b of fb.querySelectorAll('[data-mark]')) b.onclick = () => { const g = feedbackOf(layer); setFeedback(layer, { ...g, mark: g.mark === b.dataset.mark ? null : b.dataset.mark }); marks(); };
    marks();
  }
  let insp = null, inspId = null; // the props inspector (inspect(), below)
  let visRender = () => {}; // re-reads this layer's visibility panel (the page's settings changed)
  const viewer = sec.querySelector('.viewer'), notesEl = sec.querySelector('.notes'), handNote = sec.querySelector('.hand-note'), todayImg = sec.querySelector('.today');
  const cv = makeCanvas(W, H, S), fxv = makeCanvas(W * 2, H * 2, S / 2); cv.className = 'main'; fxv.className = 'fx';
  viewer.prepend(cv, fxv);
  const gv = cv.getContext('2d'), gfv = fxv.getContext('2d');
  const R = {}, errors = {};
  for (const id of ids) { try { R[id] = makeRenderer(id); } catch (e) { console.error(e); errors[id] = e; window.SP_ERRORS.push(`${id}: ${e.message}`); } }
  const ok = ids.filter((id) => R[id]);
  // on load (owner, 2026-12-20): the fanciest take - the textured 3T version, else the 3D one, else the first - at its
  // starred shot, in the game with the new props, under the layer's recommended grade. "Your pick" is untouched.
  // What opens: what the owner last selected here (PICKS); else their choice (SETTLED), unless they asked for changes;
  // else the newest textured take at its starred shot.
  const CH = SETTLED[layer], mine = !TITLES && PICKS[layer] && ok.includes(PICKS[layer].id) ? PICKS[layer] : null;
  const chosen = CH && CH.mark !== 'changes' && ok.includes(CH.version) ? CH.version : null;
  // an accepted layer opens on what the owner accepted; else the round's newest version: Z (round 10), the T1-T9
  // sketches, Y (round 9: X made richer), X (the descent round)
  const newest = ['z', 't', 'y', 'x'].map((c) => ok.filter((id) => id.split('/')[1].startsWith(c)).at(c === 't' ? 0 : -1)).find(Boolean);
  const accepted = CH?.mark === 'accept' && ok.includes(CH.version) ? CH.version : null;
  const first = mine?.id ?? accepted ?? newest ?? chosen ?? ok.filter((id) => id.endsWith('3t')).at(-1) ?? ok.filter((id) => id.endsWith('3d')).at(-1) ?? ok[0];
  const shotOf = (id) => (mine?.id === id && mine.shot !== null ? mine.shot : CH?.version === id && CH.shot !== null ? CH.shot : R[id].sc.pick);
  const choiceShot = CH && R[CH.version] ? (CH.shot ?? R[CH.version].sc.pick) : null;
  const st = { id: first, shot: first ? shotOf(first) : 0, stage: PROPS ? 'p3' : first && PL.maps[first] ? 'props3d' : 'props', notes: false, t: null };
  if (first && st.shot >= R[first].sc.thumbs.length) throw new Error(`${layer}: shot ${st.shot} is past ${first}'s ${R[first].sc.thumbs.length} shots`);
  if (first && !PROPS && !PL.maps[first]) window.SP_NO_PROPS3D.push(first); // no props map: shown in the game with today's props
  // version tabs
  const vbar = sec.querySelector('.versions');
  for (const id of ids) {
    const b = document.createElement('button'); b.dataset.id = id;
    // zN-3t is round N's Z, shown as ZNT (owner, round 10: "Z4T (4 just being the version now)")
    const v = id.split('/')[1].replace(/^(z\d+)-3t$/, '$1t').toUpperCase();
    b.innerHTML = R[id] ? `<b>Version ${esc(v)}</b> ${esc(R[id].sc.name ?? '')}` : `<b>Version ${esc(v)}</b> failed: ${esc(errors[id].message)}`;
    if (!R[id]) b.disabled = true;
    if (CH?.version === id) { b.classList.add('yours'); b.innerHTML += ` <i class="yours">your choice${CH.mark === 'changes' ? ', changes asked' : ''}</i>`; }
    b.onclick = () => show({ id, shot: shotOf(id) });
    vbar.append(b);
  }
  for (const b of sec.querySelectorAll('.stages button')) b.onclick = () => show({ stage: b.dataset.stage });

  function drawNotes(r, ex) {
    notesEl.innerHTML = '';
    if (!st.notes || st.stage === 'today') return;
    const takes = Object.fromEntries(r.sc.takes.map((t) => [t.id, t]));
    for (const n of ex.notes ?? []) {
      const t = takes[n.take]; if (!t) continue;
      const d = document.createElement('div'); d.className = `note area-${AREAS[t.area] ?? 'form'}` + (n.w ? ' box' : ' pin');
      d.style.left = n.x * S + 'px'; d.style.top = n.y * S + 'px';
      if (n.w) { d.style.width = n.w * S + 'px'; d.style.height = n.h * S + 'px'; }
      d.innerHTML = `<span>${esc(t.id)} ${esc(n.text ?? t.name)} <i>${esc(t.refs.join(' '))}</i></span>`;
      d.title = `${t.name}: ${t.rule}`;
      notesEl.append(d);
    }
  }
  function paint(t) {
    const r = R[st.id]; if (!r) return;
    gradeRow.style.display = GRADED.has(st.stage) ? '' : 'none';
    if (st.stage === 'today') { todayImg.style.display = 'block'; cv.style.visibility = fxv.style.visibility = 'hidden'; notesEl.innerHTML = ''; return; }
    todayImg.style.display = 'none'; cv.style.visibility = fxv.style.visibility = 'visible';
    const G0 = GRADED.has(st.stage) ? gradeFor(layer, st.id) : null, G = G0 && st.stage === 'p3' ? { ...G0, adj: { ...G0.adj, dim: 0 } } : G0, live = G && !gradePlain(G), undim = live && G.preset !== 'game';
    // pixel size (the in-game passes): coarser than the game for every version; finer only for a 3T version, which
    // renders its set piece at that size (three/kit.js setScale); a canvas version stays at the game's size
    const want = G ? pxOf(layer) : W, is3t = st.id.endsWith('3t'), finer = want > W && is3t, pw = want > W ? (is3t ? want : W) : want;
    pxNote(want > W && !is3t);
    let src, mask = null, palette = null, ownMat, fxc, ex, pmask = null;
    if (finer) T3.setScale(want / W);
    try {
      // a hand-placed props map fits one shot: any other shot shows in the game with today's props, and says so
      const handOff = st.stage === 'props3d' && !PL.fitsShot(st.id, r.sc.thumbs[st.shot]);
      handNote.hidden = !handOff;
      if (st.stage === 'props3d' && !handOff) { // the layer's new props: small 3D forms on this version's map, lit by the scene
        if (!PL.maps[st.id]) throw new Error(`${st.id}: no props map (PL.maps['${st.id}'] in props/layers/${layer}.js)`);
        const lab = (r.lab3d ??= PL.lab(st.id, 'C', { tag: '3d' })), o = lab.draw(r.sc.thumbs[st.shot], t, undim ? { flags: NO_DIM } : {}); // the selected shot (owner, 2026-12-21: pick a shot)
        src = lab.main; mask = o.ex.propMask; palette = (r.lab3dPal ??= gradePalette(lab.RC, lab.main, null)); fxc = lab.fx; ex = o.ex;
        ownMat = { ramp: lab.F.ramp, names: (lab.names ??= rampNames(lab.RC)) };
      } else {
        const stg = st.stage === 'props3d' ? 'props' : st.stage;
        ex = r.draw(stg, r.sc.thumbs[st.shot], t, undim && stg === 'props' ? NO_DIM : undefined);
        if (window.SP_MASK_ONLY) return; // blinkcheck.mjs only asks where things are (T3.lastPropMask)
        if (stg === 'p3') { pmask = T3.lastPropMask(); visPre(r.main, pmask, visFor(layer)); }
        if (G && stg === 'p3') { // the props page (round 18, owner: "don't wash everything out during color grading"): the kit
          // already dimmed the set piece without its props, so the grade adds no darkening of its own, and it re-snaps to the
          // colours the kit drew (the scene's source ramps hold only the grey dim, which shifted hues)
          const d = r.main.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data, set = new Set();
          for (let i = 0; i < W * H; i++) set.add((d[i * 4] << 16) | (d[i * 4 + 1] << 8) | d[i * 4 + 2]);
          palette = [...set].map((v) => [(v >> 16) & 255, (v >> 8) & 255, v & 255]);
        } else if (G) { const gi = r.gradeInfo(stg, r.sc.thumbs[st.shot]); mask = gi.mask; palette = gi.palette; }
        src = r.main; fxc = r.fx; ownMat = { ramp: r.F.ramp, names: r.names };
      }
    } finally { if (finer) T3.setScale(1); }
    const mat = G ? (lastMat = matFor(st.shot, ownMat)) : null;
    let gr = null, out = src;
    if (finer) {
      if (st.stage === 'p3') throw new Error(`${st.id}: the props page has no finer pixel size (its bloom is drawn at the game's size)`);
      const hi = T3.lastHi();
      if (!hi || hi.w !== want || hi.h !== pxHeight(want)) throw new Error(`${st.id}: asked the kit for a ${want}-wide frame, got ${hi ? hi.w + 'x' + hi.h : 'none'}`);
      const hc = (r.hiCv ??= document.createElement('canvas')); hc.width = hi.w; hc.height = hi.h;
      const hg = hc.getContext('2d', { willReadFrequently: true }), hd = new ImageData(new Uint8ClampedArray(hi.data), hi.w, hi.h);
      const up = (a, C) => { const u = new C(hi.w * hi.h); for (let y = 0; y < hi.h; y++) for (let x = 0; x < hi.w; x++) u[y * hi.w + x] = a[Math.floor((y * H) / hi.h) * W + Math.floor((x * W) / hi.w)]; return u; };
      if (mask) { // the props are drawn at the game's size: each prop pixel fills its block of the finer frame
        const sd = src.getContext('2d').getImageData(0, 0, W, H).data;
        for (let y = 0; y < hi.h; y++) for (let x = 0; x < hi.w; x++) {
          const i = Math.floor((y * H) / hi.h) * W + Math.floor((x * W) / hi.w); if (!mask[i]) continue;
          const a = i * 4, b = (y * hi.w + x) * 4; hd.data[b] = sd[a]; hd.data[b + 1] = sd[a + 1]; hd.data[b + 2] = sd[a + 2];
        }
      }
      hg.putImageData(hd, 0, 0);
      if (live) {
        gradeSize(hi.w, hi.h);
        try { gr = applyGrade(hc, G, { t, mask: mask && up(mask, Uint8Array), palette, mat: mat && { ramp: up(mat.ramp, Int16Array), names: mat.names } }); }
        finally { gradeSize(W, H); }
        gr.dim = [hi.w, hi.h];
      }
      out = hc;
    } else {
      if (live) gr = applyGrade(src, G, { t, mask, palette, mat });
      if (st.stage === 'p3') { visPost(src, pmask, visFor(layer), rimFor(layer), T3.lastFxMask()); P3FX.post(layer, src, T3.lastFxMask()); }
      if (pw < W) { // coarser: the scene's own effects layer joins the frame, then the frame is averaged down and re-snapped
        const g2 = src.getContext('2d', { willReadFrequently: true }); g2.imageSmoothingEnabled = true; g2.drawImage(fxc, 0, 0, W, H);
        const lo = coarsen(g2.getImageData(0, 0, W, H).data, pw, pxHeight(pw), palette, G.keep);
        const lc = (r.loCv ??= document.createElement('canvas')); lc.width = lo.width; lc.height = lo.height; lc.getContext('2d').putImageData(lo, 0, 0);
        out = lc;
      }
    }
    if (cv.width !== out.width || cv.height !== out.height) { cv.width = out.width; cv.height = out.height; }
    gv.imageSmoothingEnabled = false; gv.clearRect(0, 0, cv.width, cv.height); gv.drawImage(out, 0, 0);
    gfv.clearRect(0, 0, W * 2, H * 2); if (pw >= W) gfv.drawImage(fxc, 0, 0);
    showRegions(G, gr);
    if (st.stage === 'props3d') notesEl.innerHTML = ''; else drawNotes(r, ex);
    return ex;
  }
  function renderShots() {
    const r = R[st.id], box = sec.querySelector('.shots'); box.innerHTML = '';
    r.sc.thumbs.forEach((P, k) => {
      // each thumbnail draws in its own job (spread over frames); its canvas holds its size from the start
      const c = makeCanvas(W, H, 0.74), id = st.id;
      queueJob(() => { if (st.id !== id || !c.isConnected) return; r.draw('v3', P, 0); c.getContext('2d').drawImage(r.main, 0, 0); }, () => jobDistance(sec), `thumb ${id} ${k + 1}`);
      const yours = CH?.version === id && k === choiceShot;
      const f = document.createElement('figure'); f.className = 'shot' + (k === st.shot ? ' on' : '') + (yours ? ' yours' : '');
      f.append(c); f.insertAdjacentHTML('beforeend', `<figcaption>Shot ${k + 1}${P.label ? ' · ' + esc(P.label) : ''}${k === r.sc.pick ? ' <span class="star" title="the agent’s pick">★</span>' : ''}${yours ? ' <i class="yours">your choice</i>' : ''}</figcaption>`);
      f.onclick = () => show({ shot: k });
      box.append(f);
    });
  }
  function renderAbout() {
    const r = R[st.id], sc = r.sc, refs = A.versions[st.id.split('/')[1]].refs;
    const verdict = (t) => (/^(yes|partly|no)/.exec(sc.landed?.[t.id] ?? '') ?? ['?'])[0];
    const list = sc.takes.map((t) => `<li><span class="badge ${verdict(t)}">${verdict(t)}</span><b>${esc(t.id)}</b> ${esc(t.name)} <span class="rid">${esc(t.refs.join(' '))}</span></li>`).join('');
    const rows = sc.takes.map((t) => `<tr><td><b>${esc(t.id)}</b> ${esc(t.name)}<div class="rid">${esc(t.area)} · ${esc(t.refs.join(' '))}</div></td><td>${esc(t.seen)}</td><td>${esc(t.rule)}<div class="apply">→ ${esc(t.apply)}</div></td><td class="landed">${esc(sc.landed?.[t.id])}</td></tr>`).join('');
    const refHtml = refs.map((x) => `<figure class="ref"><img loading="lazy" src="${x.src}" alt=""><figcaption><b>${esc(x.id)}</b> ${esc(x.title)}<br><span>${esc(x.author)} · ${esc(KIND[x.kind] ?? x.kind)} · <a href="${esc(x.url)}" target="_blank">${esc(x.licence)}</a></span></figcaption></figure>`).join('');
    sec.querySelector('.about').innerHTML = `<p class="card">${esc(sc.card)}</p><p class="why">★ Shot ${sc.pick + 1} is the agent’s pick: ${esc(sc.pickWhy)}</p>
      <details class="sources"><summary>Image sources (${refs.length})</summary><div class="refs">${refHtml}</div></details><h4>What was taken from the references</h4><ul class="takes">${list}</ul>
      <details><summary>What each take saw, carried over, and how it landed</summary><table class="takes-full"><tr><th>take</th><th>seen</th><th>carried over</th><th>landed</th></tr>${rows}</table></details>`;
  }
  /** The game: build the room and its props, all at once, or (SP_STEPS) as much as a turn has time for; SP_MORE says that some is left, and it is asked for again. */
  let stopped = false;
  function more() { const ms = window.SP_STEPS ? STEP() : Infinity; if (!stopped || T3.goOn(ms)) stopped = !R[st.id].prime(R[st.id].sc.thumbs[st.shot], st.t ?? 0, 'critters', ms); window.SP_MORE = stopped; }
  // save: a selection by the owner (a click) is kept as theirs; a rebuild that restores what was showing is not
  function show(change, save = true) {
    const prevId = st.id; Object.assign(st, change);
    if (!R[st.id]) return;
    if (save && (change.id !== undefined || change.shot !== undefined)) { PICKS[layer] = { id: st.id, shot: st.shot }; savePicks(); }
    for (const b of vbar.children) b.classList.toggle('on', b.dataset.id === st.id);
    for (const b of sec.querySelectorAll('.stages button')) b.classList.toggle('on', b.dataset.stage === st.stage);
    if (prevId !== st.id || !sec.querySelector('.shot')) { renderShots(); renderAbout(); if (prevId !== st.id) renderGrade(); }
    else for (const [k, f] of [...sec.querySelectorAll('.shot')].entries()) f.classList.toggle('on', k === st.shot);
    if (window.SP_GAME) return more(); // the room and its props are built (who is out today is worked out from their sizes); warm() does the rest, a step at a time
    return paint(st.t ?? 0);
  }
  // the layer's grade for the in-game passes: a preset with sliders, effects each with an on switch and sliders (warps
  // only inside a region), keep palette; kept per layer (grade.js) and sent with Queue picks
  const gradeRow = sec.querySelector('.grade');
  const pct = (v) => Math.round(v * 100) + ' %';
  const slider = (path, d, v, show = (x) => fmt(x, d)) => `<label class="sl"><span>${esc(d[0])}</span><input type="range" min="${d[1]}" max="${d[2]}" step="${d[3]}" value="${v}" data-k="${path}"><output>${esc(show(v))}</output></label>`;
  const toggle = (path, d, v) => `<label class="tg"><input type="checkbox" data-k="${path}"${v ? ' checked' : ''}> ${esc(d[0])}</label>`;
  const REGION_SL = { top: ['Band top', 0, 1, 0.01], bottom: ['Band bottom', 0, 1, 0.01], soft: ['Soft edge', 0, 1, 0.01] };
  // A textured 3T version paints with three.js and leaves the G-buffer empty: its materials come from its canvas
  // sibling (3D, else the plain version), drawn once per shot at the same camera ("same as A3D, shot for shot").
  const sibOf = (id) => (id.endsWith('3t') ? [id.replace(/3t$/, '3d'), id.replace(/3t$/, '')].find((x) => R[x]) ?? null : id);
  const matCache = new Map();
  function matFor(shot, own) {
    if (!st.id.endsWith('3t') || own.ramp.kitIds) return own; // the kit wrote the 3t version's own ids
    const sib = sibOf(st.id); if (!sib) return null; // no material map: a material region stays empty, and the panel says so
    const key = sib + '|' + shot;
    if (!matCache.has(key)) { const s = R[sib]; s.draw('v3', s.sc.thumbs[Math.min(shot, s.sc.thumbs.length - 1)], 0); matCache.set(key, { ramp: s.F.ramp.slice(), names: s.names }); }
    return matCache.get(key);
  }
  const versionMats = () => { const r = R[sibOf(st.id) ?? '']; return r ? [...new Set(r.names.map((n) => n.replace(/~.*$/, '')))] : []; };
  const openFx = new Set(); // effects whose settings are open: their region is outlined on the frame
  const OUTLINE = { haze: '#ffa040', ripple: '#5fe0ff', glitch: '#ff5fd0' };
  let lastGrade = null, lastMat = null;
  const NOTE = {
    nomat: 'This version has no material map, so this effect is off here: choose Whole frame or Band.',
    notinview: 'None of the ticked materials are in this shot, so the effect is off here.',
    none: 'No materials ticked: the effect is off.',
  };
  function getG() { return structuredClone(gradeFor(layer, st.id)); }
  function store(g) { lsSet(GRADE_KEY(layer), JSON.stringify(checkGrade(g, layer))); gradeRow.querySelector('.reset').disabled = false; renderPickBar(); }
  let pend = false;
  const schedule = () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; paint(st.t ?? 0); }); };
  function setPath(g, path, v) {
    const ks = path.split('.'); let o = g; for (const k of ks.slice(0, -1)) o = o[k]; o[ks.at(-1)] = v;
    if (ks.includes('region')) { // keep the band's top above its bottom
      if (o.top > o.bottom - 0.02) { if (ks.at(-1) === 'top') o.bottom = Math.min(1, o.top + 0.02); else o.top = Math.max(0, o.bottom - 0.02); }
    }
  }
  // the scoped effects' notes, and a dashed outline of each open effect's region on the overlay (never in the frame)
  function showRegions(G, gr) {
    lastGrade = gr;
    for (const el of gradeRow.querySelectorAll('[data-fb]')) { const n = gr?.notes[el.dataset.fb]; el.hidden = !n; el.textContent = n ? NOTE[n] : ''; }
    if (!gr) return;
    for (const k of openFx) {
      const w = gr.regions[k]; if (!w || !G.fx[k]) continue;
      gfv.fillStyle = OUTLINE[k];
      const [rw, rh] = gr.dim ?? [W, H], q = (W * 2) / rw; // the region's frame size -> the overlay's (W*2 wide)
      const inn = (x, y) => x >= 0 && y >= 0 && x < rw && y < rh && w[y * rw + x] > 0.3;
      for (let y = 0; y < rh; y++) for (let x = 0; x < rw; x++) {
        if (!inn(x, y) || (inn(x - 1, y) && inn(x + 1, y) && inn(x, y - 1) && inn(x, y + 1))) continue;
        if ((Math.floor((x + y) / (2 * rw / W))) % 2) continue; // dashed
        gfv.fillRect(Math.floor(x * q), Math.floor(y * q), Math.max(1, Math.ceil(q)), Math.max(1, Math.ceil(q)));
      }
    }
  }
  function renderGrade() {
    const G = gradeFor(layer, st.id), rec = gradeRec(layer), own = !!gradeOwn(layer), mats = versionMats();
    const adj = Object.entries(ADJ).filter(([k]) => !(k === 'dim' && G.preset === 'game')).map(([k, d]) => slider('adj.' + k, d, G.adj[k])).join('');
    const fx = Object.entries(EFFECTS).map(([k, e]) => {
      const v = G.fx[k], on = !!v;
      let body = '';
      if (on) {
        body = Object.entries(e.p).filter(([n]) => !(k === 'flare' && v.auto && (n === 'x' || n === 'y')))
          .map(([n, d]) => (d.length === 2 ? toggle(`fx.${k}.${n}`, d, v[n]) : slider(`fx.${k}.${n}`, d, v[n]))).join('');
        if (e.scoped) {
          const r = v.region, nm = `region-${layer}-${k}`, radio = (m, label) => `<label><input type="radio" name="${nm}" data-mode="${m}" data-fx="${k}"${r.mode === m ? ' checked' : ''}> ${label}</label>`;
          body += `<div class="region"><span>Where</span>${radio('all', 'Whole frame')}${radio('band', 'Band')}${radio('mat', 'Materials')}</div>`;
          if (r.mode === 'mat') body += `<div class="mats"><button type="button" data-mats="all" data-fx="${k}">All</button><button type="button" data-mats="none" data-fx="${k}">None</button>${mats.map((m) => `<label><input type="checkbox" data-mat="${esc(m)}" data-fx="${k}"${r.mats.includes(m) ? ' checked' : ''}> ${esc(m)}</label>`).join('')}</div>`;
          if (r.mode === 'band') body += ['top', 'bottom'].map((n) => slider(`fx.${k}.region.${n}`, REGION_SL[n], r[n], pct)).join('');
          if (r.mode !== 'all') body += slider(`fx.${k}.region.soft`, REGION_SL.soft, r.soft, pct);
          body += `<div class="fb" data-fb="${k}" hidden></div>`;
        }
      }
      const open = on && openFx.has(k);
      return `<div class="fx${on ? ' on' : ''}"><label class="fx-name"><input type="checkbox" data-on="${k}"${on ? ' checked' : ''}> ${esc(e.label)}${rec.fx[k] ? ` <i>(${REC_WORD(layer)})</i>` : ''}</label>${on ? ` <button type="button" class="open" data-open="${k}">${open ? 'Hide settings' : 'Settings'}${e.scoped ? ' and where' : ''}</button>` : ''}${open ? `<div class="params">${body}</div>` : ''}</div>`;
    }).join('');
    gradeRow.innerHTML = `<div class="g-top"><label>Grade <select data-preset>${Object.entries(GRADES).map(([k, n]) => `<option value="${k}"${k === G.preset ? ' selected' : ''}>${esc(n)}${k === rec.preset ? ` (${REC_WORD(layer)})` : ''}</option>`).join('')}</select></label>
      <label><input type="checkbox" data-keep${G.keep ? ' checked' : ''}> Keep palette</label>
      <button type="button" class="reset"${own || pxOwn(layer) !== null || lsGet(DEPTH_KEY(layer)) !== null ? '' : ' disabled'}>Reset this layer</button></div>
      ${pxRow()}${depthRow()}
      <div class="adj">${adj}</div><div class="fxs">${fx}</div>
      <div class="rec">Recommended here: ${esc(gradeText(rec))}${own ? '' : gradeAll() ? ' (the preset follows Grade for all layers)' : ''}</div>`;
  }
  // pixel size: a slider over PX_SIZES with the game's own size marked; finer steps only draw on a 3T version
  const GAME_I = PX_SIZES.indexOf(W), pxLabel = (w) => `${w}×${pxHeight(w)}${w === W ? ' (the game)' : ''}`;
  function pxRow() {
    const v = pxOf(layer), i = PX_SIZES.indexOf(v), at = (k) => `${(k / (PX_SIZES.length - 1)) * 100}%`;
    return `<div class="px"><span>Pixel size</span><div class="pxs${st.id?.endsWith('3t') ? '' : ' no-finer'}" style="--game:${at(GAME_I)}"><input type="range" min="0" max="${PX_SIZES.length - 1}" step="1" value="${i}" data-px aria-label="Pixel size"><i class="game-tick" style="left:${at(GAME_I)}">game</i></div><output>${esc(pxLabel(v))}</output>
      <span class="px-note" hidden>This version draws at the game's size: finer steps need a textured (3T) version.</span></div>`;
  }
  // colours per layer (owner, 2026-12-21: "you can add more color depth options per-layer too"): overrides the page's
  function depthRow() {
    const own = lsGet(DEPTH_KEY(layer)), page = { 0: 'as the game', 2: 'richer', 3: 'most' }[PAGE.depth ?? 2];
    const o = (v, n) => `<option value="${v}"${(own ?? '') === v ? ' selected' : ''}>${n}</option>`;
    return `<label class="depth-l"><span>Colours</span> <select data-depth>${o('', `as the page (${page})`)}${o('0', 'as the game')}${o('2', 'richer')}${o('3', 'most (twice the in-between shades)')}</select></label>`;
  }
  gradeRow.addEventListener('change', (e) => {
    if (!e.target.matches('[data-depth]')) return;
    lsSet(DEPTH_KEY(layer), e.target.value || null); setTimeout(() => { rebuildLayer(layer); renderPickBar(); }, 0);
  });
  function pxNote(on) { const n = gradeRow.querySelector('.px-note'); if (n) n.hidden = !on; }
  gradeRow.addEventListener('input', (e) => {
    const el = e.target;
    if (el.matches('[data-px]')) {
      const w = checkPx(PX_SIZES[Number(el.value)], layer);
      lsSet(PX_KEY(layer), String(w)); el.closest('.px').querySelector('output').textContent = pxLabel(w);
      gradeRow.querySelector('.reset').disabled = false; renderPickBar(); schedule(); return;
    }
    if (el.type !== 'range' || !el.dataset.k) return;
    const g = getG(); setPath(g, el.dataset.k, Number(el.value)); store(g);
    if (el.dataset.k.includes('region')) renderGrade(); else el.nextElementSibling.textContent = el.dataset.k.startsWith('adj.') ? fmt(Number(el.value), ADJ[el.dataset.k.slice(4)]) : fmt(Number(el.value), EFFECTS[el.dataset.k.split('.')[1]].p[el.dataset.k.split('.')[2]]);
    schedule();
  });
  gradeRow.addEventListener('change', (e) => {
    if (e.target.matches('[data-depth]')) return; // the layer's Colours: its own listener
    const el = e.target, g = getG();
    if (el.type === 'range') return; // handled on input
    if (el.matches('[data-preset]')) g.preset = el.value;
    else if (el.matches('[data-keep]')) g.keep = el.checked;
    else if (el.dataset.on) { if (el.checked) { g.fx[el.dataset.on] = fxDefaults(el.dataset.on); openFx.add(el.dataset.on); } else { delete g.fx[el.dataset.on]; openFx.delete(el.dataset.on); } }
    else if (el.dataset.mode) g.fx[el.dataset.fx].region.mode = el.dataset.mode;
    else if (el.dataset.mat) { const r = g.fx[el.dataset.fx].region; r.mats = el.checked ? [...new Set([...r.mats, el.dataset.mat])] : r.mats.filter((m) => m !== el.dataset.mat); }
    else if (el.dataset.k) setPath(g, el.dataset.k, el.checked);
    else throw new Error(`grade panel: a control with no binding (${el.outerHTML.slice(0, 80)})`);
    store(g); renderGrade(); schedule();
  });
  gradeRow.addEventListener('click', (e) => {
    const el = e.target;
    if (el.dataset.open) { if (openFx.has(el.dataset.open)) openFx.delete(el.dataset.open); else openFx.add(el.dataset.open); renderGrade(); schedule(); return; }
    if (el.dataset.mats) { const g = getG(); g.fx[el.dataset.fx].region.mats = el.dataset.mats === 'all' ? versionMats() : []; store(g); renderGrade(); schedule(); return; }
    if (!el.matches('.reset')) return;
    const hadDepth = lsGet(DEPTH_KEY(layer)) !== null;
    lsSet(GRADE_KEY(layer), null); lsSet(PX_KEY(layer), null); lsSet(DEPTH_KEY(layer), null);
    if (hadDepth) { setTimeout(() => { rebuildLayer(layer); renderPickBar(); }, 0); return; }
    renderGrade(); schedule(); renderPickBar();
  });
  renderGrade();
  if (ok.length) {
    // a version whose new props can't draw opens in the game with today's props; the list is reported (SP_NO_PROPS3D),
    // and tools/check.mjs still fails on its props3d pass
    try { show({}); } catch (e) { if (st.stage !== 'props3d') throw e; console.warn(e); window.SP_NO_PROPS3D.push(`${st.id}: ${e.message}`); show({ stage: 'props' }); }
    if (PROPS) renderProps(); else if (TITLES) renderTitles();
  }
  if (PROPS) { // this layer's indicator buttons
    const fx = sec.querySelector('.fx-layer'), msg = fx.querySelector('.fx-msg');
    fx.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('fx-stop')) { P3FX.stop(layer); paint(st.t ?? 0); msg.textContent = ''; return; }
      msg.textContent = fxPlay([layer], b.dataset.t, fxPicks()[b.dataset.t]).join(''); });
  }
  if (PROPS) { // this layer's visibility: follows the page until a slider here moves (then it is the layer's own)
    const det = sec.querySelector('.vis-layer:not(.fx-layer)'), state = det.querySelector('.vis-state'), reset = det.querySelector('.vis-reset');
    const mark = () => { const own = !!visOwn(layer); state.textContent = own ? '(its own)' : '(follows the page)'; reset.disabled = !own; };
    const vc = visControls(det.querySelector('.vis-body'), () => visFor(layer), (v) => { lsSet(VIS_LAYER_KEY(layer), JSON.stringify(v)); mark(); visChanged([layer]); });
    reset.onclick = () => { lsSet(VIS_LAYER_KEY(layer), null); mark(); vc.render(); visChanged([layer]); };
    mark(); visRender = () => { mark(); vc.render(); };
  }
  // the props (round 18): the day's mix first, then each prop alone at its seat, cropped close; each has its own marks
  // and note (owner, 2026-12-22: "bring in prop work so we can settle and tweak things there")
  function renderProps() {
    if (window.SP_PLAY) return; // the layers page has its own list (play.js)
    const defs = thingsOf(layer), box = sec.querySelector('.tvars'), desc = sec.querySelector('.tdesc');
    if (!defs.length) throw new Error(`${layer}: no props (props3t/${layer}.js)`);
    window.SP_PROP_DAY[layer] ??= 1;
    const cur = () => window.SP_PROP[layer] ?? '*', pf = (id) => PFB[layer]?.[id] ?? { mark: null, text: '' };
    const setPf = (id, f) => { PFB[layer] ??= {}; if (!f.mark && !f.text.trim()) delete PFB[layer][id]; else PFB[layer][id] = f; lsSet(PFB_KEY, JSON.stringify(PFB)); renderPickBar(); };
    box.innerHTML = '';
    const tiles = [{ id: '*', name: 'A day’s mix', how: CRIT ? 'Everything out on one day, props included where the layer has them. A rare species comes out only on some days.' : 'What one day could show: each seat of this view takes one of the layer’s props, picked by the day. Another day shuffles them.' }, ...defs];
    const figs = tiles.map((v) => {
      const c = makeCanvas(W, H, 0.74), f = document.createElement('figure'); f.className = 'shot tvar' + (v.id === '*' ? ' mixfig' : ''); f.dataset.id = v.id;
      f.append(c); f.insertAdjacentHTML('beforeend', `<figcaption>${v.mount === 'roam' ? '<span class="ptag">Critter</span> ' : ''}${esc(v.name)}${v.game ? ` <i>${esc(v.game)}</i>` : ''}</figcaption>`);
      if (v.id !== '*') {
        const mk = document.createElement('div'); mk.className = 'pmarks';
        mk.innerHTML = '<button type="button" data-m="accept">Accept</button><button type="button" data-m="changes">Change</button>';
        mk.onclick = (e) => { const m = e.target.dataset?.m; if (!m) return; e.stopPropagation(); const g = pf(v.id); setPf(v.id, { ...g, mark: g.mark === m ? null : m }); marks(); };
        f.append(mk);
      }
      f.onclick = () => { window.SP_PROP[layer] = v.id; sel(); paint(st.t ?? 0); };
      queueJob(() => {
        if (!c.isConnected) return;
        const prev = window.SP_PROP[layer]; window.SP_PROP[layer] = v.id; window.SP_FX_OFF = true; // thumbnails show no indicator
        try {
          paint(PROP_THUMB_T);
          if (cv.width !== W || cv.height !== H) throw new Error(`${layer}: the props page draws at ${W}x${H}, got ${cv.width}x${cv.height}`);
          const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
          if (v.id === '*') { g.drawImage(cv, 0, 0, W, H); laneCheck(); }
          else {
            const b = P3.boxes[layer]?.[v.id]; if (!b) throw new Error(`${layer}: ${v.id} drew no box`);
            const [x0, y0, x1, y1] = b.box, bw = x1 - x0 + 16, bh = y1 - y0 + 12;
            const k = [3, 2, 1].find((q) => bw <= W / q && bh <= H / q) ?? 1, cw = W / k, ch = H / k;
            const cx = Math.max(0, Math.min(W - cw, (x0 + x1) / 2 - cw / 2)), cy = Math.max(0, Math.min(H - ch, (y0 + y1) / 2 - ch / 2));
            g.drawImage(cv, Math.round(cx), Math.round(cy), Math.round(cw), Math.round(ch), 0, 0, W, H);
          }
        } finally { window.SP_FX_OFF = false; if (prev === undefined) delete window.SP_PROP[layer]; else window.SP_PROP[layer] = prev; }
        paint(st.t ?? 0);
      }, () => jobDistance(sec), `prop ${st.id} ${v.id}`);
      box.append(f); return f;
    });
    // the mix keeps the cursor's lane clear in the accepted shot: a prop in it fails loudly (the page's error list)
    function laneCheck() {
      for (const [pid, b] of Object.entries(P3.boxes[layer] ?? {})) {
        const [x0, , x1] = b.box;
        if (!b.critter && x0 < P3.LANE[1] && P3.LANE[0] < x1 && !b.behind) window.SP_ERRORS.push(`props: ${layer} ${pid} (seat ${b.seat}) stands in the cursor lane at x ${Math.round(x0)}-${Math.round(x1)}`);
      }
    }
    function marks() { for (const f of figs) { const m = pf(f.dataset.id).mark; f.classList.toggle('pacc', m === 'accept'); f.classList.toggle('pchg', m === 'changes'); for (const b of f.querySelectorAll('[data-m]')) b.classList.toggle('on', b.dataset.m === m); } }
    function sel() {
      const id = cur(), v = tiles.find((x) => x.id === id);
      for (const f of figs) f.classList.toggle('on', f.dataset.id === id);
      inspect(id);
      if (id === '*') {
        desc.innerHTML = `<b>${esc(v.name)}</b>, day ${window.SP_PROP_DAY[layer]}: ${esc(v.how)} <button type="button" class="pday">Another day</button>`;
        desc.querySelector('.pday').onclick = () => { window.SP_PROP_DAY[layer]++; const f0 = figs[0], c0 = f0.querySelector('canvas'); paint(st.t ?? 0); c0.getContext('2d').drawImage(cv, 0, 0, W, H); laneCheck(); sel(); renderPickBar(); };
      } else {
        const s = P3.soloSeat(st.id, v);
        desc.innerHTML = `<b>${esc(v.name)}</b> <i>${esc(v.game)}</i> · ${esc(s.label ?? s.mount)}: ${esc(v.how)}<br><textarea rows="2" class="pnote" placeholder="A note on this ${THING} (queued with Queue ${THING}s)"></textarea>`;
        const ta = desc.querySelector('.pnote'); ta.value = pf(id).text;
        ta.oninput = () => setPf(id, { ...pf(id), text: ta.value });
      }
    }
    marks(); sel();
  }
  // the inspector beside the viewer: the picked prop alone, spinning, lit plainly (the mix keeps the last prop shown)
  function inspect(id) {
    if (!PROPS) return;
    insp ??= P3.inspector(sec.querySelector('.insp'), layer);
    (window.SP_INSP ??= {})[layer] = insp; // for the model check (contact sheets)
    if (id !== '*') inspId = id; inspId ??= P3.of(layer)[0].id;
    insp.show(inspId);
  }
  // the title variants: one thumbnail each (drawn as a job, in the game at the accepted shot), the picked one outlined
  function renderTitles() {
    const T = R[st.id].sc.titles, box = sec.querySelector('.tvars'), desc = sec.querySelector('.tdesc');
    if (!Array.isArray(T) || !T.length) { window.SP_ERRORS.push(`${st.id}: no title variants (scene.titles)`); desc.textContent = 'No title variants yet.'; return; }
    const rec = T.filter((x) => x.rec);
    if (rec.length !== 1) throw new Error(`${st.id}: ${rec.length} recommended titles, want exactly 1`);
    for (const v of T) if (!v.id || !v.name || !v.how) throw new Error(`${st.id}: title ${JSON.stringify(v)} needs id, name and how`);
    if (TPICKS[layer] && !T.some((x) => x.id === TPICKS[layer])) throw new Error(`${layer}: the picked title ${TPICKS[layer]} is not one of ${T.map((x) => x.id).join(' ')}`);
    const cur = () => TPICKS[layer] ?? rec[0].id;
    window.SP_TITLE[layer] = cur();
    box.innerHTML = '';
    if (R[st.id].sc.titleCase) {
      const lab = document.createElement('label'); lab.className = 'tcase'; lab.textContent = 'Letter case ';
      const sel = document.createElement('select');
      for (const [k, n] of Object.entries(CASE_NAMES)) sel.add(new Option(n, k));
      sel.value = window.SP_TITLE_CASE[layer] ?? 'as';
      sel.onchange = () => {
        if (sel.value === 'as') delete window.SP_TITLE_CASE[layer]; else window.SP_TITLE_CASE[layer] = sel.value;
        lsSet(CASE_KEY, JSON.stringify(window.SP_TITLE_CASE));
        window.dispatchEvent(new CustomEvent('sp-titlecase', { detail: layer })); // the scene drops its built worlds
        rebuildLayer(layer); renderPickBar();
      };
      lab.append(sel); box.before(lab);
    }
    const figs = T.map((v) => {
      const c = makeCanvas(W, H, 0.74), f = document.createElement('figure'); f.className = 'shot tvar'; f.dataset.id = v.id;
      f.append(c); f.insertAdjacentHTML('beforeend', `<figcaption>${esc(v.id)} · ${esc(v.name)}${v.rec ? ' <span class="star" title="recommended">★</span>' : ''}</figcaption>`);
      f.onclick = () => { TPICKS[layer] = v.id; lsSet(TITLE_KEY, JSON.stringify(TPICKS)); window.SP_TITLE[layer] = v.id; mark(); paint(st.t ?? 0); renderPickBar(); };
      queueJob(() => {
        if (!c.isConnected) return;
        window.SP_TITLE[layer] = v.id;
        try { paint(TITLE_THUMB_T); c.getContext('2d').drawImage(cv, 0, 0, W, H); } finally { window.SP_TITLE[layer] = cur(); }
        paint(st.t ?? 0);
      }, () => jobDistance(sec), `title ${st.id} ${v.id}`);
      box.append(f); return f;
    });
    function mark() {
      const v = T.find((x) => x.id === cur()), r = rec[0];
      for (const f of figs) f.classList.toggle('on', f.dataset.id === v.id);
      desc.innerHTML = `<b>${esc(v.id)} ${esc(v.name)}</b>: ${esc(v.how)}` + (v.rec ? `<br><span class="star">★</span> Recommended: ${esc(r.why ?? '')}` : `<br><span class="star">★</span> Recommended is ${esc(r.id)} ${esc(r.name)}: ${esc(r.why ?? '')}`);
    }
    mark();
  }
  let visible = false;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(viewer);
  const animating = () => visible && st.t === null && st.stage !== 'today' && STAGE[st.stage].flags.motion;
  const put = (r, k, d, w, h) => { const c = (r[k] ??= document.createElement('canvas')); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } c.getContext('2d', { willReadFrequently: true }).putImageData(new ImageData(d, w, h), 0, 0); return c; };
  // ---- the finish on the graphics chip (kit.js): the same steps as below, once this size's colours are known. The first pictures of a size are finished here, which finds the colours;
  // later ones are read back unfinished now and then, for colours not seen before. SP_CHIP = false keeps everything here (dive/finishcheck.mjs compares the two).
  const CHIP_FX = ['bloom', 'scanlines', 'vignette'], CHIP_MS = 4, RAW_EVERY = 0.7;
  /** What the next picture's finish is on the chip, or null: it is finished here. */
  function chipFinish(r, pal, G, v, rim, outline, w, h, gs, gw, gh, later) {
    const C = r[pal], plain = gradePlain(G); if (window.SP_CHIP === false || r.paints || !C?.arr.length || (pal === 'hiPal' && r.hiW !== w) || (pal === 'phPal' && C.w !== w)) return null;
    for (const [k, f] of Object.entries(G.fx)) if (!CHIP_FX.includes(k) || (f.region && f.region.mode !== 'all' && !(k === 'bloom' && f.region.mode === 'mat' && !f.region.soft))) return null;
    if (!G.keep || G.adj.dim !== 0) return null;
    C.lut ??= T3.paletteLut(); if (!C.lut.grow(C.arr, CHIP_MS) && !C.known) return null; C.known = true;
    gradeSize(w, h, gs); let fx; try { fx = sizedFx(G.fx); } finally { gradeSize(W, H); }
    const now_ = performance.now() / 1000, raw = later && !(C.rawAt > now_ - RAW_EVERY); if (raw) C.rawAt = now_;
    return { w, h, lut: C.lut, vis: v, width: outline, rim: rim ?? 0, grid: [gw, gh], raw, ids: !!P3FX.active?.[layer] || !!P3FX.marks[layer]?.length, grade: plain ? null : { preset: G.preset, adj: G.adj, key: PAL_CACHE.get(C.arr)?.key ?? null, bloom: fx.bloom, scanlines: fx.scanlines, vignette: fx.vignette } };
  }
  function chipDone(r, k, hi, v, moment, gone, phone) {
    window.SP_CHIPPED = (window.SP_CHIPPED ?? 0) + 1;
    if (hi.raw) { const d = hi.raw, n = hi.w * hi.h, prop = new Uint8Array(n); for (let i = 0; i < n; i++) { const a = d[i * 4 + 3]; prop[i] = a >= 128 ? 2 : a >= 64 ? 1 : 0; } visPreData(d, n, prop, v); number(r[k + 'Pal'], d); }
    const c = put(r, k + 'Cv', hi.data, hi.w, hi.h); if (moment && hi.fx) { window.SP_PHONE = phone; try { P3FX.post(layer, c, hi.fx, moment); } finally { window.SP_PHONE = undefined; } }
    if (gone !== undefined) window.SP_GONE = gone; return { canvas: c, fx: null };
  }
  /** The same picture as paint() for the props page, drawn w pixels wide (fullscreen, owner 2026-12-22): the scene is
   * rendered at that size, then graded, lit up and outlined there. Returns { canvas, fx (a canvas to lay over it, or null) }. */
  const paintHi = (t, w, o) => (w <= W ? smallHi(t) : hiJob(t, w, o, false).finish());
  function smallHi(t) { if (st.stage !== 'p3') throw new Error(`${st.id}: fullscreen draws the props page only`); paint(t); return { canvas: cv, fx: fxv }; }
  /** A picture under way whose finish may be done in parts: part() does one and says whether nothing is left but finish(), which does what is left and gives the picture. */
  function byParts(ready, finishing) {
    const g = finishing(); let done = null; const part = () => { if (!done) { const q = g.next(); if (q.done) done = q; } return done !== null; };
    return { ready, part, finish() { while (!part()); return done.value; } };
  }
  function hiJob(t, w, o, later) {
    if (st.stage !== 'p3') throw new Error(`${st.id}: fullscreen draws the props page only`);
    const r = R[st.id], shot = st.shot, G0 = gradeFor(layer, st.id), G = { ...G0, adj: { ...G0.adj, dim: 0 } }, v = visFor(layer), rim = rimFor(layer), mats = Object.values(G.fx).some((f) => f.region?.mode === 'mat');
    const chip = chipFinish(r, 'hiPal', G, v, rim, o.outline, w, pxHeight(w), w / W, W, H, later); let job; T3.setScale(w / W); T3.setFinish(chip); try { job = r.fine(r.sc.thumbs[shot], t, later, mats && !chip); } finally { T3.setScale(1); T3.setFinish(null); }
    const moment = P3FX.now(layer), gone = window.SP_GONE;
    return byParts(job.ready, function* () {
      const hi = job.finish(); if (!hi || hi.w !== w) throw new Error(`${st.id}: asked for a ${w}-wide frame, got ${hi?.w}`);
      const { h } = hi, d = hi.data; if (hi.final) return chipDone(r, 'hi', hi, v, moment, gone);
      if (hi.md) { // what the scene painted over the game-size frame after the render, added to the finer one, smoothed
        const { md, lo } = hi, dl = new Float32Array(W * H * 3); let any = false;
        for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) { const q = md[i * 4 + c] - lo[i * 4 + c]; if (q) { dl[i * 3 + c] = q; any = true; } }
        if (any) addSmooth(d, w, h, dl, 1);
      }
      visPreData(d, w * h, hi.prop, v); yield;
      if (r.hiW !== w) { r.hiW = w; r.hiPal = null; }
      if (hi.md) r.paints = true; // a scene that paints on its finished frame: the finish stays here
      if (!gradePlain(G)) { // all colours drawn so far at this size, for the grade to snap back to (a new list only when the size is new, so its lookup is kept)
        const colours = number((r.hiPal ??= newColours()), d), mat = mats ? matFor(shot, { ramp: r.F.ramp, names: r.names }) : null; let ramp = null;
        if (mat) { ramp = new Int16Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) ramp[y * w + x] = mat.ramp[Math.floor((y * H) / h) * W + Math.floor((x * W) / w)]; }
        gradeSize(w, h); try { gradeData(d, G, { t, mask: null, palette: colours.arr, colours, mat: mat && { ramp, names: mat.names } }); } finally { gradeSize(W, H); }
      }
      yield; if (hi.prop) visPostHi(d, w, h, hi.prop, v, o.outline, rim, hi.fx); yield;
      const c = put(r, 'hiCv', d, w, h); P3FX.post(layer, c, hi.fx, moment); if (gone !== undefined) window.SP_GONE = gone;
      return { canvas: c, fx: null };
    });
  }
  /** The upright phone's shot (phone.js): the same room and day at the same moment through a camera of its own, w x h drawn pixels.
   * Returns { canvas, fx } like paintHi. o: { outline, view } (view: another shot than the layer's own, to try one). */
  const paintPhone = (t, w, h, o = {}) => phoneJob(t, w, h, o, false).finish();
  function phoneJob(t, w, h, o, later) {
    if (st.stage !== 'p3') throw new Error(`${st.id}: the phone's shot is of the props page only`);
    const r = R[st.id], shot = window.P3PHONE.shot(layer, w, h, o.view), G0 = gradeFor(layer, st.id), G = { ...G0, adj: { ...G0.adj, dim: 0 } }, v = visFor(layer), rim = rimFor(layer);
    const chip = chipFinish(r, 'phPal', G, v, rim, o.outline ?? 1, w, h, shot.grain, Math.round(w / shot.grain), Math.round(h / shot.grain), later); let job; window.SP_PHONE = shot; T3.setFinish(chip); try { job = r.fine(r.sc.thumbs[st.shot], t, later, false); } finally { window.SP_PHONE = undefined; T3.setFinish(null); }
    const moment = P3FX.now(layer), gone = window.SP_GONE;
    return byParts(job.ready, function* () {
      const hi = job.finish(); if (!hi || hi.w !== w || hi.h !== h) throw new Error(`${st.id}: asked for ${w}x${h}, got ${hi?.w}x${hi?.h}`);
      if (hi.final) { r.phHi = hi; return chipDone(r, 'ph', hi, v, moment, gone, shot); } const d = hi.data; visPreData(d, w * h, hi.prop, v); yield;
      if (!gradePlain(G)) { if (r.phPal?.w !== w) r.phPal = null; const colours = number((r.phPal ??= newColours()), d); colours.w = w; gradeSize(w, h, shot.grain); try { gradeData(d, G, { t, mask: null, palette: colours.arr, colours, mat: Object.values(G.fx).some((f) => f.region?.mode === 'mat') ? { ramp: hi.band, names: hi.bands } : null }); } finally { gradeSize(W, H); } } // as the wide one
      yield; if (hi.prop) visPostHi(d, w, h, hi.prop, v, o.outline ?? 1, rim, hi.fx, Math.round(w / shot.grain), Math.round(h / shot.grain)); yield;
      const c = put(r, 'phCv', d, w, h); window.SP_PHONE = shot; try { P3FX.post(layer, c, hi.fx, moment); } finally { window.SP_PHONE = undefined; }
      if (gone !== undefined) window.SP_GONE = gone; r.phHi = hi; return { canvas: c, fx: null };
    });
  }
  /** A picture in two halves, for two tasks: begin('hi', t, w, null, o) or begin('phone', t, w, h, o) draws the scene and returns at once; when ready() says the pixels have come back,
   * finish() gives what paintHi or paintPhone would have given (asked earlier, it waits). What the caller sets round a picture (SP_NUDGE, SP_DOWN, SP_DESCENT) only matters at begin; SP_GONE is that
   * picture's after finish. Several may be under way; finish them in the order they were begun (the grade snaps to the colours drawn so far). part() does one part of finishing, for a task of its own, and says when finish() has nothing long left.
   * The canvas is the same one every time: use it before the next finish. */
  /** Get a picture ready in small tasks: today's critters are built one a task, the shaders compile beside the page, then each is taken in. Resolves when begin() with the same arguments has nothing left
   * to build or compile. SP_NUDGE, SP_DOWN and SP_DESCENT are read when it is called (a way down has lamps of its own, so shaders of its own). */
  async function warm(kind, t, w, h, o = {}) {
    if (kind !== 'hi' && kind !== 'phone') throw new Error(`warm: ${kind}, want hi or phone`);
    const ask = { SP_NUDGE: window.SP_NUDGE, SP_DOWN: window.SP_DOWN, SP_DESCENT: window.SP_DESCENT, SP_PHONE: kind === 'phone' ? window.P3PHONE.shot(layer, w, h, o.view) : undefined }, r = R[st.id], P = r.sc.thumbs[st.shot], rest = async () => { await nextTask(); await window.SP_REST?.(); }; // the game says when a step may run
    const asking = (f) => { const had = Object.fromEntries([...Object.keys(ask), 'SP_GONE'].map((k) => [k, window[k]])); Object.assign(window, ask); T3.setScale(kind === 'hi' && w > W ? w / W : 1); try { return f(); } finally { T3.setScale(1); Object.assign(window, had); } };
    const build = async (upTo) => { for (;;) { await rest(); if (asking(() => r.prime(P, t, upTo, STEP()))) return; do await rest(); while (!asking(() => T3.goOn(STEP()))); } }; // as many turns as it takes
    await build('critters');
    await rest(); if (P3.sets[layer]) while (P3.fetch(layer, P3.sets[layer], 1)) await rest();
    await build('way'); await build('shaders');
    do await rest(); while (T3.paintSome(STEP())); // the textures all this asked for
    await build(null);
    do await rest(); while (!T3.ready(STEP()));
    while (!T3.compiled()) await new Promise((k) => setTimeout(k, 10));
    for (let t0 = performance.now(); T3.settle();) if (performance.now() - t0 > STEP()) { await rest(); t0 = performance.now(); }
    do await rest(); while (!T3.first(STEP()));
    await rest();
  }
  const under = [];
  function begin(kind, t, w, h, o = {}) {
    if (kind !== 'hi' && kind !== 'phone') throw new Error(`begin: ${kind}, want hi or phone`);
    let job;
    if (kind === 'hi' && w <= W) { const q = smallHi(t), gone = window.SP_GONE, keep = (c) => { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); return k; }, out = { canvas: keep(q.canvas), fx: keep(q.fx) }; job = { ready: () => true, part: () => true, finish: () => { if (gone !== undefined) window.SP_GONE = gone; return out; } }; } // the game's own size is drawn whole at once
    else job = kind === 'hi' ? hiJob(t, w, o, true) : phoneJob(t, w, h, o, true);
    under.push(job);
    const mine = () => { if (under[0] !== job) throw new Error(`${st.id}: finish pictures once each, in the order they were begun`); };
    return { ready: job.ready, part: () => { mine(); return job.part(); }, finish: () => { mine(); under.shift(); return job.finish(); } };
  }
  return {
    R, st, show, more, renderGrade, paintHi, paintPhone, begin, warm, repaint: () => paint(st.t ?? 0), paintAt: (t) => paint(t),
    refreshProps: () => { if (PROPS) { renderProps(); visRender(); } }, // the thumbnails again (visibility changed)
    /** for the checker: the last grade's regions and notes, and the material map the scoped effects used */
    gradeDebug: () => ({ grade: lastGrade, mat: lastMat && { ramp: lastMat.ramp.slice(), names: lastMat.names } }),
    /** on screen and animating (off-screen cards never repaint) */
    animating,
    tick(t) { if (!animating()) return; paint(t); },
  };
}

window.SP_ERRORS = [];
window.SP_NO_PROPS3D = [];
window.SP_LAYERS = {};
// ?game: the page is a room of the game (src/debug/world3d.ts), which asks for every picture itself: it never draws of its own accord, and builds only the critters that are out (P3.fetch).
window.SP_GAME = new URLSearchParams(location.search).has('game'); if (window.SP_GAME) window.SP_FULL_ON = true;
const host = document.getElementById('sp-host');
// The owner's picks: kept in the page (STORE, mirrored for Lavish's reloads) until the bar queues them to Lavish.
// Each layer's selection: { id, shot }. A new key from 2026-12-21: the old one held version-only picks, now the owner's
// choices (SETTLED), and the page opens on those.
const PICK_KEY = 'nullion.fidelity.selected.6'; // per round: a new round opens on its new versions
const PICKS = JSON.parse(lsGet(PICK_KEY) ?? '{}');
const TPICKS = JSON.parse(lsGet(TITLE_KEY) ?? '{}'); // titles mode: layer -> the title variant the owner picked
window.SP_TITLE = window.SP_TITLE || {};
window.SP_TITLE_CASE = JSON.parse(lsGet(CASE_KEY) ?? '{}');
if (TITLES) window.SP_TITLE_MODE = lsGet(TITLE_MODE_KEY) ?? 'daily';
let queuedSig = null;
function savePicks() { lsSet(PICK_KEY, Object.keys(PICKS).length ? JSON.stringify(PICKS) : null); renderPickBar(); }
const pickBar = document.createElement('div'); pickBar.id = 'pickbar';
pickBar.innerHTML = `<label class="depth" title="Richer: solid in-between shades of each layer's own colours; most: twice as many. As the game: today's palettes.">Colours <select><option value="3">most (twice the in-between shades)</option><option value="2">richer</option><option value="0">as the game</option></select></label><label class="depth" title="How much the set piece dims behind the props in the two In the game passes. As the game: rule S2, mid and dark tones only.">In-game dim <select><option value="game">as the game</option><option value="half">half</option><option value="off">off</option></select></label><label class="depth" title="The grade of the In the game passes for every layer that has no grade of its own.">Grade for all layers <select class="grade-all"><option value="">each layer's recommended</option>${Object.entries(GRADES).map(([k, n]) => `<option value="${k}">${esc(n)}</option>`).join('')}</select></label><label class="depth" title="The pixel size of the In the game passes for every layer without its own.">Pixel size for all layers <select class="px-all">${PX_SIZES.map((w) => `<option value="${w}">${w}×${pxHeight(w)}${w === W ? ' (the game)' : ''}</option>`).join('')}</select></label><span class="count"></span><button type="button" data-lavish-action>Queue picks</button><span class="queued"></span>`;
document.body.append(pickBar);
if (TITLES) { // titles: no grades or pixel sizes here; a Names switch for the layers with a Daily and an Endless name
  for (const k of ['.grade-all', '.px-all']) pickBar.querySelector(k).closest('label').hidden = true;
  pickBar.querySelector('.count').insertAdjacentHTML('beforebegin', `<label class="depth" title="Layers shared by both modes have two names (Ring −3 is the Management Engine in Endless): which one the titles show.">Names <select class="tmode"><option value="daily">Daily</option><option value="endless">Endless</option></select></label>`);
  const sel = pickBar.querySelector('.tmode'); sel.value = window.SP_TITLE_MODE;
  sel.onchange = () => { window.SP_TITLE_MODE = sel.value; lsSet(TITLE_MODE_KEY, sel.value === 'daily' ? null : sel.value); rebuildLayers(); renderPickBar(); };
  const h2 = [...document.querySelectorAll('h2')].find((e) => e.textContent.startsWith('Set pieces, through'));
  if (!h2) throw new Error('titles mode: the page heading moved');
  h2.textContent = CRIT ? 'Every layer' : PROPS ? 'Props' : 'Titles';
  if (PROPS) { // the bar plays the picked indicator of each moment on every layer (owner, 2026-12-22: always visible)
    for (const k of ['.grade-all', '.px-all']) pickBar.querySelector(k).closest('label').hidden = true;
    pickBar.querySelector('.count').insertAdjacentHTML('beforebegin', `<span class="fx-bar"><span>Play</span>${Object.entries(P3FX.TRIGGERS).sort(([, a], [, b]) => ((a.on === 'critter') - (b.on === 'critter'))).map(([k, tr], i, all) => (i && all[i - 1][1].on !== 'critter' && tr.on === 'critter' ? '<span class="fx-sep">critters</span>' : '') + `<button type="button" class="fx-play" data-t="${k}" title="${esc(tr.name)}: the animation picked at the top">${esc(tr.name)}</button>`).join('')}<button type="button" class="fx-play fx-stop">Stop</button><span class="fx-msg"></span></span>`);
    const fb = pickBar.querySelector('.fx-bar'), fmsg = fb.querySelector('.fx-msg');
    fb.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('fx-stop')) { for (const l of Object.keys(window.SP_LAYERS)) { P3FX.stop(l); window.SP_LAYERS[l].repaint(); } fmsg.textContent = ''; return; }
      const miss = fxPlay(Object.keys(window.SP_LAYERS), b.dataset.t, fxPicks()[b.dataset.t]); fmsg.textContent = miss.length ? `none in ${miss.length} layer${miss.length > 1 ? 's' : ''}` : ''; });
  }
  if (PROPS) { // the page's visibility, above every layer
    const box = document.createElement('section'); box.className = 'vis vis-page';
    box.innerHTML = `<details><summary><b>Visibility</b>: settled on the thin outline (open to adjust every layer at once)</summary><p>These settings apply to every layer; a layer’s own panel (under its notes) overrides them for that layer alone. They go with Queue ${THING}s.</p><div class="vis-body"></div><button type="button" class="vis-reset">Back to the settled look</button></details>`;
    h2.nextElementSibling.after(box);
    box.after(fxPanel());
    const vc = visControls(box.querySelector('.vis-body'), visPage, (v) => { lsSet(VIS_KEY, JSON.stringify(v)); visChanged(null); });
    box.querySelector('.vis-reset').onclick = () => { lsSet(VIS_KEY, null); vc.render(); visChanged(null); };
  }
  h2.nextElementSibling.innerHTML = CRIT ? 'Click a picture to go to its layer. There, click a critter to see it alone, moving, and to turn it round beside the view. Accept it or ask for a change, then <b>Queue critters</b> at the bottom. The <b>Play</b> buttons in the bar play the settled indicators on every layer.' : PROPS ? 'Each layer as you accepted it, title included, now with its props standing in the place itself: lit by the scene, casting its shadows, behind what is in front of them. The first thumbnail is one day’s mix; the others show each prop alone where it best sits, cropped close. Mark each prop, add a note to any, then Queue props.' : 'Every layer, as you accepted it, with its name built into the place. Under each layer: its title variants (★ is the recommended one). Click one to see it move in the big view, mark the layer accepted or ask for changes with a note, then <b>Queue picks</b> at the bottom. <b>Names</b> at the bottom switches the layers that have two names between their Daily and Endless names.';
}
if (CRIT) { // the overview: one still per layer, a link to its section; the settled indicators fold away
  const h2 = [...document.querySelectorAll('h2')].find((e) => e.textContent === 'Every layer'), g = document.createElement('nav'); g.className = 'crit-over';
  g.innerHTML = Object.keys(window.SP_ORDER).filter((l) => window.SP_ORDER[l].length).map((l) => `<a href="#sp-${l}" data-l="${l}"><img src="critters-page/${l}.png" width="300" height="170" alt="${esc(LAYER_NAMES[l] ?? l)}"><span>${esc(LAYER_NAMES[l] ?? l)}</span></a>`).join('');
  g.onclick = (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const s = SP_SLOTS[a.dataset.l]; if (!s) throw new Error(`no section for ${a.dataset.l}`); s.scrollIntoView({ block: 'start' }); }; // a layer builds when it nears the screen, so the jump goes to its slot
  h2.nextElementSibling.after(g);
  const fx = document.querySelector('.fx-page'), dt = document.createElement('details'); dt.innerHTML = '<summary><b>In-world indicators</b>: settled (open to see or change what the Play buttons play)</summary>'; fx.before(dt); dt.className = 'vis vis-page'; dt.append(fx);
}
{ const sel = pickBar.querySelector('.depth select'); sel.value = String(DEPTH());
  sel.onchange = () => { PAGE.depth = Number(sel.value); lsSet('nullion.fidelity.depth', sel.value); rebuildLayers(); }; }
{ const sel = pickBar.querySelectorAll('.depth select')[1]; sel.value = DIM();
  sel.onchange = () => { PAGE.dim = sel.value; lsSet('nullion.fidelity.dim', sel.value); rebuildLayers(); }; }
/** Recompile every built layer in place (colour depth and in-game dim are read when a version compiles), keeping what
 * each layer shows. A scene compiled at depth > 0 holds dense ramps: put its source ramps back first. */
// sel: keep the card's version and shot (a settings change); false after Lavish's replay, which restored the selections
// (PICKS), so the card opens on those.
function rebuildLayers(sel = true) { for (const layer of Object.keys(window.SP_LAYERS)) rebuildLayer(layer, sel); }
function rebuildLayer(layer, sel = true) {
  const b = window.SP_LAYERS[layer]; if (!b) return; // not built yet: it reads the settings when it builds
  const keep = sel ? { id: b.st.id, shot: b.st.shot, stage: b.st.stage, t: b.st.t } : { stage: b.st.stage, t: b.st.t };
  for (const id of window.SP_ORDER[layer]) { const sc = SCENES[id]; if (sc?.rampsGame) { sc.ramps = sc.rampsGame; delete sc.rampsGame; sc._dense = false; } }
  const slot = SP_SLOTS[layer]; slot.replaceChildren();
  window.SP_LAYERS[layer] = layerSection(slot, layer, window.SP_ORDER[layer]);
  window.SP_LAYERS[layer].show(keep, false);
}
{ const sel = pickBar.querySelector('.grade-all'); sel.value = gradeAll();
  sel.onchange = () => { lsSet(GRADE_ALL_KEY, sel.value || null); for (const b of Object.values(window.SP_LAYERS)) { b.renderGrade(); b.repaint(); } renderPickBar(); }; }
{ const sel = pickBar.querySelector('.px-all'); sel.value = String(pxAll());
  sel.onchange = () => { lsSet(PX_ALL_KEY, sel.value === String(W) ? null : sel.value); for (const b of Object.values(window.SP_LAYERS)) { b.renderGrade(); b.repaint(); } renderPickBar(); }; }
function pxList() { return Object.keys(window.SP_ORDER).map((l) => [l, pxOwn(l)]).filter(([, v]) => v !== null).map(([l, v]) => ({ layer: l, name: LAYER_NAMES[l] ?? l, px: v })); }
/** The grades the owner chose: each layer's own, and the page-wide preset. */
function gradeList() { return Object.keys(window.SP_ORDER).map((l) => [l, gradeOwn(l)]).filter(([, g]) => g).map(([l, g]) => ({ layer: l, name: LAYER_NAMES[l] ?? l, grade: g })); }
/** What Queue picks sends: every layer's selection as it stands. A layer the owner hasn't touched sends what it opens
 * on (built) or their choice (not built yet), so nothing needs ticking. */
function pickList() {
  return Object.keys(window.SP_ORDER).filter((l) => window.SP_ORDER[l].length).map((l) => {
    const b = window.SP_LAYERS[l], sel = b ? { id: b.st.id, shot: b.st.shot } : PICKS[l] ?? (SETTLED[l] ? { id: SETTLED[l].version, shot: SETTLED[l].shot } : null);
    return sel && { layer: l, name: LAYER_NAMES[l] ?? l, pick: sel.id, shot: sel.shot, touched: !!PICKS[l] };
  }).filter(Boolean);
}
// per-layer feedback: { mark: 'accept' | 'changes' | null, text }; in memory (Lavish's sandbox has no storage), mirrored
// to localStorage when the page has it
const FEEDBACK_KEY = CRIT ? 'nullion.fidelity.cfeedback-layer.2' : PROPS ? 'nullion.fidelity.pfeedback-layer.1' : TITLES ? 'nullion.fidelity.tfeedback.3' : 'nullion.fidelity.feedback';
// Feedback from a round the owner already sent, and that was acted on, is dropped at load: each note carries the round
// it was written in, and ROUND goes up when a round is answered (so old notes stop being queued again).
const ROUND = 6; // 4: the descent round (version X), 2026-12-21; 5: version Y, X made richer; 6: Z and the T sketches
const currentRound = (o) => Object.fromEntries(Object.entries(o).filter(([, f]) => f.round === ROUND));
const FEEDBACK = currentRound(JSON.parse(lsGet(FEEDBACK_KEY) ?? '{}'));
// an accepted layer starts on "Accept this", so Queue picks sends it accepted unless the owner changes it
if (!TITLES) for (const [l, c] of Object.entries(SETTLED)) if (c.mark === 'accept' && !FEEDBACK[l]) FEEDBACK[l] = { mark: 'accept', text: '', round: ROUND };
if (CRIT) for (const l of CRIT_ACC_LAYERS) FEEDBACK[l] ??= { mark: 'accept', text: '', round: ROUND };
function feedbackOf(layer) { return FEEDBACK[layer] ?? { mark: null, text: '' }; }
function setFeedback(layer, f) {
  if (![null, 'accept', 'changes'].includes(f.mark) || typeof f.text !== 'string') throw new Error(`feedback for ${layer}: ${JSON.stringify(f)}`);
  if (!f.mark && !f.text.trim()) delete FEEDBACK[layer]; else FEEDBACK[layer] = { ...f, round: ROUND };
  lsSet(FEEDBACK_KEY, JSON.stringify(FEEDBACK)); renderPickBar();
}
const FB_ORDER = { changes: 0, accept: 1, note: 2 }, FB_NAME = { changes: 'Request changes', accept: 'Accepted', note: 'Notes' };
/** Every layer with feedback, requested changes first, then accepted, then notes; with what its card shows. */
function feedbackList() {
  return Object.keys(window.SP_ORDER).filter((l) => FEEDBACK[l]).map((l) => {
    // a folded accepted layer that was never opened reports the version and shot it was accepted at
    const f = FEEDBACK[l], b = window.SP_LAYERS[l], st = b?.st, ch = st ? null : SETTLED[l], id = st?.id ?? ch?.version ?? null;
    return { layer: l, name: LAYER_NAMES[l] ?? l, mark: f.mark ?? 'note', text: f.text.trim(), version: id,
      shot: st ? st.shot + 1 : ch ? ch.shot + 1 : null, stage: st ? STAGE[st.stage].name : null, grade: gradeText(gradeFor(l, id)) };
  }).sort((a, b) => FB_ORDER[a.mark] - FB_ORDER[b.mark]);
}
/** Titles mode: each layer's title as it stands (picked here, else the recommended one). */
function titleList() {
  return Object.keys(window.SP_ORDER).filter((l) => window.SP_ORDER[l].length).map((l) => {
    const T = SCENES[window.SP_ORDER[l][0]]?.titles;
    if (!Array.isArray(T) || !T.length) return { layer: l, name: LAYER_NAMES[l] ?? l, missing: true };
    const rec = T.find((x) => x.rec), v = T.find((x) => x.id === (TPICKS[l] ?? rec.id));
    return { layer: l, name: LAYER_NAMES[l] ?? l, title: v.id, titleName: v.name, rec: v === rec, recId: rec.id, recName: rec.name, touched: !!TPICKS[l], case: window.SP_TITLE_CASE[l] };
  });
}
/** Props mode: every built layer's props, with the owner's marks and notes, and the day the mix showed. */
function propList() {
  return Object.keys(window.SP_ORDER).filter((l) => window.SP_ORDER[l].length).map((l) => ({ layer: l, name: LAYER_NAMES[l] ?? l, day: window.SP_PROP_DAY[l] ?? 1,
    props: thingsOf(l).map((d) => ({ id: d.id, name: d.name, game: d.game, mark: PFB[l]?.[d.id]?.mark ?? null, text: (PFB[l]?.[d.id]?.text ?? '').trim() })) }));
}
/** Repaint after a visibility change (layers: those whose own changed; null: the page's, so every layer following it):
 * the big views at once, the thumbnails after the sliders rest. */
let visTimer = null, visPend = new Set();
function visChanged(layers) {
  const ls = layers ?? Object.keys(window.SP_LAYERS).filter((l) => !visOwn(l));
  for (const l of ls) { window.SP_LAYERS[l]?.repaint(); visPend.add(l); }
  clearTimeout(visTimer); visTimer = setTimeout(() => { for (const l of visPend) window.SP_LAYERS[l]?.refreshProps(); visPend.clear(); }, 600);
  renderPickBar();
}
const visSig = () => [window.SP_FULL?.get(), visPage(), Object.keys(window.SP_LAYERS).map((l) => visOwn(l)), lsGet(FXPICK_KEY)];
// ---- in-world indicators (props3t-fx.js): the options for each trigger, played on the layers; the picks are queued
/** What a trigger plays on in a layer: the prop or critter shown alone, else from the day's mix the biggest prop (or the
 * first critter) in view; null when the view has none of that kind. */
let fxTurn = 0; // 'both' moments alternate: a prop, then a critter, on each press
function fxTarget(layer, on, prefer) {
  const sel = window.SP_PROP[layer], d = sel && sel !== '*' ? P3.defs[sel] : null;
  if (d && (on !== 'critter' || d.mount === 'roam')) return d.id;
  const kind = on === 'both' ? (fxTurn % 2 ? 'critter' : 'prop') : on;
  const bx = Object.entries(P3.boxes[layer] ?? {}).filter(([, b]) => !b.behind && b.critter === (kind === 'critter'));
  if (!bx.length) return on === 'both' && kind === 'critter' ? fxTarget(layer, 'prop', prefer) : null;
  const area = ([, b]) => Math.max(0, Math.min(b.box[2], 300) - Math.max(b.box[0], 0)) * Math.max(0, Math.min(b.box[3], 170) - Math.max(b.box[1], 0)), pref = ([id]) => (prefer?.(id) ? 1 : 0);
  return (kind === 'critter' ? bx[0] : bx.sort((a, b) => pref(b) - pref(a) || area(b) - area(a))[0])[0];
}
function fxPlay(layers, trig, opt) {
  const out = []; fxTurn++;
  for (const l of layers) {
    const tr = P3FX.TRIGGERS[trig], on = tr.on, pid = fxTarget(l, on, tr.prefer);
    if (!pid) { out.push(`${LAYER_NAMES[l] ?? l}: no ${on} in its view`); continue; }
    P3FX.play(l, trig, opt, pid); window.SP_LAYERS[l].repaint();
  }
  return out;
}
function fxPanel() {
  const box = document.createElement('section'); box.className = 'vis vis-page fx-page';
  const pk = fxPicks();
  box.innerHTML = `<h3>In-world indicators</h3><p>What the game draws over the frame for props and critters, done in the 3D space instead. Pick one animation per moment here (my recommendation is picked to start, marked); the buttons in the bar at the bottom play the picked one on every layer, on the prop or critter shown alone, else on the biggest prop or a critter in the day’s mix. The picks go with Queue ${THING}s.</p>` +
    Object.entries(P3FX.TRIGGERS).map(([k, tr]) => `<div class="fx-row"><div class="fx-head"><b>${esc(tr.name)}</b>${P3FX.NEW.includes(k) ? ' <i class="fx-new">New options</i>' : ''}${P3FX.SETTLED.includes(k) ? ' <i class="fx-rec">Settled</i>' : ''} <span>${esc(tr.game)}</span>${k === 'rarity' ? ` <label class="fx-rar">Preview as <select>${Object.keys(P3FX.RARITY).map((r) => `<option${r === P3FX.rarity ? ' selected' : ''}>${r}</option>`).join('')}</select></label>` : ''}</div><div class="fx-opts">${Object.entries(tr.options).filter(([o]) => !P3FX.SETTLED.includes(k) || pk[k] === o).map(([o, op]) => `<div class="fx-opt"><label><input type="radio" name="fx-${k}" value="${o}"${pk[k] === o ? ' checked' : ''}> <b>${esc(op.name)}</b></label>${P3FX.RECOMMENDED[k] === o ? '<i class="fx-rec">Recommended</i>' : ''}<span>${esc(op.how)}</span></div>`).join('')}</div></div>`).join('');
  box.querySelector('.fx-rar select').onchange = (e) => { P3FX.rarity = e.target.value; };
  box.addEventListener('change', (e) => { const r = e.target; if (r.type !== 'radio') return; lsSet(FXPICK_KEY, JSON.stringify({ ...JSON.parse(lsGet(FXPICK_KEY) ?? '{}'), [r.name.slice(3)]: r.value })); renderPickBar();
    const k = r.name.slice(3); for (const l of Object.keys(window.SP_LAYERS)) if (P3FX.active[l]?.trigger === k) { P3FX.stop(l); window.SP_LAYERS[l].repaint(); } }); // a playing one of that moment ends: play the new pick from the bar
  return box;
}
function queueProps() {
  const pl = propList(), fl = feedbackList();
  let text = `${CRIT ? 'Critters' : 'Props'} (${pl.reduce((n, l) => n + l.props.length, 0)} in ${pl.length} layers)`;
  const own = Object.keys(window.SP_LAYERS).filter((l) => visOwn(l));
  const fp = fxPicks(); text += `\nIn-world indicators: ` + Object.entries(P3FX.TRIGGERS).map(([k, tr]) => `${tr.name.toLowerCase()}: ${fp[k] ? tr.options[fp[k]].name.toLowerCase() : 'not picked'}`).join('; ');
  text += `\nVisibility, the page: ${visText(visPage())}` + own.map((l) => `\n- ${LAYER_NAMES[l] ?? l}, its own: ${visText(visOwn(l))}`).join('');
  if (window.SP_FULL) text += `\nFullscreen: ${window.SP_FULL.text()}`;
  for (const l of pl) {
    text += `\n${l.name} (the mix seen on day ${l.day}):`;
    for (const [m, nm] of [['changes', 'Change'], ['accept', 'Accepted'], [null, 'Not marked']]) {
      const ps = l.props.filter((p) => p.mark === m); if (!ps.length) continue;
      text += `\n- ${nm}: ` + ps.map((p) => `${p.name} (${p.game})${p.text ? ': ' + p.text : ''}`).join('; ');
    }
    const f = fl.find((x) => x.layer === l.layer); if (f) text += `\n- The layer${f.mark !== 'note' ? ` (${FB_NAME[f.mark].toLowerCase()})` : ''}${f.text ? ': ' + f.text : ''}`;
  }
  if (!window.lavish?.queuePrompt) { pickBar.querySelector('.queued').textContent = 'Lavish is not connected: open this page in the Lavish session'; return; }
  window.lavish.queuePrompt(text, { tag: 'props', text, queueKey: 'picks', element: pickBar, data: { indicators: fxPicks(), fullscreen: window.SP_FULL?.get() ?? null, visibility: { page: visPage(), layers: Object.fromEntries(own.map((l) => [l, visOwn(l)])) }, props: pl, feedback: fl.map((f) => ({ layer: f.layer, mark: f.mark, text: f.text })) } });
  queuedSig = JSON.stringify([pl, fl, visSig()]); renderPickBar();
}
function queueTitles() {
  const tl = titleList(), fl = feedbackList(), mode = window.SP_TITLE_MODE;
  let text = `Titles (${tl.length}), names shown: ${mode === 'endless' ? 'Endless' : 'Daily'}`;
  text += tl.map((t) => `\n- ${t.name}: ` + (t.missing ? 'no variants yet' : `${t.title} ${t.titleName}${t.rec ? ' (the recommended one)' : ` (recommended was ${t.recId} ${t.recName})`}${t.case ? `, letter case ${CASE_NAMES[t.case]}` : ''}`)).join('');
  for (const m of ['changes', 'accept', 'note']) {
    const fs = fl.filter((f) => f.mark === m); if (!fs.length) continue;
    text += `\n${FB_NAME[m]} (${fs.length}):` + fs.map((f) => { const t = tl.find((x) => x.layer === f.layer); return `\n- ${f.name}${t && !t.missing ? ` (${t.title} ${t.titleName})` : ''}${f.text ? ': ' + f.text : ''}`; }).join('');
  }
  if (!window.lavish?.queuePrompt) { pickBar.querySelector('.queued').textContent = 'Lavish is not connected: open this page in the Lavish session'; return; }
  window.lavish.queuePrompt(text, { tag: 'titles', text, queueKey: 'picks', element: pickBar, data: { mode, titles: tl, feedback: fl.map((f) => ({ layer: f.layer, mark: f.mark, text: f.text })) } });
  queuedSig = JSON.stringify([tl, fl, mode]); renderPickBar();
}
function renderPickBar() {
  if (PROPS) {
    const pl = propList(), all = pl.flatMap((l) => l.props), nOf = (m) => all.filter((p) => p.mark === m).length;
    pickBar.querySelector('.count').innerHTML = `<b>${nOf('accept')}</b> accepted, <b>${nOf('changes')}</b> to change, of ${all.length} ${THING}s`;
    pickBar.querySelector('button[data-lavish-action]').textContent = `Queue ${THING}s`;
    pickBar.querySelector('.queued').textContent = queuedSig === null ? '' : JSON.stringify([pl, feedbackList(), visSig()]) === queuedSig ? 'Queued: press Send in Lavish' : 'Changed since queued: queue again';
    return;
  }
  if (TITLES) {
    const tl = titleList(), fl = feedbackList(), nOf = (m) => fl.filter((f) => f.mark === m).length;
    pickBar.querySelector('.count').innerHTML = `<b>${tl.filter((t) => t.touched).length}</b> of ${tl.length} titles picked here` + (fl.length ? ` · ${nOf('accept')} accepted, ${nOf('changes')} to change` : '');
    pickBar.querySelector('.queued').textContent = queuedSig === null ? '' : JSON.stringify([tl, fl, window.SP_TITLE_MODE]) === queuedSig ? 'Queued: press Send in Lavish' : 'Changed since queued: queue again';
    return;
  }
  const list = pickList(), total = Object.values(window.SP_ORDER).filter((ids) => ids.length).length, sig = JSON.stringify(list);
  const fl = feedbackList(), nOf = (m) => fl.filter((f) => f.mark === m).length;
  pickBar.querySelector('.count').innerHTML = `<b>${list.filter((p) => p.touched).length}</b> of ${total} layers changed here` + (fl.length ? ` · ${[['changes', 'to change'], ['accept', 'accepted'], ['note', fl.filter((f) => f.mark === 'note').length === 1 ? 'note' : 'notes']].filter(([m]) => nOf(m)).map(([m, w]) => `<b>${nOf(m)}</b> ${w}`).join(', ')}` : '');
  const gsig = JSON.stringify([gradeAll(), gradeList()]) + JSON.stringify(fl) + JSON.stringify([pxAll(), pxList()]);
  pickBar.querySelector('button[data-lavish-action]').disabled = !list.length && !gradeAll() && !gradeList().length && !fl.length && pxAll() === W && !pxList().length;
  pickBar.querySelector('.queued').textContent = queuedSig === null ? '' : sig + gsig === queuedSig ? 'Queued: press Send in Lavish' : 'Changed since queued: queue again';
}
pickBar.querySelector('button[data-lavish-action]').onclick = () => {
  if (PROPS) return queueProps();
  if (TITLES) return queueTitles();
  const list = pickList(), grades = gradeList(), all = gradeAll(), fl = feedbackList(), pxs = pxList(), pxa = pxAll();
  if (!list.length && !grades.length && !all && !fl.length && !pxs.length && pxa === W) return;
  // each pick carries everything that draws it: the grade and effects in force (its own, the page-wide preset over the
  // recommended effects, or the recommended) and its pixel size
  const gradeSrc = (l, id) => (gradeOwn(l) ? 'set on this layer' : /\/[xyzt]/.test(id ?? '') ? `plain (version ${id.split('/')[1].replace(/^(z\d+)-3t$/, '$1').replace(/-?3t$/, '').toUpperCase()})` : SETTLED[l]?.grade ? 'your choice' : all ? 'recommended effects, grade for all layers' : 'recommended');
  const pxOf = (l) => pxOwn(l) ?? pxa;
  const lines = list.map((p) => `\n- ${p.name}: ${p.pick.split('/')[1].toUpperCase()}, shot ${p.shot === null ? 'the agent’s pick' : p.shot + 1}; grade (${gradeSrc(p.layer, p.pick)}): ${gradeText(gradeFor(p.layer, p.pick))}; pixel size ${pxOf(p.layer)}×${pxHeight(pxOf(p.layer))}${lsGet(DEPTH_KEY(p.layer)) !== null ? `; colours ${{ 0: 'as the game', 2: 'richer', 3: 'most' }[lsGet(DEPTH_KEY(p.layer))]}` : ''}`);
  const page = { colours: { 0: 'as the game', 2: 'richer', 3: 'most' }[DEPTH()], inGameDim: DIM() };
  let text = `Page: colours ${page.colours}, in-game dim ${{ game: 'as the game', half: 'half', off: 'off' }[page.inGameDim]}`;
  text += `\nPicks (${list.length}):` + (lines.join('') || ' none');
  if (all) text += `\nGrade for all layers: ${GRADES[all]}`;
  if (grades.length) text += `\nGrades (${grades.length}): ` + grades.map((g) => `${g.name}: ${gradeText(g.grade)}`).join('; ');
  if (pxa !== W) text += `\nPixel size for all layers: ${pxa}×${pxHeight(pxa)}`;
  if (pxs.length) text += `\nPixel sizes (${pxs.length}): ` + pxs.map((p) => `${p.name}: ${p.px}×${pxHeight(p.px)}`).join('; ');
  for (const m of ['changes', 'accept', 'note']) {
    const fs = fl.filter((f) => f.mark === m); if (!fs.length) continue;
    text += `\n${FB_NAME[m]} (${fs.length}):` + fs.map((f) => `\n- ${f.name} (${f.version ? `${f.version.split('/')[1].toUpperCase()}, shot ${f.shot}, ${f.stage ?? 'not opened'}` : 'not opened'}; grade: ${f.grade})${f.text ? ': ' + f.text : ''}`).join('');
  }
  if (!window.lavish?.queuePrompt) { pickBar.querySelector('.queued').textContent = 'Lavish is not connected: open this page in the Lavish session'; return; }
  window.lavish.queuePrompt(text, { tag: 'picks', text, queueKey: 'picks', element: pickBar, data: { page, picks: list.map((p) => ({ layer: p.layer, version: p.pick, shot: p.shot, grade: gradeFor(p.layer, p.pick), gradeSource: gradeSrc(p.layer, p.pick), pixelSize: pxOf(p.layer), colours: lsGet(DEPTH_KEY(p.layer)) === null ? 'as the page' : Number(lsGet(DEPTH_KEY(p.layer))) })), gradeAll: all || null, grades: Object.fromEntries(grades.map((g) => [g.layer, g.grade])), feedback: fl, pixelSizeAll: pxa, pixelSizes: Object.fromEntries(pxs.map((p) => [p.layer, p.px])) } });
  queuedSig = JSON.stringify(list) + JSON.stringify([all, grades]) + JSON.stringify(fl) + JSON.stringify([pxa, pxs]); renderPickBar();
};
const PENDING = new Map(), SP_SLOTS = {};
// ---- jobs: expensive first renders run in small slices between frames, nearest the screen first --------------------
// (owner, 2026-12-20: "when i scroll around there is a bit of jitter/jumping"). A job is one card build or one
// thumbnail; a slice runs jobs for up to JOB_SLICE ms, then yields so the page can scroll and paint.
const JOBS = [], JOB_SLICE = 8;
let jobTimer = null;
function jobDistance(el) { const r = el.getBoundingClientRect(); return r.bottom < 0 ? -r.bottom : r.top > innerHeight ? r.top - innerHeight : 0; }
// every job or card repaint over 50 ms is recorded with its name (the checker names what made a slow frame)
window.SP_SLOW = [];
const timed = (name, fn) => { const t0 = performance.now(); try { return fn(); } finally { const ms = performance.now() - t0; if (ms > 50) window.SP_SLOW.push({ name, ms: Math.round(ms), at: Math.round(t0) }); } };
function queueJob(fn, prio, name = 'job') { JOBS.push({ fn, prio, name }); if (jobTimer === null) jobTimer = setTimeout(runJobs, 0); }
function runOne(i) {
  const [j] = JOBS.splice(i, 1);
  try { timed(j.name, j.fn); } catch (e) { console.error(e); window.SP_ERRORS.push(`job: ${e.message}`); }
}
function runJobs() {
  if (window.SP_FULL_ON) { jobTimer = setTimeout(runJobs, 300); return; } // fullscreen has the machine to itself
  jobTimer = null; const t0 = performance.now();
  while (JOBS.length && performance.now() - t0 < JOB_SLICE) {
    let bi = 0, bp = Infinity; JOBS.forEach((j, i) => { const p = j.prio(); if (p < bp) { bp = p; bi = i; } });
    runOne(bi);
  }
  if (JOBS.length) jobTimer = setTimeout(runJobs, 0);
  else if (!PENDING.size) window.SP_SETTLED = true;
}
/** Run every queued job now (the checkers, and anything that needs the page complete). */
window.SP_DRAIN = () => { while (JOBS.length) runOne(0); return true; };
const SLOT_OBS = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { SLOT_OBS.unobserve(e.target); PENDING.get(e.target.dataset.layer)?.(); }
}, { rootMargin: '1500px 0px' });
for (const [layer, ids] of Object.entries(window.SP_ORDER)) {
  if (!ids.length) { // a preliminary page: this layer's agent hasn't finished (the checker fails on it)
    const now = window.SP_ASSETS?.layers?.[layer]?.now;
    host.insertAdjacentHTML('beforeend', `<section class="sp"><h3>${esc(LAYER_NAMES[layer] ?? layer)}</h3><p class="why">Being drafted this round. The game today:</p>${now ? `<img class="today-only" loading="lazy" src="${now}" alt="the game today" style="width:900px;max-width:100%;display:block">` : ''}</section>`);
    continue;
  }
  // 34 layers × several versions is too much to render at load: each layer builds when it nears the screen
  // a placeholder the height of a typical built card (1720 to 2030 px measured), so building one moves little
  const slot = document.createElement('div'); slot.className = 'sp-slot'; slot.style.minHeight = '1780px'; SP_SLOTS[layer] = slot;
  // an accepted layer folds away, closed, and builds only when opened (owner, round 9: "make the layers collapsible in
  // lavish and collapse settled/accepted ones by default with them being on 'accept this' when expanded")
  const fold = !TITLES && SETTLED[layer]?.mark === 'accept' ? document.createElement('details') : null;
  if (fold) {
    fold.className = 'settled-fold';
    fold.innerHTML = `<summary><b>${esc(LAYER_NAMES[layer] ?? layer)}</b> <i class="settled">accepted</i> ${esc(SETTLED[layer].version.split('/')[1].replace(/-?3t$/, '').toUpperCase())}, shot ${SETTLED[layer].shot + 1}</summary>`;
    fold.append(slot); host.append(fold);
    fold.addEventListener('toggle', () => { if (fold.open) PENDING.get(layer)?.(); });
  } else host.append(slot);
  PENDING.set(layer, () => {
    PENDING.delete(layer);
    try { window.SP_LAYERS[layer] = layerSection(slot, layer, ids); }
    catch (e) {
      console.error(e); window.SP_ERRORS.push(`${layer}: ${e.message}`);
      slot.insertAdjacentHTML('beforeend', `<section class="sp broken"><h3>${esc(layer)} failed to draw</h3><pre>${esc(e.stack)}</pre></section>`);
    }
    slot.style.minHeight = '';
  });
  if (!fold) SLOT_OBS.observe(slot); slot.dataset.layer = layer;
  // every card also builds in the background, nearest the screen first, so the page reaches its full height early and
  // scrolling meets cards that are already drawn
  if (!fold) queueJob(() => PENDING.get(layer)?.(), () => jobDistance(slot) + 1, 'build ' + layer);
}
// the three.js renderer (WebGL context, shaders) starts first, before any card needs it
if (typeof T3 !== 'undefined') queueJob(() => T3.renderer(), () => -1);
/** The checkers build every layer at once. */
window.SP_BUILD_ALL = () => { for (const d of document.querySelectorAll('details.settled-fold')) d.open = true; for (const build of [...PENDING.values()]) build(); if (!(window.SP_PLAY && window.SP_FULL_ON)) window.SP_DRAIN(); /* what is left are the page's own thumbnails, which the game never shows */ return Object.keys(window.SP_LAYERS).length; };
// Animation at 12 fps per card, but at most one card repaints in any one frame (the one waiting longest): a card's
// paint costs 10-45 ms, and two in one frame made a visible hitch while scrolling.
const lastPaint = {};
function loop(now) {
  requestAnimationFrame(loop);
  if (window.SP_FULL_ON || window.SP_PLAY) return; // full.js, or play.js on the layers page, paints the one layer showing
  let pick = null, oldest = Infinity;
  for (const [layer, b] of Object.entries(window.SP_LAYERS)) {
    if (!b.animating()) continue;
    const at = lastPaint[layer] ?? -Infinity;
    if (now - at >= 1000 / 12 - 1 && at < oldest) { oldest = at; pick = layer; }
  }
  if (!pick) return;
  lastPaint[pick] = now;
  try { timed('tick ' + pick, () => window.SP_LAYERS[pick].tick(now / 1000)); }
  catch (e) { console.error(e); window.SP_ERRORS.push(`${pick}: ${e.message}`); throw e; }
}
requestAnimationFrame(loop);
window.SP_SCENES = SCENES;
renderPickBar();
window.SP_READY = true;

// Lavish replays the mirrored state after it reloads the page (grade.js mirrorState): take it in, then rebuild the
// cards already built; cards not yet built read it when they build.
function takeReplay(e) {
  const st = replayedState(e.data); if (!st || JSON.stringify(st) === stateJSON()) return;
  for (const k of [...STORE.keys()]) if (k.startsWith('nullion.fidelity.')) STORE.set(k, null);
  for (const [k, v] of Object.entries(st)) STORE.set(k, v);
  for (const o of [PICKS, FEEDBACK]) for (const k of Object.keys(o)) delete o[k];
  Object.assign(PICKS, JSON.parse(lsGet(PICK_KEY) ?? '{}')); Object.assign(FEEDBACK, currentRound(JSON.parse(lsGet(FEEDBACK_KEY) ?? '{}')));
  const d = lsGet('nullion.fidelity.depth'), m = lsGet('nullion.fidelity.dim');
  PAGE.depth = d === null ? null : Number(d); PAGE.dim = m;
  const sels = pickBar.querySelectorAll('.depth select');
  sels[0].value = String(DEPTH()); sels[1].value = DIM();
  pickBar.querySelector('.grade-all').value = gradeAll(); pickBar.querySelector('.px-all').value = String(pxAll());
  mirrorState(); rebuildLayers(false); renderPickBar();
}
window.addEventListener('message', (e) => { if (e.source === parent && e.data?.type === 'lavish:restoreReviewState') takeReplay(e); });
if (window.SP_REPLAY) takeReplay(window.SP_REPLAY);
