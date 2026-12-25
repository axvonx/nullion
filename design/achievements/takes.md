# Achievements: references and takes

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
