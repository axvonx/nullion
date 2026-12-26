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

Settled by the owner, 2026-12-25, from four live proposals (`.lavish/loading-screen/`, local; its record is `takes.md`):

1. **The room draws itself.** The first room goes from blueprint lines to clay to colour to light, thing by thing, from the
   room's own 3D shapes; a title block in the corner says the stage and the time left. (Not taken: the name laid brick by
   brick, a light going down the rooms, a tape.)
2. **It leaves when the first room stands**, not when the title could show and not when the room below stands too.
3. **Short loads don't show it:** only when more than about a second is left.
4. **"Skip loading"** is offered as soon as the game can run. The title comes up over the unfinished room, which goes on
   finishing in sight, and a notice says "Skipping loading. Expect brief instability."
5. **Entering Endless gets it too**, with Endless's first room, Internet.

Next, the owner's words: "come back with prototypes, built from the real game, using screen recordings of the real game with
this screen in it (both loading the daily and endless)". Building it into the game for good waits for their yes on those.

Measured 2026-12-25 (0.34.5-alpha, headless Chrome on an M4; not on a real phone), seconds until the title / the first room:
50 Mbit/s 0.2 / 1.1; 9 Mbit/s and the processor slowed 4x 0.8 / 4.8; 1.6 Mbit/s and slowed 4x 3.2 / 19.1.

Prototype, 2026-12-25: branch `loading-screen` (worktree `~/nullion-wt-loading`), filmed for the owner in
`.lavish/loading-screen/`. Not merged. Before it ships: its words into `writing/`, tests, the drawings baked by a script in
the repo, and a changelog line. It shows only over a stack that starts at the top; a round under way opens at once, as its
clock runs. Found on the way: Endless loads and indexes every category before it starts, about 5 s on a computer over 4G and
15 s on a phone four times slower, and Skip can only come after that.

Owner, 2026-12-25, on the films: it goes in, with changes. No border, stage names or "Drawing X", only an approximate time;
the name comes down letter by letter until everything is loaded, the time under it in nullion's font, Skip where the prompt
sits. Endless loads its first questions and the rest during play (its own piece of work, after this). First-time players get
no drawing: the dark page, then the intro. Filmed again that day; the go-ahead on those films is still open.

Related: the lag investigation of 2026-12-25 (rooms being built are what makes play stutter).
