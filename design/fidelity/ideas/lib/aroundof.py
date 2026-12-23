# python3 -I ideas/lib/aroundof.py <out.png> <set/id> ...: existing all-round pictures side by side
import sys,pathlib
from PIL import Image
R=pathlib.Path(__file__).resolve().parent.parent; a=[Image.open(R/k.split('/')[0]/f"around-{k.split('/')[1]}.png").convert('RGB') for k in sys.argv[2:]]
W=Image.new('RGB',(sum(i.width for i in a),max(i.height for i in a))); x=0
for i in a: W.paste(i,(x,0)); x+=i.width
W.thumbnail((2000,1000)); W.save(sys.argv[1])
