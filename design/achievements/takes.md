# Achievements: references and takes

## G2, G with real light

The owner (2026-12-25), on the hybrids: "ah, by the hybridization, I think we should tilt more towards the direction of G. put it on a chip, in the background with the PCB, and just apply those color changes to it with the rainbow circling around it. no more framing or anything, the cursor stays the same (just like G before, literally just pull up G and make these modifications to it and add one extra sample on this page for it) and just make it G but with the colors lighting up along the edges and glowing"

Then, on the first G2 (`archive/round-4/`, a painted glow): "I see it now, but the rainbow outline is a little bit large and obscures the pins somewhat, slim it down a bit. By glow i had meant a literal glow that reflects and bounces off surfaces and actually provides lighting, you can use threejs if not already"

No new thumbnails: the owner fixed the design. No new pictures were looked up; the light takes are from memory.

| Take | Seen in | Rule | Applied | Landed |
|---|---|---|---|---|
| L1 The strip is thin, the light is wide | light strips behind a desk, from memory | The source is a line; what it falls on is the show | a strip about one game pixel wide on the chip's rim, inside the pins | yes |
| L2 Metal and lacquer answer | the same | Metal takes a coloured highlight, lacquer a pool with a sheen | pins, pads and wires as metal, the board as lacquer | yes; the strip's own mirror image in the board is too faint to pick out |

How: `edge()` in `3d/src/rim.js` sets three.js point lights along the strip, each in its segment's colour, falling off with distance. The kit matches every pixel to its thing's own few colours, so red on the green board came out green: `lampLight()` in `3d/src/stage.js` draws what the lamps light a second time, in one small shader with the same sums as three.js's standard material (metal, lacquer, falling off with distance), and adds it to the kit's picture in nine dithered steps. three.js's own material gave the same picture but took a second to compile and twice as long a frame.

Not real:
- The bounce. three.js has none, so each lamp has a second, weaker one low outside the pins, in the segment's own colour (not mixed with the board's).
- Shadows. The lamps cast none, so their light passes through the chip.
- The board's lacquer is paler to the lamps than its paint is; true green hardly answers red light.

The room's own light is about a fifth lower than in G, in all seven tiers. `archive/round-3/` is the page before G2.

The owner, on this: "works great, the light is just a little bright but if you give me sliders (plural, one per rarity, since i do like the astounding brightness of bit flip) I can fine tune and we can wrap up and close out"

The page is now G2 alone with five sliders; the older looks and their pictures are in `archive/round-5/`. The numbers live in `3d/src/light.js` (100 is the brightness the owner saw); type the picks in there and run `node build.mjs`, which writes `next.html` beside the page. The strip dims to 40 % of its colour at 0, so it still reads as lit.

## The hybrid of D and G

The owner's answer to round two (2026-12-25): "can we actually hybridize D and G? I'm thinking we can use the frame around the cursor to be like a bottom to top filled up stack of colors, starting off empty for the first two. And by the frame around the cursor I mean like a background thinner layer/glow behind the main outline right now, and lighting up in segments from bottom to top until the bit flip rarity is painted in a rainbow of light. Try that."

D is the base. The light is `3d/src/rim.js`: five segments by height, one more for each tier from Null pointer up, and Bit Flip closes them into a running rainbow. The colours are the spectrum's own, not the layers' or the tiers', because only a spectrum has an end to reach. H1 is a tight outline, H2 a glow, H3 the other reading: G's legs round the picture frame.

| Take | Seen in | Rule | Applied | Landed |
|---|---|---|---|---|
| H1 A bright line needs a dark one | badge of the Garter (Met 194067), brooch (Met 236766) | Enamel colours stay clean because a thin edge parts them | a dark edge outside the light, dark slits between segments, and the block behind at half its brightness | yes; before that the light sank into the block's own red, green and blue |
| H2 Light that thins outward | cameo glass (Met 250699) | A pale layer thins and the ground shows through | three steps of the same colour, each dimmer | partly: at the menu's size the two lower steps read as one |
| H3 The rim counts | silicon carbide chip (NASA) | Legs at even steps all round | thirty legs, lit by height | yes, but the light is far from the cursor |

Not done: no fresh reviewer (AP-8) beyond the blind rarity readers. Question 2's other colours are not drawn.

## Round two

E and F are in `archive/round-2/`, with their takes.

The owner's answer to round one (2026-12-25): let the icon-as-face rule go; the cut block does not show rarity well, the keepers did but lost the cursor; put the block with its cursor inside a bigger frame on the menu's background, or let the frame grow up around it in layers, or other variations; the cursor should not clip through things. Round one is in `archive/round-1/`. Thumbnails: `3d/thumbs/sheet-2.png`. References: `3d/refs/`, with title, author, licence and address in `3d/refs/refs.json`. Every picture was opened.

What all four share: the housing carries the rarity (kept from the keepers), the cursor stands in every one, and Works on my machine is the crooked, patched one, because it is off the ladder.

| Take | Seen in | Rule | Applied | Landed |
|---|---|---|---|---|
| D1 A frame that becomes a building | tabernacle frames (Met 461474, 459204, 460811, 461079) | First a moulding, then a sill, then columns, then a pediment | one part more for each tier | yes, also from the outline alone |
| D2 Stones and gold only at the top | miniature house altar (Met 207035), tabernacle house altar (Met 459249) | The richest one has finials and stones along its base | the gold crown and five stones on Bit Flip only | yes; the stones are two pixels each in the menu |
| D3 The thing in front is the point | zushi (Met 49114) | A plain dark hollow behind the figure | the block leans forward in a dark box in the tier's colour | yes |
| G1 Wires fan out to the legs | silicon carbide chip (NASA) | A stepped well, and gold lines from it to every leg | from Memory leak up | yes at the larger size; a glitter in the menu |
| G2 The empty place | the same board, unfitted | The outline and pads show what will sit there | the locked state | yes |

Checked against the critiques: C11 and C15 (pictures first, round one put away), C17 (no glow rings), C24 (built on the owner's pick), C26 (a wall, a floor, a shelf and a board, so no two look alike). Round one's block was cut lopsided, which is why its cursor sank into the layers; D's is cut square, and `3d/tools/whole.mjs` fails if anything passes through a cursor or covers it, at rest and through the whole earning motion.

Not done: no fresh reviewer (AP-8) beyond the blind rarity readers. The pictures sit on a copy of the menu, not in the game's own code. The first go at Commons was refused, so G's references are NASA's.
