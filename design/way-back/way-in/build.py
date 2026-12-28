import base64,json
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
old=open('round-1.src.html').read();css=old[old.index('<style>'):old.index('</style>')].replace('@@SILK',b('silkscreen-latin-400-normal.woff2')).replace('@@VT',b('vt323-latin-400-normal.woff2'))
css+='''.stage{margin:16px 0 0;border:3px solid #000;background:#0c0a11;line-height:0;text-align:center}.stage canvas{max-width:100%;max-height:calc(100vh - 300px);max-height:calc(100dvh - 300px);image-rendering:pixelated;user-select:none;-webkit-user-select:none}
.sw{display:flex;flex-wrap:wrap;gap:10px 30px;margin:12px 0 4px}.how{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 30px}.how b{display:block;color:var(--amber);font-weight:400;font-size:24px}.sw .pick legend{color:var(--dim)}section{margin-top:34px}.bar button{white-space:nowrap;flex:none}
@media(max-width:719px){.how{grid-template-columns:minmax(0,1fr)}.stage canvas{max-height:calc(100vh - 250px);max-height:calc(100dvh - 250px)}.sw .pick label{flex:1 1 0}}'''
Q=[('go','Does it get your green light?','A yes means I write the build plan for the game.',['Yes, go ahead','Not yet, see my note']),
('slots','Should the answers in the panel also be shortcuts?','While the house is open, pressing one glides to the room that answer landed you in. In a long Endless run, that is the quick way around.',['Yes, make them shortcuts','No, only drag']),
('unmet','Should a room show that you missed someone?','Round 1 drew dark shapes. I now think that turns it back into a hunt.',['Nothing: you go in and look','Dark shapes, as in round 1']),
('depth','How far down does the house go?','Skipped layers are open either way.',['To your deepest layer; the next one is not drawn','One layer deeper than you got']),
('mid','Endless already has a settled plan for jumping during a run, from the Esc menu. Should that use the house too?','The house would hang there from the start of the run, and jumped runs stay marked as planned.',['Yes, one house for both','No, only after the run'])]
CR=[('annaberg','Annaberg mining altar, 1521','Hans Hesse','public domain','https://commons.wikimedia.org/wiki/File:1521_Annaberger_Bergaltar_anagoria.JPG'),
('dollhouse',"Dolls' house of Petronella Oortman",'unknown maker, Rijksmuseum','free use','https://commons.wikimedia.org/wiki/File:Dolls%E2%80%99_house_of_Petronella_Oortman.jpg'),
('roxy','The Roxy Theatre cut open, 1927',"CharmaineZoe's Marvelous Melange",'CC BY 2.0','https://www.flickr.com/photos/53499099@N00/5692167519'),
('shingles','Shingle roof','Ristoarumae','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Kimmkatus.jpg'),
('tarnyagin','Mine 6, 1937','Ivan Tarnyagin','public domain','https://commons.wikimedia.org/wiki/File:1937._Mine_6_(Tarnyagin).jpg'),
('porter','A mine, from a book of 1813','PORTER(1813) on Commons','public domain','https://commons.wikimedia.org/wiki/File:PORTER(1813)_p2.203_A_Mine.jpg'),
('cuckoo','Cuckoo clocks, Titisee','Rudolph.A.furtado','public domain','https://commons.wikimedia.org/wiki/File:%27Drubba_Clock_factory_%27_in_Titisee_in_Germany..jpg'),
('sign','Hanging sign, Tirol','Mateus2019','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:AUT_%E2%80%94_Tirol_%E2%80%94_Bezirk_Kitzb%C3%BChel_%E2%80%94_..._(%E2%80%9Cbrixental_brixen.kirchberg.westendorf.%E2%80%9D)_2023-09-27_Mattes.jpg')]
C=[(k,t,by,l,u,'jpg') for k,t,by,l,u in CR]
T=[('yes','A small house on a hill, the workings under it','the altar puts tiny huts on green slopes, with the digging beneath them','the house ends where the kernel begins; below that, rooms are dug into rock'),
('yes','A frame that holds every room',"each room of the dolls' house keeps its own light inside one moulded frame","a moulded frame each, with a bead in the layer's colour"),
('yes','The solid parts stay dark, and a stair threads them','the theatre drawing leaves the walls black between lit halls','a stair in a black shaft, with a lamp and a lit door at each room'),
('yes','Every shingle its own tone','rounded ends, rows offset, no two the same','both roofs, big and small'),
('yes','Warm dusk behind the works',"the painting's sky runs from grey to amber at the horizon",'the sky over the house, darker the higher you look'),
('partly','Rock in big slanting masses','the cave is a few large leaning shapes with light only near the hole',"wide slanting beds, darker with depth; the openings don't light the rock"),
('yes','Steep roof, wide eaves','the clocks read as houses from across a shop by their roofs',"the little house's outline"),
('yes','Hung on two chains','the sign swings but stays readable','two chains, and it swings in whole pixels')]
takes=''.join(f'<li><span class="m {m if m!="yes" else ""}">{m}</span> <b>{t}.</b> Seen: {s}. Here: {h}.</li>' for m,t,s,h in T)
rad=lambda n,v,l,ck,x='':f'<label><input type="radio" name="{n}" value="{v}"{" checked" if ck else ""}><span>{l}{x}</span></label>'
qs=''.join(f'<fieldset class="q" data-q="{k}"><legend>{i}. {t}</legend><p>{w}</p>'+''.join(rad('q-'+k,o,o,j==(k=='go'),' <i>recommended</i>' if j==0 and k!='go' else '') for j,o in enumerate(os))+'</fieldset>' for i,(k,t,w,os) in enumerate(Q,1))
refs=''.join(f'<figure><img loading="lazy" src="refs/{k}.{e}" alt=""><figcaption><a href="{u}">{t}</a>, {by}, {l}</figcaption></figure>' for k,t,by,l,u,e in C)
css+='''.runs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:14px;align-items:end}.runs canvas{width:100%;max-width:216px;image-rendering:pixelated;display:block;margin:0 auto}.runs figure{background:#131118;border:2px solid #000;padding:14px 6px 8px;text-align:center}.th{display:flex;flex-wrap:wrap;gap:10px}.th figure{width:120px}.th canvas{width:120px;image-rendering:pixelated;border:2px solid var(--rule);display:block}.th .on canvas{border-color:var(--amber)}
@media(max-width:719px){.runs{grid-template-columns:repeat(2,minmax(0,1fr))}.th figure{width:calc(33% - 7px)}.th canvas{width:100%}}'''
page=f'''<!doctype html><html lang="en" data-lavish-annotate="on"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>The cutaway, drawn</title>{css}</style></head><body><div id="err" hidden></div><main>
<h1>The cutaway, drawn</h1>
<p>Press the little house. Everything above the kernel stands under one roof; everything deeper is dug into the rock below it.</p>
<div class="stage"><canvas></canvas></div>
<div class="sw"><fieldset class="pick"><legend>After</legend>{rad('run','daily','a daily',True)}{rad('run','endless','a deep Endless run',False)}</fieldset></div>
<section><h2>Every run hangs its own house</h2><div class="runs">{''.join(f'<figure><canvas data-run="{k}"></canvas><figcaption>{t}</figcaption></figure>' for k,t in (('5','A day to the kernel'),('7','A day to Firmware'),('10','A perfect day'),('e','Endless, 22 layers down')))}</div></section>
<section><ul class="how">
<li><b>It lands, then lights up</b>When the run ends it drops from the panel and swings on its chains. The windows come on one by one, from the top down.</li>
<li><b>The floors change as you go down</b>Painted boards, timber, walnut, brick, then iron, steel, circuit board, ice, slate, bone, crystal.</li>
<li><b>The plank goes once it's used</b>It says “Your whole stack” while the end card is up. The words are a placeholder. On a phone the house then tucks itself up behind the panel, clear of the room's sign.</li>
<li><b>Nothing is counted</b>Drag, scroll or press an answer in the panel to get around. Press a room to step in, or the little house to go back.</li></ul></section>
<section><p style="color:var(--dim)">The panel, card and rooms are the real game's; the runs are made up, and Endless's own end card isn't shown. Rooms move only when you stand in one, and Endless's extra rooms are stills. No sound yet.</p>
<details><summary>Where it comes from</summary><div class="refs">{refs}</div><ul class="takes">{takes}</ul><p style="margin-top:18px">Outlines I tried for the little house. I took the last one: it's the only one that shows there is more below.</p><div class="th"></div></details></section>
<section class="qs"><h2>Your call</h2>{qs}<textarea id="note" rows="3" placeholder="Anything else" aria-label="Anything else"></textarea></section>
</main><div class="bar"><span id="st" role="status"></span><button type="button" id="go">Queue picks</button></div>
<script>const LAYERS={json.dumps(json.load(open('layers.json')),ensure_ascii=False)},TINT={open('tint.json').read()}</script><script src="house.js"></script><script>
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],fail=(e)=>{{const b=$('#err');b.hidden=false;b.textContent='This page broke: '+(e?.message??e)}};addEventListener('error',(e)=>e.message&&fail(e.message));addEventListener('unhandledrejection',(e)=>fail(e.reason));
const val=(n)=>$(`input[name="${{n}}"]:checked`).value,state=(q)=>{{$('#st').textContent=q??(val('q-go').startsWith('Yes')?'Green light':'Not yet')+', and '+($$('.q').length-1)+' answers'}};
// drafts live in window.name: Lavish's frame has no storage
if(window.name.startsWith('drawn:')){{const d=JSON.parse(window.name.slice(6));for(const f of $$('main input'))if(d[f.name]!==undefined)f.checked=f.value===d[f.name];$('#note').value=d.note??''}}
const save=(e)=>{{const d={{note:$('#note').value}};for(const f of $$('main input:checked'))d[f.name]=f.value;window.name='drawn:'+JSON.stringify(d);state();if(e?.type==='change'){{if(e.target.name==='run'&&window.OK)STAGE.setRun(e.target.value).catch(fail)}}}};
addEventListener('input',save);addEventListener('change',save);state();
$('#go').onclick=()=>{{const L=['The cutaway, drawn:'];for(const f of $$('.q'))L.push('- '+$('legend',f).textContent.replace(/^\\d+\\. /,'')+' '+val('q-'+f.dataset.q));const o=$('#note').value.trim();if(o)L.push('- Note: '+o);if(!window.lavish?.queuePrompt)return state('Open this page in Lavish to queue');window.lavish.queuePrompt(L.join('\\n'),{{tag:'way-in',text:'The cutaway: answers',queueKey:'way-in'}});state('Queued. Now press Send.')}};
// a frame can still be 0 wide while it loads, and the stage picks phone or desktop by width
const gallery=async(s)=>{{for(const c of $$('canvas[data-run]')){{const k=c.dataset.run,ids=k==='e'?LAYERS.slice(0,22).map((l)=>l[0]):[...DAY,'ring-1','ring-2','ring-3'].slice(0,+k);await Promise.all(ids.filter((i)=>!s.stills[i]).map(async(i)=>{{s.stills[i]=await pic(`stills/${{i}}-${{FR}}.webp`)}}));const h=littleHouse(ids,TINT,s.stills);c.width=60;c.height=74;const g=c.getContext('2d');for(let y=0;y<16;y++)for(const x of[15,45]){{g.fillStyle=y%4===1?'#4a4458':'#a89fb6';g.fillRect(x-1,y,2,1)}}g.drawImage(h.c,30-h.cx,6)}}
const TH=[['Cottage',(b)=>{{b(8,12,24,18,2);for(let i=0;i<8;i++)b(20-i*2,4+i,i*4,1,3)}}],['Town house',(b)=>{{b(12,8,16,30,2);b(10,6,20,3,3)}}],['Cuckoo clock',(b)=>{{for(let i=0;i<10;i++)b(20-i*2,3+i,i*4,1,3);b(10,13,20,12,2);b(14,25,2,12,3);b(24,25,2,9,3)}}],['Lantern',(b)=>{{b(15,3,10,4,3);b(11,7,18,24,2);b(14,10,12,18,4);b(11,31,18,3,3)}}],['Bird house',(b)=>{{for(let i=0;i<9;i++)b(20-i*2,6+i,i*4,1,3);b(11,15,18,20,2);b(17,20,6,6,0)}}],['House on its rock',(b)=>{{for(let i=0;i<7;i++)b(20-i*2,3+i,i*4,1,3);b(10,10,20,8,2);for(let i=0;i<19;i++)b(6+i*.7,18+i,28-i*1.4,1,1);for(const y of[12,20,25])for(const x of[13,22])b(x,y,6,3,4)}}]];
$('.th').innerHTML=TH.map(([n],i)=>`<figure class="${{i===5?'on':''}}"><canvas width="40" height="40"></canvas><figcaption>${{n}}</figcaption></figure>`).join('');$$('.th canvas').forEach((c,i)=>{{const g=c.getContext('2d'),G=['#08070b','#3a3544','#6a6477','#a49db0','#f2ecd8'];g.fillStyle='#17141d';g.fillRect(0,0,40,40);TH[i][1]((x,y,w,h,v)=>{{g.fillStyle=G[v];g.fillRect(Math.round(x),y,Math.round(w),h)}})}})}};
(async()=>{{while(!innerWidth||document.readyState!=='complete')await new Promise((r)=>setTimeout(r,30));await new Promise((r)=>requestAnimationFrame(()=>requestAnimationFrame(r)));await new Promise((ok,no)=>{{const s=document.createElement('script');s.src='entrance.js';s.onload=ok;s.onerror=()=>no(new Error('entrance.js did not load'));document.body.append(s)}});await document.fonts.load('8px Silkscreen');const s=new Stage($('.stage'));await s.load();if(val('run')!=='daily')await s.setRun(val('run'));STAGE=s;await gallery(s);window.OK=1}})().catch(fail);
</script></body></html>'''
open('index.html','w').write(page)
