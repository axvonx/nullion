# Brief: stranger critters, less nature

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them. We have 124
sketches of 80 creatures (`critter-ideas.html`). Proposals only: nothing goes in the game.

**The owner's words on that page (verbatim, 2026-12-22, evening):**

> i feel like the critters  proposed here are too literally "animals": propose more/feel free to replace things you feel are semantically duplicated
> and not just the same animal type. I'm looking for 2-4 more per layer that are more abstract: don't just look at animals, or aliens, or "animate
> things" generally, even extend to bots, living inanimate objects, etc. look a little into animated films and other stuff. of course there are more
> abstract things like the bootstrapper but i feel largely things are a bit too "this is just a real-life animal with some funny business going on".
> i encourage you to even revise existing animals with more abstract parts, like the stage horse idea is great but maybe give details and
> non-natural properties to other animals anatomy. just generally try to steer away from "This is just nature but a little silly"

For reference, the two they name: the **bootstrapper** (Firmware) is a tall old work boot that walks by itself (`ideas/boot.png`); the **stage horse**
(Virtual devices) is a cloth pantomime horse whose two halves pull apart, showing the two people inside handing a parcel across the gap (`ideas/a7/horse-vmm-still.png`).

F = /Users/axvon/nullion/.lavish/fidelity. R = /Users/axvon/nullion. Your folder is `F/ideas/<your set>/`; your layers and starting point are in your message.

## Round 1: ideas in words, no drawing (now)

1. **Look at films first.** Start from the ones in your message, add what you like. Read about them and look at stills on the web (search, Wikipedia;
   User-Agent `reference-fetch/1.0`; nothing about the owner or this project in any request). For each, write down the *principle* that makes a
   non-animal feel alive (a lamp whose shade is a head that looks; brooms that only know one job), not the character. Never copy a character.
2. **Know the places.** For each of your layers open `F/critters-page/<layer>.png`; read its critters today (`F/props3t/<layer>.critters.js`, first comment),
   its props' names (first line of each `R/writing/manual/<layer>/*.md`), and what is proposed for it already (`F/ideas/a*/final.json`).
3. **Propose five new ones per layer**, best first. Three or so will be drawn. None is an animal, a person, or an alien creature.
4. **Judge every existing proposal in your layers**, one verdict each:
   - `keep`: already strange enough;
   - `revise`: same creature and idea, but its anatomy gets something nature doesn't have, and that part *does the job in the story*. Say what changes;
   - `replace`: tells the same idea as something else (say which), or would always be "an animal with a prop". Say which new one takes its place.

Write `F/ideas/<your set>/round1.json`:
`{ "films": [{ "title", "principle", "url" }], "new": [{ "id", "layer", "name", "body" (what it is made of and shaped like, two sentences), "alive" (how you can
tell it is alive: where it looks from, how it moves), "event" (the one thing that happens in its loop, told as a stranger would see it), "idea" (the computing
idea, one plain sentence), "source" (checked with a URL or file, or guessed), "from" (which principle), "dup" (what you searched, what is near), "rarity" }],
"existing": [{ "sketch", "verdict", "how" }] }`

## Tests to hold each idea against

- Say it in one line: "a ___ that ___". If the blank is an animal, it fails. If it is an object with eyes stuck on and nothing else, it is weak.
- Would the body still be interesting standing still? Would its silhouette be told apart from the others in its layer?
- Does the strange part of the body *do* the event, or is it decoration?
- Could a stranger who sees 16 stills, 150 by 120 pixels, without words, say what happens? One event, one cause, one reaction.
- Can it be built from balls, boxes, rods and tubes?
- Is the computing idea true, and is it a different idea from every other critter and prop in that layer?

## Coordinator's reading: depart from it if you have something better

- Kinds to spread across (use at least three kinds in each layer): small bots with one job; everyday things that are alive; tools and furniture with habits;
  a creature made of many loose parts; a shape, line, shadow or gap that behaves; a force, sound or bit of weather with a body; a costume or shell with
  something else inside; a piece of the place itself (a stair, a door, a sign) that moves; a machine whose body is its own process; a crowd that is one being.
- Eyes help but aren't the only way: a lid, a lamp, a dial, a posture can look at things.
- Deeper layers can be stranger and further from anything you could name; shallow ones closer to everyday objects.
- Mix rarities within a layer: something calm enough for every day, something rare that is a small event.
- Keep each layer's own mood and colours; the critter should stand out from its background.

## Rules

- Scratch files go in a subfolder of the scratchpad named after your set: all agents share it, and files with common names have been overwritten.
- Write only inside your own folder. No git, no Blender, no browsers in this round. Leave nothing running.
- Plain words, sentence case, for a player who doesn't know the term.
- Report in five lines or fewer: your two strongest ideas, your weakest layer, how many keep / revise / replace. Say for claims: checked, inferred or guessed.


