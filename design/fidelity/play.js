// play.js: the layers page (build.py --play): a finished layer to play with (owner, 2026-12-24: "build out 4 layers with props, critters, re-rolls,
// select one by one, etc."). Another day; any prop or critter alone; the arrivals, departures and props that wake up; fullscreen.
{
const RAR = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error'], layer = Object.keys(window.SP_ORDER)[0], ROST = window.SP_ROSTER[layer], POOL = window.SP_POOL, by = new Map(ROST.map((c) => [c.k, c]));
const L = P3C.L[layer], S = P3C.state[layer], sec = document.getElementById('sp-' + layer) ?? (PENDING.get(layer)?.(), document.getElementById('sp-' + layer)), now = () => performance.now() / 1000;
const own = { 'crit-songbird': { name: 'Sky Sprite', r: 'common' }, 'crit-butterfly': { name: 'Butterfly', r: 'rare' } }; // the layer's two critters from today's game
for (const [k, c] of Object.entries(own)) { by.set(k, { k, l: layer, a: [], ...c }); POOL.push({ k, r: c.r, l: layer, a: [] }); }
const props = P3.of(layer).filter((d) => d.mount !== 'roam'), pairOf = (id) => Object.entries(L.pairs).find(([k, p]) => p.prop === id || k === id);
const KEY = 'nullion.layers.1', MARK = (() => { try { return JSON.parse(lsGet(KEY) ?? '{}'); } catch { return {}; } })(), keep = () => lsSet(KEY, JSON.stringify(MARK));
let cur = { day: 1, solo: null };
const deals = [], shown = new Set(); // the days in order, so a grand critter waits its turn
const deal = (n) => { while (deals.length < n) deals.push(day(POOL, 'few', deals.length + 1, 5, shown)[layer]); return deals[n - 1]; };
const spotsFor = (n) => { const r = rng(n * 7919), a = [...L.spots]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const l = a.filter((s) => s.px[0] < 150), q = a.filter((s) => s.px[0] >= 150), o = r() < 0.5 ? [l, q] : [q, l]; return a.map((_, i) => o[i % 2][i >> 1]); }; // both sides in turn
function out(n) {
  const list = deal(n).map((x) => x.c.k), sp = spotsFor(n); let i = 0;
  const o = list.map((k) => ({ k, spot: own[k] ? null : L.own?.[k]?.id ?? sp[i++].id })), clear = new Set(list.flatMap((k) => L.own?.[k]?.clears ?? []));
  const mix = P3.mix(L.vid, layer, n), taken = new Set(list.map((k) => L.pairs[k]?.prop)), pr = {};
  for (const [s, id] of Object.entries(mix)) if (P3.defs[id].mount !== 'roam' && !taken.has(id) && !clear.has(s)) pr[s] = id; // a prop that is awake today does not also stand there asleep
  return { o, pr };
}
function set(o, pr, move) {
  const t = now(), old = S.out.filter((e) => e.ev !== 'leave'); let d = 0;
  if (move && old.length) { d = 0.75; for (const e of old) Object.assign(e, { ev: own[e.k] ? null : 'leave', ev0: t }); }
  const stay = move ? old.filter((e) => !own[e.k]) : []; S.next = { t: t + d, o, pr, move }; if (!move) flush(t); else S.out = stay;
}
function flush(t) { const { o, pr, move } = S.next; S.next = null; S.props = pr;
  S.out = o.map((e, i) => { const p = L.pairs[e.k], at = t + i * 0.28; return own[e.k] ? { ...e } : p ? { ...e, asleep: true, at, wakeAt: t + 2.2 + i * 0.3 } : move ? { ...e, ev: 'arrive', ev0: at, at: at + 0.4 } : { ...e, at: t }; }); }
const act = (k, what) => { const e = S.out.find((x) => x.k === k), t = now(); if (!e || own[k]) return;
  if (what === 'wake') Object.assign(e, { asleep: false, ev: 'wake', ev0: t, at: t + P3C.DUR.wake, wakeAt: null, restAt: null });
  if (what === 'sleep') Object.assign(e, { ev: 'sleep', ev0: t, wakeAt: null, restAt: null });
  if (what === 'arrive') Object.assign(e, { ev: 'arrive', ev0: t, at: t + 0.4 });
  if (what === 'leave') { Object.assign(e, { ev: 'leave', ev0: t }); S.back = { k, t: t + 1.7, spot: e.spot }; } };
function clock() { const t = now(); if (document.hidden) return;
  if (S.next && t >= S.next.t) flush(t);
  if (S.back && t >= S.back.t) { const b = S.back; S.back = null; if (cur.solo === b.k) S.out = [{ k: b.k, spot: b.spot, ev: 'arrive', ev0: t, at: t + 0.4 }]; }
  for (const e of S.out) if (L.pairs[e.k] && !S.hold) { // through the day it wakes, is about for a while, and goes back
    if (e.asleep && e.wakeAt === null) e.wakeAt = t + 6; if (e.asleep && t >= (e.wakeAt ?? Infinity)) { act(e.k, 'wake'); e.restAt = t + P3C.DUR.wake + Math.max(12, 2 * window.SP_SKETCH[e.k].secs); }
    else if (!e.asleep && !e.ev && e.restAt && t >= e.restAt) act(e.k, 'sleep'); } }
setInterval(clock, 60);

// ---- the page
const ui = document.createElement('div'); ui.className = 'play'; sec.querySelector('.viewer-wrap').after(ui);
ui.innerHTML = `<div class="pl-bar"><button type="button" class="big" data-a="day">Another day</button><button type="button" data-a="back" hidden>Back to the day</button><span class="pl-acts"></span></div>
  <div class="pl-now" aria-live="polite"></div><div class="pl-note" hidden><div class="pl-m"><button type="button" data-m="good">Good as it is</button><button type="button" data-m="change">Change it</button></div><textarea rows="2" aria-label="A note on this one" placeholder="What should change?"></textarea></div>
  <h2>Props</h2><p class="pl-hint">Still, no face. Pick one to see it alone.</p><div class="pl-g pl-p"></div>
  <h2>Critters</h2><p class="pl-hint">Everyone who can turn up in Application, commonest first. Pick one to see it alone in its place.</p><div class="pl-g pl-c"></div>
  <div class="pl-foot"><textarea rows="1" aria-label="A note on the whole layer" placeholder="A note on the whole layer"></textarea><button type="button" data-a="queue">Queue my notes</button><span></span></div>`;
const $ = (q) => ui.querySelector(q), insp = P3.inspector(sec.querySelector('.insp'), layer);
const tag = (r) => (r ? ` <i class="r ${r}">${r === 'error' ? 'Error' : r}</i>` : '');
const card = (k, name, r, img) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pl-t'; b.dataset.k = k; b.innerHTML = `${img ? `<img loading="lazy" alt="" src="${esc(img)}">` : '<canvas width="150" height="120"></canvas>'}<span>${esc(name)}${tag(r)}</span>`; b.onclick = () => solo(k); return b; };
for (const d of props) $('.pl-p').append(card(d.id, d.name, pairOf(d.id) ? '' : ''));
const all = [...by.values()].sort((a, b) => RAR.indexOf(a.r) - RAR.indexOf(b.r) || a.name.localeCompare(b.name));
for (const c of all) $('.pl-c').append(card(c.k, c.name, c.r, c.webp ? 'ideas/' + c.webp.replace(/^ideas\//, '').replace(/\.webp$/, '-still.png') : null));
const isProp = (k) => props.some((d) => d.id === k);
function render() {
  const s = cur.solo, p = s && pairOf(s), d = s && (isProp(s) ? P3.defs[s] : by.get(s)); ui.classList.toggle('one', !!s);
  $('[data-a=back]').hidden = !s; $('.pl-note').hidden = !s; $('.pl-acts').innerHTML = !s || own[s] || (isProp(s) && !p) ? '' : p ? `<button type="button" data-a="wake">${esc(p[1].on)}</button><button type="button" data-a="sleep">${esc(p[1].off)}</button>` : '<button type="button" data-a="arrive">Arrives</button><button type="button" data-a="leave">Leaves, then returns</button>';
  if (s) { $('.pl-now').innerHTML = `<b>${esc(d.name)}</b>${tag(d.r)}${p ? ` · <span>one thing with ${esc(p[1].prop === s ? by.get(p[0]).name : P3.defs[p[1].prop].name)}: ${p[1].kind === 'wakes up' ? 'the prop wakes up' : 'the critter comes to the prop'}</span>` : ''}<p>${esc(d.how ?? '')}</p>`;
    const m = MARK[s] ?? {}; for (const b of ui.querySelectorAll('[data-m]')) b.setAttribute('aria-pressed', String(m.mark === b.dataset.m)); $('.pl-note textarea').value = m.text ?? ''; }
  else $('.pl-now').innerHTML = `<b>Day ${cur.day}</b> ${deal(cur.day).map((x) => `<button type="button" class="pl-who" data-k="${x.c.k}">${esc(by.get(x.c.k).name)}${tag(by.get(x.c.k).r)}</button>`).join('')}`;
  for (const b of ui.querySelectorAll('.pl-t')) { b.classList.toggle('on', b.dataset.k === s); b.dataset.mark = MARK[b.dataset.k]?.mark ?? ''; }
  sec.querySelector('.insp').hidden = !s; if (s) insp.show(s);
}
function solo(k) { cur.solo = k; const p = pairOf(k), t = now(); S.next = S.back = null; S.hold = !!p; 
  if (p) { S.props = {}; S.out = [{ k: p[0], spot: 'r3', asleep: true, at: t, wakeAt: null }]; if (!isProp(k)) setTimeout(() => cur.solo === k && act(p[0], 'wake'), 1300); }
  else if (isProp(k)) { S.out = []; S.props = { [P3.soloSeat(L.vid, P3.defs[k]).id]: k }; }
  else { S.props = {}; S.out = [own[k] ? { k } : { k, spot: 'r3', ev: 'arrive', ev0: t + 0.1, at: t + 0.5 }]; }
  render(); if (sec.getBoundingClientRect().top < -200) sec.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
function showDay(n, move = true) { const was = cur.solo; cur = { day: n, solo: null }; S.hold = false; S.back = null; const { o, pr } = out(n); set(o, pr, move && !was); render(); }
ui.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a, k = cur.solo && (pairOf(cur.solo)?.[0] ?? cur.solo);
  if (a === 'day') showDay(cur.solo ? cur.day : cur.day + 1); if (a === 'back') showDay(cur.day); if (['wake', 'sleep', 'arrive', 'leave'].includes(a)) act(k, a);
  if (b.classList.contains('pl-who')) solo(b.dataset.k);
  if (b.dataset.m) { const m = (MARK[cur.solo] ??= {}); m.mark = m.mark === b.dataset.m ? '' : b.dataset.m; keep(); render(); }
  if (a === 'queue') { const nm = (q) => (isProp(q) ? P3.defs[q].name : by.get(q)?.name ?? q), L_ = Object.entries(MARK).filter(([q, m]) => q !== '*' && (m.mark || m.text)), text = [`Application on the layers page`, MARK['*']?.text ? `On the whole layer: ${MARK['*'].text}` : '', ...L_.map(([q, m]) => `${nm(q)} (${q}): ${m.mark || 'note'}${m.text ? `, "${m.text}"` : ''}`)].filter(Boolean).join('\n');
    const say = $('.pl-foot span'); if (!L_.length && !MARK['*']?.text) { say.textContent = 'Nothing written yet.'; return; } if (!window.lavish?.queuePrompt) { say.textContent = 'Open this page in Lavish to send notes.'; return; }
    window.lavish.queuePrompt(text, { tag: 'layers', text, queueKey: 'layers', element: $('.pl-foot'), data: { layer, marks: MARK } }); say.textContent = 'Queued. Press Send in Lavish.'; } });
$('.pl-note textarea').oninput = (e) => { (MARK[cur.solo] ??= {}).text = e.target.value; keep(); };
$('.pl-foot textarea').value = MARK['*']?.text ?? ''; $('.pl-foot textarea').oninput = (e) => { (MARK['*'] ??= {}).text = e.target.value; keep(); };
const fd = document.querySelector('#full .f-day'); if (fd) fd.onclick = () => { showDay(cur.solo ? cur.day : cur.day + 1); document.querySelector('#full .f-msg').textContent = `Day ${cur.day}`; };
// the props' pictures: each alone at its place, cut out of the scene
function thumbs() { const keepS = { out: S.out, props: S.props }, cv = sec.querySelector('canvas.main');
  for (const d of [...props, ...Object.keys(own).map((k) => P3.defs[k])]) { const p = pairOf(d.id); S.out = d.mount === 'roam' ? [{ k: d.id }] : []; S.props = d.mount === 'roam' ? {} : { [P3.soloSeat(L.vid, d).id]: d.id };
    window.SP_LAYERS[layer].repaint(); const [x0, y0, x1, y1] = P3.boxes[layer][d.id].box, h = Math.max(24, (y1 - y0) * 1.3, (x1 - x0) * 1.3 * 0.8), w = h * 1.25, g = ui.querySelector(`[data-k="${d.id}"] canvas`).getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(cv, (x0 + x1 - w) / 2, (y0 + y1 - h) / 2, w, h, 0, 0, 150, 120); }
  Object.assign(S, keepS); window.SP_LAYERS[layer].repaint(); }
window.SP_PLAYER = { out, showDay, solo, act, S, L, props, all, deal, cur: () => cur, clock, still: (o, pr) => { S.next = S.back = null; S.hold = true; S.out = o; S.props = pr; } };
S.props = {}; showDay(1, false); thumbs(); render();
}
