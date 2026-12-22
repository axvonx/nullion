# Props and critters check tools (round 18; moved from a session scratchpad 2026-12-22)

All headless Chrome goes through `slot.sh` (4 shared slots; a 16 GB Mac; every tool passes --mute-audio).

- `pp.sh <layer> [day] [solo id] [outdir]`: build one layer's props page and shoot its card and view; prints errors and boxes.
- `slot.sh node sheet.mjs <page.html> <out.png> <layer> 1 [ids]`: contact sheets, 7 views per prop or critter (one layer per call when ids are given); writes `<out>-<layer>.png`.
- `slot.sh node smoke.mjs <page.html> <outdir>`: the whole page loads; prints `{"errors":[],...}`.
- `slot.sh node fxsheet.mjs <page.html> <out.png> <layers comma> 1` (env TRIGS, FRAC): every in-world indicator option per layer.
- `slot.sh node ppeek-sel.mjs <page.html> <out.png> <layer>` (env SEL): screenshot one element.
- `slot.sh node errs.mjs <page.html>`: the page's load exceptions.
- `slot.sh node insp.mjs ...`: inspector captures.
