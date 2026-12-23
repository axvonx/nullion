# Brief: give abstract motions a symbol

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them. The owner is choosing from a page of
sketched proposals. Proposals only: nothing goes in the game. F = /Users/axvon/nullion/.lavish/fidelity (work from there).

## The owner's words (verbatim, 2026-12-23, after looking through the first layers)

> ok, just a few picks, i think broadly, some of the motions are a bit too abstract and don't have an icon to accompany, like the day/night pigeon. cookie mouse is solid
> because of literal cookies, but like the reload finch doesn't clearly have a reload arrow trail. a bit of stuff for this could be beneficial: just little
> effects/graphics to indicate what something is doing with a more abstract symbol, little particles and animated iconage and such. you can revise my "Keep" selections too as
> you see fit

> remember to do the review pass and such to make sure readability stays intact

And on single critters:

> The dashed line: drop (quite hard to read/tell what this is)

> Two-tone pigeon: change (no need for the dots and spikes, it makes it a bit visually busy. add a little moon/sun on top of it though)

> Reload finch: change (give it that reload button iconage, and the ruffling looks like spikes)

> No-trace fox: change (legs look a little funky, and it's not clearly the icon)

Kept as they are: echo hare, shuffling buntings, slime mould, hop mayfly, masquerade opossum, squeezebox walker, backoff marmot, long-haul giraffe, cookie mouse (but see "you can revise").

On the blobfish (runtime, linker, microcode), so its trail of words stays:

> deeper levels lose more color and so does the fish. also consider giving it some kind of text trail that goes from code keywords to binary sections to instructions (no need
> for uops) at depth.

Earlier the same day, and still true:

> many of these are too complex. [...] remember things like the kernel bot or just simpel birds flying around (say, with a bell on their collar, as supposed to mean a notification bird)?

> make sure collisions and clipping and connections etc. are fine

> make sure that animations (all of them) are also understandable at a glance

> by having them understand, I don't mean "Is this X?" but rather, "What does this look like"

**A correction.** `BRIEF-SIMPLE.md` said "No numbers, signs, ticks, flags, arrows or labels". That was the coordinator's reading, not the owner's, and it caused this. It no longer holds.

## Your job

`F/ideas/<your set>/list.json` has the critters of your two layers; `F/ideas/<your set>/<layer>.png` shows each one's recommended version as twelve stills, in the same order; `F/critters-page/<layer>.png` is the place.

1. **Look at every critter and judge it.** What is it doing, and would somebody who has never heard of it see that? Then either
   - `fine`: what it does is plain because the thing itself is there (as with the cookie), or it is simply pleasant and claims nothing. Leave it.
   - `sign`: what it does is abstract and nothing shows it. Give it a symbol, an effect, particles or an animated icon, and redraw it.
   - `mend`: it needs no symbol, but something else is off (odd legs, spikes, clutter, a muddled moment). Mend that.
   Don't aim for a number. A symbol nobody needs is clutter, and clutter was the last complaint. Write your judgements to `judged.json` before you draw:
   `[{ "sketch", "verdict", "says" (what a stranger would say it is doing now), "plan" (what you will add or mend, one sentence; empty for fine) }]`.
2. **Redraw** the `sign` and `mend` ones in `F/ideas/<your set>/sketches.js`, each with the id `<sketch>--sign`. Read `F/ideas/lib/README.md` for the kit and `F/ideas/lib/signs.js` for ready symbols
   and effects (reload arrow, sun, moon, tick, cross, bolt, star, heart, arrow, Z, "!", padlock, gear, your own outline, burst, trail). Import both with `../lib/`. Start from the critter's own
   code: `code` in the list says where. Where `older` is true, that file holds a newer version than the one recommended: look for the right one with
   `git -C /Users/axvon/nullion show <commit>:design/fidelity/<code>` (commits cb3aed795, 005a9eec4, e90f02637, oldest first), and if it is not there rebuild it from the pictures.
   There, `does` describes the newer drawing too: trust the pictures.
3. Write `signs.json`: `[{ "sketch" (the old id), "sign" (the new id), "differs" (what it does now, one or two plain sentences, shown to the owner), "added" (the symbol or effect, a few words) }]`.

Critters marked `owner: keep` may be improved, but only where it clearly gains; the version they kept stays on the page.

## Coordinator's reading: depart from it if you have something better

- The symbol should come *from* the action: the finch's own flight draws the reload arrow; a sun over the pigeon sinks as a moon comes up. A badge that just hangs there is the weakest kind.
- One symbol, at the moment it matters, big enough to read when the whole critter is about 30 pixels high in the game. It must differ in colour from the body and stand clear of it.
- Familiar signs beat clever ones: what people know from buttons, weather, comics and road signs. Words and code are a last resort.
- Particles say *how* (dust, sparks, drips, crumbs, a puff, a gleam); an icon says *what*. Often one is enough.
- Your two layers' symbols should not all be the same trick. Try different ways: worn, thrown off, drawn by the path, landing on it, a thought, a change of its own shape.
- Sixteen other agents do the other layers. A creature that also lives elsewhere must stay recognisably the same.
- The fox: "the icon" is probably the hat and glasses that browsers use for private windows. That is a guess.

## Done when

- `tools/props/slot.sh node ideas/lib/shoot.mjs <set>` prints `ok`, and with `--parts` no LOOSE (symbols are marked as floating, so they don't count).
- You looked at `sheet.png`, at `--around` for every sketch, and with `python3 -I ideas/lib/big.py <out.png> <set>/<id> ...` closely: nothing floats that shouldn't, sinks in or passes through, separate bodies don't
  go through each other, no symbol is cut off by the frame or hidden by the body.
- For each redraw you wrote, from its stills alone, what a stranger would say. It must be better than the old one, and not busier than it needs to be. Fresh readers who are told nothing will test it afterwards.

## Rules

- Write only in `F/ideas/<your set>/`. Scratch files in `/private/tmp/claude-501/s/567278182058/scratchpad/<your set>/`. No git writes, no Blender, no web requests.
- Browsers only through `slot.sh`: four slots shared by everybody on a laptop running on battery, so render only the ids you changed, a few at a time, and the whole set once at the end. Leave nothing running.
- 4 to 7 seconds a loop, joined at the ends, 60 pictures a second. Page texts: plain words, sentence case, no ids, no check results.
- Report in six lines or fewer: how many fine, sign, mend; what you added to each, in a few words; anything you doubt; what you checked and what you only infer.
