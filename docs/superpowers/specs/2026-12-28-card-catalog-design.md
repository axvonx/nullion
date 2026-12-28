# The card catalog: the Field Manual as a wall of drawers

Approved by the owner in four rounds of a Lavish prototype (2026-12-27 and 28, `.lavish/field-guide-drawers`), then:
"let's now just start polishing and integrating it into the game".

**Why.** The flat cabinet (`2026-12-25-field-guide-cabinet-design.md`) was bland, hard to find your way in, and had
little to touch. A creature should be a drawer that you pull out, and that unfolds into its page.

**What it is.**

- One 3D wall. Each creature has a drawer in every layer it lives in, with an index tab for each of those layers and this
  drawer's own tab lit. A visitor's drawer (any layer but its first) is of red wood and otherwise the same.
- A drawer comes out, turns and unfolds: the creature alive in its layer's room between two sheets. Tabs in its
  back go to the same creature in another layer.
- Found: a card and an enamel key with the rarity's letter in its colour (Error: a glitching mess). Not found: a keyhole
  and, when tried, a slip with its rumour. A layer not reached: one sealed drawer.
- A dial files the wall (layer, A to Z, rarity, date), a switch reverses it, a latch leaves only what is found or new,
  a drum runs through it, a line at the top searches it. On a phone these stand in one row at the bottom.

**Approaches considered.**

1. *3D for the wall, the old HTML page on top.* Cheapest, but the drawer would not become its page, which is the point.
2. *Everything live in 3D each frame*, as the prototype did. About 300 draw calls a frame on a phone, all with shadows.
3. **Chosen: 3D that is kept as pictures.** A drawer that stands still is drawn once, with lamps, shadows and wear, into
   a texture; a frame lays those side by side. Only what moves is drawn live. Looks the same, scrolls for little.

**What stays.** `FieldManual`'s methods, the save and its place (`manual.spread`), search and what it may give away,
wet stamps and red dots, the finder, held keys, reduced motion. The flat cabinet stays for a browser without WebGL,
with its tests.

**Not in this.** Other coats for a creature in other layers (the courier) before the rooms themselves have them.
