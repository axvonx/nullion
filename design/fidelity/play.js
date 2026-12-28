// play.js: the layers page (build.py --play): a finished layer to play with (owner, 2026-12-24: "build out 4 layers with props, critters, re-rolls,
// select one by one, etc."). Another day; any prop or critter alone; the arrivals, departures and props that wake up; fullscreen.
{
const RAR = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'error'], layer = Object.keys(window.SP_ORDER)[0], ALONE = window.parent === window || !!window.lavish, ROST = window.SP_ROSTER[layer], POOL = window.SP_POOL, by = new Map(ROST.map((c) => [c.k, c]));
const L = P3C.L[layer], S = P3C.state[layer], sec = document.getElementById('sp-' + layer) ?? (PENDING.get(layer)?.(), document.getElementById('sp-' + layer)), now = () => performance.now() / 1000;
// the layers' critters from today's game: in every layer's draw alike, so that day 5 is one day in all of them
const MINE = { application: { 'crit-songbird': { name: 'Sky Sprite', r: 'common' }, 'crit-butterfly': { name: 'Butterfly', r: 'rare' } }, runtime: { 'crit-helper': { name: 'Heap Hopper', r: 'common' } }, firmware: { 'crit-sentinel': { name: 'Sentinel Drone', r: 'common' } },
  'ring-1': { 'r1-wisp': { name: 'Mirror-Wisp', r: 'common' }, 'r1-beetle': { name: 'Bus-Beetle', r: 'common' }, 'r1-sentinel': { name: 'Sentinel Drone', r: 'common' } },
  libraries: { 'crit-bookworm': { name: 'Bookworm Blob', r: 'common' } }, userspace: { 'crit-daemon': { name: 'Horned Daemon', r: 'common' } }, kernel: { 'crit-threadbot': { name: 'Thread-Bot', r: 'common' } }, drivers: { 'crit-beetle@drivers': { name: 'Bus-Beetle', r: 'common' } }, 'ring-2': { 'crit-ghost': { name: 'Frozen Ghost', r: 'common' } }, 'ring-3': { 'crit-mote': { name: 'Bit-Mote', r: 'common' } } }, own = MINE[layer], T0 = L.title, SOLO = L.solo ?? 'r3', shell = (m) => { if (!ALONE) window.parent.postMessage({ nullion: layer, ...m }, '*'); };
