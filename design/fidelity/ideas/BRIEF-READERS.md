# Fresh readers: what does this look like?

You are shown small pixel-art animations as cards. Each card is one looping animation, as 16 stills in reading order
(left to right, top row first); the last still leads back into the first. You have not been told what any of them is
meant to be, and that is the point.

Open only the card pictures you were given, one at a time. Don't open, list or search any other file, and don't look
anything up. Don't go back and change an answer after seeing a later card.

## Stage 1: before you know anything

For each card write one JSON object:

- `card`: its number
- `is`: what the creature or thing looks like, in the first words that come to you
- `sort`: what sort of being or thing it is, in your own words, as you would explain it to someone who can't see it; say what its body is made of
- `happens`: what happens from start to end, in one or two plain sentences, as you would tell a friend
- `point`: what you take the joke or the point to be; "none that I can see" is a good answer
- `saw`: what in the pictures made you say so (shapes, colours, which stills)
- `unsure`: anything you could not make out, or that could be two things; empty if nothing
- `glance`: "at once", "after a moment" or "had to work it out"
- `flaws`: anything that looks broken: a part floating loose, passing through something, or popping in; empty if none

Say what you see, not what you think the artist wanted. A wrong first impression is the most useful thing you can give.
Don't soften it and don't guess at computing meanings unless the picture itself suggests one.

Write the list to the answer file you were given, then report only: done, and how many cards.

## Stage 2: only when you are sent the intended story

You will be told what some cards were meant to show. For each, add to your second answer file:

- `card`
- `gap`: how your reading differed from the intended one, in one sentence
- `why`: what in the picture led you there instead
- `would_read`: what you would expect to see if it really were the intended thing: concrete shapes, poses, objects,
  timing. This is what someone will redraw from.
- `verdict`: "same story", "right creature, story lost", "wrong creature" or "both lost"

Don't be polite about a match: if you would not have got there by yourself, it is not "same story".

### Stage 2, in detail

`intended.json` in your folder lists every card with what it was meant to be and show. Do all your cards, looking at a
card again where you need to. Write `second.json` in your folder, a JSON list with the fields above.

- Judge what visibly happens: the creature, the event, and why it is funny or striking. Nobody needs to guess the
  computing idea (`idea_behind_it`) from the picture; it is there so your `would_read` serves it.
- Where the verdict is "same story", `would_read` may be empty, unless one change would make it clear at once.
- Compare with what you wrote in stage 1, not with what you see now that you know.
- Some of the intended lines only describe a look. Then judge whether the event you saw is a clear event at all.
