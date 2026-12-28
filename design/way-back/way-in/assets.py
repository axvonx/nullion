import re,glob,os,json
from PIL import Image
S='/private/tmp/claude-501/s/833372891462/scratchpad/cap/';P='/Users/axvon/nullion/public/world/'
for d in ('hud','loops','stills'): os.makedirs(d,exist_ok=True)
src=open('/Users/axvon/nullion/src/core/layers.ts').read().split('\n')[92:132]
L=[m.groups() for l in src for m in [re.search(r"id: '([^']+)', name: '([^']+)'",l)] if m];json.dump(L,open('layers.json','w'),ensure_ascii=False);print(len(L))
for k,(w,h,top) in {'wide':(480,300,188),'phone':(195,422,228)}.items():
    for i in [l[0] for l in L]+['kernel']:
        f=glob.glob(f'{P}still-{i}-{k}.*.webp');f.sort(key=os.path.getmtime,reverse=True);assert f,(i,k);Image.open(f[0]).convert('RGB').crop((0,top,w,top+h)).save(f'stills/{i}-{k}.webp',quality=82,method=6)
    for r in 'application runtime libraries userspace kernel drivers firmware'.split():
        W=Image.new('RGB',(w,h*6))
        for n in range(6): W.paste(Image.open(f'{S}{k}-{r}-{n}.png').convert('RGB').resize((w,h),0 if k=='phone' else Image.BOX),(0,h*n))
        W.save(f'loops/{r}-{k}.webp',quality=80,method=6)
    c=Image.open(f'{S}{k}-hud-card.png').convert('RGBA');c.save(f'hud/{k}-hud-card.png',optimize=True)
    s=Image.open(f'{S}{k}-hud-stowed.png').convert('RGBA');low=s.crop((0,h if k=='phone' else 600,s.width,s.height));b=low.getbbox();y0=s.height-low.height;print(k,'show',b[0],b[1]+y0,b[2],b[3]+y0);low.crop(b).save(f'hud/{k}-show.png')
m=Image.open(S+'wide-hud-card.png').convert('RGB').crop((556,12,724,37));m.resize((168*6,150),0).save(S+'../slots.png')

# the layers' own accent colours, as on the end card
T={}
for i in [l[0] for l in L]+['kernel']:
    m=re.search(r"accent: '(#[0-9a-fA-F]{6})'",open(f'/Users/axvon/nullion/src/layers/{i}.ts').read());T[i]=m[1] if m else '#ff5f56' if i.startswith('kernel') else '#55ffff' if i=='bus-fabric' else None;assert T[i],i
json.dump(T,open('tint.json','w'))
