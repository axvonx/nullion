"""Check a design language's card.json against its report.json (round 7). Exits 1 listing every problem.

Run: python3 blender/check_card.py <lang_id>

A card must have:
  id, name, line, rules (4-6), refs (3-6, files exist under refs/), cast (reaper, nan, bot, cow), constant, varies;
  variants: {character: [{"id": <model id, e.g. "reaper" or "reaper__b">, "label": "..."}]} covering every model built;
  palettes: first {"id": "original", ...}; then 3-4 more, each with source {artist, title, year, url, license}
            (copied from refs/look/manifest.json, or the language's own cited reference), "fit", and a "map" from
            EVERY colour in report.json "colors" to a new hex;
  motion: {"default": <motion id in refs/look/manifest.json>, "why"};
  shading: {"suits": [<shading ids in refs/look/manifest.json>], "why"};
  pairs: 3-6 of {"character", "ref" (refs/ path), "ref_crop" (file), "ours_crop" (file), "note"}; crop files
         live in r6/<id>/pairs/ and exist.
"""
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
lid = sys.argv[1]
d = root / "r6" / lid
card = json.loads((d / "card.json").read_text())
rep = json.loads((d / "report.json").read_text())
lib_path = root / "refs/look/manifest.json"
lib = json.loads(lib_path.read_text()) if lib_path.exists() else None
P = []
HEX = re.compile(r"^#[0-9a-f]{6}$")

for k in ("id", "name", "line", "rules", "refs", "cast", "constant", "varies", "variants", "palettes", "motion", "shading", "pairs"):
    if k not in card:
        P.append(f"missing key: {k}")
if card.get("id") != lid:
    P.append(f"id is {card.get('id')!r}, expected {lid!r}")
if not 4 <= len(card.get("rules", [])) <= 6:
    P.append("rules: want 4-6")
for r in card.get("refs", []):
    if not (root / "refs" / r["file"]).exists():
        P.append(f"refs: missing file refs/{r['file']}")
for ch in ("reaper", "nan", "bot", "cow"):
    if ch not in card.get("cast", {}):
        P.append(f"cast: missing {ch}")

built = {k.split("-", 1)[1] for k in rep["tris"]}
listed = {v["id"] for vs in card.get("variants", {}).values() for v in vs}
if built != listed:
    P.append(f"variants: built {sorted(built)} but listed {sorted(listed)}")
for ch, vs in card.get("variants", {}).items():
    for v in vs:
        if v["id"].split("__")[0] != ch:
            P.append(f"variants: {v['id']} listed under {ch}")

colors = set(rep["colors"])
pals = card.get("palettes", [])
if not pals or pals[0].get("id") != "original":
    P.append("palettes: the first must be {\"id\": \"original\"}")
if not 3 <= len(pals) - 1 <= 4:
    P.append(f"palettes: want 3-4 besides original, got {len(pals) - 1}")
for p in pals[1:]:
    src = p.get("source") or {}
    for k in ("artist", "title", "url"):
        if not src.get(k):
            P.append(f"palette {p.get('id')}: source.{k} missing")
    if not p.get("fit"):
        P.append(f"palette {p.get('id')}: fit missing")
    m = {k.lower(): v.lower() for k, v in p.get("map", {}).items()}
    missing = sorted(colors - set(m))
    if missing:
        P.append(f"palette {p.get('id')}: map misses {missing}")
    bad = [v for v in m.values() if not HEX.match(v)]
    if bad:
        P.append(f"palette {p.get('id')}: not #rrggbb: {bad}")

if lib is None:
    P.append("refs/look/manifest.json does not exist yet: wait for it")
else:
    mids = {m["id"] for m in lib["motion"]}
    sids = {s["id"] for s in lib["shading"]}
    if card.get("motion", {}).get("default") not in mids:
        P.append(f"motion.default {card.get('motion', {}).get('default')!r} not in {sorted(mids)}")
    for s in card.get("shading", {}).get("suits", []):
        if s not in sids:
            P.append(f"shading.suits: {s!r} not in {sorted(sids)}")

pairs = card.get("pairs", [])
if not 3 <= len(pairs) <= 6:
    P.append(f"pairs: want 3-6, got {len(pairs)}")
for i, p in enumerate(pairs):
    for k in ("character", "ref", "ref_crop", "ours_crop", "note"):
        if k not in p:
            P.append(f"pair {i}: missing {k}")
    if "ref" in p and not (root / "refs" / p["ref"]).exists():
        P.append(f"pair {i}: missing refs/{p['ref']}")
    for k in ("ref_crop", "ours_crop"):
        if k in p and not (d / "pairs" / p[k]).exists():
            P.append(f"pair {i}: missing r6/{lid}/pairs/{p[k]}")

if P:
    print(f"CARD {lid}: {len(P)} problems")
    for p in P:
        print(" -", p)
    sys.exit(1)
print(f"CARD {lid}: ok ({len(built)} models, {len(pals) - 1} palettes, {len(pairs)} pairs, {len(colors)} colours mapped)")
