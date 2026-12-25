#!/bin/zsh
# film.sh <dir> : film.mp4 from the pictures, and sheet.png with <n> moments (default 16)
cd $1; ffmpeg -v error -y -f concat -safe 0 -i list.txt -vf "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 20 -pix_fmt yuv420p -movflags +faststart film.mp4
n=${2:-16}; c=$(ls f | wc -l); python3 - $n $c ${3:-0} ${4:-$c} <<'P'
import sys,glob
from PIL import Image,ImageDraw
n,c,a,b=map(int,sys.argv[1:]); F=sorted(glob.glob('f/*.jpg')); ims=[]
for i in range(n):
    k=a+round(i*(b-1-a)/max(1,n-1)); im=Image.open(F[k]); s=480/im.width; im=im.resize((480,round(im.height*s))); ImageDraw.Draw(im).text((4,4),str(k),fill='white'); ims.append(im)
C=4; w,h=ims[0].size; o=Image.new('RGB',(C*w,((n+C-1)//C)*h))
for i,im in enumerate(ims): o.paste(im,(i%C*w,i//C*h))
o.save('sheet.png')
P
