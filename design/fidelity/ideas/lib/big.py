# python3 -I ideas/lib/big.py <out.png> <set/sketch> ...: twelve stills of each loop at double size, to look at closely
import sys,pathlib
from PIL import Image
R=pathlib.Path(__file__).resolve().parent.parent; P=sys.argv[2:]; W=Image.new('RGB',(12*225,len(P)*180),(43,48,66))
for r,s in enumerate(P):
    im=Image.open(R/f'{s}.webp')
    for i in range(12): im.seek(i*im.n_frames//12); f=im.convert('RGBA').resize((225,180),0); W.paste(f,(i*225,r*180),f)
W.save(sys.argv[1])
