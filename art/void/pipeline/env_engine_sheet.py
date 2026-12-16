"""Lay env/engine's value thumbnails on one numbered greyscale sheet (system python with Pillow).

    python3 blender/env_engine_sheet.py

Reads env/engine/thumbs/t??.png and meta.json from env_engine_thumbs.py. Each light source gets a ring; one outside
the frame gets an arrow on the edge pointing its way.
"""
import json
import os

from PIL import Image, ImageDraw, ImageFont, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(os.path.dirname(HERE), "env", "engine")
TH = os.path.join(D, "thumbs")


def main():
    meta = json.load(open(os.path.join(TH, "meta.json")))
    n = len(meta)
    if n < 8:
        raise SystemExit(f"only {n} thumbnails")
    W, H, pad, lab = 400, 150, 14, 22
    cols = 2
    rows = (n + cols - 1) // cols
    sheet = Image.new("L", (cols * (W + pad) + pad, rows * (H + lab + pad) + pad + 30), 235)
    dr = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(size=14)
    dr.text((pad, 8), "engine: value thumbnails from the stage camera. Rings: light sources. Bars: the four creatures.", fill=20, font=font)
    for i in range(1, n + 1):
        m = meta[str(i)]
        im = ImageOps.grayscale(Image.open(os.path.join(TH, f"t{i:02d}.png")).convert("RGB"))
        x0 = pad + ((i - 1) % cols) * (W + pad)
        y0 = 30 + pad + ((i - 1) // cols) * (H + lab + pad)
        sheet.paste(im, (x0, y0 + lab))
        dr.text((x0, y0 + 2), f"{i}. {m['name']}", fill=0, font=font)
        for u, v in m["lights"]:
            cx, cy = x0 + u * W, y0 + lab + v * H
            if 0 <= u <= 1 and 0 <= v <= 1:
                dr.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), outline=255, width=2)
                dr.ellipse((cx - 9, cy - 9, cx + 9, cy + 9), outline=0, width=1)
            else:
                ex = min(max(cx, x0 + 8), x0 + W - 8)
                ey = min(max(cy, y0 + lab + 8), y0 + lab + H - 8)
                dx, dy = cx - ex, cy - ey
                L = max((dx * dx + dy * dy) ** 0.5, 1e-6)
                dx, dy = dx / L * 10, dy / L * 10
                dr.line((ex - dx, ey - dy, ex + dx, ey + dy), fill=255, width=3)
                dr.polygon([(ex + dx * 1.4, ey + dy * 1.4), (ex - dy * 0.6, ey + dx * 0.6), (ex + dy * 0.6, ey - dx * 0.6)], fill=255)
    sheet.save(os.path.join(D, "thumbs.png"))
    print("wrote", os.path.join(D, "thumbs.png"), sheet.size)


def colorkey():
    """env/engine/colorkey.png: the picked thumbnail rendered in colour, its light sources labelled, and the card's
    palette as swatches underneath."""
    im = Image.open(os.path.join(TH, "colorkey_raw.png")).convert("RGB")
    lab = json.load(open(os.path.join(TH, "colorkey.json")))
    card = json.load(open(os.path.join(D, "card.json")))
    W, H = im.size
    out = Image.new("RGB", (W, H + 120), (18, 16, 16))
    out.paste(im, (0, 40))
    dr = ImageDraw.Draw(out)
    font = ImageFont.load_default(size=15)
    dr.text((W - 220, 12), f"colour key, thumbnail {card['thumb']}", fill=(230, 220, 200), font=font)
    for i, (name, (u, v)) in enumerate(lab.items()):
        x, y = u * W, 40 + v * H
        x, y = min(max(x, 8), W - 8), min(max(y, 48), 40 + H - 8)
        tx, ty = min(x + 14, W - 200), y - 22 - 18 * (i % 2)
        dr.ellipse((x - 8, y - 8, x + 8, y + 8), outline=(255, 255, 255), width=2)
        dr.line((x + 6, y - 6, tx, ty + 9), fill=(255, 255, 255), width=1)
        dr.rectangle((tx - 2, ty, tx + 8 * len(name) + 4, ty + 18), fill=(0, 0, 0))
        dr.text((tx + 2, ty + 1), name, fill=(255, 255, 255), font=font)
    sw = W // len(card["palette"])
    for i, c in enumerate(card["palette"]):
        rgb = tuple(int(c[k:k + 2], 16) for k in (1, 3, 5))
        dr.rectangle((i * sw + 6, H + 52, (i + 1) * sw - 6, H + 96), fill=rgb, outline=(90, 90, 90))
        dr.text((i * sw + 8, H + 99), c, fill=(200, 200, 200), font=font)
    out.save(os.path.join(D, "colorkey.png"))
    print("wrote", os.path.join(D, "colorkey.png"))


if __name__ == "__main__":
    import sys
    colorkey() if "--colorkey" in sys.argv else main()
