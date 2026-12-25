#!/usr/bin/env python3
"""near.py: writes landauer-near.html, the owner's slider for how near the hole is, from the built layer-landauer.html (the real room, drawn by its own code). Run after build.py."""
import pathlib
F = pathlib.Path(__file__).resolve().parents[4]; s = (F / 'layer-landauer.html').read_text()
add = r'''<style>
body.play-page{padding:0;max-width:none;margin:0;background:#0b0d14;color:#cfd6e6;font:16px/1.5 system-ui,sans-serif}body.play-page>*:not(#near):not(#err){display:none!important}
#near{padding:22px 28px 150px}#near h1{font-size:24px;margin:0 0 14px}#near .pics{display:grid;grid-template-columns:minmax(0,1102fr) minmax(0,390fr);gap:18px;align-items:start;max-width:1520px}#near canvas{width:100%;display:block;image-rendering:pixelated;border-radius:4px;background:#03040a}
#bar{position:fixed;left:0;right:0;bottom:0;background:#121624;border-top:1px solid #2a3146;padding:10px 28px;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;z-index:5}#near label.tick{display:flex;gap:8px;align-items:center;min-height:40px;cursor:pointer}
.sl{display:flex;gap:10px;align-items:center;flex:1 1 380px}.sl[hidden]{display:none}.sl output{min-width:2ch;color:#fff;font-variant-numeric:tabular-nums}.sl .tr{position:relative;flex:1;padding-bottom:18px}.sl input{width:100%;height:34px;margin:0;display:block;accent-color:#ffb000;cursor:pointer}.sl .mk{position:absolute;top:28px;transform:translateX(-50%);font:13px system-ui;color:#ffcf6b;background:none;border:0;padding:0 6px;cursor:pointer;white-space:nowrap}
#note{flex:1 1 220px;background:#0f1320;color:inherit;border:1px solid #2a3146;border-radius:4px;font:inherit;padding:7px 9px}#send{background:#ffb000;color:#14100a;border:0;border-radius:4px;font:600 15px system-ui;padding:10px 14px;cursor:pointer}
@media(max-width:800px){#near{padding:14px 14px 300px}#near .pics{grid-template-columns:1fr}#bar{padding:10px 14px}}</style>
<div id="near"><h1>How near is the black hole?</h1><div class="pics"><canvas id="cw" width="551" height="312"></canvas><canvas id="cp" width="390" height="624"></canvas></div>
<div id="bar"><div class="sl" id="sw"><span>Far</span><div class="tr"><input type="range" min="40" max="78" step="0.5" value="50" aria-label="How near the hole is"><button type="button" class="mk">▲ Recommended</button></div><span>Near</span><output></output></div>
<div class="sl" id="sp" hidden><span>Phone: far</span><div class="tr"><input type="range" min="40" max="78" step="0.5" value="60" aria-label="How near the hole is on the phone"><button type="button" class="mk">▲ Recommended</button></div><span>Near</span><output></output></div>
<label class="tick"><input type="checkbox" id="own"> Set the phone on its own</label><input id="note" placeholder="Note" aria-label="Note"><span id="said" role="status"></span><button type="button" id="send">Queue pick</button></div></div>
<script>{
const $ = (q) => document.querySelector(q), own = $('#own'), said = $('#said'), S = { w: $('#sw'), p: $('#sp') }, val = (k) => Number(S[k].querySelector('input').value), phone = () => (own.checked ? val('p') : val('w'));
for (const e of Object.values(S)) { const i = e.querySelector('input'), m = e.querySelector('.mk'), best = i.value, out = e.querySelector('output'), show = () => { out.textContent = i.value; said.textContent = ''; }; m.style.left = `calc(8px + (100% - 16px) * ${(best - 40) / 38})`; m.onclick = () => { i.value = best; show(); }; i.oninput = show; show(); }
own.onchange = () => { S.p.hidden = !own.checked; said.textContent = ''; };
$('#send').onclick = () => { const wide = val('w'), ph = phone(), note = $('#note').value.trim(), text = `Landauer limit, how near the hole is (40 far, 78 near): ${wide}` + (own.checked ? `, on the phone ${ph}` : ', wide and phone alike') + (note ? `. Note: ${note}` : '');
  if (!window.lavish) { said.textContent = 'Lavish is not connected here: nothing was queued.'; return; } window.lavish.queuePrompt(text, { tag: 'choice', text, element: $('#bar'), queueKey: 'landauer-near', data: { question: 'landauer-near', wide, phone: ph, note } }); said.textContent = 'Queued. Send it from Lavish.'; };
window.SP_FULL_ON = true; const N = (window.NEAR = { frames: [], drawn: null }); let last = 0;
const draw = (ms) => { requestAnimationFrame(draw); if (!window.SP_FINE || document.hidden || ms - last < 30) return; const R = window.SP_LAYERS.landauer, P = window.SP_PLAYER, t = ms / 1000, a = performance.now(); last = ms;
  if (!N.drawn) { const q = P.out(2); P.still(q.o.map((e) => ({ ...e, at: 0 })), q.pr); } P.L.near(val('w'), phone(), true);
  const put = (c, r) => { const g = c.getContext('2d'); if (c.width !== r.canvas.width || c.height !== r.canvas.height) { c.width = r.canvas.width; c.height = r.canvas.height; } g.drawImage(r.canvas, 0, 0); if (r.fx) g.drawImage(r.fx, 0, 0, c.width, c.height); };
  put($('#cw'), R.paintHi(t, 551, { px: 4, outline: 1 })); put($('#cp'), R.paintPhone(t, 390, 624, { outline: 1 })); N.drawn = [val('w'), phone()]; N.frames.push([ms, performance.now() - a]); if (N.frames.length > 400) N.frames.shift(); };
requestAnimationFrame(draw);
}</script>
'''
i = s.rindex('</body>'); s = s[:i] + add + s[i:]
a, b = s.index('<title>'), s.index('</title>'); (F / 'landauer-near.html').write_text(s[:a] + '<title>How near is the black hole?' + s[b:]); print('wrote landauer-near.html')
