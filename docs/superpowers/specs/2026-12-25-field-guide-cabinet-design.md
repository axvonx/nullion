# Field Manual: the card cabinet, and creatures you can turn

Status: waiting for the owner's approval. Owner's decisions are dated 2026-12-25 unless marked; everything under "My calls" and "Open questions" is a proposal.

## Why

The rooms are 3D now, but the Field Manual still shows flat stills in a slate ring binder. The owner asked to "rework the field
guide to support 3D critters and props that rotate with a preview that allows you to spin them and look at them" with their
animations. The first cabinet prototype was "beautiful presentation-wise but could be troublesome in day to day use because it is
hard to navigate", and "easy to fat-finger on mobile". So: a beautiful front door, and fast, forgiving use behind it.

## Goals

1. Any critter or prop you have found can be turned freely by dragging, and it does its own act while you look.
2. Finding one thing among about 620 pages takes seconds, on a phone too.
3. It opens quickly, and nothing 3D is fetched until something 3D is shown.
4. The object has real texture and depth: oak, brass, card stock.

## Not in this

- No animation buttons, walk-cycle toggles or sounds of their own (owner). A creature does its act; dragging turns it.
- No sorting table, big single card, two-reel picker, or filing by kind (dropped by the owner).
- No new words on pages, no change to rarity, to what counts as logged, or to the save's sightings.
- No 3D models of True Endless's 2D-only layers.

It has failed if it looks good and people avoid opening it, if a phone has to drag a 3D drawer, or if opening the manual makes a run stutter.

## What the owner decided

| Decision | Choice |
|---|---|
| Browsing on a computer | The 3D card cabinet, one drawer a layer |
| Going through a drawer | **Tip it out:** a flat grid of pictures, a letter strip to run along, a card that lifts and swipes |
| Choosing a drawer | **The drum wheel** as prototyped: layer names on it, one notch a layer, and stopping opens the drawer |
| Phones | No 3D cabinet: search line on top, flat drawer, the wheel under it |
| Finding by name | The one-line **finder**, on a key |
| Building the models | Live models packed by layer; the still where a model does not come out |
| Order | First the flat drawer, finder and live page everywhere; then the 3D cabinet on computers |
| Volumes | One cabinet for Daily and Endless, opening at the layer you are in |
| Filing | Layer, A to Z, Rarity |

