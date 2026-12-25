// ---- grade: the final in-game post-process (owner, 2026-12-20: "why does in-game often just wash out the colors?") --
// Why the wash-out: in the In the game passes snap() scales every ramp position by the in-game dim (engine.js, S2_DIM
// 0.62) and swaps in the version's '~s2' twin ramps, which many versions build by mixing 40 % toward a grey and
// scaling by 0.84 (scenes/browser/b.js `quiet`). Both walk colours to dark, grey ends.
// A grade other than Game today renders the scene undimmed and does the dimming itself, per layer:
//   scene (no S2) -> preset + adjustments (the set piece only; props stay as drawn, as in the game) -> effects (at
//   300x170; warps only inside their region) -> keep palette (re-snap to the scene's own colours, ordered dither).
const GRADES = {
  game: 'Game today', keep: 'Keep colour', vivid: 'Vivid', dusk: 'Warm dusk', night: 'Cool night',
  film: 'Faded film', tint: 'Tinted', contrast: 'High contrast',
};
// slider: [label, min, max, step, default]; bool: [label, default]
const ADJ = {
  bright: ['Brightness', -0.5, 0.5, 0.01, 0], contrast: ['Contrast', -0.5, 0.8, 0.01, 0], sat: ['Saturation', -1, 1, 0.01, 0],
  temp: ['Temperature (cool to warm)', -1, 1, 0.01, 0], tint: ['Tint (green to magenta)', -1, 1, 0.01, 0],
  dim: ['How much of the in-game dim', 0, 1.5, 0.01, 1],
};
const EFFECTS = {
  bloom: { label: 'Bloom', scoped: true, p: { threshold: ['Threshold', 0.2, 0.95, 0.01, 0.55], radius: ['Radius', 1, 8, 1, 2], strength: ['Strength', 0, 6, 0.01, 0.9], hue: ['Glow from the strongest colour (not brightness)', false], noProps: ['Props never glow', false], over: ['Glow over the palette (its own colours)', false] } },
  flare: { label: 'Lens flare', p: { strength: ['Strength', 0, 2, 0.01, 0.95], ghosts: ['Ghosts', 0, 6, 1, 4], auto: ['Source: the brightest light', true], x: ['Source x', 0, 299, 1, 60], y: ['Source y', 0, 169, 1, 30] } },
  aberration: { label: 'Colour fringe', p: { px: ['Split at the edges (px)', 1, 4, 1, 1] } },
  grain: { label: 'Grain', p: { amount: ['Amount', 0, 0.3, 0.005, 0.03], size: ['Size (px)', 1, 4, 1, 1], animated: ['Animated', true] } },
  vignette: { label: 'Vignette', p: { radius: ['Radius', 0.2, 1.4, 0.01, 0.55], softness: ['Softness', 0.05, 1.5, 0.01, 0.8], strength: ['Strength', 0, 1, 0.01, 0.5] } },
  scanlines: { label: 'Scanlines', p: { opacity: ['Opacity', 0, 0.7, 0.01, 0.2], spacing: ['Spacing (px)', 2, 4, 1, 2] } },
  haze: { label: 'Heat haze', scoped: true, p: { amp: ['Amplitude (px)', 0.5, 5, 0.1, 2.6], wave: ['Wavelength (px)', 4, 40, 1, 12], speed: ['Speed', 0, 3, 0.05, 1], rise: ['Rises above the hot parts (px)', 0, 60, 1, 24] } },
  ripple: { label: 'Water ripple', scoped: true, p: { amp: ['Amplitude (px)', 0.5, 5, 0.1, 2.6], wave: ['Wavelength (px)', 4, 40, 1, 11], speed: ['Speed', 0, 3, 0.05, 1] } },
  glitch: { label: 'Screen tear', scoped: true, p: { freq: ['How often', 0, 1, 0.01, 0.12], size: ['Tear height (px)', 2, 120, 1, 40], shift: ['Tear shift (px)', 2, 60, 1, 18] } },
};
// the materials a scoped effect follows by default, matched against each version's ramp names
const WATER = ['water', 'sea', 'seaF', 'seaN', 'pool', 'deep', 'spray', 'river', 'lake', 'pond', 'puddle'];
// not 'emit' or 'crack' (litho's windows, landauer's mud); WATER leaves out 'wet' and 'foam' (beach on internet and bus-fabric)
const HOT = ['melt', 'ember', 'flame', 'fire', 'coal', 'lava', 'spark', 'furnace', 'pour', 'heat'];
const REGION_DEF = {
  haze: { mode: 'mat', mats: HOT, top: 0.15, bottom: 0.7, soft: 0.08 },
  ripple: { mode: 'mat', mats: WATER, top: 0.6, bottom: 1, soft: 0.08 },
  glitch: { mode: 'band', mats: [], top: 0.3, bottom: 0.7, soft: 0 },
  bloom: { mode: 'all', mats: [], top: 0, bottom: 1, soft: 0 }, // round 12: a glow from chosen materials only (Interrupts' lenses)
};
// Per layer, from its set piece and four measured audits (2026-12-20), shown as "(recommended)"; the owner's choice
// overrides it. An entry: the preset, then effects as 'name' or ['name', { <param>: v, region: {..} }], and optionally
// { adj: { <adjustment>: v } }.
const GRADE_REC = {
  // internet: the sea only ('foam' and 'wet' also draw the wash on the shingle)
  internet: ['keep', ['ripple', { region: { mats: ['seaF', 'seaN'] } }], 'vignette'],
  browser: ['vivid', 'bloom'], application: ['vivid', 'bloom'],
  bytecode: ['keep', ['grain', { amount: 0.03 }]], jit: ['dusk', 'haze', 'bloom'], runtime: ['keep', 'flare'],
  libraries: ['dusk', 'bloom', ['grain', { amount: 0.03 }]], linker: ['keep', ['bloom', { threshold: 0.8, strength: 0.4 }], ['vignette', { radius: 0.8, strength: 0.25 }], { adj: { dim: 0.6 } }],
  userspace: ['keep', ['bloom', { threshold: 0.75, strength: 0.4 }], { adj: { dim: 0.7 } }],
  kernel: ['contrast', 'vignette'], 'kernel-entry': ['keep', 'vignette'], 'kernel-vfs': ['contrast', 'vignette'],
  'kernel-mm': ['game', 'bloom'], 'kernel-block': ['keep', ['bloom', { threshold: 0.7, strength: 0.5 }], 'vignette'], 'kernel-sched': ['keep', ['vignette', { strength: 0.15, radius: 0.85 }]],
  'kernel-arch': ['contrast', 'vignette'], drivers: ['contrast', 'vignette'], 'bus-fabric': ['keep'],
  firmware: ['tint', 'scanlines', 'vignette'], vmm: ['dusk', 'vignette'], 'ring-1': ['night', 'bloom', 'aberration'],
  ept: ['keep', 'vignette'], 'ring-2': ['keep', 'vignette'], smram: ['film', 'vignette'],
  'ring-3': ['contrast', 'scanlines'], 'me-minix-user': ['dusk', 'vignette'],
  'me-minix-kern': ['tint', ['bloom', { threshold: 0.4, strength: 0.6 }], ['vignette', { strength: 0.3 }], { adj: { dim: 0.7 } }],
  microcode: ['film', ['grain', { amount: 0.03 }]], uarch: ['tint', 'scanlines'],
  rtl: ['keep', ['bloom', { threshold: 0.75, strength: 0.5 }], ['vignette', { strength: 0.35 }]],
  cmos: ['dusk'], litho: ['keep', ['bloom', { threshold: 0.8, strength: 0.5 }]],
  bandgap: ['tint', 'aberration', 'glitch'],
  landauer: ['keep', ['bloom', { threshold: 0.75, strength: 0.4 }], ['vignette', { strength: 0.3 }]],
};

