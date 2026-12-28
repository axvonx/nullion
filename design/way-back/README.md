# Ways back up the stack

Going back to layers once a day or an Endless run is over. Ideas stage, 2026-12-27; nothing in the game has changed.

> owner, 2026-12-27: "I want to add free-scroll capabilities when finished with a daily (and endless too) so there's a no-missability
> rule in place for runs, mostly so you can go pick up critters that you missed, and missing critters becomes not dependent on how long
> you stay in a layer (since a rarer answer can fully skip a layer in the dive). but just "scrolling back up" seems a little cheesy, and
> playing transitions in reverse is quite odd (although we can skip them entirely)... we obviously have the final page stack, but I'm
> thinking of maybe doing something more interesting than just a "click and teleport""

**Round 1** (local page `.lavish/way-back/round-1.html`): six playable sketches. Sources here: `toys.js` (the sketches), `page.src.html` and
`build.py` (the page), `check.mjs`, `shot.mjs`. References, licences and takes are in `build.py` (`CR`, `D`).

**Rounds 2 and 3, the way in** (`.lavish/way-back/index.html`): the entrance over the real HUD. Sources in `way-in/`: `entrance.js` (the stage), `house.js` (both houses),
`build.py` (the page), `capture.mjs` and `assets.py` (rooms and HUD taken from the real game), `check.mjs`.

## Claude's reading (depart from it if you have something better)

- A fall has a direction in time, so it looks wrong backwards. The six use motions that look right both ways: stepping back, a lift, a
  cloth on a rope, a bubble, hauling a line, a disc.
- Rooms left behind are closed (`docs/world3d.md`), and a phone takes seconds to build one again. Each trip has to cover that over the
  room's still.

## The six

