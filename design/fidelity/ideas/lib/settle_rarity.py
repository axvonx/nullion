# python3 -I ideas/lib/settle_rarity.py <readable.json ...>: the readings of the rarity round (g*), later files win, on top of readable/round2.json -> readable/final.json. Fails if a drawing of this round was never read, or was drawn again after it was read.
import json,sys,pathlib,re
R=pathlib.Path(__file__).resolve().parent.parent; out=json.loads((R/'readable/round2.json').read_text()); two={}; bad=[]
for f in map(pathlib.Path,sys.argv[1:]):
    for k,x in json.loads(f.read_text()).items(): two[k]=(x,f.stat().st_mtime)
want={x['sketch']:(x['kind'],f.parent/(x['redo']+'.webp')) for f in R.glob('[gh][0-9]*/redo.json') for x in json.loads(f.read_text())}|{l['sketch']:('v1',f.parent/(l['sketch']+'.webp')) for f in R.glob('[gh][0-9]*/final.json') for c in json.loads(f.read_text()) for l in c['layers']}
for k,(v,p) in want.items():
    if k not in two or two[k][0]['version']!=v: bad.append(f'{k}: never read'); continue
    if p.stat().st_mtime>two[k][1]: bad.append(f'{k}: drawn again after it was read')
    x=two[k][0]; x['took_for']=x['took_for'].strip('. '); assert not re.search('(?i)loop[01]',x['took_for']),x['took_for']; out.setdefault(k,{})[v]=x
(R/'readable/final.json').write_text(json.dumps(out,indent=1,ensure_ascii=False)); print(len(want),'drawn this round;','\n'.join(bad) or 'all read'); sys.exit(bool(bad))
