"""Lays out the black-hole set piece's sheets: numbered value thumbnails with their one-line idea.

    python3 blender/bh_sheet.py setpiece   -> env/blackhole/thumbs.png      (from thumbs/sp-NN.png + thumbs/lines.json)
    python3 blender/bh_sheet.py islands    -> env/blackhole/islands/thumbs.png (from islands/thumbs/NN.png + pool.json)
    python3 blender/bh_sheet.py color      -> env/blackhole/colorkeys.png    (every color-*.png, set piece first)
"""
import json
import os
import sys
import textwrap

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV = os.path.join(ROOT, "env", "blackhole")
FONT = os.path.join(ROOT, "fonts")


def font(size):
    for f in sorted(os.listdir(FONT)):
        if f.lower().endswith((".ttf", ".otf")):
            return ImageFont.truetype(os.path.join(FONT, f), size)
    return ImageFont.load_default(size)


def sheet(items, out, cols, grey=True, tw=None):
    """items: (png path, number label, caption). Fails loudly if a thumbnail is missing."""
    for p, _, _ in items:
        if not os.path.exists(p):
            raise SystemExit(f"missing {p}")
    ims = [Image.open(p).convert("RGB") for p, _, _ in items]
    if grey:
        ims = [ImageOps.grayscale(i).convert("RGB") for i in ims]
    w, h = ims[0].size
    if tw:
        ims = [i.resize((tw, int(tw * h / w))) for i in ims]
        w, h = ims[0].size
    cap_h = 46
    rows = (len(ims) + cols - 1) // cols
    S = Image.new("RGB", (cols * (w + 12) + 12, rows * (h + cap_h + 12) + 12), (20, 18, 26))
    d = ImageDraw.Draw(S)
    fb, fs = font(22), font(15)
    for k, (im, (_, num, cap)) in enumerate(zip(ims, items)):
        x, y = 12 + (k % cols) * (w + 12), 12 + (k // cols) * (h + cap_h + 12)
        S.paste(im, (x, y))
        d.rectangle((x, y, x + 34, y + 28), fill=(255, 176, 0))
        d.text((x + 6, y + 3), str(num), font=fb, fill=(20, 17, 26))
        for i, line in enumerate(textwrap.wrap(cap, int(w / 7.2))[:2]):
            d.text((x, y + h + 4 + i * 18), line, font=fs, fill=(235, 230, 214))
    S.save(out)
    print("wrote", out, S.size)


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else ""
    if mode == "setpiece":
        lines = json.load(open(os.path.join(ENV, "thumbs", "lines.json")))
        sheet([(os.path.join(ENV, "thumbs", "sp-%02d.png" % (i + 1)), i + 1, l) for i, l in enumerate(lines)], os.path.join(ENV, "thumbs.png"), 5)
    elif mode == "islands":
        pool = json.load(open(os.path.join(ENV, "islands", "pool.json")))
        sheet([(os.path.join(ENV, "islands", "thumbs", "%02d.png" % e["n"]), e["n"], f'{e["name"]} ({e["layer"].replace("−", "-")})') for e in pool],
              os.path.join(ENV, "islands", "thumbs.png"), 5)
    elif mode == "color":
        card = json.load(open(os.path.join(ENV, "card.json")))
        pool = {e["n"]: e for e in json.load(open(os.path.join(ENV, "islands", "pool.json")))}
        items = [(os.path.join(ENV, "thumbs", f"color-sp-{card['thumb']}.png"), card["thumb"], "the set piece: " + card["thumb_why"].split(".")[0])]
        for n in card["island_keys"]:
            items.append((os.path.join(ENV, "islands", "thumbs", "color-%02d.png" % n), n, pool[n]["name"]))
        sheet(items, os.path.join(ENV, "colorkeys.png"), 2, grey=False, tw=640)
    else:
        raise SystemExit("usage: bh_sheet.py setpiece | islands | color")


main()
