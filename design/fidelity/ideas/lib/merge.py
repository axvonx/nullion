# python3 -I ideas/lib/merge.py <answers dir> <cards dir>: every pass's answers + keys -> ideas/reviews/all.json (every reading) and final.json
# { sketch: { default, comments: {version: text}, split } }. Default = the favourite of most reviewers; two who differ need a third (listed in tie.txt).
# A redrawn sketch's older readings are left out by dealing it only in a later pass (p3 ...).
import json,pathlib,sys,collections,re
R=pathlib.Path(__file__).resolve().parent.parent; A=pathlib.Path(sys.argv[1]); K=pathlib.Path(sys.argv[2]); per=collections.defaultdict(list); bad=[]
VOID=json.loads((R/'reviews/redrawn.json').read_text()) if (R/'reviews/redrawn.json').exists() else {} # sketch redrawn after it was read -> the first pass that saw the new drawing
sys.path.insert(0,str(R/'lib')); import revcards; V=revcards.allv()
for kf in sorted(K.glob('p*-key.json')):
    p=kf.name[:-9]
    for r,cards in json.loads(kf.read_text()).items():
        f=A/f'{p}-{r}.json'
        if not f.exists(): bad.append(f'{p} {r}: no answers yet'); continue
        L=json.loads(f.read_text()); got={re.sub(r'\D','',str(x['card'])).zfill(3):x for x in L}
        for c,m in cards.items():
            if c not in got: bad.append(f'{p} {r} card {c}: missing'); continue
            if p<VOID.get(m['sketch'],'p0'): continue
            x=got[c]; letters={a for a in m if a!='sketch'}; vs={v['v'].strip()[-1]:v for v in x['versions']}
            if set(vs)!=letters or set(x['rank'])!=letters: bad.append(f'{p} {r} card {c}: rows {sorted(vs)} ranks {x["rank"]}, expected {sorted(letters)}'); continue
            per[m['sketch']].append({'by':f'{p}-{r}','rank':[m[a] for a in x['rank']],'why':x['why'],'sure':x.get('sure'),'keep':x.get('keep'),'v':{m[a]:{k:v.get(k,'') for k in ('sees','comment','flaw')} for a,v in vs.items()}})
fin={}; tie=[]
for s,L in per.items():
    c=collections.Counter(x['rank'][0] for x in L); top=c.most_common(); 
    if len(L)<2: continue
    if len(top)>1 and top[0][1]==top[1][1]: tie.append(s)
    d=top[0][0]; best=[x for x in L if x['rank'][0]==d]; best.sort(key=lambda x:x['sure']!='clear')
    fin[s]={'default':d,'split':len(top)>1,'comments':{k:v['comment'].strip() for k,v in best[0]['v'].items()}}
fin.update(json.loads((R/'reviews/next.json').read_text())) # the owner's later additions (sets c10 and up), read in their own small round
(R/'reviews').mkdir(exist_ok=True); (R/'reviews/all.json').write_text(json.dumps(per,indent=1,ensure_ascii=False)); (R/'reviews/final.json').write_text(json.dumps(fin,indent=1,ensure_ascii=False)); (R/'reviews/tie.txt').write_text(','.join(sorted(tie)))
one=[s for s in V if len(per.get(s,[]))<2]
print('\n'.join(bad[:30])); print(len(fin),'settled,',len(tie),'need a third reader,',len(one),'with fewer than two readings')
for s,L in sorted(per.items()):
    for x in L:
        for k,v in x['v'].items():
            if v['flaw'].strip() and v['flaw'].strip().lower() not in ('none','none.','no'): print('FLAW',s,k,x['by'],v['flaw'][:200])
