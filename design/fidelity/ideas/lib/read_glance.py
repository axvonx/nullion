# python3 ideas/lib/read_glance.py <outdir> [--only sk,sk] [--src sk=path,...] [--gone]: how readable is every critter in play, to somebody who knows computing and the layer but nothing about this project?
# Blind by construction: each reading is a lean `claude -p` call (no settings, memory or tools) that gets pictures and the layer's name. Each step is its own call:
#   see0, see1: three stills across one second, at two different moments. loop0, loop1: the whole loop with a clock, no name. named0, named1: the same with its name, as a player who taps it would have. judge: text only, compares all that with the truth.
# The rule (owner, 2026-12-23): what it is and does is clear at once, and the meaning clicks then or with the name; else its point comes quickly, counted from whenever you scroll in. Rare ones get more time. Charm can be enough.
# Writes <outdir>/<step>/*.json (kept, so a rerun only does what is missing) and <outdir>/readable.json. --gone reads the removed ones too, to compare with the owner's own drops.
import sys,re,json,html,base64,io,pathlib,subprocess,random,tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent; F=R.parent; O=pathlib.Path(sys.argv[1]); O.mkdir(parents=True,exist_ok=True); arg=lambda k:sys.argv[sys.argv.index(k)+1].split(',') if k in sys.argv else []
MODEL='claude-sonnet-5-6'; ASK=['claude','-p','--model',MODEL,'--tools','','--input-format','stream-json','--output-format','stream-json','--verbose','--no-session-persistence','--disable-slash-commands','--setting-sources','','--system-prompt',
 'You know computing well, from web pages down to transistors. You describe small animations plainly and honestly, first impressions included. Reply with only the JSON asked for, no code fences.']
WHAT=dict(internet='networks and protocols',browser='web browsers and pages',application='desktop and phone programs and their windows',bytecode='compiled bytecode and its interpreter',jit='a just-in-time compiler',runtime='a language runtime: memory, objects, errors',libraries='code libraries and packages',
 linker='linking and loading programs',userspace='operating system userspace: processes, shell commands, daemons',kernel='the operating system kernel')
LIMIT=dict(common=3,uncommon=4,rare=6,epic=8,legendary=10,mythic=99,error=8) # seconds from any moment to the point. A guess until seen in the game.
def cards():
    h=(F/('critter-ideas-draft.html' if '--draft' in sys.argv else 'critter-ideas.html')).read_text(); out=[]; un=lambda t:html.unescape(re.sub('<[^>]+>','',t))
    for sid,s in re.findall(r'<section id="([^"]+)"[^>]*>(.*?)</section>',h,re.S):
        if sid in('share','rarity'): continue
        s=s.split('<details class="off ">')[0]; nm=un(re.search(r'<h2>(.*?)</h2>',s)[1])
        for a in re.findall(r'<article class="t.*?</article>',s,re.S):
            if '<article class="t gone' in a and '--gone' not in sys.argv and '--quick' not in sys.argv: continue
            g=lambda p:html.unescape(re.search(p,a,re.S)[1]); src=g(r'class="sp"[^>]*src="([^"]*)"'); p=pathlib.Path(src); look=re.search(r'</p><p>(.*?)</p>',a[a.index('<summary>More about it'):],re.S)[1]
            out.append(dict(sketch=re.sub('--.*','',p.parent.name if 'versions/' in src else p.stem),name=g(r'data-n="([^"]*)"'),rarity=g(r'data-r="([^"]*)"'),version=g(r'data-v="([^"]*)"'),layer=sid,place=nm,src=src,means=un(g(r'<b>What it means</b>(.*?)</p>')).strip(),truth=(un(g(r'<p class="does">(.*?)</p>'))+' '+un(look)).strip()))
    only=arg('--only'); alt=dict(x.split('=') for x in arg('--src')); out=[c for c in out if not only or c['sketch'] in only]
    for c in out: c['src']=alt.get(c['sketch'],c['src'])
    if '--quick' in sys.argv: # the quicker redraws of these sets (f0,f1,...), under their own names
        Q={x['sketch']:dict(x,dir=d) for d in arg('--quick') for x in json.loads((R/d/'quick.json').read_text()) if not only or x['sketch'] in only}; assert set(Q)<={c['sketch'] for c in out},set(Q)-{c['sketch'] for c in out}
        out=[dict(c,name=q.get('name') or c['name'],version='quick',src=f"ideas/{q['dir']}/{q['quick']}.webp",means=q.get('means') or c['means'],truth=q['differs']) for c in out if (q:=Q.get(c['sketch']))]
    assert not only or {c['sketch'] for c in out}==set(only),set(only)-{c['sketch'] for c in out}; return out
