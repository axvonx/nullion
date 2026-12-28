# The loading screen

Owner, 2026-12-25, after two rounds of films from the real game: the first room draws itself while the game loads, and the
name comes down letter by letter, the last one when everything is there. Code: `src/entry.ts`, `src/loading/`.

## What the player sees

- **The room:** blueprint lines, clay, colour, light, thing by thing. The four steps are the load's own: the game and its
  words, the room's files, building the room, its lights and shaders. No border, no labels, no stage names (owner: "a
  little cheeky").
- **The name** falls whole letter by whole letter, in the title's own pixels and place, so nothing jumps when the title takes
  over. In Endless it stands where the teleport card then has it, and ENDLESS joins it.
- **The time left** is approximate, under the name, in the name's font. Its words are `writing/loading.md`; they may only
  use signs that font has (tested).
- **Skip loading** sits where the prompt goes, from the moment the game can run. Enter, Space and Escape do the same. The
  title comes up at once, the last letters fall into it, the room is finished in sight, and a notice says so.
- **When:** only if more than about a second is left; it leaves when the first room stands. Not for a new player (dark page,
  then the intro), a day under way (its clock runs), or a day that is over.
- **Endless** gets it on every way in: a new run, a saved one, and Restart run. A saved run's is of the room it stands in,
  seen from its top; the camera goes down to the run's depth once the drawing is gone. If a round's clock still runs it does
  not hold the player: they are let in as soon as the game can, the room finishing in sight.
- **Reduced motion** (the game's setting or the system's): whole things change at once and letters stand instead of falling.

## How it works

- `src/entry.ts` is the page's first script, small enough to be there at once. It starts the screen, streams the game's file
  to tell how much has come, then runs it. It must stay small: `src/loading/words.ts` reads only its own writing file.
- `progress.ts` is what is known of the load; the estimate goes by bytes, their pace and how quick the machine has shown
  itself. Into Endless it starts from the pace of the last room's files.
- **It never keeps a player.** Without its pictures it lets go as soon as the game runs; on a machine that only gets still
  pictures, or whose rooms fail, `Dive.stills` counts as standing; a fatal error takes it off the page.
- **It lies on the finished room, pixel for pixel, on every screen** (owner, 2026-12-28: the two did not agree). `Drawing.fit` makes it for the
  canvas it is shown on: each scene pixel gets what the room's own camera has there. The camera never stretches its upright shot: a
  wider or longer screen sees more round the same middle, so the upright drawings (384 x 490) reach past any screen from 1.1 to 2.5
  times as high as wide, and only what the screen shows is used (`DRAWN`, `drawnScale` in `src/render/world3d/picture.ts`). The scene's grid
  (`sceneGrid`), the picture (`pictureFor`), its corner and the lean of some rooms (`cornerOf`, `leanOf`) are the same code for both, and
  a machine that only gets still pictures gets the drawing laid on those once that is known, and a picture that was held while the page got lower stays held in the world behind (`heldAt`). Turned, the page gets the other drawing.
- What still differs at the end: the day's critters and props, and what moves.
- **The drawings** (`public/loading/`, every room of Endless, wide and upright, 6.4 MB; a load fetches one room's) are baked from
  the rooms: `npm run build:debug && node scripts/loading/bake.mjs [room…]`, a few seconds a room. A test fails when a room has
  got new stills since, or has no drawing.
- Rounds, films and the recorder: `.lavish/loading-screen/` (local; `takes.md` is the record).
