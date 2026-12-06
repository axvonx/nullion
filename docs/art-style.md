# Art style guide (v4 entities, critters, setpieces)

Written 2026-11-27 after a consistency review. The v4 art was made over many sessions by different agents, and the
only rule they all shared was the palette snap. Contact sheets of the review: `python3 -I scripts/art-sheet.py <layer>
…` (it writes PNGs from `design/naming/sprites/`). These rules apply to every new or redrawn sprite. Existing sprites
are brought in line as part of the world cull (`docs/decisions.md`, World cull), not before, so nothing about to be deleted
gets redrawn.

## What already works (keep it)

- **One palette per layer**, snapped by the `Pen` (`v4/kit.ts`). Firmware reads phosphor green, Ring −2 grayscale and
  Drivers neon. Colour identity comes from the layer, never from the sprite.
- **Pixel-exact drawing.** Integer coordinates; `p.glow` is the only thing that dithers.

## The rules

1. **Things, not symbols.** Every prop is a physical object that could sit in that layer's place: a resistor is a
   resistor component, not the schematic zigzag; a flowchart is a whiteboard with a flowchart on it. No free-floating
   UI glyphs, arrows or diagram strokes. Setpieces are places or machines.
   - **GUI layers (Internet, Browser, Application) are looser:** their place is a desktop, so windows, icons and
     widgets count as objects there. Each one still needs a recognisable, distinct shape (a folder, a trash can, a
     calendar, a bell). A generic "panel with coloured bars" is not one, and two widgets that only differ in which
     bars they hold are one widget.
2. **Text is rare and whole.** At most 4 glyphs, from the shared bitmap font, never cut off. A label never stands in
   for the object: a sign with a word on it is fine, a word in a box is not. A prop that needs more text to be read
   needs a different design.
3. **Outline.** One 1 px outline on the silhouette, in the layer palette's darkest ink. No outline inside the shape
   except where two parts meet. No drop shadows. Line-art layers (the silicon and physics layers) still draw filled
   shapes; their style comes from the palette, not from switching to outlines-only.
4. **Light from the top left.** A highlight on the top and left edges, shade on the bottom and right; two tones plus
   the base at most. No gradients.
5. **View.** Front-on with a hint of top (the top face shows at most 2 px). No three-quarter, side-on or top-down
   views mixed in. Circuit boards stand up like signs.
6. **Ground.** Every prop either stands on the band's floor or a ledge (feet, a base or a stand drawn in), or is
   explicitly mounted (wall, pole, ceiling, hanging wire). Nothing floats except critters that fly.
7. **Size classes**, in scene pixels (the longer side): small 8–14, medium 15–26, large 27–40, setpiece 41–64. Nothing
   under 8 px tall or wide. A layer's scatter mixes the classes, about 50% small, 35% medium, 15% large.
8. **Detail density.** One focal detail (the thing that makes it what it is) plus at most 3 supporting details. A
   small prop has one detail.
9. **Critters.**
   - A body at least 6×6 px, with the same outline rule as props.
   - Eyes are 1×1 px in the layer's darkest ink, with no whites, except where the species' design is about its eyes
     (the Ring −1 wisps).
   - Every species has a different silhouette from every other species, colour aside.
   - Colour variants change colour only.
10. **Endless layers** may reuse Daily props, but each layer needs at least 5 props of its own that can't appear
    anywhere else, so the layer reads as a place rather than a recolour.

## Checked in code (when the redraw starts)

These rules can be measured, so they belong in `src/render/v4/place.test.ts` next to `checkLibrary`: size classes and
the 8 px minimum (rule 7), text glyph count (rule 2), each Endless layer's own-prop count (rule 10), and an outline
probe that renders each sprite and checks its silhouette edge is the palette's darkest ink (rule 3). Rules 1, 5, 6 and
8 need eyes; review them on the contact sheets.

## Setpieces (owner, 2026-12-02)

A setpiece is the large background structure each layer draws behind its props (`setpiece.base` and `.detail` in
its module; `src/render/v4/setpieces.ts` runs them). The props rules above don't cover setpieces, and setpieces had
drifted into four different kinds: machines (Kernel gears), horizons (the Application mountains), diagrams (the
Uarch multiplexer shape) and almost nothing (Runtime). These rules apply to every new or reworked setpiece.

- **S1. A place or a machine,** like props rule 1. No diagram strokes standing in for the thing: a tree of nodes, a
  sine wave, a target or a bar chart is a symbol. The named exceptions are:
  - Landauer (its emptiness is the point);
  - the GUI layers' windows, which are the place.
- **S2. It sits behind.** Use only the palette's mid and dark tones: no brightest highlight and no full-chroma
  accent, so props, critters and the cursor always read above it. Checked in code when the redraw starts: render
  the setpiece alone and compare its brightest pixel with the palette.
- **S3. One slow, looping motion, no flicker.** One thing moves (gears turn, a train passes), slowly enough to loop
  seamlessly. Blinking or flicker reads as a bug. The `detail` pass's lamps and particles count toward the one
  motion.
- **S4. Detail follows physicality.**
  - Detail climbs from the GUI layers toward Drivers and Firmware, where the machine is most physical.
  - Then the rings strip things away: colour first (Ring −2 greyscale), then pixels (Ring −3 1-bit), then
    everything (Landauer).
  - So the top layers aren't sparse on purpose: a desktop or a heap is still a furnished place.
- **S5. Neighbouring layers differ in hue family,** so a crossing reads as a new place. Endless had four green
  layers in a row (Firmware, VMM, Ring −1, EPT); on 2026-12-02 they became green, `sodium`, `ice` and `teal`.
