# Brief: make every critter readable at a glance

nullion is a daily computing trivia game whose cursor sinks through the software stack. These are rough 3D sketches of
critters for its layers. Fresh readers were shown each loop as 16 stills, without names or hints, and wrote down what it
looked like. You did not draw your set. That is deliberate: rework what they misread.

The owner's words:

> make sure collisions and clipping and connections etc. are fine

> make sure that animations (all of them) are also understandable at a glance and if not, revise them for more
> exaggeration/comprehensibility by other agents.

> and by having them understand, I don't mean "Is this X?" but rather, "What does this look like" and then see how it
> deviates and why it thought that and what it would think looks like X

> these all look animated on twos and such, this is solid, [...] present more fluid animations here

## Read, in this order

1. `ideas/rework/<your set>.md`: what the readers saw, why, and what would have read right. The heart of the job.
2. `BRIEF-IDEAS.md`, the Rules and all of Round 3 (motion, connections, readability).
3. `ideas/lib/kit.js`, then your set's `sketches.js`, `final.json`, `sheet.png`. For another way of doing something, look
   at `ideas/a0/sketches.js`.

## Do

- Every sketch under "Misread": change the picture until a stranger would tell the right story. Look at its 16 stills as
  the reader did, before and after.
- Every line under "Understood, but a reader saw a flaw": look at those stills. Fix what is real; leave what is not (one
  thing passing behind another is not clipping).
- Leave the rest of the set alone.

## What went wrong most often

- The cause is missing: something drops in, turns up or is refused, with nobody there to do it. Put the other party in.
- The change happens between stills: hold the before, show it happen big, hold the after. What falls off stays lying there.
- Things shrink to a speck to leave, or pop in. Let them walk, fall, roll or be carried out, or be hidden by something.
- Walking on the spot with nothing changing. Give travel, or a clear before on one side and after on the other.
- A prop that reads as something else (a stick with a knob is a key, a round lamp on a pole is the sun). Change its shape.
- The animal reads as another animal: fix the two or three features that decide it (ears, tail, snout, legs).

## Coordinator's reading: depart from it if you have something better

- The readers' wishes are suggestions, sometimes too many at once. One clear event, one cause, one reaction beats four
  props. If a simpler event carries the same idea better, use it.
- Keep the creature, its idea, its layer, its rarity and its colours. Keep the size and framing close to what they are.
- No words or letters to explain it. A digit, a tick or a "!" is fine where the idea needs it.
- A longer loop (up to about 9 seconds) is better than a rushed one, and stillness before the event is worth its time.
- A creature with several forms must still look like the same creature in each.

## Rules

- Edit only `ideas/<your set>/`: `sketches.js`, and in `final.json` the `differs` or `look` lines that no longer match the
  picture (plain words, true to what is seen). Don't touch ids, layers, rarities, other sets or `ideas/lib/`.
- Render only through `tools/props/slot.sh node ideas/lib/shoot.mjs <set> [id,id]` from `/Users/axvon/nullion/.lavish/fidelity`
  (four browser slots shared by all agents; it waits its turn, so render only the ids you need until the end). Never run Blender. No web requests are needed.
- Leave no servers or browsers running. Don't commit.

## Done when

- `shoot.mjs <set>` for the whole set prints `ok` (no JUMP, DEAD, CUT or EMPTY), and `--parts` shows no LOOSE.
- You looked at `--around` for every sketch you changed: nothing floats, sinks in or passes through.
- For every reworked sketch you wrote, from its new 16 stills alone, what a stranger would say happens, and it is the
  intended story. Card pictures: `python3 -I ideas/lib/cards.py <outdir in your scratchpad> 1 id,id`. New readers will do
  the same test afterwards, so be hard on it.

Report in five lines or fewer: which you reworked, in a few words each; any you think still won't read, and why.
