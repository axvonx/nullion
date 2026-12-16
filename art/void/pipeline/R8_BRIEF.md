# Round 8 brief: rigged, animated re-sketch of one design language

You own ONE design language (`<id>`). Re-sketch its four residents (reaper, NaN, kernel bot, COW) as rigged, animated
characters, with this language's own palettes, shading and motion. All paths below are relative to
`/Users/axvon/nullion/.lavish/void-achievements/`.

## What the owner asked for (verbatim)

- "I'm looking for a re-sketch/broad strokes recreation of the various characters properly rigged and animated, with
  extra detailing as you see fit"
- "what I am trying to go for is riggable characters ... so we can animate them properly rather than having odd wobbles"
- "do not copy paste palettes across everything, same for motion, those should be per-design-language based"
- "same for shading, less copy pasting, more language-specific styling with occasional similar threads across
  languages where relevant"
- "this is a character bible, not necessarily 'final game product', so having more detail/texture/etc. here is
  expected. we don't want to make a lossy character first and try to retroactively add detail"
- Earlier critique: everything "decomposes into simple geometry, and there's nothing fun/procedural going on ... not
  textured, no normal maps, no alpha maps or roughness variations, no procedural geometry ... you cite sea urchins, and
  then we see perfect tubes rather than spiky/conical variations". Each character needs an identity, a personality
  (bouba/kiki), not just "what is it, literally".

## Read first

- `blender/lang_<id>.py` and `r6/<id>/card.json`: your language as it stands (rules, references, variants, pairs).
  Look at `r6/<id>/turnaround.png` (or `sheet.png`) to see it.
- `cast/personalities.json`: the four personality cards (verb, adjectives, bouba/kiki axes, shape, surface, motion).
  The owner approved building from them. Every design and every clip should read as that personality.
- `blender/rig.py`: the rig module and its contract (docstring). `blender/lang_rigtest.py` is a working example:
  displaced and textured robe, rigid staff on a bone, simulated cape, three clips. Its output is in `r8/rigtest/`.
- `blender/proc.py`: procedural detail (displace, scatter cones, jag hems, textures with normal maps and alpha, fringe).
  `blender/spike_proc.py` shows them on a reaper. `blender/kit.py`: the builders (lathe, slab, carve, tube, box, ball,
  stick) and the contact check.

## Make

1. `blender/lang_<id>_r8.py`: ends with `rig.main("<id>", {"reaper": reaper, "nan": nan, "bot": bot, "cow": cow})`.
   Run: `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/lang_<id>_r8.py -- r8`
   (append a character name after `r8` to rebuild only that one). Writes `r8/<id>/<char>.glb`, `<char>-strip.png`,
   `report.json`.
2. `r8/<id>/card.json` (schema below). `python3 blender/check_r8.py <id>` must print `ok <id>`.

## How to build

- **One design per character**, the language's best. Start from the variant you think strongest. For **cloak**, the
  reaper is `reaper__b`, the conductor-like reaper with a windblown cape, cap and planted scythe, which the owner loves.
  Keep it and make it move. Re-sketching is allowed and expected: broad strokes, shaped for rigging.
- **Shaped for rigging:** parts that bend (torso, neck, limbs, tails, ears, trunks) are continuous closed meshes with
  enough edge loops at the joints for automatic weights to bend them smoothly. Bones go *inside* the mesh. Hard props
  (scythe, cap, needles, screen, horns, bell) are rigid parts that ride one bone (`Rig.rigid`). rig.build fails
  loudly if any body vertex gets no weight.
- **Cloth where the design calls for it** (capes, shawls, hems, banners, scarves, flags, tassels): a single-layer
  subdivided sheet (no Solidify; enough rows and columns to fold, ~8x10 or more), pinned near its top to a bone
  (`Cloth(pin=..., pin_z=...)` or `pin_fn`), simulated against the body per clip and baked as morph targets. Tune
  mass, stiffness and wind until it reads as the right fabric (paper stiff, silk light, wool heavy). Not every
  character needs cloth; don't add it for its own sake.
- **Detail is welcome** (character bible, no triangle budget): displaced surfaces, scattered spines and studs,
  jagged hems, procedural textures with normal maps, roughness that differs between materials, alpha-cut fringes.
  Use `proc.py`. You may write new procedural helpers in your own file. Detail should come from the language's own
  rules and references, not be sprinkled on.

## Animation (the point of this round)

- At least three clips per character: `idle` (loops), `signature` (the character's verb from its personality card,
  acted out), `react` (how it responds when clicked). More are welcome (a walk, a turn, a blink).
