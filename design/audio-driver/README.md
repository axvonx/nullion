# Audio Driver: the song and its stage

Sources of the Audio Driver (Drivers): the owner's finished song, the editor it was made in, and the stage's models.
The working copy is `.lavish/techno/`, which is not in git; this is a snapshot of 2026-12-26.

- `saves/final-2026-12-26.json`: the finished song, as the editor saves it.
- `src/`: the editor and its sound engine (`song.js`, `engine.js`, `voices.js`, `fx.js`, `dsp.js`, `app.js`), its checks
  (`*.mjs`, run through `design/fidelity/tools/props/slot.sh`), and `save-server.mjs`, which needs a key of 16 or more
  characters in `saves/token`. Never commit that key, nor the built `index.html`, which contains it.
- `src/samples/`: recordings from Freesound, all CC0 (`credits.json`).
- `src/stage/`: the 3D stage and its models from Poly Pizza. Authors and licences are under `models` in `src/words.json`;
  the five in the game are also in `public/sound-credits.txt`. "Stage speaker" is only in the editor.
- `bake/dj-bake.py`: models and song into `design/fidelity/props3t/dj.data.js`. `bake/dj-stage-model.py`: the Field
  Manual's plate and model.

Not here: the reference photos and pictures (`.lavish/techno/refs/`) that `src/build.mjs` puts on the finished page, so
that script runs only once they are copied to `refs/`, with the font at `.lavish/fonts/`.