"As prototyped" means `.lavish/field-guide/src/` (gitignored, on the owner's machine): `drum.js` for the wheel's feel, `drawer.js` (`TIP`,
`PAGE`), `find.js` for search, `plain.js` (`FINDER`), `cabinet.js`, `viewer.js`. It is the reference for behaviour and look. It is
throwaway code: rebuild it to the repo's rules, do not copy it in.

## Approaches considered

- **A. Live models packed by layer (picked).** One small file of drawing code a layer, drawn by the game's own three.js. Free turning,
  own movement, small. Costs a packing script.
- **B. Load the whole room behind the page.** Least new code, but 1.7 to 2.6 MB of room files (uncompressed) for one creature.
- **C. Pictures from 24 sides.** Works without 3D, but no movement, about 24 MB, and new pictures whenever a model changes.

### What the trial of A showed (two layers, throwaway)

- Firmware and SMRAM, 42 of 42 critters and props drawn from the packs alone, with no room loaded and no errors. Checked by eye from four sides.
- All 34 layers pack. Compressed: 34 to 291 KB a layer, median 72 KB, about 3.4 MB for all of them. Kernel (291), Application (249) and
  Ring −3 (219) are the big ones. Only the two trial layers have been drawn.
- Drawn in headless Chrome on a Mac. Never on a real phone.
- **Three sources of model:** new critters' drawings (the layer's list in `props3t/critters/manifest.json`; look a key up under its own layer
  first, because the same key also appears elsewhere without a source); props and the 2D game's own critters (`props3t/<layer>.js`,
  `.critters.js`, `species/`); and props that are a sleeping critter (`props3t/<layer>.play.js`, built by the workshop's own asProp helper).
- Nine placements (Kernel entry's species in three layers, the threadbot in two, the Drivers beetle) are defined indirectly, by shared code. The packer must resolve them.
- Hung props (`fw-acpirelay`, `fw-dualbios`, `master-key`) are tiny on a long cable: use the crop and view table in `scripts/world3d/prop-stills.mjs`.
- Many props have no movement of their own. They turn, and otherwise stand still. That is right.

## The design

### 1. Models

- A new packing script beside `scripts/world3d/pack.mjs` writes one hashed file per layer and a manifest from the same finished sources
  as the rooms. Code every layer shares goes in one shared file. Colours are the room's own ramps.
- **Every key in `cast.json` is either in a pack or on a written list of stills-only keys, with the reason.** The script draws each one from four sides and
  fails if one is empty, throws, or is missing from both. It writes a contact sheet for a person to look at.
- The game asks for a model by cast key. There is one still per key, so there is one model per key too, from the layer its still was drawn in (201 of the
  628 keys stand in several layers; no critter's drawing differs between them). It sits in that layer's pack only.
- Packs load when a found thing's page or lifted card is shown. The still shows at once and the live model replaces it in the same place and size.
  If a pack fails to arrive or WebGL is missing, the still stays and the page works; the failure is reported the way a failed room file is.
- One WebGL renderer for the whole manual. It draws only while something moves, and lets go of its models when the manual closes.
- Drawn as the stills were: a 150 × 120 picture, the same lamps, one dark pixel of outline, scaled by whole pixels. The shipped stills are cropped to the
  drawing, and neither the crop's place nor the moment it shows is saved, so `plates.py` must write both to `cast-plates.json`. The live model starts
  from that place and moment, so nothing jumps.
- **three.js:** the rooms carry their own copy as text inside their shared file, and the npm copy is only reached from debug code today. The manual loads the npm
  copy, about 190 KB compressed, once, on the first live model. Sharing the rooms' copy is worth a look in the plan, not a condition.

### 2. A page

- Same content and order as today's entry page (`docs/field-manual.md`, "An entry page"), including stamps, wet stamps, the habitat strip, See also,
  and one figure for each appearance. Choosing a figure shows the model of what stands in that layer.
- It covers every layer the thing lives in, Daily and Endless. The habitat strip has a cell for each of the 34 layers (two rows on a phone). A layer not yet reached shows as sealed in both, with no silhouette.
- In step one a computer shows the page as two leaves of paper over the dimmed game. The step-two cabinet frames those same leaves; the page is built once.
- Drag turns it, with a little momentum; double-click or double-tap faces it front again. Left and right arrows turn it when it has focus.
- On phones the page is one flat column, full width. A sideways drag on the creature turns it; an up-and-down drag scrolls the page.
- Not found yet: the silhouette and rumour, as now. No model is fetched.
- Reduced motion: it holds still at the still's moment, and dragging still turns it, without momentum.

### 3. The drawer, tipped out

- Head: the drawer's name, and a switch between A to Z and Rarest. Found things first, then the unfound as "?" cards.
- Grid of pictures with names; letter strip down the side. Tapping a picture lifts its card: live creature, rarity, a line of text, "Open its page".
- On a lifted card, dragging the creature turns it; swiping anywhere else on the card, or the left and right keys, goes to the next. (The prototype's card swiped everywhere and could not be turned.)
- A control at the head files everything by Layer, A to Z or Rarity, in step one and on phones too. The wheel then carries layers, letters or rarities.
- **New things:** a red dot marks a drawer on the wheel, its card and its page while a stamp is wet, and "New" beside the search line lists them. Only opening the page dries the stamp, as now.
- By layer, a thing that lives in several layers has a card in each of those drawers. They all open the one page.
- A layer not yet reached is a sealed drawer: name and depth needed, no cards.

### 4. The wheel

- Behaviour from the prototype: follows the finger exactly, rubbery at the ends, coasts and settles on a notch, a tap goes to what was tapped, one mouse click is one
  notch, catching it stops it. Upright beside the cabinet; on its side under the flat drawer.
- Keyboard: arrows, Page Up and Down, Home, End. Announced as a slider with the drawer's name.
- Turning it never scrolls the page. Every target is at least 44 px.

### 5. Finding

- One search used everywhere: name, tag, layer name or number, rarity, kind, then text; the start of a word is enough; one typo is forgiven; "missing" and "found" filter.
  An unfound thing answers only to its rumour and its layer, so search never gives a name away. Things that live only in sealed layers are left out of search, A to Z and
  Rarity; the search line says how many layers are still sealed.
- The finder is one line over the dimmed game with results under it. Enter opens the page. It replaces the permuted index page.

### 6. The 3D cabinet (second step, computers)

- Oak drawers with brass label holders, the wheel at the right, the search line, and three plates that re-file it. Results of a search fly up as cards.
- Opening a drawer shows its cards from above, with "Tip it out" for the flat grid. The page lies open on card and bond paper.
- Shown on screens wider than 900 px, with a mouse or trackpad and WebGL, so a phone on its side never gets it. Otherwise the flat drawer, which has everything the cabinet has.

### 7. One cabinet instead of three volumes

- One drawer for each layer of `STACK_ORDER`, top to bottom. In a run it opens at the layer you are in; from the title, where you left it.
- Chapter numbers and man tags do not change (`4`, `5a`, `LOCK-NESS(4)`), and each entry keeps its home, so nothing in `writing/manual/` is renamed.
- The shelf, spines and I · II · III mark go. `intro(7)` becomes a card at the front of the first drawer.
- **The Nulland Void:** under the last drawer sits one more, black, with a blank label, which does not open. It takes the blank third spine's place until the Void has pages.

## My calls (say no to any)

1. **Finder key:** `/` when you are not typing, and Ctrl or ⌘ + K at any time, because the answer box has the keyboard during a prompt. Phones use the search line.
2. **Palette:** oak and brass break today's "no yellows or ambers outside the plates" rule. I would change the rule to: warm wood and brass for the cabinet only; paper, ink,
   stamps and pencil stay as they are. `docs/ui-style.md` and `docs/field-manual.md` change in the same commit.
3. **The binder goes** once step one covers everything it does. Until then the game keeps it; there is never a choice of two manuals for the player.
4. **The black drawer** for the Void, as above.
5. **Which way of filing it opens in:** always Layer. The way you last filed it is not remembered.

## Open questions (the design is written as if the answer is yes)

1. Dragging the creature turns it; swiping the rest of the card moves on.
2. A page shows all of a thing's layers, with unreached ones sealed.
3. Sealed layers give away nothing in search, A to Z or Rarity, rumours included.

## Limits

- Static site, no server. No new dependency: three.js is already one, and stays out of the first load.
- Import rules (`src/architecture.test.ts`): search, filing and the wheel's motion are plain code in `src/game` with tests; DOM and WebGL live in `src/ui` and `src/render`.
- The save (`nullion.manual.v2`) is not touched. The saved place (`manual.spread`) gets a new shape and the old one still reads.
- Phones: 390 px wide with no sideways scrolling, and with the keyboard open the results stay visible (`docs/devices.md`).
- `docs/art-process/` applies to the look of the grid, page and cabinet: the owner sees each in the real game before it ships.

## Done when

**Step one (ships alone)**
- The model script passes for all 34 layers, with at most 12 of 628 stills-only (2%), and the owner has that list. More than that comes back to the owner before the build goes on.
- From the open manual, a found creature by name is on screen in under 10 s on a phone, by the search line and by the wheel. The owner tries it on their real phone.
- A lifted card shows its still within 100 ms and its live model within 1 s once the pack is there; a prompt's clock and the room behind keep running smoothly.
- Every page the binder could reach is reachable, and an existing save shows the same found count, stamps and unread badge. A test compares them.
- With WebGL off, everything works with stills.

**Step two**
- On the owner's Mac the cabinet draws in under 16 ms a frame while moving, and not at all while still.
- Everything the cabinet can do can also be done from the keyboard.

## Left to the builder

File layout inside those folders, how packs are evaluated, caching, the exact numbers behind the wheel, and how tests are split.
