# python3 -I ideas/lib/take_picks.py <picks.txt>: the text "Queue picks" sends -> reviews/picks.json (by card key). Fails if a pick can't be placed on the live page.
import re,json,pathlib,html,sys
R=pathlib.Path(__file__).resolve().parent.parent; h=(R.parent/'critter-ideas.html').read_text(); un=lambda t:html.unescape(re.sub('<[^>]+>','',t))
say={}
for l in pathlib.Path(sys.argv[1]).read_text().split('\n=====\n')[0].split('\n')[1:]:
    if ' — ' in l: a,b=l.split(' — ',1); say[a]=b
new={}
for sid,s in re.findall(r'<section id="([^"]+)">(.*?)</section>',h,re.S):
    if sid=='share': continue
    nm=un(re.search(r'<h2>(.*?)</h2>',s)[1]); left=say.pop(nm,''); n0=len(new)
    if not left: continue
    for a in re.findall(r'<article class="t.*?</article>',s,re.S):
        g=lambda p:html.unescape(re.search(p,a,re.S)[1]); n=g(r'data-n="([^"]*)"'); vs={un(x[2]).split(' (')[0]:(x[0],x[1]) for x in re.findall(r'data-v="([^"]*)" data-src="([^"]*)".*?<span>(.*?)</span></button>',a,re.S)}
        m=re.search(r'(?:^|; )'+re.escape(n)+r'(?: \[([^\]]*)\])?: (keep|change|drop)(?: \((.*?)\))?(?=; [^;()]*?: (?:keep|change|drop)|$)',left)
        if not m: continue
        v,src=vs[m[1]] if m[1] else (g(r'data-v="([^"]*)"'),g(r'class="sp"[^>]*src="([^"]*)"')); p=pathlib.Path(src); sk=re.sub('--.*','',p.parent.name if 'versions/' in src else p.stem)
        new[g(r'data-k="([^"]*)"')]=dict(pick=m[2],version=v,note=m[3] or '',sketch=sk)
    want=len(re.findall(r'(?:^|; )[^;()]*?(?: \[[^\]]*\])?: (?:keep|change|drop)\b',left)); assert len(new)-n0==want,(nm,want,len(new)-n0)
assert not say,say
(R/'reviews/picks.json').write_text(json.dumps(new,indent=1,ensure_ascii=False)); print(len(new),{k:sum(v['pick']==k for v in new.values()) for k in('keep','change','drop')})
