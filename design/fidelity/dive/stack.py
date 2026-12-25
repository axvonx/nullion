import sys
from PIL import Image
o,*F=sys.argv[1:]; I=[Image.open(f).convert('RGB') for f in F]; n=6;w,h=532,301
O=Image.new('RGB',(3*w,2*h*len(I)))
for r,i in enumerate(I):
    for k in range(n): O.paste(i.crop((k*w,0,k*w+w,h)),(k%3*w,(r*2+k//3)*h))
O.save(o)
