# python3 -I ideas/lib/deal_quick.py: critters whose reading failed the rule (readable/round1.json: 'mend' or 'cut') -> work.json and start.png for f0 ... f11, neighbouring layers together.
import json,pathlib,re
from PIL import Image,ImageDraw
R=pathlib.Path(__file__).resolve().parent.parent; F=R.parent; D=json.loads((R/'readable/round1.json').read_text()); P={v['sketch']:v for v in json.loads((R/'reviews/picks.json').read_text()).values()}; V=json.loads((R/'verdicts/final.json').read_text())
G=[['internet','browser','application'],['bytecode','jit','linker'],['libraries'],['runtime','userspace'],['kernel','kernel-entry','kernel-vfs','kernel-mm'],['kernel-block','kernel-sched','kernel-arch'],['drivers','bus-fabric','ept'],['firmware'],['ring-1','ring-2','ring-3'],['smram','me-minix-user','me-minix-kern'],['microcode','uarch','rtl'],['cmos'],['litho','bandgap','landauer']]
code={}
for f in sorted(R.glob('[a-e]*/*.js')):
    for s in re.findall(r"sketch\('([^']+)'",f.read_text()): code[s]=str(f.relative_to(F))
def src(p): # ideas/e3/x--rev.webp or ideas/versions/<sketch>/v2.webp
    q=pathlib.Path(p); sk=q.parent.name if 'versions/' in p else q.stem; return code[sk],'versions/' in p
W=[(k,v) for k,v in D.items() if v['rule'] in('mend','cut') and P.get(k,{}).get('pick')!='drop']; assert set(v['layer'] for _,v in W)<=set(sum(G,[])); n=0
for i,g in enumerate(G):
    d=R/f'f{i}'; d.mkdir(exist_ok=True); L=[]
    for k,v in sorted(((k,v) for k,v in W if v['layer'] in g),key=lambda a:g.index(a[1]['layer'])):
        c,old=src(v['src']); o=P.get(k); L.append(dict(sketch=k,draw=k+'--quick',name=v['name'],layer=v['layer'],rarity=v['rarity'],means=V[k]['means'],picture=v['src'],code=c,code_may_be_newer=old,owner_kept=bool(o and o['pick']=='keep'),owner_note=o['note'] if o else '',
            sees=v['sees'],clicks=v['clicks'],loop=v['seconds'],longest=v['longest'],fun=v['fun'],graded=v['grades'],see={x:f"{v['reads'][x]['is']}; {v['reads'][x]['doing']}" for x in('see0','see1')},took_for={x:v['reads'][x]['guess'] for x in('loop0','loop1','named0','named1')},extra=[v['reads'][x]['extra'] for x in('loop0','loop1','named0','named1') if v['reads'][x]['extra']]))
    (d/'work.json').write_text(json.dumps(L,indent=1,ensure_ascii=False)); n+=len(L); S=Image.new('RGB',(1500,len(L)*136),(12,14,20)); dr=ImageDraw.Draw(S)
    for r,x in enumerate(L):
        im=Image.open(F/x['picture']); dr.text((4,r*136+2),f"{x['name']}  [{x['layer']}]",fill='white')
        for j in range(10): im.seek(j*im.n_frames//10); f=im.convert('RGBA'); b=Image.new('RGBA',f.size,(43,48,66,255)); b.alpha_composite(f); S.paste(b.convert('RGB'),(j*150,r*136+16))
    S.save(d/'start.png'); print(d.name,g,len(L))
assert n==len(W); print(n)
