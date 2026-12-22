from PIL import Image
import sys
out, ids = sys.argv[1], sys.argv[2:]; bad = 0
def sheet(suf, n, pick, name):
    global bad
    im = Image.new('RGB', (len(pick) * 225, len(ids) * 180), (43, 48, 66))
    for r, i in enumerate(ids):
        a = Image.open(f'{out}{i}{suf}.png'); assert a.size == (150 * n, 120), (i, a.size)
        if not suf:
            for k in range(n):
                f = a.crop((k * 150, 0, k * 150 + 150, 120)); b = f.getbbox()
                if not b: print('EMPTY', i, 'frame', k); bad = 1; break
                if b[0] == 0 or b[1] == 0 or b[2] == 150 or b[3] == 120: print('CUT by the frame', i, 'frame', k, b); bad = 1; break
        for c, k in enumerate(pick): f = a.crop((k * 150, 0, k * 150 + 150, 120)).resize((225, 180), Image.NEAREST); im.paste(f, (c * 225, r * 180), f)
    im.save(out + name)
sheet('', 24, [0, 3, 6, 9, 12, 15, 18, 21], 'sheet.png'); sheet('-turn', 8, range(8), 'turns.png'); print('ok' if not bad else 'FIX THESE'); sys.exit(bad)
