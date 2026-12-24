from PIL import Image, ImageChops
import sys, glob, os, statistics, json
MEANT = json.loads(os.environ['MEANT']) # moments where a sketch says it changes at once (sketch()'s last argument)
out, tmp, ids = sys.argv[1], sys.argv[2], sys.argv[3:]; bad = 0; COLS = 12
sheet, turns = (Image.new('RGB', (c * 150, len(ids) * 120), (43, 48, 66)) for c in (COLS, 8))
def say(*a):
    global bad; bad = 1; print(*a)
for r, i in enumerate(ids):
    fr = []
    for f in sorted(glob.glob(f'{tmp}/{i}.??.png')):
        a = Image.open(f).convert('RGBA'); fr += [a.crop((k, 0, k + 150, 120)) for k in range(0, a.width, 150)]
    n = len(fr); d = []
    for k, f in enumerate(fr):
        b = f.getbbox()
        if not b and MEANT[i] and sum(not g.getbbox() for g in fr) <= 24: b = (1, 1, 2, 2) # one that vanishes on purpose may be gone for up to 0.4 s
        if not b: say('EMPTY', i, f'at {k / n:.2f}'); break
        if b[0] == 0 or b[1] == 0 or b[2] == 150 or b[3] == 120: say('CUT by the frame', i, f'at {k / n:.2f}', b); break
        x = ImageChops.difference(f, fr[k - 1]); m = x.convert('RGB').convert('L').point(lambda v: 255 if v > 24 else 0); al = x.getchannel('A').point(lambda v: 255 if v else 0)
        d.append(ImageChops.lighter(m, al).histogram()[255])
    if len(d) == n:
        for k, v in enumerate(d): # a jump: far more change than the pictures on either side of it
            near = [d[(k + o) % n] for o in (-3, -2, 2, 3)]
            if MEANT[i] == 'all' or any(min(abs(k / n - j), 1 - abs(k / n - j)) < 0.012 for j in MEANT[i]): continue
            if v > 220 and v > 3 * max(max(near), 40): say('JUMP', i, f'at u {k / n:.3f} ({v} px, neighbours {max(near)})')
        run = best = 0
        for v in d + d: run = run + 1 if v < 3 else 0; best = max(best, min(run, n))
        if best > 45: say('DEAD', i, f'nothing moves for {best / 60:.1f} s')
    fr[0].save(f'{out}{i}.webp', save_all=True, append_images=fr[1:], duration=[17 if k % 3 else 16 for k in range(n)], loop=0, lossless=True, quality=30, method=2)
    if os.path.exists(f'{out}{i}.png'): os.remove(f'{out}{i}.png')
    for c in range(COLS): f = fr[c * n // COLS]; sheet.paste(f, (c * 150, r * 120), f)
    a = Image.open(f'{out}{i}-turn.png').convert('RGBA')
    for c in range(8): f = a.crop((c * 150, 0, c * 150 + 150, 120)); turns.paste(f, (c * 150, r * 120), f)
part = '' if len(ids) > 4 else '-part' # a render of a few keeps the full sheets whole
sheet.save(f'{out}sheet{part}.png'); turns.save(f'{out}turns{part}.png'); print('ok' if not bad else 'FIX THESE'); sys.exit(bad)
