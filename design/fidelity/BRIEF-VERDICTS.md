# Brief: a verdict on every critter, and what each one stands for

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack, from the Internet down to the Landauer limit. Critters live in them. The owner is trimming a page of
sketched proposals; nothing goes in the game yet. F = /Users/axvon/nullion/.lavish/fidelity (work from there). You drew none of them.

## The owner's words (verbatim, 2026-12-23, evening)

> i have some picks in, settle these and propose revisions, but also use my notes and changes to fuel revisions/removals (marking as removed)/additions/changes/etc. to other layers. don't overfit for what i've said
> specifically, but throughlines of being "overly abstract"/"wrong layer" are important to take in mind. however, don't yet just mark everything on my picks as "settled": have agents review and make their own verdict on
> keep/drop, annotating with a little icon to show such, and add what critters stand for in the descriptions. feel free to veto/change my decisions, and allow "Keep" to have a note too, expandable/optional in a drop down.
> so make revisions and fill in keep/drops (though not change, only allow them to keep/drop), and preserve my picks for the next round but also annotate all the critters with verdicts and feel free to go against mine with
> reason + add descriptions for what things stand for explicitly in the little description rather than hidden in the prose of the "Why", maybe with an explicit "What it means"

The picks themselves, all of them (the first seven layers only; the other 27 have none): `F/ideas/verdicts/owner-picks.md`. Read it whole, keeps included: they show what works.

Earlier, still true: "many of these are too complex"; "make sure that animations are also understandable at a glance"; by that, "I don't mean 'Is this X?' but rather, 'What does this look like'".

## Your job

`F/ideas/verdicts/<you>/` has your layers. `cases.json` lists the critters: what each does, why it was made, the owner's pick if there is one, what strangers said they saw. `<layer>.png` shows the version in question (the owner's
choice, else the page's), ten stills of the loop per row, in the order of the list; `<layer>-others*.png` shows the other versions. `gone.json`: what was already taken off. `F/ideas/verdicts/everything.txt`: every critter in every layer, one line each, to
see what lives next door. `F/critters-page/<layer>.png`: the place.

For **every** critter in your list, write one object to `F/ideas/verdicts/<you>/verdicts.json` (a list):

- `sketch`: its id, copied
- `means`: what it stands for. One or two plain sentences that name the real computing thing (its actual name, as in "Garbage collection: ...") and say how the critter shows it. True, and understandable to somebody who knows computers but not this
  corner. This is shown to the owner as "What it means".
- `verdict`: `keep` or `drop`, your own. No third answer. If it is worth having once something is mended, say `keep` and ask for the mend in `work`.
- `reason`: one or two sentences for the owner on why. If the owner picked otherwise, say why you differ.
- `version`: which version you would show
- `sure`: `clear` or `close`
- `fits`: `yes`; or `better in <layer id>` / `also in <layer id>` when the idea lives elsewhere, with the reason in `reason`
- `work`: what should be done to it, in a sentence or two an artist can act on; empty if nothing
- `work_kind`: `none`, `redraw` (same idea, mended), `new idea` (keep the character, give it something truer to do), `move`, or `also in` (a copy at home in a second layer)

Then `F/ideas/verdicts/<you>/additions.json`: critters your layers miss, if any: `[{ "layer", "name", "does", "means", "why_here", "simple_because" }]`. Look at what your drops leave behind and at what every
programmer would expect to meet there. An empty list is a fine answer.

## Coordinator's reading: depart from it if you have something better

- Two questions carry most of the weight. *Would somebody who knows this layer connect the picture to the thing without being told?* and *does the thing happen at this layer, or is it somebody else's?*
- The owner is not against metaphors: the opossum, the 418 teapot, the load-bearing ant and the hop mayfly were all kept. What was dropped needed a paragraph (vendor kangaroo, punch-out, either-or snail), looked like something else (the parcel), punned
  on a name (the coffee bean), or said something untrue about computing (a program run backwards; old code that wakes by itself).
- A critter may also simply be pleasant company that claims little, and be kept for that.
- Be a critic: a layer where everything is a keep, or everything a drop, needs a second look. Don't aim for a number either.
- Check facts you are not sure of: `WebSearch` with general computing terms only (never the project's or a person's name). Say in `reason` if a claim in `why` is wrong.
- Moving something is worth it when it says more there than what already lives there.

## Done when

Every critter in `cases.json` has a complete object, you opened every picture in your folder, `python3 -I -m json.tool` reads both files, and nothing outside your folder was written. No git, no browser, no Blender. Texts for the owner: plain words,
sentence case, no ids, no check results.

Report in eight lines or fewer: counts, every place you go against the owner, every move, and the two additions you would fight for.
