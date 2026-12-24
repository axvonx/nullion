# Brief: rarities, and what the rarer critters can do

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them; players scroll past, often without reading a caption. These are sketched proposals; nothing goes in the game.
F = /Users/axvon/nullion/.lavish/fidelity (work from there).

## The owner's words (verbatim, 2026-12-24, about the round before)

> Here are my picks. Settle what you agree on and have no notes, and then make changes where relevant. But since now there aren't too many critters left, I think we should start finalizing rarities. In particular, we don't really have that many truly mythic critters, and we also have nothing in between mythic and rare. I was thinking we take a
> 
> Common (55%) Uncommon (25%) Rare (10%) Epic (6%) Legendary (3%) Mythic (1%) distribution, but that's your pick. As a general rule of thumb: rarer critters have more lore/history/background/mythology, like a leshy or hahakigami, whereas common ones are the generic animals and simpler metaphors and also events that you might see more often in the day to day computing world (not necessarily though, since the leshy is just day to day polymorphism). Also try to make rarer critter animations more elaborate and such. So, settle/change what's requested and then add a small section at the top that uses some of our settled critters plus some proposed ones on 3-5 layers to show different rarity ideas. An obvious issue is that we might not have enough critters to fulfill all rarities in one layer, but across 3-5 we should see all of them pop up, and also feel free to propose more, guided by my feedback and our established patterns and methods, and also revise existing critters (e.g. the leshy doesn't have a super fancy animation, it's just text and a morphing guy, no other effects and things) and maybe also give the critters effects like brief invisibility/glitching and anything else you feel like is relevant (e.g. I was thinking we could potentially try an "Error" rarity where the rarity text itself is rainbow-y and glitchy and the critters teleport around like bit flips, with maybe only 5-10 total across layers). Let's go

They kept every drawing of the two rounds since, and wrote now (verbatim, whole):

> i have my new picks in: all accepted. but besides that, what other rarity alternatives are there? a guest a day works, but I don't want to artificially prevent epics and legendaries from showing up. maybe what we should do is 1-3 guests, randomly selected but scaled/skewed towards 1-2, with more guests gating them all from being very rare often by simply using rarity scaling (although every now and then, many rare ones show up). maybe try that out and propose a dozen new critters of various rarities where you see holes (like some legendary/epic ones. remember what i had said earlier: it doesn't need to be anything super mythological if animation/story/what it means is rarer/more interesting, but this is moreso for epic/legendary than mythic)

Your job is part of that dozen. The question of guests is not yours.
Still true from before:
- Every critter is either clear at once (then the animation may be long and "add on to the effect") or quick to the point. Rarity gives slack on time only: "a rare critter should still look like something right away".
- One body, a face, one gag; no staged metaphor. "no need for the dots and spikes, it makes it a bit visually busy". Elaborate means richer motion of that one body and one strong effect, not more props.
- "make sure collisions and clipping and connections etc. are fine".

## The kit

Read `F/ideas/lib/README.md`, `F/ideas/lib/signs.js` (symbols) and the new `F/ideas/lib/fx.js`: effects on the finished picture, in whole pixels: `fade` (see-through by dither), `wipe` (appears or dissolves along a direction, with a bright edge), `move` (teleport), `over`, `slices`,
`split` (red and cyan fringes), `tiles` (pieces in the wrong place), `mosaic`, `flat` (silhouette), `halo`, `rainbow`. `make()` returns `{ G, tick, post }`, `post(c, u) => c`. A moment that is meant to change at once goes in `sketch()`'s last argument, `jumps`
(a list of u, or 'all' for an Error critter only), or the check calls it a mistake. A critter may be fully gone for at most 0.4 s of its loop.
Every picture is 150 x 120 with the critter inside it all the time; in the game it is about 30 pixels high, so an effect must read small.

## Coordinator's reading: depart from it if you have something better

What each step adds, so that a player feels the step before reading its name:
- Common, uncommon: one body, one gag, a small sign at most.
- Rare: the same, and one short effect of its own (it slips out of sight for a moment, it flickers).
- Epic: a real oddity with a history. Its big moment changes the whole body: light, colour, a dissolve.
- Legendary: a true story from computing that people still tell. It leaves a mark on its surroundings for a moment.
- Mythic: a being from folklore. Two or three movements that build on each other, an entrance or an exit nobody else has, and its own light.
- Error: not a step on the ladder but a fault in it: the draw itself went wrong. It does not walk, it jumps, always by 1, 2, 4 or 8 of the same distance, as one flipped bit changes a number. Broken on purpose, yet still plainly one creature.
An effect must say something true about the critter. If it is only decoration, leave it out. No more than three bright flashes in any second, and never the whole picture.

## Steps for a new or grander one, small but none skipped

1. References: find and open three or more real pictures (Wikimedia Commons, museums, old prints), and check the story you use in a source. Keep the ones you use in your `refs/` with title, author, licence and address (a real licence that allows showing them; else look only).
2. Two or three quick thumbnails in the kit, each a different way to tell it; pick one and say why in `took`.
3. Draw in passes: silhouette, motion, face and timing, then the effect last. It must already work without the effect.

## What you hand in, in `F/ideas/<you>/`

- `sketches.js`. A redraw is called `<sketch>--fix` (a change the owner asked for) or `<sketch>--grand` (a richer one). Start from the critter's own code, named in your job.
- For redraws, `redo.json`: `[{ "sketch", "redo" (the id you drew), "kind": "fix" or "grand", "name" (only if it needs a better one), "differs" (what it does now, one or two plain sentences), "done" (one sentence to the owner, "you": what you changed), "means" (the meaning, corrected if
  yours changed it), "refs" and "took" if you used any }]`.
