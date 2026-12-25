import urllib.request,urllib.parse,json,sys,time
for q in sys.argv[1:]:
    time.sleep(6)
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',generator='search',gsrsearch=q,gsrnamespace=6,gsrlimit=8,prop='imageinfo',iiprop='url|extmetadata|mime',iiextmetadatafilter='LicenseShortName|Artist',iiurlwidth=640,format='json',maxlag=5))
    try:d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'reference-fetch/1.0'})))
    except Exception as e: print(q,e); break
    print('##',q, d.get('error',''))
    for p in sorted(d.get('query',{}).get('pages',{}).values(),key=lambda p:p['index']):
        i=p['imageinfo'][0];m=i.get('extmetadata',{});print(p['title'][5:],'|',m.get('LicenseShortName',{}).get('value'))
