# python3 -I ideas/lib/deal_signs.py: d0 ... d16, two layers each: list.json (what is there) and a sheet of the recommended versions per layer
import re,json,pathlib,html
from multiprocessing import Pool
from PIL import Image
R=pathlib.Path(__file__).resolve().parent.parent; F=R.parent; h=(F/'critter-ideas.html').read_text(); OWN={'keep':['Echo hare','Shuffling buntings','Slime mould','Hop mayfly','Masquerade opossum','Squeezebox walker','Backoff marmot','Long-haul giraffe','Cookie mouse'],'change':['Two-tone pigeon','Reload finch','No-trace fox'],'drop':['The dashed line']}
code={}
for f in sorted(R.glob('[abc][0-9]*/sketches.js')):
    for s in re.findall(r"sketch\('([^']+)'",f.read_text()): code[s]=str(f.relative_to(F))
for f in R.glob('[abc][0-9]*/final.json'):
    for c in json.loads(f.read_text()):
        for l in c['layers']: code.setdefault(l['sketch'],f'ideas/{f.parent.name}/sketches.js') # ids put together in the code
TOUCH={f.stem:str(f.relative_to(F)) for f in R.glob('touch/*.js')} # a whole set's code with this one sketch's recommended version in it
def sheet(a):
    out,P=a; W=Image.new('RGB',(12*150,len(P)*120),(43,48,66))
    for r,p in enumerate(P):
        im=Image.open(F/p)
        for i in range(12): im.seek(i*im.n_frames//12); f=im.convert('RGBA'); W.paste(f,(i*150,r*120),f)
    W.save(out)
if __name__=='__main__':
    S=[]
    for s in re.findall(r'<section id="([^"]+)">(.*?)</section>',h,re.S):
        if s[0]=='share': continue
        L=[]
        for a in re.findall(r'<article class="t".*?</article>',re.sub(r'<details class="off">.*','',s[1],flags=re.S),re.S):
            g=lambda p:html.unescape(re.search(p,a,re.S)[1]); src=g(r'class="sp"[^>]*src="([^"]*)"'); q=pathlib.Path(src); sk=q.parent.name if 'versions/' in src else q.stem
            v,was,n=g(r'data-v="([^"]*)"'),g(r'data-was="([^"]*)"'),g(r'data-n="([^"]*)"'); own=next((k for k,x in OWN.items() if n in x and s[0] in('internet','browser')),''); base=sk.replace('--simple','')
            if own=='drop': continue
            t=dict(re.findall(r'data-v="([^"]*)"[^>]*?data-t="([^"]*)"',a)); c=TOUCH.get(sk) or code.get(sk)
            assert c or v!='simple',sk
            L.append(dict(sketch=base,name=n,layer=s[0],recommended=v,picture=src,does=g(r'<p class="does">(.*?)</p>') or html.unescape(t.get(was,'')),look=g(r'</summary><p>(.*?)</p>'),why=g(r'</summary><p>.*?</p><p>(.*?)</p>'),code=c or code.get(base),older=v not in(was,'simple') and sk not in TOUCH,owner=own))
        S.append((s[0],L))
    assert len(S)==34; J=[]
    for k in range(17):
        d=R/f'd{k}'; d.mkdir(exist_ok=True); two=S[2*k:2*k+2]; (d/'list.json').write_text(json.dumps([x for _,L in two for x in L],indent=1,ensure_ascii=False)); J+=[(d/f'{l}.png',[x['picture'] for x in L]) for l,L in two]; print(d.name,[(l,len(L)) for l,L in two],'older',sum(x['older'] for _,L in two for x in L),'no code',[x['sketch'] for _,L in two for x in L if not x['code']])
    with Pool(4) as p: p.map(sheet,J)
