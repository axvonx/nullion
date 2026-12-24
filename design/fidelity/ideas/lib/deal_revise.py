# python3 -I ideas/lib/deal_revise.py: the reviewers' work lists -> e0 ... e<n> (work.json and a sheet of the version to start from, per artist), with the coordinator's
# rulings where reviewers of different layers clashed. Also writes verdicts/moves.json (sketch -> its new layer) and verdicts/first.json (all verdicts, rulings applied).
import json,pathlib,re
from multiprocessing import Pool
from deal_verdicts import sheet
R=pathlib.Path(__file__).resolve().parent.parent; F=R.parent; V=R/'verdicts'
CASE={c['sketch']:c for d in sorted(V.glob('j?')) for c in json.loads((d/'cases.json').read_text())}; VD={v['sketch']:v for d in sorted(V.glob('j?')) for v in json.loads((d/'verdicts.json').read_text())}; ADD=[a for d in sorted(V.glob('j?')) for a in json.loads((d/'additions.json').read_text())]
STAY={ # reviewers wanted these moved; they stay
 'raccoon-kernel':'Stay in the kernel layer.','heron-kernel':'Stay in the kernel layer.'}
NOT_ADDED={'Too-many-tabs dinosaur','The handle rattler'} # the browser is full; the key keeper already brings the spinlock to the scheduler
for k in STAY: VD[k]['work_kind']='redraw'; VD[k]['work']=re.sub(r'^Move it to Memory management\. ','',VD[k]['work'])
VD['raccoon-kernel']['reason']='The clearest action in this layer, and a raccoon washing things needs no explaining. It could also live in Memory management, but in the daily game this layer stands for the whole kernel.'
VD['heron-kernel']['reason']='A famous piece of Linux, and a heron taking the biggest one is the right gesture. It could also live in Memory management, but in the daily game this layer stands for the whole kernel.'
b=VD['blobfish-microcode']; b.update(verdict='keep',sure='close',work_kind='none',work='',reason='It is the last of the three depths you asked for, so it stays with the other two. One reviewer would drop it: alone it is a grey fish with three words, and microcode can still be patched, so “set” is not quite true.')
MOVE={k:v['fits'].split(' in ')[1].strip() for k,v in VD.items() if v['work_kind']=='move' and v['verdict']=='keep'}
COPY={'runaway-quill-libraries':('kernel-mm','runaway-quill-mm'),'book-gap-libraries':('kernel-mm','book-gap-mm'),'hoop-snake-runtime':('libraries','hoop-snake-libs')}
code={}
for f in sorted(R.glob('[abcd][0-9]*/sketches.js')):
    for s in re.findall(r"sketch\('([^']+)'",f.read_text()): code[s]=str(f.relative_to(F))
SRC={}
for f in R.glob('[abc][0-9]*/final.json'):
    for c in json.loads(f.read_text()):
        for l in c['layers']: SRC[l['sketch']]=f'ideas/{f.parent.name}/sketches.js'
SIM={x['sketch']:(x['simple'],f.parent.name) for f in R.glob('c[0-9]*/simple.json') for x in json.loads(f.read_text())}; SG={x['sketch']:(x['sign'],f.parent.name) for f in R.glob('d[0-9]*/signs.json') for x in json.loads(f.read_text())}; IDX=json.loads((R/'versions/index.json').read_text())
def pic(k,v): # picture and code of a version
    if v=='simple': s,d=SIM[k]; return f'ideas/{d}/{s}.webp',f'ideas/{d}/sketches.js',False
    if v=='sign': s,d=SG[k]; return f'ideas/{d}/{s}.webp',f'ideas/{d}/sketches.js',False
    n=len(IDX.get(k,[])); p=f'ideas/versions/{k}/{v}.webp'; return (p if n else SRC[k].replace('sketches.js',k+'.webp')),SRC[k],bool(n) and v!=f"v{IDX[k][-1]['v']}"
W={}
for k,v in VD.items():
    if v['verdict']!='keep' or v['work_kind']=='none': continue
    c=CASE[k]; p,cd,old=pic(k,v['version']); l=MOVE.get(k,c['layer'])
    base=dict(name=c['name'],start_from=v['version'],picture=p,code=cd,older=old,means=v['means'],does_now=c['does'],look=c['look'],reviewer=v['reason'],work=v['work'],owner=c['owner'],strangers=c['strangers'],missed=c['missed'])
    W.setdefault(l,[]).append(dict(kind='new idea' if v['work_kind']=='new idea' else 'redraw',draw=k+'--rev',sketch=k,layer=l,moved_from=c['layer'] if k in MOVE else '',**base))
    if k in COPY: l2,i=COPY[k]; W.setdefault(l2,[]).append(dict(kind='copy',draw=f'{i}-{l2}',creature=i,layer=l2,cousin_of=k,**base))
for a in ADD:
    if a['name'] not in NOT_ADDED: W.setdefault(a['layer'],[]).append(dict(kind='new',**a))
if __name__=='__main__':
    G=[['internet','browser'],['application','bytecode'],['jit','linker'],['runtime'],['libraries'],['userspace','kernel-block'],['kernel','ept'],['kernel-entry','kernel-vfs'],['kernel-mm'],['kernel-sched','kernel-arch'],['drivers','bus-fabric'],['firmware','vmm'],['ring-1','smram','ring-3'],['ring-2','me-minix-kern'],['me-minix-user','microcode'],['uarch'],['rtl','cmos'],['litho','bandgap','landauer']]
    assert sorted(sum(G,[]))==sorted({c['layer'] for c in CASE.values()}); jobs=[]
    (V/'moves.json').write_text(json.dumps(MOVE,indent=1)); (V/'first.json').write_text(json.dumps(VD,indent=1,ensure_ascii=False)); print('moves',MOVE)
    for i,g in enumerate(G):
        L=[x for l in g for x in W.get(l,[])]; d=R/f'e{i}'; d.mkdir(exist_ok=True); (d/'work.json').write_text(json.dumps(L,indent=1,ensure_ascii=False)); jobs.append((d/'start.png',[(f"{x['name']}  [{x['start_from']}]",x['picture']) for x in L if x['kind']!='new'])); print(d.name,g,len(L),'new',sum(x['kind']=='new' for x in L))
    print('work',sum(map(len,W.values())),'keep',sum(v['verdict']=='keep' for v in VD.values()),'drop',sum(v['verdict']=='drop' for v in VD.values()))
    with Pool(4) as p: p.map(sheet,jobs)
