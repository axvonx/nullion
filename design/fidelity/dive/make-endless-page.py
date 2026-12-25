# writes ../going-down-endless.html from dive.html's own style and script: the first Endless ways, and the three Landauer rooms
F='/Users/axvon/nullion/.lavish/fidelity/'; old=open(F+'dive.html').read()
css='.shots{display:grid;grid-template-columns:1064fr 376fr;gap:6px;align-items:start}.shots img{image-rendering:pixelated}</style>'
head=old[:old.index('<h1>')].replace('<title>Going down</title>','<title>Going down in Endless</title>').replace('</style>',css,1); tail=old[old.index('</main>'):].replace("queueKey:'down-'","queueKey:'endless-'")
def q(id,title,opts):
    r=''.join(f'<label><input type="radio" name="{id}" value="{o}"> {o}{" <i>(recommended)</i>" if i==0 else ""}</label>' for i,o in enumerate(opts))
    return f'<form class="q" id="{id}" data-title="{title}"><b>{title}</b>{r}<textarea rows="2" placeholder="What should change?"></textarea></form>'
def film(f): return f'<video src="dive/clips-endless/{f}.mp4" muted loop playsinline preload="metadata"></video>'
def three(rows,show): return '<div class="three">'+''.join(f'<figure><div class="shots">{show(f)}{show(f+"-phone")}</div><figcaption><b>{n}</b><br>{t}</figcaption></figure>' for f,n,t in rows)+'</div>'
def sec(id,name,rows): return f'<h2>{name}</h2>'+three(rows,film)+q(id,name+': which way down?',[r[1] for r in rows]+['None yet, see my note'])
b='<h1>Going down in Endless</h1><p>The first four changes of room that only Endless has, three ways each, wide and phone. Click a film to enlarge it; the bar below slows them all.</p>'
b+=sec('browser','Internet to Browser',[('parcels','Down with the parcels','Packets parachute through the cloud, out of order. Number 2 is late.'),('house','Down the house being painted','Bare frame, then boards, then wet paint, then the awning.'),('loft','Down through the painted cloths','Stage scenery slides into one picture, and the curtain rises on the town.')])
b+=sec('bytecode','Application to Bytecode',[('harness','Down through the great loom','A flower drawn in squares, its punched cards, the cords they lift, the cloth.'),('mobile','Past the hanging sentence','A line of code hangs as a tree, and ends as a row of cards.'),('source','Down from the source','The spring under the square falls, is split into eight streams, and drives the mill.')])
b+=sec('jit','Bytecode to JIT compiler',[('throat','Down the furnace’s throat','Punched cards burn, and metal drips in the pattern of their holes.'),('tower','Down the shot tower','Drops fall orange and land silver.'),('mould','Down through the mould','Metal fills ones and noughts in sand. Below, they hang in bronze.')])
b+=sec('linker','Libraries to Dynamic linker',[('call','A name on the line','A plug asks each board for a name. Only libc answers.'),('books','Between the closing books','Great books, leather and then iron, close like a zip.'),('tank','Down inside the glass tank','Loose crystal halves find their partners.')])
b+='<h2>Landauer limit</h2>'+three([('z5','Too near','The hole runs out of the picture.'),('z6','Whole','All of the disk, over a needle of rock.'),('z7','Alone','It rises from below. One creature a day.')],lambda f:f'<img src="dive/clips-endless/{f}.png" alt="">')+q('landauer','Landauer limit: which room?',['Too near','Whole','Alone','None yet, see my note'])
b+='<h2>The other Endless rooms</h2>'+q('how','For the rooms after these: build one way each, with the other two as small sketches?',['Yes, one way and two sketches','No, three built ways each'])
open(F+'going-down-endless.html','w').write(head+b+tail)
