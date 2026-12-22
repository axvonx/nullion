# Settled layers

The owner's accepted set pieces: the version each layer opens on and its grade, as queued. The page reads them
from `SETTLED` in `grade.js`; this file is the human-readable record.

| Layer | Version | Grade | Settled |
|---|---|---|---|
| Internet | A3T | Keep colour; water ripple (amplitude 1.8, wavelength 11, speed 1, on materials seaF seaN); vignette (radius 0.55, softness 0.8, strength 0.25) | 2026-12-21 |
| Browser | B3T | Vivid; bloom (threshold 0.55, radius 2, strength 0.2) | 2026-12-21 |
| Application | A3T | Vivid; bloom (threshold 0.55, radius 2, strength 0.6) | 2026-12-21 |
| Bytecode | A3T | Keep colour; grain (amount 0.005, size 1, animated) | 2026-12-21 |
| Runtime | A3T | Keep colour; lens flare (strength 0.5, ghosts 4, source: the brightest light) | 2026-12-21 |
| Libraries | A2 | Warm dusk; bloom (threshold 0.55, radius 2, strength 0.55); grain (amount 0.01, size 1, animated) | 2026-12-21 |
| Kernel | A2 | High contrast; vignette (radius 0.55, softness 0.8, strength 0.5) | 2026-12-21 |

All at pixel size 300×170, colours richer, in-game dim as the game.

## Props and critters: visibility and in-world indicators (settled 2026-12-22)

The props page (`build.py --props3t`): props and critters as three.js objects on seats and routes in the accepted
set pieces (Runtime, Kernel, Ring −1 piloted).

- **Visibility:** the thin outline: a one-pixel dark outline at 0.55, props and critters lifted 0.1, the soft bloom
  (strength 0.95, size 2.6 px, critters at 0.3 of the props'), the set piece's light at 0.74 (`VIS_DEF` in `page.js`).
- **In-world indicators** (`props3t-fx.js`; each drawn in the 3D space, the name the one overlay):

| Moment | The game today | Settled |
|---|---|---|
| Not yet seen | flashing “???” pill | rainbow sheen and a soft spinning rainbow outline |
| Pointed at | corner brackets and a name pill | eight 3D corner brackets, breathing |
| First sighting | flash, shutter brackets, photo, toast | shutter brackets close in and it flashes |
| The snapshot | photo flies to the book | a photo card floats up and away |
| How rare | the toast's colour | a beam of the rarity's colour from its very top; it glows the same colour |
| Known, new to this layer | “· new layer!” toast | its outline blinks twice, grey-white |
| Already seen | red wobbling “Already seen” | shakes its head, red outline |
| Now and then, a hint | bobbing “???” | rainbow sweep left to right, then a small glowing glint at its right |
| Its name, once seen | grey hover pill | translucent pill above it in the game's 8px Silkscreen (the one overlay) |
| A prop makes a sound | orange spark | its sound type's icon (SFX lab round 11) in 3D cubes, rising |
| Critter chirps | yellow pip | two sound rings rise off it |
| Critter lands | two dust specks | drops in, dust puff of cubes |
| Critter leaves | “GC'd!” tag | breaks into cubes flying out, then returns |

The round 11 sound-icon picks were never recorded; each sound type shows round 11's recommended icon.
