# Brief: new critters for every layer, proposals only

**Superseded in direction on 2026-12-22, evening:** the owner found this set too literally animals. `BRIEF-ABSTRACT.md` has the direction for
what to propose now; the rules on motion, connections and readability below (Round 3) still hold.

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

## Round 3: fluid motion, and 13 new creatures
**The owner, verbatim, on the finished page (2026-12-22):** "these all look animated on twos and such, this is solid, bump the creature count to 80
though and present more fluid animations here".

The renderer now draws every loop at 60 pictures a second (it was 24 pictures for the whole loop) and plays it as `<id>.webp`. `sketch()` takes a sixth
value, `secs`: how long the loop lasts (default 4, at most 10). The contact sheets now have 12 columns. `shoot.mjs` also fails on **JUMP** (one picture
changes far more than its neighbours: a pop, a snap, a toggle, a loop that doesn't join) and **DEAD** (nothing at all moves for more than 0.75 s).
A render of four sketches or fewer writes `sheet-part.png` and `turns-part.png`, and leaves the full sheets alone.

**A. Every sketch you already have.** More pictures show stiffness as well as cure it, so go through each one:
- No stepped values (`floor`, `round`, `u > x ? a : b`, `visible =`) driving anything you can see. Things arrive and leave by growing, shrinking,
  sliding out from behind something, or falling out of the picture's reach, over at least 0.2 s. Colours that change blend.
- Ease in and out. Anticipate (a dip before a jump), overshoot a little and settle. Arcs, not straight lines.
- The body bends as one: the head leads, the spine follows, tail, ears, antennae and scarves drag behind by a few hundredths of the loop.
  Feet that carry weight stay planted; nothing slides across the floor on still legs.
- Nothing freezes: in a pause it breathes, blinks (over 0.15 s) or looks about.
- Give it time. A story of three beats wants 5 to 7 seconds, a walk cycle about 1 second a stride. The end meets the start in position and in speed.
- A JUMP that is right (a real snap, such as jaws closing) still gets 3 or 4 pictures of travel. If one must stay, say which and why.

**B. New creatures** (your message says how many and where): one form each, same rules as rounds 1 and 2 (duplicate check, true idea with a source,
picture looked at first). New means a different animal or thing from `ideas/taken.json` and from the game. Before drawing, claim it:
`mkdir F/ideas/claims/<animal>`; if that fails, somebody has it, so choose another. That folder is the one place outside your own you may write.
Coordinator's reading, depart from it if you have something better: the set has no very tall or very big animal, no penguin, flamingo or other
wading walker, no bee, no mushroom or walking plant beside one fern, and few objects come alive. Everyday creatures should be calm enough to see daily.

**C. Pictures.** Commons search refuses when ten of us ask at once. The lead picture of the animal's Wikipedia article worked:
`https://en.wikipedia.org/api/rest_v1/page/summary/<Title>` gives the image; read author and licence from its Commons file page. For creatures of
yours with empty `refs`, try that once each, open the picture, and correct the sketch where the real animal teaches you something. If refused, go on.

**Done when:** a full `shoot.mjs a<N>` prints `ok` (or only JUMP lines you justify by name); `final.json` lists the new creatures too; you looked at the
12 columns of every sketch and at the all-round view of every new or rebuilt one. Look at a few sketches frame by frame where motion is fastest.

**D. Collisions, clipping, connections** (the owner, verbatim, 18:00: "+make sure collisions and clipping and connections etc. are fine"). For every
sketch, through the whole loop and from every side, not only the camera's:
- Connections: every limb, ear, eye, tail and held thing stays joined to its body at every moment, also when it stretches, squashes or turns. A hand
  that holds something touches it; ropes and chains reach both their ends.
- Clipping: nothing sinks into the floor, a wall, a prop or its own body more than a joint needs. A mouth closes on a thing, not through it; what goes
  in a cup, hole or box fits through the opening; a scarf or hat sits on the body, not half inside it.
- Collisions: creatures and things that meet stop at each other's surface, push, bounce or go round. No walking through one another.
- Contact: weight rests on the floor, neither hovering nor sunk; a jump leaves the ground and lands on it.
Tools: `shoot.mjs a<N> <id> --around` draws one sketch from 8 sides (columns) at 8 moments (rows) into `around-<id>.png`: do it for every sketch and
look. `shoot.mjs a<N> [ids] --parts` lists LOOSE (parts that belong together and come apart; must be none) and LOOK (parts that push deep into each
other only for a while; check each by eye, a hint and not a verdict). Something meant to come apart: `o.userData.detached = true` on that mesh or its group.

**E. Understandable at a glance** (the owner, verbatim, 18:01: "make sure that animations (all of them) are also understandable at a glance and if not,
revise them for more exaggeration/comprehensibility by other agents. remember to review and verify ALL the critters (not just the new ones)").
One clear event per loop, told large: a pause before it, a big pose at its height, a reaction after it. If a person who sees only the picture could
not say "the X does Y", exaggerate the pose, enlarge the thing it acts on, slow the key moment, and cut whatever distracts. After this round, fresh
readers who see no names or texts will watch every sketch and write down what happens; what they misread is reworked by an agent who didn't draw it.
