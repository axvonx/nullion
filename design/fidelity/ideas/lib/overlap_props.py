import re,html,json,pathlib,subprocess,collections,sys
from concurrent.futures import ThreadPoolExecutor
R=pathlib.Path('/Users/axvon/nullion'); S=pathlib.Path('/private/tmp/claude-501/s/567278182058/scratchpad/ov')
h=(R/'.lavish/fidelity/critter-ideas-draft.html').read_text(); C=collections.defaultdict(list)
for sid,s in re.findall(r'<section id="([^"]+)"[^>]*>(.*?)</section>',h,re.S):
    if sid in('rarity','share'): continue
    for a in re.findall(r'<article class="t".*?</article>',s,re.S):
        g=lambda k:html.unescape((re.search(r'data-%s="([^"]*)"'%k,a) or [0,''])[1])
        if g('own')=='drop' or not g('fill') and not g('own'): continue
        b=re.search(r'<button[^>]*aria-pressed="true"[^>]*>',a); src=b[0] if b else a
        m=html.unescape((re.search(r'data-m="([^"]*)"',src) or [0,''])[1]); t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',a)))
        i=t.find('What it means'); C[sid].append(dict(k=g('k'),name=g('n'),means=m or t[i+14:i+330],shows=(html.unescape((re.search(r'data-t="([^"]*)"',src) or [0,''])[1]) or t[i+330:i+650])[:400]))
P=collections.defaultdict(list); seen=set()
for f in (R/'writing/catalog').glob('*/*.md'):
    t=f.read_text(); kind=re.search(r'kind: (\w+)',t)[1]
    if kind=='critter': continue
    b=' '.join(l for l in t.split('\n') if l and not l.startswith(('id:','##','- ')))[:300]; at=collections.defaultdict(list)
    for l,e,n in re.findall(r'^- ([\w-]+) · ([^·\n]+)(?: · (.*))?$',t,re.M): seen.add(e.strip()); at[l].append(n)
    for l,n in at.items(): P[l].append((f.stem,kind,b+' ['+' '.join(n)[:120]+']'))
ents={e for f in (R/'src/layers').glob('*.ts') if '.test' not in f.name for e in re.findall(r"\bent\(\s*'([^']+)'",f.read_text())}; print('2D props drawn',len(ents),'| without a page',sorted(ents-seen))
for f in (R/'src/layers').glob('*.ts'):
    L=f.read_text().split('\n')
    for i,l in enumerate(L):
        m=re.search(r"\bent\(\s*'([^']+)'",l) or (re.search(r"^\s*'([a-z0-9]+-[\w-]+)',",l) if i and 'ent(' in L[i-1] else None)
        if m and m[1] in ents-seen:
            c=' '.join(x.strip(' /*') for x in L[max(0,i-3):i+5] if re.search(r'^\s*(//|\*|/\*)|//',x)); P[f.stem].append((m[1],'prop',f"(no page) {m[1].split('-',1)[1].replace('-',' ')}. {c[:220]}"))
print(collections.Counter(k for v in P.values() for _,k,_ in v), sum(map(len,C.values())),'critters'); print('layers without prop pages:',[l for l in C if l not in P])
if '--go' not in sys.argv: sys.exit()
def ask(job):
    l,cs=job; T=f"A trivia game draws the software stack as layers. In the layer '{l}' it shows PROPS (still objects of the scenery, each standing for a computing idea) and wants to add CRITTERS (small animated beings that visit). For every critter answer:\nbody: 'animal' (a creature, plant or person-like being), 'object with a face' (a thing brought to life), or 'object' (a thing with no face or limbs, which a player would take for a prop).\nprop: the id of the one prop of this layer that stands for the SAME computing idea, or null. A neighbouring idea is not the same.\nlook: true only if that prop also shows the same thing or picture, so the two side by side would look like a repeat.\nReply with only a JSON array of {{\"k\",\"body\",\"prop\",\"look\",\"why\"}} (why: at most 12 words), one per critter, same order.\n\nPROPS\n"+'\n'.join(f'{i}: {d}' for i,_,d in P[l])+"\n\nCRITTERS\n"+'\n'.join(f"{c['k']}: {c['name']}. Means: {c['means'][:380]} Shows: {c['shows']}" for c in cs)
    for _ in range(2):
        o=subprocess.run(['claude','-p','--model','claude-sonnet-5-6','--tools','','--no-session-persistence','--disable-slash-commands','--setting-sources','','--system-prompt','You compare drawings for a game. Reply with JSON only.','--output-format','json'],input=T,capture_output=True,text=True,cwd=S)
        try:
            r=json.loads(o.stdout); a=json.loads(re.search(r'\[.*\]',r['result'],re.S)[0]); assert [x['k'] for x in a]==[c['k'] for c in cs]; ids={i for i,_,_ in P[l]}; assert all(x['prop'] is None or x['prop'] in ids for x in a); return l,a,r['total_cost_usd']
        except Exception as x: err=x
    raise SystemExit(f'{l}: {err!r} {o.stdout[:300]} {o.stderr[:200]}')
J=[(l,cs[i:i+14]) for l,cs in C.items() for i in range(0,len(cs),14)]
with ThreadPoolExecutor(10) as ex: X=list(ex.map(ask,J))
N={c['k']:c['name'] for v in C.values() for c in v}; A=[dict(x,layer=l,name=N[x['k']]) for l,a,_ in X for x in a]; json.dump(A,open(S/'all.json','w'),indent=1)
print('cost',round(sum(c for *_,c in X),2),'| bodies',collections.Counter(x['body'] for x in A)); print('same idea',sum(bool(x['prop']) for x in A),'| looks the same too',sum(bool(x['prop'] and x['look']) for x in A))
for x in A:
    if x['prop']: print('LOOK' if x['look'] else 'idea',x['layer'],'|',x['name'],'=',x['prop'],'|',x['why'])
print('OBJECTS:',[x['layer']+': '+x['name'] for x in A if x['body']=='object'])
