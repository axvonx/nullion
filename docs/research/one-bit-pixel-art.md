# One-bit pixel art: staying readable at a glance

Research for Ring −3 (the Management Engine), drawn in pure black and white (`palette: 'onebit'` in `src/layers/ring-3.ts`). The question: how does a one-bit backdrop of about 300 × 170 pixels, shown at ×3 with props on top and slow animation, stay nameable at a glance? Written 2026-12-20 after the owner said of round 3: "I still cannot tell what the die one is from a glance, and the lighthouse might be a better pick just for readability's sake."

Reference board: `.lavish/fidelity/research/one-bit/refs.json` and `refs/` (13 images: 9 master, 1 real, 1 material, 3 cg; every one is public domain, CC0, CC BY or our own work).

Each source below is marked **checked** (opened this session) or **not opened** (named only, the take is from memory).

## Rules

### 1. Shapes before pattern: one subject, as a solid mass

The picture must read with every pattern deleted. Design the frame as two or three big flat shapes first (sky, ground, subject), then add pattern only where it carries information.

- Lucas Pope on Return of the Obra Dinn: "I decided to prioritise legibility above all else", and "Focusing on legibility basically meant two things: 1) outlines on geometry and 2) careful dithering" ([PlayStation Blog, 2019-10-17, by Pope](https://blog.playstation.com/archive/2019/10/17/lucas-pope-on-return-of-the-obra-dinns-art-style), checked).
- The Art Institute of Chicago on Vallotton: he valued the woodcut's "potential to create pure, simplified forms using contrasts of only black and white to suggest pattern, depth, and shape" ([AIC, Laziness, 1896](https://www.artic.edu/artworks/60694), checked).
- Susan Kare: "I like to think that good icons are instantly recognizable", and a sense of ease comes "when the design is sparse, when it's refined" ([Stanford interview, 2000](https://web.stanford.edu/dept/SUL/sites/mac/primary/interviews/kare/trans.html), checked).
- Example: Vallotton's *The Alarm* (board o1). The geese are flat white shapes on black with no outline and no interior texture, and they still read at thumbnail size.

### 2. Give one colour the ground and the other a real mass

A one-bit frame reads when one colour clearly owns the ground and the other appears as at least one large solid shape, not only as lines. Line-work alone has the tone of the ground it sits on, so it disappears when the eye squints.

- Vallotton's *Five O'Clock* (o2): about half black, with a few big white shapes. A black figure merges into the black room and is recovered by a white shape beside it.
- Bewick's white-line method starts from black: "he would cut away the wood where white was to be seen in the printed image", "leaving a raised surface to take the ink" ([Bewick Society, technical background](https://www.bewicksociety.org/technical-background), checked; the block itself is o9). For a black ring like ours, white is the figure: put it where the eye must go, as mass.
- Measured on our own renders (checked, numbers in "Checks a script can run" below): no round-3 Ring −3 version has a solid white area larger than 0.5 % of the frame.

### 3. Use dither as little as possible, and only inside bounded shapes

Pattern is texture, not shape. Confine each pattern fill to a closed area with a clear edge, use few patterns, make them differ in direction or density, and never let one pattern span the frame.

- Pope: "Ultimately, the most important part of using dithering was to use it as little as possible", and "Grid-like Bayer patterns reproduce a range more accurately, and random-like Blue Noise patterns feel more organic" (same PlayStation Blog post, checked).
- Panic, Designing for Playdate: "Black-and-white pixel art often uses dithering to convey shades and textures", but "the resulting images may look quite noisy" and "A computer-dithered image can end up fuzzy", so "it's best to clean up any such graphics manually" ([Designing for Playdate](https://help.play.date/developer/designing-for-playdate/), checked).
- MacPaint's paint bucket "identified and filled closed areas with a pattern" ([Computer History Museum, MacPaint and QuickDraw source code, 2010](https://computerhistory.org/blog/macpaint-and-quickdraw-source-code/), checked). Pattern was a fill for a closed shape, not a way to draw the shape.
- Example: Vallotton's *Laziness* (o3) uses about six patterns, each inside a bounded cushion or cloth, around a flat white figure.
- What each method does at our scale (own render, o12, checked by looking): a flat threshold reads best when shrunk but loses gradients. Ordered Bayer gives regular, stable bands. Floyd–Steinberg speckles a near-white tower with black dots. Atkinson (which passes on only 6/8 of the error) keeps near-white and near-black areas clean, so the tower stays solid. White noise turns to mush. **A mid-tone shape (the beam, at 60 % against a 40–70 % sky) disappears in every method.** Tone alone cannot separate two areas closer than about two dither steps; they need an edge.

### 4. Separate shapes with a gap or edge, not with outlines everywhere

Two areas of the same or similar tone need a boundary: a 1–2 px line of the opposite colour, or a change in pattern direction. An outline-only shape is a different case: its inside is the ground colour, so it has the tone of the ground.

- Pope: "Clear outlines on the geometry like this make understanding the 3D space much easier" (PlayStation Blog, checked). Obra Dinn draws edge lines between surfaces of similar tone, on top of the filled shapes; the edges do not replace the fills.
- Kenney's 1-Bit Pack (CC0, 1,078 assets at 16 × 16, [kenney.nl](https://kenney.nl/assets/1-bit-pack), checked; thresholded crop o11): figures are solid light shapes, and their parts are split by 1 px dark gaps, not drawn as outlines.
- Our lighthouse (o13, checked): the tower is a white outline around black. Shrunk 4×, the tower nearly vanishes and only the horizon survives. Fill the tower white and cut its details as black gaps.

### 5. Strokes of 2 px or more carry structure; 1 px only for texture

- Playdate: "We recommend that you make your font strokes at least 2 pixels thick. Thinner fonts will be rather wispy when seen on the screen" (Designing for Playdate, checked). The advice is about text, but the physics is the same: 1 px lines lose weight when isolated.
- In our pipeline, S2 dimming drops weak strokes on purpose (the die's own comment in `archive/round3-unpicked/ring-3/a.js`: "the in-game pass keeps the structure and drops the fine texture"). In the props shot the die's 1 px meshes are gone, and what remains is scattered dots (checked, o13).

### 6. Motion: move shapes, not dither; step by the pattern's period

- Playdate, "Dither flashing": with a checkerboard, "all the black and white pixels in this pattern will swap as you scroll", which can "flash in a distracting or annoying way". The fixes: "Always scroll by a multiple of 2 pixels", "Apply the pattern after scrolling", or "use a horizontal pipeline pattern, which won't shift any pixels when moved" (Designing for Playdate, checked).
- Pope's fix for camera motion "attempted to unify the 3D camera with the game's 2D dither patterns, making the output less flickery". He also reported that full-screen dithering caused discomfort over long sessions (PlayStation Blog, checked). Secondary write-ups say his devlog maps the dither onto a sphere around the camera and uses Bayer for objects and blue noise for the environment. I could not verify this: the TIGSource devlog (`forums.tigsource.com/index.php?topic=40832`) refused automated fetches (Cloudflare 403), so treat it as unverified.
- Applied to a 2D backdrop (inferred from the above):
  - Anchor patterns to the world, not the screen.
  - Never re-threshold a slowly changing gradient across a large area every frame. Each frame flips a scatter of pixels, which reads as shimmer.
  - Animate a few discrete things instead: a hard-edged beam wedge that sweeps, water as rows of horizontal dashes that slide by whole pixels (Playdate's horizontal-line pattern does not flash when moved), fog or smoke as the edge of a white mass that creeps forward in whole-pixel steps, fire as a solid white flame shape that swaps among 2–4 drawn frames.

### 7. A nameable place: horizon, one icon, one scale cue

- Bewick's small vignettes (o7) and Blake's *Pastorals of Virgil* engravings (o5) are tiny, yet each reads as a place. Each has a horizon or a light sky band, one recognisable object (a house, the moon), and a figure or door that gives the scale (checked by looking).
- Kare chose the metaphors people already carry: "the pouring paint can made the most sense to people" (Stanford interview, checked). Choose a subject the player can name from its silhouette alone: a lighthouse, an iceberg, a mountain. Players carry no picture of a chip floorplan.
- Size: Playdate suggests "somewhere around 32 × 32 pixels" as a minimum for a player sprite (checked). Its screen is 400 × 240 (guessed, from memory), so the proportions are close to our 300 × 170. Make the subject at least 40–60 px on its long side (inferred).

### 8. Keep the backdrop's vocabulary different from the props'

The props are small white line icons. In both round-3 props shots (checked), the backdrop is made of the same kind of white lines on black, so the props merge into it. A backdrop of big masses with few lines lets the props read as things on top of it (inferred). Keep the props' travel areas calm: flat colour, or a regular large-period pattern.

## Why the die failed

Observed in `out/ring-3-shots/ring-3-a-*.png` and the 4× shrink on board o13 (checked), with causes traced in `archive/round3-unpicked/ring-3/a.js` (checked):

1. **No object, only a map.** The die runs off all four edges (`die = { x0: -9, y0: -9, x1: W + 9, y1: H + 9 }`). The top-down plan has no horizon, no outer silhouette and no scale cue, so the eye has no thing to name.
2. **Even texture everywhere.** SRAM meshes, logic rows, pads and trunks are all 1 px white lines or dot meshes of similar density. The largest solid black area is only 6–8 % of the frame, and there is no solid white anywhere. Shrunk, it is an even grey grid: "circuit-board wallpaper".
3. **The subject is empty.** The always-on island, the one thing the scene is about, is an outline around black. It is the tone of the ground, which is the opposite of rule 2.
4. **The meaning lives in the pattern.** SRAM, logic and ROM are told apart only by fine pattern, and patterns at this scale turn to mush (rule 3). S2 dimming then removes those 1 px patterns in play (rule 5).
5. **An unfamiliar picture.** Players carry no mental image of a die floorplan, so even a clean one needs a label to be named (rule 7).
6. **Props blend in.** Line icons sit on a field of line-work (rule 8).

The lighthouse passes the glance test mainly because of its horizon. It still breaks rules 2 and 4: an outline-only tower, a hatched rock that turns to mush in the props shot, and a dithered scribble for the beam. Measured below, it has a 41 % solid black sky and almost no solid white.

## Checks a script can run on a one-bit frame

All of these run on the native 300 × 170 frame. Take every third pixel of a ×3 shot, then threshold at 50 %. "Solid" means a pixel whose 3 × 3 neighbourhood is all one colour. A prototype run on the round-3 shots gave these numbers (checked):

| Frame | Light share | Largest solid white | Largest solid black | Pattern share | Light after 4× shrink |
|---|---|---|---|---|---|
| die v1 | 19.6 % | 0.0 % | 6.3 % | 53.5 % | 1.7 % |
| die v3 | 17.0 % | 0.0 % | 7.7 % | 32.9 % | 3.0 % |
| die with props | 8.8 % | 0.0 % | 34.8 % | 7.2 % | 1.7 % |
| lighthouse v3 | 10.7 % | 0.5 % | 41.5 % | 8.5 % | 3.8 % |
| lighthouse with props | 8.2 % | 0.5 % | 76.6 % | 4.4 % | 3.4 % |
| section (c) v3 | 10.1 % | 0.5 % | 44.7 % | 15.5 % | 2.4 % |

The thresholds below are proposals to calibrate on frames the owner calls readable (inferred, not validated):

1. **Masses.** The largest connected solid region of each colour, as a share of the frame. Proposed: the ground colour ≥ 25 %, and the figure colour has at least one region ≥ 3 %. Every round-3 version fails the second part.
2. **Pattern share.** The share of pixels whose 5 × 5 window averages more than 0.6 colour changes per pixel (dither, hatching, dense line-work). Proposed: ≤ 25 %.
3. **Squint test.** Shrink 4× with a box average, then threshold. Check that the subject's silhouette survives: compare it against a hand-drawn subject mask (IoU), or check that the largest figure-colour component of the shrink sits where the subject is. Also report the spread (standard deviation) of the shrink: an even grey field, like the die, has low spread and a large mid-grey share.
4. **Thin strokes.** The share of figure pixels with no solid neighbour of their own colour (1 px lines). Report it for the S2 frame too: those strokes are what dimming removes.
5. **Shimmer.** XOR consecutive frames at the animation's step. Count changed pixels outside the declared moving parts (`keepOut` areas). Proposed: < 0.5 % of the frame per step in static areas; a gradient re-dithered every frame fails this at once.
6. **Props contrast.** For each prop's box, the pattern share of the backdrop under it. Proposed: ≤ 10 %, so the props sit on calm ground.

## Candidate directions for Ring −3

The Management Engine is a hidden, always-on computer inside the computer, below the OS and the hypervisor. Each direction is chosen for a glance read first.

1. **Lighthouse, redrawn by these rules.** The always-on keeper on the edge of everything, awake when the house is dark. Draw a solid white tower with black gaps for windows and the gallery on a flat black sky, a horizon of 2 px white, the beam as a hard-edged white wedge sweeping in whole-pixel steps, and the sea as sliding rows of horizontal dashes.
2. **Iceberg.** A small white peak above the waterline and a far larger mass below, the clearest picture of "most of it is hidden underneath". Draw a solid white berg above a 2 px waterline, with the underwater mass in sparse white-line hatching (Bewick-style) on black water, and one small ship for scale.
3. **Mountain with a lit door.** A computer hidden inside a mountain (the Cold War bunker idea): a huge black mass, one lit entrance, and the light is always on. Draw a white sky band, a black mountain silhouette filling two thirds of the frame, one solid white door rectangle at its foot with a road leading in, and a blinking pixel above the door as the only motion.
4. **Mine section.** A headframe on the horizon and a shaft that drops to a lit chamber far below: depth beneath everything else. Draw a flat white sky strip, black earth, a 2 px white shaft line, and a solid white chamber at the bottom with one small working figure. The cage moves slowly down the shaft.
5. **The chip as an object, not a floorplan (the die rescued).** Show the package the way Kare would draw it as an icon, sitting on a board under a horizon of taller components, so its silhouette alone says "chip". Draw a solid white square with 2 px legs on black, one black heartbeat line across its face, and the board as a few large flat shapes, with no meshes. It is weaker than 1–4 at a glance but keeps the computing subject.

## Sources not used, and why

- Dürer, Doré and Escher woodcuts and engravings: not fetched this session. Escher's work is still in copyright, so it is link-only. My recollection of his *Day and Night* (1938), with white and black birds trading figure and ground, supports rule 2 (guessed, from memory).
- Atkinson dithering: the algorithm here is as I implemented it, 6 neighbours at 1/8 each. That it is named for Bill Atkinson of the Macintosh team is from memory (guessed).
