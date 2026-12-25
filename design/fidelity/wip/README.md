# The Endless "not finished" screen

Three presentations: `a.html` letters, `b.html` shaft, `c.html` stairs. `sheet.png` shows all three at 1440x900 and 390x844.

- `src/stage.js` runtime (the rooms' kit, critters, hats, boards, letters); `src/letters.js`, `shaft.js`, `stairs.js` the scenes; `src/wip.js` exports `mount(canvas, { which, reduced })` returning `{ resize(cssW, cssH), frame(seconds), dispose() }`.
- `node wip/build.mjs` builds `out/wip.js` and the pages. The critters are read from their own files through `cast.json`.
- From `.lavish/fidelity`, each through `zsh tools/props/slot.sh node`: `wip/shoot.mjs` (stills), `wip/check.mjs` (the done-when), `wip/turn.mjs` (critters from three sides), `wip/high.mjs` (how far they reach). Then `python3 -I wip/sheet.py`.
- `refs/takes.md` references and takes, `thumbs/sheet.png` thumbnails.
