# python3 -I ideas/lib/settle_quick.py [<round2/readable.json> ...]: the first reading of every critter plus the readings of the quicker redraws (later files win) -> readable/final.json,
# and what follows for the reviewers' verdicts -> verdicts/final.json (from verdicts/before-quick.json). The owner's own picks are never touched.
import json,re,pathlib,sys,collections
R=pathlib.Path(__file__).resolve().parent.parent; V=R/'verdicts'; keep=V/'before-quick.json'
if not keep.exists(): keep.write_text((V/'final.json').read_text())
VD=json.loads(keep.read_text()); P={v['sketch']:v for v in json.loads((R/'reviews/picks.json').read_text()).values()}; one=json.loads((R/'readable/round1.json').read_text()); Q={x['sketch']:x for f in R.glob('f[0-9]*/quick.json') for x in json.loads(f.read_text())}; L={x['sketch']:x for f in R.glob('f[0-9]*/left.json') for x in json.loads(f.read_text())}
def clean(s):
    s=re.sub(r'(?i)^\s*(both|loop0)\s*[:.]\s*','',s.strip()).strip('. '); h=[x.strip() for x in re.split(r'(?i)[;.,]\s*(?:loop1\s*:|one led with)\s*',s)]; s=h[0] if len(h)<2 or h[1].lower() in('same','',h[0].lower()) else f'{h[0]}, or {h[1]}'; return s[0].upper()+s[1:]
out={k:{v['version']:v} for k,v in one.items()}
two={}
for f in sys.argv[1:]: two.update(json.loads(pathlib.Path(f).read_text()))
rank=dict(clear=4,quick=3,charm=2,mend=1,cut=0); say=collections.Counter(); show=[]
for k,q in Q.items():
    assert k in two,f'{k}: the quicker one was never read'; n=dict(two[k],version='quick'); o=one[k]; out[k]['quick']=n
    better=rank[n['rule']]>rank[o['rule']] or rank[n['rule']]==rank[o['rule']] and (n['longest']<o['longest']-1 and n['clicks']!='no' and n['sees']!='no'); say[(o['rule'],n['rule'],'better' if better else 'not better')]+=1
    if better: VD[k]['version']='quick'
    show.append((k,P.get(k,{}).get('pick','-'),o['rule'],n['rule'],o['longest'],n['longest'],n['sees'],n['clicks'],n['fun'],better,n['took_for']))
for k,x in L.items():
    if x['drop']: VD[k].update(verdict='drop',reason=x['why'])
for f in ('rulings.json',): # the coordinator's own last word, by sketch
    if (R/'readable'/f).exists():
        for k,x in json.loads((R/'readable'/f).read_text()).items(): VD[k].update(x)
for v in out.values():
    for x in v.values(): x['took_for']=clean(x['took_for'])
assert not [x['took_for'] for v in out.values() for x in v.values() if re.search('(?i)loop[01]',x['took_for'])]
(R/'readable/final.json').write_text(json.dumps(out,indent=1,ensure_ascii=False)); (V/'final.json').write_text(json.dumps(VD,indent=1,ensure_ascii=False))
print(len(Q),'quicker,',len(L),'left'); [print(*a) for a in say.items()]
for a in sorted(show,key=lambda a:(a[9],a[3])): print(*a,sep=' | ')
for k,x in L.items(): print('LEFT',k,P.get(k,{}).get('pick','-'),x['drop'],x['why'][:200])
