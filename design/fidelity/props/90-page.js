// Props lab: the owner's "Props" section at the top of the page (#props-host). Pictures first, few words.
{
const PL = window.PL;
try {
const host = document.getElementById('props-host');
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const PROTOS = [
  { id: 'kernel/a', layer: 'kernel', title: 'Kernel: the engine room' },
  { id: 'libraries/a', layer: 'libraries', title: 'Libraries: the long room' },
];
const METHODS = [
  ['today', 'Today: scattered on top'],
  ['A', 'A: drawn views on a map drawn by hand'],
  ['B', 'B: drawn views on a map read off the scene'],
  ['C', 'C: small 3D forms in the room’s own light'],
];
const pick = (id) => SCENES[id].thumbs[SCENES[id].pick];
const canvas = (w, h, cls = '') => { const c = document.createElement('canvas'); c.width = w; c.height = h; if (cls) c.className = cls; return c; };
// copy a W*2 × H*2 lab picture, or a crop of it [x, y, w, h] in scene px at a zoom
function blit(dst, src, crop, zoom) {
  const g = dst.getContext('2d'); g.imageSmoothingEnabled = false;
  if (!crop) { g.drawImage(src, 0, 0, dst.width, dst.height); return; }
  const [x, y, w, h] = crop; g.drawImage(src, x * 2, y * 2, w * 2, h * 2, 0, 0, w * zoom, h * zoom);
}

host.insertAdjacentHTML('beforeend', `<style>
  #props { margin: 8px 0 56px; max-width: 1220px; }
  #props h2 { font-size: 24px; margin: 0 0 6px; color: #e6ebf5; }
  #props h3 { font-size: 18px; margin: 30px 0 8px; color: #e6ebf5; }
  #props h4 { font-size: 15px; margin: 0 0 4px; color: #e6ebf5; }
  #props p { color: #a9b2c4; font-size: 14px; max-width: 900px; margin: 4px 0; }
  #props .pl-rec { color: #e6ebf5; font-size: 16px; border-left: 3px solid #6fd08c; padding: 6px 12px; background: #131a26; max-width: 1180px; }
  #props canvas { image-rendering: pixelated; display: block; }
  .pl-dir { display: flex; flex-wrap: wrap; gap: 18px; align-items: flex-start; margin: 14px 0; }
  .pl-dir .pic { flex: 0 1 auto; min-width: 0; max-width: 100%; display: flex; gap: 8px; flex-wrap: wrap; }
  #props canvas, #props img { max-width: 100%; height: auto; }
  .pl-panel { max-width: 100%; aspect-ratio: 600 / 340; height: auto !important; } .pl-panel canvas { width: 100%; height: 100%; }
  .pl-grid { grid-template-columns: repeat(auto-fill, minmax(min(600px, 100%), 600px)) !important; }
  .pl-dir .txt { flex: 1 1 320px; min-width: min(320px, 100%); max-width: 900px; } .pl-dir .tag { color: #6fd08c; font-weight: 700; margin-right: 6px; }
  .pl-views { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end; background: #0b0e14; padding: 8px; border-radius: 3px; }
  .pl-views figure { margin: 0; } .pl-views figcaption, .pl-fig figcaption { font-size: 12px; color: #7c869a; margin-top: 3px; }
  .pl-fig { margin: 0; position: relative; }
  .pl-grid { display: grid; grid-template-columns: repeat(auto-fill, 600px); gap: 14px 10px; }
  .pl-panel { position: relative; width: 600px; height: 340px; background: #000; }
  .pl-panel canvas { position: absolute; left: 0; top: 0; }
  #props .pl-panel canvas.ov { display: none; } #props .pl-map .pl-panel canvas.ov { display: block; }
  .pl-ctl { font-size: 13px; color: #a9b2c4; margin: 0 16px 8px 0; display: inline-block; cursor: pointer; }
  .pl-legend { font-size: 12px; color: #7c869a; margin: 4px 0 8px; display: none; } .pl-map .pl-legend { display: block; }
  .pl-legend b { font-weight: 600; } .pl-fixes { display: flex; flex-direction: column; gap: 12px; }
  .pl-fix { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-start; } .pl-fix .txt { flex: 1 1 240px; min-width: min(240px, 100%); max-width: 420px; }
  .pl-idea { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; margin: 8px 0; border-top: 1px solid #1d2433; padding-top: 8px; }
  .pl-idea .txt { flex: 1 1 300px; min-width: min(300px, 100%); max-width: 560px; } .pl-idea .from { color: #7c869a; font-size: 12px; }
  .pl-idea .to { color: #e6ebf5; font-size: 14px; font-weight: 600; } .pl-idea .why { color: #a9b2c4; font-size: 13px; }
  .pl-broken { color: #ff8a80; white-space: pre-wrap; }
</style>
<section id="props">
  <h2>Props</h2>
  <p class="pl-rec"><b>Recommended: C, small 3D forms on a map each scene declares.</b> A prop built from a few boxes and rods turns to face any spot (the long room's walls, the engine room's floor), shrinks with distance and takes the room's own light, haze and dim for free, and one form costs about what one drawn sprite does, where A needs four drawings per prop. B's map can't replace the declared one: it only works where a scene casts a real camera.</p>
  <div class="pl-dirs"></div>
  <h3>Fixes, whichever way we go</h3>
  <div class="pl-fixes"></div>
  <div class="pl-protos"></div>
  <h3>Prop ideas</h3>
  <p>What today's props become so they belong in the room, and the joke each keeps. The drawn ones turn: front, three-quarter left and right, side.</p>
  <div class="pl-ideas"></div>
</section>`);
const sec = host.querySelector('#props');

// ---- the labs ----------------------------------------------------------------------------------------------------------
const labs = {};
const lab = (id, method, opts) => { const k = `${id}|${method}|${JSON.stringify(opts ?? {})}`; return (labs[k] ??= PL.lab(id, method, { ...opts, tag: opts ? JSON.stringify(opts) : '' })); };
const tickers = [];

// ---- directions ----------------------------------------------------------------------------------------------------------
function dir(tag, head, text, pic) {
  const d = document.createElement('div'); d.className = 'pl-dir';
  const p = document.createElement('div'); p.className = 'pic'; p.append(...pic);
  d.append(p); d.insertAdjacentHTML('beforeend', `<div class="txt"><h4><span class="tag">${tag}</span>${esc(head)}</h4><p>${esc(text)}</p></div>`);
  sec.querySelector('.pl-dirs').append(d);
}
function viewStrip(m, k, zoom, labels = ['side, left', '¾ left', 'front', '¾ right', 'side, right']) {
  const box = document.createElement('div'); box.className = 'pl-views';
  PL.VIEWS.forEach((v, n) => {
    const sp = PL.bakeView(m, v, k, SCENES[PROTOS.find((p) => p.layer === m.layer).id].mode);
    const c = canvas(sp.cv.width * zoom, sp.cv.height * zoom); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(sp.cv, 0, 0, c.width, c.height);
    const f = document.createElement('figure'); f.append(c); if (labels) f.insertAdjacentHTML('beforeend', `<figcaption>${esc(labels[n])}</figcaption>`); box.append(f);
  });
  return box;
}
dir('A', 'Drawn in several views', 'Each prop is drawn front on, three-quarter left and right, and side on. The map says which way each spot faces; the nearest view is used.', [viewStrip(PL.models['lib-catalogue'], 2.6, 3)]);
// B: the derived maps of both prototypes, over the in-game picture
const bPics = PROTOS.map(({ id }) => {
  const L = lab(id, 'B'), r = L.draw(pick(id), 0), f = document.createElement('figure'); f.className = 'pl-fig';
  const c = canvas(450, 255); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(L.cv, 0, 0, 450, 255);
  const ov = canvas(W * 2, H * 2); PL.drawMap(ov.getContext('2d'), r.map, r.keepOut); g.drawImage(ov, 0, 0, 450, 255);
  f.append(c); f.insertAdjacentHTML('beforeend', `<figcaption>${id === 'kernel/a' ? 'The engine room: walls and ledges only, all one size' : 'The long room: floor and walls, facing and depth'}</figcaption>`);
  return f;
});
dir('B', 'The map read off the scene', 'Where a scene casts a real camera (the long room), floors, walls and their facing come straight off the picture. A scene drawn from flat shapes (the engine room) gives only walls and ledges, at one size, front on.', bPics);
// C: a live turntable, lit from the top left
{
  const ids = ['kr-lockout', 'lib-lectern', 'lib-bust', 'lib-catalogue'], c = canvas(600, 200), g = c.getContext('2d');
  const draw = (t) => {
    g.fillStyle = '#0b0e14'; g.fillRect(0, 0, 600, 200); g.imageSmoothingEnabled = false;
    ids.forEach((id, k) => {
      const m = PL.models[id], k_ = (m.hi[1] - m.lo[1]) / 56, mode = SCENES[PROTOS.find((p) => p.layer === m.layer).id].mode;
      const yaw = Math.round(((Math.sin(t * 0.5 + k * 1.3) * 95) / 3)) * 3, sp = PL.sprite(m, yaw, k_, mode);
      g.drawImage(sp.cv, Math.round(75 + k * 150 - sp.ax * 3), Math.round(185 - sp.ay * 3 - (m.mount === 'wall' ? 0 : 0)), sp.cv.width * 3, sp.cv.height * 3);
    });
  };
  draw(0);
  let vis = false; new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(c);
  tickers.push((t) => { if (vis && !window.PL_STILL) draw(t); });
  dir('C', 'Small 3D forms', 'Each prop is a few boxes, cylinders and rods. It turns to any angle, and in a set piece it is cast into the same buffers before the light pass, so the room\u2019s light, haze and in-game dim reach it.', [c]);
}

{
  const id = 'libraries/a', L = lab(id, 'C'), r = L.draw(pick(id), 0), c = canvas(450, 255), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(L.cv, 0, 0, 450, 255);
  dir('+', 'Fixes for any of them', 'Props stand on a floor, wall, rail or slot, shrink with distance, cast a contact shadow, take the room\u2019s light, stay brighter than the room with an outline, and keep the cursor lane and every moving part clear. Each is shown below.', [c]);
}
// ---- fixes -------------------------------------------------------------------------------------------------------------
const crops = {};
function fix(head, text, before, after) {
  const d = document.createElement('div'); d.className = 'pl-fix';
  d.insertAdjacentHTML('beforeend', `<div class="txt"><h4>${esc(head)}</h4><p>${esc(text)}</p></div>`);
  for (const [c, cap] of [[before, 'without'], [after, 'with']]) { const f = document.createElement('figure'); f.className = 'pl-fig'; f.append(c); f.insertAdjacentHTML('beforeend', `<figcaption>${cap}</figcaption>`); d.append(f); }
  sec.querySelector('.pl-fixes').append(d);
}
function frameOf(id, method, opts, drawOpts, crop, zoom) {
  const L = lab(id, method, opts), r = L.draw(pick(id), 0, drawOpts ?? {});
  const c = crop ? canvas(crop[2] * zoom, crop[3] * zoom) : canvas(W * 2, H * 2);
  blit(c, L.cv, crop, zoom); return { c, r };
}
const around = (box, w, h) => { const cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2; const x = Math.round(Math.min(W - w, Math.max(0, cx - w / 2))), y = Math.round(Math.min(H - h, Math.max(0, cy - h / 2))); return [x, y, w, h]; };
{
  const lid = 'libraries/a', kid = 'kernel/a';
  const libC = lab(lid, 'C').draw(pick(lid), 0), kerC = lab(kid, 'C').draw(pick(kid), 0);
  fix('Stand on something', 'Floors, walls, rails and one slot per bay; nothing hangs in the air.', frameOf(lid, 'C', { scatter: true }, { shadow: false }, [0, 0, W, H], 1.5).c, frameOf(lid, 'C', null, null, [0, 0, W, H], 1.5).c);
  const demo = PL.maps['libraries/a demo'];
  fix('Smaller further away', 'A prop\u2019s size comes from where it stands.', frameOf(lid, 'C', { map: demo, demo: 1, fixedScale: 1.0 }, null, [0, 0, W, H], 1.5).c, frameOf(lid, 'C', { map: demo, demo: 1 }, null, [0, 0, W, H], 1.5).c);
  const floorProp = libC.placed.find((p) => p.region.name === 'down the middle') ?? libC.placed[0];
  const cs = around(floorProp.box, 80, 56); crops.shadow = cs;
  fix('A contact shadow', 'Its footprint darkens the floor in the floor\u2019s own perspective.', frameOf(lid, 'C', null, { shadow: false }, cs, 4).c, frameOf(lid, 'C', null, null, cs, 4).c);
  const near = kerC.placed.slice().sort((a, b) => a.box[0] - b.box[0])[0];
  const cl = around(near.box, 80, 56); crops.light = cl;
  fix('The room\u2019s own light', 'Lit by the firebox from below left, not a fixed light from the top left.', frameOf(kid, 'A', null, null, cl, 4).c, frameOf(kid, 'C', null, null, cl, 4).c);
  const ck = around(kerC.placed[kerC.placed.length - 1].box, 80, 56); crops.ramps = ck;
  fix('Brighter than the room, outlined', 'Props keep their own ramps in play while the set piece dims behind them, with a 1 px dark outline.', frameOf(kid, 'C', { dimProps: true }, { outline: false }, ck, 4).c, frameOf(kid, 'C', null, null, ck, 4).c);
}

// ---- prototypes ------------------------------------------------------------------------------------------------------------
for (const pr of PROTOS) {
  const P = pick(pr.id), box = document.createElement('div'); box.className = 'pl-proto'; box.id = 'pl-proto-' + pr.layer;
  box.innerHTML = `<h3>${esc(pr.title)}</h3><label class="pl-ctl"><input type="checkbox" class="mapt"> Show the scene map</label><label class="pl-ctl"><input type="checkbox" class="play"> Play</label>
    <div class="pl-legend"><b style="color:#6fd08c">floor</b> · <b style="color:#7fd6ff">wall</b> · <b style="color:#ff9ecf">rail to hang from</b> · <b style="color:#ffd86f">slot or ledge</b> · arrows: which way a prop faces there (a ring: it faces you) · <b style="color:#e07a6f">dashed: moving parts</b> · light band: the cursor lane</div>
    <div class="pl-grid"></div>`;
  sec.querySelector('.pl-protos').append(box);
  const grid = box.querySelector('.pl-grid'), panels = [];
  for (const [m, cap] of METHODS) {
    const f = document.createElement('figure'); f.className = 'pl-fig';
    const pan = document.createElement('div'); pan.className = 'pl-panel';
    const cv = canvas(W * 2, H * 2, 'pic'), ov = canvas(W * 2, H * 2, 'ov'); pan.append(cv, ov); f.append(pan);
    f.insertAdjacentHTML('beforeend', `<figcaption>${esc(cap)}</figcaption>`); grid.append(f);
    const L = lab(pr.id, m);
    const paint = (t) => {
      const r = L.draw(P, t); blit(cv, L.cv);
      if (!ov.dataset.done) { ov.dataset.done = 1; const map = r.map ?? PL.maps[pr.id](P, SCENES[pr.id]); PL.drawMap(ov.getContext('2d'), map, r.keepOut ?? r.ex.keepOut ?? []); }
    };
    paint(0); panels.push(paint);
  }
  const mapt = box.querySelector('.mapt'), play = box.querySelector('.play');
  mapt.onchange = () => box.classList.toggle('pl-map', mapt.checked);
  let vis = false; new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(grid);
  tickers.push((t) => { if (vis && play.checked) for (const p of panels) p(t); });
  PL.protos = PL.protos ?? {}; PL.protos[pr.layer] = { box, setMap: (on) => { mapt.checked = on; mapt.onchange(); }, paint: (t) => panels.forEach((p) => p(t)) };
}

// ---- ideas -------------------------------------------------------------------------------------------------------------------
for (const pr of PROTOS) {
  const box = document.createElement('div'); box.className = 'pl-ideas-layer'; box.id = 'pl-ideas-' + pr.layer;
  box.innerHTML = `<h4>${esc(pr.title)}</h4>`;
  const list = PL.ideas[pr.layer].slice().sort((a, b) => (b.model ? 1 : 0) - (a.model ? 1 : 0));
  for (const it of list) {
    const row = document.createElement('div'); row.className = 'pl-idea';
    if (it.model) { const m = PL.models[it.model]; row.append(viewStrip(m, (m.hi[1] - m.lo[1]) / 44, 3, null)); }
    row.insertAdjacentHTML('beforeend', `<div class="txt"><div class="from">${esc(it.today)} →</div><div class="to">${esc(it.becomes)}</div><div class="why">${esc(it.joke)}</div></div>`);
    box.append(row);
  }
  sec.querySelector('.pl-ideas').append(box);
}

let last = 0;
const loop = (now) => { requestAnimationFrame(loop); if (now - last < 1000 / 8) return; last = now; for (const f of tickers) f(now / 1000); };
requestAnimationFrame(loop);
window.PROPS_READY = true;
} catch (e) { // fail loudly: on the page, in the console (both checkers fail on it) and in PROPS_ERRORS
  console.error(e); PL.errors.push(e.message);
  document.getElementById('props-host').insertAdjacentHTML('beforeend', `<section id="props"><h2>Props</h2><pre class="pl-broken" style="color:#ff8a80;white-space:pre-wrap">The props section failed to draw: ${String(e.stack).replace(/[<&]/g, '')}</pre></section>`);
}
}
