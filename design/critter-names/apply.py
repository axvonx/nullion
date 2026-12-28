"""Writes one settled batch into the entries: python3 design/critter-names/apply.py design/critter-names/batch-2.json
Replaces name, also, term, blurb, note, link, takes and bugs; ids, tags, sightings, hints and see-also stay."""
import json, re, sys

for e in json.load(open(sys.argv[1])):
    text = open(e['file']).read()
    head, *sections = re.split(r'^(?=## )', text, flags=re.M)
    found = re.fullmatch(r'# [^\n]+\n\n(id: [^\n]+)\n\n(?:(?:also|term): [^\n]+\n\n)?((?:<!--.*?-->\n)*)(.*)', head, re.S)
    if not found or f"id: {e['id']} " not in found[1]: sys.exit(f"{e['file']}: header not understood")
    if len(re.findall(r'^> ', found[3], re.M)) != 1: sys.exit(f"{e['file']}: expected one note")
    by = {}
    for s in sections:
        title = s.split('\n', 1)[0][3:]
        if title in by: sys.exit(f"{e['file']}: two sections called {title}")
        by[title] = s.rstrip('\n')
    order = ['Sightings', 'Takes after', 'Bugs', 'Rumour', 'See also']
    if set(by) - set(order): sys.exit(f"{e['file']}: unknown section {set(by) - set(order)}")
    by.pop('Takes after', None); by.pop('Bugs', None)
    if e['takes']: by['Takes after'] = '## Takes after\n' + e['takes']['text'] + (f"\n<{e['takes']['url']}>" if e['takes']['url'] else '')
    if e['bugs']: by['Bugs'] = '## Bugs\n' + e['bugs']
    names = ' · '.join(f'{k}: {e[k]}' for k in ('also', 'term') if e[k])
    out = f"# {e['name']}\n\n{found[1]}\n\n" + (names + '\n\n' if names else '') + found[2]
    out += f"{e['blurb']}\n\n> {e['note']}\n[{e['link']['label']}]({e['link']['url']})\n\n"
    out += '\n\n'.join(by[t] for t in order if t in by) + '\n'
    open(e['file'], 'w').write(out)
