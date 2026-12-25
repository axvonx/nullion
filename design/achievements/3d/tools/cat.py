import urllib.request,urllib.parse,json,sys,time
for q in sys.argv[1:]:
    time.sleep(12)
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',generator='categorymembers',gcmtitle='Category:'+q,gcmtype='file',gcmlimit=14,prop='imageinfo',iiprop='url|extmetadata',iiextmetadatafilter='LicenseShortName|Artist',format='json'))
    try:d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'reference-fetch/1.0'})))
    except Exception as e: print(q,e); break
    print('##',q)
    for p in d.get('query',{}).get('pages',{}).values():
        m=p['imageinfo'][0].get('extmetadata',{});print(p['title'][5:],'|',m.get('LicenseShortName',{}).get('value'))
