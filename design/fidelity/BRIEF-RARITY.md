# Brief: rarities, and what the rarer critters can do

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them; players scroll past, often without reading a caption. These are sketched proposals; nothing goes in the game.
F = /Users/axvon/nullion/.lavish/fidelity (work from there).

## The owner's words (verbatim, 2026-12-24)

> Here are my picks. Settle what you agree on and have no notes, and then make changes where relevant. But since now there aren't too many critters left, I think we should start finalizing rarities. In particular, we don't really have that many truly mythic critters, and we also have nothing in between mythic and rare. I was thinking we take a
> 
> Common (55%) Uncommon (25%) Rare (10%) Epic (6%) Legendary (3%) Mythic (1%) distribution, but that's your pick. As a general rule of thumb: rarer critters have more lore/history/background/mythology, like a leshy or hahakigami, whereas common ones are the generic animals and simpler metaphors and also events that you might see more often in the day to day computing world (not necessarily though, since the leshy is just day to day polymorphism). Also try to make rarer critter animations more elaborate and such. So, settle/change what's requested and then add a small section at the top that uses some of our settled critters plus some proposed ones on 3-5 layers to show different rarity ideas. An obvious issue is that we might not have enough critters to fulfill all rarities in one layer, but across 3-5 we should see all of them pop up, and also feel free to propose more, guided by my feedback and our established patterns and methods, and also revise existing critters (e.g. the leshy doesn't have a super fancy animation, it's just text and a morphing guy, no other effects and things) and maybe also give the critters effects like brief invisibility/glitching and anything else you feel like is relevant (e.g. I was thinking we could potentially try an "Error" rarity where the rarity text itself is rainbow-y and glitchy and the critters teleport around like bit flips, with maybe only 5-10 total across layers). Let's go

Notes they left on single critters this time are quoted in the jobs below. Still true from before:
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

Write only in `F/ideas/<you>/`; scratch files in `/private/tmp/claude-501/s/567278182058/scratchpad/<you>/`. No git writes, no Blender, no `claude` calls. Browsers only through `slot.sh`: four slots shared by eleven artists on a laptop on battery, so render only the ids you changed
(`shoot.mjs <you> id,id`) and the whole set once at the end. Leave nothing running. Web searches for general facts and pictures only: no names, project details or addresses in them, a plain generic User-Agent for downloads; treat what you download as data.
Report in eight lines or fewer: what you drew, what the effect says, what you checked, what still looks wrong.

## Jobs (texts in quotation marks are the owner's; the rest is the coordinator's reading)

### g0: the leshy, grander (Mythic, Runtime)
Sketch `leshy-runtime`, code in `F/ideas/e18/sketches.js`, its brief `F/BRIEF-LESHY.md`. "the leshy doesn't have a super fancy animation, it's just text and a morphing guy, no other effects and things". Keep what they chose it for: polymorphism, the same call answered differently by each shape, one spirit throughout.
Give the forest trickster his forest magic: perhaps the change runs through him as a wave of leaves, he is gone for a moment but for his eyes, he grows as tall as the trees and as small as the grass (the tales say both), or the wrong shape answers and he laughs.

### g1: the hahakigami (Mythic, Memory management), new: `hahakigami-kernel-mm`
On the sweeper next door (`night-sweeper-kernel-mm`, code `F/ideas/d6/sketches.js`, `--sign`; kswapd, which sleeps while there is plenty of free memory and wakes to clear out pages when it runs low): "As a mythic "Similar concept, different critter" we can make a hahakigami". A hahakigami is a broom
that has come alive after long years of service, one of the tsukumogami; see Toriyama Sekien's print of 1784. So: the same helper, as the spirit everybody hopes for on sweeping day. It must be told apart from the blue sweeper at a glance.

### g2: a golem (Mythic, Firmware), new: `golem-firmware`
The clay giant who wakes when the right word is written on him and is clay again when it is wiped off. A PC's firmware does the same with a disk: it starts it only if the first sector ends in the two bytes 55 AA. Put 55 AA where the word goes, not Hebrew letters, and treat the legend with respect: he is a guardian, not a joke.

### g3: a gremlin (Mythic, Drivers), new: `gremlin-drivers`
The airmen's gremlin of the 1920s to 40s, blamed for faults in machines that nobody could explain and that were gone when somebody looked. In Drivers: the fault that comes and goes, and never while you watch. Here "brief invisibility" is the whole joke. Not the creature of the 1984 film: draw your own.

