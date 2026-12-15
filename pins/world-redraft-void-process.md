---
kind: work
pinned: 2026-12-15
reviewed: 2026-12-15
size: sweeping
wake: when: the Nulland Void cast has a chosen design language (the round 8 rigged cast is settled)
---
# Re-draft the 2D world's critters and props with the Void's art process

> owner, 2026-12-15: "what thoughts do you have about bringing the ideas of design from the nulland void back to the
> main game? I'd say the core takeaways are the loop and artistic process rather than any nitty gritty implementation
> details. I think we should pin a potential re-draft of props and critters for the 2D game, taking after the
> processes we worked with for the 3D Nulland void"

Bring the Void's loop and process to the v4 world (`docs/world.md`; `src/render/v4/`, `src/layers/`), not its
implementation (no rigs, cloth or 3D):

- **Who before what:** a personality card per critter (a verb, bouba/kiki axes, shape, surface and motion) before
  any drawing; props get one per family rather than one each.
- **Each layer is a design language:** palette, shading and motion owned by the layer and taken from its own cited
  works (master works, illustrators, real objects), not one shared look copied across layers. Shared threads only
  where they are true.
- **Rules over primitives:** detail comes from seeded rules (scatter, wear, dither, jag) drawn from the references,
  not from hand-placed shapes.
- **Animation is part of the character:** every critter gets idle, signature and react, acted from its joints and
  personality, in its layer's motion idiom.
- **The loop:** a brief, then parallel agents (one per layer), then a checker that fails loudly, then an independent
  reviewer (over- or underdone, fits the references), then the owner judges by looking at sheets and moving
  samples, not logs.

Critters first: they are few and they act. Props are many and small, so they come per layer after that. The process
record is in the Void sessions (`.lavish/void-achievements/`, local and gitignored: `blender/R8_BRIEF.md`,
`blender/R8_PASS2.md`, `cast/personalities.json`).
