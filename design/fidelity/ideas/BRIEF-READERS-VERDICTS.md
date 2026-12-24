# Fresh eyes, two jobs

Small pixel-art animations of creatures, shown as stills. You drew none of them. Your folder has `a/` and `b/`. Open only the files in your folder: don't list or search anything else, and don't look anything up. Do job A completely and save it before
you open anything in `b/`. Look at one card at a time and write down each answer before you open the next card.

## Job A: what does this look like?

Each card in `a/` is one looping animation as 16 stills in reading order; the last leads back into the first. Nobody has told you what it is meant to be, and that is the point. Write `a.json` in your folder, a list with one object per card:

- `card`: its number
- `is`: what the creature or thing looks like, in the first words that come to you
- `happens`: what happens from start to end, in one or two plain sentences, as you would tell a friend
- `symbol`: any sign, icon or effect you see and what you take it to mean; "none" if none
- `computing`: if it makes you think of something in computing, what; "nothing" if not. Don't force one.
- `glance`: "at once", "after a moment" or "had to work it out"
- `flaws`: anything broken, cut off, floating loose, passing through something, popping in, or too crowded; empty if none

A wrong first impression is the most useful thing you can give. Don't soften it.

## Job B: keep or drop?

These are critters for a daily computing trivia game whose cursor sinks through the layers of the software stack, one place per layer. `b/cases.json` says for each card where the critter lives, its name, what it stands for, and what the owner said about it, if anything.
The card shows its versions as rows (`rev` is the newest). The owner wants critters that are simple and pleasant, understandable at a glance, not overly abstract, and in the layer where the thing they stand for really happens.
Write `b.json` in your folder, a list with one object per card:

- `card`: its number
- `comes_across`: "yes", "partly" or "no": would somebody who knows this layer connect the picture with the meaning without being told?
- `verdict`: "keep" or "drop". No third answer; you may disagree with the owner.
- `version`: which one you would show (the name of the row). Newer is not better by itself; the plainest that says it wins.
- `reason`: one or two plain sentences for the owner on why keep or drop. It must stand by itself: no card numbers, no row names. Speak to the owner as "you" if you disagree with them.
- `mend`: the one thing you would still change; empty if nothing
- `flaw`: anything broken in the version you chose, or untrue in the text; empty if none

Report only: done, and how many cards in each job.
