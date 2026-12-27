# SCRATCH=<a scratch folder with ck/> python3 dj-stage-model.py draw|<n>, from the repo root with the .lavish workshop beside it
# the DJ's plate and model, leaving every other plate and pack as committed
import json,os,subprocess,sys
from PIL import Image
S=os.environ['SCRATCH']+'/'; K='audio-driver-drivers'; P='.lavish/manual-cast/props/'
m=json.load(open('src/render/models/models.json')); pl=json.loads(subprocess.check_output(['git','show','HEAD:src/render/models/cast-plates.json']))
for k,v in m['models'].items():
    if k==K: continue
    json.dump({'room':v['layer'],'k':1 if k=='crit-ghost' else 0,'t':pl[k][4],'view':v['view']},open(P+k+'.json','w'))
AT=26.0
def plate(im):
    b=im.getchannel('A').getbbox(); c=im.crop(b); c.save(f'public/cast/{K}.webp',lossless=True,quality=100,method=6); pl[K]=[*c.size,b[0],b[1],AT]
    s=dict(sorted(pl.items())); open('src/render/models/cast-plates.json','w').write('{\n'+',\n'.join(f' "{k}": {json.dumps(v)}' for k,v in s.items())+'\n}\n'); return b
def pack():
    r=subprocess.run(['zsh','.lavish/fidelity/tools/props/slot.sh','node','scripts/world3d/models.mjs','--workshop','.lavish/fidelity','--sheet',S+'ck/models.png','drivers'],capture_output=True,text=True); return r.returncode,(r.stdout+r.stderr)[-900:]
if sys.argv[1]=='draw':
    plate(Image.open(P+K+'.png').convert('RGBA')); print(pack())
else:
    look=json.load(open('src/render/models/look.json')); w,h=look['canvas']['w'],look['canvas']['h']; pw,ph=look['picture']['w'],look['picture']['h']
    im=Image.open(S+'ck/models-drivers.png').convert('RGBA'); n,cw=int(sys.argv[2]),6*w+20; x=(n%2)*cw+w+(w-pw)//2; y=(n//2)*(h+16)+16+(h-ph)//2
    c=im.crop((x,y,x+pw,y+ph)); q=c.load()
    for j in range(ph):
        for i in range(pw):
            if q[i,j][:3]==(0x8a,0x93,0xa0): q[i,j]=(0,0,0,0)
    c.save(P+K+'.png'); print('box',plate(c)); print(pack()); print(subprocess.run(['zsh','.lavish/fidelity/tools/props/slot.sh','node','scripts/world3d/reach.mjs','--workshop','.lavish/fidelity','drivers'],capture_output=True,text=True))
