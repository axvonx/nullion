# python3 -I ideas/lib/deal_read_signs.py <outdir> <seed> <readers> [id,...]: per reader r1 ...: a/ blind cards (16 stills) and b/ version cards, never the same critter in both. Each sign gets two readings of each kind.
# <outdir>-key.json, next to the folder, says which is which.
import sys,json,random,pathlib
from multiprocessing import Pool
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent; sys.path.insert(0,str(R/'lib')); import revcards
def blind(a):
    out,p=a; im=Image.open(p); N=im.n_frames; o=Image.new('RGB',(1200,960),(43,48,66)); g=ImageDraw.Draw(o)
    for i in range(16): im.seek(i*N//16); f=im.convert('RGBA').resize((300,240),0); o.paste(f,(i%4*300,i//4*240),f); g.text((i%4*300+6,i//4*240+4),str(i+1),fill=(150,160,185))
    o.save(out)
if __name__=='__main__':
    out=pathlib.Path(sys.argv[1]); rnd=random.Random(int(sys.argv[2])); n=int(sys.argv[3]); V=revcards.allv(); S=[s for s in V if 'sign' in V[s]]
    if len(sys.argv)>4: only=set(sys.argv[4].split(',')); assert only<=set(S),only-set(S); S=[s for s in S if s in only]
    rnd.shuffle(S); key={f'r{r+1}':{'a':{},'b':{}} for r in range(n)}; J1=[]; J2=[]; assert n>=4
    for i,s in enumerate(S):
        for job,who in (('a',(i,i+1)),('b',(i+2,i+3))):
            for w in who:
                r=f'r{w%n+1}'; K=key[r][job]; c=f'{len(K)+1:03d}'; d=out/r/job; d.mkdir(parents=True,exist_ok=True)
                if job=='a': K[c]=s; J1.append((d/f'{c}.png',V[s]['sign']))
                else: ks=list(V[s]); rnd.shuffle(ks); m=dict(zip('ABCDEFG',ks)); K[c]=dict(m,sketch=s); J2.append((d/f'{c}.png',[(a,V[s][k]) for a,k in m.items()]))
    with Pool(4) as p: p.map(blind,J1,4); p.map(revcards.card,J2,4)
    pathlib.Path(str(out)+'-key.json').write_text(json.dumps(key)); print(len(S),'critters;',{r:(len(k['a']),len(k['b'])) for r,k in key.items()})
