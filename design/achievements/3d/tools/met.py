import urllib.request,urllib.parse,json,sys,time
H={'User-Agent':'reference-fetch/1.0'}
g=lambda u:json.load(urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=30))
B='https://collectionapi.metmuseum.org/public/collection/'
for q in sys.argv[1:]:
    print('##',q)
    try: d=g(B+'v1.1/search?'+urllib.parse.urlencode(dict(hasImages='true',isPublicDomain='true',q=q)))
    except Exception as e: print(e, getattr(e,'read',lambda:b'')()[:300]);continue
    ids=(d.get('objectIDs') or [])[:7]
    for i in ids:
        time.sleep(.4)
        try:o=g(B+f'v1/objects/{i}')
        except Exception as e: print(i,e);continue
        if o.get('isPublicDomain'): print(i,'|',o['title'][:70],'|',o['objectDate'],'|',o['medium'][:50],'|',o['primaryImageSmall'][-60:])
