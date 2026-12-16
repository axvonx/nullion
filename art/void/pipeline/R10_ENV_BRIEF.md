# Round 10 brief: one environment for the lantern creatures

You own ONE environment, id `<env>`. You build it from concept art, as a 3D set, and place the cast in it. All paths
are relative to `/Users/axvon/nullion/.lavish/void-achievements/`.

## What the owner asked for (verbatim)

> "build out the levels in which these creatures exist in. lantern creatures would be perfect for a dimly lit cavern
> type environment but silly in a city, so create a few environments (separate) using the same artistic process
> pipeline of concept art and such, creating a new WIP section and also placing the creatures in context. you don't
> need to make them all one layer."

The creatures are lantern creatures: turned paper and glass lantern bodies with rib bands and a lit core, drifting like
deep-sea animals. A new blended cast (`r8/wip`, being built now by another agent) keeps that form, adds screen-print
surfaces, flowing cloth and more play of light. Your place has to make sense as where these creatures live. It is
dim, and they are much of its light.

Three environments are being built in parallel, each tied to a different layer of the game's stack (the stack runs
from Application down to Ring −3; each layer is its own place with its own look). Yours:

| id | place | stack layer | read first |
|---|---|---|---|
| `geode` | a crystal cavern: a geode of silicon and fluorite, shelves of crystal, still pools | Bandgap | `src/layers/bandgap.ts` |
| `engine` | a drowned machine room: the kernel's gears, cabinets and bells, half under black water | Kernel | `src/layers/kernel.ts` (+ `kernel-*.ts`) |
| `abyss` | the Landauer abyss: near-total dark at the bottom of the stack, where heat and memory run out | Landauer | `src/layers/landauer.ts` |

Read your layer's module (its comments describe the 2D world's entities and palette) and `docs/world.md`. Borrow its
motifs and logic, not its pixel style.

## The process, as concept art first

1. **Reference board:** `env/<env>/refs.json`, a list of 6–10 real works (paintings, photographs of real places,
   film stills, illustrations, scientific plates) that this place should feel like. Each entry has `title`, `artist`
   or `maker`, `year`, `url`, `license` and `take` (one line: what you take from it). Download an image into
   `env/<env>/refs/` only when its licence allows (public domain or CC), and give it a `file` field. Otherwise link
   only. If you can't confirm a date or URL, write "(guessed)". Use real works only.
2. **Value thumbnails:** `env/<env>/thumbs.png`, 8–12 small greyscale compositions on one numbered sheet. Make them by
   quick headless Blender block-outs or by drawing them in code. Each shows the place from the stage camera (below),
   the four creature positions as small marks, and where the light comes from. They should differ in real ways:
   enclosure, depth, where the brightest value sits, foreground framing. Pick one. Record the number and one line of
   why in `card.json`. The owner may re-pick next round.
3. **Colour key:** `env/<env>/colorkey.png`, the pick in colour, with its light sources.
4. **The set:** `blender/env_<env>.py` builds it headless. Use procedural detail from rules (scatter, growth, noise,
   displacement, crystal or rock grammars), not hand-placed primitives. `blender/proc.py` and `blender/kit.py` help.
   The owner's standing critique of agent models is that they decompose into simple literal geometry, so do better
   than boxes and cylinders. This is a set bible, not a game-size asset, so detail is welcome.
5. **The cast in context:** render the creatures in your set.
   - `env/<env>/shot-<cast>-1.png`: the stage view, the four creatures in a row at the stage positions.
   - `shot-<cast>-2.png` and `shot-<cast>-3.png`: the creatures placed where they would live in this place (perched,
     drifting, half-hidden), from a camera you choose.
   - The creatures are `r8/<cast>/<char>.glb` for reaper, nan, bot and cow. Import each GLB, then pose it at a frame
     of its `idle` or `signature` action.
   - Their lit cores (emissive materials) should light the set in the render.
   - Your script takes `-- cast <lang>`. Render with `lantern` now. If `r8/wip/report.json` lists all four
     characters by the time your set is done, also render with `wip`.