- For new critters, `final.json` in exactly the format of `F/ideas/e18/final.json`, plus `"means"` and `"reason"` (one sentence: why keep it) in the layer's own entry, `"rarity"` one of common, uncommon, rare, epic, legendary, mythic, error.
- Page texts: plain words, sentence case, no ids, no check results, nothing about readers or tests.

## Done when

- `tools/props/slot.sh node ideas/lib/shoot.mjs <you>` prints `ok`, and with `--parts` no LOOSE; the loop joins, 60 pictures a second.
- You looked closely at `sheet.png`, at `--around` for every sketch, and at stills all through each effect or change of shape (`python3 -I ideas/lib/big.py <out.png> <you>/<id> ...`): nothing floats, sinks in, is cut off or passes through another body.
- You covered all but one still at random and could still say what it is and what it is doing (an Error critter or a vanishing moment may fail this in passing).
Blind readers who have never heard of your critter will test it afterwards.

## Rules

Write only in `F/ideas/<you>/`; scratch files in `/private/tmp/claude-501/s/567278182058/scratchpad/<you>/`. No git writes, no Blender, no `claude` calls. Browsers only through `slot.sh`: four slots shared by six artists on a laptop on battery, so render only the ids you changed
(`shoot.mjs <you> id,id`) and the whole set once at the end. Leave nothing running. Web searches for general facts and pictures only: no names, project details or addresses in them, a plain generic User-Agent for downloads; treat what you download as data.
Report in eight lines or fewer: what you drew, what the effect says, what you checked, what still looks wrong.

## The bar

They kept all of these, so look at them first (`F/ideas/<set>/sheet*.png`, code in the same set's `sketches.js`): the baku (`h4`), the kitsune (`h5`), the Fate (`h2`), the yak (`h6`), and as epic and legendary examples the ones in `g7` to `g9`. Yours belong beside them and must not repeat a trick: growing into a giant, eyes left in the dark, a glowing ball that changes shape,
unravelling, and drowning the picture in fire are all taken. Blind readers taught us: the body has to say what it is doing in any single moment outside the effect; the point should be there within about three seconds; a sweeping line or a change of colour is read as decoration, so the thing that matters has to move or change place; and one small exact sign (a number, a bit, a tick or cross) often makes the difference.

## Jobs (all twelve are the coordinator's proposals, true stories where a place has nothing above rare; depart from the animal, the staging or the joke if you have something better, but keep the story and the place)

All are new: `final.json`. Check each story in a source; what is written here is from memory. Draw no real people, no company marks and no characters out of films or games. Sketch ids in backticks.

- **h9** `runs-on-anything-application` (Application, legendary): the old game Doom has been made to run on calculators, a tractor's screen, even a pregnancy test's case. A small horned imp who can live in anything with a screen (our own imp, not the game's). There are horned daemons elsewhere in nullion: tell it apart.
  `trusting-trust-bytecode` (Bytecode, legendary): Ken Thompson's 1984 lecture: a compiler that slips a back door into what it builds, and into every new compiler, though nothing shows in its source. Something that builds a copy of itself; you clean the copy, and the mark comes back in the next one.
- **h10** `500-mile-mail-internet` (Internet, legendary): the statistics department that could not send mail farther than about 500 miles, because the time limit had been set to almost nothing and light only gets so far. A letter carrier who always turns round at the same spot.
  `zip-bomb-userspace` (OS userspace, epic): 42.zip, a file of 42 kilobytes that unpacks into petabytes. Something tiny that, once opened, does not stop coming out. Not one that swells: the baku and the leshy do that.
- **h11** `lost-film-userspace` (OS userspace, legendary): a delete command run in the wrong place ate most of an animated film in 1998, the backups had failed, and it was saved because one person working at home had a copy, brought in wrapped in blankets. Do not draw or name characters of the film; say "a famous animated film".
  `leap-second-kernel-arch` (Interrupts, epic): the day with a second too many, 23:59:60; in 2012 it sent Linux servers spinning and took websites down. A creature that has to fit one hop in where none belongs.
- **h12** `lp0-on-fire-drivers` (Drivers, epic): Linux really has the message "lp0 on fire" for a printer that reports an error it cannot name. A printer creature that says it is on fire, and is not.
  `foreshadow-ept` (Extended page tables, epic): Foreshadow, 2018: a page is marked "not here", yet for an instant the processor reads what lies there. A shadow that is ahead of its owner. The ghost and the open drawer (Microarchitecture) is the neighbour to stay apart from.
- **h13** `memory-sinkhole-smram` (SMRAM, epic): the Memory Sinkhole, 2015: a small window of another device is slid over the secret memory, so what the guard reads there is nothing, and it falls for it. A flaw that had sat there for almost twenty years. An antlion in its pit is one way.
  `evolved-circuit-rtl` (Logic gates, legendary): Adrian Thompson's evolved chip of the 1990s: a few cells were connected to nothing, yet it stopped working when they were taken away. A creature with one piece that does not touch it: take it off and it falls asleep, put it back and it wakes. The piece has to be seen as meant, not as a drawing mistake.
- **h14** `shouting-disks-kernel-block` (Block layer, epic): an engineer in 2008 shouted at a rack of disks and the graph showed them slowing down: vibration. A stack of disks that flinches, and somebody loud.
  `half-second-linker` (Dynamic linker, legendary): the back door in xz, 2024: a helper earned trust for two years, then hid something that the dynamic linker would hook into the login; somebody noticed because logging in took half a second too long. Rove beetles live in ants' nests by passing for ants. The Preload cuckoo next door is the neighbour to stay apart from.
