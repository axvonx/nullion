import base64,json
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
old=open('round-1.src.html').read();css=old[old.index('<style>'):old.index('</style>')].replace('@@SILK',b('silkscreen-latin-400-normal.woff2')).replace('@@VT',b('vt323-latin-400-normal.woff2'))
css+='''.stage{margin:16px 0 0;border:3px solid #000;background:#0c0a11;line-height:0;text-align:center}.stage canvas{max-width:100%;max-height:calc(100vh - 300px);max-height:calc(100dvh - 300px);image-rendering:pixelated;user-select:none;-webkit-user-select:none}
.sw{display:flex;flex-wrap:wrap;gap:10px 30px;margin:12px 0 4px}.how{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 30px}.how b{display:block;color:var(--amber);font-weight:400;font-size:24px}.sw .pick legend{color:var(--dim)}section{margin-top:34px}.bar button{white-space:nowrap;flex:none}
@media(max-width:719px){.how{grid-template-columns:minmax(0,1fr)}.stage canvas{max-height:calc(100vh - 250px);max-height:calc(100dvh - 250px)}.sw .pick label{flex:1 1 0}}'''
HANG=[('house','Little house','my pick'),('cord','Pull cord',''),('tab','Tab','')]
Q=[('slots','Should the answers in the panel also be shortcuts?','While the house is open, pressing one glides to the room that answer landed you in. In a long Endless run, that is the quick way around.',['Yes, make them shortcuts','No, only drag']),
('unmet','Should a room show that you missed someone?','Round 1 drew dark shapes. I now think that turns it back into a hunt.',['Nothing: you go in and look','Dark shapes, as in round 1']),
('depth','How far down does the house go?','Skipped layers are open either way.',['To your deepest layer; the next one is not drawn','One layer deeper than you got']),
('mid','Endless already has a settled plan for jumping during a run, from the Esc menu. Should that use the house too?','The house would hang there from the start of the run, and jumped runs stay marked as planned.',['Yes, one house for both','No, only after the run'])]
C=[('sign','Hanging sign, Tirol','Mateus2019','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:AUT_%E2%80%94_Tirol_%E2%80%94_Bezirk_Kitzb%C3%BChel_%E2%80%94_..._(%E2%80%9Cbrixental_brixen.kirchberg.westendorf.%E2%80%9D)_2023-09-27_Mattes.jpg','jpg'),
('cuckoo','Cuckoo clocks, Titisee','Rudolph.A.furtado','public domain','https://commons.wikimedia.org/wiki/File:%27Drubba_Clock_factory_%27_in_Titisee_in_Germany..jpg','jpg')]
rad=lambda n,v,l,ck,x='':f'<label><input type="radio" name="{n}" value="{v}"{" checked" if ck else ""}><span>{l}{x}</span></label>'
qs=''.join(f'<fieldset class="q" data-q="{k}"><legend>{i}. {t}</legend><p>{w}</p>'+''.join(rad('q-'+k,o,o,j==0,' <i>recommended</i>' if j==0 else '') for j,o in enumerate(os))+'</fieldset>' for i,(k,t,w,os) in enumerate(Q,2))
refs=''.join(f'<figure><img loading="lazy" src="refs/{k}.{e}" alt=""><figcaption><a href="{u}">{t}</a>, {by}, {l}</figcaption></figure>' for k,t,by,l,u,e in C)
page=f'''<!doctype html><html lang="en" data-lavish-annotate="on"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>The cutaway: the way in</title>{css}</style></head><body><div id="err" hidden></div><main>
<h1>The cutaway: the way in</h1>
<p>Something hangs from the panel at the top, and pressing it opens your stack. The day is over here: press the little house.</p>
<div class="stage"><canvas></canvas></div>
<div class="sw"><fieldset class="pick"><legend>1. What hangs there</legend>{''.join(rad('hang',k,n,i==0,f' <i style="font-style:normal;color:var(--ok)">{x}</i>' if x else '') for i,(k,n,x) in enumerate(HANG))}</fieldset>
<fieldset class="pick"><legend>After</legend>{rad('run','daily','a daily',True)}{rad('run','endless','a deep Endless run',False)}</fieldset></div>
<section><h2>How it works</h2><ul class="how">
<li><b>It arrives when the run ends</b>It drops from the panel and swings once. During a daily there is nothing there. The card moves down to make room; on a phone it covers the panel today.</li>
<li><b>One thing opens and closes it</b>Press it and you step back out of the room. Press it again and you are back where you stood. “Show” brings the end card back from anywhere.</li>
<li><b>You wander</b>Drag or scroll through the house and press any room to step in. Your cursor marks the room you were last in. Nothing is counted.</li>
<li><b>You could hear your way around</b>The room nearest the middle would play softly, and stepping in brings it up to full. So a layer you like for its sound is one you can find by ear. There is no sound here yet.</li></ul></section>
<section><p><b class="no">Why the little house.</b> It is the cutaway itself, small: one window for each layer, with yours blinking, so no two runs hang the same house. I hoped it would explain itself, but a fresh pair of eyes took it for an ornament. So a plank below it says “Look around” until you use it. The words are a placeholder.</p>
<p style="color:var(--dim)">The panel, card and rooms are the real game's. The runs are made up, the Endless panel is redrawn, and Endless's own end card isn't shown. Rooms move only when you stand in one, and Endless's extra rooms are stills.</p>
<details><summary>Where it comes from</summary><div class="refs">{refs}</div><ul class="takes"><li><span class="m">yes</span> <b>Hung on two short chains.</b> Seen: the sign hangs from both ends, so it swings but stays readable. Here: two chains under the panel.</li><li><span class="m">yes</span> <b>A house small enough to hang.</b> Seen: the clocks are whole houses with a steep roof, and what you pull hangs below. Here: the same roof on the small house and the big one.</li></ul></details></section>
<section class="qs"><h2>Still open</h2>{qs}<textarea id="note" rows="3" placeholder="Anything else" aria-label="Anything else"></textarea></section>
</main><div class="bar"><span id="st" role="status"></span><button type="button" id="go">Queue picks</button></div>
<script>const LAYERS={json.dumps(json.load(open('layers.json')),ensure_ascii=False)},TINT={open('tint.json').read()}</script><script>
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],fail=(e)=>{{const b=$('#err');b.hidden=false;b.textContent='This page broke: '+(e?.message??e)}};addEventListener('error',(e)=>e.message&&fail(e.message));addEventListener('unhandledrejection',(e)=>fail(e.reason));
const val=(n)=>$(`input[name="${{n}}"]:checked`).value,NAMES={{house:'Little house',cord:'Pull cord',tab:'Tab'}},state=(q)=>{{$('#st').textContent=q??NAMES[val('hang')]+', and '+$$('.q').length+' answers below'}};
// drafts live in window.name: Lavish's frame has no storage
if(window.name.startsWith('way-in:')){{const d=JSON.parse(window.name.slice(7));for(const f of $$('main input'))if(d[f.name]!==undefined)f.checked=f.value===d[f.name];$('#note').value=d.note??''}}
const save=(e)=>{{const d={{note:$('#note').value}};for(const f of $$('main input:checked'))d[f.name]=f.value;window.name='way-in:'+JSON.stringify(d);state();if(e?.type==='change'){{if(e.target.name==='hang')window.OK&&STAGE.setHang(e.target.value);if(e.target.name==='run'&&window.OK)STAGE.setRun(e.target.value).catch(fail)}}}};
addEventListener('input',save);addEventListener('change',save);state();
$('#go').onclick=()=>{{const L=['The way into the cutaway:','- What hangs there: '+NAMES[val('hang')]];for(const f of $$('.q'))L.push('- '+$('legend',f).textContent.replace(/^\\d+\\. /,'')+' '+val('q-'+f.dataset.q));const o=$('#note').value.trim();if(o)L.push('- Note: '+o);if(!window.lavish?.queuePrompt)return state('Open this page in Lavish to queue');window.lavish.queuePrompt(L.join('\\n'),{{tag:'way-in',text:'The way in: picks',queueKey:'way-in'}});state('Queued. Now press Send.')}};
// a frame can still be 0 wide while it loads, and the stage picks phone or desktop by width
(async()=>{{while(!innerWidth||document.readyState!=='complete')await new Promise((r)=>setTimeout(r,30));await new Promise((r)=>requestAnimationFrame(()=>requestAnimationFrame(r)));await new Promise((ok,no)=>{{const s=document.createElement('script');s.src='entrance.js';s.onload=ok;s.onerror=()=>no(new Error('entrance.js did not load'));document.body.append(s)}});await document.fonts.load('8px Silkscreen');const s=new Stage($('.stage'));s.hang=val('hang');await s.load();if(val('run')!=='daily')await s.setRun(val('run'));STAGE=s;window.OK=1}})().catch(fail);
</script></body></html>'''
open('index.html','w').write(page)
