# Musical critters: the pilot's sources

Two tunes ("Daisy Bell" and the original "Idle loop") on two players (squeezebox walker, choosy barrel organ), accepted by the
owner on 2026-12-27. Why and what was settled: `docs/superpowers/specs/2026-12-26-musical-critters-pilot-design.md`.
The working copy is `.lavish/musical/`, which is not in git; this is a snapshot of 2026-12-27.

- `src/tunes.mjs`: the notes. `src/synth.mjs`: the reed and the wooden pipes. `src/render.mjs`: writes the four recordings and
  `score.json` (when each note and rest falls) into `../out/`.
- `src/squeeze.js`, `src/organ.js`: the two critters, moved by that score.
- `src/page.src.html`, `app.js`, `view.js`, `build.mjs`: the review page. `save-server.mjs` needs a key of 16 or more characters
  in `../saves/token`. Never commit that key, nor the built `index.html`, which contains it.
- `src/check-sound.mjs`: pitch, loudness and the loop's join. `src/check-page.mjs wide|phone`, `src/sheet.mjs`: the page (Chrome
  through `slot.sh`, as `design/fidelity/tools/props/slot.sh`).
- `saves/round-1.json`: the owner's picks.

The recordings (11 MB) are not here: `node render.mjs` makes them again. The scripts expect to stand in `.lavish/musical/src/` and
use this Mac's paths, the critters' kit in `.lavish/fidelity/`, the bundler settings in `.lavish/techno/src/stage/`, the game's
sounds in `.lavish/sound3d/` and the font in `.lavish/fonts/`.
