# Animatic editor

A one-screen page for judging the pace of a short film before anything is built: preview, timeline, the current shot's
length, picks and notes, and one button that sends it all back through Lavish. The editor knows nothing about any one
film; each film is a **board**.

- Build: `node art/animatic/build.mjs <folder>` turns `<folder>/src/board.js` into `<folder>/index.html`. Edit the
  board, never the built page. Pictures stay beside it; everything else is inlined, because Lavish's sandbox blocks
  module files and web fonts.
- Check: `node art/animatic/check.mjs <folder> [screenshot folder]` drives the page in muted headless Chrome under
  Lavish's sandbox (about 30 s). Look at the screenshots too: it can't judge a drawing.
- Boards live in `.lavish/<film>/` (not committed). The first is `.lavish/intro/`.

## A board

`src/board.js` default-exports:

| Field | What it is |
|---|---|
| `id`, `title` | `id` keys the saved work, so keep it stable |
| `shapes` | `{ wide: { label, W, H, … } }`: the screens to show, side by side; the first draws the timeline's thumbnails. Extra fields are the board's own layout |
| `shots` | `[{ id, name, sec, words, poster?, cues? }]`: `sec` is the starting length, `words` one or two sentences on what happens, `poster` the 0..1 moment that stands for the shot, `cues` its scratch sounds as `[u, name]` (names in `editor/sound.js` or the board's `sounds`), with an optional count passed to the sound |
| `picks` | `[{ id, shot?, ask, rec, choices: { value: label }, why, pictures? }]`: decisions, shown with their shot, or with every shot when `shot` is left out; `rec` is the recommendation and the starting choice; `pictures` gives a choice a reference: `{ value: [src, caption] }` |
| `load()` | resolves when pictures and fonts are ready; rejects if one is missing |
| `frame(c, shape, i, u, sec, picks)` | draws shot `i` at `u` (0..1 through it) on a 2D context. Same inputs, same picture: no clocks, no randomness, or scrubbing breaks |
| `fps` | optional, default 30 |
| `sounds(picks)` | optional: `{ name: (S, count) => … }`, played with the kit in `editor/sound.js` |
| `migrate(saved)` | optional: converts work saved by an older version of the page |

Saved timings, picks and notes follow their shot's id, so shots can be added, removed or reordered between rounds. A
removed shot takes its notes with it, and a length nobody touched follows the board's new `sec`.