## Round 2: draw them
Your settled list is `F/ideas/<your set>/settled.json`: `new` to draw, with a coordinator's `note` where something changed because another set has the same
body or idea. (Existing animals marked `revise` are done by other agents, in the `a*` folders; ignore them.)

Read `F/BRIEF-IDEAS.md` (Rules, and Round 3 sections A, D and E), `F/ideas/lib/README.md` and `F/ideas/lib/kit.js`, then one good example: `F/ideas/a7/sketches.js` (the stage horse).

1. Look at a picture or two of the real object each body is built from, if you don't know it well (Wikipedia lead picture,
   `https://en.wikipedia.org/api/rest_v1/page/summary/<Title>`; if refused, go on and leave `refs` empty). Save to `refs/`, note author and licence.
2. Draw each in `F/ideas/<your set>/sketches.js`; the sketch id is `<id>-<layer>`. One loop, 5 to 9 seconds, 60 pictures a second.
3. Make it a being, not a prop in motion: before the event it looks, waits or decides; after it, it reacts. That is the difference between
   a tap that shuts and a tap that shuts *itself, in a panic*.
4. Make its strange body the hero: large in the picture, a silhouette you could cut from paper. Keep the other things on stage few and plain.
5. Write `final.json`: array of `{ "id", "name", "tagline", "look" (2 sentences), "why" (2 sentences), "source", "dup", "refs": [{ "file", "title", "author", "licence",
   "url" }], "took" (what the pictures and film principles gave you, no character names copied), "layers": [{ "layer", "form", "differs" (what happens, one sentence), "rarity", "sketch" }] }`.
   It is shown to the owner: plain words, no ids, no numbers from checks.

**Done when:** a full `tools/props/slot.sh node ideas/lib/shoot.mjs <set>` prints `ok`; `--parts` shows no LOOSE; you looked at `--around` of every sketch and nothing floats,
sinks in or passes through; and for each sketch you wrote down, from its 16 stills alone (`python3 -I ideas/lib/cards.py <outdir in your scratchpad> 1 <ids>`),
what a stranger would say it is and what happens. If the answer starts with an animal, or is "a thing with eyes that moves", go again. Fresh readers do
the same test afterwards. Render only the ids you changed; browsers only through `slot.sh`; leave nothing running; no git, no Blender.
Report in five lines or fewer: which won't read yet, and why.

## Round 2b: existing animals get impossible anatomy
For agents given an `a*` set. `F/ideas/revise/<set>.json` lists the sketches whose body changes and how. The `change` is a suggestion by someone who has seen the
layer; the owner's words at the top of this file are the measure: "give details and non-natural properties to other animals anatomy", "steer away from
"This is just nature but a little silly"".

1. Read `F/BRIEF-IDEAS.md` (Rules, and Round 3 sections A, D and E), `F/ideas/lib/kit.js`, your set's `sketches.js` and `final.json`, and look at `F/ideas/a7/horse-vmm-still.png` (the
   one the owner likes: the impossible part is what does the job).
2. Redraw each listed sketch. Same creature, idea, layer, rarity, sketch id, and roughly its colours. The new part must be big, seen from the first still, and
   *do* the event; if it could be taken off without changing the story, it is decoration. Take away props it makes unnecessary.
3. Some of these were hard to read before: `F/ideas/misread.json` says what readers saw. Fix that at the same time.
4. A creature with several forms stays recognisable: same head, or the same impossible part put to different use. Forms not listed stay as they are.
5. Update `look`, `took` and `differs` in `final.json` to what is now seen. Leave other sketches, ids, layers and rarities alone.

Done when: as in Round 2 above, for the sketches you changed; and a full `shoot.mjs <set>` prints `ok`.

## Round 3: redraw what fresh readers did not understand

`ideas/rework-b.json` has, for each sketch fresh readers missed, what they first saw (`first_reading`), how it differed from the story (`gap`),
what in the picture misled them (`why`) and what they would expect to see if it really were the thing (`would_read`). You did not draw these; that
is on purpose.

- Fix the reason for the misreading, not a detail. Change the staging, the size of things, the timing or the design as much as it needs: one clear
  event with a beginning, a turn and an end, big enough to read at 150 by 120, important moments held for a second or more. Fewer things in the picture.
- `would_read` is a reader's advice, not a spec: take what serves the story and ignore what makes it busier.
- It must stay a being that is not an animal, or an animal with a body no animal has. Same id, layer and rarity. Smooth motion as before.
- Update `differs` (and `look` if it changed) in `final.json`. Edit only the sketches you were given: others may be working in the same set's neighbours.
- Done when: `shoot.mjs <set> <ids>` prints ok, `--parts` shows no LOOSE, you looked at the all-round views, and from the 16 stills alone you would
  tell the story in `differs`. Report in one line per sketch: does it read now, and what is still weak.
