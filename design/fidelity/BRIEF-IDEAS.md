# Brief: new critters for every layer, proposals only

nullion is a daily computing trivia game whose cursor descends the software stack through 34 pixel-art places. Critters live in them.

**The owner's direction (verbatim, 2026-12-22):**
- "I'll be away from the laptop for a while, but I did notice that you said "five critter ideas", which I think is a bit too little for all the
  layers and gives not much room for rarity and such. what I meant was to spin up ~10 sub agents and propose 2-5 critters per layer (total of
  about 100, you choose how to divide it up) with certain layers being named variations of others (a critter is never completely identical across
  layers if it has multiple forms), so I'm expecting somewhere around ~60-70 distinct form proposals."
- Earlier the same day: "i also think there is a general lack of critter diversity across layers, this is less of a "Go propose a bunch of new
  ones and put them in the game!" request, and moreso a "propose 4-5 new critters in text with a model sketched out but nothing in game" with
  descriptions/reasons/make sure to check that it's not inadvertendly a duplicate, alongside rarities and any other relevant information."
- "I think more critters should be shared across layers in different form."
- On the current ones: "a bunch of non-blind critters don't have eyes"; some are "a bit too little" to see; the ghost is "kind of abstract, so
  perhaps give it more form"; Drivers should "steer away from just gold", with magenta and cyan back as hues; Firmware is "a little too busy".

F = /Users/axvon/nullion/.lavish/fidelity. R = /Users/axvon/nullion. Your number, folder (`F/ideas/a<N>/`) and layers are in your message.

## Two rounds
**Round 1, the list (no sketches, no pictures).** Write `F/ideas/a<N>/list.json`, then report. The coordinator removes duplicates across all ten
agents and decides who travels where; you may lose or gain a few.
**Round 2, the sketches.** You get your settled list back in a message; then pictures, sketches, `final.json`.

## Round 1
1. Per layer read: the place (`F/critters-page/<layer>.png`, open it), its critters today (`R/writing/manual/<layer>/crit-*.md`,
   `F/props3t/<layer>.critters.js` first comment) and its props' names (first line of each `R/writing/manual/<layer>/*.md`).
2. Propose 2 to 3 NEW creatures per layer that start in your layers, and for about a third of them, the other layers (anyone's) where a named
   variation would belong, saying what changes in its body there (not only its colour).
3. Duplicate check, for each: search `R/writing/manual`, `R/src/layers`, `R/design/naming` for the animal and for the computing idea. Same
   animal as an existing critter: replace it. Same idea as a prop in that layer: allowed only if you name the prop.
   Taken already: hermit crab, rabbit, walking boot, inchworm, gecko. In the game: songbird and carrier pigeon, butterfly, beetles, worm blob,
   gel blob, daemons, robots, ghost, masks, demon tile, drones, courier, and many plain boxes and particles.
4. `list.json` = array of `{ "id", "name", "body" (animal or thing, one phrase), "idea" (the computing idea, one plain sentence), "source" (how you
   know the idea is true: checked with a URL or file, or guessed), "layers": [{ "layer", "form" (this form's own name), "differs", "rarity" }], "dup" }`.

## Round 2
1. Look at one or two pictures of the real thing per creature (Wikimedia Commons; PD, CC0, CC BY, CC BY-SA; User-Agent `reference-fetch/1.0`,
   no other personal or project detail in any request; one request at a time, 12 s timeout, one retry, then draw without and say so).
   Save as `F/ideas/a<N>/refs/<id>.jpg` (500 px wide), and OPEN each: write down what you took from it.
2. Sketch every form in `sketches.js` (`F/ideas/lib/README.md`; `F/ideas/a0/sketches.js` is the worked example), one moving sketch per layer it lives in.
3. Look at `sheet.png` and `turns.png` yourself. A fresh reader of the first five found: bodies passing through solid walls, copies overlapping
   into a lump, a walker that pumped in place, motion too small to see, eyes hidden behind other parts. Fix those before you report.
4. `final.json` = array of `{ "id", "name", "tagline", "look" (2 sentences), "why" (2 sentences), "source", "dup", "refs": [{ "file", "title", "author",
   "licence", "url" }], "took", "layers": [{ "layer", "form", "differs", "rarity", "sketch" }] }`. It is shown to the owner.

## Done when
`tools/props/slot.sh node ideas/lib/shoot.mjs a<N>` prints `ok`, every layer entry in `final.json` names an existing sketch, no two forms of one
creature are the same shape, and you have looked at every sketch from every angle.

## Rules
- Proposals only: write nothing outside `F/ideas/a<N>/`. Nothing goes in the game, the set pieces or `writing/`. No git, no Blender.
- Headless Chrome only through `tools/props/slot.sh` (4 slots shared by everyone; a wait is normal). Start nothing that outlives your command.
- Words: sentence case, plain, for a player who doesn't know the term; no ids, file names or numbers from checks in `look`, `why` or `tagline`.
- Rarities: common (every day), uncommon (1 day in 2), rare (1 in 5), mythic (1 in 14).
- Report in five lines or fewer; say for each claim checked, inferred or guessed.

## Coordinator's reading (depart from it if you have something better)
- "About 100" = creature-and-layer pairs; "60-70 distinct" = different creatures; the rest are named variations.
- A mix of rarities in every layer: about one common or uncommon, one rare, and a mythic in one layer out of three.
- Silhouettes the game lacks: four legs, fish and other swimmers, long bodies, wings that aren't a bird's, plants and shells, objects come alive.
  Spread the ways of moving too: climbs, swims, burrows, hangs, rolls, sleeps.
- A creature readable by someone who doesn't know computing, with the computing idea underneath. Not every one an animal; not every one a pun.
- Big, simple shapes with visible eyes unless being eyeless is the point. Its colours should stand apart from its place's.
- Deeper places can be stranger. Keep each layer's own mood.

## Round 2, settled (coordinator, after merging the ten lists)
- Your list is now `F/ideas/a<N>/settled.json`; some entries came from other agents, some of yours went to others or were cut. The same animal in several
  layers is one creature with one form per layer, all drawn by you: keep one thing constant so it is recognised (a face, a tail, a pattern), and change
  the body, pose or what it carries, not only its colour. `sketch` gives each sketch's id; use it exactly. Where `id` is NEW, invent the creature (not in
  `F/ideas/taken.json` or the game), and name the sketch `<your id>-<layer>`.
- Two entries may carry the same idea in different words (`idea`, `differs`): keep the clearer one. If a `source` says guessed, check it or soften the text.
- Write shared body parts as functions at the top of `sketches.js`. Aim for shapes a person names at first glance in a 150 by 120 picture.
- Make the motion large: compare the 8 columns of `sheet.png`; if two neighbours look the same through most of the loop, it moves too little.
- The Mac is on battery: render only what you changed (`shoot.mjs a<N> id,id`), and do a full render once at the end. Save `sketches.js` and
  `final.json` as you go: if you are stopped, what is on disk is what counts.
