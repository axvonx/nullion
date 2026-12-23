# Brief: simpler critters

nullion is a daily computing trivia game whose cursor sinks through 34 pixel-art places of the software stack. Critters live in them. The owner has a
page of 188 sketched proposals (`critter-ideas.html`). Proposals only: nothing goes in the game. F = /Users/axvon/nullion/.lavish/fidelity. R = /Users/axvon/nullion.

**The owner's words on that page (verbatim, 2026-12-23), the measure for everything here:**

> many of these are too complex. I think a problem with many of these guys is that they're explicitly trying to be a metaphor for something, and that
> detracts from their readability. remember things like the kernel bot or just simpel birds flying around (say, with a bell on their collar, as supposed to
> mean a notification bird)? revise many of these animals where possible (some of these are fundamentally meant to be the more complex form) but make more
> simple ones (not totally absolutely simple, but less visually complex. the squeezebox walker is a good example, so is the error 418, not all of these are
> too complex) about 3-5 more per layer. and some of these were needlessly changed to be abstract, like the phishing angler, so make sure to send your
> changes [...] to agents to have them review and pick a version they like best to be shown as the default but make other versions (like previous phishing
> anglers) visible for me to select from too. so, go for this pass, it doesn't apply to all but for, say, the possum, it does [...]

And right after, on the number: "3-5 here doesn't necessarily mean 3-5 fresh ones, just 3-5 more simple variants which could mean new ones". So each layer gets
three to five simple critters **in all**: simpler variants of what is there and new ones, in whatever mix suits the layer.

Still true from the day before: "just generally try to steer away from "This is just nature but a little silly"". Together: an animal is welcome again when
it is simple and has one small thing of its own (the bell on the collar). It does not need an impossible body, and it must not be a staged joke.

**What they named, look at these first:**
- Kernel bot: `F/critters-page/kernel.png` (the small grey box by the furnace and the one behind the gravestone). A grey box body, a coloured visor, one blinking
  antenna, two feet. It darts, stops dead, rests, darts again. Nothing else, and nobody has to get a joke.
- Squeezebox walker and error 418 teapot: `F/ideas/simple/sheets/internet.png` and `browser.png`. One body, one clear shape, one small event.
- Too complex: `possum-internet`, newest version (numbered windows, a flag, a mailbox, a parcel). Phishing angler, `angler-browser`: the older ones are a
  fish with a lure; the newest became a shop front, and that was needless.

## What simple means here

1. **One body.** At most one small prop, worn or carried, or one thing it reacts to. No second actor unless the critter *is* a pair or a flock.
2. **The idea is a trait, not a plot.** A bell, a stripe, a lamp, an odd gait, a habit. Somebody who knows computing smiles; somebody who doesn't still sees a
   nice creature doing something natural to it. If it has to be explained before it is fun to watch, it is too complex.
3. **Life first.** It walks, hops, glides, perches, looks round, naps. Then at most one small event. It should be pleasant to see every day for a month.
4. **A silhouette from two or three shapes**, two or three colours plus dark, readable at 30 pixels high: that is the size it has in the game.
5. An abstract motion gets one small symbol, effect or icon that shows what it does (owner, later on 2026-12-23: "some of the motions are a bit too abstract and don't have an icon to accompany"). See `BRIEF-SIGNS.md`.
   This replaces "no numbers, signs, ticks, flags, arrows or labels", which was the coordinator's reading.
6. Not totally plain either: one detail that makes it this critter and no other.

## Round 1: words only, now

Your set and layers are in your message. For each layer, open `F/ideas/simple/sheets/<layer>.png` (every version of every sketch, six moments each, newest
last) and `F/critters-page/<layer>.png` (the place), and read the first comment of `F/props3t/<layer>.critters.js` (what lives there now). The stories are in
`F/ideas/*/final.json` (search by sketch id).

**A. Judge every sketch in your layers that is on the page now** (not the ones marked taken off):
- `leave`: simple enough, or meant to be a more complex one and worth it. Not everything is too complex.
- `older`: an older version is already the simple one, no drawing needed. Say which.
- `simplify`: it needs a new, simpler version. Say what stays, what goes, and what it does now, in one or two sentences.

**B. Propose new simple critters**, best first, so that together with your `simplify` ones each layer has about six candidates; three to five will be drawn. A layer
with five good simplifications needs hardly any new ones; a layer where everything is fine as it is needs mostly new ones. Say each in one line a child could draw from. Mix them: a flyer, a
walker, a bot, a small object, something that swims, hangs, rolls or sleeps. Common and uncommon mostly; a rare one may be a little grander. It should belong
in that place (its colours, its mood, what one would find there) more than explain a computing term.

Write `F/ideas/<set>/round1.json`:
`{ "judged": [{ "sketch", "verdict", "version" (for older), "how" }], "new": [{ "id" (kebab-case), "layer", "name", "body", "does", "trait" (the one detail and
the computing idea behind it, one plain sentence), "source" (how you know the idea is true: checked, with file or URL, or guessed), "near" (closest existing critter or
sketch, and why it is not the same), "rarity" }] }`

## Round 2: draw (when you are sent your settled list)

Read `F/ideas/lib/README.md`, `F/ideas/lib/kit.js`, and in `BRIEF-IDEAS.md` only the Rules and Round 3 sections A and D. Good examples: `squeezebox` and `teapot-418`
in `F/ideas/b0/sketches.js`.

- Everything goes in `F/ideas/<set>/sketches.js`. A new critter's sketch id is `<id>-<layer>`. A simplified one is `<old sketch id>--simple`; copy what is useful
  from its old code, and leave the old folder untouched, because the owner chooses between versions.
- 4 to 7 seconds a loop, 60 pictures a second, smooth. Critter large in the picture (it fills over half the height or width).
- `final.json`: array of `{ "id", "name", "tagline", "look" (2 sentences), "why" (1 or 2 sentences), "source", "dup", "refs": [], "took": "", "layers": [{ "layer",
  "form", "differs" (what it does, one sentence), "rarity", "sketch" }] }`, new critters only. If you looked at a picture of the real thing, save it in `refs/` and fill `refs` (`file`, `title`,
  `author`, `licence`, `url`); look one up where you are unsure of a shape.
- `simple.json`: array of `{ "sketch" (the old id), "simple" (the new id), "differs" (what it does now, one sentence) }`.
- These texts are shown to the owner: plain words, sentence case, no ids, no check results.

**Done when:** `tools/props/slot.sh node ideas/lib/shoot.mjs <set>` prints `ok`; `--parts` shows no LOOSE; you looked at `--around` for each sketch and nothing floats,
sinks in or passes through; and each one passes the six points above when you look at `sheet.png`. If you are tempted to add something, take something away.

## Coordinator's reading: depart from it if you have something better

- The picture of 30 pixels, and "at most one small prop" are my reading of "less visually complex", not the owner's words.
- Six candidates a layer is my number, so that repeats across layers can be dropped and three to five remain. An `older` verdict needs no drawing and doesn't count.

## Rules

- Write only in `F/ideas/<set>/`. Scratch files: a subfolder of the scratchpad named after your set. No git, no Blender. Browsers only through `slot.sh`; four slots are
  shared by everybody, so render only the ids you changed. Leave nothing running.
- Web requests: nothing about the owner or this project in them; User-Agent `reference-fetch/1.0`.
- Report in five lines or fewer.
