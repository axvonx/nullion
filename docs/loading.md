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
  then the intro), a round or run under way (its clock runs), or a day that is over.
- **Reduced motion** (the game's setting or the system's): whole things change at once and letters stand instead of falling.

## How it works

- `src/entry.ts` is the page's first script, small enough to be there at once. It starts the screen, streams the game's file
  to tell how much has come, then runs it. It must stay small: `src/loading/words.ts` reads only its own writing file.
- `progress.ts` is what is known of the load; the estimate goes by bytes, their pace and how quick the machine has shown
  itself. It reads several seconds low in the middle of a slow phone's way into Endless.
- **It never keeps a player.** Without its pictures it lets go as soon as the game runs; on a machine that only gets still
  pictures, or whose rooms fail, `Dive.stills` counts as standing; a fatal error takes it off the page.
- **The drawings** (`public/loading/`, Application and Internet, wide and upright) are baked from the rooms:
  `npm run build:debug && node scripts/loading/bake.mjs`, about 15 seconds. A test fails when either room has got new stills since.
- Rounds, films and the recorder: `.lavish/loading-screen/` (local; `takes.md` is the record).
