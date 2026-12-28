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
CR=[('allingham','By the cottage gate','Helen Allingham','public domain','https://commons.wikimedia.org/wiki/File:%27By_the_cottage_gate%27,_watercolor_painting_by_Helen_Allingham.jpg'),
('corrany','Hut at Corrany, Isle of Man','Geograph, on Commons','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Corrany_-_Isle_of_Man_-_geograph.org.uk_-_31763.jpg'),
('clayroof','Old clay roof','Øyvind Holmstad','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:16-04-24_taktegl_PermaLiv.jpg'),
('gogh','Cottages','Vincent van Gogh','public domain','https://commons.wikimedia.org/wiki/File:Gogh,_Vincent_van_-_Cottages.jpg'),
('sauna','A sauna in Vahto','Flickr, on Commons','CC BY 2.0','https://commons.wikimedia.org/wiki/File:A_sauna_in_Vahto,_Finland.jpg'),
('dursley','Stone chimney, Dursley','Geograph, on Commons','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Cottage_with_external_stone_chimney,_Dursley_-_geograph.org.uk_-_5878340.jpg')]
C=[(k,t,by,l,u,'jpg') for k,t,by,l,u in CR]
T=[('yes','Allingham','the roof has no ruled line, and its red drifts from tile to tile','wobbling edges and patches of colour'),
('yes','Corrany hut','every tile a different red','each tile its own tone and a little out of line'),
('yes','Clay roof','round lips, dark gaps, pale lichen','the same on the clay roof'),
('yes','Van Gogh','straw drawn as strokes running down the slope','the thatch'),
('partly','Sauna','smoke as wide as the roof, lit from one side','a thick plume that leans away; it does not sink over the roof as in the photo'),
('partly','Dursley chimney','far wider at the foot','a slight taper, to stay close to the little house')]
takes=''.join(f'<li><span class="m {m if m!="yes" else ""}">{m}</span> <b>{t}.</b> Seen: {s}. Here: {h}.</li>' for m,t,s,h in T)
rad=lambda n,v,l,ck,x='':f'<label><input type="radio" name="{n}" value="{v}"{" checked" if ck else ""}><span>{l}{x}</span></label>'
qs=''.join(f'<fieldset class="q" data-q="{k}"><legend>{i}. {t}</legend><p>{w}</p>'+''.join(rad('q-'+k,o,o,j==(k=='go'),' <i>recommended</i>' if j==0 and k!='go' else '') for j,o in enumerate(os))+'</fieldset>' for i,(k,t,w,os) in enumerate(Q,2))
refs=''.join(f'<figure><img loading="lazy" src="refs/{k}.{e}" alt=""><figcaption><a href="{u}">{t}</a>, {by}, {l}</figcaption></figure>' for k,t,by,l,u,e in C)
css+='''.runs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:14px;align-items:end}.runs canvas{width:100%;max-width:216px;image-rendering:pixelated;display:block;margin:0 auto}.runs figure{background:#131118;border:2px solid #000;padding:14px 6px 8px;text-align:center}.th{display:flex;flex-wrap:wrap;gap:10px}.th figure{width:120px}.th canvas{width:120px;image-rendering:pixelated;border:2px solid var(--rule);display:block}.th .on canvas{border-color:var(--amber)}
@media(max-width:719px){.runs{grid-template-columns:repeat(2,minmax(0,1fr))}.th figure{width:calc(33% - 7px)}.th canvas{width:100%}}'''
I=[('clay','Old clay','The little house\'s own tiles.'),('shake','Mossy shakes','Split wood, half taken over by moss.'),('thatch','Thatch','Straw, with a shaggy edge.')]
ideas=''.join(f'<label class="idea"><input type="radio" name="roof" value="{k}"{" checked" if k=="clay" else ""}><canvas data-roof="{k}" width="320" height="200"></canvas><span><b>{t}</b>{" <i>my pick</i>" if k=="clay" else ""}<br>{w}</span></label>' for k,t,w in I)
css+='''.ideas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0 0}.idea{display:flex;flex-direction:column;background:#131118;border:3px solid #000;padding:10px;cursor:pointer;line-height:1.25}.idea:has(input:checked){border-color:var(--amber)}.idea:has(input:focus-visible){outline:2px solid #ebe6d6}.idea input{position:absolute;opacity:0;pointer-events:none}.idea canvas{width:100%;image-rendering:pixelated;margin:0 auto 6px;display:block}.idea b{color:var(--amber);font-weight:400;font-size:22px}.idea i{color:var(--dim)}.idea>span{padding:0 8px 6px!important}
@media(max-width:719px){.ideas{gap:6px}.idea{padding:4px}.idea>span{padding:0 3px 4px!important;font-size:17px}.idea b{font-size:19px}}.four{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0}.four canvas{width:100%;image-rendering:pixelated;display:block}@media(max-width:719px){.four{grid-template-columns:repeat(2,minmax(0,1fr))}}'''
css+='.runs.three{grid-template-columns:repeat(3,minmax(0,1fr))}.runs.three canvas{max-width:180px}'
page=f'''<!doctype html><html lang="en" data-lavish-annotate="on"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>The big house, close up</title>{css}</style></head><body><div id="err" hidden></div><main>
<h1>The big house, close up</h1>
<fieldset class="ideas q" data-q="roof" style="border:0;padding:0"><legend>1. Which roof?</legend>{ideas}</fieldset>
<div class="stage"><canvas></canvas></div>
<div class="sw"><fieldset class="pick"><legend>After</legend>{rad('run','daily','a daily',True)}{rad('run','endless','a deep Endless run',False)}</fieldset></div>
<section><p style="color:var(--dim)">Drag up and down. Press the little house to go out and in again. Endless hangs One window, as you picked.</p>
<details><summary>Where it comes from</summary><div class="refs">{refs}</div><ul class="takes">{takes}</ul></details>
<details id="passes"><summary>How it is built up</summary><div class="four">{"".join(f'<figure><canvas data-pass="{i}" width="320" height="200"></canvas><figcaption>{t}</figcaption></figure>' for i,t in enumerate(["Shapes","Light","Texture","The rooms' finish"],1))}</div></details></section>
<section class="qs"><h2>Your call</h2>{qs}<textarea id="note" rows="3" placeholder="Anything else" aria-label="Anything else"></textarea></section>
</main><div class="bar"><span id="st" role="status"></span><button type="button" id="go">Queue picks</button></div>
<script type="text/plain" id="js-stage">{JS("entrance.js")}</script><script type="text/plain" id="js-endless">{JS("endless.js")}</script><script>const LAYERS={json.dumps(json.load(open('layers.json')),ensure_ascii=False)},TINT={open('tint.json').read()}</script><script>{JS("house.js")}</script><script type="text/plain" id="js-cottage">{JS("cottage.js")}</script><script>
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],fail=(e)=>{{const b=$('#err');b.hidden=false;b.textContent='This page broke: '+(e?.message??e)}};addEventListener('error',(e)=>e.message&&fail(e.message));addEventListener('unhandledrejection',(e)=>fail(e.reason));
const val=(n)=>$(`input[name="${{n}}"]:checked`).value,NAME=(v)=>$(`.idea:has(input[value=${{v}}]) b`).textContent,state=(q)=>{{$('#st').textContent=q??NAME(val('roof'))+', and '+($$('.q').length-1)+' answers'}};
// drafts live in window.name: Lavish's frame has no storage
if(window.name.startsWith('eh:')){{const d=JSON.parse(window.name.slice(3));for(const f of $$('main input'))if(d[f.name]!==undefined)f.checked=f.value===d[f.name];$('#note').value=d.note??''}}
const save=(e)=>{{const d={{note:$('#note').value}};for(const f of $$('main input:checked'))d[f.name]=f.value;window.name='eh:'+JSON.stringify(d);state();if(e?.type==='change'){{if(e.target.name==='run'&&window.OK)STAGE.setRun(e.target.value).catch(fail);if(e.target.name==='roof'&&window.OK){{STAGE.setRoof(e.target.value);show(STAGE)}}}}}};
addEventListener('input',save);addEventListener('change',save);state();
$('#go').onclick=()=>{{const L=['The big house:'];for(const f of $$('.q'))L.push('- '+$('legend',f).textContent.replace(/^\\d+\\. /,'')+' '+(f.dataset.q==='roof'?NAME(val('roof')):val('q-'+f.dataset.q)));const o=$('#note').value.trim();if(o)L.push('- Note: '+o);if(!window.lavish?.queuePrompt)return state('Open this page in Lavish to queue');window.lavish.queuePrompt(L.join('\\n'),{{tag:'way-in',text:'The cutaway: answers',queueKey:'way-in'}});state('Queued. Now press Send.')}};
// a frame can still be 0 wide while it loads, and the stage picks phone or desktop by width
// the subject first: the big house open, at its roof
const show=(s)=>{{s.wantcard=s.card=0;s.wantz=s.z=1;s.v=0;s.glide=undefined;s.pan=-1e5}};
const top2=(c,o)=>{{const A=LAYOUT(),g=c.getContext('2d'),B=buildHouse(LAYERS.slice(2,4).map((l)=>l[0]),TINT,A,o),w=A.vw,h=Math.round(w*0.625),y=Math.max(0,Math.round(B.top-B.S*4.4));g.imageSmoothingEnabled=true;g.drawImage(B.c,0,y,w,h,0,0,c.width,c.height)}};
const gallery=()=>{{for(const c of $$('canvas[data-roof]'))top2(c,{{roof:c.dataset.roof}})}};
$('#passes').addEventListener('toggle',()=>{{for(const c of $$('canvas[data-pass]'))top2(c,{{roof:val('roof'),pass:+c.dataset.pass}})}});
(async()=>{{while(!innerWidth||document.readyState!=='complete')await new Promise((r)=>setTimeout(r,30));await new Promise((r)=>requestAnimationFrame(()=>requestAnimationFrame(r)));for(const id of['js-stage','js-cottage','js-endless']){{const s=document.createElement('script');s.textContent=$('#'+id).textContent;document.body.append(s)}};await document.fonts.load('8px Silkscreen');const s=new Stage($('.stage'),'window');await s.load();if(val('run')!=='daily')await s.setRun(val('run'));if(val('roof')!=='clay')s.setRoof(val('roof'));show(s);STAGE=s;gallery();window.OK=1}})().catch(fail);
</script></body></html>'''
open('index.html','w').write(page)
