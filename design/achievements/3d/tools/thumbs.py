from PIL import Image,ImageDraw,ImageFont
import json,os,shutil,math
G=['#101014','#3c3c46','#83838f','#e4e4ea']
def new(): i=Image.new('RGB',(200,130),G[0]); return i,ImageDraw.Draw(i)
T=[]
def add(n,note):
    def w(f): i,d=new(); f(d); T.append((n,i,note)); return f
    return w
arrow=lambda d,x,y,s,c: d.polygon([(x+a*s,y+b*s) for a,b in [(0,0),(0,11),(3,8.5),(5,13),(7,12),(5,7.6),(8,7.6)]],fill=c)
@add('a1','PICK: from above, fitted case; a gap in its own shape')
def f(d):
    d.rectangle((10,8,190,122),fill=G[2]);
    for r in range(2):
        for c in range(3):
            x=18+c*57;y=14+r*53;d.rectangle((x,y,x+50,y+47),fill=G[1])
            if (r,c) in((0,1),(1,0)): d.ellipse((x+12,y+10,x+38,y+38),fill=G[0])
            else: d.ellipse((x+12,y+8,x+38,y+36),fill=G[3]); 
@add('a2','charms on a chain: too small, all sway alike')
def f(d):
    d.arc((-20,-90,220,50),0,180,fill=G[2],width=3)
    for i,x in enumerate((25,60,95,130,165)): d.line((x,40,x,62),fill=G[2]);d.ellipse((x-12,60,x+12,86),fill=G[3 if i%2 else 1])
@add('a3','objects on a shelf, front on: is today\'s shelf again')
def f(d):
    for y in(60,118): d.rectangle((8,y,192,y+5),fill=G[2]); [d.rectangle((20+c*58,y-34,52+c*58,y),fill=G[3-(c%2)*2]) for c in range(3)]
@add('a4','a pocket turned out on a table: no place for what is missing')
def f(d):
    d.ellipse((5,15,195,125),fill=G[1])
    for x,y in((40,50),(80,80),(110,40),(150,70),(70,30)): d.ellipse((x,y,x+24,y+18),fill=G[3])
@add('b1','PICK: a wall of holes; more rings round the hole = rarer')
def f(d):
    d.rectangle((0,0,200,130),fill=G[2])
    for r in range(2):
        for c in range(3):
            x=34+c*66;y=36+r*62;k=(r*3+c)%4+1
            for q in range(k,0,-1): d.pieslice((x-14-q*4,y-20-q*4,x+14+q*4,y+16+q*4),180,360,fill=G[1 if q%2 else 3]);d.rectangle((x-14-q*4,y-2,x+14+q*4,y+24),fill=G[1 if q%2 else 3])
            d.pieslice((x-14,y-20,x+14,y+16),180,360,fill=G[0]);d.rectangle((x-14,y-2,x+14,y+24),fill=G[0])
            if k>1: d.ellipse((x-9,y,x+9,y+24),fill=G[3])
            else: d.point((x-3,y+8),fill=G[3]);d.point((x+4,y+8),fill=G[3])
@add('b2','cages: critters behind bars, wrong feeling')
def f(d):
    for x in(35,100,165): d.arc((x-25,30,x+25,80),180,360,fill=G[3]); [d.line((x+a,40,x+a,110),fill=G[3]) for a in(-25,-12,0,12,25)]; d.ellipse((x-12,80,x+12,108),fill=G[2])
@add('b3','a group photo: nobody can be missing from it clearly')
def f(d):
    d.rectangle((0,100,200,130),fill=G[1])
    for i,x in enumerate((20,50,85,120,150,175)): d.ellipse((x-16,60-i%3*14,x+16,104),fill=G[3-i%3])
@add('b4','drawers pulled out: the critter is hidden by its drawer')
def f(d):
    for r in range(3):
        for c in range(4): d.rectangle((6+c*48,6+r*41,50+c*48,43+r*41),fill=G[1]); 
    d.rectangle((54,47,98,96),fill=G[2]); d.ellipse((62,34,90,56),fill=G[3])
@add('c1','PICK: a cut of the stack, taller = rarer, your cursor in it')
def f(d):
    for i,(x,k) in enumerate(((34,1),(100,4),(166,7))):
        for q in range(k): 
            y=112-q*10;d.polygon([(x-24,y-10),(x,y),(x,y+9),(x-24,y-1)],fill=G[1+q%2]);d.polygon([(x+24,y-10),(x,y),(x,y+9),(x+24,y-1)],fill=G[q%2])
        y=112-(k-1)*10;d.polygon([(x-24,y-10),(x,y-20),(x+24,y-10),(x,y)],fill=G[2]);arrow(d,x-5,y-34,2.2,G[3])
@add('c2','cores lying in a box: depth reads sideways')
def f(d):
    for r in range(4):
        x=8
        for q in range(8-r*2): d.rectangle((x,14+r*28,x+20,34+r*28),fill=G[1+(q+r)%3]);x+=22
@add('c3','a ball cut open: one object only')
def f(d):
    d.ellipse((45,10,155,120),fill=G[2]);d.pieslice((55,20,145,110),270,60,fill=G[1]);d.pieslice((75,40,125,90),270,60,fill=G[3])
@add('c4','one shaft with the cursor at each depth: only fits the descents')
def f(d):
    d.rectangle((70,0,130,130),fill=G[1]); [arrow(d,85,y,2,G[3 if y<60 else 2]) for y in(8,44,84)]
F=ImageFont.load_default(11)
c=Image.new('RGB',(4*310,3*160),'#0b0a10');d=ImageDraw.Draw(c)
for n,(k,i,t) in enumerate(T): x,y=n%4*310,n//4*160;c.paste(i,(x+6,y+6));d.text((x+6,y+140),k+'  '+t[:52],font=F,fill='#ffe25a' if 'PICK' in t else '#aaa')
os.makedirs('../thumbs',exist_ok=True);c.save('../thumbs/sheet.png')
# prune the references to those the takes cite
R='../refs/';keep='a_instruments a_cabinet a_netsuke a_bottle b_columbarium b_portal b_lion b_birdcage c_cameo c_canyon'.split();nk={'n_ice2':'c_ganymede','n_drill0':'c_drillpit','n_core2':'a_corebits','n_layers3':'c_strata','n_icicle1':'c_icicle','n_sts0':'a_gold'}
L=[o for o in json.load(open(R+'refs.json')) if o['id'] in keep]
for o in json.load(open(R+'nasa.json')):
    if o['id'] in nk: os.rename(R+o['id']+'.jpg',R+nk[o['id']]+'.jpg');o['id']=nk[o['id']];L.append(o)
p='/Users/axvon/nullion/.lavish/fidelity/archive/round3-unpicked/ring-3/c/refs/sect-1.jpg'
shutil.copy(p,R+'c_transistor.jpg');L.append(dict(id='c_transistor',title='2N3904 transistor cross section',author='TubeTimeUS',licence='CC BY-SA 4.0',url='https://commons.wikimedia.org/wiki/File:2N3904_transistor_cross_section.jpg'))
ids={o['id'] for o in L}
for f in os.listdir(R):
    if f.rsplit('.',1)[0] not in ids and f!='refs.json': os.remove(R+f)
json.dump(L,open(R+'refs.json','w'),indent=1)
s=Image.new('RGB',(6*250,3*200))
for i,o in enumerate(sorted(L,key=lambda o:o['id'])): im=Image.open(R+o['id']+'.jpg').convert('RGB');im.thumbnail((246,196));s.paste(im,(i%6*250,i//6*200))
s.save('../out/refs-check.png');print(len(L))
