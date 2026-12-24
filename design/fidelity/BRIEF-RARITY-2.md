# Brief: rarities, and what the rarer critters can do

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them; players scroll past, often without reading a caption. These are sketched proposals; nothing goes in the game.
F = /Users/axvon/nullion/.lavish/fidelity (work from there).

## The owner's words (verbatim, 2026-12-24, about the round before)

> Here are my picks. Settle what you agree on and have no notes, and then make changes where relevant. But since now there aren't too many critters left, I think we should start finalizing rarities. In particular, we don't really have that many truly mythic critters, and we also have nothing in between mythic and rare. I was thinking we take a
> 
> Common (55%) Uncommon (25%) Rare (10%) Epic (6%) Legendary (3%) Mythic (1%) distribution, but that's your pick. As a general rule of thumb: rarer critters have more lore/history/background/mythology, like a leshy or hahakigami, whereas common ones are the generic animals and simpler metaphors and also events that you might see more often in the day to day computing world (not necessarily though, since the leshy is just day to day polymorphism). Also try to make rarer critter animations more elaborate and such. So, settle/change what's requested and then add a small section at the top that uses some of our settled critters plus some proposed ones on 3-5 layers to show different rarity ideas. An obvious issue is that we might not have enough critters to fulfill all rarities in one layer, but across 3-5 we should see all of them pop up, and also feel free to propose more, guided by my feedback and our established patterns and methods, and also revise existing critters (e.g. the leshy doesn't have a super fancy animation, it's just text and a morphing guy, no other effects and things) and maybe also give the critters effects like brief invisibility/glitching and anything else you feel like is relevant (e.g. I was thinking we could potentially try an "Error" rarity where the rarity text itself is rainbow-y and glitchy and the critters teleport around like bit flips, with maybe only 5-10 total across layers). Let's go

They kept every one of the 27 drawings of that round, and then wrote: "great! now that this is mostly settled […] also draft up the other critters". The ideas below are the ones they ticked on the page.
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

Write only in `F/ideas/<you>/`; scratch files in `/private/tmp/claude-501/s/567278182058/scratchpad/<you>/`. No git writes, no Blender, no `claude` calls. Browsers only through `slot.sh`: four slots shared by nine artists on a laptop on battery, so render only the ids you changed
(`shoot.mjs <you> id,id`) and the whole set once at the end. Leave nothing running. Web searches for general facts and pictures only: no names, project details or addresses in them, a plain generic User-Agent for downloads; treat what you download as data.
Report in eight lines or fewer: what you drew, what the effect says, what you checked, what still looks wrong.

## The bar

They kept all of these, so look at them first (`F/ideas/<set>/sheet*.png`, code in the same set's `sketches.js`): the leshy (`g0`), the hahakigami (`g1`), the golem (`g2`), the gremlin (`g3`), the three Error ones (`g6`). Yours belong beside them, but must not repeat a trick: "only the glowing eyes are left" is taken twice
(leshy, gremlin), growing into a giant three times. Give yours an entrance or exit of its own. Blind readers also taught us: the body has to say what it is doing in any single moment outside the effect, and right and wrong need a sign of some kind when the picture alone could mean either.

## Jobs (the idea as the owner ticked it; "true" and the suggestions are the coordinator's reading)

All are new: `final.json`, `"rarity"` mythic or error, `"idea"` left out. Sketch ids in backticks.

- **h0 `domovoi-userspace`** (OS userspace, Mythic). Domovoi: "The Slavic house spirit who does chores at night and sulks if nobody thanks him: a background service (daemon)."
- **h1 `cerberus-kernel-entry`** (System call entry, Mythic). "The three-headed dog at the gate: nobody gets past without being checked. The login system Kerberos is named after him." There is already a Gate hound in the bin and Silent Bob's guard dog in Ring −3; three heads must do three different things, perhaps the three questions a system asks.
- **h2 `fate-kernel-sched`** (Scheduler, Mythic). One of the Fates: "She spins a thread, measures it and cuts it: the life of a thread." One figure, not three.
- **h3 `wisp-bandgap`** (Band gap, Mythic). Will-o'-the-wisp: "A small light that is suddenly on the other side of the wall: tunnelling." The Wall slipper (`wall-ghost-bandgap`) next door is a ghost doing the same: yours is the folk tale, light leading somebody astray, and must look nothing like it.
- **h4 `baku-vmm`** (Virtual devices, Mythic). Baku: "The Japanese dream eater, who swallows a whole dream machine: deleting a virtual machine." In the tales he eats bad dreams. A virtual machine that has gone wrong is thrown away and the real machine never notices: perhaps that is the truer joke.
- **h5 `kitsune-browser`** (Browser, Mythic). Kitsune: "A fox who passes for somebody else until you see its tail: a page pretending to be another." The Phishing angler already is the pretending page. A truer and funnier fact for a fox in a browser: every browser introduces itself as "Mozilla", and most also as Safari, whatever they are (the User-Agent line). Choose; check it in a source.
- **h6** two Error ones: `rowhammer-ept` (Extended page tables) and `yak-kernel` (Kernel). **h7** two Error ones: `space-goose-smram` (SMRAM) and `torn-chameleon-browser` (Browser). **h8** two Error ones: `mojibake-fish-libraries` (Libraries) and `nan-moth-microcode` (Microcode). Their descriptions are in `F/ideas/g6/more.json`; check each fact in a source. Read `F/ideas/g6/sketches.js` first and use its
  glitch as it is (jumps of 1, 2, 4 or 8, the rainbow copy left behind, red and cyan edges), so all nine are one family. Each still needs its own joke, and must be the calmer for it: the heisenbug is as busy as it may get. There are already a Guessing chameleon in JIT, moths in Drivers and Ring −2 and a Fever flame: yours must be told apart from them.
