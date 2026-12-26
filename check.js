// Drives the real build in a frame of a given size and measures it. ?size=390x660,390x800 &gl=1 &stop=grid|card|page|search|new|sealed|rarity|finder|endcard &found=1 &scale=1 &perf=1
const Q = new URLSearchParams(location.search), out = document.getElementById('out'), hold = document.getElementById('hold');
const lines = []; const say = (s) => { lines.push(s); out.textContent = lines.join('\n'); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (f, ms = 30000) => { const t = performance.now(); for (;;) { const v = f(); if (v) return v; if (performance.now() - t > ms) return null; await new Promise((r) => setTimeout(r, 4)); } };
const seed = async (found) => { for (const k of Object.keys(localStorage)) if (k.startsWith('nullion.')) localStorage.removeItem(k); localStorage.setItem('nullion.intro.seen', '{"on":true}'); if (found) localStorage.setItem('nullion.manual.v2', await (await fetch('save.json')).text()); };
let w, d;
const $ = (s) => d.querySelector(s), $$ = (s) => [...d.querySelectorAll(s)];
const shown = (e) => { if (!e || e.closest('[hidden]')) return false; const r = e.getBoundingClientRect(), c = w.getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; };
const key = (k, on, more = {}) => (on ?? d.activeElement ?? d.body).dispatchEvent(new w.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...more }));
const type = (words, into) => { into.focus(); into.value = words; into.dispatchEvent(new w.Event('input', { bubbles: true })); };
const name = (e) => `${e.tagName.toLowerCase()}.${String(e.className).split(' ').join('.')}`.slice(0, 60);
/** What is wrong with what is on show now. */
function audit(where) {
  const bad = [], root = d.documentElement, zoom = parseFloat(w.getComputedStyle(root).zoom || w.getComputedStyle(d.body).zoom) || 1;
  if (root.scrollWidth > root.clientWidth + 1) bad.push(`the page scrolls sideways ${root.scrollWidth}>${root.clientWidth}`);
  const top = shown($('.mn-finder')) ? $('.mn-finder') : $('.mn:not(.mn-finder)');
  for (const e of [top, ...top.querySelectorAll('*')]) {
    if (!shown(e) || e.closest('svg')) continue;
    const c = w.getComputedStyle(e);
    if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && /auto|scroll/.test(c.overflowX + c.overflowY)) bad.push(`${name(e)} scrolls sideways ${e.scrollWidth}>${e.clientWidth}`);
    const r = e.getBoundingClientRect();
    if (e.matches('button:not(:disabled), input, [role=slider], [role=option]') && !e.closest('[aria-disabled=true]')) {
      if (Math.min(r.width, r.height) < 43.5) bad.push(`${name(e)} "${e.textContent.slice(0, 20)}" is ${r.width.toFixed(0)}x${r.height.toFixed(0)}`);
      if (r.right > w.innerWidth + 1 || r.left < -1) bad.push(`${name(e)} stands out of the screen: ${r.left.toFixed(0)}..${r.right.toFixed(0)}`);
    }
    if (/gradient|url/.test(c.backgroundImage) && !/auto|scroll|hidden|clip/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 6 && [...e.children].some((k) => w.getComputedStyle(k).position === 'static' && k.getBoundingClientRect().bottom > r.bottom + 2)) bad.push(`${name(e)} "${e.textContent.slice(0, 24)}" runs out of its box`);
    if (!e.children.length && e.textContent.trim() && e.scrollWidth > e.clientWidth + 2 && c.display !== 'inline' && /hidden|clip/.test(c.overflowX)) bad.push(`${name(e)} "${e.textContent.slice(0, 24)}" is cut`);
  }
  // Targets that lie over one another, by what a finger would hit in their middle.
  for (const e of top.querySelectorAll('button, input, [role=slider]')) {
    if (!shown(e) || (e.matches('.mn-strip') && shown($('.mn-card')))) continue; const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
    if (x < 0 || y < 0 || x > w.innerWidth || y > w.innerHeight) continue;
    const at = d.elementFromPoint(x, y); if (at && at !== e && !e.contains(at)) { const s = e.closest('.mn-grid, .mn-hits, .mn-card, .mn-page, .mn-leaf'); const b = s?.getBoundingClientRect(); if (!b || (y > b.top && y < b.bottom && !at.closest('.mn-card, .mn-back, .mn-drawer-head, .mn-strip'))) bad.push(`${name(e)} "${e.textContent.slice(0, 16)}" lies under ${name(at)}`); }
  }
  say(`  ${bad.length ? '✗' : '✓'} ${where}${bad.length ? '\n      ' + [...new Set(bad)].slice(0, 8).join('\n      ') : ''}`);
}
async function frame(size, gl, found) {
  const [W, H] = size.split('x').map(Number); if (!Q.get('views')) hold.replaceChildren(); await seed(found);
  const f = document.createElement('iframe'), scale = Number(Q.get('scale') ?? 1); f.width = W; f.height = H; f.style.transform = `scale(${scale})`; f.setAttribute('aria-hidden', 'true'); const b = document.createElement('div'); b.style.cssText = `flex:none;overflow:hidden;width:${W * scale}px;height:${H * scale}px`; b.append(f); f.src = `play/test-${gl ? 'gl' : 'nogl'}.html`; hold.append(b);
  await new Promise((r) => (f.onload = r)); w = f.contentWindow; d = w.document; return f;
}
const book = () => $('.hud-book');
async function run(size, gl, stop) {
  const found = Q.get('found') !== '0'; say(`${size} webgl ${gl ? 'on' : 'off'}`);
  const f = await frame(size, gl, found), at = (s) => stop === s;
  if (!(await until(() => $('.title-start') && shown($('.title-start')) && !$('.loading:not([hidden])'), 45000))) say('  ✗ the title did not come');
  await wait(600);
  { const r = book().getBoundingClientRect(), hit = [0.25, 0.5, 0.75].map((x) => [0.3, 0.6].map((y) => book().contains(d.elementFromPoint(r.x + r.width * x, r.y + r.height * y)))).flat(); say(`  ${hit.every(Boolean) ? '✓' : '✗'} the book button takes a tap at ${hit.filter(Boolean).length} of ${hit.length} points`); }
  if (at('title')) return;
  let t = performance.now(); book().click(); if (!(await until(() => $('.mn-it, .mn-sealed'), 15000))) say('  ✗ no drawer'); say(`    opened in ${(performance.now() - t).toFixed(0)} ms, files and all`);
  await d.fonts.ready; await wait(500); audit('drawer'); if (at('first')) return;
  if (found) { const wheel = $('.mn-wheel'); wheel.focus(); for (let i = 0; i < 10; i++) key('ArrowDown', wheel); await until(() => $('.mn-drawer-name')?.textContent === 'Kernel', 5000); await wait(700); say(`    the wheel came to ${$('.mn-drawer-name').textContent}`); audit('drawer, by the wheel'); if (at('grid')) return; }
  if (found) {
    const it = $$('.mn-it:not(.is-unfound)').filter((x) => !x.querySelector('.is-drawn, .hud-book-svg'))[5]; t = performance.now(); it.click();
    const still = await until(() => { const i = $('.mn-card .mn-live img'); return i && i.complete && i.naturalWidth; }, 5000), ts = performance.now() - t, live = await until(() => shown($('.mn-card .mn-live canvas')), gl ? 15000 : 1500), tl = performance.now() - t;
    say(`    card: still ${still ? ts.toFixed(0) + ' ms' : '✗ none'}; ${live ? `alive ${tl.toFixed(0)} ms, first fetch and all` : 'no live model' + (gl ? ' ✗' : ', as it should')}`);
    if (gl && !live) say(`    said: ${w.__log.slice(0, 4).join(' | ')}; canvas ${$('.mn-card .mn-live canvas')?.hidden}`); await wait(500); audit('lifted card'); if (at('card')) return;
    if (live) { key('ArrowRight', $('.mn-card')); await wait(100); t = performance.now(); key('ArrowRight', $('.mn-card')); await until(() => { const i = $('.mn-card .mn-live img'); return i?.complete && i.naturalWidth; }, 5000); const a = performance.now() - t; await until(() => shown($('.mn-card .mn-live canvas')), 8000); say(`    next card, pack here: still ${a.toFixed(0)} ms, alive ${(performance.now() - t).toFixed(0)} ms`); }
    $('.mn-card-open').click(); await wait(900); audit('page'); if (at('page')) return; if (at('pagefoot')) { ($('.mn-words').scrollHeight > $('.mn-words').clientHeight + 2 ? $('.mn-words') : $('.mn-page')).scrollTop = 9999; return; }
    $('.mn-back').click(); await wait(300); $('.mn-card-back')?.click(); await wait(200);
  }
  const line = $('.mn-line input'); type(found ? 'uefi' : 'firmware', line); await wait(500); audit('search'); if (at('search')) return;
  if (at('keyboard') || !stop) { const H = f.height; f.height = H - 320; await wait(500); const hit = $('.mn-hit'); if (Number(H) > 500) { const r = hit?.getBoundingClientRect(); say(`  ${r && r.bottom <= w.innerHeight && r.height >= 44 ? '✓' : '✗'} with a 320 px keyboard the first result is ${r ? `at ${r.top.toFixed(0)}..${r.bottom.toFixed(0)} of ${w.innerHeight}` : 'missing'}; keyboard seen: ${d.documentElement.classList.contains('kb-open')}`); } if (at('keyboard')) return; f.height = H; await wait(300); }
  type('zzzzqq', line); await wait(200); audit('nothing found'); type('', line); await wait(200);
  if ($('.mn-fresh') && shown($('.mn-fresh'))) { $('.mn-fresh').click(); await wait(400); audit('new'); if (at('new')) return; $('.mn-fresh').click(); }
  const [, , rar] = $$('.mn-filing button'); rar.click(); await wait(600); audit('by rarity'); if (at('rarity')) return;
  $$('.mn-filing button')[0].click(); await wait(200); key('End', $('.mn-wheel')); await until(() => /sealed/i.test($('.mn-grid').textContent) || $('.mn-sealed'), 4000); await wait(900); audit(`sealed drawer (${$('.mn-drawer-name').textContent})`); if (at('sealed')) return;
  $('.mn-close').click(); await wait(300); key('/', d.body); await until(() => shown($('.mn-finder')), 2000); type('golem', $('.mn-finder input')); await until(() => $('.mn-finder .mn-hit'), 6000); await wait(400); audit('finder'); if (at('finder')) return; key('Escape', $('.mn-finder input'));
  say(`  ${w.__log.length ? '✗' : '✓'} console: ${w.__log.length ? [...new Set(w.__log)].slice(0, 6).join('\n      ') : 'no errors or warnings'}`);
}
async function perf(size) {
  say(`${size} timings`); await frame(size, true, true); await until(() => shown($('.title-start')), 45000); await wait(1500);
  const fps = async (what, ms = 6000) => { const ts = []; let on = true; const go = (t) => { ts.push(t); if (on) w.requestAnimationFrame.call(w, go); }; w.requestAnimationFrame(go); await wait(ms); on = false; const g = ts.slice(1).map((x, i) => x - ts[i]).sort((a, b) => a - b); say(`  ${what}: ${g.length} frames, avg ${(g.reduce((a, b) => a + b, 0) / g.length).toFixed(1)} ms, p95 ${g[Math.floor(g.length * 0.95)].toFixed(1)}, worst ${g.at(-1).toFixed(1)}`); };
  $('.title-start').click(); await until(() => shown($('#guess')) && !$('#guess').disabled, 30000); await wait(2500); await fps('a prompt, manual closed');
  if (Q.get('manual') === '0') return;
  book().click(); await until(() => $('.mn-it'), 15000); await wait(1500); const b = { ...w.__raf }; await fps('a prompt, manual open and still'); say(`    frames the manual asked for meanwhile: ${JSON.stringify(Object.fromEntries(Object.entries(w.__raf).filter(([k]) => k !== 'game').map(([k, v]) => [k, v - (b[k] ?? 0)])))}`);
  $$('.mn-it:not(.is-unfound)').filter((x) => !x.querySelector('.is-drawn, .hud-book-svg'))[3].click(); await until(() => shown($('.mn-card .mn-live canvas')), 15000); await wait(500); await fps('a prompt, a card up with its creature alive');
}
(async () => { try { { const g = document.createElement('canvas').getContext('webgl2'), x = g?.getExtension('WEBGL_debug_renderer_info'); say(`this browser's webgl2: ${g ? g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) : 'none'}`); } for (const s of (Q.get('size') ?? '390x660,390x800,844x390,1280x800,2560x1440').split(',')) if (Q.get('perf')) await perf(s); else if (Q.get('views')) for (const v of Q.get('views').split(',')) await run(s, Q.get('gl') !== '0', v); else await run(s, Q.get('gl') !== '0', Q.get('stop')); say('DONE'); } catch (e) { say(`✗ the check broke: ${e.stack}`); } })();
