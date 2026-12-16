# Round 10: real textures from the internet, where they help

The owner (verbatim): "are you able to fetch textures from the internet? try that out and revise textures as you see
relevant. no need to replace everything or add new display modes."

So: fetch real, freely licensed textures and use them where a photographed surface reads better than the procedural
one. Keep what already works. Don't add display modes or new shading options.

## Sources

Use only **CC0** libraries:

- ambientCG. Its API is `https://ambientcg.com/api/v2/full_json?type=Material&q=<word>&include=downloadData`, and
  each asset has zips by resolution: take `1K-JPG`, or `2K-JPG` only for a large surface.
- Poly Haven. Its API is `https://api.polyhaven.com/assets?t=textures` and `https://api.polyhaven.com/files/<id>`.
  Take 1k or 2k jpg.

Download into `refs/textures/<library>-<asset>/` (shared folder; skip a download if the folder already exists).
Append one line per asset to `refs/textures/manifest.jsonl`:
`{"id", "library", "url" (the asset page), "license": "CC0", "used_by": "<your id>", "maps": [...], "why"}`.
Don't send anything about the user or project in requests; plain GETs only.

## How to use them

- Treat a texture as material, not as a decal. Tile it at the real-world scale of the surface (fibre, weave, grain,
  brick and rust at their true size for a 1.5–2.4 m character or a room). Mix it with the language's own colours, via
  a palette ink, a vertex colour or a multiply, so palettes still recolour it. Use its normal and roughness maps where
  they add form, at modest strength.
- **Character languages:** the screen-print surface stays flat inks. A photo texture goes under or into the inks: the
  paper the print sits on (fibre, tooth, washi), the fabric of the cloth pieces, the knit. It must not turn them into
  photoreal objects.
- **Sets:** large surfaces such as rock, ash, brick, iron, rust, wet planks and crystal. Re-bake after texturing. The
  viewer shows the bake unlit, so the texture shows through as baked albedo.
- **Budgets:**
  - Each character GLB may grow by at most 1.5 MB, each `set.opt.glb` must stay ≤ 6 MB, and textures are ≤ 2048 px.
  - **RAM:** launch every Blender only through `/private/tmp/claude-501/s/565673579107/scratchpad/locks/blender1.sh`
    (it lets one Blender run at a time across agents). Keep a run under about 3 GB: 4 threads, ≤32 samples,
    `orphans_purge` between steps, and rebuild only what you change. The owner's 16 GB machine froze earlier.
- **Check:** read every close-up or shot you change with the Read tool, beside the texture review's criteria in
  `blender/R8_PASS2.md` (scale, strength, fit, coverage, artefacts). After a set re-export, run
  `python3 blender/glb_colors.py env/<id>/set.glb` (vertex colours) or open the exported baseColor image (textures) to
  confirm the file carries the new bake.
- The existing checker for your work (`check_r8.py <id>` or `check_env.py <id>`) must still print ok.

## Report back (short)

The textures you used (asset ids, and where each went), what you left procedural and why, before and after in one
line per surface, file sizes, and the checker's output.
