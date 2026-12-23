# python3 -I ideas/lib/merge_signs.py <cards dir> [<cards dir of a later round> ...]: the fresh readers' answers on the redraws with a sign (deal_read_signs.py).
# -> ideas/reviews/signs.json { sketch: { default, split, comments, reads: [...], first: { version: firsts } } }. A later round replaces an earlier one for the critters it covers.
# Default = the version most reviewers put first; if they differ, by the sum of their ranks, and a tie goes to the version that was recommended before (nothing is replaced without a win).
import sys,json,re,pathlib,collections
R=pathlib.Path(__file__).resolve().parent.parent; OLD=json.loads((R/'reviews/final.json').read_text()); PREV={k:v['default'] for k,v in OLD.items()}; bad=[]; fin={}
for x in json.loads((R/'reviews/signs.json').read_text()).items() if (R/'reviews/signs.json').exists() else []: PREV[x[0]]=x[1]['was']
THIRD=[a.split('=',1)[1] for a in sys.argv[1:] if a.startswith('--third=')]; LATE={}
for D in [pathlib.Path(a) for a in sys.argv[1:] if not a.startswith('--')]:
    key=json.loads(pathlib.Path(str(D)+'-key.json').read_text()); A=collections.defaultdict(list); B=collections.defaultdict(list)
    for r,k in key.items():
        for job in 'ab':
            f=D/r/f'{job}.json'
            if not f.exists(): bad.append(f'{D.name} {r} {job}: no answers'); continue
            got={re.sub(r'\D','',str(x['card'])).zfill(3):x for x in json.loads(f.read_text())}
            if set(got)!=set(k[job]): bad.append(f'{D.name} {r} {job}: cards {sorted(set(got)^set(k[job]))}'); continue
            for c,m in k[job].items():
                x=got[c]
                if job=='a': A[m].append(dict(x,by=r)); continue
                s=m['sketch']; L={a for a in m if a!='sketch'}; vs={v['v'].strip()[-1]:v for v in x['versions']}
                if set(vs)!=L or set(x['rank'])!=L: bad.append(f'{D.name} {r} b {c}: rows {sorted(vs)}, ranks {x["rank"]}'); continue
                B[s].append(dict(by=r,rank=[m[a] for a in x['rank']],why=x['why'],sure=x['sure'],v={m[a]:v for a,v in vs.items()}))
    for s,L in B.items(): LATE[s]=(L,A[s])
for D in map(pathlib.Path,THIRD): # the third reviewer adds a vote where the first two differed
    for r,k in json.loads(pathlib.Path(str(D)+'-key.json').read_text()).items():
        got={re.sub(r'\D','',str(x['card'])).zfill(3):x for x in json.loads((D/r/'b.json').read_text())}
        if set(got)!=set(k): bad.append(f'{D.name} {r}: cards {sorted(set(got)^set(k))}'); continue
        for c,m in k.items():
            x=got[c]; s=m['sketch']; L={a for a in m if a!='sketch'}; vs={v['v'].strip()[-1]:v for v in x['versions']}
            if set(vs)!=L or set(x['rank'])!=L: bad.append(f'{D.name} {r} {c}: rows {sorted(vs)}, ranks {x["rank"]}'); continue
            LATE[s][0].append(dict(by='third',rank=[m[a] for a in x['rank']],why=x['why'],sure=x['sure'],v={m[a]:v for a,v in vs.items()}))
if True:
    for s,(L,AS) in LATE.items():
        c=collections.Counter(x['rank'][0] for x in L); tot={v:sum(x['rank'].index(v) for x in L) for v in L[0]['rank']}; d=min(tot,key=lambda v:(-c[v],tot[v],v!=PREV.get(s))); best=sorted(L,key=lambda x:(x['rank'][0]!=d,x['sure']!='clear'))
        com={}
        for v in tot:
            t=[x['v'][v]['comment'].strip() for x in best]; ok=[y for y in t if not re.search(r'\b(row|rows|version) [A-G]\b|(?<![\w’\'])[B-G](?![\w’\'.])',y)]
            if not ok: bad.append(f'{s} {v}: comment names a letter: {t[0][:90]}')
            com[v]=(ok or t)[0]
        fin[s]=dict(default=d,was=PREV.get(s),split=len(c)>1,comments=com,ranks=[x['rank'] for x in L],why=[x['why'] for x in best],flaws={v:[x['v'][v]['flaw'] for x in L if x['v'][v]['flaw'].strip().lower().rstrip('.') not in ('','none')] for v in tot},reads=[{k:x.get(k,'') for k in ('is','happens','symbol','glance','unsure','flaws')} for x in AS])
print('\n'.join(bad) or 'all answers complete')
if bad and '--force' not in sys.argv: sys.exit(1)
(R/'reviews/signs.json').write_text(json.dumps(fin,indent=1,ensure_ascii=False)); print(len(fin),'critters',collections.Counter(('sign' if v['default']=='sign' else 'older')+(' split' if v['split'] else '') for v in fin.values()))

if '--final' in sys.argv: # into reviews/final.json, which build.py reads: the reviewers' default and a comment on every version
    for s,v in fin.items(): OLD[s]=dict(OLD[s],default=v['default'],split=v['split'],comments=v['comments'])
    (R/'reviews/final.json').write_text(json.dumps(OLD,indent=1,ensure_ascii=False)); print('final.json updated')
