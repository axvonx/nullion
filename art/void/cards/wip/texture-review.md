# Texture review: WIP blend (`wip`), round 8

Reviewer: independent second look. Everything below is what I saw in `r8/wip/<char>-close.png` (full frame and 3-5x
crops). Material and part names come from `blender/lang_wip_r8.py` and `blender/wip_print.py`. Nothing was
re-rendered. The language has no r6 folder, so I judged it against its sources. The surface should match the planes
language's Screen print (`refs/art/harper-1.jpg`: flat inks, very little texture; `r8/planes/texture-review.md`). The
forms should match the lantern language (`refs/world/noguchi-akari-1.jpg`, `haeckel-phaeodaria-1.jpg`), as the
card's `blend` asks.

Overall, the print reads. The shadow plates, the off-register keylines and the 45-degree halftone are visible in the
close-up and quiet at 1x on the reaper, bot and cow. The problems are one overdone surface (NaN's knit, where dots and
chevrons cover every face) and several glow parts that are wrong at rest. No glow is too hot. In these EEVEE closes
every glow part prints as a flat, slightly washed ink rather than as light, which suits the print.

One cross-cutting point (inferred from `kit.py`): every glow part shares `MAT-glow` at emission strength 2.0. The
closes therefore ignore the card's per-light intensities (0.45 to 1.0), and a "faint" light such as the cow's copy
bulb or the reaper's eyes renders as hot as a main core.

## Reaper

- robe (`reaper-robe`): fitting. The fine halftone gathers under the ribs and towards the hem. It is barely visible at
  1x on the dark plum, which is right for a tone plate.