// The owner's choices (2026-12-21 batch, plus the layers settled before it): per layer the version, shot (index; null
// for the agent's pick) and grade exactly as queued, and the mark (accept or changes). Nothing is folded away any more
// (owner: "open everything back up (with my choices selected and highlighted a different color)"): an accepted layer
// opens on its choice, a layer with changes asked opens on its newest take, and the choice is highlighted either way. A settled grade stands in for the recommended one and for the grade for all layers; the owner's
// own choice on the card still overrides it, and Reset this layer returns to it.
const Z = { bright: 0, contrast: 0, sat: 0, temp: 0, tint: 0, dim: 1 };
const SETTLED = { // round 14 queue (2026-12-22): all 34 accepted: the owner's picks; accept where they accepted; own grades where set on the layer
  "internet": { version: "internet/y3t", shot: 0, mark: "accept", grade: null },
  "browser": { version: "browser/y3t", shot: 0, mark: "accept", grade: null },
  "application": { version: "application/z4-3t", shot: 0, mark: "accept", grade: null },
  "bytecode": { version: "bytecode/y3t", shot: 5, mark: "accept", grade: null },
  "jit": { version: "jit/y3t", shot: 0, mark: "accept", grade: null },
  "runtime": { version: "runtime/z4-3t", shot: 0, mark: "accept", grade: null },
  "libraries": { version: "libraries/y-3t", shot: 0, mark: "accept", grade: null },
  "linker": { version: "linker/z6-3t", shot: 0, mark: "accept", grade: null },
  "userspace": { version: "userspace/a3t", shot: 0, mark: "accept", grade: null },
  "kernel": { version: "kernel/z6-3t", shot: 0, mark: "accept", grade: null },
  "kernel-entry": { version: "kernel-entry/z3t", shot: 0, mark: "accept", grade: null },
  "kernel-vfs": { version: "kernel-vfs/z4-3t", shot: 0, mark: "accept", grade: null },
  "kernel-mm": { version: "kernel-mm/z3t", shot: 0, mark: "accept", grade: null },
  "kernel-block": { version: "kernel-block/z4-3t", shot: 0, mark: "accept", grade: null },
  "kernel-sched": { version: "kernel-sched/z3t", shot: 0, mark: "accept", grade: null },
  "kernel-arch": { version: "kernel-arch/z5-3t", shot: 0, mark: "accept", grade: null },
  "drivers": { version: "drivers/z5-3t", shot: 0, mark: "accept", grade: null },
  "bus-fabric": { version: "bus-fabric/d3t", shot: 0, mark: "accept", grade: null },
  "firmware": { version: "firmware/a3t", shot: 0, mark: "accept", grade: null },
  "vmm": { version: "vmm/z4-3t", shot: 0, mark: "accept", grade: null },
  "ring-1": { version: "ring-1/z3t", shot: 3, mark: "accept", grade: null },
  "ept": { version: "ept/z5-3t", shot: 0, mark: "accept", grade: null },
  "ring-2": { version: "ring-2/a3t", shot: 1, mark: "accept", grade: null },
  "smram": { version: "smram/z3t", shot: 0, mark: "accept", grade: null },
  "ring-3": { version: "ring-3/z6-3t", shot: 0, mark: "accept", grade: null },
  "me-minix-user": { version: "me-minix-user/z5-3t", shot: 0, mark: "accept", grade: null },
  "me-minix-kern": { version: "me-minix-kern/z6-3t", shot: 0, mark: "accept", grade: null },
  "microcode": { version: "microcode/z4-3t", shot: 0, mark: "accept", grade: null },
  "uarch": { version: "uarch/z6-3t", shot: 4, mark: "accept", grade: null },
  "rtl": { version: "rtl/z3t", shot: 0, mark: "accept", grade: null },
  "cmos": { version: "cmos/z3t", shot: 1, mark: "accept", grade: null },
  "litho": { version: "litho/z5-3t", shot: 0, mark: "accept", grade: null },
  "bandgap": { version: "bandgap/y3t", shot: 5, mark: "accept", grade: null },
  "landauer": { version: "landauer/z5-3t", shot: 0, mark: "accept", grade: null },
};
window.SP_CHOICES = SETTLED; // the checker reads the owner's choices
const REC_WORD = (layer) => (SETTLED[layer]?.grade ? 'your choice' : 'recommended');
const settledOf = (layer) => (SETTLED[layer]?.grade ? checkGrade(structuredClone(SETTLED[layer].grade), `${layer} (your choice)`) : null);

// ---- the grade object: { preset, adj: {..}, fx: { <effect>: { <param>: v, region? } }, keep } ----------------------
const fxDefaults = (k) => {
  const e = EFFECTS[k]; if (!e) throw new Error(`unknown effect ${JSON.stringify(k)}`);
  const o = Object.fromEntries(Object.entries(e.p).map(([n, d]) => [n, d.length === 2 ? d[1] : d[4]]));
  if (e.scoped) o.region = { ...REGION_DEF[k], mats: [...REGION_DEF[k].mats] };
  return o;
};
function checkNum(v, d, where) {
  if (d.length === 2) { if (typeof v !== 'boolean') throw new Error(`${where} is ${JSON.stringify(v)}, want true or false`); return; }
  if (!(typeof v === 'number' && Number.isFinite(v) && v >= d[1] - 1e-9 && v <= d[2] + 1e-9)) throw new Error(`${where} is ${JSON.stringify(v)}, want ${d[1]}..${d[2]}`);
}
function checkGrade(g, where) {
  if (!g || typeof g !== 'object') throw new Error(`${where}: grade is ${JSON.stringify(g)}`);
  for (const k of Object.keys(g)) if (!['preset', 'adj', 'fx', 'keep'].includes(k)) throw new Error(`${where}: unknown grade field ${k}`);
  if (!(g.preset in GRADES)) throw new Error(`${where}: unknown grade preset ${JSON.stringify(g.preset)}`);
  if (typeof g.keep !== 'boolean') throw new Error(`${where}: keep palette is ${g.keep}`);
  for (const k of Object.keys(ADJ)) checkNum(g.adj?.[k], ADJ[k], `${where}: ${ADJ[k][0]}`);
  for (const k of Object.keys(g.adj)) if (!(k in ADJ)) throw new Error(`${where}: unknown adjustment ${k}`);
  for (const [k, v] of Object.entries(g.fx ?? {})) {
    const e = EFFECTS[k]; if (!e) throw new Error(`${where}: unknown effect ${JSON.stringify(k)}`);
    for (const n of Object.keys(v)) if (!(n in e.p) && !(n === 'region' && e.scoped)) throw new Error(`${where}: ${e.label} has no setting ${n}`);
    // a grade saved before an on/off setting existed (round 12 added bloom's hue and noProps) has it at its default
    for (const [n, d] of Object.entries(e.p)) if (d.length === 2 && v[n] === undefined) v[n] = d[1];
    if (k === 'bloom' && !v.region) v.region = { ...REGION_DEF.bloom, mats: [] }; // a bloom saved before bloom took a region: the whole frame, as it was
    for (const [n, d] of Object.entries(e.p)) checkNum(v[n], d, `${where}: ${e.label} ${d[0]}`);
    if (e.scoped) {
      const r = v.region;
      if (r) for (const rk of Object.keys(r)) if (!['mode', 'mats', 'top', 'bottom', 'soft'].includes(rk)) throw new Error(`${where}: ${e.label} region has no ${rk}`);
      if (!r || !['all', 'band', 'mat'].includes(r.mode)) throw new Error(`${where}: ${e.label} region mode ${r?.mode}`);
      for (const n of ['top', 'bottom', 'soft']) if (!(typeof r[n] === 'number' && r[n] >= 0 && r[n] <= 1)) throw new Error(`${where}: ${e.label} region ${n} is ${r[n]}`);
      if (!(r.top < r.bottom)) throw new Error(`${where}: ${e.label} region top ${r.top} is not above bottom ${r.bottom}`);
      if (!Array.isArray(r.mats) || r.mats.some((m) => typeof m !== 'string')) throw new Error(`${where}: ${e.label} region materials ${JSON.stringify(r.mats)}`);
    }
  }
  return g;
}
const adjDefaults = () => Object.fromEntries(Object.entries(ADJ).map(([k, d]) => [k, d[4]]));
// a version whose own brief asks for effects (the rest of X, Y, Z and the T sketches open plain)
const VERSION_REC = {
  // owner, round 9: "bloom can solve visibility a bit" (the syscall shaft, dimmed)
  'kernel-entry/z3t': ['keep', ['bloom', { threshold: 0.6, strength: 0.5 }], 'vignette'],
  // owner, round 11 (Interrupts): "make them bright just up close, like a big bloom effect ... bloom was what i wanted":
  // a high threshold so only the lit lens blooms, a wide radius for the glow round it
  'kernel-arch/z5-3t': ['keep', ['bloom', { threshold: 0.3, radius: 6, strength: 5, hue: true, noProps: true, over: true, region: { mode: 'mat', mats: ['lensG', 'lensA', 'lensR'] } }]],
};
function gradeRec(layer, rec) {
  if (SETTLED[layer]?.grade) return settledOf(layer);
  const r = rec ?? GRADE_REC[layer]; if (!r) throw new Error(`no recommended grade for layer ${layer}`);
  const adj = adjDefaults(), fx = {};
  for (const e of r.slice(1)) {
    if (typeof e === 'string') { fx[e] = fxDefaults(e); continue; }
    if (Array.isArray(e)) {
      const [k, over] = e, o = fxDefaults(k);
      for (const [n, v] of Object.entries(over)) {
        if (n === 'region') {
          if (!o.region) throw new Error(`${layer}: ${k} takes no region`);
          for (const rk of Object.keys(v)) if (!(rk in o.region)) throw new Error(`${layer}: ${k} region has no ${rk}`);
          o.region = { ...o.region, ...v };
        } else if (n in EFFECTS[k].p) o[n] = v;
        else throw new Error(`${layer}: ${k} has no setting ${n}`);
      }
      fx[k] = o; continue;
    }
    if (e && typeof e === 'object' && Object.keys(e).length === 1 && e.adj) {
      for (const [n, v] of Object.entries(e.adj)) { if (!(n in ADJ)) throw new Error(`${layer}: no adjustment ${n}`); adj[n] = v; }
      continue;
    }
    throw new Error(`${layer}: recommended entry ${JSON.stringify(e)}`);
  }
  return checkGrade({ preset: r[0], adj, fx, keep: true }, `${layer} (recommended)`);
}

