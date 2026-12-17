"""Round 3 post: each clip's raw frames -> raw.mp4 (over the Void's dark, with bloom) and game.mp4 (the in-game
look: shrunk so the lantern is about 22 dither pixels tall, mapped to the lantern palette with a 4x4 Bayer dither,
crisp alpha, embers kept as single pixels), and side.mp4 (raw | game, the game zoomed back to the same framing)."""
import glob, os, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter
PAL = np.array([(0x06, 0x04, 0x0a), (0x5a, 0x2e, 0x6e), (0xdc, 0x71, 0x6f), (0xf1, 0x8e, 0x7c), (0xfc, 0xa7, 0x7a), (0xfc, 0xc3, 0x74), (0xfd, 0xe2, 0x87), (0xff, 0xf6, 0xd8)])
B = (np.array([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]).reshape(4, 4) + 0.5) / 16
K = 7  # raw px per dither px: the lantern (about 155 raw px tall) comes out about 22 dither px
BG = (6, 4, 10)
def raw(im):
    bg = Image.new('RGBA', im.size, BG + (255,)); bg.alpha_composite(im); rgb = np.asarray(bg.convert('RGB')).astype(float)
    lum = rgb.mean(2, keepdims=True); bright = np.clip((lum - 150) / 105, 0, 1) * rgb
    glow = np.asarray(Image.fromarray(bright.astype('uint8')).filter(ImageFilter.GaussianBlur(14))).astype(float)
    glow2 = np.asarray(Image.fromarray(bright.astype('uint8')).filter(ImageFilter.GaussianBlur(4))).astype(float)
    return Image.fromarray(np.clip(rgb + glow * 0.9 + glow2 * 0.4, 0, 255).astype('uint8'))
def game(im):
    a = np.asarray(im).astype(float) / 255; h, w = a.shape[0] // K, a.shape[1] // K
    a = a[:h * K, :w * K].reshape(h, K, w, K, 4)
    al = a[..., 3].mean((1, 3)); prem = (a[..., :3] * a[..., 3:4]).sum((1, 3)) / np.maximum(1e-6, a[..., 3].sum((1, 3)))[..., None]
    peak = (a[..., :3].mean(-1) * a[..., 3]).max((1, 3))  # embers: a bright speck survives the shrink
    # each pixel's place on the palette's ramp: the nearest entry, then toward the nearer neighbour by distance,
    # dithered between the two (keeps the violet crown and the coral, unlike a ramp by brightness)
    P = PAL[1:].astype(float) / 255; d = np.linalg.norm(prem[..., None, :] - P[None, None], axis=-1)
    i = d.argmin(-1); n = len(P)
    lo_i = np.clip(i - 1, 0, n - 1); hi_i = np.clip(i + 1, 0, n - 1)
    dl = np.take_along_axis(d, lo_i[..., None], -1)[..., 0]; dh = np.take_along_axis(d, hi_i[..., None], -1)[..., 0]; di = np.take_along_axis(d, i[..., None], -1)[..., 0]
    other = np.where(dl < dh, lo_i, hi_i); do = np.minimum(dl, dh); f = di / np.maximum(1e-6, di + do)
    th = B[np.arange(h)[:, None] % 4, np.arange(w)[None, :] % 4]
    idx = np.where(f > th, other, i) + 1
    ember = (al < 0.5) & (peak > 0.55)
    idx = np.where(ember, np.clip((2 + peak * 4).astype(int), 2, len(PAL) - 1), idx)
    idx = np.where((al >= 0.5) | ember, idx, 0)
    return Image.fromarray(PAL[idx].astype('uint8'))
def enc(dirr, name, fps=24):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(fps), '-i', f'{dirr}/%04d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-movflags', '+faststart', name], check=True)
out = sys.argv[1]
for clip in sorted(os.listdir('anim')):
    fs = sorted(glob.glob(f'anim/{clip}/f*.png')); assert fs, clip
    for sub in ('raw', 'game', 'side'): os.makedirs(f'post/{clip}/{sub}', exist_ok=True)
    for i, f in enumerate(fs):
        im = Image.open(f).convert('RGBA'); r = raw(im); g = game(im)
        r.save(f'post/{clip}/raw/{i:04d}.png'); g.save(f'post/{clip}/game/{i:04d}.png')
        side = Image.new('RGB', (1288, 480), (20, 18, 26)); side.paste(r, (0, 0)); side.paste(g.resize((g.width * K, g.height * K), Image.NEAREST), (648, 0))
        side.save(f'post/{clip}/side/{i:04d}.png')
    # the game look at true size: 2 screen px per dither px
    gs = f'post/{clip}/game2'; os.makedirs(gs, exist_ok=True)
    for i in range(len(fs)):
        g = Image.open(f'post/{clip}/game/{i:04d}.png'); g.resize((g.width * 2, g.height * 2), Image.NEAREST).save(f'{gs}/{i:04d}.png')
    enc(f'post/{clip}/side', f'{out}/{clip}-side.mp4'); enc(gs, f'{out}/{clip}-game.mp4')
    print(clip, len(fs))
