# python3 -I ideas/lib/seeidx.py c6 [c7 ...]: round 1 in brief, for the coordinator
import json,sys,pathlib
R=pathlib.Path(__file__).resolve().parent.parent
for s in sys.argv[1:]:
    d=json.loads((R/s/'round1.json').read_text()); print('==',s)
    for j in d['judged']: print(' ',j['verdict'],j['sketch'],j.get('version') or '','|',(j.get('how') or '')[:230] if j['verdict']!='leave' else '')
    for n in d['new']: print('  +',n['layer'],n['id'],n['rarity'],'|',n['body'][:190],'|',n['does'][:150],'|',n['trait'][:150])