// ---- where choices live: in memory for the page's life (Lavish serves the page sandboxed, at an opaque origin, where
// localStorage throws), mirrored to localStorage when the page has it, so a reload outside Lavish keeps them.
const DEPTH_KEY = (layer) => 'nullion.fidelity.depth.' + layer;
const GRADE_ALL_KEY = 'nullion.fidelity.grade.all', GRADE_KEY = (layer) => 'nullion.fidelity.grade.' + layer;
const STORE = new Map();
const STORAGE_OK = (() => { try { const k = 'nullion.fidelity.probe'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; } catch { return false; } })();
const lsGet = (k) => {
  if (STORE.has(k)) return STORE.get(k);
  const v = STORAGE_OK ? localStorage.getItem(k) : null; STORE.set(k, v); return v;
};
const lsSet = (k, v) => {
  STORE.set(k, v);
  if (STORAGE_OK) { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }
  mirrorState();
};
// Across Lavish's reloads (owner, 2026-12-21: "allow picks to persist across reloads"): the sandbox has no storage, but
// Lavish keeps the values of controls inside a [data-lavish-question] for the tab's life and posts them back
// (lavish:restoreReviewState) after a reload. Every choice in STORE is mirrored as JSON into hidden textareas there,
// in chunks under Lavish's 2000-character limit per field; page.js applies them when Lavish replays them.
const STATE_Q = 'page state', STATE_CHUNK = 1800;
function stateJSON() { return JSON.stringify(Object.fromEntries([...STORE].filter(([k, v]) => v !== null && k.startsWith('nullion.fidelity.')).sort())); }
function mirrorState() {
  let box = document.getElementById('lavish-state');
  if (!box) { box = document.createElement('div'); box.id = 'lavish-state'; box.hidden = true; box.dataset.lavishQuestion = STATE_Q; document.body.append(box); }
  const s = stateJSON(), parts = s === '{}' ? [] : s.match(new RegExp(`[\\s\\S]{1,${STATE_CHUNK}}`, 'g'));
  if (parts.length > 190) throw new Error(`page state is ${s.length} characters: more than Lavish keeps`);
  while (box.children.length > parts.length) box.lastElementChild.remove();
  while (box.children.length < parts.length) { const t = document.createElement('textarea'); t.name = 's' + box.children.length; box.append(t); }
  parts.forEach((p, i) => { box.children[i].value = p; });
  box.dispatchEvent(new Event('input', { bubbles: true })); // Lavish reports (and, when empty, forgets) the fields
}
/** The state Lavish replayed (its fields of the page-state question, in order), or null when it carries none. */
function replayedState(msg) {
  const fs = (msg.state?.fields ?? []).filter((f) => f.question === STATE_Q).sort((a, b) => a.index - b.index);
  if (!fs.length) return null;
  const st = JSON.parse(fs.map((f) => f.value).join(''));
  for (const [k, v] of Object.entries(st)) if (!k.startsWith('nullion.fidelity.') || typeof v !== 'string') throw new Error(`replayed page state: bad entry ${k}`);
  return st;
}
/** The page-wide preset ('' = each layer's recommended). */
function gradeAll() { const v = lsGet(GRADE_ALL_KEY) ?? ''; if (v && !(v in GRADES)) throw new Error(`grade for all layers: unknown preset ${v}`); return v; }
/** The layer's own stored choice, or null. */
function gradeOwn(layer) { const v = lsGet(GRADE_KEY(layer)); return v === null ? null : checkGrade(JSON.parse(v), `grade of ${layer}`); }
/** What draws: the layer's own choice, else the recommended effects under the page-wide preset (or the recommended). */
function gradeOf(layer) {
  const own = gradeOwn(layer); if (own) return own;
  if (SETTLED[layer]?.grade) return settledOf(layer);
  const rec = gradeRec(layer), all = gradeAll();
  return all ? { ...rec, preset: all } : rec;
}
/** The grade a version draws with. Version X (2026-12-21, the descent round) opens plain: the owner said effects are
 * optional this round ("you do not need to implement support for every last filter and lens flare"); a grade set on
 * the card still wins. */
function gradeFor(layer, id) {
  const own = gradeOwn(layer); if (own) return own;
  if (VERSION_REC[id]) return gradeRec(layer, VERSION_REC[id]);
  if (/\/(?:[xyz]|t\d)[a-z0-9-]*$/.test(id ?? '') ) return checkGrade({ preset: 'keep', adj: adjDefaults(), fx: {}, keep: true }, `${id} (plain)`);
  return gradeOf(layer);
}
const fmt = (v, d) => (d.length === 2 ? (v ? 'on' : 'off') : String(+v.toFixed(d[3] < 0.01 ? 3 : d[3] < 1 ? 2 : 0)));
function gradeText(g) {
  const adj = Object.entries(g.adj).filter(([k, v]) => v !== ADJ[k][4]).map(([k, v]) => `${ADJ[k][0].toLowerCase()} ${fmt(v, ADJ[k])}`);
  const fx = Object.entries(g.fx).map(([k, v]) => {
    const e = EFFECTS[k], ps = Object.entries(e.p).filter(([n]) => !(k === 'flare' && v.auto && (n === 'x' || n === 'y'))).map(([n, d]) => `${d[0].toLowerCase()} ${fmt(v[n], d)}`);
    if (e.scoped) ps.push(v.region.mode === 'mat' ? `on materials ${v.region.mats.join(' ') || 'none'}` : v.region.mode === 'all' ? 'on the whole frame' : `in a band ${Math.round(v.region.top * 100)}–${Math.round(v.region.bottom * 100)} % down`);
    return `${e.label.toLowerCase()} (${ps.join(', ')})`;
  });
  return [GRADES[g.preset] + (adj.length ? ` (${adj.join(', ')})` : ''), ...fx].join('; ') + (g.keep ? '' : '; palette off');
}
const adjPlain = (g) => Object.entries(g.adj).every(([k, v]) => k === 'dim' || v === ADJ[k][4]);
const gradePlain = (g) => g.preset === 'game' && adjPlain(g) && !Object.keys(g.fx).length;

