# ideas/c*/round1.json minus the coordinator's cuts -> ideas/c*/settled.json; 3 to 5 simple ones per layer
import json,pathlib,collections
R=pathlib.Path(__file__).resolve().parent.parent
CUT={'stubborn-goat-kid','empty-hole-squirrel','one-thing-magpie','punched-moth','spool-mouse','hook-bat','tag-mouse','ribbon-worm','plug-inchworm','night-round','ember-jar','peek-hummer','bell-watcher','compaction-inchworm','one-way-beetle','plug-toad','idle-slipper','same-footprints','unhushable-woodpecker','polling-pecker','credit-snail','retimer-beetle','spare-wings-beetle','doorbell-canary','mask-stagehand','lost-minutes-skater','crowned-beetle','two-spectacles-worm','harness-fish','niche-caretaker','latch-tail','sand-prints','desk-bell-napper','lamp-back-beetle','patch-moth','decoder-clam','shift-caterpillar','flip-beetle','tunnel-newt','spin-top','frost-napper','door-imp','ember-ray','core-cast-userspace','frog-drivers'}
CUTRT={('runtime','bin-bot')}
NOTE={'bottomless-bin':'Application gets a wastebasket on feet that burps paper back out, so this must not look like a bin: a small dented tin bucket with its handle as a brow, or a dark sack, your choice.',
'book-flapper':'Keep the flight short and clear: the pages are the wings.','standby-bot':'Keep it unlike the kernel bot: white, folded flat when asleep.','idle-bot':'The nightcap and the droop are the character; keep it wider and lower than the kernel bot.',
'skate-bot':'The skates are the character; not the kernel bot with wheels.','dust-sheet':'The game has a ghost in Ring -2: this one is cloth over a box shape, square shoulders.','wall-ghost':'The game has a ghost in Ring -2: keep this one round, pale blue and lively.',
'paper-dart-swift':'Clear paper creases: another layer has a real swift.','snail-microcode':'Firmware gets a snail with a coin for a shell: keep the drum with pins big.','loading-hen':'Kernel gets an iron-red hen with lamps: keep this one speckled and round.'}
used=set(); tot=0
L={l['sketch']:l['layer'] for f in R.glob('[ab]*/final.json') for c in json.loads(f.read_text()) for l in c['layers']}
for i in range(10):
    d=json.loads((R/f'c{i}/round1.json').read_text()); n=collections.Counter()
    S=[dict(sketch=j['sketch'],simple=j['sketch']+'--simple',layer=L[j['sketch']],how=j['how'],**({'note':NOTE[j['sketch']]} if j['sketch'] in NOTE else {})) for j in d['judged'] if j['verdict']=='simplify' and j['sketch'] not in CUT]
    N=[dict(x,sketch=f"{x['id']}-{x['layer']}",**({'note':NOTE[x['id']]} if x['id'] in NOTE else {})) for x in d['new'] if x['id'] not in CUT and (x['layer'],x['id']) not in CUTRT]
    used|={j['sketch'] for j in d['judged']}|{x['id'] for x in d['new']}
    for x in S+N: n[x['layer']]+=1
    assert all(3<=v<=5 for v in n.values()),(i,n)
    (R/f'c{i}/settled.json').write_text(json.dumps({'simplify':S,'new':N},indent=1,ensure_ascii=False)); print(f'c{i}',len(S),len(N),dict(n)); tot+=len(S)+len(N)
assert not (CUT|set(NOTE))-used,(CUT|set(NOTE))-used
ids=[x['sketch'] for i in range(10) for x in json.loads((R/f'c{i}/settled.json').read_text())['new']]; assert len(ids)==len(set(ids)); print(tot)
