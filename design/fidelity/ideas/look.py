from PIL import Image
import sys
ids=['hermit-window','hermit-container','hermit-page','hermit-guest','hermit-nested','rabbit','boot','looper','gecko']
def sheet(suf,pick,out):
    im=Image.new('RGB',(len(pick)*225,len(ids)*180),(44,48,62))
    for r,i in enumerate(ids):
        a=Image.open(f'ideas/{i}{suf}.png')
        for c,k in enumerate(pick): f=a.crop((k*150,0,k*150+150,120)).resize((225,180),Image.NEAREST); im.paste(f,(c*225,r*180),f)
    im.save(out)
sheet('',[0,3,6,9,12,14,17,20],sys.argv[1]+'/motion.png'); sheet('-turn',range(8),sys.argv[1]+'/turn.png')
