"""Check a round-8 language: r8/<id>/card.json against its built characters. Exits 1 listing every problem.

    python3 blender/check_r8.py <id>
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CHARS = ["reaper", "nan", "bot", "cow"]
SCREENS = {"none", "halftone", "dither", "hatch", "grain", "paper"}


def check(lang):
    errs = []
    d = os.path.join(ROOT, "r8", lang)
    try:
        card = json.load(open(os.path.join(d, "card.json")))
        rep = json.load(open(os.path.join(d, "report.json")))
    except Exception as e:
        return [f"cannot read card.json/report.json: {e}"]
    for k in ("id", "name", "line", "palettes", "shading", "motion", "characters"):
        if k not in card:
            errs.append(f"card: missing {k}")
    if errs:
        return errs
    if card["id"] != lang:
        errs.append(f"card id {card['id']} != {lang}")
    for c in CHARS:
        if c not in rep:
            errs.append(f"{c}: not built (no report entry)")
            continue
        for f in (f"{c}.glb", f"{c}-strip.png"):
            if not os.path.exists(os.path.join(d, f)):
                errs.append(f"{c}: missing {f}")
        for need in ("idle", "signature", "react"):
            if need not in rep[c]["clips"]:
                errs.append(f"{c}: missing clip {need}")
        ch = card["characters"].get(c)
        if not ch:
            errs.append(f"card: characters.{c} missing")
        else:
            for k in ("label", "reads"):
                if not ch.get(k):
                    errs.append(f"card: characters.{c}.{k} missing")
            for clip in rep[c]["clips"]:
                if not ch.get("clips", {}).get(clip):
                    errs.append(f"card: characters.{c}.clips.{clip} has no one-line description")
    colors = sorted({x for c in CHARS if c in rep for x in rep[c]["colors"]})
    pals = card["palettes"]
    if not pals or pals[0].get("id") != "original":
        errs.append("palettes: the first must be id 'original'")
    if not 3 <= len(pals) - 1 <= 5:
        errs.append(f"palettes: {len(pals) - 1} non-original; want 3-5")
    for p in pals[1:]:
        src = p.get("source") or {}
        for k in ("artist", "title", "url"):
            if not src.get(k):
                errs.append(f"palette {p.get('id')}: source.{k} missing")
        if not p.get("fit"):
            errs.append(f"palette {p.get('id')}: fit (why it suits this language) missing")
        miss = [c for c in colors if c not in p.get("map", {})]
        if miss:
            errs.append(f"palette {p.get('id')}: map misses {miss}")
    sh = card["shading"]
    if not 2 <= len(sh) <= 4:
        errs.append(f"shading: {len(sh)} modes; want 2-4 (first is the default)")
    for s in sh:
        for k in ("id", "name", "why"):
            if not s.get(k):
                errs.append(f"shading {s.get('id')}: {k} missing")
        if not (s.get("source") or {}).get("title"):
            errs.append(f"shading {s.get('id')}: source (the work it comes from) missing")
        if s.get("screen", "none") not in SCREENS:
            errs.append(f"shading {s.get('id')}: screen {s.get('screen')} not one of {sorted(SCREENS)}")
        b = s.get("bands", 0)
        if not (isinstance(b, int) and 0 <= b <= 6):
            errs.append(f"shading {s.get('id')}: bands must be 0 (smooth) to 6")
    mo = card["motion"]
    for k in ("name", "why", "hold"):
        if k not in mo:
            errs.append(f"motion: {k} missing")
    if not (mo.get("source") or {}).get("title"):
        errs.append("motion: source (the work it comes from) missing")
    if mo.get("hold") not in (1, 2, 3):
        errs.append("motion: hold must be 1, 2 or 3 (frames each pose is held: 2 = on twos)")
    return errs


if __name__ == "__main__":
    errs = check(sys.argv[1])
    if errs:
        print("\n".join(errs))
        sys.exit(1)
    print("ok", sys.argv[1])
