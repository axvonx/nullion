#!/bin/zsh
# read.sh: the in-scene recordings to blind readers, then what they saw next to what the cards' readers saw
cd /Users/axvon/nullion/.lavish/fidelity; S=/private/tmp/claude-501/s/567278182058/scratchpad; set -e -o pipefail
python3 -I - <<'P'
import json,glob
from PIL import Image
S='/private/tmp/claude-501/s/567278182058/scratchpad/app'
for j in glob.glob(S+'/clips/*.json'):
    m=json.load(open(j)); im=Image.open(j[:-4]+'png').convert('RGB'); w,h=m['w'],m['h']; F=[im.crop((i%10*w,i//10*h,i%10*w+w,i//10*h+h)) for i in range(m['n'])]
    for i,f in enumerate(F): f.putpixel((0,0),(60+i%2*40,40,30)) # equal frames would be merged and the clock lost
    o=S+'/webp/'+j.split('/')[-1][:-4]+'webp'; F[0].save(o,save_all=True,append_images=F[1:],duration=100,loop=0,lossless=True,minimize_size=False); assert Image.open(o).n_frames==m['n'],o
P
ids=$(cd $S/app/webp; ls *.webp | sed 's/.webp//' | paste -sd, -); src=$(cd $S/app/webp; for f in *.webp; do echo "${f%.webp}=$S/app/webp/$f"; done | paste -sd, -)
python3 -I ideas/lib/read_glance.py $S/app/read --only $ids --src $src 2>&1 | tail -4 | cut -c1-300
python3 -I - $S/app/read/readable.json ideas/readable/final.json <<'P'
import json,sys
A=json.load(open(sys.argv[1])); B=json.load(open(sys.argv[2])); C={}
for k,v in A.items():
    b=B.get(k,{}); b=b.get(v['version']) or (list(b.values())[0] if b and 'rule' not in b else b); C[v['sees']]=C.get(v['sees'],0)+1
    if v['sees']!='yes' or v['rule']!=b.get('rule'): print(k,'| scene',v['sees'],v['rule'],v['clicks'],'| card',b.get('sees'),b.get('rule'),b.get('clicks'),'|',v['reads']['see0']['is'],'/',v['reads']['see1']['is'],'|',v['took_for'])
print(len(A),C)
P