// ---- colour ---------------------------------------------------------------------------------------------------------
const lumOf = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const GOUT = [0, 0, 0];
// scale HSV saturation and value, keeping hue
function sv(r, g, b, sMul, vMul) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  if (mx <= 1e-6) { GOUT[0] = GOUT[1] = GOUT[2] = 0; return GOUT; }
  const s = (mx - mn) / mx, s2 = Math.max(0, Math.min(1, s * sMul)), v2 = Math.max(0, Math.min(1, mx * vMul)), d = mx - mn;
  const f = (c) => (d > 1e-6 ? (c - mn) / d : 0);
  GOUT[0] = v2 * (1 - s2 + s2 * f(r)); GOUT[1] = v2 * (1 - s2 + s2 * f(g)); GOUT[2] = v2 * (1 - s2 + s2 * f(b));
  return GOUT;
}
const curve = (x, k, mid) => clamp01((x - mid) * k + mid);
// dm: how much of the preset's own darkening (the in-game dim) applies, 0..1.5
function gradePixel(preset, r, g, b, key, dm) {
  const V = (v) => 1 - (1 - v) * dm; let c, L;
  switch (preset) {
    case 'game': GOUT[0] = r; GOUT[1] = g; GOUT[2] = b; return GOUT;
    case 'keep': return sv(r, g, b, 1.3, V(0.76));
    case 'vivid': c = sv(r, g, b, 1.55, V(0.84)); return [curve(c[0], 1.12, 0.4), curve(c[1], 1.12, 0.4), curve(c[2], 1.12, 0.4)];
    case 'dusk': // warm highlights, plum shadows
      c = sv(r, g, b, 1.1, V(0.76)); L = lumOf(c[0], c[1], c[2]);
      return [c[0] * 1.12 + (1 - L) ** 2 * 0.07, c[1] * 0.88 + (1 - L) ** 2 * 0.01, c[2] * 0.66 + (1 - L) ** 2 * 0.09];
    case 'night': // blue shadows, cyan-white lights
      c = sv(r, g, b, 0.95, V(0.68)); L = lumOf(c[0], c[1], c[2]);
      return [c[0] * 0.68 + L * L * 0.12, c[1] * 0.86 + L * L * 0.1, c[2] * 1.16 + (1 - L) ** 2 * 0.08];
    case 'film': // lifted blacks, soft highlights, teal shadows: faded on purpose
      c = sv(r, g, b, 0.7, V(0.8)); L = lumOf(c[0], c[1], c[2]);
      return [0.08 + c[0] * 0.8 + L * 0.03, 0.11 + c[1] * 0.76, 0.12 + c[2] * 0.68];
    case 'tint': // the layer's key colour carries the light
      c = sv(r, g, b, 1.1, V(0.78)); L = lumOf(c[0], c[1], c[2]) * 1.35;
      return [c[0] * 0.45 + key[0] * L * 0.55, c[1] * 0.45 + key[1] * L * 0.55, c[2] * 0.45 + key[2] * L * 0.55];
    case 'contrast':
      c = sv(r, g, b, 1.2, V(0.8)); return [curve(c[0], 1.5, 0.42), curve(c[1], 1.5, 0.42), curve(c[2], 1.5, 0.42)];
    default: throw new Error(`unknown grade preset ${preset}`);
  }
}
function adjPixel(c, a) {
  let [r, g, b] = c;
  if (a.sat) { const o = sv(r, g, b, 1 + a.sat, 1); r = o[0]; g = o[1]; b = o[2]; }
  const m = 1 + a.bright; r *= m; g *= m; b *= m;
  if (a.contrast) { const k = 1 + a.contrast; r = (r - 0.45) * k + 0.45; g = (g - 0.45) * k + 0.45; b = (b - 0.45) * k + 0.45; }
  if (a.temp) { r *= 1 + 0.18 * a.temp; b *= 1 - 0.18 * a.temp; }
  if (a.tint) { g *= 1 - 0.14 * a.tint; r *= 1 + 0.05 * a.tint; b *= 1 + 0.05 * a.tint; }
  return [r, g, b];
}

// ---- effects, on a float frame (GW*GH*3) ------------------------------------------------------------------------------
// The frame size the grade runs at: the game's (W x H) unless the page's pixel size sets a finer one for a version
// that can draw finer (3T). GS: frame pixels per game pixel; settings given in game pixels scale by it.
let GW = W, GH = H, GS = 1, BW = Math.ceil(W / 4), BH = Math.ceil(H / 4);
function gradeSize(w, h, gs = null) { // gs: for a frame of another shape (the phone's), its pixels per game pixel
  if (!(Number.isInteger(w) && Number.isInteger(h) && (gs || (w >= W && h >= H)))) throw new Error(`grade size ${w}x${h}: want whole numbers at least the game's ${W}x${H}`);
  GW = w; GH = h; GS = gs ?? w / W; BW = Math.ceil(w / 4); BH = Math.ceil(h / 4);
}
const CELLS = new Map(), cellsOf = () => { const k = GW + ' ' + GH; let n = CELLS.get(k); if (!n) { n = new Float32Array(BW * BH); for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) n[(y >> 2) * BW + (x >> 2)]++; CELLS.set(k, n); } return n; }; // how many pixels each block has
function lowRes(src, pick) { // 4x4 blocks: average of the colour times pick(r,g,b)
  const out = new Float32Array(BW * BH * 3), n = cellsOf();
  for (let y = 0, i = 0; y < GH; y++) for (let x = 0, o = (y >> 2) * BW; x < GW; x++, i += 3) {
    const w = pick(src[i], src[i + 1], src[i + 2]); if (w === 0) continue;
    const j = (o + (x >> 2)) * 3; out[j] += src[i] * w; out[j + 1] += src[i + 1] * w; out[j + 2] += src[i + 2] * w;
  }
  for (let j = 0; j < BW * BH; j++) for (let c = 0; c < 3; c++) out[j * 3 + c] /= n[j];
  return out;
}
function blurLow(b, passes) {
  const t = new Float32Array(b.length), W3 = BW * 3;
  for (let p = 0; p < passes; p++) for (let down = 0; down < 2; down++) {
    const st = down ? W3 : 3;
    for (let y = 0, i = 0; y < BH; y++) for (let x = 0; x < BW; x++) { const at = down ? y : x, l = Math.max(-2, -at), h = Math.min(2, (down ? BH : BW) - 1 - at), n = h - l + 1;
      for (let c = 0; c < 3; c++, i++) { let s = 0; for (let k = l, j = i + l * st; k <= h; k++, j += st) s += b[j]; t[i] = s / n; } }
    b.set(t);
  }
  return b;
}
const sampleLow = (b, x, y, c) => {
  const fx = Math.max(0, Math.min(BW - 1.001, (x + 0.5) / 4 - 0.5)), fy = Math.max(0, Math.min(BH - 1.001, (y + 0.5) / 4 - 0.5));
  const x0 = fx | 0, y0 = fy | 0, ax = fx - x0, ay = fy - y0, i = (y0 * BW + x0) * 3 + c;
  return (b[i] * (1 - ax) + b[i + 3] * ax) * (1 - ay) + (b[i + BW * 3] * (1 - ax) + b[i + BW * 3 + 3] * ax) * ay;
};
function bloom(f, p, mask, w) { // sampleLow() at every pixel, its places worked out once a column and a row, and skipped where nothing glows
  const b = glowOf(f, p, mask, w), X = new Int32Array(GW), AX = new Float64Array(GW), W3 = BW * 3; for (let x = 0; x < GW; x++) { const fx = Math.max(0, Math.min(BW - 1.001, (x + 0.5) / 4 - 0.5)); X[x] = fx | 0; AX[x] = fx - X[x]; }
  const on = new Uint8Array(BW * BH); for (let j = 0; j < BW * BH; j++) on[j] = b[j * 3] || b[j * 3 + 1] || b[j * 3 + 2] ? 1 : 0;
  for (let y = 0, j = 0; y < GH; y++) { const fy = Math.max(0, Math.min(BH - 1.001, (y + 0.5) / 4 - 0.5)), y0 = fy | 0, ay = fy - y0, by = 1 - ay;
    for (let x = 0; x < GW; x++, j += 3) { const q = y0 * BW + X[x]; if (!(on[q] | on[q + 1] | on[q + BW] | on[q + BW + 1])) continue; const i = q * 3, n = i + W3, ax = AX[x], bx = 1 - ax;
      f[j] += ((b[i] * bx + b[i + 3] * ax) * by + (b[n] * bx + b[n + 3] * ax) * ay) * p.strength; f[j + 1] += ((b[i + 1] * bx + b[i + 4] * ax) * by + (b[n + 1] * bx + b[n + 4] * ax) * ay) * p.strength; f[j + 2] += ((b[i + 2] * bx + b[i + 5] * ax) * by + (b[n + 2] * bx + b[n + 5] * ax) * ay) * p.strength; } }
}
/** Bloom's blurred glow (low resolution). With over on, applyGrade adds it after the palette snap, so the glow keeps
 * colours the scene's palette lacks (owner, round 12, Interrupts: "yes" to a lamp glow outside the palette). */
