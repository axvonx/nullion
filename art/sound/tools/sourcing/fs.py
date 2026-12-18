import json,os,sys,time,urllib.request,urllib.parse
# usage: fs.py "query" ... -> id dur license user name ; caches each result json in ../fs
out='/private/tmp/claude-501/s/501662196619/scratchpad/p5-app-rt/fs/'
log=out+'requests.log'
for q in sys.argv[1:]:
  url='https://freesound.org/apiv2/search/text/?'+urllib.parse.urlencode({'query':q,'filter':'license:("Creative Commons 0" OR "Attribution") duration:[0.05 TO '+os.environ.get('MAXD','6')+']','fields':'id,name,username,license,duration,previews,num_downloads,tags','page_size':15,'sort':'score'})
  r=urllib.request.Request(url,headers={'Authorization':'Token '+os.environ['FREESOUND_API_KEY']})
  d=json.load(urllib.request.urlopen(r))
  open(log,'a').write(q+'\n')
  print('==',q,d.get('count'))
  for s in d['results']:
    lic='-'.join(s['license'].rstrip('/').split('/')[-2:])
    print(f"  {s['id']} {s['duration']:.2f}s {lic} {s['username']} | {s['name'][:55]} | dl {s['num_downloads']}")
    json.dump(s,open(out+f"{s['id']}.json",'w'))
  time.sleep(6.5)
