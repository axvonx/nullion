# python3 dive/make-landed-page.py <page.html> <title> [polished rooms, comma separated] [new rooms, comma separated]: films as they land, from dive.html's own style and script
import sys,os
F='/Users/axvon/nullion/.lavish/fidelity/'; out,title,pol,new=(sys.argv[1:]+['','',''])[:4]; old=open(F+'dive.html').read()
css='.pair{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}.pair figure.big{grid-column:1/-1;order:-1}.shots{display:grid;grid-template-columns:1064fr 376fr;gap:6px;align-items:start}.sk{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:18px;align-items:start}.sk figure.big{grid-column:1/-1;order:-1}.q{display:flex;flex-wrap:wrap;gap:4px 18px;align-items:center;max-width:none}.q b{margin:0}.q textarea{flex:1 1 320px;width:auto;margin:0}@media(max-width:900px){.pair,.sk{grid-template-columns:1fr}}</style>'
head=old[:old.index('<h1>')].replace('<title>Going down</title>',f'<title>{title}</title>').replace('</style>',css,1); tail=old[old.index('</main>'):].replace("queueKey:'down-'","queueKey:'landed-'")
P={'runtime':('Application to Runtime','Off the edge of the square'),'libraries':('Runtime to Libraries','Down the winding stair'),'userspace':('Libraries to Userspace','Through the floors'),'kernel':('Userspace to Kernel','Down the shaft'),'drivers':('Kernel to Drivers','Down the gear train'),'firmware':('Drivers to Firmware','Down the pins of a lock'),'ring-1':('Firmware to Ring −1','Down through the great rings'),'ring-2':('Ring −1 to Ring −2','Down the wall of clocks'),'ring-3':('Ring −2 to Ring −3','Down through the stopped ice'),'browser':('Internet to Browser','Down with the parcels'),'bytecode':('Application to Bytecode','Down through the great loom'),'jit':('Bytecode to JIT compiler','Down the furnace’s throat'),'linker':('Libraries to Dynamic linker','Between the closing books')}
N={'kernel-entry':('Userspace to System call entry','water','Down with the water','A canal lock empties past 3, 2, 1 and 0, and you leave by the drain.',[('chains','Among the hanging clothes','Miners’ clothes on chains, each named for a register.'),('wheels','Between the number drums','Giant drums roll to the call’s number.')]),
'kernel-vfs':('System call entry to Virtual file system','roots','Down the roots','Light runs down one tree root, fork by fork, along a file path.',[('trestle','Down the trestle','A tub on a timber trestle at night, sent by lamps at the points.'),('cards','Through the folder cards','Giant folder cards topple away.')]),
'kernel-mm':('Virtual file system to Memory management','hatch','Down the hatch','A harbour at night: cranes set 4K crates on numbered deck squares, and you go in by the ship’s hatch.',[('saw','Under the saws','Timber sawn into halves of halves, from 64K to 4K.'),('chains','Between the chains','Loaded boxes rise on one chain and tip off the other.')]),
'kernel-block':('Memory management to Block layer','pipes','Where the pipes join','Trains of light race down thirty-six pipes that join into three.',[('blocks','Among the falling blocks','Loose numbered blocks lock into rows.'),('platters','Past the platters','Down past the rim of a giant disk.')]),
'kernel-sched':('Block layer to Scheduler','plates','Down the spinning plates','In a dark big top, a white ball hops from plate to plate, and each spins for its equal turn.',[('wheel','Past the great wheel','A giant fairground wheel, one car lit at a time.'),('hammocks','Between the hammocks','Sleepers in hammocks; the lamp hangs over whoever’s turn it is.')]),
'kernel-arch':('Scheduler to Interrupts','trains','Make way','Two trains drop beside you until the signals turn red. Everything stops, a fire engine passes, and all goes on.',[('bells','Down the bell board','A wall of servants’ bells, one of them ringing.'),('pole','Down the fire pole','Past rooms where everything was dropped mid-task.')])}
def film(f):
    if not os.path.exists(F+f): sys.exit('missing '+f)
    return f'<video src="{f}" muted loop playsinline preload="metadata"></video>'
def q(id,t,opts): return f'<form class="q" id="{id}" data-title="{t}"><b>{t}</b>'+''.join(f'<label><input type="radio" name="{id}" value="{o}"> {o}</label>' for o in opts)+'<textarea rows="1" placeholder="What should change?"></textarea></form>'
b=f'<h1>{title}</h1><p>Click a film to enlarge it; the bar below slows them all.</p>'
for r in filter(None,new.split(',')):
    n,k,name,t,sk=N[r]; A=f'dive/art/ways-{r}/'
    b+=f'<h2>{n}</h2><div class="sk"><figure><div class="shots">{film(A+"film/"+k+".mp4")}{film(A+"film/"+k+"-phone.mp4")}</div><figcaption><b>{name}</b> <small>built</small><br>{t}</figcaption></figure>'
    for s,sn,st in sk:
        if not os.path.exists(F+A+f'sketch-{s}.png'): sys.exit('missing sketch '+s)
        b+=f'<figure><img src="{A}sketch-{s}.png" alt=""><figcaption><b>{sn}</b> <small>sketch</small><br>{st}</figcaption></figure>'
    b+='</div>'+q(r,n+':',['Take '+name,'Build '+sk[0][1],'Build '+sk[1][1],'None, see my note'])
for r in filter(None,pol.split(',')):
    n,name=P[r]; A=f'dive/art/polish-{r}/'
    b+=f'<h2>{n} <small>{name}</small></h2><div class="pair">'+''.join(f'<figure><div class="shots">{film(A+k+".mp4")}{film(A+k+"-phone.mp4")}</div><figcaption><b>{c}</b></figcaption></figure>' for k,c in (('before','Before'),('after','After')))+'</div>'+q(r,n+', polished:',['Good','Needs more','Keep the old one'])
open(F+out,'w').write(head+b+tail); print(out)
