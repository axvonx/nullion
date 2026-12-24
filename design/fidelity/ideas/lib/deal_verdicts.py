# python3 -I ideas/lib/deal_verdicts.py <feedback.txt>: the owner's queued picks -> reviews/picks.json (by card), and a case folder per
# reviewer (verdicts/j0 ... j8, three to five neighbouring layers each): cases.json plus, for each layer, <layer>.png (the version in question) and <layer>-others.png.
import re,json,pathlib,html,sys
from multiprocessing import Pool
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent; F=R.parent; h=(F/'critter-ideas.html').read_text(); V=R/'verdicts'
GROUPS=[['internet','browser','application'],['bytecode','jit','runtime'],['libraries','linker','userspace'],['kernel','kernel-entry','kernel-vfs','kernel-mm'],['kernel-block','kernel-sched','kernel-arch','drivers'],
 ['bus-fabric','firmware','vmm','ring-1'],['ept','ring-2','smram','ring-3'],['me-minix-user','me-minix-kern','microcode','uarch'],['rtl','cmos','litho','bandgap','landauer']]
un=lambda t:html.unescape(re.sub('<[^>]+>','',t))
def sheet(a):
    out,P=a; W=Image.new('RGB',(10*150,len(P)*136),(12,14,20)); d=ImageDraw.Draw(W)
    for r,(t,p) in enumerate(P):
        d.text((4,r*136+2),t,fill='white'); im=Image.open(F/p)
        for i in range(10):
            im.seek(i*im.n_frames//10); f=im.convert('RGBA'); b=Image.new('RGBA',f.size,(43,48,66,255)); b.alpha_composite(f); W.paste(b.convert('RGB'),(i*150,r*136+16))
    W.save(out)
def main():
    line=next(l for l in pathlib.Path(sys.argv[1]).read_text().splitlines() if l.startswith('  "1","Critter ideas')); txt=json.loads('"'+re.match(r'  "1","(.*?)",div#bar',line)[1]+'"')
    say={l.split(' — ')[0]:l.split(' — ',1)[1] for l in txt.split('\n')[1:]}
    signs,allr,mis=(json.loads((R/f).read_text()) for f in ('reviews/signs.json','reviews/all.json','misread.json')); picks,by={}, {}
    for s in re.findall(r'<section id="([^"]+)">(.*?)</section>',h,re.S):
        if s[0]=='share': continue
        nm=un(re.search(r'<h2>(.*?)</h2>',s[1])[1]); left=say.pop(nm,''); L=[]; off=s[1].find('<details class="off">')
        for m in re.finditer(r'<article class="t".*?</article>',s[1],re.S):
            a=m[0]; g=lambda p:un(re.search(p,a,re.S)[1]); vs=[(x[0],html.unescape(x[1]),un(x[4]).replace(' ★','').replace(' (yours)','').replace(' (you asked)',''),html.unescape(x[2])) for x in re.findall(r'data-v="([^"]*)" data-src="([^"]*)" data-c="([^"]*)" data-t="([^"]*)".*?<span>(.*?)</span></button>',a,re.S)]
            v=g(r'data-v="([^"]*)"'); src=g(r'class="sp"[^>]*src="([^"]*)"'); sk=re.sub('--.*','',pathlib.Path(src).parent.name if 'versions/' in src else pathlib.Path(src).stem); n=g(r'data-n="([^"]*)"'); o=None
            pm=re.search(r'(?:^|; )'+re.escape(n)+r'(?: \[([^\]]*)\])?: (keep|change|drop|no pick)(?: \((.*?)\))?(?=; [^;()]*?: (?:keep|change|drop|no pick)|$)',left)
            if pm:
                if pm[1]: v=next(x[0] for x in vs if x[2]==pm[1]); src=next(x[1] for x in vs if x[0]==v)
                o=dict(pick=pm[2],version=v,note=pm[3] or ''); picks[g(r'data-k="([^"]*)"')]=dict(o,sketch=sk)
            det=re.findall(r'<p>(.*?)</p>',a[a.index('<details>'):],re.S); sg=signs.get(sk,{}); rd=[r for r in sg.get('reads',[])]
            L.append(dict(sketch=sk,name=n,layer=s[0],off_the_page=off>=0 and m.start()>off,rarity=g(r'data-r="([^"]*)"'),version=v,versions=[dict(version=x[0],called=x[2],reviewers=x[3]) for x in vs],owner=o,does=g(r'<p class="does">(.*?)</p>'),look=un(det[0]),why=un(det[1]),dup=un(det[2]),
              strangers=dict(of='sign',saw=[f"{r['is']}. {r['happens']} ({r['glance']})" for r in rd]) if rd else [dict(of=k,saw=x['sees']) for r in allr.get(sk,[]) for k,x in r['v'].items()][:4],missed=mis.get(sk,''),_src=src,_vs=vs))
        assert not left or sum(bool(x['owner']) for x in L)==len(re.findall(r'(?:^|; )[^;()]*?(?: \[[^\]]*\])?: (?:keep|change|drop)\b',left)),(nm,left)
        by[s[0]]=L
    assert not say,say; assert sorted(sum(GROUPS,[]))==sorted(by); jobs=[]
    (R/'reviews/picks.json').write_text(json.dumps(picks,indent=1,ensure_ascii=False)); print(len(picks),'picks')
    for i,G in enumerate(GROUPS):
        d=V/f'j{i}'; d.mkdir(parents=True,exist_ok=True); on=[x for l in G for x in by[l] if not x['off_the_page']]
        for l in G:
            A=[x for x in by[l] if not x['off_the_page']]; jobs.append((d/f'{l}.png',[(f"{x['name']}  [{x['version']}]",x['_src']) for x in A]))
            O=[(f"{x['name']}  [{k}]",p) for x in A for k,p,_,_ in x['_vs'] if k!=x['version']]
            for n in range(0,len(O),11): jobs.append((d/f'{l}-others{n//11 or ""}.png',O[n:n+11]))
        (d/'cases.json').write_text(json.dumps([{k:v for k,v in x.items() if k[0]!='_'} for x in on],indent=1,ensure_ascii=False)); print(d.name,G,len(on),(d/'cases.json').stat().st_size)
        (d/'gone.json').write_text(json.dumps([{k:x[k] for k in('name','layer','does','why')} for l in G for x in by[l] if x['off_the_page']],indent=1,ensure_ascii=False))
    (V/'everything.txt').write_text('\n'.join(f"{l}: "+'; '.join(f"{x['name']} ({x['does'] or x['look'][:90]})" for x in L if not x['off_the_page']) for l,L in by.items()))
    with Pool(4) as p: p.map(sheet,jobs)
if __name__=='__main__': main()
