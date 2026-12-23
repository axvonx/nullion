# python3 -I ideas/lib/cards.py <outdir> <seed> [id,id]: one numbered card per sketch, 16 pictures of the loop in reading order, no names, shuffled.
# key.json (which card is which) is written NEXT TO the folder, not in it, so a blind reader can't come across it.
import sys, json, random, pathlib
from PIL import Image, ImageDraw
R = pathlib.Path(__file__).resolve().parent.parent; out = pathlib.Path(sys.argv[1]); only = set(sys.argv[3].split(',')) if len(sys.argv) > 3 else None
SIGN = [(f.parent, x['sign']) for f in sorted(R.glob('d[0-9]*/signs.json')) for x in json.loads(f.read_text())] # asked for by id, or all of them with the word signs
if only == {'signs'}: only = {s for _, s in SIGN}
GONE = json.loads((R / 'replaced.json').read_text()) # sketches that left the page
L = [(d, l['sketch']) for d in sorted(R.glob('[abc][0-9]*/')) if (d / 'final.json').exists() for c in json.loads((d / 'final.json').read_text()) for l in c['layers'] if (l['sketch'] in only if only else l['sketch'] not in GONE)] + [(d, s) for d, s in SIGN if only and s in only]
if only and (m := only - {s for _, s in L}): sys.exit(f'no such sketch: {m}')
random.Random(int(sys.argv[2])).shuffle(L); out.mkdir(parents=True, exist_ok=True); key = {}
for n, (d, s) in enumerate(L, 1):
    im = Image.open(d / (s + '.webp')); N = im.n_frames; o = Image.new('RGB', (1200, 960), (43, 48, 66)); g = ImageDraw.Draw(o)
    for i in range(16): im.seek(i * N // 16); f = im.convert('RGBA').resize((300, 240), Image.NEAREST); o.paste(f, (i % 4 * 300, i // 4 * 240), f); g.text((i % 4 * 300 + 6, i // 4 * 240 + 4), str(i + 1), fill=(150, 160, 185))
    o.save(out / f'{n:03d}.png'); key[f'{n:03d}'] = s
(out.parent / (out.name + '-key.json')).write_text(json.dumps(key, indent=0)); print(len(L), 'cards')
