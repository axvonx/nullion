# Brief: make slow and unclear critters say it sooner

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them; players scroll past, often without reading a caption. These are sketched proposals; nothing goes in the game.
F = /Users/axvon/nullion/.lavish/fidelity (work from there).

## The owner's words (verbatim, 2026-12-23, night)

> the main critique is this: critters should either be (1) immediately visually graspable, so animations can take longer and just "add on to the effect", like the two generals, or (2) not immediately graspable but have a quicker
> animation sequence to make up for it. if the animation is slow AND it isn't immediately graspable, then try to compress the animation (not just by speed, but also what the animation is saying and what it minimally needs to be)
> so it completes quicker. go through all critters with that revision

On two they dropped. A door that will not close: "abstract critter with a long time to pay off … a door doesn't speak to "exit application" quickly and the animation is long". A core dump as a plaster cast: "rather visually complex and busy, there is
a long sequence to watch and payoff". On a cuckoo: "not sure what the white dots on the bird are".

Then they adopted these four refinements:

> 1. Split "graspable" in two. You can recognise what it is (a door, a sofa) without getting what it means. […] I'd ask for this much: the creature and what it's doing are clear at once, and the computing meaning clicks either then or as soon as you
> read the name. Otherwise good critters for obscure ideas deep in the stack fail unfairly.
> 2. Measure the wait from any moment, not from the start of the loop. Players scroll in halfway through. […] For the "quick" kind, I'd keep the whole loop short, or repeat the key beat. About 2 to 3 seconds to the point feels right, but that number is a
> guess until you've seen it in the game.
> 3. Give rare ones more slack. […] A common one, seen every day, should be the strictest. Slack on time only, though: a rare critter should still look like something right away.
> 4. Charm can be enough. If a critter is a delight to look at and its meaning only lands after reading the name, I'd keep it. The ones to cut are slow, unclear and not much fun to watch meanwhile.

Still true from before: one body, one small trait, a face; "no need for the dots and spikes"; collisions, clipping and connections must be fine.

## Your job

`F/ideas/<you>/work.json` is your list, `start.png` shows each loop to start from. For each critter it gives the truth (`means`), and what readers who knew nothing about it made of it: what they saw in one second at two moments (`see0`, `see1`), what they took
it for without the name (`loop0`, `loop1`) and with it (`named0`, `named1`), how long somebody waits for the point (`longest`, in seconds, arriving at the worst moment), what they said could go (`extra`), and how it was graded.

Read those first: they tell you which of the three failed.
- Not recognised at once (`sees`): fix the body and the pose, so any single still says what it is and what it is doing.
- Meaning not found, even with its name (`clicks`): the picture tells another story. Change what it does to the one thing the idea is about.
- Slow (`longest`): cut the story to its one beat: no set-up, no second act, no reset that needs watching. Then a short loop, or the same beat repeated.

Draw it as `<sketch>--quick` and list it in `quick.json`: `[{ "sketch", "quick" (the id you drew), "name" (only if a better name makes it click; not used by another critter in `F/ideas/verdicts/everything.txt`), "differs" (what it does now, one or two plain sentences),
"done" (one sentence to the owner: what you cut or changed; call them "you"), "means" (the meaning, corrected if your drawing changed it) }]`.
If it cannot be made to work simply, or is better as it is, put it in `left.json` with `[{ "sketch", "drop": true or false, "why" }]`: telling the owner to drop one is a good answer; a bad redraw is not.

Read `F/ideas/lib/README.md` for the kit and `F/ideas/lib/signs.js` for ready symbols. Write your drawings in `F/ideas/<you>/sketches.js`, starting from the critter's own code (`code`). The picture is the truth if the code beside it is newer.

## Coordinator's reading: depart from it if you have something better

- Take away before you add. The best fix is often to delete everything before the key beat and everything after it.
- Aim for a loop of 2 to 4 seconds for common ones; up to about 6 for rare ones. Mythic ones may take their time, but must look like something at once.
- Faster playback alone is not the fix. Neither is a label that explains the joke, unless the label is the thing itself (302, 0 and 1, FF).
- Keep what was charming. If the owner kept a version (`owner_kept`), theirs stays beside yours: yours has to win on its own merit.

## Done when

- `tools/props/slot.sh node ideas/lib/shoot.mjs <you>` prints `ok`, and with `--parts` no LOOSE; 60 pictures a second, ends joined.
- You looked at `sheet.png`, `--around` for every sketch, and `python3 -I ideas/lib/big.py <out.png> <you>/<id> ...` closely: nothing floats, sinks in, is cut off or passes through another body.
- For each you covered all but one still at random and could still say what it is and what it is doing.
- Every item of `work.json` is in exactly one of `quick.json` or `left.json`. New blind readers will test yours the same way afterwards.

## Rules

Write only in `F/ideas/<you>/`; scratch files in `/private/tmp/claude-501/s/567278182058/scratchpad/<you>/`. No git writes, no Blender, no `claude` calls. Browsers only through `slot.sh`: four slots shared by all artists on a laptop on battery, so render only the ids you
changed and the whole set once at the end. Leave nothing running. Page texts: plain words, sentence case, no ids, no check results, and nothing about readers or tests.
Report in six lines or fewer: what you drew, what you left and why, what you doubt.
