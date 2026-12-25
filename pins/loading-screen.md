---
kind: work
pinned: 2026-12-25
reviewed: 2026-12-25
size: session
---
# A loading screen

> owner, 2026-12-25: "do pin a loading screen for later since there is a loading time that's too long for a white
> screen to handle"

`index.html` has no background and nothing to show of its own, so the page is white, then empty, until the game's
stylesheet and its script (1.6 MB, 450 KB compressed) have arrived and run. A loading screen has to be part of
`index.html` itself (its markup and style inline), since whatever comes with the game's files arrives too late.

To settle: what it shows (its words go in `writing/`, `docs/writing.md`), and whether it leaves once the title can be
drawn or stays until the first 3D room stands (`src/render/world3d/`; until then the room's still picture is there).

Related: the lag investigation of 2026-12-25 (rooms being built are what makes play stutter).
