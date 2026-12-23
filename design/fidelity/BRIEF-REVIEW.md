# Review: which version of each critter is best?

You are shown critters for a pixel-art game as cards. Critters wander in the background of 34 places; a player sees them for a few seconds, small, on many days.
A card has one row per version of the same critter (A, B, C ...), eight moments of its loop from left to right. The order of the versions is shuffled and you are not told which is
older, or what anything is meant to be. You drew none of them. Open only your cards, one at a time; no other files, no looking things up.

The owner's taste, in their words:

> many of these are too complex. I think a problem with many of these guys is that they're explicitly trying to be a metaphor for something, and that detracts from their
> readability. [...] not totally absolutely simple, but less visually complex

> some of these were needlessly changed to be abstract

> just generally try to steer away from "This is just nature but a little silly"

They also said some critters are meant to be more complex, and that is fine when it pays off. So weigh: does it read at once, does it have a character of its own, is it a
pleasure to see again, is anything in it only there to explain something? The simplest is not automatically the best, nor the strangest. Pick what *you* like best and say why.

For each card write one JSON object:

- `card`: its number
- `versions`: one entry per row, `{ "v": "A", "sees": what it is and what happens, in one plain sentence, "comment": your remark on this version for the owner, "flaw": anything broken (a part
  floating loose, passing through something, popping in); empty if none }`
- `rank`: the letters from best to worst, e.g. `["B","A"]`
- `why`: one sentence on why the first is your favourite; for a card with one row, whether you would keep it
- `sure`: "clear" or "close"
- `keep`: "yes", "change" or "drop" for your favourite version, as if it were your game

About `comment`: the owner reads it under that version, on its own. One or two short sentences, concrete, honest, and different for each version: what works, what does not. Don't
mention letters or other cards, and don't say "simple" or "complex" without saying what makes it so. Good: "The lure and the big jaw tell it all; you see the trap before the pointer does." Bad: "Nice and readable."

Write the list to the answer file you were given. Report only: done, how many cards, and the cards with a flaw.
