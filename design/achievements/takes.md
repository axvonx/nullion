# Achievements: references and takes

## An Error rarity above Bit Flip (sketch, `error.html`)

The owner (2026-12-25): "seven off by ones and a perfect day are both equally ridiculously improbable. They're interesting as concepts, but to work in game would require some kind of "error" rarity above bit flip here [...] I'm only half sure we'd do that. It'd have to be something truly interesting though, like a completely different effect that's a black glitching box (covering the background) when not unlocked and turns into a glitching mess when unlocked, almost 'eating' into the background and having fourth wall break effects of teleporting to the user's cursor every now and then and back"

Card: Bit Flip is light; an Error is the picture itself failing. Kin of the Error critters (`.lavish/fidelity/ideas/g6`): jumps of 1, 2, 4 or 8 steps (and on, doubling), a rainbow copy left behind, red and cyan edges, DEADBEEF in the empty place. From the title: the black hole with its blue line.

| Take | Seen in | Rule | Applied | Landed |
|---|---|---|---|---|
| X1 Wrong width | `e_driver`, a faulty graphics driver | One picture becomes thin copies side by side, lines missing | its body: an old chip read 16 pixels at a time, every third line gone | yes |
| X2 Along the rows | `e_corrupted`, a spoilt file | Damage runs along rows, ends in steps, colours are wrong after it | how it eats, tile by tile, out of the real pixels, and heals | yes; on plain board it is only a dark block |
| X3 One word over and over | `e_text`, a magnetised text screen | Memory that fails fills with one thing | the lower part of the body, and the place it leaves | yes |
| X4 Half painted over | `e_train`, a train display | The old picture stays under the new | tiles of other achievements' chips | partly: hard to recognise at this size |
| X5 What is behind | `e_shop`, a shopping centre screen | The machine shows through | it stands beside the player's own pointer, the page round it in wrong colours | yes |

The owner said yes, with two notes. "Just try to minimize the amount it legitimately obscures text in other achievements [...] if the glitches from the achivement go on other achievement's text for longer than two seconds, it stops, and there's a cooldown momentarily before it does it again (with jitter so it doesn't look like a looping animation)": `3d/src/guard.js`, pure, its numbers in `GUARD`; it counts the visitor at the pointer too. "make the "not unlocked" form less deterministic [...] give them more randomness and sporadicity": every wait and shape in `error.js` comes from a dice (`play`, `turn`), waits with a long tail (`wait`); `error.html?seed=7` fixes it. Checks: `3d/tools/guard.mjs` (longest cover), `3d/tools/chance.mjs` (flashes, and a sheet of 20 moments). The version before is in `archive/error-1/`.

Not literal: at the pointer a page cannot read its own pixels, so the wrong colours there are the browser's filters on what is beneath. Source: `3d/src/error.js`, `3d/src/error.html`; `node build.mjs` writes `error-next.html` (and `next.html` only with `--index`).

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

The page is now G2 alone with five sliders; the older looks and their pictures are in `archive/round-5/`. The numbers live in `3d/src/light.js` (100 is the brightness the owner saw); type the picks in there and run `node build.mjs --index`, which writes `next.html` beside the page. The strip dims to 40 % of its colour at 0, so it still reads as lit.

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