- skirt (`reaper-skirt`): fitting. The dots thicken down the torn tongues and the top stays flat ink.
- cape (`reaper-cape`): fitting. Only its dark far side shows behind him, and it reads as one flat shadow ink.
- hood (`reaper-hood`): fitting. Dots appear only in the bands under each rib, and the upper hood stays flat.
- lamp band (glow): fitting. It prints as one flat corn-orange stripe, which suits the screen print, though at rest it
  reads as ink rather than as light. Fix (optional): print the hood's dots thinning towards the band
  (`wp.glow_tone`, as NaN's knit does), so the paper looks lit around it.
- eyes (glow): fitting. Two small pale hexes sit in the black hollow, not too hot.
- lure in the pod (glow): fitting. At rest the pod's half-open halves show an orange wedge, as the "breathes open and
  shut" clip intends.
- feeler beads (glow): fitting. They are small amber dots.
- cap and peak (untextured ink): artefact (minor, geometry). In the front view a stair-stepped dark strip crosses the
  cap where the peak slab meets it edge-on. The three-quarter view is clean. Fix: pull the peak 1 cm forward, clear of
  the cap's wall.
- blade (`reaper-blade`): fitting. It is one flat cool-grey plane with no visible print, the "only shine" kept quiet.
- shaft, hands, crest spines: fitting. They are flat inks.

## NaN

- body knit (`nan-knit`): overdone. Every face carries both the dark 45-degree dots and the chevron knit keyline, and
  the lit front face is as dotted as the shadow side. The ball reads as busy textile rather than as a few printed
  inks, far louder than Harper's flat planes. The sleeves (`nan-armL`/`nan-armR`, constant shade 0.2) and the flap
  print the same dots, so they merge into the body. Fix: `dot 0.62 -> 0.76` on `nan-knit` (the cow's value). Set the
  sleeves' shade `0.2 -> 0.0` (plate only, no dots) so the arms separate. Keep the chevron keyline, which is the
  knit's read.
- window (glow, `nan-lantern_glow`): artefact, the worst in the language. At rest the lit plane pokes past the flap's
  edges as orange shards: a sliver under the flap's lower left edge and a speck at its upper right in the front view,
  and a large orange chevron along the flap's edge in the three-quarter view. They read as broken glass, not as a
  window under a flap. The flap (`r 0.112, scale z 0.28`) is barely taller than the window (`r 0.1, scale z 0.3`).
  Fix: shrink the window's height to `scale z 0.3 -> 0.22` so the flap covers it with a margin, or make the flap's
  resting angle open enough to show one clean lit line along its bottom edge.
- flap (`nan-flap`): fitting as a print, though its dots merge it into the body (see body knit).
- swatch (`nan-swatch`): fitting. The pink chevron knit is larger than the body's, reads as the work in her hands, and
  stays quiet.
- scarf (`nan-scarf`): not measured. Only a sliver shows behind her in the three-quarter view.
- yarn ball (glow, `nan-yarn_glow`): fitting. Flat pale pink inside the wound strands reads as a printed core, not hot.
- face, hair, bun, yarn ends, needles, spine scatter: fitting. They are flat inks. The violet spine scatter is form,
  not texture, but it adds to the busyness above.

## Bot

- panes (`bot-pane0..2`): fitting. The halftone deepens towards the bars, the kumiko keylines sit a hair off the
  pane centres, and the ink-skip flecks read as paper. It is the closest surface in the cast to the source language.
  The plate on the side face is darker, as it should be.
- screen face (glow, `bot-frame_glow`): fitting. Flat mint green with printed scan lines, not hot. A 1-2 cm printed
  paper margin shows at its left and right edges, which reads as a frame.
- tip light (glow, `bot-tip_glow`): fitting. A flat salmon ball.
- tick (glow, `tick`): artefact. The card says it is "hidden in the base at rest", but a bright cream hex bead sits
  fully outside the base plate's front left corner in both views. T0 is at `-HW - 0.025`, which is outside the plate.
  Fix: move T0 inside the plate (for example `(-HW + 0.03, -HW + 0.03, 0.15)`), or scale the tick to 0 at rest.
- shutter (`bot-shutter`): artefact (minor, geometry). In the three-quarter view its raised end sticks out past the
  roof's left eave as a thin dark plank. Fix: shutter width `0.52 -> 0.46`, or tuck it 2 cm further under the eave.
- roof, posts, bars, base, hands: fitting. Flat inks.
- rivets, arms, feet: fitting.
- paper tape: fitting as a print, since the punched holes read. It has one geometry spike at the slot end where the
  top row folds over (minor).

## Cow

- drum sides (`cow-drum`): fitting. The halftone is fine, its bands sit between the ribs, and the shadow plate's edge
  runs along the flank like a Harper two-tone. It reads as an Akari shade printed.
- drum front end cap (`cow-drum`): artefact. The cylindrical projection (`cyl_print`, axis y) stretches the dots and
  skips radially on the end face, so it reads as a frosted colander with white hair-like scratches rather than paper.
  It is the most visible surface in the front view. Fix: no print on the end caps (only faces whose normal is under
  about 60 degrees from the axis), or a planar projection for them.
- spots (untextured `SPOT` sticks): artefact (minor). The raised ribs poke through the big flank spot as pale
  slivers, so the spot reads as a cut-up sticker. Fix: print the spots as vertex-colour ink with `wp.zones` on the
  drum and ribs, which is truer to "spots printed in a second ink", or set them 1.5 cm proud of the ribs.
- saddle (`cow-saddle`): fitting. The indigo halftone is quiet, and the two saddle-stripe keylines sit off register
  near the hem. They are dark on dark but findable.
- head (plate only): fitting. The paler plate on the turned side is a clean two-tone.
- muzzle, horns, ears, legs, hooves, tail tuft: fitting. Flat inks.
- bulb (glow, `cow-bulb_glow`): artefact. Her bulb and the copy's (`cbulb`, offset `CO` = 1.8 cm up and 3.5 cm back)
  overlap at rest. The copy's paler bulb shows as a hard-edged second lobe above hers, so the bulb reads as two
  stacked shapes. Both shine at the same strength (see the cross-cutting point), so the "faint" copy isn't faint.
  Fix: put `cbulb` fully inside her bulb at rest (no `CO` offset, radius x0.9), or drive emission strength from the
  card's intensity (0.45 against 0.9).
- copy drum (`cow-copy`): not measured. I could not separate it from her drum and ribs in either view.

## Three most important fixes

1. NaN's window: the lit plane pokes past the flap at rest as orange shards in both views. Fix: window `scale z 0.3
   -> 0.22` so the flap covers it with a margin, or rest the flap open on one clean lit line.
2. NaN's knit is overdone, with dots and chevrons on every face and the sleeves lost in the body. Fix: `nan-knit`
   `dot 0.62 -> 0.76`, and sleeve shade `0.2 -> 0.0` (plate only).
3. Glow parts wrong at rest on the bot and cow. Move the bot's tick inside the base plate (or scale it to 0 at rest).
   Tuck the cow's copy bulb inside hers. Drive the glow material's strength from each card light's intensity, so the
   faint lights are faint. The next fix after these is the cow's front end cap: drop the radial-stretched print there.
