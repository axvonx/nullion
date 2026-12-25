#!/usr/bin/env python3
"""readers.py <layer>[:critter,critter] ...: do people who know nothing of this project still see what each critter is and does, now that it stands in its scene?
Records the critters in their scenes (clips.mjs), shows them to blind readers (ideas/lib/read_glance.py, lean Sonnet calls) and prints those that read worse than on their
cards (ideas/readable/final.json) or are not seen at all. Without critters: all of the layer. Everything lands in tools/props/out/readers/.
RIM=1 shows them with the bright outline (-> out/readers-rim/), on a layer that has that slider."""
import json, os, pathlib, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
F = pathlib.Path(__file__).resolve().parents[2]; O = F / 'tools/props/out' / ('readers' if not float(os.environ.get('RIM') or 0) else 'readers-rim')
if len(sys.argv) < 2: raise SystemExit(__doc__)
jobs = [(a.partition(':')[0], a.partition(':')[2] or 'all') for a in sys.argv[1:]]; clips = O / 'clips'; clips.mkdir(parents=True, exist_ok=True)
for f in clips.glob('*'): f.unlink()
shutil.rmtree(O / 'read', ignore_errors=True) # the reader keeps its answers by file name, and would hand back those about the last pictures
with ThreadPoolExecutor(4) as X: # a guest in two layers is read where it was asked for last
    for r in X.map(lambda j: subprocess.run([str(F / 'tools/props/slot.sh'), 'node', 'tools/props/clips.mjs', j[0], str(clips), j[1]], cwd=F, capture_output=True, text=True), jobs):
        print(r.stdout.strip()); 
        if r.returncode: raise SystemExit(r.stderr or 'the recorder broke')
M = json.loads((F / 'props3t/critters/manifest.json').read_text()); K = {c['k']: c['id'].split('--')[0] for l, C in M.items() if l != 'pool' for c in C}; src = []
for j in sorted(clips.glob('*.json')):
    m = json.loads(j.read_text()); im = Image.open(j.with_suffix('.png')).convert('RGB'); w, h = m['w'], m['h']; G = [im.crop((i % 10 * w, i // 10 * h, i % 10 * w + w, i // 10 * h + h)) for i in range(m['n'])]
    for i, f in enumerate(G): f.putpixel((0, 0), (60 + i % 2 * 40, 40, 30)) # equal pictures would be merged and the clock lost
    o = j.with_suffix('.webp'); G[0].save(o, save_all=True, append_images=G[1:], duration=100, loop=0, lossless=True, minimize_size=False); assert Image.open(o).n_frames == m['n'], o
    src.append(f'{K[j.stem]}={o}')
ids = ','.join(s.split('=')[0] for s in src)
r = subprocess.run([sys.executable, '-I', 'ideas/lib/read_glance.py', str(O / 'read'), '--only', ids, '--src', ','.join(src)], cwd=F, capture_output=True, text=True)
if r.returncode: raise SystemExit((r.stdout + r.stderr)[-1500:])
A = json.loads((O / 'read/readable.json').read_text()); B = json.loads((F / 'ideas/readable/final.json').read_text()); order = ['no', 'partly', 'yes']; n = {}
for k, v in A.items():
    b = B.get(k, {}); b = b.get(v['version']) or (next(iter(b.values()), {}) if 'rule' not in b else b); n[v['sees']] = n.get(v['sees'], 0) + 1
    if v['sees'] != 'yes' or v['rule'] != b.get('rule'): print(f"{k}\n   in its scene: seen {v['sees']}, {v['rule']}, meaning {v['clicks']}; on its card: seen {b.get('sees')}, {b.get('rule')}, meaning {b.get('clicks')}\n   readers: {v['reads']['see0']['is']}, {v['reads']['see0'].get('doing')} / {v['reads']['see1']['is']}, {v['reads']['see1'].get('doing')}\n   took it for: {v['took_for']}")
print(f'{len(A)} read: ' + ', '.join(f'{n.get(o, 0)} {o}' for o in reversed(order)))
