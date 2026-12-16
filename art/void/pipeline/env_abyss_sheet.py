"""Lay out env/abyss/thumbs.png (ten numbered greyscale thumbnails, cast marks, light marks) and colorkey.png (the
pick in colour, light sources labelled) from blender/env_abyss_thumbs.py's renders. System python (PIL):

    python3 blender/env_abyss_sheet.py thumbs
    python3 blender/env_abyss_sheet.py color N
"""
import json
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
D = ROOT / "env" / "abyss"
T = D / "thumbs"
LABEL = {"ring": "hole's ring", "ember": "ember vent", "bit": "lone bit", "below": "glow from the drop", "shaft": "cold shaft"}
NOTES = {
    1: "open void: ledge, nothing but the ring",
    2: "Bocklin gap: fin walls close to a notch",
    3: "closed cavern: ember vent the brightest",
    4: "overhang lip crops the top; ring low",
    5: "one cliff right; left falls away; lone bit",
    6: "causeway: abyss in front and behind",
    7: "chimney forest, two embers mid-depth",
    8: "low slot cave, cold shaft through a crack",
    9: "foreground stubs frame; ring high right",
    10: "eclipse: the hole fills the back",
}


def marks(d, w, h, m, x0, y0, colour, small):
    for (a, b) in m["cast"]:
        ax, ay = x0 + a[0] * w, y0 + a[1] * h
        bx, by = x0 + b[0] * w, y0 + b[1] * h
        d.line((ax, ay, ax, ay - 7), fill=colour, width=2)
        d.line((bx, by, bx, by + 5), fill=colour, width=2)
    for kind, lx, ly in m["lights"]:
        px, py = x0 + lx * w, y0 + ly * h
        inside = 0 <= lx <= 1 and 0 <= ly <= 1
        px, py = min(max(px, x0 + 6), x0 + w - 6), min(max(py, y0 + 6), y0 + h - 6)
        r = 9
        d.ellipse((px - r, py - r, px + r, py + r), outline="#ffffff", width=1)
        d.text((px + r + 2, py - 7), ("" if inside else "off-frame ") + LABEL[kind], fill="#ffffff", font=small)


def thumbs():
    m = json.loads((T / "marks.json").read_text())
    W, H, PAD, TOP = 480, 180, 14, 22
    cols, rows = 2, 5
    sheet = Image.new("RGB", (PAD + cols * (W + PAD), 44 + rows * (H + TOP + PAD)), "#0b0b0d")
    d = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(size=16)
    small = ImageFont.load_default(size=11)
    d.text((PAD, 12), "abyss: value thumbnails from the stage camera  (ticks = feet and head of the four cast positions, circles = light sources)", fill="#d8d8d8", font=font)
    for n in range(1, 11):
        i = n - 1
        x0 = PAD + (i % cols) * (W + PAD)
        y0 = 44 + (i // cols) * (H + TOP + PAD) + TOP
        im = ImageOps.grayscale(Image.open(T / f"{n:02d}.png").convert("RGB")).convert("RGB")
        sheet.paste(im, (x0, y0))
        d.text((x0, y0 - 19), f"{n}", fill="#ffffff", font=font)
        d.text((x0 + 28, y0 - 16), NOTES[n], fill="#a0a0a0", font=small)
        marks(d, W, H, m[str(n)], x0, y0, "#c8c8c8", small)
    sheet.save(D / "thumbs.png", optimize=True)
    print("wrote", D / "thumbs.png")


def color(n):
    m = json.loads((T / "marks-color.json").read_text())[str(n)]
    im = Image.open(T / f"color-{n:02d}.png").convert("RGB")
    W, H = im.size
    out = Image.new("RGB", (W, H + 70), "#060608")
    out.paste(im, (0, 0))
    d = ImageDraw.Draw(out)
    font = ImageFont.load_default(size=18)
    small = ImageFont.load_default(size=14)
    marks(d, W, H, m, 0, 0, "#ffb000", small)
    d.text((14, H + 10), f"abyss colour key (thumbnail {n})", fill="#ffffff", font=font)
    d.text((14, H + 38), "cold: the hole's ring and disk (#9ce0ff), the lone bit; warm: two dying ember vents (deep red); "
           "the cast: each core its own colour, the brightest values on stage and the light the ash shows", fill="#b0b0b0", font=small)
    out.save(D / "colorkey.png", optimize=True)
    print("wrote", D / "colorkey.png")


if __name__ == "__main__":
    if sys.argv[1] == "thumbs":
        thumbs()
    elif sys.argv[1] == "color":
        color(int(sys.argv[2]))
    else:
        raise SystemExit("usage: thumbs | color N")
