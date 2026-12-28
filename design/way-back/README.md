# Ways back up the stack

Going back to layers once a day or an Endless run is over. Ideas stage, 2026-12-27; nothing in the game has changed.

> owner, 2026-12-27: "I want to add free-scroll capabilities when finished with a daily (and endless too) so there's a no-missability
> rule in place for runs, mostly so you can go pick up critters that you missed, and missing critters becomes not dependent on how long
> you stay in a layer (since a rarer answer can fully skip a layer in the dive). but just "scrolling back up" seems a little cheesy, and
> playing transitions in reverse is quite odd (although we can skip them entirely)... we obviously have the final page stack, but I'm
> thinking of maybe doing something more interesting than just a "click and teleport""

**Round 1** (local page `.lavish/way-back/round-1.html`): six playable sketches. Sources here: `toys.js` (the sketches), `page.src.html` and
`build.py` (the page), `check.mjs`, `shot.mjs`. References, licences and takes are in `build.py` (`CR`, `D`).

**Round 2, the way in** (`.lavish/way-back/index.html`): the entrance over the real HUD. Sources in `way-in/`: `entrance.js` (the stage),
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

Settled by that: no count, and it is a place to wander, not a hunt. Round 2 proposes (not picked yet):

- What hangs there: a **little house**, the cutaway in small, one window per layer in its accent colour, yours blinking (Claude's pick);
  or a pull cord; or a tab. It opens and closes the house.
- An amber plank under it says "Look around" (placeholder) until it is used: in a blind read without words, the house passed for an
  ornament and none of the three said what they open.
- The end card moves down to make room. On a phone today the card covers the panel.
- While the house is open, the answers in the panel are shortcuts to the rooms they landed in; Endless's history pages do the same.
- The room nearest the middle is heard softly, and stepping in brings it up to full (no sound in the prototype).
- Unmet critters are not marked (this drops round 1's dark shapes). The house ends at your deepest layer.