def pic(c,kind):
    im=Image.open(F/c['src']); n=im.n_frames; im.seek(1); im.load(); ms=im.info.get('duration') or 1000/60; sec=n*ms/1000; fr=lambda t:int(t/sec*n)%n; see=kind[:3]=='see'; at=.3 if kind=='see0' else .75
    T=[sec*at+i*.5 for i in range(3)] if see else [i*.5 for i in range(int(sec*2+.01))]; col=3 if see else 4; h=180 if see else 196; W=Image.new('RGB',(col*225,-(-len(T)//col)*h),(12,14,20)); d=ImageDraw.Draw(W)
    for i,t in enumerate(T):
        im.seek(fr(t)); f=im.convert('RGBA'); b=Image.new('RGBA',f.size,(43,48,66,255)); b.alpha_composite(f); x,y=i%col*225,i//col*h
        if not see: d.text((x+4,y+2),f'{t:.1f} s',fill='white'); y+=16
        W.paste(b.convert('RGB').resize((223,178),0),(x,y))
    q=io.BytesIO(); W.save(q,'PNG'); return base64.b64encode(q.getvalue()).decode(),round(sec,1)
def call(content):
    msg=json.dumps(dict(type='user',message=dict(role='user',content=content))); why=''
    for _ in range(3):
        r=subprocess.run(ASK,input=msg,capture_output=True,text=True,cwd=tempfile.gettempdir(),timeout=400)
        try: e=json.loads(r.stdout.strip().split('\n')[-1]); assert not e.get('is_error'),e; t=e['result']; return json.loads(re.search(r'[\[{].*[\]}]',t,re.S)[0]),e['total_cost_usd']
        except Exception as x: why=f'{x!r} {r.stdout[-400:]} {r.stderr[-300:]}'
    raise SystemExit(f'call failed three times: {why}')
place=lambda c:c['place']+(f" ({WHAT[c['layer']]})" if c['layer'] in WHAT else '')
GAME='It is a small animated creature in a computing game whose places are the layers of the software and hardware stack; each stands for one idea from the place it lives in.'
LOOP='''For each: {"card": n, "is": "what it looks like, a few words", "happens": "what literally happens, one sentence", "guess": "the computing idea of that place it stands for, as precisely as you can, one sentence; \\"no idea\\" if none comes", "sure": "yes|somewhat|no",
 "beats": [[start, end], ...] the shortest stretches, in seconds, that each make the point by themselves, for somebody who saw nothing before; if one still makes it, start and end are the same; list every time it is made in the loop,
 "fun": 1 to 5, how much you would enjoy watching it on a phone even if it meant nothing (1 dull or confusing, 3 fine, 5 a delight; be strict, most are 3),
 "extra": "what could be left out without losing the point; empty if nothing"}'''
Q=dict(see='You see each creature for one second (three stills, half a second apart), as if you had just scrolled to it. '+GAME+''' Say what you would tell a friend after that one second.
For each: {"card": n, "is": "what it is, a few words", "doing": "what it is doing, a few words"}''',loop='Each picture is one looping animation, a still every half second with its time. '+GAME+'\n'+LOOP,named='Each picture is one looping animation, a still every half second with its time. '+GAME+' You are told its name, as a player is.\n'+LOOP)
def read(k,cs):
    kind=k[:-1]; f=O/k/(re.sub(r'\W+','_',cs[0]['sketch'])+f'-{len(cs)}.json'); f.parent.mkdir(exist_ok=True); names=[c['sketch'] for c in cs]
    if f.exists() and (d:=json.loads(f.read_text()))['of']==[[c['sketch'],c['src']] for c in cs]: return d['cost']
    body=[]
    for i,c in enumerate(cs,1): p,s=pic(c,k); body+=[dict(type='text',text=f'Card {i}. Lives in: {place(c)}.'+(f' Its name: {c["name"]}.' if kind=='named' else '')+('' if kind=='see' else f' The loop is {s} s long.')),dict(type='image',source=dict(type='base64',media_type='image/png',data=p))]
    a,cost=call(body+[dict(type='text',text=Q[kind]+f'\nReply with a JSON list of {len(cs)} objects, one per card. The cards have nothing to do with each other.')]); assert [x['card'] for x in a]==list(range(1,len(cs)+1)),a
    f.write_text(json.dumps(dict(of=[[c['sketch'],c['src']] for c in cs],cost=cost,a=dict(zip(names,a))),indent=1,ensure_ascii=False)); return cost
def got(k,C):
    src={c['sketch']:c['src'] for c in C}; out={}
    for f in (O/k).glob('*.json'):
        d=json.loads(f.read_text())
        for s,p in d['of']:
            if src.get(s)==p: out[s]=d['a'][s]
    return out
KEYS=['loop0','loop1','named0','named1']
def judge(cs,X):
    f=O/'judge'/(re.sub(r'\W+','_',cs[0]['sketch'])+f'-{len(cs)}.json'); f.parent.mkdir(exist_ok=True)
    L=[dict(card=i,lives_in=place(c),shows=c['truth'],meant=c['means'],seen={k:X[k][c['sketch']]['is']+'; '+X[k][c['sketch']]['doing'] for k in('see0','see1')},guesses={k:X[k][c['sketch']]['guess'] for k in KEYS}) for i,c in enumerate(cs,1)]
    if f.exists() and (d:=json.loads(f.read_text()))['q']==L: return d['cost']
    a,cost=call([dict(type='text',text='People looked at small animated creatures. "shows" is what is really drawn (it may describe another version of the same creature: judge by the creature and the action, not by details), "meant" is what it stands for.\n'
     '"seen": what two people saw in one second. Grade each: "yes" (the right creature or thing, and a sensible account of what it is doing at that moment), "partly" (the thing or the action is wrong or vague), "no".\n'
     '"guesses": what four people took it to stand for. Grade each: "same" (names the same idea, in any words), "near" (a close relative, or a broader idea that contains it), "other". Be strict: a neighbouring mechanism is near, not same.\n'
     '"took_for": what loop0 and loop1 took it to stand for, in at most eight plain words, for somebody reading the results: just the idea itself; A, or B if they differ; never the words loop0, loop1 or both.\nReply with a JSON list, one object per card: {"card": n, "see0": ..., "see1": ..., "loop0": ..., "loop1": ..., "named0": ..., "named1": ..., "took_for": ...}\n'+json.dumps(L,ensure_ascii=False))])
    assert [x['card'] for x in a]==list(range(1,len(cs)+1)) and all(x[k] in('same','near','other') for x in a for k in KEYS) and all(x[k] in('yes','partly','no') for x in a for k in('see0','see1')),a
    f.write_text(json.dumps(dict(q=L,of=[[c['sketch'],c['src']] for c in cs],cost=cost,a={c['sketch']:x for c,x in zip(cs,a)}),indent=1,ensure_ascii=False)); return cost
def wait(beats,sec): # seconds until the point has been made, for somebody who arrives at any moment of the loop: (typical, longest)
    W=[]
    for i in range(200):
        t=i/200*sec; W.append(min((s if s>=t-1e-6 else s+sec)+(e-s if e>=s else e+sec-s)-t if not(s==e and abs(s-t)<.25) else 0 for s,e in beats))
    return sum(W)/len(W),max(W)
def main():
    C=cards(); print(len(C),'critters',flush=True); random.Random(3).shuffle(C); ch=lambda L,n:[L[i:i+n] for i in range(0,len(L),n)]; D=C[:]; random.Random(9).shuffle(D)
    with ThreadPoolExecutor(12) as ex:
        js=[ex.submit(read,k,c) for k,L,n in(('see0',C,6),('see1',D,6),('loop0',C,4),('loop1',D,4),('named0',C,4),('named1',D,4)) for c in ch(L,n)]; cost=sum(j.result() for j in js); print('read',round(cost,2),flush=True)
        X={k:got(k,C) for k in['see0','see1']+KEYS}; js=[ex.submit(judge,c,X) for c in ch(C,8)]; cost+=sum(j.result() for j in js)
    J=got('judge',C); out={}
    for c in C:
        s=c['sketch']; j=J[s]; _,sec=pic(c,'see0'); good=[k for k in KEYS if j[k]=='same'] or [k for k in KEYS if j[k]=='near'] or KEYS; ws=[wait([(float(a),float(b)) for a,b in X[k][s]['beats']] or [(0,sec)],sec) for k in good]; med=lambda v:sorted(v)[len(v)//2]
        see='yes' if [j['see0'],j['see1']].count('yes')==2 else 'no' if 'yes' not in(j['see0'],j['see1']) else 'partly'
        alone=sum(j[k]=='same' for k in('loop0','loop1')); named=sum(j[k]=='same' for k in('named0','named1')); clicks='alone' if alone==2 else 'named' if named==2 or alone+named>=2 else 'partly' if any(j[k]!='other' for k in KEYS) else 'no'
        typ,far=round(med([w[0] for w in ws]),1),round(med([w[1] for w in ws]),1); fun=round(sum(float(X[k][s]['fun']) for k in KEYS)/4,1); quick=far<=LIMIT[c['rarity']]; clear=see=='yes' and clicks in('alone','named')
        rule='clear' if clear else 'quick' if quick and see!='no' and clicks in('alone','named') else 'charm' if fun>=3.75 and see!='no' and clicks!='no' else 'mend' if fun>=3 or see!='no' and clicks in('alone','named') else 'cut'
        out[s]=dict(name=c['name'],layer=c['layer'],rarity=c['rarity'],version=c['version'],src=c['src'],seconds=sec,rule=rule,sees=see,clicks=clicks,wait=typ,longest=far,quick=quick,fun=fun,took_for=j['took_for'],grades={k:j[k] for k in['see0','see1']+KEYS},reads={k:X[k][s] for k in X})
    assert len(out)==len(C); (O/'readable.json').write_text(json.dumps(out,indent=1,ensure_ascii=False)); import collections; print({k:dict(collections.Counter(x[k] for x in out.values())) for k in('rule','sees','clicks','quick')},'cost',round(cost,2))
if __name__=='__main__': main()
