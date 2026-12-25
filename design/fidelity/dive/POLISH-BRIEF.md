# Brief: texture and polish for the ways down the owner picked

The owner, 2026-12-25, verbatim: "make sure to revisit the past transitions and texture and polish what we have picked, you can bring those up all at once in a separate lavish session once all polish everywhere is completed". Earlier, on the first ones: "the bespoke transitions only work well with more polish".

The idea, name and length of each way are picked: they stay. So do both ends, to the pixel: the approved room at the end (wide and phone), the old room at the start. No new critters. The daily ones are live in the game; work only in the workshop (`.lavish/fidelity/dive/ways/`), nothing under `src/`, `public/` or `design/`. I pack them after the owner has seen them.

Read `docs/art-process/` (the README's loop, critiques.md) and `WAYS-BRIEF.md` first. For every way:
1. Film it as it is now, wide and phone. Keep those films: the owner gets before and after side by side.
2. Look at every picture at full size and write down what is bare, flat, repeated, unlit, floating, popping or unexplained. That list is your work.
3. Open one or two real references for the main surfaces before you texture them (public licence, generic client name) and note them in the way's card.
4. Fix, film again, look again. Then have a fresh look: compare with the room it lands in, which is the bar for texture.

Coordinator's reading: depart from it if you have something better.
- Texture: surfaces drawn with the kit the rooms use (grain, joints, wear at the edges, stains, printed marks), each material its own, no large single-colour areas, no visible tiling.
- Polish: contact shadows, light that comes from something you can see, a few small secondary motions, things that enter and leave without popping, no dead stretch. The roof passage just before the room is the usual weak place.
- More detail is not more clutter: the cursor's column stays clear, and the one thing the way is about must still read at once.

Done when: both ends match (the end check in the brief you came by; daily rooms: `exact.mjs` too, wide and phone); `cut.py` finds no cuts in 60-a-second films; usually no more than 18 ms a picture, the first aside; before and after films, wide and phone, exist for each; and you can name, per way, three things that are visibly better in the film.

At most four headless browsers across everyone, always through `tools/props/slot.sh`, muted, closed when done. Never Blender. Don't commit. Report in at most 250 words: per way what changed, what is still weak, the four film paths.