| | Idea | Main doubt |
|---|---|---|
| 1 | **Cutaway:** step back until the day is one open house; scroll it, step in (Claude's pick) | seen from outside, not travelled; may resemble the field guide's drawers |
| 2 | **Lift that never stops:** open cabins on a loop, hop off anywhere | waiting; Endless needs a way to call a floor |
| 3 | **Stage:** layers come down as painted cloths, their cast bows | critters are met outside their homes |
| 4 | **Coming up for air:** each room a pool under the next, the cursor in a bubble | says every room is under water; the most work |
| 5 | **The line you left:** haul up a rope; the missed ones tug it | covers the room; a chore over 33 layers |
| 6 | **Picture disc:** a window for each layer, a lever | nearest to click and teleport; no room for 33 |

Nearby: `docs/field-manual.md`, "Explore after the run" (deepest layer plus one), and `pins/quick-jump.md` (a rail for jumps during an
Endless run, not built). The page asks about both.

## Owner's picks

**The cutaway** (2026-12-27). How you enter it is the open question:

> "the intention is that it's not meant specifically for you to go hunt critters, maybe someone just likes the music in a certain layer
> once more of that comes about, so we shouldn't state some "N critters left". my idea is that maybe something can hang off the panel at
> the top center that shows rarities in a run and essentially act as a button one can press to enter the cutaway menu. the cutaway is
> certainly my pick but i just want to flesh out some of its mechanics"

Settled by that: no count, and it is a place to wander, not a hunt.

**The little house** (2026-12-27): "little house is great, now just flesh out the graphics and use the art process and do some polish on
this and i'll greenlight once all is good". Round 3 (`.lavish/way-back/index.html`) is drawn and waits for that green light.

## Round 3 as drawn (Claude's calls unless quoted above)

- **One picture, two sizes.** Layers above the kernel stand in a timber house at dusk; the kernel and deeper are dug into the rock. The
  little house is the same on its own lump of rock, one window per layer reached. Drawing: `way-in/house.js`; takes and references: `build.py`.
- It drops on two chains when the run ends, swings, and its windows light from the top down. A plank ("Your whole stack", placeholder)
  goes once the card is hidden. In a blind read without words, the first little house passed for an ornament.
- In the house view it hangs on a dark plate (brown on brown was the review's worst clash); on a phone it tucks up behind the panel.
- The end card moves down to make room. On a phone today the card covers the panel.
- Answers in the panel are shortcuts to their rooms; unmet critters are not marked; the house ends at your deepest layer, on a closed hatch.
- Proposed, not in the prototype: the room nearest the middle is heard softly, and stepping in brings it up to full.

For the build: drawing the house took 0.14 to 0.46 s for a day and 0.35 to 1.0 s for 22 Endless layers, on a busy Mac. Draw it in pieces or in a
worker, before it is needed. Not tried on a real phone.

## Round 4: Endless's own little house (waits for the owner's pick)

Owner, 2026-12-27: "that little house on endless runs should have a variation where it expands to a slightly larger scrollable house on-hover
and holds some summary when not hovered over (not with a compressed version of the colors, you pick something else, maybe a fraction of
current layer over total layers, not sure)"; "make a few ideas for that endless house and i'll choose". The daily's is unchanged.

- **Four faces at rest** (`way-in/endless.js`): House number (enamel plate, "of 33"), Mine cage (a lit cage in the shaft; Claude's pick), One
  window (the room you are in, "22/33"), Lift dial (half ring and a hand, "22/33"). All speak of the layer you are on, of all 33.
- **Open** (Claude's reading of "slightly larger"): the same house grown to about twice as wide, about five rooms showing; wheel, drag or the two arrows
  scroll it. A room opens the big house and glides there; the roof opens it where you are. On a phone the first tap opens it.
- A blind read (an AI agent, before the last fixes) read the number plate at once but not what it counted, and missed that the open house scrolls: hence
  the arrows and the roll as it opens. It has not seen the fixed version.

## Rounds 5 to 7: the big house is the little one, seen close (2026-12-28)

Rounds 5 (hanging house shrunk) and 6 (big house shrunk to a cottage in a garden) misread the owner and are undone. What the owner wants:

- The hanging house "was perfectly fine"; "just make the on-hover expanded roof smaller".
- "go back to the same screen-filling size with the big house. my critique was that the roof had a lot of tiles and the chimney had a lot of
  bricks for being a tiny, cosy house. its roof also didn't nearly have enough of an overhang to match the small version and had an extra window,
  somehow. and somehow gained a tab for "APPLICATION" (remove that too). the size of the house on the screen was fine, and making it more zoomed
  in helps with readability a lot, so fill the screen back up, but make it visually more similar to the smaller version and cosier in that sense"

As drawn in round 7:

- **Roof:** the little roof's own tiles, colours and proportions, about 16 times the size on a desktop: five rows, one window, a plain chimney
  with three bricks showing. Wide eaves to the edge of the screen (a phone has little room beside the house, so its overhang is short).
- **Walls:** a few wide boards in the little house's tan. Below ground, plain rock in its three tones. No layer-by-layer materials, stones,
  ivy, moss or garden. The attic stays.
- **No name tabs.** The rooms' own signs name them; only the last Endless room (the black hole) has none.
- Scripts are built into the page: an old copy open in a tab had loaded newer files and broken.

## Round 8: the big house drawn like the rooms (2026-12-28)

Owner: "this is much better, but the house does feel rather comically uptight and close, so give it some breathing room and also make the roof
tiles fuzzier/more according to our other art styles [...] do texturing, post-processing, the chimney smoke is tiny for the size of the house and
how up-close it is, also do the art process so the enlarged look can still look cozy and small [...] as for picks, I say "One window" for endless".

**Settled: One window** hangs in Endless. The other three faces stay in `way-in/endless.js` but are off the page.

- **Drawing:** `way-in/cottage.js` replaces the old `buildHouse`. Everything is painted per pixel in passes: shapes, light, texture, then the rooms'
  finish (grain and the 4x4 weave), with a soft vignette on top.
- **Room to breathe:** smaller rooms with wider bands between them, sky beside and above the house, a strip of wall beside the stairs.
- **Three roofs to pick from:** old clay (Claude's pick: the little house's tiles), mossy shakes, thatch. They stood in for thumbnails: the
  composition was already fixed by the little house.
- **Takes** (credits on the page): Allingham, no ruled line, colour in patches (yes); Corrany hut, every tile its own red (yes); old clay roof, round
  lips, gaps, lichen (yes); Van Gogh, straw strokes down the slope (yes); Vahto sauna, smoke as wide as the roof (partly: it does not sink over the roof);
  Dursley chimney, wide at the foot (partly: a slight taper, to stay near the little house).
- **Fresh review** (an AI agent, before the last fixes; it has not seen them). Taken: firmer tile edges, moss in joints and at the eaves, ridge tiles,
  a ragged rock underside with sky, varied stones, stairs with a rail, real doorways, stepped smoke. Declined: flat tile tones (the owner asked for
  fuzzier) and a dormer (the little house has none).
- Drawing it took about 0.25 s for a day and 0.45 s for 22 layers on this Mac. Not tried on a real phone.

## Built into the game (2026-12-28)

Owner, on round 8: "looks great! build it into the game and show recordings/stills here and we can work on polish and then we can commit/merge +
push and bump". Built as `src/ui/house/` (`docs/house.md`), with old clay (no roof was picked, so Claude's) and Claude's picks for the open details:

- pressing a room in Endless's open little house shows that room in the big one; the panel's answers are shortcuts while the house is open;
- missed critters are not marked; the house ends at the deepest layer reached.

What differs from the prototype: the room you are in is the live game instead of a filmed loop; the house fits any screen, not two sizes; the end
card gets shorter below the little house instead of sliding down; keys and screen readers have a way through it.

Owner, on the recordings: "(1) not yet [...] (2) that's still something I want to settle, I think the scroll down should bring the UI down too, and the
other information like regular endless ends, so prototype and build that out, (3) remove it, no need, bring in the endless end iteration". So the plank is
gone, and the last screen of Endless got the bar, the house and the usual card; the house zooms out of "Goodbye, world!", which is its lowest room.

Owner, on the last screen's recordings (2026-12-28): "looks good, let's publish it". Online as 0.48.0-alpha.