- **True Endless is exempt (owner, 2026-12-02).** The Slab Spa and the Kthread Kabin are the machine's dreams and
  don't follow the dive's design rules: not these setpiece rules, and not the props' view rule (rule 5).
- **S6. An Endless layer lives in its family's setting, in its own colour (owner, 2026-12-03).** Each Endless-only
  layer belongs to a Daily layer (`family` in its module) and takes that layer's setting and motifs: VMM and EPT are
  rooms of Ring −1's hall of mirrors, SMRAM is Ring −2's stopped clock. Its colours are related to the family's but
  not the same (S5): VMM `sodium` and EPT `teal` beside Ring −1's `ice`, SMRAM `sepia` beside Ring −2's grey.
  Done 2026-12-03 for every Endless layer with a family to match: Bytecode and JIT (Runtime's cavern), Kernel entry
  and Arch & interrupt (the Kernel's machine room; Arch & interrupt magenta), the Dynamic linker (Libraries' reading
  room, as its card catalogue, green and olive), VMM, EPT and SMRAM.
- **The deep silicon run is its own family in practice (owner, 2026-12-03).** Microarchitecture, RTL, CMOS,
  Lithography and Bandgap are machines on the way down through the chip; they don't have to look like Ring −3's die
  floorplan. Landauer is the finale's black hole and is left as it is.

### Audit, 2026-12-02

The audit is by eye, from screenshots at seed 7 (`.lavish/art-review/`, local only). Motion (S3) was read from the
code for Userspace only; check the other layers in motion before reworking them. A layer marked "keep" needs nothing.

| Layer | Setpiece | Kind | Breaks | Proposed fix |
|---|---|---|---|---|
| Application | sky, mountains, sun | horizon | S4: thin for a desktop; icons float in the sky | furnish a desktop surface the icons sit on (done: a monitor bezel, owner 2026-12-02) |
| Runtime | shelving girders | almost nothing | S4: barely reads as a place | a heap machine: shelves with a collector cart |
| Libraries | card wheel, bookcases | machine | – | keep |
| OS userspace | night skyline, spire | horizon | S3: searchlight, beacon blink and train all move | keep the train, still the rest |
| Kernel | interlocking gears | machine | S2: the full-chroma orange gear outshines the props | gears in mid and dark tones |
| Drivers | neon die and traces | machine | S2, borderline: bright traces | dim the traces one step |
| Firmware | phosphor ring | machine | S5 next to Ring −1 (fixed in batch 1) | keep; move the neighbours off green |
| Ring −1 | wireframe room, bar-chart panels | place | S1: bar charts; S5: green | panels become racks; new hue |
| Ring −2 | frozen clock | machine | – | keep |
| Ring −3 | 1-bit rails and buildings | place | – | keep |
| Internet | sky, hill, routing arcs | horizon | S1: arcs are strokes; S4: thin | arcs become cables on poles |
| Browser | window panes | place (GUI) | S4: thin | furnish |
| Bytecode | tree of diamond nodes | diagram | S1 | an object, e.g. a hanging mobile of nodes |
| JIT | concentric target and cross | diagram | S1 | a machine, e.g. a forge or furnace |
| Dynamic linker | grey pillars and rails | almost nothing | S4: thin | a switchyard or patch bay |
| Kernel entry | gate hall, portcullis | place | – | keep |
| Virtual file system | mount junction: a trunk main branching to four filesystems | machine | – | new (2026-12-06) |
| Memory management | Kernel's interlocking gears | machine | as Kernel | shares Kernel's machine room |
| Block layer | coupling yard: wagons couple behind a locomotive | machine | – | new (2026-12-06) |
| Scheduler | paternoster with a time-slice clock | machine | – | new (2026-12-06) |
| Arch & interrupt | red rails, central conduit | almost nothing | S1, S4 | an interrupt controller machine |
| PCI Express | chip and traces | machine | S2: bright traces | dim |
| VMM | wireframe room, monitor | place | S5: green | new hue |
| Extended page tables | grid and pipe | almost nothing | S4: thin; S5: green | new hue; a machine |
| SMRAM | vault padlock | machine | – | keep |
| ME MINIX userspace | frame with a bar chart | diagram | S1 | racks or a small city |
| MINIX microkernel | hub with spokes | diagram | S1: star topology | a machine |
| Microcode | patch loader: ROM chip fed by a tape reader | machine | – | new (2026-12-06), palette `rose` |
| Microarchitecture | multiplexer trapezoid | diagram | S1 | a die or pipeline machinery |
| RTL & gates | wire and a gate glyph | diagram | S1, S4 | a breadboard of gates |
| CMOS & metal | metal-layer stripes | place | S2: saturated stripes | dim |
| Lithography | wafer rings | machine | – | keep |
| Bandgap | sine wave on a ladder | diagram | S1 | a physical apparatus (a tunnelling junction) |
| Landauer | near-empty | exception | – | keep (intentional) |
| Slab Spa | perspective room, pool | place | exempt (True Endless) | keep |
| Kthread Kabin | log wall, waterfall | place | exempt (True Endless) | keep |

Tally (before the reworks): 7 need nothing, plus Firmware (keeps its own art) and the two exempt True Endless
layers; S1 10, S2 4, S3 1, S4 8, S5 4. A layer can break more than one rule. Reworks go in thematic batches,
most significant first: 1 Daily tuning (done 2026-12-02), 2 Daily redraws (done 2026-12-02), 3 Endless diagrams and 4 Endless leftovers (both done
2026-12-02). Still open: Dynamic linker and Arch & interrupt look thin on screen although their code draws a
patch-bay switchboard and a relay spire, because both are dark 1-pixel strokes; making them read means more
contrast or scale, which S2 limits.
