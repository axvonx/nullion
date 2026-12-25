import urllib.request,urllib.parse,json,time
from PIL import Image,ImageDraw
H={'User-Agent':'reference-fetch/1.0'};R='../refs/'
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=40).read()
new=[]
for k,q in dict(n_tools='tools drawer foam',n_toolbox='tool box astronaut tools laid out',n_core='core sample layers',n_ice='ice core',n_layers='rock layers outcrop Mars',n_drill='drill hole Mars rock cores',n_icicle='icicles',n_sts='instrument case').items():
    d=json.loads(get('https://images-api.nasa.gov/search?'+urllib.parse.urlencode(dict(q=q,media_type='image',page_size=4))))
    for n,r in enumerate(d['collection']['items'][:4]):
        try: open(f'{R}{k}{n}.jpg','wb').write(get(urllib.parse.quote(r['links'][0]['href'],safe=':/~')))
        except Exception as e: print(k,e);continue
        a=r['data'][0];new.append(dict(id=f'{k}{n}',title=a['title'],author='NASA'+(' / '+a['photographer'] if a.get('photographer') else ''),licence='Public domain (NASA)',url='https://images.nasa.gov/details/'+a['nasa_id']))
    time.sleep(1)
json.dump(new,open(R+'nasa.json','w'),indent=1)
c=Image.new('RGB',(8*190,-(-len(new)//8)*170));d=ImageDraw.Draw(c)
for n,o in enumerate(new):
    im=Image.open(R+o['id']+'.jpg').convert('RGB');im.thumbnail((186,150));c.paste(im,(n%8*190,n//8*170));d.text((n%8*190+2,n//8*170+154),o['id']+' '+o['title'][:18],fill='white')
c.save(R+'nasa.png')
