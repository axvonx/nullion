# python3 -I ideas/lib/see_verdicts.py: every verdict on one line or two, to read
import json,pathlib
R=pathlib.Path(__file__).resolve().parent.parent/'verdicts'
for d in sorted(R.glob('j?')):
    C={c['sketch']:c for c in json.loads((d/'cases.json').read_text())}; V=json.loads((d/'verdicts.json').read_text())
    miss=set(C)^{v['sketch'] for v in V}; assert not miss and len(V)==len(C),(d.name,miss)
    for v in V:
        c=C[v['sketch']]; assert v['verdict'] in('keep','drop') and v['means'].strip() and v['reason'].strip(),v; assert v['version'] in [x['version'] for x in c['versions']] or not c['versions'],(v['sketch'],v['version'])
        o=c['owner']; print(f"{v['sketch']} | {c['name']} | {v['verdict'].upper()} {v['sure']}"+(f" | OWNER {o['pick']}" if o else '')+(f" | ver {c['version']}->{v['version']}" if v['version']!=c['version'] else '')+(f" | fits {v['fits']}" if v['fits']!='yes' else '')+f"\n   M: {v['means']}\n   R: {v['reason']}"+(f"\n   W({v['work_kind']}): {v['work']}" if v['work'].strip() or v['work_kind']!='none' else ''))