function glowOf(f, p, mask, w) {
  // hue: weigh by the strongest channel, so a saturated lamp glows above a grey room of equal brightness (round 12,
  // Interrupts: "bloom was what i wanted"); noProps: prop pixels never glow (the grade leaves them undimmed)
  const src = (p.noProps && mask) || w ? f.map((v, i) => (p.noProps && mask?.[(i / 3) | 0] ? 0 : w ? v * w[(i / 3) | 0] : v)) : f, key = p.hue ? (r, g, bl) => Math.max(r, g, bl) : lumOf;
  const th = p.threshold;
  return blurLow(lowRes(src, (r, g, bl) => clamp01((key(r, g, bl) - th) / Math.max(0.05, 1 - th))), p.radius);
}
const PL_LANE_GAME = [128, 172]; // the cursor lane (props/00-core.js PL.LANE): no flare ghost lands in it
function flare(f, p, mask) {
  const lo = lowRes(f, () => 1); let bj;
  if (p.auto) { // the brightest light of the set piece: a block holding any prop pixel never counts
    const prop = new Uint8Array(BW * BH); if (mask) for (let i = 0; i < GW * GH; i++) if (mask[i]) prop[((i / GW | 0) >> 2) * BW + ((i % GW) >> 2)] = 1;
    let best = -1; for (let j = 0; j < BW * BH; j++) { if (prop[j]) continue; const L = lumOf(lo[j * 3], lo[j * 3 + 1], lo[j * 3 + 2]); if (L > best) { best = L; bj = j; } }
    if (bj === undefined) return;
  }
  else bj = Math.min(BH - 1, Math.floor(p.y) >> 2) * BW + Math.min(BW - 1, Math.floor(p.x) >> 2);
  const best = lumOf(lo[bj * 3], lo[bj * 3 + 1], lo[bj * 3 + 2]);
  const I = (p.auto ? clamp01((best - 0.3) / 0.45) : 1) * p.strength; if (I <= 0) return;
  const sx = p.auto ? (bj % BW) * 4 + 2 : Math.round(p.x), sy = p.auto ? Math.floor(bj / BW) * 4 + 2 : Math.round(p.y), m = Math.max(lo[bj * 3], lo[bj * 3 + 1], lo[bj * 3 + 2], 1e-3);
  const col = [0.5 + 0.5 * lo[bj * 3] / m, 0.5 + 0.5 * lo[bj * 3 + 1] / m, 0.5 + 0.5 * lo[bj * 3 + 2] / m];
  for (let y = Math.max(0, sy - 2); y <= Math.min(GH - 1, sy + 2); y++) { // the streak
    const wy = [0.25, 0.6, 1, 0.6, 0.25][y - sy + 2];
    for (let x = 0; x < GW; x++) { const a = I * 0.55 * wy * Math.exp(-Math.abs(x - sx) / (55 * GS)); for (let c = 0; c < 3; c++) f[(y * GW + x) * 3 + c] += col[c] * a; }
  }
  const vx = GW / 2 - sx, vy = GH / 2 - sy, tints = [[1, 0.6, 0.4], [0.5, 0.9, 1], [0.7, 1, 0.6], [1, 0.5, 0.9], [0.9, 0.9, 0.5], [0.6, 0.7, 1]];
  [[0.55, 5], [1.35, 3], [1.75, 9], [2.2, 4], [0.3, 2], [2.6, 6]].slice(0, p.ghosts).forEach(([tt, R0], q) => {
    const R = R0 * GS; // along the line through the centre
    const gx = sx + vx * tt, gy = sy + vy * tt;
    if (gx - R - 1 < PL_LANE_GAME[1] * GS && gx + R + 1 > PL_LANE_GAME[0] * GS) return;
    for (let y = Math.max(0, Math.floor(gy - R - 1)); y <= Math.min(GH - 1, Math.ceil(gy + R + 1)); y++)
      for (let x = Math.max(0, Math.floor(gx - R - 1)); x <= Math.min(GW - 1, Math.ceil(gx + R + 1)); x++) {
        const d = Math.hypot(x + 0.5 - gx, y + 0.5 - gy), a = I * 0.22 * clamp01(R - d) * (0.5 + 0.5 * d / R);
        for (let c = 0; c < 3; c++) f[(y * GW + x) * 3 + c] += tints[q][c] * col[c] * a;
      }
  });
}
/**
 * A scoped effect's weight per pixel (0..1): the whole frame, a band with soft edges, or the scene's own materials (its
 * G-buffer ramp ids; haze also rises above them; the soft edge fades inward only, so nothing outside the materials
 * moves). Props are never inside. Returns { w, note }: note says why a material region is empty in this shot.
 */
function regionWeight(k, p, o) {
  const r = p.region, w = new Float32Array(GW * GH);
  let note = null;
  if (r.mode === 'all') w.fill(1);
  else if (r.mode === 'band') {
    const t = r.top * GH, b = r.bottom * GH, s = Math.max(0.5, r.soft * GH);
    for (let y = 0; y < GH; y++) { const v = clamp01(Math.min((y + 0.5 - t) / s + 0.5, (b - y - 0.5) / s + 0.5)); for (let x = 0; x < GW; x++) w[y * GW + x] = v; }
  } else if (!o.mat) note = 'nomat';
  else {
    const want = new Set(r.mats), on = o.mat.names.map((n) => want.has(n.replace(/~.*$/, '')));
    let any = 0;
    const m = new Uint8Array(GW * GH);
    for (let i = 0; i < GW * GH; i++) if (!o.mask?.[i] && on[o.mat.ramp[i]]) { m[i] = 1; any++; }
    if (!any) note = r.mats.length ? 'notinview' : 'none';
    else {
      const rise = k === 'haze' ? p.rise : 0, inside = new Uint8Array(GW * GH);
      for (let x = 0; x < GW; x++) for (let y = GH - 1, left = 0; y >= 0; y--) { // rise: each column, upward from a hot pixel
        const i = y * GW + x; if (m[i]) left = rise + 1; if (left > 0) { w[i] = m[i] ? 1 : left / (rise + 1); inside[i] = 1; left--; }
      }
      const s = Math.round(r.soft * 20 * GS), t = new Float32Array(GW * GH); // soft edge: a box blur, kept inside the region
      if (s > 0) for (const [dx, dy] of [[1, 0], [0, 1]]) {
        for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
          let a = 0, n = 0;
          for (let q = -s; q <= s; q++) { const xx = x + dx * q, yy = y + dy * q; if (xx < 0 || yy < 0 || xx >= GW || yy >= GH) { a += w[y * GW + x]; n++; continue; } a += w[yy * GW + xx]; n++; }
          t[y * GW + x] = a / n;
        }
        w.set(t);
      }
      for (let i = 0; i < GW * GH; i++) if (!inside[i]) w[i] = 0;
    }
  }
  if (o.mask) for (let i = 0; i < GW * GH; i++) if (o.mask[i]) w[i] = 0;
  return { w, note };
}
// moves pixels only within the region: a pixel outside it never changes, and none is pulled in from outside
function warp(f, w, dxOf, dyOf) {
  const src = f.slice();
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const i = y * GW + x, a = w[i]; if (a <= 0.01) continue;
    const xx = Math.max(0, Math.min(GW - 1, x + Math.round(dxOf(x, y) * a))), yy = Math.max(0, Math.min(GH - 1, y + Math.round((dyOf ? dyOf(x, y) : 0) * a)));
    if (w[yy * GW + xx] <= 0.01) continue;
    const j = (yy * GW + xx) * 3; f[i * 3] = src[j]; f[i * 3 + 1] = src[j + 1]; f[i * 3 + 2] = src[j + 2];
  }
}
const SHADES = new Map();
function shadeAt(fx, x, y) {
  let m = 1;
  if (fx.scanlines && y % fx.scanlines.spacing === fx.scanlines.spacing - 1) m *= 1 - fx.scanlines.opacity;
  if (fx.vignette) {
    const v = fx.vignette, d = Math.sqrt(((x + 0.5 - GW / 2) / (GW / 2)) ** 2 + ((y + 0.5 - GH / 2) / (GH / 2)) ** 2), u = clamp01((d - v.radius) / v.softness);
    m *= 1 - v.strength * u * u * (3 - 2 * u);
  }
  return m;
}
/** The settings, given in game pixels, at this frame's size. */
const sizedFx = (fx0) => GS === 1 ? fx0 : Object.fromEntries(Object.entries(fx0).map(([k, v]) => {
    const u = { ...v }, sc = (n, round) => { if (n in u) u[n] = round ? Math.max(1, Math.round(u[n] * GS)) : u[n] * GS; };
    ({ haze: () => { sc('amp'); sc('wave'); sc('rise'); }, ripple: () => { sc('amp'); sc('wave'); }, aberration: () => sc('px', true),
      grain: () => sc('size', true), flare: () => { sc('x'); sc('y'); }, glitch: () => { sc('size', true); sc('shift'); }, scanlines: () => sc('spacing', true) })[k]?.();
    return [k, u];
  }));
