# The Nulland Void

The spec to build the Void from. It gathers the settled decisions; their history, with the owner's reasons and the
options turned down, stays in `docs/decisions.md` under "True Endless: name, fiction and shape" (design session 2
and rounds 2 to 5). Each section names the round it comes from. How the 3D characters and sets are made is
`docs/void-art-pipeline.md`. Where a later round replaced an earlier one, only the later one is here.

**Being rethought (owner, 2026-12-26):** the Void may become an anthology: chapters, each a large set piece, made of
short puzzle episodes. That thinking is preliminary and lives in `design/void/anthology.md`. If it goes ahead it replaces
"Worlds and islands", "The stroll" and "Scope before shipping" below; until then they stand as written, and nothing new
should be built from them without asking.

## What it is

The Nulland Void is the realm under Endless's bottom, the Landauer limit. It replaces the working name "True
Endless"; "Endless" keeps its name (2026-12-03). It is a separate stack from Endless, and its play-through is a
**stroll** (`docs/modes.md`, "Words for a play-through").

Names (working, 2026-12-03; nothing renamed in code):

- the realm is **the Nulland Void** ("Null and Void");
- everyone in it calls it **Nothing**, and the nickname carries the joke in copy;
- **Nulltopia** is its main settled region or civilisation.

**The lead story** (lore thread (a), 2026-12-03): Landauer's limit is the price of erasing a bit. Erasing means
resetting to zero, and the price is paid in heat, so every bit ever erased ended up here and the place is warm.

**The threads that support it** (2026-12-03; kept beside the lead in round 4):

- (b) below the limit nothing can be erased, so nothing is lost: no hearts, and everything can be undone;
- (c) reversible computing only stays free if it goes slowly, which is why this is a stroll;
- (d) every null pointer points here, and the far side of `/dev/null` rains down;
- (e) the natives are the falsy family (nil, None, undefined, NaN, void, the empty string, negative zero) and the
  erased (unsaved documents, dropped tables, closed tabs).

**The worlds are a reconstruction** (round 4): everything erased grows back into the machine it came from, the same
stack rebuilt from memory and a little wrong. The islands' funny business is the "sometimes wrong". The settled
commons (Nulltopia, the quarters, PID 0) is the floor: the Landauer abyss grown into a town.

