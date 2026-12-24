# Brief: rarities, and what the rarer critters can do

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them; players scroll past, often without reading a caption. These are sketched proposals; nothing goes in the game.
F = /Users/axvon/nullion/.lavish/fidelity (work from there).

## The owner's words (verbatim, 2026-12-24, about the round before)

> Here are my picks. Settle what you agree on and have no notes, and then make changes where relevant. But since now there aren't too many critters left, I think we should start finalizing rarities. In particular, we don't really have that many truly mythic critters, and we also have nothing in between mythic and rare. I was thinking we take a
> 
> Common (55%) Uncommon (25%) Rare (10%) Epic (6%) Legendary (3%) Mythic (1%) distribution, but that's your pick. As a general rule of thumb: rarer critters have more lore/history/background/mythology, like a leshy or hahakigami, whereas common ones are the generic animals and simpler metaphors and also events that you might see more often in the day to day computing world (not necessarily though, since the leshy is just day to day polymorphism). Also try to make rarer critter animations more elaborate and such. So, settle/change what's requested and then add a small section at the top that uses some of our settled critters plus some proposed ones on 3-5 layers to show different rarity ideas. An obvious issue is that we might not have enough critters to fulfill all rarities in one layer, but across 3-5 we should see all of them pop up, and also feel free to propose more, guided by my feedback and our established patterns and methods, and also revise existing critters (e.g. the leshy doesn't have a super fancy animation, it's just text and a morphing guy, no other effects and things) and maybe also give the critters effects like brief invisibility/glitching and anything else you feel like is relevant (e.g. I was thinking we could potentially try an "Error" rarity where the rarity text itself is rainbow-y and glitchy and the critters teleport around like bit flips, with maybe only 5-10 total across layers). Let's go

They kept every drawing of the two rounds since, and wrote now (verbatim, whole):

> i have my new picks in: all accepted. but besides that, what other rarity alternatives are there? a guest a day works, but I don't want to artificially prevent epics and legendaries from showing up. maybe what we should do is 1-3 guests, randomly selected but scaled/skewed towards 1-2, with more guests gating them all from being very rare often by simply using rarity scaling (although every now and then, many rare ones show up). maybe try that out and propose a dozen new critters of various rarities where you see holes (like some legendary/epic ones. remember what i had said earlier: it doesn't need to be anything super mythological if animation/story/what it means is rarer/more interesting, but this is moreso for epic/legendary than mythic)

That dozen is drawn (`h9` to `h14`). Then the owner sent three critter ideas of their own (verbatim, whole):

> 1. [any place, any rarity] A turnstille, taken from solaris' priroity inheritance and pointer-sized locking mechanism. I believe various userspace libraries (+ language runtimes) use this now so it doesn't need to just be in the kernel. Could be of epic/legendary rarity: a tortoise pushes the turnstile and enters the other side, then rabbits queue up and the tortoise becomes a rabbit, sprinting off and allowing the others to pass through fine
> 2. [any place, any rarity] A tower like the XKCD comic about the thanklessly maintained library from a guy in Nebraska since 2004: a bunch of blocks with one tiny one on the side wobbling and toppling over. Epic/legendary: your pick.
> 3. [any place, any rarity] Network cowboy: slapping ad-hoc fixes and patches using SSH and whatnot in the internet layer

Yours is one of these. The idea is the owner's: keep what they describe. You may find a better staging for it, but it must still be recognisably their scene; say in `took` what you changed.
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

Write only in `F/ideas/<you>/`; scratch files in `/private/tmp/claude-501/s/567278182058/scratchpad/<you>/`. No git writes, no Blender, no `claude` calls. Browsers only through `slot.sh`: four slots shared by up to seven artists on a laptop on battery, so render only the ids you changed
(`shoot.mjs <you> id,id`) and the whole set once at the end. Leave nothing running. Web searches for general facts and pictures only: no names, project details or addresses in them, a plain generic User-Agent for downloads; treat what you download as data.
Report in eight lines or fewer: what you drew, what the effect says, what you checked, what still looks wrong.

## The bar

They kept all of these, so look at them first (`F/ideas/<set>/sheet*.png`, code in the same set's `sketches.js`): the baku (`h4`), the kitsune (`h5`), the Fate (`h2`), the yak and the woodpecker (`h6`), the purse and the letter (`h10`), the ring (`h13`), and as epic and legendary examples the ones in `g7` to `g9`. Yours belong beside them and must not repeat a trick: growing into a giant, eyes left in the dark, a glowing ball that changes shape,
unravelling, and drowning the picture in fire are all taken. Blind readers taught us: the body has to say what it is doing in any single moment outside the effect; the point should be there within about three seconds; a sweeping line or a change of colour is read as decoration, so the thing that matters has to move or change place; and one small exact sign (a number, a bit, a tick or cross) often makes the difference.

A last lesson from the dozen: if the story turns on something odd, the oddity itself must be on screen (the ring only worked once its cube said "not connected"; the imp once the pregnancy test was plainly one; the doll once the door came back within the loop).

## Jobs (what follows is the coordinator's reading; the owner's words above win)

All are new: `final.json`. Check the facts in a source. Draw no real people. Sketch ids in backticks.

- **h19 `turnstile-libraries`** (Libraries, epic; it will also live in Runtime and Scheduler). The scene is theirs: tortoise through first, rabbits queue, tortoise turns into a rabbit and sprints, the rest pass. The true part: a lock in the program is only the size of a pointer; when somebody has to wait, a turnstile (a queue on loan) is attached to it, and the slow one holding the lock gets the priority of the most important one waiting.
  Check who uses this today outside Solaris (FreeBSD, macOS, and locks in libraries and runtimes that park waiting threads in a shared table) and claim only what a source says. The Priority-inheritance tortoise (`e9/tortoise-kernel-sched--rev`, Scheduler) is the same animal and half the same idea: use its tortoise, so that it is the same character, and tell the scene apart from its crown and key. Keep the rabbits few and simple; the turnstile must be read as one at once.
- **h20 `tower-libraries`** (Libraries, legendary). The famous comic (xkcd 2347, "Dependency"): all modern digital infrastructure, resting on a project some random person in Nebraska has been thanklessly maintaining. The comic is under a licence that does not allow commercial use: take the idea, not the drawing. Compose your own tower, do not copy its arrangement of blocks or its caption, and link the comic in `source`.
  A living thing: the tower itself, or the tiny block, has the face. The owner wants the tiny one to wobble and topple; what the rest does then is the joke. The Load-bearing ant next door (`ideas/versions/ant-libraries/v2.webp`) carries a tower on its back for left-pad: yours must not be that picture again.
- **h21 `cowboy-internet`** (Internet; rare is the coordinator's suggestion, say so if yours deserves another step). Somebody who fixes the network live, over SSH, with whatever is at hand: lassos a loose cable, slaps a patch on a leak, moves on whistling while the next one starts leaking. "Cowboy coding" is a real expression; check it. Choose who the cowboy is (an animal or a thing, not a person); the hat should make it readable at 30 pixels.
