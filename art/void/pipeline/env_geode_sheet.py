"""Assemble the geode's value thumbnails into env/geode/thumbs.png, and label the colour key (system python, Pillow).

    python3 blender/env_geode_sheet.py thumbs <tile_dir>
    python3 blender/env_geode_sheet.py colorkey <render.png>
"""
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFont, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), "env", "geode")
FONT = ImageFont.load_default(size=15)
SMALL = ImageFont.load_default(size=12)


def to_px(s, w, h):
    return (s[0] * 0.5 + 0.5) * w, (0.5 - s[1] * 0.5) * h


def thumbs(tiles):
    meta = json.load(open(os.path.join(tiles, "meta.json")))
    keys = sorted(meta, key=int)
    tw, th, cap, pad, cols = 480, 200, 22, 10, 2
    rows = (len(keys) + cols - 1) // cols
    sheet = Image.new("L", (cols * (tw + pad) + pad, rows * (th + cap + pad) + pad + 30), 14)
    d = ImageDraw.Draw(sheet)
    d.text((pad, 8), "geode: value thumbnails from the stage camera (o = creature, + = set light)", fill=200, font=FONT)
    for k, n in enumerate(keys):
        m = meta[n]
        im = ImageOps.grayscale(Image.open(os.path.join(tiles, f"t{int(n):02d}.png")).convert("RGB"))
        x0, y0 = pad + (k % cols) * (tw + pad), 30 + pad + (k // cols) * (th + cap + pad)
        sheet.paste(im, (x0, y0 + cap))
        d.text((x0, y0 + 3), f"{int(n)}  {m['label']}", fill=235, font=FONT)
        for s in m["marks"]:
            x, y = to_px(s, tw, th)
            d.ellipse((x0 + x - 5, y0 + cap + y - 5, x0 + x + 5, y0 + cap + y + 5), outline=0, width=2)
        for name, s in m["lights"]:
            x, y = to_px(s, tw, th)
            x, y = min(max(x, 8), tw - 8), min(max(y, 8), th - 8)
            X, Y = x0 + x, y0 + cap + y
            d.line((X - 7, Y, X + 7, Y), fill=255, width=2); d.line((X, Y - 7, X, Y + 7), fill=255, width=2)
            d.text((min(X + 9, x0 + tw - 110), Y - 7), name, fill=255, font=SMALL)
    sheet.save(os.path.join(OUT, "thumbs.png"))
    print("wrote", os.path.join(OUT, "thumbs.png"), sheet.size)


def colorkey(render):
    meta = json.load(open(render + ".json"))
    im = Image.open(render).convert("RGB")
    w, h = im.size
    cap = 34
    out = Image.new("RGB", (w, h + cap), (6, 7, 14))
    out.paste(im, (0, cap))
    d = ImageDraw.Draw(out)
    d.text((12, 9), f"geode colour key: {meta['label']}", fill=(230, 248, 255), font=FONT)
    for name, s in meta["lights"]:
        x, y = to_px(s, w, h)
        x, y = min(max(x, 14), w - 14), min(max(y, 14), h - 14) + cap
        d.ellipse((x - 9, y - 9, x + 9, y + 9), outline=(230, 248, 255), width=2)
        d.text((x + 13, y - 8), name, fill=(230, 248, 255), font=FONT)
    out.save(os.path.join(OUT, "colorkey.png"))
    print("wrote colorkey", out.size)


if __name__ == "__main__":
    {"thumbs": thumbs, "colorkey": colorkey}[sys.argv[1]](sys.argv[2])
