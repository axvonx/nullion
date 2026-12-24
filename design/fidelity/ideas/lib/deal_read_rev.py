# python3 -I ideas/lib/deal_read_rev.py deal <outdir> <readers> [sketch,sketch]: the redraws and new ones of e*, to people who drew none of them. r<i>/a: 16 stills a card, nothing said;
# r<i>/b: another reader's share, one row per version with what it stands for (b/cases.json). Keys lie beside the folders (<outdir>/key.json).
# python3 -I ideas/lib/deal_read_rev.py merge <outdir> [<outdir> ...]: later rounds win. Writes verdicts/final.json, readings-rev.json; prints what did not come across.
import sys,json,random,pathlib
from multiprocessing import Pool
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent; V=R/'verdicts'
CASE={c['sketch']:c for d in sorted(V.glob('j?')) for c in json.loads((d/'cases.json').read_text())}; FIRST=json.loads((V/'first.json').read_text()); MOVES=json.loads((V/'moves.json').read_text())
def items():
    out={}
    for d in sorted(R.glob('e[0-9]*'),key=lambda p:int(p.name[1:])):
        W={x.get('sketch') or x.get('draw'):x for x in json.loads((d/'work.json').read_text())}
        for x in json.loads((d/'revised.json').read_text()) if (d/'revised.json').exists() else []:
            k=x['sketch']; w=W[k]; assert (d/(x['rev']+'.webp')).exists(),x; out[k]=dict(sketch=k,set=d.name,layer=w['layer'],name=x.get('name') or w['name'],means=x.get('means') or w['means'],owner=w['owner'],versions={w['start_from']:w['picture'],'rev':f"ideas/{d.name}/{x['rev']}.webp"})
        for c in json.loads((d/'final.json').read_text()) if (d/'final.json').exists() else []:
            for l in c['layers']: assert (d/(l['sketch']+'.webp')).exists(),l; out[l['sketch']]=dict(sketch=l['sketch'],set=d.name,layer=l['layer'],name=l['form'],means=c['means'],owner=dict(note='The owner asked for this one: it is their own idea.') if c.get('idea')=='owner' else None,versions={'v1':f"ideas/{d.name}/{l['sketch']}.webp"})
    return out
def card(a):
    out,rows,n=a; per=8; lines=-(-n//per); W=Image.new('RGB',(per*180,len(rows)*(lines*144+20)),(12,14,20)); dr=ImageDraw.Draw(W); y=0
    for t,p in rows:
        dr.text((4,y+4),t,fill='white'); y+=20; im=Image.open(R.parent/p)
        for i in range(n):
            im.seek(i*im.n_frames//n); f=im.convert('RGBA'); b=Image.new('RGBA',f.size,(43,48,66,255)); b.alpha_composite(f); W.paste(b.convert('RGB').resize((180,144),0),(i%per*180,y+i//per*144))
        y+=lines*144
    W.save(out)
def deal(out,n,only):
    I=items(); ks=[k for k in I if not only or k in only]; assert not only or len(ks)==len(only),set(only)-set(ks); random.Random(7).shuffle(ks); S=[ks[i::n] for i in range(n)]; key={}; jobs=[]
    for i in range(n):
        d=pathlib.Path(out)/f'r{i}'; (d/'a').mkdir(parents=True); (d/'b').mkdir(); A,B=S[i],S[(i+1)%n]; key[f'r{i}']=dict(a=A,b=B); cs=[]
        for j,k in enumerate(A,1): jobs.append((d/f'a/{j:02}.png',[(f'card {j}',I[k]['versions'].get('rev') or I[k]['versions']['v1'])],16))
        for j,k in enumerate(B,1):
            x=I[k]; jobs.append((d/f'b/{j:02}.png',[(f'version {v}',p) for v,p in x['versions'].items()],8 if len(x['versions'])>1 else 16)); cs.append(dict(card=j,layer=x['layer'],name=x['name'],means=x['means'],versions=list(x['versions']),owner=x['owner']))
        (d/'b/cases.json').write_text(json.dumps(cs,indent=1,ensure_ascii=False))
    (pathlib.Path(out)/'key.json').write_text(json.dumps(key)); print(len(ks),[len(s) for s in S])
    with Pool(4) as p: p.map(card,jobs,chunksize=4)
def merge(outs):
    I=items(); read,ver={}, {}
    for o in map(pathlib.Path,outs):
        for r,K in json.loads((o/'key.json').read_text()).items():
            for job,to in (('a',read),('b',ver)):
                J=json.loads((o/r/f'{job}.json').read_text()); assert sorted(x['card'] for x in J)==list(range(1,len(K[job])+1)),(r,job)
                for x in J: to[K[job][x['card']-1]]=x
    assert set(read)==set(ver)==set(I),(set(I)^set(ver)); F={}
    for k,v in FIRST.items(): F[k]=dict(means=v['means'],verdict=v['verdict'],reason=v['reason'],version=v['version'])
    for k,x in I.items():
        v=ver[k]; assert v['verdict'] in('keep','drop') and v['version'] in x['versions'],(k,v); F[k]=dict(means=x['means'],verdict=v['verdict'],reason=v['reason'],version=v['version'])
    (V/'final.json').write_text(json.dumps(F,indent=1,ensure_ascii=False)); (V/'readings-rev.json').write_text(json.dumps({k:dict(stranger=read[k],reviewer=ver[k]) for k in I},indent=1,ensure_ascii=False))
    for k,x in I.items():
        a,v=read[k],ver[k]; print(f"{'!!' if v['comes_across']!='yes' or v['verdict']=='drop' or v['version']!=list(x['versions'])[-1] or v.get('flaw') or a.get('flaws') or a['glance'].startswith('had') else '  '} {k} [{x['set']}] {x['name']} | {v['verdict']} {v['version']} | across {v['comes_across']}\n     means: {x['means']}\n     saw ({a['glance']}): {a['is']}. {a['happens']} | {a.get('flaws','')}\n     says: {v['reason']} | mend: {v.get('mend','')} | flaw: {v.get('flaw','')}")
if __name__=='__main__':
    if sys.argv[1]=='deal': deal(sys.argv[2],int(sys.argv[3]),sys.argv[4].split(',') if len(sys.argv)>4 else [])
    else: merge(sys.argv[2:])
