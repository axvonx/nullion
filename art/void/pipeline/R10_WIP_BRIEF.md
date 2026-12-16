# Round 10 brief: "10 · WIP", the blended language

You own ONE new design language, id `wip`. It blends four of the nine round-8 languages into one cast that we will
keep iterating on. All paths are relative to `/Users/axvon/nullion/.lavish/void-achievements/`.

## What the owner asked for (verbatim)

> "i quite like the lantern creatures, and think the fewest planes texturing of screen printing is fascinating to
> explore. blend those into lantern creatures with elements of cloak and mask's flowiness and action with the
> aliveness of forest spirits into a "10 WIP" section so we can keep iterating on mixing between them. basically, the
> silhouettes and form should follow lantern creatures (with some more playing of light and such)"

So the blend, by what each language contributes:

| From | Takes | Not |
|---|---|---|
| **lantern** (`r8/lantern`, `blender/lang_lantern_r8.py`, `lantern_tools.py`) | silhouette and form: the turned paper or glass lantern bodies, rib bands, the one lit core, the drifting deep-sea bearing. Start from its four designs. | |
| **planes** (`r8/planes`, `lang_planes_r8.py`) | the surface: its **Screen print** texturing (few flat inks, registration offset, halftone or flat fills, paper showing through). Apply it to the lantern forms. | its crystal-cut faceted silhouettes |
| **cloak** (`r8/cloak`, `lang_cloak_r8.py`, `cloak_tools.py`) | flowiness and action: cloth that moves with the acting (capes, hems, streamers), bold readable poses, a strong signature action with anticipation and hold | its dark-mass-and-mask silhouette, its on-twos stepping unless you decide it suits |
| **spirits** (`r8/spirits`, `lang_spirits_r8.py`, `spirits_kit.py`) | aliveness: breathing, small involuntary twitches, things that sprout, curl, open and close, lights that pulse like a living thing | its mushroom-cap silhouette |

**More play of light** is the one thing the owner added on top. The lantern cores are the start. Push it further:
light that pulses, flickers or travels (a glow that climbs the ribs in the signature, a core that dims when it is
startled), translucent panels where the core shows through, and light the clips act with. Read **Lights** below for
how the viewer shows it.

## Read first

- `blender/R8_BRIEF.md`: the round-8 brief. Everything in it applies (rig contract, clips, motion from joints,
  per-language look, citations, rules), except where this file says otherwise.
- `blender/R8_PASS2.md`: cloth that is calm and follows the acting, and the texture checks.
- `cast/personalities.json`: the four personality cards. Every design and clip must read as that personality.
- The four source languages: each one's `r8/<id>/card.json`, `<char>-close.png` and `<char>-strip.png`, and its
  builder file. Their `texture-review.md` files list what an independent reviewer found over- or underdone. Don't
  repeat those faults.
- `blender/rig.py` (the contract docstring at the top), `kit.py`, `proc.py`.
- **A cloth lesson from round 8, not yet in rig.py's notes:** cloth pinned inside or right next to a rigid part
  crumples. Start the free rows clear of the part and join them to it with a small rigid piece (a knot, a cast-on row,
  a cap band).

## Process (the owner's order, compressed)

1. **Thumbnails first.** For each character, draw 8–12 flat black silhouette variants of the blend (PIL or a quick
   headless Blender render, your choice) into `r8/wip/thumbs/<char>.png`, one sheet with numbered variants on white.
   They should vary in real ways: proportions, where the light sits, what flows. Don't make 12 small tweaks of one
   idea. Pick the one you think strongest and build it. The owner normally picks before 3D; this round they asked
   for work to keep moving, so you pick. Record the pick and why in `card.json` (`characters.<char>.thumb`: its
   number, and `thumb_why`: one line). The owner may re-pick next round.
2. **Build, rig and animate** as in R8_BRIEF: `blender/lang_wip_r8.py`, ending with
   `rig.main("wip", {...})`. Run:
   `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/lang_wip_r8.py -- r8 [char]`
3. **Check your own work** with the Read tool: every strip and close-up. Revise until each clip reads as its
   description, cloth doesn't pass through the body, and textures are neither over- nor underdone (the scale,
   strength, fit, coverage and artefact checks in R8_PASS2).
4. `python3 blender/check_r8.py wip` must print `ok wip`.

You may import the source languages' helpers (`lantern_tools`, `cloak_tools`, `spirits_kit`, the screen-print
functions in `lang_planes_r8.py`), but never edit them: copy a function into `blender/wip_*.py` if you need to change
it.

## Lights

Each character can declare its light sources in `card.json`:

```json
"lights": [{"node": "<exact name of the emitting mesh node in the GLB>", "color": "#ffcf6a", "intensity": 1.0,
            "radius": 1.2, "pulse": {"hz": 0.4, "depth": 0.3}}]
```

- The viewer lights the character's own body, the floor, and (once they exist) the environments' sets from each
  light's node position, every frame. So a light carried on a moving bone moves its pool of light with it. It also
  treats the node's material as emissive and unlit.
- `radius` is in metres. `pulse` is optional: a sine on intensity, at `hz` cycles a second, `depth` from 0 to 1.
- At most two lights per character.
- The node must be a mesh with an emissive material, and its name must exist in the exported GLB. The viewer fails
  loudly if it doesn't. Check the name with `npx @gltf-transform/cli inspect r8/wip/<char>.glb`.
- Light that changes within a clip (a flare in the signature, a dim in react): animate the emissive part itself.
  Scale it on its bone, swap panels, or open and close shutters. glTF doesn't carry animated emission strength
  reliably.

## card.json

R8_BRIEF's schema, plus:

- `characters.<char>.thumb`, `thumb_why` and optional `lights` (above).
- `blend`: one line each for `lantern`, `planes`, `cloak` and `spirits`: what this cast takes from that language, as
  built.
- Palettes and shading: your own. Start from the sources' best (planes' Screen print, lantern's deep-sea palettes,
  spirits' painted forest) and combine them where it reads better. Cite real works, as before. At least one
  palette and one shading mode must suit a dim cave, because these creatures are about to be placed in dim
  environments.

## Rules

- Write only `blender/lang_wip_r8.py`, `blender/wip_*.py` and `r8/wip/`. Don't edit any shared module or another
  language's files. If a shared module blocks you, stop and report exactly what and why.
- No live Blender MCP tools. Work headless.
- Fail loudly: no silent fallbacks.

## Report back (short)

1. Per character: the thumbnail you picked and why, the design in one line, its clips in one line each, its cloth and
   its lights.
2. What each source language contributed, as built.
3. Where the palettes, shading and motion come from, and which citations are guessed.
4. Substitutions and friction (one line each).
5. `check_r8.py wip` output.
