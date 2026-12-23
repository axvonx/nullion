# python3 -I ideas/lib/revcards.py deal <outdir> <seed> <readers> [sketch,...]: review cards, one per critter, versions shuffled, dealt to <readers> folders (r01 ...).
# <outdir>-key.json, next to the folder, says which is which: { r01: { "001": { sketch, "A": "v2", ... } } }
import sys,json,random,pathlib,collections
from multiprocessing import Pool
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent
def allv():
    VI=json.loads((R/'versions/index.json').read_text()); SI={x['sketch']:(f.parent.name,x['simple']) for f in R.glob('c[0-9]*/simple.json') for x in json.loads(f.read_text())}; SG={x['sketch']:(f.parent.name,x['sign']) for f in R.glob('d[0-9]*/signs.json') for x in json.loads(f.read_text())}; o={}
    for f in sorted(R.glob('[abc][0-9]*/final.json')):
        for c in json.loads(f.read_text()):
            for l in c['layers']:
                s=l['sketch']; o[s]={f"v{x['v']}":R/f"versions/{s}/v{x['v']}.webp" for x in VI.get(s,[])} or {'v1':f.parent/f'{s}.webp'}
                if s in SI: o[s]['simple']=R/SI[s][0]/f'{SI[s][1]}.webp'
                if s in SG: o[s]['sign']=R/SG[s][0]/f'{SG[s][1]}.webp'
    return o
def card(a):
    path,vs=a; W=Image.new('RGB',(8*188+24,len(vs)*154),(10,10,14)); d=ImageDraw.Draw(W)
    for y,(k,p) in enumerate(vs):
        im=Image.open(p); d.text((8,y*154+66),k,fill='white')
        for j in range(8):
            im.seek(int(j/8*im.n_frames)); q=im.convert('RGBA'); b=Image.new('RGBA',q.size,(43,48,66,255)); b.alpha_composite(q); W.paste(b.convert('RGB').resize((186,149),0),(24+j*188,y*154+2))
    W.save(path)
if __name__=='__main__':
    out=pathlib.Path(sys.argv[2]); rnd=random.Random(int(sys.argv[3])); n=int(sys.argv[4]); V=allv(); ids=sys.argv[5].split(',') if len(sys.argv)>5 else sorted(V); rnd.shuffle(ids); key=collections.defaultdict(dict); jobs=[]
    for i,s in enumerate(ids):
        r=f'r{i%n+1:02d}'; c=f'{i//n+1:03d}'; (out/r).mkdir(parents=True,exist_ok=True); ks=list(V[s]); rnd.shuffle(ks); m=dict(zip('ABCDEFG',ks)); key[r][c]=dict(m,sketch=s); jobs.append((out/r/f'{c}.png',[(a,V[s][k]) for a,k in m.items()]))
    with Pool(4) as p: p.map(card,jobs,chunksize=8)
    pathlib.Path(str(out)+'-key.json').write_text(json.dumps(key)); print(len(jobs),'cards for',n,'reviewers')