for (const [k, c] of Object.entries(own)) by.set(k, { k, l: layer, a: [], how: P3.defs[k].how, ...c });
for (const [l, cs] of Object.entries(MINE)) for (const [k, c] of Object.entries(cs)) POOL.push({ k, r: c.r, l, a: [] });
const props = P3.of(layer).filter((d) => d.mount !== 'roam'), pairOf = (id) => Object.entries(L.pairs).find(([k, p]) => p.prop === id || k === id);
const KEY = 'nullion.layers.1' + (layer === 'application' ? '' : '.' + layer), MARK = (() => { try { return JSON.parse(lsGet(KEY) ?? '{}'); } catch { return {}; } })(), keep = () => { lsSet(KEY, JSON.stringify(MARK)); shell({ marks: MARK }); };
if (L.spots.length < 6) throw new Error(`${layer}: a day can have six critters, and there are only ${L.spots.length} places (props3t/${layer}.play.js)`);
let cur = { day: 1, solo: null };
const deals = [], shown = new Set(); // the days in order, so a grand critter waits its turn
const dealt = (n) => { while (deals.length < n) deals.push(day(POOL, 'few', deals.length + 1, DAILY.length, shown)); return deals[n - 1]; }, deal = (n) => dealt(n)[layer];
// who plays the day's tune (props3t/music; docs/sound.md, "Critters that play"): the organ on a day that has it in Userspace anyway, else the squeezebox in Application. Both rooms work it out alike, from the same draw
const SQUEEZE = 'squeezebox-internet', ORGAN = 'barrel-organ-me-minix-user', STAGE = { application: SQUEEZE, userspace: ORGAN };
const musician = (n) => { const m = window.SP_MUSIC; if (!m || !STAGE[layer]) return null; const who = m.who ?? (dealt(n).userspace.some((x) => x.c.k === ORGAN) ? ORGAN : SQUEEZE); return who === STAGE[layer] ? who : null; };
const spotsFor = (n, turn = 0) => { const r = rng(n * 7919 + turn * 1000003), a = [...L.spots]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const l = a.filter((s) => s.id[0] === 'l'), q = a.filter((s) => s.id[0] === 'r'), o = []; while (l.length || q.length) o.push(...(l.length >= q.length ? [l.shift(), q.shift()] : [q.shift(), l.shift()]).filter(Boolean)); return o; }; // left and right by turns
const CLASH = new Set(window.SP_CLASH ?? []), clashes = (o) => { let n = 0; for (const e of o) for (const f of o) if (CLASH.has(`${e.k}@${e.spot}|${f.k}@${f.spot}`)) n++; return n; };
function out(n) {
  const awake = new Set(), list = deal(n).map((x) => x.c.k).filter((k) => { const p = L.pairs[k]?.prop; if (p && awake.has(p)) return false; awake.add(p); return true; }); // two critters of one prop (the sweeper cart, the phantom wall): only the first comes that day,
  const common = (turn) => { const more = all.filter((c) => c.r === 'common' && !own[c.k] && !L.pairs[c.k] && !L.walk?.who[c.k] && !L.own?.[c.k] && !list.includes(c.k)); return more[Math.floor(rng(n * 104729 + turn * 7)() * more.length)].k; };
  const V = L.visits, grand = V && (n === window.SP_GUEST_DAY || rng(n * 6151 + 17)() < 1 / V.days); // somebody with a stage: those who walk, and those who would stand on it, stay home
  if (grand) { for (let i = list.length - 1; i >= 0; i--) if (L.walk?.who[list[i]] || L.own?.[list[i]] || own[list[i]]) list.splice(i, 1); while (list.length > 2) list.pop(); list.unshift(V.k); }
  const star = musician(n); if (star) { const i = list.indexOf(star); if (i >= 0) list.splice(i, 1); list.unshift(star); while (list.length > (L.walk?.who[star] ? 5 : 6)) list.pop(); } // first, so that it also has a place on a phone
  if (list.length < 3) list.push(common(0)); // and a common one in the other's stead when fewer than three would be left
  const at = (q) => { const home = star && L.walk?.who[star] ? 'l1' : null, taken_ = new Set([...list.flatMap((k) => (L.mine?.[k] ?? L.own?.[k])?.takes ?? []), ...(home ? [home, 'l3'] : [])]), sp = spotsFor(n, q).filter((s) => !taken_.has(s.id)); let i = 0; return list.map((k) => ({ k, spot: own[k] ? null : k === star && home ? home : L.own?.[k]?.id ?? sp[i++].id })); // a musician that walks sets off at the left, and nobody stands nearer to the eye there (l3)
    }; // where one of the game's own walks, nobody stands
  let o, least; for (let swap = 0; swap < 9; swap++) { o = at(0); least = clashes(o); for (let q = 1; least && q < 60; q++) { const p = at(q), c = clashes(p); if (c < least) { o = p; least = c; } } // places are dealt again while two would stand in each other's picture
    if (!least) break; const bad = o.findLast((e) => e.k !== star && o.some((f) => clashes([e, f]))), k = list.indexOf(bad.k); if (list.length > 3) list.splice(k, 1); else list[k] = common(swap + 1); } // no way to stand them: the later one stays home, a common one comes when three would not be left
  if (least) throw new Error(`day ${n}: no places without an overlap`);
  const clear = new Set(o.flatMap((e) => (L.own?.[e.k] ?? L.mine?.[e.k] ?? L.spots.find((s) => s.id === e.spot))?.clears ?? []));
  const mix = P3.mix(L.vid, layer, n), taken = new Set(list.map((k) => L.pairs[k]?.prop)), pr = {};
  for (const [s, id] of Object.entries(mix)) if (P3.defs[id].mount !== 'roam' && !taken.has(id) && !clear.has(s) && !o.some((e) => CLASH.has(`${e.k}@${e.spot}|${id}:${s}`))) pr[s] = id; // a prop that is awake today does not also stand there asleep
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
ui.innerHTML = `<div class="pl-bar"><button type="button" class="big" data-a="day">Another day</button><button type="button" data-a="back" hidden>Back to the day</button><span class="pl-acts"></span>${L.rim ? '<label class="pl-rim">Critters\u2019 outline: dark <input type="range" min="0" max="1" step="0.05" value="0" aria-label="How bright the outline round the critters is"> bright</label>' : ''}</div>
  <div class="pl-now" aria-live="polite"></div><div class="pl-note" hidden><div class="pl-m"><button type="button" data-m="good">Good as it is</button><button type="button" data-m="change">Change it</button></div><textarea rows="2" aria-label="A note on this one" placeholder="What should change?"></textarea></div>
  <h2>Props</h2><p class="pl-hint">Still, no face. Pick one to see it alone.</p><div class="pl-g pl-p"></div>
  <h2>Critters</h2><p class="pl-hint">Everyone who can turn up in ${T0}, commonest first. Pick one to see it alone in its place.</p><div class="pl-g pl-c"></div>
  <div class="pl-foot"><textarea rows="1" aria-label="A note on the whole layer" placeholder="A note on the whole layer"></textarea><button type="button" data-a="queue">Queue my notes</button><span></span></div>`;
const $ = (q) => ui.querySelector(q), insp = P3.inspector(sec.querySelector('.insp'), layer); $('.pl-note').append(sec.querySelector('.insp'));
const tag = (r) => (r ? ` <i class="r ${r}">${r === 'error' ? 'Error' : r}</i>` : '');
const card = (k, name, r, img) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pl-t'; b.dataset.k = k; b.innerHTML = `<canvas width="150" height="120"></canvas><span>${esc(name)}${tag(r)}</span>`; b.onclick = () => solo(k); return b; };
for (const d of props) $('.pl-p').append(card(d.id, d.name, pairOf(d.id) ? '' : ''));
const all = [...by.values()].sort((a, b) => RAR.indexOf(a.r) - RAR.indexOf(b.r) || a.name.localeCompare(b.name));
for (const c of all) $('.pl-c').append(card(c.k, c.name, c.r, c.webp ? 'ideas/' + c.webp.replace(/^ideas\//, '').replace(/\.webp$/, '-still.png') : null));
const forms = all.filter((c) => P3C.hasForms(layer, c.k)).map((c) => c.k); for (const k of forms) ui.querySelector(`.pl-c [data-k="${k}"] span`).insertAdjacentHTML('beforeend', ' <i class="r">effect</i>');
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
function solo(k) { cur.solo = k; S.solo = true; const p = pairOf(k), t = now(); S.next = S.back = null; S.hold = !!p; 
  if (p) { S.props = {}; S.out = [{ k: p[0], spot: SOLO, asleep: true, at: t, wakeAt: null }]; if (!isProp(k)) setTimeout(() => cur.solo === k && act(p[0], 'wake'), 1300); }
  else if (isProp(k)) { S.out = []; S.props = { [P3.soloSeat(L.vid, P3.defs[k]).id]: k }; }
  else { S.props = {}; S.out = [own[k] ? { k } : { k, spot: SOLO, ev: 'arrive', ev0: t + 0.1, at: t + 0.5 }]; }
  render(); if (sec.getBoundingClientRect().top < -200) sec.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
function showDay(n, move = true) { const was = cur.solo; cur = { day: n, solo: null }; S.solo = false; shell({ day: n }); S.hold = false; S.back = null; const { o, pr } = out(n); set(o, pr, move && !was); render(); }
ui.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a, k = cur.solo && (pairOf(cur.solo)?.[0] ?? cur.solo);
  if (a === 'day') showDay(cur.solo ? cur.day : cur.day + 1); if (a === 'back') showDay(cur.day); if (['wake', 'sleep', 'arrive', 'leave'].includes(a)) act(k, a);
  if (b.classList.contains('pl-who')) solo(b.dataset.k);
  if (b.dataset.m) { const m = (MARK[cur.solo] ??= {}); m.mark = m.mark === b.dataset.m ? '' : b.dataset.m; keep(); render(); }
  if (a === 'queue') { const nm = (q) => (isProp(q) ? P3.defs[q].name : by.get(q)?.name ?? q), L_ = Object.entries(MARK).filter(([q, m]) => q !== '*' && (m.mark || m.text)), text = [`${T0} on the layers page`, MARK['*']?.text ? `On the whole layer: ${MARK['*'].text}` : '', MARK['*']?.rim !== undefined ? `Critters' outline at ${MARK['*'].rim} (0 dark, 1 bright)` : '', ...L_.map(([q, m]) => `${nm(q)} (${q}): ${m.mark || 'note'}${m.text ? `, "${m.text}"` : ''}`)].filter(Boolean).join('\n');
    const say = $('.pl-foot span'); if (!L_.length && !MARK['*']?.text && MARK['*']?.rim === undefined) { say.textContent = 'Nothing written yet.'; return; } if (!ALONE) { shell({ queue: text }); return; } if (!window.lavish?.queuePrompt) { say.textContent = 'Open this page in Lavish to send notes.'; return; }
    window.lavish.queuePrompt(text, { tag: 'layers', text, queueKey: 'layers', element: $('.pl-foot'), data: { layer, marks: MARK } }); say.textContent = 'Queued. Press Send in Lavish.'; } });
// the outline's slider: goes with the notes, and is kept like them
const rimIn = $('.pl-rim input'), rimShow = () => { if (!rimIn) return; P3C.rim = MARK['*']?.rim ?? 0; rimIn.value = P3C.rim; for (const b of ui.querySelectorAll('.pl-t')) stale.add(b); }; if (rimIn) rimIn.oninput = () => { (MARK['*'] ??= {}).rim = Number(rimIn.value); keep(); rimShow(); };
$('.pl-note textarea').oninput = (e) => { (MARK[cur.solo] ??= {}).text = e.target.value; keep(); };
$('.pl-foot textarea').value = MARK['*']?.text ?? ''; $('.pl-foot textarea').oninput = (e) => { (MARK['*'] ??= {}).text = e.target.value; keep(); };
const fd = document.querySelector('#full .f-day'); if (fd) fd.onclick = () => { showDay(cur.solo ? cur.day : cur.day + 1); document.querySelector('#full .f-msg').textContent = `Day ${cur.day}`; };
// ---- the look (owner, 2026-12-24: "render the previews here at the same resolution/appearance/pixelation as fullscreen"): the picture and every card are
// drawn by fullscreen's own renderer (paintHi), each drawn pixel as many of the screen's pixels as fullscreen's setting says
const R = window.SP_LAYERS[layer], viewer = sec.querySelector('.viewer'), hi = document.createElement('canvas'), hg = hi.getContext('2d'); hi.className = 'hi'; viewer.append(hi);
const pxOf = () => window.SP_FULL.get(), dprOf = () => window.devicePixelRatio || 1;
function fineSize() { const s = pxOf(), d = dprOf(), room = Math.min(sec.clientWidth, Math.max(480, innerHeight - 270) * (300 / 170)), k = s.px || (room * d) / 300, w = Math.max(300, Math.floor((room * d) / k)); return { w, h: Math.round((170 * w) / 300), css: Math.min(room, (w * k) / d), k }; }
function fit(c, w, h) { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } }
function drawFine(t) { const z = fineSize(), r = R.paintHi(t, z.w, pxOf()); fit(hi, z.w, z.h); hg.imageSmoothingEnabled = false; hg.drawImage(r.canvas, 0, 0, z.w, z.h); if (r.fx) hg.drawImage(r.fx, 0, 0, z.w, z.h);
  const css = z.css + 'px', ch = (z.css * z.h) / z.w + 'px'; if (viewer.style.width !== css || viewer.style.height !== ch) { viewer.style.setProperty('width', css); viewer.style.setProperty('height', ch); } }
// a card: its critter or prop alone in the scene, cut out at the picture's own scale; only what would not fit is drawn smaller
const stale = new Set(ui.querySelectorAll('.pl-t')), near = new Set(), eye = new IntersectionObserver((es) => { for (const e of es) near[e.isIntersecting ? 'add' : 'delete'](e.target); }, { rootMargin: '500px' }); for (const b of stale) eye.observe(b);
function drawCard(b) {
  const id = b.dataset.k, c = b.querySelector('canvas'), s = pxOf(), z = fineSize(), n = Math.max(24, Math.floor((c.clientWidth * dprOf()) / z.k)), m = Math.round(n * 0.8), keepS = { out: S.out, props: S.props }, cur0 = L.cur, d = P3.defs[id], prop = isProp(id);
  const e = { k: id, spot: SOLO, at: 0, ...(pairOf(id) ? { asleep: false } : {}) }, secs = window.SP_SKETCH[id]?.secs, t = L.still?.[id] ?? (secs ? secs / 3 : 2); // a third into its loop, as its picture on the critter page; those named in L.still are out of sight or half out of it then
  const put = () => { S.out = prop ? [] : [{ ...e }]; S.props = prop ? { [P3.soloSeat(L.vid, d).id]: id } : {}; };
  try { put(); R.paintAt(t); const q = S.out[0]?.px, [x0, y0, x1, y1] = q ? [q.x - q.w / 2, q.y - q.h, q.x + q.w / 2, q.y] : P3.boxes[layer][id].box, w = Math.min(z.w, Math.floor(Math.min((n * 300) / ((x1 - x0) * 1.1), (m * 300) / ((y1 - y0) * 1.1))));
    put(); const r = R.paintHi(t, Math.max(300, w), s), f = r.canvas.width / 300, cw = Math.max(n, Math.ceil((x1 - x0) * 1.05 * f), Math.ceil(((y1 - y0) * 1.05 * f) / 0.8)), chh = Math.round(cw * 0.8), at = (v, o, all) => Math.round(Math.min(all - o, Math.max(0, v * f - o / 2)));
    fit(c, cw, chh); c.getContext('2d').drawImage(r.canvas, -at((x0 + x1) / 2, cw, r.canvas.width), -at((y0 + y1) / 2, chh, r.canvas.height)); b.dataset.fine = r.canvas.width + ' ' + n; }
  finally { Object.assign(S, keepS); L.cur = cur0; }
}
let scrolled = -Infinity, cardAt = -Infinity; addEventListener('scroll', () => { scrolled = performance.now(); }, { passive: true, capture: true });
let lastFine = -Infinity, lookKey = '';
function loopFine(ms) { requestAnimationFrame(loopFine); if (window.SP_FULL_ON || document.hidden) return;
  const s = pxOf(), key = [sec.clientWidth, innerHeight, dprOf(), s.px, s.outline].join(); if (key !== lookKey) { lookKey = key; for (const b of ui.querySelectorAll('.pl-t')) stale.add(b); }
  try { const r = viewer.getBoundingClientRect(); if (ms - lastFine >= 1000 / s.fps - 1 && r.bottom > 0 && r.top < innerHeight) { lastFine = ms; drawFine(ms / 1000); }
    else if (ms - cardAt > 40) { const l = [...stale], b = l.find((x) => near.has(x)) ?? (ms - scrolled > 300 ? l[0] : null); if (b) { cardAt = ms; stale.delete(b); drawCard(b); } } } // the cards near the screen first, the rest while nobody scrolls, so that scrolling meets drawn cards
  catch (e) { window.SP_ERRORS.push('fine: ' + e.message); throw e; } }
window.SP_PLAYER = { out, showDay, musician: () => musician(cur.day),  solo, act, S, L, props, all, deal, cur: () => cur, clock, still: (o, pr) => { S.solo = false; S.next = S.back = null; S.hold = true; S.out = o; S.props = pr; } };
addEventListener('message', (e) => { if (e.source !== window.parent || ALONE) return; const m = e.data; if (m?.nullion !== 'hello' && m?.nullion !== 'say') return; if (m.nullion === 'say') { $('.pl-foot span').textContent = m.text; return; } // the tabs keep the day and the notes
  Object.assign(MARK, m.marks ?? {}); rimShow(); $('.pl-foot textarea').value = MARK['*']?.text ?? ''; if (m.day && m.day !== cur.day) showDay(m.day, false); render(); });
S.props = {}; showDay(1, false); render(); rimShow(); shell({ ready: true }); window.SP_FINE = { mask: () => T3.lastPropMask(), drawFine, drawCard, fineSize, stale }; requestAnimationFrame(loopFine);
}
