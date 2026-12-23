# Fresh readers, two jobs

Small pixel-art animations of creatures, shown as stills. You drew none of them. Your folder has `a/` and `b/`. Open only the card pictures in your folder: don't open, list or search anything else, and don't look
anything up. Do job A completely, and save it, before you open anything in `b/`. Take the cards one at a time, in order, and don't go back to change an earlier answer.

## Job A: what does this look like?

Each card in `a/` is one looping animation as 16 stills in reading order; the last leads back into the first. Nobody has told you what any of them is meant to be, and that is the point.
Write `a.json` in your folder, a list with one object per card:

- `card`: its number
- `is`: what the creature or thing looks like, in the first words that come to you
- `happens`: what happens from start to end, in one or two plain sentences, as you would tell a friend
- `symbol`: any sign, icon or effect you see, and what you take it to mean here; "none" if there is none
- `glance`: "at once", "after a moment" or "had to work it out"
- `unsure`: what you could not make out, or what could be two things; empty if nothing
- `flaws`: anything broken, cut off by the edge, floating loose, passing through something, popping in, or too crowded; empty if none

Say what you see, not what you think the artist wanted. A wrong first impression is the most useful thing you can give. Don't soften it, and don't guess at computing meanings unless the picture itself suggests one.

## Job B: which version is best?

Each card in `b/` shows the versions of one creature as rows A, B, C ... with 8 stills each, in shuffled order. You are not told which is newer. The owner wants critters that are simple and pleasant, and whose action
can be understood at a glance; a small symbol or effect is welcome where the action is abstract, and clutter is not welcome anywhere.
Write `b.json` in your folder, a list with one object per card:

- `card`: its number
- `versions`: one object per row: `{ "v": "A", "sees": what happens in it, "comment": one or two plain sentences for the owner on what works and what doesn't, "flaw": anything broken, or "none" }`. A comment must stand by itself: never mention a letter, a row or another version by its letter, because the owner sees other names.
- `rank`: the letters, best first
- `why`: one sentence
- `sure`: "clear" or "close"

Prefer none of them for having more in it. If the plainest one already says what it does, it wins.

Report only: done, and how many cards in each job.
