# Round 8, pass 2: more cloth, calmer cloth, textures checked

Same language, same files, same rules as `blender/R8_BRIEF.md`. The owner's words on pass 1:

- "try to add more of the fabric sim than just the cloak for a few variations, it's a little funky and
  static-to-flowy is jarring"
- "please also do texture verification ... so that the textures look fitting and not over or underdone"

## What changed in rig.py (pull these in)

- **Bug fixed:** while a clip's cloth was simulated, the shapes captured for earlier clips were still switched on, so
  every clip after the first started its cloth from a shifted shape. Strips also showed muted clips' keys. Both are
  fixed. **Rebuild every character that has cloth**: its exported morphs for clips 2+ were wrong.
- `Cloth(gust=...)`: wind noise (0 is a steady stream; 1–5 gives gusts that sway and flutter).
  `Cloth(air=...)`: air damping (high for paper and felt, low for silk).
- `Cloth(pin_fade=...)`: with `pin_z`, the pin fades from 1 to 0 over that many metres below `pin_z`, so a skirt held at
  the waist hangs closer near the waist and swings more towards the hem. `pin_fn` may now return a weight from 0 to 1.
- `Cloth(collide_rigid=True)` is the default: cloth now also collides with rigid parts.
- `Rig(colliders={node: bone})`: collision-only bodies that are simulated against and never exported. Example: legs
  inside a robe that is cloth.
- `Rig(carry=[bones])`: bones that carry rigid parts but don't take automatic body weights (props, yarn balls,
  copies).
- `Rig(fill_unweighted=True)`: body vertices that automatic weights miss (scattered cones, studs) copy the weights of
  the nearest weighted vertex instead of failing. So scattered detail can now sit on a bending body.
- Every build now also writes `r8/<id>/<char>-close.png`: front and three-quarter views at rest, rendered in EEVEE
  with the real materials. This is where textures are judged.

## 1. Cloth: more of it, and calmer

The jarring part was one streaming cape on an otherwise rigid figure. Fix both halves:

- **More garments as cloth**, wherever the design wears fabric or something fabric-like: robes and skirts (pinned at
  the waist with `pin_fade`, over a collider for the legs if needed), shawls, sleeves, scarves, hoods' back panels,
  aprons, tassels, ribbons, pennants, ears or tails where the language allows it, and the swatch NaN knits. Aim for at
  least two characters per language with cloth, and more than one cloth piece on the reaper and NaN where it fits.
  Stiff materials (paper, tin, card) still count. Make them stiff cloth (high bending, high `air`) rather than
  rigid, so they move a little and settle.
- **Calmer:** no flag-like streaming unless a clip calls for wind. Idle cloth should mostly hang and breathe: low
  wind, some `gust`, enough `air`. Let the body's own motion (a turn, a cut, a hop) move the cloth, so the cloth
  follows the acting. Then cloth and body read as one thing, not static-plus-flowy.
- Check every cloth clip in the strip for clipping through the body and for crumpling, and fix both.

## 2. Textures: fitting, not over- or underdone

Look at every `<char>-close.png` with the Read tool, beside this language's references. For each textured material,
ask:

- **Scale:** does the pattern's scale suit the character's size? (Knit stitches the size of a hand are wrong.)
- **Strength:** is the normal map and value contrast quiet enough that the form still reads first?
- **Fit:** is it the language's own material: paper fibre, lacquer, felt, tin litho, gouache?
- **Coverage:** would a bare, flat part read better with texture, or a busy part read better without?

Tune it until every material reads as fitting. An independent reviewer will also look at every close-up and send
verdicts back to you. Expect one more short round from that.

## Report back (short)

1. Per character: what is cloth now (piece, fabric, settings in a few words).
2. Texture changes per character, and anything you think still reads over- or underdone.
3. Substitutions and friction, as before.
4. `check_r8.py` output.
