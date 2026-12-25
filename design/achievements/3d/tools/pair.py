import sys
from PIL import Image
L=[Image.open('../out/'+f).convert('RGB') for f in sys.argv[2:]];c=int(sys.argv[1]);w=max(i.width for i in L)+8;h=max(i.height for i in L)+8
s=Image.new('RGB',(w*c,h*-(-len(L)//c)),'#333')
for n,i in enumerate(L): s.paste(i,(n%c*w,n//c*h))
s.save('../out/pair.png')
