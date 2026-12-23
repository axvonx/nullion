# aroundsheet.py <folder> <out.png> [id,id]: the all-round views of a folder side by side on the page's background, 4 of the 8 moments each
import sys, glob, os
from PIL import Image
d, out = sys.argv[1], sys.argv[2]; ids = sys.argv[3].split(',') if len(sys.argv) > 3 else sorted(os.path.basename(f)[7:-4] for f in glob.glob(f'ideas/{d}/around-*.png'))
n = len(ids); o = Image.new('RGB', (1800, (n + 1) // 2 * 290), (43, 48, 66))
for k, i in enumerate(ids):
    a = Image.open(f'ideas/{d}/around-{i}.png').convert('RGBA')
    for r, m in enumerate((1, 3, 5, 6)): # moments
        f = a.crop((0, m * 120, 1200, m * 120 + 120)).crop((0, 0, 1200, 120)).resize((880, 88), Image.LANCZOS) if n > 8 else a.crop((0, m * 120, 1200, m * 120 + 120)).resize((890, 89), Image.LANCZOS)
        o.paste(f, (k % 2 * 900, k // 2 * 290 + r * 70), f)
o.save(out); print(ids)
