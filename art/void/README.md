# The Void's 3D cast: pipeline record

How these were made, step by step: `docs/void-art-pipeline.md`.

This folder is the record, not the working copy:

- `pipeline/`: a snapshot of the Blender and Python scripts and the agents' briefs
  (`pipeline/R8_BRIEF.md`, `pipeline/R10_WIP_BRIEF.md`, `pipeline/R10_ENV_BRIEF.md` and others).
  `pipeline/r11-descent.src.html` is the motion and post-processing prototype (the cast in the abyss, the island
  transition, living in the set); `pipeline/viewer-checks/` holds its browser checks (see the checks section of the doc).
- `cards/`: the settled cast's `cards/wip/card.json`, `cards/wip/report.json` and `cards/wip/texture-review.md`;
  each set's `cards/env-<id>/card.json` and `cards/env-<id>/refs.json`; and `cards/textures-manifest.jsonl` (the
  CC0 photo textures used).

The runnable working copy, with the models, renders, reference images and textures, is `.lavish/void-achievements/`
(gitignored). The scripts resolve their data relative to that folder, so run them from there as
`blender/<script>`; they do not run from `art/void/`. An edit made there needs copying back here to be kept.
