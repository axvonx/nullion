import { critter } from './view.js';
const { score, flac, wrong, save } = window.DATA, $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const PHONE = matchMedia('(pointer: coarse)').matches, bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;
let ctx, out, cur = null, token = 0; const bufs = {};
// the files are 23 dB louder than the game; on a phone the game plays its critters 9 dB louder
const level = () => 10 ** ((-23 + (PHONE ? 8.94 : 0) + ($('input[name=loud]:checked').value === 'louder' ? (PHONE ? 11 : 18) : 0)) / 20);
const audio = () => { if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = level(); out.connect(ctx.destination); } return ctx; };
const buf = async (k, s) => (bufs[k] ??= await audio().decodeAudioData(bytes(s)));
const cards = $$('.card').map((el) => { const id = el.dataset.id, turns = score[id].turns, draw = critter(id.split('-')[0], $('canvas', el), turns); draw(0); return { el, id, draw, secs: score[id].secs }; });
const place = (c) => { if (!c.src) return 0; const t = ctx.currentTime - (ctx.outputLatency || 0) - c.t0; return Math.max(0, t) % c.secs; };
const label = (c, on) => { c.el.classList.toggle('on', on); $('.play', c.el).setAttribute('aria-pressed', on); $('.play span', c.el).textContent = on ? 'Stop' : 'Play'; };
function stop() { token++; if (!cur) return; const c = cur; cur = null; if (c.src) { const t = ctx.currentTime; c.g.gain.setTargetAtTime(0, t, 0.03); c.src.stop(t + 0.2); c.src = null; } label(c, false); c.draw(0); }
async function play(c) { stop(); const me = ++token; cur = c; label(c, true); say(''); audio();
  try { await ctx.resume(); const b = await buf(c.id, flac[c.id]); if (me !== token) return; c.g = ctx.createGain(); c.g.connect(out); c.src = ctx.createBufferSource(); c.src.buffer = b; c.src.loop = true; c.src.connect(c.g); c.t0 = ctx.currentTime + 0.05; c.src.start(c.t0); }
  catch (e) { if (me === token) { stop(); say('That one could not play: ' + e.message); } } }
const say = (t) => { $('#said').textContent = t; };
(function frame() { if (cur?.src && !document.hidden) cur.draw(place(cur)); requestAnimationFrame(frame); })();
for (const c of cards) for (const b of $$('.play, canvas', c.el)) b.addEventListener('click', () => (cur === c ? stop() : play(c)));
$('#wrong').addEventListener('click', async () => { try { audio(); await ctx.resume(); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = await buf('wrong', wrong); g.gain.value = 1; s.connect(g).connect(ctx.destination); s.start(); } catch (e) { say('That could not play: ' + e.message); } });
$$('input[name=loud]').forEach((i) => i.addEventListener('change', () => { if (out) out.gain.setTargetAtTime(level(), ctx.currentTime, 0.03); }));
if (PHONE) $('input[name=loud][value=louder]').checked = true;
// picks: kept in a file on the Mac, since the page's frame remembers nothing
const url = (p) => `http://${/^[\w.-]+$/.test(location.hostname) && location.hostname ? location.hostname : '127.0.0.1'}:${save.port}/${p}?t=${save.token}`, fields = () => $$('[data-keep]');
const state = () => { const picks = {}; for (const f of fields()) { const v = f.tagName === 'TEXTAREA' ? f.value.trim() : $('input:checked', f)?.value; if (v) picks[f.dataset.keep] = v; } return picks; };
let timer, ready = false; const status = (t, bad) => { $('#saved').textContent = t; $('#saved').classList.toggle('bad', !!bad); };
async function keep() { try { const r = await fetch(url('save'), { method: 'POST', body: JSON.stringify({ at: Date.now(), round: window.DATA.round, picks: state() }) }); if (!r.ok) throw new Error(r.status); status('Saved'); } catch { status('Not saved: use Queue picks', true); } }
const changed = () => { ready = true; count(); clearTimeout(timer); timer = setTimeout(keep, 400); };
const count = () => { const n = cards.filter((c) => state()[c.id]).length; $('#count').textContent = `${n} of 4 picked`; };
document.addEventListener('input', (e) => { if (e.target.closest('[data-keep]')) changed(); });
(async () => { try { const r = await fetch(url('load')); if (!r.ok) throw new Error(r.status); const o = await r.json(); if (o && !ready && o.round === window.DATA.round) for (const f of fields()) { const v = o.picks[f.dataset.keep]; if (!v) continue; if (f.tagName === 'TEXTAREA') f.value = v; else { const i = $$('input', f).find((x) => x.value === v); if (i) i.checked = true; } } } catch { status('Saving is off: use Queue picks', true); } count(); })();
$('#queue').addEventListener('click', () => { const p = state(); if (!Object.keys(p).length) return say('Nothing picked yet.'); const text = 'Musical critters, round ' + window.DATA.round + ':\n' + Object.entries(p).map(([k, v]) => `- ${k}: ${v}`).join('\n'); if (!window.lavish?.queuePrompt) return say('This page is not open in Lavish, so there is nowhere to queue them. They are saved if it says so.'); window.lavish.queuePrompt(text, { tag: 'picks', text: 'Musical critters: picks', queueKey: 'musical-picks' }); say('Queued. Press Send in Lavish.'); });
window.PILOT = { cards, get cur() { return cur; }, place: () => cur && place(cur), level: () => out?.gain.value, state, tap: () => { const a = ctx.createAnalyser(); out.connect(a); return a; } };
