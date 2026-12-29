"""Check a round-10 environment: env/<id>/ against R10_ENV_BRIEF.md. Exits 1 listing every problem.

    python3 blender/check_env.py <id>
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
HEX = re.compile(r"^#[0-9a-fA-F]{6}$")
MAX_OPT = 6 * 1024 * 1024


def check(env):
    errs = []
    d = os.path.join(ROOT, "env", env)
    try:
        card = json.load(open(os.path.join(d, "card.json")))
    except Exception as e:
        return [f"cannot read card.json: {e}"]
    for k in ("id", "name", "layer", "line", "why_here", "thumb", "thumb_why", "background", "fog", "key", "glow", "palette"):
        if k not in card:
            errs.append(f"card: missing {k}")
    if errs:
        return errs
    if card["id"] != env:
        errs.append(f"card id {card['id']} != {env}")
    if f"text('layers.{card['layer']}.blurb')" not in open(os.path.join(ROOT, "..", "..", "src", "layers", "meta.ts")).read():
        errs.append(f"layer {card['layer']}: not in src/layers/meta.ts")
    for k in ("background",):
        if not HEX.match(card[k]):
            errs.append(f"{k}: not #rrggbb")
    fog = card["fog"]
    if not (HEX.match(fog.get("color", "")) and 0 <= fog.get("near", -1) < fog.get("far", -1)):
        errs.append("fog: needs color #rrggbb and 0 <= near < far")
    key = card["key"]
    if not (isinstance(key.get("dir"), list) and len(key["dir"]) == 3 and HEX.match(key.get("color", "")) and HEX.match(key.get("shadow", ""))):
        errs.append("key: needs dir [x,y,z], color and shadow #rrggbb")
    if not (isinstance(card["glow"], (int, float)) and 0 <= card["glow"] <= 2):
        errs.append("glow: a number 0-2")
    if "motes" in card:
        m = card["motes"]
        if not (HEX.match(m.get("color", "")) and isinstance(m.get("count"), int) and 0 < m["count"] <= 600 and len(m.get("drift", [])) == 3):
            errs.append("motes: needs color, count 1-600, size, drift [x,y,z]")
    if not all(HEX.match(c) for c in card["palette"]) or len(card["palette"]) < 3:
        errs.append("palette: at least 3 #rrggbb")
    for f in ("thumbs.png", "colorkey.png", "set.glb", "set.opt.glb", "refs.json", "shot-lantern-1.png", "shot-lantern-2.png", "shot-lantern-3.png"):
        if not os.path.exists(os.path.join(d, f)):
            errs.append(f"missing {f}")
    opt = os.path.join(d, "set.opt.glb")
    if os.path.exists(opt) and os.path.getsize(opt) > MAX_OPT:
        errs.append(f"set.opt.glb is {os.path.getsize(opt) / 1048576:.1f} MB; at most 6")
    try:
        refs = json.load(open(os.path.join(d, "refs.json")))
    except Exception as e:
        errs.append(f"cannot read refs.json: {e}")
        refs = []
    if not 6 <= len(refs) <= 10:
        errs.append(f"refs: {len(refs)}; want 6-10")
    for i, r in enumerate(refs):
        for k in ("title", "year", "url", "license", "take"):
            if not r.get(k):
                errs.append(f"ref {i}: {k} missing")
        if not (r.get("artist") or r.get("maker")):
            errs.append(f"ref {i}: artist or maker missing")
        if r.get("file") and not os.path.exists(os.path.join(d, "refs", r["file"])):
            errs.append(f"ref {i}: file refs/{r['file']} missing")
    return errs


if __name__ == "__main__":
    errs = check(sys.argv[1])
    if errs:
        print("\n".join(errs))
        sys.exit(1)
    print("ok", sys.argv[1])
