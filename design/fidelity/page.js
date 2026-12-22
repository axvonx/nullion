// ---- page ----------------------------------------------------------------------------------------------------------
// One section per layer, one viewer per section: pick a version of the set piece (A, B, C…), a shot (its
// compositions, shown in colour) and a pass (the game today, forms, light, texture and motion, in the game). An
// annotation layer marks where each take landed in the picture. A version that throws shows its error in its layer's
// section and in window.SP_ERRORS; tools/check.mjs fails on any.
const STAGES = [
  { key: 'today', name: 'The game today' },
  { key: 'v1', name: 'Forms', flags: { light: false, tex: false, motion: false } },
  { key: 'v2', name: 'Light', flags: { light: true, tex: false, motion: false } },
  { key: 'v3', name: 'Texture and motion', flags: { light: true, tex: true, motion: true } },
  { key: 'props', name: 'In the game', flags: { light: true, tex: true, motion: true, s2: true } },
  { key: 'props3d', name: 'In the game, new props (picked shot)', flags: { light: true, tex: true, motion: true, s2: true } },
  { key: 'v3g', name: 'Texture and motion, graded', flags: { light: true, tex: true, motion: true } },
];
// the passes the layer's grade (grade.js) applies to; a grade other than Game today draws them without the in-game dim
const GRADED = new Set(['props', 'props3d', 'v3g']);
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
    draw(stageKey, P, t, flOverride) {
      PAGE.cur = layer; if (typeof T3 !== 'undefined') T3.setDepth(DEPTH()); // the textured versions' palette follows Colours too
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

function layerSection(host, layer, ids) {
  const A = ASSET(layer + '/');
  const sec = document.createElement('section'); sec.className = 'sp'; sec.id = 'sp-' + layer; host.append(sec);
  // version tabs, then the shots (owner, 2026-12-21: "add a selection at the top so i can pick a shot"); what is selected
  // here is what Queue picks sends (no separate pick row)
  sec.insertAdjacentHTML('beforeend', `<h3>${esc(LAYER_NAMES[layer] ?? layer)}</h3><div class="versions"></div><div class="shots"></div>
    <div class="feedback"><textarea rows="2" placeholder="Feedback on what this card shows (queued with Queue picks)"></textarea><div class="marks"><button type="button" data-mark="accept">Accept this</button><button type="button" data-mark="changes">Request changes</button></div></div>
    <div class="viewer-wrap"><div class="viewer"><img class="today" loading="lazy" src="${A.now}" alt="the game today"><div class="notes"></div><p class="hand-note" hidden>The new props are placed by hand for this version's ★ shot only: this shot shows today's props.</p></div>
    <div class="controls"><div class="stages">${STAGES.map((s) => `<button data-stage="${s.key}">${s.name}</button>`).join('')}</div>
</div><div class="grade"></div></div>
    <div class="about"></div>`);
  { // feedback: a text and a marker (accept, request changes, or none), kept for the page's life, sent with Queue picks
    const fb = sec.querySelector('.feedback'), ta = fb.querySelector('textarea'), f = feedbackOf(layer);
    ta.value = f.text;
    const marks = () => { for (const b of fb.querySelectorAll('[data-mark]')) b.classList.toggle('on', feedbackOf(layer).mark === b.dataset.mark); };
    ta.addEventListener('input', () => setFeedback(layer, { ...feedbackOf(layer), text: ta.value }));
    for (const b of fb.querySelectorAll('[data-mark]')) b.onclick = () => { const g = feedbackOf(layer); setFeedback(layer, { ...g, mark: g.mark === b.dataset.mark ? null : b.dataset.mark }); marks(); };
    marks();
  }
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
  const CH = SETTLED[layer], mine = PICKS[layer] && ok.includes(PICKS[layer].id) ? PICKS[layer] : null;
  const chosen = CH && CH.mark !== 'changes' && ok.includes(CH.version) ? CH.version : null;
  // an accepted layer opens on what the owner accepted; else the round's newest version: Z (round 10), the T1-T9
  // sketches, Y (round 9: X made richer), X (the descent round)
  const newest = ['z', 't', 'y', 'x'].map((c) => ok.filter((id) => id.split('/')[1].startsWith(c)).at(c === 't' ? 0 : -1)).find(Boolean);
  const accepted = CH?.mark === 'accept' && ok.includes(CH.version) ? CH.version : null;
  const first = mine?.id ?? accepted ?? newest ?? chosen ?? ok.filter((id) => id.endsWith('3t')).at(-1) ?? ok.filter((id) => id.endsWith('3d')).at(-1) ?? ok[0];
  const shotOf = (id) => (mine?.id === id && mine.shot !== null ? mine.shot : CH?.version === id && CH.shot !== null ? CH.shot : R[id].sc.pick);
  const choiceShot = CH && R[CH.version] ? (CH.shot ?? R[CH.version].sc.pick) : null;
  const st = { id: first, shot: first ? shotOf(first) : 0, stage: first && PL.maps[first] ? 'props3d' : 'props', notes: false, t: null };
  if (first && st.shot >= R[first].sc.thumbs.length) throw new Error(`${layer}: shot ${st.shot} is past ${first}'s ${R[first].sc.thumbs.length} shots`);
  if (first && !PL.maps[first]) window.SP_NO_PROPS3D.push(first); // no props map: shown in the game with today's props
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
    const G = GRADED.has(st.stage) ? gradeFor(layer, st.id) : null, live = G && !gradePlain(G), undim = live && G.preset !== 'game';
    // pixel size (the in-game passes): coarser than the game for every version; finer only for a 3T version, which
    // renders its set piece at that size (three/kit.js setScale); a canvas version stays at the game's size
    const want = G ? pxOf(layer) : W, is3t = st.id.endsWith('3t'), finer = want > W && is3t, pw = want > W ? (is3t ? want : W) : want;
    pxNote(want > W && !is3t);
    let src, mask = null, palette = null, ownMat, fxc, ex;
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
        if (G) { const gi = r.gradeInfo(stg, r.sc.thumbs[st.shot]); mask = gi.mask; palette = gi.palette; }
        src = r.main; fxc = r.fx; ownMat = { ramp: r.F.ramp, names: r.names };
      }
    } finally { if (finer) T3.setScale(1); }
    const mat = G ? (lastMat = matFor(st.shot, ownMat)) : null;
    let gr = null, out = src;
    if (finer) {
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
  // save: a selection by the owner (a click) is kept as theirs; a rebuild that restores what was showing is not
  function show(change, save = true) {
    const prevId = st.id; Object.assign(st, change);
    if (!R[st.id]) return;
    if (save && (change.id !== undefined || change.shot !== undefined)) { PICKS[layer] = { id: st.id, shot: st.shot }; savePicks(); }
    for (const b of vbar.children) b.classList.toggle('on', b.dataset.id === st.id);
    for (const b of sec.querySelectorAll('.stages button')) b.classList.toggle('on', b.dataset.stage === st.stage);
    if (prevId !== st.id || !sec.querySelector('.shot')) { renderShots(); renderAbout(); if (prevId !== st.id) renderGrade(); }
    else for (const [k, f] of [...sec.querySelectorAll('.shot')].entries()) f.classList.toggle('on', k === st.shot);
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
  }
  let visible = false;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(viewer);
  const animating = () => visible && st.t === null && st.stage !== 'today' && STAGE[st.stage].flags.motion;
  return {
    R, st, show, renderGrade, repaint: () => paint(st.t ?? 0),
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
const host = document.getElementById('sp-host');
// The owner's picks: kept in the page (STORE, mirrored for Lavish's reloads) until the bar queues them to Lavish.
// Each layer's selection: { id, shot }. A new key from 2026-12-21: the old one held version-only picks, now the owner's
// choices (SETTLED), and the page opens on those.
const PICK_KEY = 'nullion.fidelity.selected.6'; // per round: a new round opens on its new versions
const PICKS = JSON.parse(lsGet(PICK_KEY) ?? '{}');
let queuedSig = null;
function savePicks() { lsSet(PICK_KEY, Object.keys(PICKS).length ? JSON.stringify(PICKS) : null); renderPickBar(); }
const pickBar = document.createElement('div'); pickBar.id = 'pickbar';
pickBar.innerHTML = `<label class="depth" title="Richer: solid in-between shades of each layer's own colours; most: twice as many. As the game: today's palettes.">Colours <select><option value="3">most (twice the in-between shades)</option><option value="2">richer</option><option value="0">as the game</option></select></label><label class="depth" title="How much the set piece dims behind the props in the two In the game passes. As the game: rule S2, mid and dark tones only.">In-game dim <select><option value="game">as the game</option><option value="half">half</option><option value="off">off</option></select></label><label class="depth" title="The grade of the In the game passes for every layer that has no grade of its own.">Grade for all layers <select class="grade-all"><option value="">each layer's recommended</option>${Object.entries(GRADES).map(([k, n]) => `<option value="${k}">${esc(n)}</option>`).join('')}</select></label><label class="depth" title="The pixel size of the In the game passes for every layer without its own.">Pixel size for all layers <select class="px-all">${PX_SIZES.map((w) => `<option value="${w}">${w}×${pxHeight(w)}${w === W ? ' (the game)' : ''}</option>`).join('')}</select></label><span class="count"></span><button type="button" data-lavish-action>Queue picks</button><span class="queued"></span>`;
document.body.append(pickBar);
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
const FEEDBACK_KEY = 'nullion.fidelity.feedback';
// Feedback from a round the owner already sent, and that was acted on, is dropped at load: each note carries the round
// it was written in, and ROUND goes up when a round is answered (so old notes stop being queued again).
const ROUND = 6; // 4: the descent round (version X), 2026-12-21; 5: version Y, X made richer; 6: Z and the T sketches
const currentRound = (o) => Object.fromEntries(Object.entries(o).filter(([, f]) => f.round === ROUND));
const FEEDBACK = currentRound(JSON.parse(lsGet(FEEDBACK_KEY) ?? '{}'));
// an accepted layer starts on "Accept this", so Queue picks sends it accepted unless the owner changes it
for (const [l, c] of Object.entries(SETTLED)) if (c.mark === 'accept' && !FEEDBACK[l]) FEEDBACK[l] = { mark: 'accept', text: '', round: ROUND };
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
function renderPickBar() {
  const list = pickList(), total = Object.values(window.SP_ORDER).filter((ids) => ids.length).length, sig = JSON.stringify(list);
  const fl = feedbackList(), nOf = (m) => fl.filter((f) => f.mark === m).length;
  pickBar.querySelector('.count').innerHTML = `<b>${list.filter((p) => p.touched).length}</b> of ${total} layers changed here` + (fl.length ? ` · ${[['changes', 'to change'], ['accept', 'accepted'], ['note', fl.filter((f) => f.mark === 'note').length === 1 ? 'note' : 'notes']].filter(([m]) => nOf(m)).map(([m, w]) => `<b>${nOf(m)}</b> ${w}`).join(', ')}` : '');
  const gsig = JSON.stringify([gradeAll(), gradeList()]) + JSON.stringify(fl) + JSON.stringify([pxAll(), pxList()]);
  pickBar.querySelector('button').disabled = !list.length && !gradeAll() && !gradeList().length && !fl.length && pxAll() === W && !pxList().length;
  pickBar.querySelector('.queued').textContent = queuedSig === null ? '' : sig + gsig === queuedSig ? 'Queued: press Send in Lavish' : 'Changed since queued: queue again';
}
pickBar.querySelector('button').onclick = () => {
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
  const fold = SETTLED[layer]?.mark === 'accept' ? document.createElement('details') : null;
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
window.SP_BUILD_ALL = () => { for (const d of document.querySelectorAll('details.settled-fold')) d.open = true; for (const build of [...PENDING.values()]) build(); window.SP_DRAIN(); return Object.keys(window.SP_LAYERS).length; };
// Animation at 12 fps per card, but at most one card repaints in any one frame (the one waiting longest): a card's
// paint costs 10-45 ms, and two in one frame made a visible hitch while scrolling.
const lastPaint = {};
function loop(now) {
  requestAnimationFrame(loop);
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
