import json,sys,urllib.request
# usage: dl.py id ... -> ../raw/<id>.mp3
b='/private/tmp/claude-501/s/501662196619/scratchpad/p5-app-rt/'
for i in sys.argv[1:]:
  s=json.load(open(b+f'fs/{i}.json'))
  urllib.request.urlretrieve(s['previews']['preview-hq-mp3'],b+f'raw/{i}.mp3')
  print(i,s['duration'],s['license'],s['username'],s['name'])