/** Scanlines and vignette: the same in every picture of a size. */
function shadesOf(fx) {
  const key = JSON.stringify([GW, GH, fx.scanlines, fx.vignette]); let M = SHADES.get(key);
  if (!M) { if (SHADES.size > 3) SHADES.clear(); SHADES.set(key, (M = new Float64Array(GW * GH).map((_, i) => shadeAt(fx, i % GW, (i / GW) | 0)))); } return M;
}
function applyEffects(f, fx0, t, o, out) {
  const fx = sizedFx(fx0), reg = (k) => { const r = regionWeight(k, fx[k], o); out.regions[k] = r.w; if (r.note) out.notes[k] = r.note; return r.w; };
  if (fx.bloom) { const w = fx.bloom.region.mode === 'all' ? null : reg('bloom'); if (fx.bloom.over) out.glow = glowOf(f, fx.bloom, o.mask, w); else bloom(f, fx.bloom, o.mask, w); }
  if (fx.flare) flare(f, fx.flare, o.mask);
  if (fx.haze) {
    const p = fx.haze, w = reg('haze');
    warp(f, w, (x, y) => (vnoise(x / p.wave, (y / p.wave) * 2 + t * p.speed * 3.4) - 0.5) * 2 * p.amp);
  }
  if (fx.ripple) {
    const p = fx.ripple, w = reg('ripple'), k = TAU / p.wave;
    warp(f, w, (x, y) => Math.sin(y * k + t * p.speed * 2.6 + Math.sin(x * 0.05 / GS) * 1.5) * p.amp, (x) => Math.sin(x * k * 0.5 - t * p.speed * 1.8) * p.amp * 0.5);
  }
  if (fx.aberration) {
    const src = f.slice(), s = fx.aberration.px;
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      const d = Math.round(((x - GW / 2) / (GW / 2)) * s), i = (y * GW + x) * 3;
      f[i] = src[(y * GW + Math.max(0, Math.min(GW - 1, x + d))) * 3]; f[i + 2] = src[(y * GW + Math.max(0, Math.min(GW - 1, x - d))) * 3 + 2];
    }
  }
  if (fx.glitch) {
    // screen tearing (owner, 2026-12-21: "make the glitch effect look more like the screen tearing"): for a moment the
    // picture splits along a scanline and the slab below it slides sideways as one piece, with a dark seam at the split;
    // a second, thinner slab sometimes slides the other way. Only rows inside the region tear.
    const p = fx.glitch, chunk = Math.floor(t * 8);
    if (hash2(chunk, 911) < p.freq) {
      const w = reg('glitch'), src = f.slice(), rows = [];
      for (let y = 0; y < GH; y++) { let s = 0; for (let x = 0; x < GW; x++) s += w[y * GW + x]; if (s > 0.5) rows.push(y); }
      const n = hash2(chunk, 3) < 0.35 ? 2 : 1;
      for (let j = 0; rows.length && j < n; j++) {
        const y0 = rows[Math.floor(hash2(chunk, 10 + j) * rows.length)];
        const h = j === 0 ? p.size : Math.max(2, Math.round(p.size / 3));
        const sh = (j === 0 ? 1 : -1) * Math.sign(hash2(chunk, 40) - 0.5 || 1) * Math.round(p.shift * (0.6 + 0.4 * hash2(chunk, 30 + j)));
        for (let y = y0; y < Math.min(GH, y0 + h); y++) for (let x = 0; x < GW; x++) {
          const i = y * GW + x; if (w[i] < 0.5) continue;
          const xs = Math.max(0, Math.min(GW - 1, x - sh)), k = y === y0 ? 0.35 : 1; // the seam: the split's first row, dark
          for (let c = 0; c < 3; c++) f[i * 3 + c] = src[(y * GW + xs) * 3 + c] * k;
        }
      }
    }
  }
  if (!fx.grain) {
    if (!fx.scanlines && !fx.vignette) return;
    const M = shadesOf(fx); for (let i = 0, j = 0; i < M.length; i++, j += 3) { const m = M[i]; if (m !== 1) { f[j] = f[j] * m; f[j + 1] = f[j + 1] * m; f[j + 2] = f[j + 2] * m; } }
    return;
  }
  const frame = fx.grain?.animated ? Math.floor(t * 12) : 0, gs = fx.grain?.size ?? 1;
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const i = (y * GW + x) * 3; const m = shadeAt(fx, x, y); let add = 0;
    if (fx.grain) add = (hash2(Math.floor(x / gs) + frame * 131, Math.floor(y / gs) + frame * 71) - 0.5) * 2 * fx.grain.amount;
    if (m !== 1 || add) for (let c = 0; c < 3; c++) f[i + c] = f[i + c] * m + add;
  }
}

// ---- keep palette: the scene's own colours, ordered dither, a 15-bit lookup per palette ----------------------------
const PAL_CACHE = new WeakMap(); // palette array -> { lut, key }
const newLut = () => ({ lut: new Int32Array(32768).fill(-1), dist: new Float64Array(32768).fill(1e9), seen: new Uint32Array(32768), key: null, size: 0 });
/** The palette's nearest colour for a 15-bit key, kept per palette. A palette that has grown (paintHi appends) is only searched from where the last search stopped. */
function nearestAt(pc, pal, key) {
  if (pc.seen[key] === pal.length) return pc.lut[key];
  const r = ((key >> 10) & 31) * 255 / 31, g = ((key >> 5) & 31) * 255 / 31, b = (key & 31) * 255 / 31; let best = Math.max(0, pc.lut[key]), bd = pc.dist[key];
  for (let k = pc.seen[key]; k < pal.length; k++) { const p = pal[k], d = (p[0] - r) ** 2 * 0.3 + (p[1] - g) ** 2 * 0.59 + (p[2] - b) ** 2 * 0.11; if (d < bd) { bd = d; best = k; } }
  pc.dist[key] = bd; pc.seen[key] = pal.length; return (pc.lut[key] = best);
}
// a graded colour depends on the colour alone, and a picture has few: each is worked out once and kept (by hash; a clash is worked out again)
const MEMO = { sig: null, at: new Int32Array(65536), v: new Float32Array(65536 * 3) };
/**
 * Grade a GW x GH canvas in place. o: { t, mask (1 = prop pixel: not graded, never in a region; or null), palette (array
 * of [r,g,b]; also the cache key, so keep the same array for the same shot), colours (number() of these pixels, or none), mat ({ ramp: per-pixel ramp id, names:
 * ramp names by id }) }. Returns the scoped effects whose materials were not in view (they used their band).
 */
