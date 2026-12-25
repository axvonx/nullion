#!/usr/bin/env python3
"""start.py <layer>: begins a layer, daily or Endless, on the layers page (LAYERS.md, LAYERS-ENDLESS.md). It stops when the layer cannot start, writes props3t/<layer>.play.js with places the
finder proposes, builds layer-<layer>.html, and lists what is there and what is still to be made. It never touches a play.js that exists."""
import json, pathlib, re, subprocess, sys
F = pathlib.Path(__file__).resolve().parents[2]
if len(sys.argv) != 2: raise SystemExit(__doc__)
layer = sys.argv[1]; play = F / 'props3t' / f'{layer}.play.js'; T = F / 'tools/props'
if play.exists(): raise SystemExit(f'{layer}: {play.name} is there already. Work on it, or run placefind.mjs for new places.')
E = json.loads((F / 'props3t/critters/endless.json').read_text()).get(layer) # a layer that only Endless has
NEAR = [layer] if E else json.loads(re.search(r'(?:^|[ {])' + re.escape(repr(layer) if '-' in layer else layer) + r': (\[[^\]]*\])', re.search(r'NEAR = \{(.*?)\};', (F / 'ideas/lib/roll.js').read_text(), re.S)[1])[1].replace("'", '"'))
M = json.loads((F / 'props3t/critters/manifest.json').read_text())
if layer not in M or layer == 'pool': raise SystemExit(f'{layer}: no such layer')
g = (F / 'grade.js').read_text(); m = re.search(r'"' + re.escape(layer) + r'": \{ version: "([^"]+)"', g[g.index('const SETTLED'):])
if not m: raise SystemExit(f'{layer}: no accepted scene')
vid = m[1]; scene = (F / 'scenes' / f'{vid}.js').read_text()
if not re.search(r'\bTHREE\b|\bT3\.', scene): raise SystemExit(f'{layer}: its accepted scene {vid} is drawn by engine.js, not three.js. Critters cannot stand in it as on the other layers: settle first how it goes on.')
props = F / 'props3t' / f'{layer}.js'; P = json.loads((F / 'ideas/props-critters.json').read_text())['pairs']; who = {c['k']: c for c in M[layer]}
NAMED = {'hermit@userspace+2': 'hermit-container'} # a picture of a drawing with several, filed under its own name in the manifest
key = lambda p: NAMED.get(p['critter'], p['critter'].replace('@', '-'))
lost = [p['critter'] for p in P if p['choice'] != 'Keep apart' and not any(c['k'] == key(p) for l, C in M.items() if l != 'pool' for c in C)]
if lost: raise SystemExit(f'pairs whose critter is in no layer: {lost}')
pairs = [p for p in P if key(p) in who and p['choice'] != 'Keep apart' and who[key(p)]['l'] in NEAR]
mine = None if E else re.search(r"'?" + re.escape(layer) + r"'?: (\{(?: '[^']+': \{[^}]*\},?)+ \})", (F / 'play.js').read_text())
if not mine and not E: raise SystemExit(f'{layer}: its own critters are not in MINE (play.js)')
mine = ', '.join(f"'{k}': {{ day: 1 }}" for k in (E['own'] if E else re.findall(r"'([^']+)': \{ name", mine[1])))
title = {'ring-2': 'Ring \\u22122', 'ring-3': 'Ring \\u22123', 'ring-1': 'Ring \\u22121'}.get(layer, E['name'] if E else layer.capitalize())
stub = lambda spots: f"""// {layer} on the layers page (see application.play.js): where critters stand, who walks, and the props that wake up or are come to.
{{
const VID = '{vid}';
const PAIRS = {{}}; // {', '.join(f"{p['prop']} and {key(p)}: {p['choice']}" for p in pairs) or 'none settled'}
P3C.layer('{layer}', {{ vid: VID, title: '{title}', solo: 'r1', glow: 0.8, floor: 0, critters: window.SP_ROSTER['{layer}'], pairs: PAIRS, still: {{}}, mine: {{ {mine} }}, // today's game's own critters: how many walk on their day
 
  size: {{}}, // natural sizes: small animals and hand-held things smaller than the big ones
  // tone: {{ ramp: [dark, middle, light], keep }}: the scene's own colours, and how much of its own a critter keeps
  // walk: {{ like, lanes, who }}: see application.play.js; the finder's rows and rounds are in tools/props/out/places-{layer}.json
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
{spots} ] }});
}}
"""
def build(): subprocess.run(['python3', '-I', 'build.py', '--props3t', '--only', layer, '--play', '--out', f'layer-{layer}.html'], cwd=F, check=True, stdout=subprocess.DEVNULL)
try:
    play.write_text(stub(',\n'.join(f"    {{ id: '{q}', at: [0, 0, 5], room: [1, 1, 1], w: 30, h: 24 }}" for q in ('l1', 'l2', 'l3', 'r1', 'r2', 'r3')))); build()
    r = subprocess.run([str(T / 'slot.sh'), 'node', str(T / 'placefind.mjs'), layer], cwd=F, capture_output=True, text=True)
    if r.returncode not in (0, 2): raise SystemExit(f'the place finder broke: {r.stdout}{r.stderr}')
    R = json.loads((T / 'out' / f'places-{layer}.json').read_text())
    if not any(s['id'] == 'r1' for s in R['spots']): raise SystemExit(f'{r.stdout}\n{layer}: no place on the right at all: the scene needs something to stand on first')
    if len(R['spots']) < 6: print(f"  {layer}: {6 - len(R['spots'])} places are still missing: the page opens only with six")
    play.write_text(stub(',\n'.join(f"    {{ id: '{s['id']}', at: {s['at']}, room: {s['room']}, w: {s['w']}, h: {s['h']}{', clears: ' + str(s['clears']) if s['clears'] else ''} }}" for s in R['spots']))); build()
except BaseException:
    play.unlink(missing_ok=True); raise
print(r.stdout); print(f'{layer}: scene {vid}; {len(who)} critters may turn up ({sum(c["l"] == layer for c in M[layer])} live here); layer-{layer}.html is built')
if E: print('  who may turn up: ' + ', '.join(f"{c['name']} ({c['r']}{', from ' + c['l'] if c['l'] != layer else ''})" for c in M[layer] if not c.get('prop'))); print('  the game\'s own: ' + ', '.join(E['own']))
print('  props in 3D: ' + ('there, ' + props.name if props.exists() else f'NONE. Make them first or side by side (BRIEF-PROPS.md): props3t/{layer}.js'))
print('  pairs to make: ' + ('; '.join(f"{p['prop']} and {key(p)} ({p['choice'].lower()})" for p in pairs) or 'none settled'))
print(f'  next: LAYERS.md, step 3; then  python3 tools/props/check.py {layer}')
