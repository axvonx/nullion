# Brief: redraw the critters the reviewers want mended, and draw the missing ones

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them. The owner is choosing from a page of sketched proposals. Proposals only: nothing goes in the
game. F = /Users/axvon/nullion/.lavish/fidelity (work from there).

## The owner's words (verbatim, 2026-12-23, evening)

> i have some picks in, settle these and propose revisions, but also use my notes and changes to fuel revisions/removals (marking as removed)/additions/changes/etc. to other layers. don't overfit for what i've said
> specifically, but throughlines of being "overly abstract"/"wrong layer" are important to take in mind. however, don't yet just mark everything on my picks as "settled": have agents review and make their own verdict on
> keep/drop, annotating with a little icon to show such, and add what critters stand for in the descriptions. feel free to veto/change my decisions, and allow "Keep" to have a note too, expandable/optional in a drop down.
> so make revisions and fill in keep/drops (though not change, only allow them to keep/drop), and preserve my picks for the next round but also annotate all the critters with verdicts and feel free to go against mine with
> reason + add descriptions for what things stand for explicitly in the little description rather than hidden in the prose of the "Why", maybe with an explicit "What it means"

All their picks and notes so far: `F/ideas/verdicts/owner-picks.md`. Read it whole. Earlier, still true: "many of these are too complex"; "just little effects/graphics to indicate what something is doing with a more abstract symbol,
little particles and animated iconage and such"; "make sure collisions and clipping and connections etc. are fine"; "make sure that animations (all of them) are also understandable at a glance", by which they mean 'not "Is this X?" but
rather, "What does this look like"'; on a finch, "the ruffling looks like spikes"; on a pigeon, "no need for the dots and spikes, it makes it a bit visually busy".

## Your job

`F/ideas/<you>/work.json` is your list; `start.png` shows the version to start from, in the same order (new ones have none); `F/critters-page/<layer>.png` is the place. Per kind:

- `redraw`: same creature and idea, mended as `work` says. `new idea`: keep the character, give it the new thing to do. `moved_from` set: it is moving to `layer`, so make it look at home there.
  Draw it with the id in `draw` (`<sketch>--rev`) and add to `revised.json`: `[{ "sketch", "rev" (the id you drew), "name" (only if it should change), "differs" (what it does now, one or two plain sentences), "done" (one sentence to the owner on what
  you changed, answering their note if they left one), "means" (the meaning, corrected if your drawing changed it) }]`.
- `new` and `copy`: a new creature (a copy is a cousin of `cousin_of`, with its own name and ending). Id `<short-name>-<layer>`. Add it to `final.json`, in the format of `F/ideas/c1/final.json` (id, name, tagline, look, why, source, dup, refs [], took "",
  layers [one: layer, form = the name, differs, rarity, sketch]), plus `"means"`. The name must not be used by another critter: grep it in `F/ideas/verdicts/everything.txt`.
- If, with the picture before you, the change would not make it better, leave it and say why in `left.json`: `[{ "sketch", "why" }]`. That is a fine answer.

Read `F/ideas/lib/README.md` for the kit and `F/ideas/lib/signs.js` for ready symbols and effects; `F/ideas/a0/sketches.js` is the worked example. Write your drawings in `F/ideas/<you>/sketches.js`, starting from the critter's own code (`code` in the list).
Where `older` is true that file holds a newer version than the one to start from: look for the right one with `git -C /Users/axvon/nullion show <commit>:design/fidelity/<code>` (commits cb3aed795, 005a9eec4, e90f02637, oldest first), else rebuild it from
the picture. Texts beside such a version may describe the newer drawing: trust the pictures.

## Coordinator's reading: depart from it if you have something better

- `work` is one reviewer's idea of the mend, not an order. What binds you is `means`: somebody who knows this layer should connect the picture to the thing without being told, and nothing in it should be untrue.
- Take away before you add. One body, one act, at most one symbol, big enough to read when the whole critter is about 30 pixels high in the game.
- The cause must be visible: nothing wakes, breaks or changes by itself unless that is the point.
- Smooth outlines: no lumps, spikes or loose dots unless they are the animal's own.
- Numbers and one-word labels are fine where the number is the thing itself (302, 0 and 1, FF, x16). They must be readable at normal size.
- If the owner kept a version, yours appears beside it; it has to win on its own merit.

## Done when

- `tools/props/slot.sh node ideas/lib/shoot.mjs <you>` prints `ok`, and with `--parts` no LOOSE.
- You looked at `sheet.png`, at `--around` for every sketch, and closely with `python3 -I ideas/lib/big.py <out.png> <you>/<id> ...`: nothing floats that shouldn't, sinks in, passes through another body, is cut off by the frame or hidden.
- For each, you wrote from its stills alone what a stranger would say. If that is not the thing, draw it again. Strangers who are told nothing will test it afterwards.
- Every item of `work.json` is in exactly one of `revised.json`, `final.json` or `left.json`.

## Rules

- Write only in `F/ideas/<you>/`. Scratch files in `/private/tmp/claude-501/s/567278182058/scratchpad/<you>/`. No git writes, no Blender. `WebSearch` only for general computing facts, never a project or person's name.
- Browsers only through `slot.sh`: four slots shared by eighteen artists on a laptop running on battery. Render only the ids you changed, a few at a time, and the whole set once at the end. Leave nothing running.
- 4 to 7 seconds a loop, joined at the ends, 60 pictures a second. Page texts: plain words, sentence case, no ids, no check results.
- Report in six lines or fewer: what you drew, what you left and why, anything you doubt, what you checked and what you only infer.