6. **Export for the viewer:** `env/<env>/set.glb`, then `env/<env>/set.opt.glb` via
   `npx @gltf-transform/cli optimize env/<env>/set.glb env/<env>/set.opt.glb --compress meshopt --flatten false --join false --simplify false --texture-compress webp --texture-size 2048`.
   The optimised file must be at most 6 MB.
   - The viewer shows the set **unlit**: what you export is what it shows. So bake the set's lighting into its
     colours, either vertex colours or a base-colour texture, using a Cycles bake. Bake with the stage cast's lights
     off; the viewer adds the creatures' moving light on top at runtime. Static light sources in the set (glowing
     crystals, a lamp) stay baked in.
   - Don't export the cast, cameras or lights.

## Stage geometry (the live viewer's contract)

Blender units are metres, Z up. The viewer places the four characters on the floor at z = 0, at x = −3.15, −1.05,
1.05 and 3.15 (y = 0), each 1.5–2.4 m tall. Its camera sits at about (0, −7.7, 1.3), looking at (0, 0, 0.9). It is
wide (about 67° horizontal, 28° vertical), and the viewer can drag it ±40° around Z.

- Keep the box x ∈ [−4.3, 4.3], y ∈ [−1.6, 1.6], z ∈ [0, 2.8] clear: no set geometry inside it except the floor.
  Floor detail (pebbles, puddles, roots) below z = 0.08 is fine.
- The floor under the cast must be at z = 0 so they stand on it.
- Enclose the space behind and to the sides. Foreground framing (closer to the camera than y = −1.6) is welcome,
  but it must not hide the cast from the stage camera.

## card.json (`env/<env>/card.json`)

```json
{
  "id": "<env>", "name": "...", "layer": "<layer id, e.g. bandgap>",
  "line": "one sentence: the place",
  "why_here": "one or two lines: why these creatures live here and what they do here",
  "thumb": 4, "thumb_why": "...",
  "background": "#hex (the colour past the set, behind everything)",
  "fog": {"color": "#hex", "near": 6, "far": 30},
  "key": {"dir": [x, y, z], "color": "#hex", "shadow": "#hex"},
  "glow": 1.0,
  "motes": {"color": "#hex", "count": 120, "size": 0.02, "drift": [0, 0, 0.05]},
  "palette": ["#hex", "..."],
  "refs": "refs.json"
}
```

- `key` is the set's main light as it falls on the characters, in Blender coordinates. The viewer uses it to light
  them so they sit in the set's light. `shadow` tints their dark side.
- `glow` scales how strongly the creatures' lights show on this set (0–2).
- `motes` is optional: floating particles (dust, spores, bubbles, embers). `drift` is in m/s.

## Check

`python3 blender/check_env.py <env>` must print `ok <env>`. Read every image you make with the Read tool and revise
until the place reads as intended. The light should come mostly from the creatures and a few set sources, the cast
must read against the background, and it must not look like a stock primitive scene.

## Rules

- Write only `blender/env_<env>.py`, `blender/env_<env>_*.py` and `env/<env>/`. Don't edit shared modules, `r8/`, or
  another environment's files.
- No live Blender MCP tools. Work headless:
  `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/env_<env>.py -- cast lantern`.
- Fail loudly: no silent fallbacks, no swallowed exceptions.
- Don't launch Chrome. If you must, pass `--mute-audio`.

## Report back (short)

1. The place in two lines, and the thumbnail you picked and why.
2. The references that shaped it most (two or three), and which citations are guessed.
3. How the set is built (the procedural rules, in a few lines).
4. Which casts you rendered, and what reads well or badly with the creatures in it.
5. Substitutions and friction (one line each).
6. `check_env.py` output and the size of `set.opt.glb`.
