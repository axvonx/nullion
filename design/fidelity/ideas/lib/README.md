# Sketch kit
Your folder is `ideas/<you>/`. `sketches.js` holds your models; `ideas/a0/sketches.js` is the worked example (read it whole).

    import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
    sketch('<creature>-<layer id>', make, half, cy, flat, secs);   // one per layer the creature lives in

`make()` returns `{ G, tick(u) }`; u runs 0 to 1 round the loop and must join up at the ends. The creature faces +x, y is up, the floor is y 0.
`half` = half the picture's height in model units, `cy` = the height looked at, `flat` = 1 for a thing on a wall, `secs` = the loop's length in seconds (default 4). `S(a, b, v)` = smooth step.
`ball(parent, colour, r, x, y, z, sx, sy, sz)`, `bx(parent, colour, w, h, d, x, y, z)`, `rod(parent, colour, from, to, r, r2)`, `tube(parent, colour, points, r)`.

Render (from F): `tools/props/slot.sh node ideas/lib/shoot.mjs <you> [id,id]`, then LOOK at `ideas/<you>/sheet.png` (the motion) and `turns.png` (all round; `-part` names when you render four or fewer).
It must print `ok`.
