"""The Void menu's lantern: each menu clip's frames (rendered with MENU=1: the camera rides the lantern, travel saved
as offsets) -> one atlas, a row per clip of 64 x 64 dither-pixel cells in the in-game look (post.py's game()), with
transparency, plus atlas.json: per clip its row, frame count and per-frame travel in dither px (x right, y down)."""
import glob, json, os, sys
import numpy as np
from PIL import Image
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'post.py')).read().split('out = sys.argv[1]')[0]
exec(src)
OUT = sys.argv[1]
PXU = 448 / (7.2530 * 36 / (50 * 640 / 448)) / K  # dither px per Blender unit at the lantern's depth
clips = ['idle', 'walk', 'walkup', 'flyin', 'launch', 'select', 'no', 'gust']
cell = 448 // K
rows = []
meta = {'cell': cell, 'fps': 24, 'pxPerUnit': round(PXU, 3), 'clips': {}}
for r, c in enumerate(clips):
    fs = sorted(glob.glob(f'menu/{c}/f*.png')); off = json.load(open(f'menu/{c}/offsets.json'))
    assert len(fs) == off['frames'], (c, len(fs), off['frames'])
    row = []
    for f in fs:
        g = np.asarray(game(Image.open(f).convert('RGBA')))
        a = np.where((g == PAL[0]).all(-1), 0, 255).astype('uint8')
        row.append(np.dstack([g, a]))
    rows.append(row)
    meta['clips'][c] = {'row': r, 'frames': len(fs), 'offsets': [[round(x * PXU, 2), round(-z * PXU, 2)] for x, z in off['offsets']]}
W = max(len(r) for r in rows) * cell
atlas = np.zeros((len(rows) * cell, W, 4), 'uint8')
for r, row in enumerate(rows):
    for i, im in enumerate(row):
        atlas[r * cell:(r + 1) * cell, i * cell:(i + 1) * cell] = im
img = Image.fromarray(atlas, 'RGBA')
# palette PNG: eight colours and transparent
img.quantize(colors=9, method=Image.Quantize.FASTOCTREE).save(f'{OUT}/lantern.png', optimize=True) if False else img.save(f'{OUT}/lantern.png', optimize=True)
a0 = rows[0][0][..., 3] > 0; ys, xs = np.nonzero(a0)
meta['anchor'] = [int(xs.mean().round()), int(ys.mean().round())]  # the lantern's body centre at rest, in the cell
meta['mouth'] = [int(xs.mean().round()), int(ys.max())]
json.dump(meta, open(f'{OUT}/lantern.json', 'w'), separators=(',', ':'))
print('atlas', img.size, os.path.getsize(f'{OUT}/lantern.png'), 'anchor', meta['anchor'], 'mouth', meta['mouth'], 'bbox', xs.min(), xs.max(), ys.min(), ys.max())
