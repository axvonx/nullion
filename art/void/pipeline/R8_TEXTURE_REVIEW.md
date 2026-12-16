# Texture review: one design language

You review textures. You do not build anything. Paths are relative to `/Users/axvon/nullion/.lavish/void-achievements/`.

The owner asked for "texture verification ... so that the textures look fitting and not over or underdone". The
builder of this language has already tuned its own textures; you are the independent second look.

## Read

- `r8/<id>/card.json`: the language (name, line, shading, palettes, each character's design). The language's
  references are listed in `r6/<id>/card.json` (`refs`, image files under `refs/`) and, for paper, `refs/paper/`. Look
  at the reference images with the Read tool.
- `r8/<id>/<char>-close.png` for reaper, nan, bot and cow: front and three-quarter at rest, rendered in EEVEE with
  the real materials. Read each one. Zoom in if you need to: crop the image with Python and PIL to a file in
  `/private/tmp/claude-501/s/565673579107/scratchpad/review-<id>/`, then Read the crop.
- `blender/lang_<id>_r8.py` and its helper files, only to name which material or call a verdict is about.

## Judge each textured surface (and each bare surface that should have one)

- **Scale:** does the pattern's scale suit the character's size and the material? (stitch, fibre, grain, rivets)
- **Strength:** is the normal relief and value contrast quiet enough that silhouette and form read first?
- **Fit:** is it this language's own material, true to its references?
- **Coverage:** is a bare part flat where it would read better with texture, or a busy part busy where it would
  read better without?
- **Artefacts:** stair-stepping, seams, stretching, moiré, tiling repeats.

## Write

`r8/<id>/texture-review.md`. One section per character, then one line per surface:

`- <surface>: fitting | overdone | underdone | artefact. <what you see, in one clause>. Fix: <a concrete change,
e.g. "normal 3 -> 1.5", "stitch half the size", "drop the texture on the face">`

End with the three most important fixes across the language, in order. Be specific and brief. Mark every judgement as
what you saw. Don't invent problems: "fitting" is a good and common answer.

Your final message is the file's three most important fixes plus a one-line overall verdict.
