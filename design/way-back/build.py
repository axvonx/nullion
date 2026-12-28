import base64,json,html
C=json.load(open('/private/tmp/claude-501/s/833372891462/scratchpad/refs/credits.json')) if False else None
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
CR={ # key: (what, by, licence, link)
'paternoster':('Paternoster, New Town Hall, Leipzig','August Geyler','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Paternoster_im_Neuen_Rathaus_Leipzig_1._OG.jpg'),
'cage':('Mine cage, Homestake Mine','Pi3.124','CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:Homestake_Mine_Ross_Shaft_Headframe_Cage.jpg'),
'dollhouse':("Dolls' house of Petronella Oortman",'unknown maker, Rijksmuseum','free use','https://commons.wikimedia.org/wiki/File:Dolls%E2%80%99_house_of_Petronella_Oortman.jpg'),
'roxy':('The Roxy Theatre cut open, 1927',"CharmaineZoe's Marvelous Melange",'CC BY 2.0','https://www.flickr.com/photos/53499099@N00/5692167519'),
'ants':('Tunneling ants','jurvetson','CC BY 2.0','https://www.flickr.com/photos/44124348109@N01/6675907'),
'diver1':('Diver ascending','Papahānaumokuākea Marine National Monument','public domain','https://www.flickr.com/photos/93641120@N05/37485537001'),
'diver2':('Diver ascending','lakshmioct01','CC BY 2.0','https://www.flickr.com/photos/38009580@N05/4590090097'),
'viewmaster':('View-Master with reel','Museum of Hartlepool','no restrictions','https://commons.wikimedia.org/wiki/File:View-Master_with_Reel.jpg'),
'reel':('Blank picture disc','Gmhofmann','CC BY-SA 3.0','https://commons.wikimedia.org/wiki/File:Meopta-leerscheibe.jpg'),
'rope':('Mountaineering training','DVIDSHUB','CC BY 2.0','https://www.flickr.com/photos/28650594@N03/6163845258'),
'piranesi':('Carceri VII, The Drawbridge','Giovanni Battista Piranesi','CC0','https://commons.wikimedia.org/wiki/File:Piranesi-Carceri-07Zugbr%C3%BCcke.jpg'),
'curtain':('Curtain call','Hapabass','CC0','https://commons.wikimedia.org/wiki/File:Curtain_Call_-DBTR_2018.jpg'),
}
# id, name, line, buttons, hint, text, good, bad, refs, takes[(name, seen, landed, why)], other framing
D=[
('house','The cutaway','Step back out of the last room until your whole day is one open house. Anyone you missed is a dark shape in a lit room. Scroll through it, then step in anywhere.',[('step','Step back')],'Drag to look through the house. Press a room to step in, then press its critters.',
 'Nothing is played backwards: stepping back and leaning in feel natural both ways. The stack on the end card grows into this.',
 'Skipped layers are simply there, with their lights on. It carries 33 layers as easily as seven, and scrolling is how you move.',
 'You see the house, but you don\'t ride through it. The frames must not end up looking like the field guide\'s wall of drawers.',
 ['dollhouse','roxy','ants'],[('Doors open, every room lit','each room of the dolls\' house keeps its own colours, and one frame holds them together','yes','the rooms keep their own light, in one brass-brown frame'),('Black between the rooms','the theatre drawing leaves the solid parts dark, with stairs threading the halls','yes','rock between rooms, a stair in the middle shaft'),('Shapes against the light','the ants are black against a bright tunnel','yes','unmet critters are black with a lit edge')],
 ('One tall tower','fits only two rooms on a wide screen','tower')),
('lift','The lift that never stops','A chain of open cabins, always moving: up past every layer, over the wheel at the top, and down again. Hop off where you like.',[('hop','Hop off')],'Press Hop off (or the picture) at any floor, then press its critters.',
 'Up is its own trip, with its own machinery. You pass through the floors that you fell past.',
 'The most like travelling. The ride also covers the seconds a room needs to stand up again.',
 'You wait for your floor. In Endless it needs a way to call a floor, or the ride is long.',
 ['paternoster','cage'],[('Open cabins, no doors','two openings side by side, one chain going up and one going down','yes','the slot at the right shows the other chain, ridden by critters you have already met'),('A lit number at every floor','small glowing plates beside the openings','yes','the plate sits on the floor slab as it passes'),('You see the thickness of the floor','the next cabin\'s edge cuts across the opening','yes','rock and pipes pass between rooms'),('Mesh and bare iron','the mine cage is half mesh, half rusted plate','no','the wooden cabin came from the first picture; a rougher cage is the other option')],
 ('Seen from the landing','you watch the lift instead of riding it','lobby')),
('loft','The stage','Stay where you landed. Each layer comes down to you as a painted cloth, and its cast walks on and takes a bow.',[('next','Bring down the next')],'Press a name along the top to bring that layer down. Press a performer to meet it.',
 'You don\'t go back; the day comes to you. A bow at the end is also a proper ending.',
 'The most charming with critters, and quickest: two presses and you have met everyone.',
 'You meet critters outside their homes, so it doesn\'t really let you return to a layer. Each needs a walk and a bow.',
 ['curtain'],[('Everyone in one line, facing you','lit from the front against black, holding hands','partly','lit from above and facing out, but two at a time, and there is no audience'),('Red floor, black house','the only colours are the cast\'s','yes','performers keep their full colours here, unlike in their rooms')],
 ('From the seats','an audience in front makes the cast too small','seats')),
('bubble','Coming up for air','Every layer turns out to be a pool under the one above it. Your cursor sits in a bubble: hold to rise, let go to settle.',[('rise','Hold to rise'),('sink','Hold to sink')],'Hold the picture or the buttons. Press critters when you have settled.',
 'A dive ends with coming up. You break the surface of each layer into the room above.',
 'The best feel in the hand, and the crossing is a new sight.',
 'It says that every room is under water, which most aren\'t. The most work to make in real 3D, and slow over 33 layers.',
 ['diver1','diver2'],[('Dark figure, light above','the light comes from the surface and falls away below','partly','light falls from the surface, but the cursor is not dark against it'),('Seen from under the surface','bright broken patches where the water meets the air','partly','a bright rippling line with foam, seen from the side'),('One hand on the valve','the diver decides how fast to rise','yes','holding and letting go is the whole control')],
 ('Close to a wall, with a depth gauge','it needs a gauge to read','gauge')),
('rope','The line you left','You ran a rope out behind you on the way down. Haul it in, hand over hand. Whoever you missed gives it a tug from above.',[('pull','Haul up'),('out','Let out')],'Drag the rope down to climb, or use the buttons. Watch it twitch.',
 'Free scrolling, but with a thing in your hands. The marks on it are where your answers landed.',
 'The tug is a lovely hint that needs no words. It is also the closest to plain scrolling, so the simplest rule.',
 'It is still scrolling, with a rope in hand. Hauling through 33 layers is a chore.',
 ['rope','piranesi'],[('A bright line on dark rock','the rope is the lightest thing in the picture','yes','yellow, twisted, brightest in every room'),('Ropes that cross the whole height','Piranesi\'s ropes run through floors and arches','yes','it goes up through a hole in every ceiling')],
 ('Looking up the shaft','the rooms disappear','shaft')),
('reel','The picture disc','Your day on a View-Master disc: one window for each layer. Pull the lever, and the next room clicks into place, double at first, then deep.',[('pull','Pull the lever'),('in','Lean in')],'Press any window on the disc, or pull the lever. A red dot marks a room with someone still to find.',
 'The disc is also a keepsake: every day has its own.',
 'Small, quick and satisfying. It works the same on a phone.',
 'It is the nearest to "click and teleport". You look at your day from outside instead of being in it. 33 windows don\'t fit on one disc.',
 ['viewmaster','reel'],[('Seven scenes to a disc','the sleeve says "7 three dimension pictures"','yes','one window each; seven is also a day\'s number of prompts'),('Two pictures become one','each eye has its own window','yes','the new room arrives double and fuses'),('Black shell, cream lever, white card','three plain materials','yes','the only colour is in the pictures')],
 ('The whole disc, face on','the rooms are too small','disc')),
]
def ref(k):
    t,by,l,u=CR[k]; return f'<figure><img src="refs/{k}.jpg" alt="{html.escape(t)}" loading="lazy"><figcaption><a href="{u}" target="_blank" rel="noopener">{html.escape(t)}</a>, {html.escape(by)}, {l}</figcaption></figure>'
