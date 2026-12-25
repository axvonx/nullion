# Props and critters check tools (round 18; moved from a session scratchpad 2026-12-22)

All headless Chrome goes through `slot.sh` (4 shared slots; a 16 GB Mac; every tool passes --mute-audio).

- `pp.sh <layer> [day] [solo id] [outdir]`: build one layer's props page and shoot its card and view; prints errors and boxes.
- `slot.sh node sheet.mjs <page.html> <out.png> <layer> 1 [ids]`: contact sheets, 7 views per prop or critter (one layer per call when ids are given); writes `<out>-<layer>.png`.
- `slot.sh node smoke.mjs <page.html> <outdir>`: the whole page loads; prints `{"errors":[],...}`.
- `slot.sh node fxsheet.mjs <page.html> <out.png> <layers comma> 1` (env TRIGS, FRAC): every in-world indicator option per layer.
- `slot.sh node ppeek-sel.mjs <page.html> <out.png> <layer>` (env SEL): screenshot one element.
- `slot.sh node errs.mjs <page.html>`: the page's load exceptions.
- `slot.sh node insp.mjs ...`: inspector captures.
- `slot.sh node donewhen.mjs <page.html> <outdir> [layers comma]`: every layer has a critter on day 1 and every species draws alone; writes 8 frames per layer.
- `slot.sh node loose.mjs <page.html> [layers comma]`: no critter part comes loose from its model over 24 s (`BREAK=1` must fail).
- `slot.sh node cards.mjs <before.html> <after.html> <layers comma>`: the accepted main-page cards match pixel for pixel.
- `slot.sh node strip.mjs <page.html> <layer> <day> <loop s> <out.png>`: 12 frames over a loop, to look for critters lost, bunched or cut off.

`check.py` remembers (2026-12-24): what `scenery` and `vanish` found for every critter in every place is kept in `out/check-<layer>/known.json` with a fingerprint of all it rests on (`changed.mjs`), so a moved place or a new size looks at that place or critter only, and anything else in the page looks at everything. `--fresh` forgets. `overlapcheck.mjs` is its `overlap` line. After changing `changed.mjs`, run `python3 tools/props/changed_test.py`: edits a copy of Ring −2 in 13 ways and says whether each marks what it should.
