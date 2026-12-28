import base64,json
def JS(f):
    s=open(f).read(); assert '</script' not in s; return s
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
old=open('round-1.src.html').read();css=old[old.index('<style>'):old.index('</style>')].replace('@@SILK',b('silkscreen-latin-400-normal.woff2')).replace('@@VT',b('vt323-latin-400-normal.woff2'))
css+='''.stage{margin:16px 0 0;border:3px solid #000;background:#0c0a11;line-height:0;text-align:center}.stage canvas{max-width:100%;max-height:calc(100vh - 300px);max-height:calc(100dvh - 300px);image-rendering:pixelated;user-select:none;-webkit-user-select:none}
.sw{display:flex;flex-wrap:wrap;gap:10px 30px;margin:12px 0 4px}.how{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 30px}.how b{display:block;color:var(--amber);font-weight:400;font-size:24px}.sw .pick legend{color:var(--dim)}section{margin-top:34px}.bar button{white-space:nowrap;flex:none}
@media(max-width:719px){.how{grid-template-columns:minmax(0,1fr)}.stage canvas{max-height:calc(100vh - 250px);max-height:calc(100dvh - 250px)}.sw .pick label{flex:1 1 0}}'''
Q=[('room','In the open Endless house, what should pressing a room do?','The roof always opens the big house at the room you are in.',['Open the big house and glide to that room','Step straight into the room']),
('go','Does the rest get your green light?','That is the big house, and the daily\'s little house as it was. A yes means I write the build plan for the game.',['Yes, go ahead','Not yet, see my note']),
('slots','Should the answers in the panel also be shortcuts?','While the house is open, pressing one glides to the room that answer landed you in. In a long Endless run, that is the quick way around.',['Yes, make them shortcuts','No, only drag']),
('unmet','Should a room show that you missed someone?','Round 1 drew dark shapes. I now think that turns it back into a hunt.',['Nothing: you go in and look','Dark shapes, as in round 1']),
('depth','How far down does the house go?','Skipped layers are open either way.',['To your deepest layer; the next one is not drawn','One layer deeper than you got']),
('mid','Endless already has a settled plan for jumping during a run, from the Esc menu. Should that use the house too?','The house would hang there from the start of the run, and jumped runs stay marked as planned.',['Yes, one house for both','No, only after the run'])]
CR=[('plate','Enamel house number','4028mdk09','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Emailschild_mit_Nummer_25.JPG'),
('porter','A mine, from a book of 1813','PORTER(1813) on Commons','public domain','https://commons.wikimedia.org/wiki/File:PORTER(1813)_p2.203_A_Mine.jpg'),
('litwindow','Cottage window at night, Nuthurst','Acabashi','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Cottage_lit_window_at_night_in_Nuthurst,_West_Sussex_England.jpg'),
('barolo','Lift in the Palacio Barolo','Barcex','CC BY 2.0','https://commons.wikimedia.org/wiki/File:Buenos_Aires_-_Avenida_de_Mayo_-_Palacio_Barolo_-_Ascensor.jpg')]
C=[(k,t,by,l,u,'jpg') for k,t,by,l,u in CR]
T=[('yes','House number','white figures on deep blue, a white line inside the edge, two screws','the same plate, small enough for a wall'),
('partly','Mine cage','the only light is where people are working','one lit cage in a dark shaft; the timber frame and the sign are mine'),
('partly','One window','from the dark you see one whole room, so you know the place','the room you are in, in a brass frame; no lattice, it hid the picture'),
('yes','Lift dial','a half ring above the doors with a single hand','the same, with a red hand so it shows at this size')]
takes=''.join(f'<li><span class="m {m if m!="yes" else ""}">{m}</span> <b>{t}.</b> Seen: {s}. Here: {h}.</li>' for m,t,s,h in T)
rad=lambda n,v,l,ck,x='':f'<label><input type="radio" name="{n}" value="{v}"{" checked" if ck else ""}><span>{l}{x}</span></label>'
qs=''.join(f'<fieldset class="q" data-q="{k}"><legend>{i}. {t}</legend><p>{w}</p>'+''.join(rad('q-'+k,o,o,j==(k=='go'),' <i>recommended</i>' if j==0 and k!='go' else '') for j,o in enumerate(os))+'</fieldset>' for i,(k,t,w,os) in enumerate(Q,2))
refs=''.join(f'<figure><img loading="lazy" src="refs/{k}.{e}" alt=""><figcaption><a href="{u}">{t}</a>, {by}, {l}</figcaption></figure>' for k,t,by,l,u,e in C)
css+='''.runs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:14px;align-items:end}.runs canvas{width:100%;max-width:216px;image-rendering:pixelated;display:block;margin:0 auto}.runs figure{background:#131118;border:2px solid #000;padding:14px 6px 8px;text-align:center}.th{display:flex;flex-wrap:wrap;gap:10px}.th figure{width:120px}.th canvas{width:120px;image-rendering:pixelated;border:2px solid var(--rule);display:block}.th .on canvas{border-color:var(--amber)}
@media(max-width:719px){.runs{grid-template-columns:repeat(2,minmax(0,1fr))}.th figure{width:calc(33% - 7px)}.th canvas{width:100%}}'''
I=[('plate','House number','An enamel number plate: the layer you are on, of 33.'),('shaft','Mine cage','A lamp-lit cage in the shaft. Higher or lower says how deep.'),('window','One window','A picture of the room you are in, with the number under it.'),('dial','Lift dial','The hand sweeps from the top layer to the last.')]
ideas=''.join(f'<label class="idea"><input type="radio" name="idea" value="{k}"{" checked" if k=="shaft" else ""}><canvas data-idea="{k}" width="240" height="172"></canvas><span><b>{t}</b>{" <i>my pick</i>" if k=="shaft" else ""}<br>{w}</span></label>' for k,t,w in I)
css+='''.ideas{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:16px 0 0}.idea{display:flex;flex-direction:column;background:#131118;border:3px solid #000;padding:10px;cursor:pointer;line-height:1.25}.idea:has(input:checked){border-color:var(--amber)}.idea:has(input:focus-visible){outline:2px solid #ebe6d6}.idea input{position:absolute;opacity:0;pointer-events:none}.idea canvas{width:240px;max-width:100%;image-rendering:pixelated;margin:0 auto 6px;display:block}.idea b{color:var(--amber);font-weight:400;font-size:22px}.idea i{color:var(--dim)}.idea>span{padding:0 8px 6px!important}
@media(max-width:719px){.ideas{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.idea{padding:6px}}'''
css+='.runs.three{grid-template-columns:repeat(3,minmax(0,1fr))}.runs.three canvas{max-width:180px}'
page=f'''<!doctype html><html lang="en" data-lavish-annotate="on"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>The Endless house: four ideas</title>{css}</style></head><body><div id="err" hidden></div><main>
<h1>The Endless house: four ideas</h1>
<p>At rest it says how far down you are. Hover it and it grows into a house you can scroll. On a phone, tap it first.</p>
<fieldset class="ideas q" data-q="idea" style="border:0;padding:0"><legend>1. Which one should hang there?</legend>{ideas}</fieldset>
<div class="stage"><canvas></canvas></div>
<div class="sw"><fieldset class="pick"><legend>After</legend>{rad('run','endless','a deep Endless run',True)}{rad('run','daily','a daily',False)}</fieldset></div>
<section><p style="color:var(--dim)">All four open into the same house. The run is made up and stops at layer 22 of 33. The daily's house keeps a window per layer.</p>
<details><summary>Where it comes from</summary><div class="refs">{refs}</div><ul class="takes">{takes}</ul></details></section>
<section class="qs"><h2>Your call</h2>{qs}<textarea id="note" rows="3" placeholder="Anything else" aria-label="Anything else"></textarea></section>
</main><div class="bar"><span id="st" role="status"></span><button type="button" id="go">Queue picks</button></div>
<script type="text/plain" id="js-stage">{JS("entrance.js")}</script><script type="text/plain" id="js-endless">{JS("endless.js")}</script><script>const LAYERS={json.dumps(json.load(open('layers.json')),ensure_ascii=False)},TINT={open('tint.json').read()}</script><script>{JS("house.js")}</script><script>
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],fail=(e)=>{{const b=$('#err');b.hidden=false;b.textContent='This page broke: '+(e?.message??e)}};addEventListener('error',(e)=>e.message&&fail(e.message));addEventListener('unhandledrejection',(e)=>fail(e.reason));
const val=(n)=>$(`input[name="${{n}}"]:checked`).value,NAME=(v)=>$(`.idea:has(input[value=${{v}}]) b`).textContent,state=(q)=>{{$('#st').textContent=q??NAME(val('idea'))+', and '+($$('.q').length-1)+' answers'}};
// drafts live in window.name: Lavish's frame has no storage
if(window.name.startsWith('eh:')){{const d=JSON.parse(window.name.slice(3));for(const f of $$('main input'))if(d[f.name]!==undefined)f.checked=f.value===d[f.name];$('#note').value=d.note??''}}
const save=(e)=>{{const d={{note:$('#note').value}};for(const f of $$('main input:checked'))d[f.name]=f.value;window.name='eh:'+JSON.stringify(d);state();if(e?.type==='change'){{if(e.target.name==='run'&&window.OK)STAGE.setRun(e.target.value).catch(fail);if(e.target.name==='idea'&&window.OK){{const r=$('input[name=run][value=endless]');STAGE.setIdea(e.target.value);if(!r.checked){{r.checked=true;STAGE.setRun('endless').catch(fail)}}}}}}}};
addEventListener('input',save);addEventListener('change',save);state();
$('#go').onclick=()=>{{const L=['The Endless house:'];for(const f of $$('.q'))L.push('- '+$('legend',f).textContent.replace(/^\\d+\\. /,'')+' '+(f.dataset.q==='idea'?NAME(val('idea')):val('q-'+f.dataset.q)));const o=$('#note').value.trim();if(o)L.push('- Note: '+o);if(!window.lavish?.queuePrompt)return state('Open this page in Lavish to queue');window.lavish.queuePrompt(L.join('\\n'),{{tag:'way-in',text:'The cutaway: answers',queueKey:'way-in'}});state('Queued. Now press Send.')}};
// a frame can still be 0 wide while it loads, and the stage picks phone or desktop by width
const gallery=(s)=>{{const ids=LAYERS.slice(0,22).map((l)=>l[0]),st={{ids,N:22,at:21,stills:s.stills,here:()=>21}};for(const c of $$('canvas[data-idea]')){{const h=new EndlessHouse(st,c.dataset.idea),g=c.getContext('2d');h.step(0.01);h.paint(false,undefined,true);for(let y=0;y<26;y+=2)for(const x of[90,150]){{g.fillStyle=y%8===2?'#4a4458':'#a89fb6';g.fillRect(x-2,y,4,2)}}g.drawImage(h.c,0,12)}}}};
(async()=>{{while(!innerWidth||document.readyState!=='complete')await new Promise((r)=>setTimeout(r,30));await new Promise((r)=>requestAnimationFrame(()=>requestAnimationFrame(r)));for(const id of['js-stage','js-endless']){{const s=document.createElement('script');s.textContent=$('#'+id).textContent;document.body.append(s)}};await document.fonts.load('8px Silkscreen');const s=new Stage($('.stage'),val('idea'));await s.load();if(val('run')!=='daily')await s.setRun(val('run'));STAGE=s;await Promise.all(LAYERS.slice(0,22).map((l)=>l[0]).filter((i)=>!s.stills[i]).map(async(i)=>{{s.stills[i]=await pic(`stills/${{i}}-${{FR}}.webp`)}}));gallery(s);window.OK=1}})().catch(fail);
</script></body></html>'''
open('index.html','w').write(page)
