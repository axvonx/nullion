// ---- fullscreen (owner, 2026-12-22: "prototype fullscreen ... don't just take this and 'scale it up': dpi and pixels etc.
// should be taken into account properly"; "actual full screen mode, where it becomes as wide as the full screen and about
// just as tall, like in-game"). One layer is redrawn (paintHi in page.js) so that every pixel it draws covers a whole
// number of the screen's own pixels: on a Retina screen 2880 wide, "4" draws the layer 720 pixels wide. The settings sit
// in the page's bottom bar, under Colours, and again in fullscreen.
// Lavish shows the page in a frame that may not go fullscreen, so there the button opens the layer in its own tab
// (#full=<layer>), which can; that tab sends its settings back to this page, so Queue critters carries them.
{
const KEY = 'nullion.fidelity.full.1';
const PX = [[2, 'finest: 2 screen pixels'], [3, 'fine: 3'], [4, 'medium: 4'], [5, 'chunky: 5'], [6, 'chunkier: 6'], [8, 'coarse: 8'], [0, 'as on this page (300 × 170)']];
const FIT = { whole: 'whole picture', fill: 'fill the screen (crops the edges)' };
const FPS = [12, 24, 30, 60], OUTL = [0, 1, 2, 3, 4];
const DEF = { px: 4, fit: 'whole', fps: 24, outline: 1 };
const check = (o) => { if (!PX.some(([k]) => k === o.px) || !FIT[o.fit] || !FPS.includes(o.fps) || !OUTL.includes(o.outline)) throw new Error(`fullscreen settings ${JSON.stringify(o)}`); return o; };
const get = () => check({ ...DEF, ...JSON.parse(lsGet(KEY) ?? '{}') });
let popup = null;
const LS = Object.keys(window.SP_ORDER).filter((l) => window.SP_ORDER[l].length);
const nameOf = (l) => LAYER_NAMES[l] ?? l;
const opt = (v, n, cur) => `<option value="${v}"${String(v) === String(cur) ? ' selected' : ''}>${esc(n)}</option>`;
const controls = () => { const s = get(); return `<label title="How many of the screen’s own pixels each drawn pixel covers. The layer is drawn again at that size, not stretched.">Pixel size <select data-f="px">${PX.map(([k, n]) => opt(k, n, s.px)).join('')}</select></label>
  <label>Shape <select data-f="fit">${Object.entries(FIT).map(([k, n]) => opt(k, n, s.fit)).join('')}</select></label>
  <label title="The dark line round props and critters, in drawn pixels.">Outline <select data-f="outline">${OUTL.map((k) => opt(k, k ? `${k} px` : 'none', s.outline)).join('')}</select></label>
  <label title="The most frames a second to draw; fine pixels may not reach it.">Motion <select data-f="fps">${FPS.map((k) => opt(k, `up to ${k} a second`, s.fps)).join('')}</select></label>`; };

const el = document.createElement('div'); el.id = 'full'; el.hidden = true;
el.innerHTML = `<canvas></canvas><div class="f-bar"><button type="button" data-go="-1" title="Previous layer (left arrow)">‹</button><select class="f-layer">${LS.map((l) => opt(l, nameOf(l), '')).join('')}</select><button type="button" data-go="1" title="Next layer (right arrow)">›</button>
  <span class="f-ctl"></span><label>Play <select class="f-fx">${Object.entries(P3FX.TRIGGERS).map(([k, tr]) => opt(k, tr.name, '')).join('')}</select></label><button type="button" class="f-play">Play</button><button type="button" class="f-day">Another day</button>
  <span class="f-msg"></span><button type="button" class="f-real">Fullscreen (F)</button><button type="button" class="f-close">Close (Esc)</button></div>`;
document.body.append(el);
const cv = el.querySelector('canvas'), g = cv.getContext('2d'), msg = el.querySelector('.f-msg');
let layer = null, last = -Infinity, idle = null;

const bar = document.createElement('div'); bar.className = 'full-bar';
const drawBar = () => { bar.innerHTML = `<b>Fullscreen</b> ${controls()} <button type="button" class="f-open">Open the layer on screen</button>`; el.querySelector('.f-ctl').innerHTML = controls(); };
pickBar.append(bar); drawBar();

function set(change, from = null) {
  const s = check({ ...get(), ...change }); lsSet(KEY, JSON.stringify(s)); drawBar(); renderPickBar(); last = -Infinity;
  if (window.opener && from !== window.opener) window.opener.postMessage({ type: 'nullion:full', set: s }, '*'); // the review page this tab came from
}
/** The picture's size for this screen: w drawn pixels, each k device pixels (k 0: the page's own 300, stretched). */
function size() {
  const s = get(), dpr = window.devicePixelRatio, dw = Math.round(innerWidth * dpr), dh = Math.round(innerHeight * dpr);
  const full = s.fit === 'fill' ? Math.max(dw, (dh * W) / H) : Math.min(dw, (dh * W) / H);
  if (!s.px || layer === 'libraries') return { w: W, h: H, k: full / W, dpr, dw, dh };
  const w = Math.max(W, s.fit === 'fill' ? Math.ceil(full / s.px) : Math.floor(full / s.px));
  return { w, h: Math.round((H * w) / W), k: s.px, dpr, dw, dh };
}
function draw(now) {
  const s = get(), z = size(), r = window.SP_LAYERS[layer].paintHi(now / 1000, z.w, s), src = r.canvas;
  if (cv.width !== src.width || cv.height !== src.height) { cv.width = src.width; cv.height = src.height; }
  g.imageSmoothingEnabled = false; g.drawImage(src, 0, 0); if (r.fx) g.drawImage(r.fx, 0, 0, cv.width, cv.height);
  const cw = Math.round(cv.width * z.k), ch = Math.round(cv.height * z.k); // whole device pixels, placed on whole device pixels
  Object.assign(cv.style, { width: cw / z.dpr + 'px', height: ch / z.dpr + 'px', left: Math.round((z.dw - cw) / 2) / z.dpr + 'px', top: Math.round((z.dh - ch) / 2) / z.dpr + 'px' });
}
function loopFull(now) {
  if (!layer) return; requestAnimationFrame(loopFull);
  if (now - last < 1000 / get().fps - 1) return; last = now;
  try { timed('fullscreen ' + layer, () => draw(now)); } catch (e) { console.error(e); window.SP_ERRORS.push(`fullscreen ${layer}: ${e.message}`); msg.textContent = `This layer failed to draw: ${e.message}`; const l = layer; layer = null; void l; throw e; }
}
function show(l) {
  if (!LS.includes(l)) throw new Error(`fullscreen: no layer ${l}`);
  PENDING.get(l)?.(); if (!window.SP_LAYERS[l]) throw new Error(`fullscreen: ${l} did not build`);
  const was = layer; if (was && was !== l) P3FX.stop(was);
  window.SP_PROP[l] = '*'; // the day's mix, whatever was picked alone on its card
  layer = l; last = -Infinity; el.hidden = false; window.SP_FULL_ON = true; document.documentElement.style.overflow = 'hidden';
  el.querySelector('.f-layer').value = l; msg.textContent = l === 'libraries' ? 'Libraries is still drawn at 300 × 170: its room is not 3D yet.' : '';
  el.querySelector('.f-real').hidden = !!document.fullscreenElement; wake();
  if (!was) requestAnimationFrame(loopFull);
}
function close() {
  const l = layer; if (!l) return; P3FX.stop(l); layer = null; el.hidden = true; window.SP_FULL_ON = false; document.documentElement.style.overflow = '';
  if (document.fullscreenElement) document.exitFullscreen();
  const s = SP_SLOTS[l]; s.scrollIntoView({ block: 'start' }); rebuildLayer(l);
}
const real = () => { if (!document.fullscreenElement) el.requestFullscreen().catch((e) => { msg.textContent = `The browser refused fullscreen (${e.message}); this view still fills the window.`; }); };
/** From a card or the bar: fullscreen here if the browser allows it, else in the layer's own tab. */
function open(l) {
  if (document.fullscreenEnabled) { show(l); real(); return; }
  // Lavish's own address for the page (index.html?artifact_load_token=...) dies at its next reload; the file beside it does not
  const at = location.href.replace(/#.*$/, '').replace(/\/index\.html\?.*artifact_load_token=.*$/, '/' + (window.SP_PAGE ?? 'critters.html'));
  popup = window.open(at + '#full=' + l + '&s=' + encodeURIComponent(JSON.stringify(get())), 'nullion-full');
  if (!popup) { show(l); msg.textContent = 'The browser blocked the new tab, so this fills the page’s frame only.'; }
}
const step = (n) => show(LS[(LS.indexOf(layer) + n + LS.length) % LS.length]);
/** The layer nearest the middle of the window. */
const onScreen = () => LS.map((l) => { const r = SP_SLOTS[l].getBoundingClientRect(), m = innerHeight / 2; return [l, r.top <= m && r.bottom >= m ? 0 : Math.min(Math.abs(r.top - m), Math.abs(r.bottom - m))]; }).sort((a, b) => a[1] - b[1])[0][0];
function wake() { el.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => { if (!el.querySelector('.f-bar').matches(':hover, :focus-within')) el.classList.add('idle'); }, 2500); }

for (const box of [bar, el]) box.addEventListener('change', (e) => { const k = e.target.dataset?.f; if (!k) return; set({ [k]: k === 'fit' ? e.target.value : Number(e.target.value) }); });
bar.addEventListener('click', (e) => { if (e.target.closest('.f-open')) open(onScreen()); });
el.addEventListener('pointermove', wake);
el.querySelector('.f-layer').onchange = (e) => { show(e.target.value); e.target.blur(); };
for (const b of el.querySelectorAll('[data-go]')) b.onclick = () => step(Number(b.dataset.go));
el.querySelector('.f-real').onclick = real; el.querySelector('.f-close').onclick = close;
el.querySelector('.f-play').onclick = () => { const k = el.querySelector('.f-fx').value, miss = fxPlay([layer], k, fxPicks()[k]); msg.textContent = miss.length ? miss[0] : ''; };
el.querySelector('.f-day').onclick = () => { window.SP_PROP_DAY[layer] = (window.SP_PROP_DAY[layer] ?? 1) + 1; msg.textContent = `Day ${window.SP_PROP_DAY[layer]}`; };
document.addEventListener('fullscreenchange', () => { el.querySelector('.f-real').hidden = !!document.fullscreenElement; last = -Infinity; });
addEventListener('resize', () => { last = -Infinity; });
addEventListener('keydown', (e) => { if (!layer || e.target.closest?.('select')) return;
  if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'f' || e.key === 'F') real(); else if (e.key === 'Escape' && !document.fullscreenElement) close(); else return; e.preventDefault(); });
// each layer's own button, on its heading
new MutationObserver(() => { for (const l of LS) { const h = SP_SLOTS[l].querySelector('h3'); if (h && !h.querySelector('.f-one')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'f-one'; b.textContent = 'Fullscreen'; b.onclick = () => open(l); h.append(' ', b); } } }).observe(host, { childList: true, subtree: true });
addEventListener('message', (e) => { if (!popup || e.source !== popup || e.data?.type !== 'nullion:full') return; set(e.data.set, e.source); });

window.SP_FULL = { get, set, show, close, open, size, draw, layers: LS,
  text: () => { const s = get(); return `pixel size ${s.px ? `${s.px} screen pixels` : 'as the page (300 × 170)'}, ${FIT[s.fit]}, outline ${s.outline} px, up to ${s.fps} frames a second`; } };
const m = /^#full=([a-z0-9-]+)(?:&s=(.+))?$/.exec(location.hash);
if (m) { if (m[2]) lsSet(KEY, JSON.stringify(check({ ...DEF, ...JSON.parse(decodeURIComponent(m[2])) }))); drawBar(); show(m[1]); }
}
