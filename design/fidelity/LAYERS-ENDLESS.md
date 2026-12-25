# The 23 other Endless layers

Read LAYERS.md first; this is what differs for a layer that only Endless has, with `browser` done as the example (`props3t/browser.js`, `browser.play.js`, `browser.phone.js`). Work in `.lavish/fidelity`. Below, `L` is your layer, `O=tools/props/work/L`, and `slot` is `tools/props/slot.sh node`.

## What is already settled

- **Who turns up.** `props3t/critters/endless.json` names for all 24 whose critters come and which of the game's own live there; the manifest holds the lists. The rule: a layer has the critters that live there or are filed there too; one with fewer than seven is joined by its nearest neighbour of the same kind. `me-minix-user` has six and no neighbour. Do not edit these two files: change the rule in `props3t/critters/manifest.py`, and run it with `--dry` first, because without it it writes for every layer.
- **Seats.** The build joins `PROP_SEATS` to an Endless layer by itself, so step 6b of LAYERS.md does not apply.
- **Props that critters bring.** A critter marked as a prop, or half of a settled pair, is built with `P3C.asProp` in `L.play.js` (`browser.play.js`, last lines), and must be added to the seats' `only` there.

## Commands, in order

```
python3 tools/props/start.py L                                    # 15 to 30 s; writes the stub, lists critters, pairs and the finder's places
python3 -I build.py --props3t --only L --out /tmp-of-yours/p.html # the page with the props alone
slot tools/props/sheet.mjs /tmp-of-yours/p.html $O/sheet.png L 1  # every prop from seven sides -> sheet-L.png. Look for clipping, faces, gaps
python3 -I build.py --props3t --only L --play --out layer-L.html  # after every edit
slot tools/props/days.mjs L $O/days.png 1,2,3,4,5,6,7,8 2         # the days at second 2; critter keys instead of days show them alone
slot tools/props/play.mjs layer-L.html $O/solo solo               # everything alone, four moments each
slot tools/props/play.mjs layer-L.html $O/pair pair <critter>     # a pair, asleep to awake and back. Name the critters: without a list it fails
python3 tools/props/check.py L                                    # 1 min
python3 tools/props/check.py L --full --fresh                     # 2 to 3 min, before you report
slot tools/props/playframe.mjs layer-L.html $O/frame <pair,critter,prop>
slot phone/try.mjs L $O/phone.png - 1,2,3,4,5,6,7,8 2 1           # the phone shot, with guides; the last 1 off for the sheet
slot phone/check.mjs L 1 60                                       # the phone's overlaps, 15 s
```

To compare phone cameras, give `try.mjs` a file instead of `-`: `[{cam: {...}}, ...].map((v) => ({ ...P3PHONE.views['L'], ...v }))`.

## What took the time

1. **Places.** The finder's places are too far off in a deep scene: a pigeon there is as tall as a stall. Browser's six were set by eye with `px`: two on each side at picture height 132, one nearer on each side at 165, 28 to 33 px tall, none in the cursor's lane (x 128 to 172).
2. **Heaps.** Three rows need three depths: props at the back, walkers in front of them, critters in front of those. Five props in a row was too many with six critters; four read well. A prop's `scale` belongs in its seat (0.8 to 0.9 in the mix, full size alone).
3. **Colour.** Daylight scenes lift every colour a lot, so a colour that looks right on the sheet is loud in the room. Start darker and greyer than you think, `fill` 0.08 to 0.14. `M('name')` works only when the name is both a ramp and a palette band of the scene: see `furnish` at the top of `browser.js` for giving a prop the missing ones.
4. **Faces by accident.** Dolls with pale ovals and a cookie with four chips both read as faces. Look at props alone at game size, not only on the sheet.
5. **The phone.** Move the eye little, keep it over the scene's own floor, and set the lens so that the whole name fits. A camera far from the approved one shows backs and edges that were never finished (Browser: the end of the paving, the tower's snow cap). Then set props at y 172, critters at 222 and 274, the walkers' lane between.

