# python3 -I ideas/lib/settle.py: the coordinator's choice from the ten round1.json lists -> ideas/b*/settled.json (new to draw), ideas/revise/a*.json
# (existing sketches whose body changes, by the folder they live in) and ideas/replaced.json (sketches that leave the page, and why). Fails on a gap.
import json, pathlib, collections
R = pathlib.Path(__file__).resolve().parent.parent
P = json.loads((R / 'picks.json').read_text()); have = {}
for f in R.glob('a*/final.json'):
    for c in json.loads(f.read_text()):
        for l in c['layers']: have[(c['id'], l['layer'])] = (f.parent.name, l['sketch'], c['name'], l['form'], l['rarity'])
bysk = {v[1]: (k, v) for k, v in have.items()}
def find(s): # agents wrote sketch ids, or creature@layer
    if s in bysk: return s
    c, _, l = s.partition('@'); return have[(c, l)][1]
rev, rep, cnt, seen = collections.defaultdict(list), {}, collections.Counter(), set()
for b in sorted(R.glob('b*/')):
    d = json.loads((b / 'round1.json').read_text()); ids = {n['id']: n for n in d['new']}; out = []
    for i, note in P['new'][b.name].items():
        n = dict(ids[i]); n['rarity'] = note.get('rarity', n['rarity']); n['note'] = note.get('note', ''); n['sketch'] = f"{i}-{n['layer']}"; out.append(n); cnt[n['layer']] += 1
    (b / 'settled.json').write_text(json.dumps({'films': d['films'], 'new': out}, indent=1, ensure_ascii=False))
    for x in d['existing']:
        s = find(x['sketch']); assert s not in seen, s; seen.add(s); (cid, layer), (a, _, nm, form, rar) = bysk[s]
        o = P['existing'].get(s, {}); v, how = o.get('verdict', x['verdict']), o.get('how', x['how'])
        if v == 'replace': rep[s] = how; continue
        cnt[layer] += 1
        if v == 'revise': rev[a].append({'sketch': s, 'creature': nm, 'layer': layer, 'form': form, 'change': how})
assert not (m := set(bysk) - seen), f'no verdict for {m}'
assert not (m := set(P['existing']) - set(bysk)), m
(R / 'revise').mkdir(exist_ok=True)
for a, v in rev.items(): (R / 'revise' / f'{a}.json').write_text(json.dumps(v, indent=1, ensure_ascii=False))
(R / 'replaced.json').write_text(json.dumps(rep, indent=1, ensure_ascii=False))
n = {b: len(v) for b, v in P['new'].items()}
print('new', sum(n.values()), n); print('revise', sum(map(len, rev.values())), {a: len(v) for a, v in sorted(rev.items())}); print('replaced', len(rep)); print('per layer', dict(cnt)); assert len(cnt) == 34 and min(cnt.values()) >= 4, cnt
