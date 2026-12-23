# python3 -I ideas/lib/look.py <set> <out.png>: every sketch of a set, eight moments a row, for the coordinator's eye
import sys,pathlib
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent; F=sorted((R/sys.argv[1]).glob('*.webp')); W=Image.new('RGB',(8*170,len(F)*150),(10,10,14)); d=ImageDraw.Draw(W)
for y,p in enumerate(F):
    im=Image.open(p); d.text((4,y*150+1),f'{p.stem}  {im.n_frames/60:.1f}s',fill='white')
    for j in range(8): im.seek(int(j/8*im.n_frames)); q=im.convert('RGBA').resize((168,134),0); b=Image.new('RGBA',q.size,(43,48,66,255)); b.alpha_composite(q); W.paste(b.convert('RGB'),(j*170,y*150+14))
W.save(sys.argv[2])