function applyGrade(canvas, G, o) {
  checkGrade(G, 'applyGrade');
  if (gradePlain(G)) return { notes: {}, regions: {} };
  if (canvas.width !== GW || canvas.height !== GH) throw new Error(`grade wants a ${GW}x${GH} frame, got ${canvas.width}x${canvas.height}`);
  const g = canvas.getContext('2d', { willReadFrequently: true }), img = g.getImageData(0, 0, GW, GH), out = gradeData(img.data, G, o);
  g.putImageData(img, 0, 0); return out;
}
// A picture has few colours, so each gets a number the first time it is seen, and everything the grade works out is kept by number:
//   q[k] the colour as a pixel's own 32 bits hold it (blue high), arr[k] the same as [r, g, b], idx[i] the number of pixel i of the last picture
//   v[k * 3 ..] the colour graded (for the grade `sig`, the first `n` colours), px[k * 16 + place] what it ends as in each of the dither's 16 places, 0 = not worked out yet
//   near[key] the palette's nearest colour for a 15-bit key, 0 = not looked up yet (px and near are for the first `np` colours of the palette `pal`)
const newColours = () => ({ arr: [], q: new Uint32Array(2048), at: new Uint16Array(65536), idx: new Uint16Array(0), v: new Float32Array(2048 * 3), px: new Uint32Array(2048 * 16), near: new Uint32Array(32768), sig: null, n: 0, pal: null, np: 0 });
/** Numbers the colours of a picture's pixels (RGBA). The list only grows. */
function number(C, d) {
  const px = new Uint32Array(d.buffer, d.byteOffset, d.length >> 2), n = px.length, { at, arr } = C; if (C.idx.length !== n) C.idx = new Uint16Array(n); const idx = C.idx; let { q: Q } = C, last = -1, k = 0; // k: the number + 1
  for (let i = 0; i < n; i++) { const q = px[i] & 0xffffff;
    if (q !== last) { last = q; let s = Math.imul(q, 0x9E3779B1) >>> 16; while ((k = at[s]) !== 0 && Q[k - 1] !== q) s = (s + 1) & 65535;
      if (k === 0) { if (arr.length >= 60000) throw new Error('grade: over 60000 colours'); if (arr.length === Q.length) { for (const f of ['q', 'v', 'px']) { const was = C[f]; (C[f] = new was.constructor(was.length * 2)).set(was); } Q = C.q; } Q[arr.length] = q; arr.push([q & 255, (q >> 8) & 255, q >> 16]); k = at[s] = arr.length; } }
    idx[i] = k - 1; }
  return C;
}
let OWN = null; // the numbers of pictures that come without (their palette is another list)
const F255 = Float32Array.from({ length: 256 }, (_, v) => v / 255), BAYER11 = BAYER.map((b) => b * 0.11), five = (v) => { const r = Math.round(v * 31); return r < 0 ? 0 : r > 31 ? 31 : r; };
/** The layer's key colour: the frame's saturation-weighted mean, at full value. Added up pixel by pixel, as gradeData does under a mask: another order would round otherwise. */
function tintKey(C) {
  const n = C.arr.length, T = new Float64Array(n * 4), { idx, q: Q } = C; let r = 0, g = 0, b = 0, w = 0;
  for (let k = 0; k < n; k++) { const p = Q[k], x = F255[p & 255], y = F255[(p >> 8) & 255], z = F255[p >> 16], mx = Math.max(x, y, z), mn = Math.min(x, y, z), q = mx > 0 ? ((mx - mn) / mx) ** 2 * mx : 0; T[k * 4] = x * q; T[k * 4 + 1] = y * q; T[k * 4 + 2] = z * q; T[k * 4 + 3] = q; }
  for (let i = 0; i < idx.length; i++) { const k = idx[i] * 4; r += T[k]; g += T[k + 1]; b += T[k + 2]; w += T[k + 3]; }
  const m = Math.max(r, g, b, 1e-6); return w > 1e-3 ? [r / m, g / m, b / m] : [1, 1, 1];
}
/** Brings the colours' tables up to this grade and palette. */
function gradeColours(C, G, key, pal) {
  const sig = JSON.stringify([G.preset, G.adj, key]); if (C.sig !== sig) { C.sig = sig; C.n = 0; }
  if (C.n === 0 || C.pal !== pal || C.np !== pal.length) { C.pal = pal; C.np = pal.length; C.px.fill(0); C.near.fill(0); } // a grown palette may hold a nearer colour
  for (const { q, v } = C; C.n < C.arr.length; C.n++) { const p = q[C.n], c = adjPixel(gradePixel(G.preset, F255[p & 255], F255[(p >> 8) & 255], F255[p >> 16], key, G.adj.dim), G.adj); v[C.n * 3] = c[0]; v[C.n * 3 + 1] = c[1]; v[C.n * 3 + 2] = c[2]; }
}
const nearPx = (C, pc, key) => { const k = C.pal[nearestAt(pc, C.pal, key)]; return (C.near[key] = (0xff000000 | (k[2] << 16) | (k[1] << 8) | k[0]) >>> 0); };
/** The common case: what a pixel becomes hangs on its colour and its place alone. */
function swapColours(d, C, pc) {
  const px32 = new Uint32Array(d.buffer, d.byteOffset, GW * GH), { idx, px, v, near } = C;
  for (let y = 0, i = 0; y < GH; y++) { const row = (y & 3) * 4;
    for (let x = 0; x < GW; x++, i++) { const e = idx[i] * 16 + row + (x & 3); let c = px[e];
      if (c === 0) { const b = BAYER11[row + (x & 3)], m = idx[i] * 3, key = (five(v[m] + b) << 10) | (five(v[m + 1] + b) << 5) | five(v[m + 2] + b); c = px[e] = near[key] || nearPx(C, pc, key); }
      px32[i] = c; } }
}
/** The same under scanlines and a vignette (M: how much light each pixel keeps). */
function swapShaded(d, C, pc, M) {
  const px32 = new Uint32Array(d.buffer, d.byteOffset, GW * GH), { idx, v, near } = C, fr = Math.fround;
  for (let y = 0, i = 0; y < GH; y++) { const row = (y & 3) * 4;
    for (let x = 0; x < GW; x++, i++) { const b = BAYER11[row + (x & 3)], j = idx[i] * 3, m = M[i], key = (five(fr(v[j] * m) + b) << 10) | (five(fr(v[j + 1] * m) + b) << 5) | five(fr(v[j + 2] * m) + b); px32[i] = near[key] || nearPx(C, pc, key); } }
}
function gradedFloats(f, C) { const { idx, v } = C, n = GW * GH; for (let i = 0, j = 0; i < n; i++, j += 3) { const m = idx[i] * 3; f[j] = v[m]; f[j + 1] = v[m + 1]; f[j + 2] = v[m + 2]; } }
/** applyGrade on the pixels themselves (RGBA, GW x GH), in place. */
function gradeData(d, G, o) {
  checkGrade(G, 'applyGrade');
  if (gradePlain(G)) return { notes: {}, regions: {} };
  if (!o.palette?.length) throw new Error('grade: no palette');
  let pc = PAL_CACHE.get(o.palette);
  if (!pc) { pc = newLut(); PAL_CACHE.set(o.palette, pc); }
  if (pc.size !== o.palette.length) { pc.size = o.palette.length; pc.key = null; }
  const byColour = !o.mask, fxs = Object.keys(G.fx); let C = null; // what a colour becomes hangs on the colour alone
  if (byColour) { C = o.colours; if (!C) { if (!OWN || OWN.arr.length > 30000) OWN = newColours(); C = number(OWN, d); } if (G.preset === 'tint' && !pc.key) pc.key = tintKey(C); gradeColours(C, G, pc.key, o.palette); }
  if (byColour && G.keep && fxs.every((k) => k === 'scanlines' || k === 'vignette')) { if (fxs.length) swapShaded(d, C, pc, shadesOf(sizedFx(G.fx))); else swapColours(d, C, pc); return { notes: {}, regions: {} }; }
  const N3 = GW * GH * 3, f = FLOATS.length === N3 ? FLOATS : (FLOATS = new Float32Array(N3)); // every value is written below
  if (byColour && (G.preset !== 'game' || !adjPlain(G))) gradedFloats(f, C);
  else { for (let i = 0, p = 0, j = 0; i < GW * GH; i++, p += 4, j += 3) { f[j] = d[p] / 255; f[j + 1] = d[p + 1] / 255; f[j + 2] = d[p + 2] / 255; }
  if (G.preset !== 'game' || !adjPlain(G)) {
    if (G.preset === 'tint' && !pc.key) { // the layer's key colour: the frame's saturation-weighted mean, at full value
      const s = [0, 0, 0]; let w = 0;
      for (let i = 0; i < GW * GH; i++) {
        if (o.mask?.[i]) continue;
        const r = f[i * 3], gg = f[i * 3 + 1], b = f[i * 3 + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), q = mx > 0 ? ((mx - mn) / mx) ** 2 * mx : 0;
        s[0] += r * q; s[1] += gg * q; s[2] += b * q; w += q;
      }
      const m = Math.max(...s, 1e-6); pc.key = w > 1e-3 ? s.map((v) => v / m) : [1, 1, 1];
    }
    const sig = JSON.stringify([G.preset, G.adj, pc.key]), { at, v } = MEMO, mask = o.mask; if (MEMO.sig !== sig) { MEMO.sig = sig; at.fill(-1); }
    for (let i = 0, p = 0, j = 0; i < GW * GH; i++, p += 4, j += 3) {
      if (mask?.[i]) continue;
      const q = (d[p] << 16) | (d[p + 1] << 8) | d[p + 2], h = Math.imul(q, 0x9E3779B1) >>> 16, m = h * 3;
      if (at[h] !== q) { const c = adjPixel(gradePixel(G.preset, f[j], f[j + 1], f[j + 2], pc.key, G.adj.dim), G.adj); at[h] = q; v[m] = c[0]; v[m + 1] = c[1]; v[m + 2] = c[2]; }
      f[j] = v[m]; f[j + 1] = v[m + 1]; f[j + 2] = v[m + 2];
    }
  } }
  const out = { notes: {}, regions: {} };
  applyEffects(f, G.fx, o.t ?? 0, o, out);
  const pal = o.palette, { lut, seen } = pc, np = pal.length;
  if (G.keep && !out.glow) { for (let y = 0, i = 0, p = 0; y < GH; y++) for (let x = 0; x < GW; x++, i += 3, p += 4) { // the common case, in one go
    const b = BAYER[(y & 3) * 4 + (x & 3)] * 0.11, r = Math.round((f[i] + b) * 31), gg = Math.round((f[i + 1] + b) * 31), bl = Math.round((f[i + 2] + b) * 31), key = ((r < 0 ? 0 : r > 31 ? 31 : r) << 10) | ((gg < 0 ? 0 : gg > 31 ? 31 : gg) << 5) | (bl < 0 ? 0 : bl > 31 ? 31 : bl), c = pal[seen[key] === np ? lut[key] : nearestAt(pc, pal, key)];
    d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; }
    return out; }
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const i = y * GW + x, p = i * 4;
    if (G.keep) {
      const b = BAYER[(y & 3) * 4 + (x & 3)] * 0.11, q = (v) => Math.max(0, Math.min(31, Math.round((v + b) * 31)));
      const key = (q(f[i * 3]) << 10) | (q(f[i * 3 + 1]) << 5) | q(f[i * 3 + 2]);
      const k = nearestAt(pc, pal, key);
      const c = pal[k]; d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2];
    } else for (let c = 0; c < 3; c++) d[p + c] = Math.round(clamp01(f[i * 3 + c]) * 255);
    if (out.glow) for (let c = 0; c < 3; c++) d[p + c] = Math.min(255, d[p + c] + Math.round(sampleLow(out.glow, x, y, c) * G.fx.bloom.strength * 255));
  }
  delete out.glow;
  return out;
}
let FLOATS = new Float32Array(0);
/** The palette a shot re-snaps to: the compiled ramps' colours, plus the colours of drawn props (mask) in the frame. */
function gradePalette(RC, canvas, mask) {
  const set = new Set(RC.palette);
  if (mask) {
    const d = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, GW, GH).data;
    for (let i = 0; i < GW * GH; i++) if (mask[i]) set.add((d[i * 4] << 16) | (d[i * 4 + 1] << 8) | d[i * 4 + 2]);
  }
  return [...set].map((v) => [(v >> 16) & 255, (v >> 8) & 255, v & 255]);
}
/** A compiled scene's ramp names by id (the G-buffer's material ids). */
const rampNames = (RC) => { const n = []; for (const [k, v] of Object.entries(RC.ids)) n[v] = k; return n; };

