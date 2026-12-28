# Art style: the world's rules

Written 2026-11-27 for the 2D world, which was taken out on 2026-12-28 with its critters, props and set pieces (its sprite rules are in git
at 4eee20071). What stays are the rules the 3D rooms were drafted to as well; how each room looks is in `design/fidelity/SETTLED.md`.

- **One palette per layer** (`src/render/palettes.ts`). Firmware reads phosphor green, Ring −2 grayscale and Drivers neon. Colour identity comes from
  the layer.

## A layer's place (owner, 2026-12-02)

"Set piece" is the large structure a layer's room is built around.

- **S1. A place or a machine,** like props rule 1. No diagram strokes standing in for the thing: a tree of nodes, a
  sine wave, a target or a bar chart is a symbol. The named exceptions are:
  - Landauer (its emptiness is the point);
  - the GUI layers' windows, which are the place.
- **S2. It sits behind.** Use only the palette's mid and dark tones: no brightest highlight and no full-chroma
  accent, so props, critters and the cursor always read above it.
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