- **Motion comes from joints.** No whole-body bobbing, scaling or wobbling as a substitute for acting. A root bone may
  move or turn the whole character only when that is the action (a hop, a turn), and even then the body should
  anticipate, follow through and settle (the animation principles).
- Animate in this language's motion idiom, taken from its own references. For example, stop-motion languages pose on
  twos (`Clip(interp="CONSTANT")` with keys every 2 frames, `card.motion.hold = 2`), cutout languages move flat hinged
  parts, and toy languages move like their mechanism. Say which work the motion comes from.
- Read every `<char>-strip.png` (one row per clip, 6 frames, three-quarter view) with the Read tool and revise until
  each clip reads clearly as its description. Check the cloth doesn't go through the body.

## Per-language look (card.json)

Palettes, shading and motion belong to *this* language. Take them from this language's own references (its refs
folder, the works in `r6/<id>/card.json` refs, or new works you find and cite). The shared library
(`refs/look/manifest.json`: Hiroshige, Bauhaus, Mondrian, Haeckel, Klee, Kandinsky, Memphis, riso, CGA, Game Boy, Ghibli,
Blair, Harper, Gorey, Isotype, Jansson) was copied across every language in round 7, and that is what the owner objected
to. Use a library entry only when it really is one of this language's own sources. Similar threads with other
languages are fine where they're true to the language.

```json
{
  "id": "<id>", "name": "...", "line": "one sentence: the language",
  "palettes": [
    {"id": "original", "name": "Drafted colours", "map": {}},
    {"id": "...", "name": "...", "fit": "why this palette suits the language",
     "source": {"artist": "...", "title": "...", "year": "...", "url": "https://..."},
     "map": {"#srcHex": "#newHex", "...": "every colour in report.json's colors"}}
  ],
  "shading": [
    {"id": "...", "name": "...", "why": "what it does for this language",
     "source": {"artist": "...", "title": "...", "year": "...", "url": "..."},
     "bands": 0, "shadow": "#hex", "light": "#hex",
     "outline": {"px": 2, "color": "#hex"},
     "screen": "none", "screen_scale": 4, "rim": 0.0, "spec": 0.0, "unlit": false, "background": "#hex"}
  ],
  "motion": {"name": "...", "why": "...", "hold": 1,
             "source": {"artist": "...", "title": "...", "year": "...", "url": "..."}},
  "characters": {
    "reaper": {"label": "short name of this design", "reads": "one line: how the personality shows",
               "clips": {"idle": "one line", "signature": "one line", "react": "one line"}},
    "nan": {}, "bot": {}, "cow": {}
  }
}
```

The palette and shading fields above are the full schema:

- **Palettes:** the first is `original` (empty map); then 3–5 more.
- **Shading:** 2–4 modes, and the first is the default. The viewer renders shading from these parameters:
  - `bands` 0 means smooth; 2–6 gives that many cel steps.
  - `shadow` and `light` tint the dark and lit sides (optional).
  - `outline` draws an inverted-hull outline, or `null` for none.
  - `screen` is one of none, halftone, dither, hatch, grain or paper, laid over the lit image at `screen_scale` px.
  - `rim` (0–1) is a back-light rim and `spec` (0–1) a specular highlight.
  - `unlit` shows flat colour with no light.
  - `background` is the stage colour.

  Combine these differently for each mode so they suit this language. Two languages can share a screen type, but their
  parameters and sources should differ.
- **Citations:** real works only. If you can't confirm a date or URL, write "(guessed)" after it; the owner is told
  about guesses.

## Rules

- Write only `blender/lang_<id>_r8.py`, any helper file named `blender/<id>_*.py`, and `r8/<id>/`. Do not edit
  `rig.py`, `kit.py`, `proc.py`, `check_r8.py` or another language's files. If one of the shared modules blocks you
  (a bug, or a missing capability you can't work around in your own file), stop and say exactly what and why in your
  final report.
- Do not use the live Blender MCP tools (`mcp__blender__*`): one Blender is shared by nine agents. Work headless.
- Always pass `--mute-audio` if you launch Chrome (you shouldn't need to).
- Fail loudly: no silent fallbacks, no `try: ... except: pass`.

## Report back (final message, short)

1. Per character: the design in one line, and its clips in one line each.
2. Which works the palettes, shading and motion come from, and which citations are guessed.
3. Substitutions (anything you did differently from this brief, and why).
4. Friction in rig.py, kit.py or proc.py that cost you time (one line each).
5. `check_r8.py` output.
