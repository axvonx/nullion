# In depth: a 3D take of every location

The owner (2026-12-20, verbatim): "the renders are sometimes too flat, and then all of a sudden we get dynamic 3D shots
like the library, which is a bit of an inconsistency. try out 3D variations of the same locations as alternate picks to
select from like the "A2, A3" idea, and come back with that done and lighting choices more intentional with more
sprawling, dynamic scenes that have more 3D elements in their rendering, for all of the new layers besides the original
kernel and library, those are ok".

**Narrowed by the owner (same day):** "you can just add 3D versions for your recommended picks per layer and make the
other version just more detailed without a separate number". So per layer: ONE 3D take, of the coordinator's pick
(your message names it), and every other version of the layer is made **more detailed in place** (same file, same
letter, same composition): finer texture and edges, secondary objects and wear that belong to the place, smaller
details that read at 300 px and don't turn to noise at 75; light made intentional too (the light plan below). No
other new files.

## What the long room and the engine room do that a flat scene doesn't (read scenes/libraries/a.js first)

1. **A real eye.** A pinhole camera (`vx, vy, f`): every pixel casts a ray into world geometry (`cast()` in the long
   room: floor plane, vault cylinder, case planes, piers) or 3D forms are projected and depth-sorted. The ground
   recedes to a horizon; things shrink with distance and hide each other by depth. No elevation views (a façade
   square-on, a wall of things side by side at one depth): that is the flat look the owner means.
2. **Light from the world.** Each hit has a world position and a normal; light is computed per pixel from placed
   sources (a key direction, point lights with falloff, light through an opening), so surfaces turned away fall into
   shade and the light rakes across forms. Haze thickens with depth (aerial perspective).
3. **Space that sprawls.** Foreground, middle and far planes, all built: the location carries on past the frame
   (the street keeps going, rows of stalls recede, the field rolls to the hills), and the composition leads the eye in.

## Light, chosen on purpose

Before drawing, write the light plan as one line at the top of the file: time and weather; the key source, where it
is and which way it falls (motivated by something in the place: a low sun through the arch, the furnace mouth, a
lamp); what is brightest (outside the cursor lane x 128–172); what falls into shade; the warm and cool split within the
layer's palette. The plan must make one place in the frame the brightest and keep the lane calm. Say how it reads in
the game pass (rule S2 dims the set piece behind the props).

## What you make

- One new version per location you own, `scenes/<layer>/<v>3d.js` (so `a3d` next to `a`), `name: '<base name>: in
  depth'`. Same place, subject and palette as its base (reuse the base's ramps, refs and `lib` where they help);
  a new camera and new geometry. One to three shots; no simulations; keepOut for anything that moves.
- A props map for it in your `props/layers/<layer>.js`: `PL.quickMap` with the camera's own numbers (horizon = your
  `vy`, `personPx` from what a 170 cm person measures at that floor y). Props stand on the built floor.
- Readable at 300 and at 75 px; the lane calm; the in-game pass (rule S2) still reads.

## Done when

`build.py --only <your layers>` and `tools/check.mjs` exit 0 with the new ids included, and you have opened, for each
new version, its v3, props and props3d shots next to the base's v3, and can say in one line what is now in depth
that was flat. Report in under 10 lines: per new version the light plan (short), what reads, what doesn't.

## Lessons from the first take (coordinator, after linker/a3d)

- **The vanishing point is not in the lane.** A centred one-point view puts the brightest, most detailed spot (the far
  end) in the cursor lane x 128–172. Put the vanishing point at about x 200–230 (or 70–100), like the long room, so one
  side is the big near wall and the far glow is off the lane.
- **Depth must not cost the subject.** The nearest things are large and lit enough to show what they are (the base's
  subject, at the base's legibility); the far ones may fall into haze.
- **Not dark overall.** Keep an average brightness near the base's: a clear key, pools of light on the floor, shade
  where the light plan says, not everywhere.
- **No sprinkled specks** as texture or motion; motion is something that belongs to the place.

## Pass 2, every 3D take (owner, 2026-12-20)

On the market day: "the market day figures are very uncanny. remove them and also add more detail/texture (just simple
ones) throughout and add more shadows/lighting variance etc", then "every 3D scene". The market (browser/b3d) is the
model: open `out/r4-top-shots/browser-b3d-v3.png`. For each of your 3D takes:

1. **No uncanny people.** Remove human figures (and their shadows); keep the place busy with things (tools, crates,
   carts, coats on hooks, a cup left on a desk). A figure may stay only if it is far and small enough to be a simple
   silhouette (under ~12 px) and the scene needs it.
2. **Simple texture everywhere.** Every large surface gets one cheap pattern that says its material: joints in stone
   and brick, planks with butt joints, tiles, plaster patches, grain lines, slats, a few darker stones. One step of
   contrast, not noise; nothing large left as a flat single tone.
3. **Shadows and light variance.** A cast shadow from every big form (buildings across a street, machines across a
   floor, beams across a wall), a contact shadow under every object, a clear lit side and shaded side (warm vs cool),
   a bright patch where the key lands, and falloff away from the light. At 75 px the picture must show where the light
   comes from.
4. If the coordinator named your take weak (subject lost), fix the subject first: the message names how.

Done when: the build and checker pass with your 3D ids (run the checker one id at a time so shots are fresh), and you
have opened each take's v3 at ×2 and can name its shadow edge and its brightest patch.