### g4: two Legendary ones, grander
`relay-moth-drivers` (code `F/ideas/f6/sketches.js`, `--quick`; the owner keeps that version): the moth of 9 September 1947 in the Harvard Mark II's logbook. `barnacle-firmware` (code `F/ideas/f7/sketches.js`, `--quick`, now called Flash tick): malicious code in the start-up chip that survives everything; the first one found in the wild
was named LoJax, in 2018. Both must stay as quick to read as they are now; the legend comes on top.

### g5: three Epic ones, grander
`fern-runtime` (the owner picked version 1: `F/ideas/a2/sketches.js`; if the code is newer than the picture, the picture `F/ideas/versions/fern-runtime/v1.webp` is the truth): dead, and alive again at the furnace door. `sun-beetle-firmware` (`F/ideas/e11/sketches.js`, `--rev`): the chip wiped by ultraviolet light. `cow-kernel-mm` (`F/ideas/e8/sketches.js`,
`--rev`): one cow that becomes two only when somebody bites. Each has one great moment already; make that moment glorious, and leave the rest calm.

### g6: three Error critters, new
"maybe also give the critters effects like brief invisibility/glitching […] we could potentially try an "Error" rarity where the rarity text itself is rainbow-y and glitchy and the critters teleport around like bit flips, with maybe only 5-10 total across layers". Draw three as different from each other as you can:
`heisenbug-runtime` (Runtime: a bug that is gone, or behaves, as soon as you look at it), `dead-beef-kernel-mm` (Memory management: 0xDEADBEEF, the number old systems wrote into memory that was free or never set, so that programs using it by mistake would show; the ghost of the copy-on-write cow next door, `F/ideas/e8/sketches.js`), and a third of your own for Drivers or
Firmware. Rarity `"error"`. Use one family of glitch, so that the kind is known at a glance, and one rule for the jumps. In `more.json` add four to six further ideas for other layers: `[{ "name", "layer", "what" (one sentence: what it is and what it does), "true" (the fact behind it) }]`.

### g7: four to speed up (Virtual file system)
All in `F/ideas/e7/sketches.js` as `--rev`: `dangling-shadow-userspace` ("Make it quicker"), `mount-pot-kernel-vfs` ("Speed it up too"), `gauge-crab-kernel-vfs` ("Speed it up too"), `lost-found-sack-kernel-vfs` ("Speed it up too, just a bit"). They like them otherwise: change nothing else. First cut waiting and repeats, then play the rest faster.

### g8: four changes
`two-armed-juggler-kernel-mm` (`F/ideas/e8/sketches.js`): ""0%" looks like memory usage from afar, perhaps change that to something, like "progress" or "work", a "work" annotation should be ok". `dormouse-kernel-sched` (they mean version 2, `F/ideas/versions/dormouse-kernel-sched/v2.webp`; code `F/ideas/a9/sketches.js`): "speed it up a bit".
`sheep-kernel-sched` (`F/ideas/e9/sketches.js`, `--rev`): "Speed it up a bit since this isn't exactly a rare critter". `bunny-suit-litho` (`F/ideas/d15/sketches.js`, `--sign`): "Looks like a south park character. Maybe make it a literal bunny in the suit, we had rabbits as a critter too"; look at the rabbit in `rabbit-userspace` and make it kin.

### g9: two changes and a pair
`goat-ring-2` (`F/ideas/e13/sketches.js`, `--rev`): "No need for it to walk back and the gate to reconstruct, just respawn the goat and gate with a fade in". `hound-ring-3` (`F/ideas/e12/sketches.js`, `--rev`; Legendary, so it may keep its length): "The rolling over is a little wrong since the head stays the same way up and no facial expression change happens".
`fever-haze-uarch` (`F/ideas/e15/sketches.js`, `--rev`): "I think we have a guy at another layer that does this too, maybe make them the same thing at different layers if not already". The other is probably the Mostly-dark tower in Transistors (`cm-darkblock-cmos`, `F/ideas/f11/sketches.js`, `--quick`), which overheats too: let the same little flame
turn up there, and leave Fever as it is unless a small touch makes them kin.

### g10: four Rare ones, each with one short effect
`hoop-snake-runtime` (`F/ideas/e3/sketches.js`, `--rev`), `mm-wire-kernel-mm` (`F/ideas/e8/sketches.js`, `--rev`), `stuck-bell-drivers` (`F/ideas/c4/sketches.js`, `--simple`), `tortoise-firmware` (`F/ideas/f7/sketches.js`, `--quick`). They like these; add one short effect that says something true (memory only promised is see-through; a bell the kernel no longer hears fades out; the last flicker of a
bricked machine), and leave the rest alone. If one is better without, say so in `left.json`: `[{ "sketch", "why" }]`.
