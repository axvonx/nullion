import urllib.request,urllib.parse,json,time
H={'User-Agent':'reference-fetch/1.0'};R='../refs/'
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=40).read()
out=[]
for k,i in dict(a_instruments=198857,a_cabinet=238523,a_netsuke=59261,a_goldpendant=242750,a_bottle=239754,b_columbarium=344220,b_portal=472386,b_doorway=470752,b_lion=196404,b_birdcage=187737,c_cameo=250699,c_canyon=287291).items():
    try:
        o=json.loads(get(f'https://collectionapi.metmuseum.org/public/collection/v1/objects/{i}'));open(R+k+'.jpg','wb').write(get(urllib.parse.quote(o['primaryImageSmall'],safe=':/')))
        out.append(dict(id=k,title=o['title'],date=o['objectDate'],author=o['artistDisplayName'] or 'unknown',licence='CC0 (Met Open Access)',url=o['objectURL'])); time.sleep(.5)
    except Exception as e: print(k,e)
for k,q in dict(a_foam='tool foam shadow board',a_ship='ship in a bottle',a_counter='tally counter',b_dovecote='dovecote nest boxes inside',b_cuckoo='cuckoo clock bird',c_core='drill core samples geology',c_melt='melted candle wax dripping',c_strata='layered rock strata',c_sword='sword in the stone').items():
    try:
        d=json.loads(get('https://api.openverse.org/v1/images/?'+urllib.parse.urlencode(dict(q=q,license='by,by-sa,cc0,pdm',page_size=4))))
        for n,r in enumerate(d['results'][:4]):
            try: open(f'{R}{k}{n}.jpg','wb').write(get(r['url'] if 'flickr' in r['url'] or 'staticflickr' in r['url'] else r['thumbnail']))
            except Exception as e: print(k,n,e);continue
            out.append(dict(id=f'{k}{n}',title=r['title'],author=r['creator'],licence=(r['license']+' '+(r['license_version'] or '')).upper(),url=r['foreign_landing_url']))
        time.sleep(1.5)
    except Exception as e: print(k,e)
json.dump(out,open(R+'refs.json','w'),indent=1)
from PIL import Image,ImageDraw
W=7;c=Image.new('RGB',(W*220,((len(out)+W-1)//W)*200));d=ImageDraw.Draw(c)
for n,o in enumerate(out):
    try:im=Image.open(R+o['id']+'.jpg').convert('RGB')
    except Exception as e: print(o['id'],e);continue
    im.save(R+o['id']+'.jpg',quality=88) if im.width<=1000 else (im.thumbnail((1000,1000)),im.save(R+o['id']+'.jpg',quality=88))
    im.thumbnail((216,180));c.paste(im,(n%W*220,n//W*200));d.text((n%W*220+2,n//W*200+184),o['id'],fill='white')
c.save('../refs/sheet.png')