6. **From linker, kernel-entry and kernel-vfs.** `grade.js` says which version of a scene is the settled one: read that, not another. Raised planks, ledges and puddle rims need a spot with its own `floor`. The game's own critters often need their route moved (and `takes`), leaving four other spots. Parts of the scene that swing (a barrier) can cut through a prop without the check seeing it. Never two broad props side by side. A critter on a far ledge gets too small to read: prefer the near floor. On the phone keep the yaw and shift `vx`/`vy`; raise the eye if a track fills the foreground. Pipe `phone/check.mjs` through `tail`.

7. **From internet, bytecode and jit.** A prop silently stays away on days a critter's outline touches it: `slot tools/props/count.mjs L` counts each over 200 days; every prop should turn up on 25 or more. `slot tools/props/ground.mjs L out.png` draws the floor's own coordinates over the scene: do that first, it saves the most time. A critter that `takes` two places can leave too few, and then `days.mjs` fails while the old picture stays: look at its date. Some scenes pass only critter colours: wrap `P3.furnish` as `bytecode.js` does. Pose props once at build, or the sheet measures them wrong.

8. **From kernel-arch, bus-fabric and vmm.** A prop's hue comes from its ramp, not from the colour you give it. Draw `days.png` again after the full check: clashes re-deal the days. A clash that covers under 25 % isn't caught, so look at neighbours. See whether the scene's group is offset from its camera (vmm's is, and critters land wrong: `vmm.play.js` shows the way round). Run `phone/try.mjs` early: `check.mjs` never paints, so it misses errors of the grade ("no materials for its grade": tell the coordinator, a shared fix is on its way). Two round holes side by side read as eyes.

9. **From ept, smram and me-minix-user.** The game's own critter may take only one of the six spots; two crash the deal. `mkdir -p tools/props/work/L` before `ground.mjs`. Critters are deeper than props: on a shallow floor put the props there and the critters on open surfaces, or give the spot a `room` depth. After a change of the phone's lens, see that the title still reads. Bright brass burns out in a dark scene: start with fills near 0.17.

10. **From kernel-mm, kernel-sched and kernel-block.** On a surface you add with `dress`, place with `at`, not `px` (that lands on the scene behind). `dress` shows on the phone too. Write six rough spots before the first `days.mjs`. Open a page several times: some faults come and go. `kernel-block.play.js` carries a marked guard for critters drawn up to three times too large when a scene rebuilds its world: copy it if you see that.

11. **From rtl, cmos and litho.** Where the shot looks straight down, lean everybody toward the eye (`rtl.play.js`). Work a ledge's depth out from the camera; the scene's own z may be offset. Ledges are good seats for low props. A critter floating before a post or a screen reads as its face. Beside a strong light seat only dark or open props. Give a long prop one seat, or it runs into its neighbours.

12. **From me-minix-kern, microcode, uarch, bandgap and landauer.** Write all six spots first, as plain numbers. A spot given with `at` also needs `room`, and both are in the world's axes. The kit's `M` draws nothing see-through. A prop faces the eye with yaw = -atan2(x - eyeX, z - eyeZ). Where there is no floor, hang the props. Keep the approved phone zoom, or the name loses strokes. Add your text to `accepted.json` by inserting it, never by writing the whole file out again.

## What to skip

- `readers.py`: only after the owner has approved the layer.
- New critters, and any change to `play.js`, `props3t-critters.js`, `props3t-kit.js`, `props3t-fx.js` or `three/`: ask the coordinator.
- `phone/sheet.py`: it knows six daily rooms only. `phone.js` needs no entry: the build takes `props3t/L.phone.js`.
- The finder's rounds, unless a walker needs one; two straight lanes were enough.
- A second look at the ten daily layers, if you wrote only your own files.

## Your files

`props3t/L.js`, `L.play.js`, `L.phone.js`, `layer-L.html`, your own part of `tools/props/accepted.json` (read it again just before you write), `tools/props/work/L/`. `layers.html` is rebuilt by every build: two agents building at once can drop a tab, so the coordinator builds one layer again at the end.

## Critters added 2026-12-25

The owner said yes to all sixteen from `ideas/night/`; they stand in SMRAM, silicon lattice, MINIX 3 userspace, microcode, logic gates, Bytecode, JIT
compiler and Dynamic linker. Cafe babe's steam letters were too thin to read in the room, so they are larger and in two rows, CAFE over BABE (owner: yes).