**Why the player is here** (2026-12-03): the player is a stack frame with a return address, the only thing here with
somewhere to go back to. Each answer calls its subject back into the scene ("a thing is lost only when nothing refers
to it").

On file, not the lead (round 4): undefined behaviour and the resort framing. Pinned as alternatives to add alongside
the lead: dreams as the day's residue and an afterlife for dead tech (`pins/void-lore-alternatives.md`).

The wider lore brainstorm (how things get here, the Zero Page and the COWs, inversions, forms, corruption weather,
region seeds) is in `docs/decisions.md`; it is material to draw from, not settled spec, except where a section below
says so.

## Getting in: the door

The door is **depth alone**: reaching the Landauer limit in Endless (design session 2; round 4 (12)). Achievements
do not gate it; the Void ships before them. Endless was retuned so a good player sometimes gets there (round 2 (12),
shipped: `docs/modes.md`, Frames).

**Two more ways in** (owner, 2026-12-26: "I think so, yes, that's a good idea"; not built): finishing seven dailies, and
a secret the owner will reveal, pressing Enter seven times on the title screen. Neither earns depth achievements. This
widens "depth alone" above.

**"Here goes Nothing"** (round 5 (1); round 6 (3)): a floating black hole beside the end card of an Endless run that
reached the bottom (no other end card carries it). It plays the same door as fast travel. The finale's own hole has
gone by the time the card shows.

**The hole** (round 6 (1)): the finale's own black hole drawn small: its disk particles, palette, brighter
approaching side and pale-blue horizon, one game pixel each, on a real 3D plane that sways. It sits in a dithered dark
pocket with a pulsing violet rim, so it reads on any sky, and floats over its shadow. The door follows the finale's
pull: the hole wakes and spins up as it flies to the centre, the screen darkens, the HUD lifts onto orbits in the
disk's plane and spirals in, then the finale's black disc grows over everything. The prototype is
`.lavish/void-achievements/void-door.html` (take 2).

**The door's timing** (round 5 (2)):

1. the hole flies to the centre (0.9 s);
2. the screen is pulled into it and darkens (by 2.4 s);
3. the hole swells over everything as its glow dies (black at about 2.9 s);
4. half a second of black;
5. the Void fades in at the abyss (by 5.4 s).

Never through white, no pop.

**Fast travel** (round 5 (3)): the same floating hole beside the prompt, in Endless only, once the player has been
through "Here goes Nothing". Jumping saves the run (resumable) and marks it jumped, so depth achievements don't count
for it.

**Quick jump's rail** (round 2 (11); round 4 (11); round 5 (6)): quick jump is final as designed for Endless: stops
unlock by best depth, a card explains each jump, a jumped run is marked and earns no depth achievements, and it lives
in the menu (the Esc overlay) in the game's UI style. The hole replaces the Landauer stop; the rail keeps its depth
stops. Inside the Void, the scroll rule replaces quick jump.

**The hole is live 3D** (round 5 (4)): its canvas is made only while it is visible and torn down before the finale.
A live hole beside the finale is fine in real Chrome (the prototype's blank finale was its own CSS).

## Worlds and islands

The Void's layers are grouped into **set pieces** (round 3). Each is a world around one centrepiece, and the world's
layers are islands that orbit it: deeper is inner, lower and faster. Set pieces are picked at random, and each draws a
few islands from its own pool.

**The three worlds** (round 3), splitting the ten layers:

| World | Layers | Lead centrepiece | Second centrepiece (round 4 (6)) |
|---|---|---|---|
| User space | Application to OS userspace | the event loop | the tower |
| Kernel and drivers | Kernel, Drivers | the scheduler | the carceri (round 7 (3)) |
| Below the OS ("Below the horizon", working name) | Firmware to Ring −3 | the black hole (the overview pick) | the ferry |

The black hole's composition is the edge-on disk with the lensed halo and falling debris streams. Its innermost
island is the Landauer abyss (round 3). Islands going forward to modelling: the POST orchard, the guest house, SMRAM
and the Bit Flip reef. The Bit Flip reef is a sixth island of the black hole (layer: any, from the Bit Flip tier),
beside the standby lighthouse (round 3).

There is **one black hole** (round 4 (3)): the world's own. Its cards and references are in
`art/void/cards/setpiece-blackhole/` and `art/void/cards/worlds/`.

## The stroll

**No clock, no hearts** (2026-12-03): no watchdog, no hearts. Looking is free, since only erasure costs.

**Direction: up** (round 4 (2)): you arrive in the abyss and climb through the worlds toward Application. The scroll
goes freely down to the floor, and up only as far as you have earned. It settles on the nearest island when you let go
(round 3).

**Landing** (round 4 (4)): you zoom into one island at a time while the world orbits behind it. The cursor walks the
island. Each island has a terminal whose prompt comes from its layer; you take a prompt when you want one (design
session 2 (1)).

**Arrivals** (round 4 (5)): every accepted answer brings a resident from the cast carrying the answer's name, its
form set by the tier. Answers have no art of their own, so a summon brings a drawable resident, not the thing (design
session 2 (1)). An answer that is already an entity brings that entity instead, with an arrival card in Volume III of
the Card Catalog. Residents land on the island where they were answered.

The Card Catalog's Volume III (2026-12-03; built blank 2026-12-14, `docs/card-catalog.md`, "Volumes") holds the Void's
natives (full written pages: the falsy family, COWs, PID 0) and arrival cards (a slim card pointing to the upstairs
page, collecting form stamps; a form's prose is one line for the whole realm). Its strip has one cell per region.

**Leaving** (2026-12-03; round 4 (3); round 6 (4)): you leave only by summoning the Landauer limit, the one
irreversible act down here. Summoning it is `return`: popping the frame is the erasure. The exit wakes the world's
hole, which takes the worlds from the floor up, the island you are on last. It must read as waking or paying the
bill, not as destroying a place the player collects in. You land back on the end card you came from, now showing what
was found this visit and "Nothing was lost."; there is no second finale.

## The lines

Exact copy (round 4 (9)):

- entering: "Here goes Nothing"
- the reveal: "You have reached the end of Endless." then "Nothing lies beyond."
- in place of hearts: "Nothing to lose"
- the menu headline: "Nothing is ticking." (sentence case)
- leaving: "Nothing was lost."

## The look

**3D for the Void only** (round 2 (10)): three.js; upstairs stays 2D. Crossing from flat 2D to 3D at the Landauer
limit is the reveal. The view is an overview that descends region by region, with a zoom into a close-up of one
region (now the island landing above).

**The cast** is settled on the WIP blend (round 3): lantern-creature forms, printed like a screen print, with flowing
cloth, living motion and lights the clips act with (`docs/void-art-pipeline.md`).

**A design language per world** (round 3, "Design languages" and "The pairing"):

- user space: woodblock;
- kernel and drivers: chiaroscuro brass;
- below the OS: a deeper, redder cut of the brass (`brass-deep`).

Photographic glow, engraving, lantern dusk and board and silkscreen stay on file
(`art/void/cards/worlds/languages.json`).

**Pixelation: a dithered palette everywhere** (round 5 (8); round 6 (2)): no blocks; the colours are cut to a small
palette with an ordered dither, as a post pass, so thin lines like brass's rings survive. Frame-edge and outline
blocking were tried and set aside (`env/worlds/pixel/` in the runnable copy).

**The UI** (round 5 (5)): the Void gets its own UI design language, not the game's buttons and panels.

**Lantern light** (owner, 2026-12-16, from four directions and eight takes in `.lavish/void-achievements/void-ui.html`):
no panels; words are light in the dark, in sentence case, in a humanist sans (Cabin, round 7 (4); Gill Sans stood in)
with a warm core and the hole's violet at the edge of the glow. Behind them, a dark pool and the lantern that marks
the chosen line are dithered in a 4×4 ordered pattern at 2 screen pixels per dither pixel. A menu fades in through
the dither, then its words come up.

**The lantern** (owner, 2026-12-17, three rounds in `.lavish/void-achievements/void-lantern.html`): a Pingxi sky
lantern, paper over a bamboo ring with a wire cross and a burning fuel cell, built in Blender with a CC0 paper scan
(ambientCG Paper003, 2K, enough for a close-up fly-in) and rendered to the dithered palette. It keeps seven motions:
idle (folds in the flicker), walk to the next line, fly in, launch away, select (a hop), no (a shake) and a gust.
Embers fall from its mouth and trail behind any move.

**Motion: rubber** (owner, 2026-12-17, from the lantern; "as rendered"): everything that moves in the Void squashes
and stretches, Pixar-style, on the model itself rather than as a stretched image. The rules:

- **Volume is kept.** Stretch along a part's length thins it across (by 1/√ of the stretch); squash fattens it.
- **Stretch has a direction, and it is part of the move** (owner, 2026-12-17: "build the stretch into the animation
  instead of the reactionary look"). A part smears along the way it is travelling, on the frames it travels; it
  flattens along that way on the frame it stops, not after; it gathers against the way it is about to go, just before
  it goes. It overshoots and settles, never stops dead.
- **A little, not jelly** (same day: "a little less stretchy"): at most about a sixth longer or shorter.
- **Bend lags.** The far end follows the near end a beat late, so a turn or a shake curves the body (the lantern's
  crown behind its ring).
- **How much is the character's.** Soft things are rubberier: the cow and NaN fully, the reaper sharply on its one fast
  cut, the bot little (a machine). Paper is as rendered: alive at menu size, still paper.
- **Acting first.** Rubber is read off the motion, so it adds to joints that act; it never replaces them with a
  whole-body bob or wobble.

The cast's clips get it from `Rig.rubber` (`docs/void-art-pipeline.md`, step 5); the lantern's are hand-keyed
(squash, stretch and bend deformers).

## Tech and budget

Round 4 (7):

- three.js from npm, in its own lazily loaded chunk, fetched only at the door;
- the debug build first, reached from the debug entry (True Endless's went on 2026-12-28; `src/debug/void-door.ts` is what there is);
- the budget before release: under 8 MB, 60 fps on a laptop and 30 on a mid-range phone.

The door's hole canvas exists only while visible and is torn down before the finale (round 5 (4), above).

**Built so far (the debug build only):** the door (2026-12-16) and the landing menu (2026-12-17). `src/render/void-hole.ts` is the hole (three.js; the
only module that imports it, so three.js loads only when a hole first shows, in its own chunk; the release build
carries none of it). `src/ui/void/void-door.ts` floats it and plays the door on the round 5 timings (reduced motion: a
plain fade). `src/debug/void-door.ts` decides where it shows and lands on the Void's menu, `src/ui/void/void-menu.ts` (round 7 (1)):
lantern light, "Nothing is ticking.", the lantern flying in, walking, hopping, shaking its head at a line not built
yet and now and then catching a gust; its last line summons the Landauer limit, asks once more, and the lantern
launches away as the door gives the game back (round 7 (2)). The lantern is the atlas `src/ui/void/void-menu/lantern.png`
and `lantern.json`, made by `art/void/pipeline/lantern/anim.py` (`MENU=1`) and `menupost.py`. Events → "Land in the
Void" (or `?void=1`) opens the menu without the door; `--void-font` on `.void-menu` tries another font. The font is
Cabin, bundled as a file (`src/ui/void/void-font.css`, `src/ui/void/void-menu/cabin-latin-400.woff2`, SIL OFL 1.1). The inspector's
Events toggle "Been through the Void" sets the unlock
(`void.entered`, `src/debug/void-entered.ts`). A jump marks the run (`Game.jump`: `jumped` in the run save, `j` in
the run log). Fast travel shows only between rounds, when no clock runs: an Endless round's deadline is wall-clock and
never pauses (`docs/persistence.md`, anti-cheese), so a jump mid-prompt would come back to a timed-out round
(owner, 2026-12-16: between rounds only, settled). A real-browser check found the round 5 worry was the prototype's own CSS, not WebGL: a live 3D hole beside
the finale is fine.

## Scope before shipping

Medium (round 4 (6)): two centrepieces per world (the table above) and three islands per layer, as written (round
6 (5)): twelve for the black hole's four layers.

The Void ships before achievements (round 4 (12)): The Full Stack and the Void's achievements come in the
achievements session.

## Open

- Where the alternative lore framings would show (copy, a region, an event, Card Catalog prose) without competing
  with the lead: decided when the stroll's lines are written (round 7 (5), `pins/void-lore-alternatives.md`).
- The Full Stack and the Void's achievements: the achievements session (round 4 (12)).