def card(n,d):
    i,name,line,btn,hint,why,good,bad,refs,takes,alt=d; rec=' <span class="rec">my pick</span>' if i=='house' else ''
    return f'''<section class="idea" id="{i}"><h2><span class="no">{n}</span> {name}{rec}</h2><p class="line">{line}</p>
<div class="toy" data-toy="{i}"><div class="scr"><canvas aria-label="{name}, playable"></canvas>{'<div class="grip" aria-label="The rope: drag it"></div>' if i=='rope' else ''}<span class="left" role="status"></span></div><div class="ctl">{''.join(f'<button type="button" data-do="{a}">{b}</button>' for a,b in btn)}<span class="hint">{hint}</span></div></div>
<div class="say"><p>{why}</p><p><b>For</b> {good}</p><p><b>Against</b> {bad}</p></div>
<fieldset class="pick" data-idea="{i}"><legend>{name}:</legend>{''.join(f'<label><input type="radio" name="v-{i}" value="{v}"><span>{v}</span></label>' for v in ('Take it further','Borrow from it','Drop'))}<input type="text" name="n-{i}" placeholder="What to keep or change (optional)" aria-label="Note on {name}"></fieldset>
<details><summary>Where it comes from</summary><div class="refs">{''.join(map(ref,refs))}<figure><canvas class="alt" data-alt="{alt[2]}" width="160" height="100"></canvas><figcaption>Other framing: {alt[0].lower()}. Not used: {alt[1]}.</figcaption></figure></div>
<ul class="takes">{''.join(f'<li><span class="m {m}">{m}</span><b>{t}.</b> Seen: {s}. Here: {w}.</li>' for t,s,m,w in takes)}</ul></details></section>'''
Q=[('shapes','Should it show who you missed?','Today, only a glint inside the room hints at something new.',[('Dark shapes in the rooms','recommended: you see where to go, not who it is'),('Only a mark on the room',''),('Nothing, you go and look','')]),
('reach','How far may you go?','The field guide\'s design says "the deepest layer you reached, plus one".',[('Every layer down to your deepest, skipped ones too','recommended: the layer below stays shuttered, so depth stays earned'),('The same, plus one layer deeper',''),('Only layers you landed in','')]),
('endless','Endless already has a settled plan for jumping during a run: a rail of depths in the menu, not built yet. Should it use this same screen?','One screen for both would be learned once and built once. A jump during a run would still be marked and earn no depth achievements.',[('Yes, one screen for both','recommended'),('No, keep the rail','')])]
def q(n,x):
    k,t,w,o=x; return f'<fieldset class="q" data-q="{k}"><legend><span class="no">{n}</span> {t}</legend><p>{w}</p>'+''.join(f'<label><input type="radio" name="q-{k}" value="{html.escape(a)}"{" checked" if b.startswith("recommended") else ""}><span>{a}{f" <i>{b}</i>" if b else ""}</span></label>' for a,b in o)+'</fieldset>'
P=open('page.src.html').read()
for a,v in {'@@SILK':b('silkscreen-latin-400-normal.woff2'),'@@VT':b('vt323-latin-400-normal.woff2'),'@@IDEAS':'\n'.join(card(i+1,d) for i,d in enumerate(D)),'@@QS':'\n'.join(q(i+1,x) for i,x in enumerate(Q)),'@@NAMES':json.dumps({d[0]:d[1] for d in D})}.items(): assert a in P; P=P.replace(a,v)
open('index.html','w').write(P)
