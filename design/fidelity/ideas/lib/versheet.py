# python3 -I ideas/lib/versheet.py [layer ...]: ideas/simple/sheets/<layer>.png, six moments of every version of every sketch in the layer (newest last), from ideas/versions
import json,pathlib,sys
from multiprocessing import Pool
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent; O=R/'simple/sheets'
def layers():
    by={}
    for f in sorted(R.glob('[ab][0-9]*/final.json'),key=lambda p:(p.parent.name[0]!='b',p.parent.name)):
        for c in json.loads(f.read_text()):
            for l in c['layers']: by.setdefault(l['layer'],[]).append(l['sketch'])
    return by
def one(a):
    l,ids,idx,gone=a; rows=[(k,v['v'],len(idx[k])) for k in ids for v in idx[k]]
    W=Image.new('RGB',(6*184,len(rows)*160),(10,10,14)); d=ImageDraw.Draw(W)
    for y,(k,v,n) in enumerate(rows):
        im=Image.open(R/f'versions/{k}/v{v}.webp'); d.text((4,y*160+1),f'{k}  v{v} of {n}'+('  (now on the page)' if v==n and k not in gone else '')+('  (taken off the page)' if k in gone else ''),fill='white')
        for j in range(6):
            im.seek(int((j+.5)/6*im.n_frames)); p=im.convert('RGBA'); b=Image.new('RGBA',p.size,(43,48,66,255)); b.alpha_composite(p); W.paste(b.convert('RGB').resize((180,144),0),(j*184,y*160+14))
    W.save(O/f'{l}.png'); return l,len(rows)
if __name__=='__main__':
    O.mkdir(parents=True,exist_ok=True); by=layers(); idx=json.loads((R/'versions/index.json').read_text()); gone=json.loads((R/'replaced.json').read_text()); want=sys.argv[1:] or list(by)
    with Pool(4) as p: print(p.map(one,[(l,by[l],idx,gone) for l in want],chunksize=1))
