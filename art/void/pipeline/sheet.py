"""Lay out each language's character sheet from blender/sheet.mjs's cells: a row per character variant, the four
angles across, each cell tagged "<LANG> · S<n>" (the shading legend is on the page). Usage:
python3 blender/sheet.py <cells dir>  ->  r6/<lang>/sheet.png"""
import json
import pathlib
import sys
from PIL import Image, ImageDraw, ImageFont

root = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1])
cells = json.loads((src / "cells.json").read_text())
NAME = {"reaper": "the reaper", "nan": "NaN", "bot": "kernel bot", "cow": "COW"}
ANG = ["front", "three-quarter", "side", "back"]
CW, CH, LW, TH = 230, 250, 150, 26
font = ImageFont.load_default(size=15)
small = ImageFont.load_default(size=12)
for lang in dict.fromkeys(c["lang"] for c in cells):
    mine = [c for c in cells if c["lang"] == lang]
    rows = list(dict.fromkeys(c["vid"] for c in mine))
    sheet = Image.new("RGB", (LW + CW * 4, TH + CH * len(rows)), "#0d0a12")
    d = ImageDraw.Draw(sheet)
    for ai, a in enumerate(ANG):
        d.text((LW + ai * CW + 8, 6), a, fill="#8fb7ff", font=font)
    for ri, vid in enumerate(rows):
        y = TH + ri * CH
        c0 = next(c for c in mine if c["vid"] == vid)
        d.text((8, y + 10), NAME.get(c0["char"], c0["char"]), fill="#ffb000", font=font)
        d.text((8, y + 30), f"variant {chr(65 + c0['variant'])}", fill="#c9c4b4", font=small)
        words, line, ly = c0["label"].split(), "", y + 48
        for w in words:   # wrap the variant's idea into the label column
            if d.textlength(line + " " + w, font=small) > LW - 14:
                d.text((8, ly), line, fill="#8b8598", font=small); line, ly = w, ly + 15
            else:
                line = (line + " " + w).strip()
        d.text((8, ly), line, fill="#8b8598", font=small)
        for ai, a in enumerate(ANG):
            c = next(c for c in mine if c["vid"] == vid and c["angle"] == a)
            im = Image.open(src / c["file"]).convert("RGB")
            w, h = im.size
            side = min(w, h)
            im = im.crop(((w - side * 0.8) / 2, (h - side) / 2, (w + side * 0.8) / 2, (h + side) / 2)).resize((CW - 4, CH - 4))
            sheet.paste(im, (LW + ai * CW + 2, y + 2))
            tag = f"{c['name'].split()[0].upper()} · S{c['s']}"
            tw = d.textlength(tag, font=small)
            x0, y0 = LW + ai * CW + 6, y + CH - 24
            d.rectangle((x0, y0, x0 + tw + 8, y0 + 17), fill="#000000")
            d.text((x0 + 4, y0 + 2), tag, fill="#ffb000", font=small)
    out = root / "r6" / lang / "sheet.png"
    sheet.save(out, optimize=True)
    print(f"{out.relative_to(root)}: {len(rows)} rows")