/**
 * Pixel size, coarser than the game: area-average a W x H frame down to w x h (every source pixel counts toward the
 * coarse pixel its centre falls in), then, with keep palette, re-snap to the shot's palette with the ordered dither.
 */
function coarsen(src, w, h, palette, keep) {
  if (!(w <= W && h <= H)) throw new Error(`coarsen to ${w}x${h}: not coarser than the game`);
  const acc = new Float32Array(w * h * 3), n = new Float32Array(w * h), out = new ImageData(w, h), d = out.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const j = Math.floor(((y + 0.5) * h) / H) * w + Math.floor(((x + 0.5) * w) / W), i = (y * W + x) * 4;
    acc[j * 3] += src[i]; acc[j * 3 + 1] += src[i + 1]; acc[j * 3 + 2] += src[i + 2]; n[j]++;
  }
  let pc = PAL_CACHE.get(palette);
  if (keep && !pc) { pc = newLut(); PAL_CACHE.set(palette, pc); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const j = y * w + x, p = j * 4; if (!n[j]) throw new Error(`coarsen: pixel ${x},${y} got no source`);
    const r = acc[j * 3] / n[j] / 255, g = acc[j * 3 + 1] / n[j] / 255, b = acc[j * 3 + 2] / n[j] / 255;
    if (keep) {
      const o = BAYER[(y & 3) * 4 + (x & 3)] * 0.11, q = (v) => Math.max(0, Math.min(31, Math.round((v + o) * 31)));
      const key = (q(r) << 10) | (q(g) << 5) | q(b);
      const k = nearestAt(pc, palette, key);
      const c = palette[k]; d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2];
    } else { d[p] = Math.round(r * 255); d[p + 1] = Math.round(g * 255); d[p + 2] = Math.round(b * 255); }
    d[p + 3] = 255;
  }
  return out;
}
// The pixel sizes on offer (frame widths; heights keep the game's 300:170). 300 is the game's own.
const PX_SIZES = [100, 150, 200, 225, 300, 375, 450, 525, 600, 750, 900]; // round 11: 375 between the game and 450 (microcode), finer steps past 450 (uarch)
window.SP_PX_SIZES = PX_SIZES; // the checker drives the slider by these
const pxHeight = (w) => Math.round((w * H) / W);
const PX_ALL_KEY = 'nullion.fidelity.px.all', PX_KEY = (layer) => 'nullion.fidelity.px.' + layer;
function checkPx(v, where) { if (!PX_SIZES.includes(v)) throw new Error(`${where}: pixel size ${v}, want one of ${PX_SIZES.join(', ')}`); return v; }
/** The page-wide pixel size (the game's unless set). */
function pxAll() { const v = lsGet(PX_ALL_KEY); return v === null ? W : checkPx(Number(v), 'pixel size for all layers'); }
function pxOwn(layer) { const v = lsGet(PX_KEY(layer)); return v === null ? null : checkPx(Number(v), `pixel size of ${layer}`); }
const pxOf = (layer) => pxOwn(layer) ?? pxAll();
