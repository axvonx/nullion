# The ways down: card, takes, what landed

Owner, 2026-12-24: "not so much zooming in, but maybe ideas like going underground and whatnot … unwinding 'further' does
have an implication of going down … prototype 3 total layer transitions with a few variants each". The code is
the kit and stage in `descents.js` and one file per arriving room in `ways/`; the list of ways is `src/render/world3d/crossings.ts` and `dive.ts` beside it plays them.

## Settled (owner, 2026-12-24, on the page: "settled")

- Libraries → Userspace: **Down through the floors**. Userspace → Kernel: **Down the shaft, a gate below**. Kernel →
  Drivers: **Down the gear train**. The other six are to be archived.
- The usual fall is smooth enough: the other rooms work the same way (taller rooms, colour-first blend).
- Upright phones use the moved shots in all six rooms.

Done since: the unpicked ways are in `unpicked/`, each room's ways have a file in `ways/`, the phone shots are merged and
used by the trial. Working now (owner, 2026-12-24: "a few more layers of transitions, three picks each, parallelized in
building, and their mobile reframes"): Drivers → Firmware, Firmware → Ring −1, Ring −2 → Ring −3, and the upright shots of
Firmware and the three rings.

## Settled (owner, 2026-12-25)

Into Runtime: off the edge of the square (`ledge`). Libraries: the winding stair (`stair`). Firmware: the pins of a lock (`pins`). Ring −1: the great
rings (`rings`). Ring −2: the wall of clocks (`clocks`). Ring −3: the stopped ice (`ice`). The upright phone shots of the four deep rooms: yes. The other
twelve ways are in `unpicked/2026-12-25/`, cards in `cards/`. The sign in front of Endless: "Not finished".

Endless next (owner, the same morning: "kick off some subagents to work on layer transitions in endless now").

**Endless, picked the same morning:** Browser: down with the parcels (`parcels`). Bytecode: the great loom (`harness`). JIT compiler: the furnace's
throat (`throat`). Dynamic linker: between the closing books (`books`), over the recommended one: "This just adds more variation so it's not all
identical". Unpicked ones in `unpicked/2026-12-25/`. From here on one built way and two sketches a room (`WAYS-ENDLESS-ONE-BRIEF.md`), and every picked
way, the daily's too, gets "texture and polish" (`POLISH-BRIEF.md`), shown all at once when all of it is done. Landauer's room: Whole, with a slider for
how near the hole is: they set nearness 50, and the hole 18 lower on the wide picture and 42 on the phone.

**Polish, state:** the files in `ways/` carry it as it lands (2026-12-25: Drivers, Firmware, the three rings, Runtime, Libraries, Userspace, Kernel, Bytecode and Dynamic linker done; Browser's clouds and the JIT compiler's flames being redone), and the owner said "Good" to all
eleven shown and "we can settle these then". The nine daily ones are packed. System call entry (`water`) and virtual file system (`roots`) are picked too.

**State, 2026-12-25 10:45.** Memory management (`hatch`) and the block layer (`pipes`) are picked as built. Browser's clouds and the JIT
compiler's flames, redone, are "Good" too: every picked way so far is polished. Scheduler (`plates`) and interrupts (`trains`) are
picked as built; the interrupts room itself takes 20-25 ms a picture wide and needs speeding up. PCI Express (`slices`) and
virtual devices (`shadow`) are picked as built; `vmm.js` hides the room's beams through a getter on `visible`, which packing must keep. EPT (`tables`) and SMRAM (`chest`, whose
ropes let go and go up again, as the owner asked) are settled. Microcode (`blocks`) and uarch (`chute`) are
picked as built. So are me-minix-user (`house`), me-minix-kern (`plane`)
and rtl (`pen`). cmos (`hair`) is being revised: the globe is to keep falling and "tunnel" through the ground, like quantum tunnelling, "deliberately with a glitch
effect on the globe so it doesn't look like a no clipping bug". litho (`thread`) and bandgap
(`through`) are picked as built. So are landauer (`tape`)
and application (`window`, in `ways-endless/`, so it is not packed): every Endless room has its way, and only the transistors' globe is still open. Both use shaders of their own
(`userData.idAs`), which packing must keep. The transistors' globe is on its third version: "like a 2d overlay … make it also go *THROUGH* the ground". **`daily-polish` (another session) is merged into master, with the nine
approved ways unchanged, but that session is still changing the kit (the pauses while rooms are built) and then pushes: don't pack or copy before it says that is in.** Then copy from `design/fidelity` into the workshop: `page.js`, `build.py`,
`props3t-{kit,critters,react}.js`, `three/kit.js`, `dive/{finishcheck,begincost,reactshot,safecheck}.mjs`; rebuild, repack (both sides packed `public/world`), then check
every Endless way again: rooms are now built in steps and shadows are kept between pictures, so look at anything that moves a shadow caster, and at `vmm.js`. Before pushing the polished
daily: time every way on a quiet Mac (`live.mjs`), target 18 ms a picture.

**To look at in the re-check:** the silicon lattice room (`litho`) draws day 1 a little differently on some page loads, with no way loaded (`steady.mjs`: steady within a
load, one load of three differed), so `arrive.mjs` can say "2 of 4 differ" there. `bandgap` had slow pictures of 230-280 ms near 3.8 s on the first run after an edit.

**Later:** extend the taller rooms and the usual fall to the other daily rooms, filling floors that run thin below the
frame (Application's brick, Libraries' carpet, Userspace's road, Kernel's floor); measure live speed with `live.mjs`
(on 2026-12-24 one dive ran at 53 and 20 pictures a second with 12 GB locked by the system); the overnight batch.

To start again: `npm run dev -- --port 5199 --strictPort` (and `python3 -m http.server 5198 --bind 127.0.0.1` at the
repository root for `tall`, `way` and `arrive`), then http://localhost:5199/?world=3d. The page is
`.lavish/fidelity/dive.html`; its films, reference pictures and sheets are beside it in `dive/` (not in git).

**Card.** One continuous sink in the arriving room's own 3D scene, colours and pixels, ending on the approved view. The
middle column stays clear for the cursor. Something must pass close by, or it does not feel like falling.

**Order kept, and not.** The gate went references → takes → six thumbnails → build → review. The eight descents were
blocked out in the scene before their board existed, so their "thumbnails" are those first stills; they were then
rebuilt from the board and after an independent review. No game or CG work is on the board.

## Takes and what landed

| Take | Seen in | Rule | Landed |
|---|---|---|---|
| Beds meet in torn lines with a row of flints | Covehithe cliffs (Michael Garlick, CC BY-SA 2.0) | no straight joint between two earths | `seam()`: ground, under, rock |
| Dark timbers cross near the eye | Piranesi, Carceri (public domain) | depth by crossing beams, not by haze | shaft's three beams and chain. First try, almost black and very near, read as holes |
| Weights hang through every storey | Tower clock engraving, signed Ten Eyck (public domain) | the fall has a counter-movement | gear train's two weights and pendulum; the shaft's counterweight |
| Each arbor carries a wheel and a pinion | same | a wheel is never a lone flat disc | gear train |
| The cage is plated below, open above | Homestake mine cage (Pi3.124, CC BY-SA 4.0) | it frames the view and never crosses it | cage: roof, corner posts, folded lattice gates, no floor |
| Sea of cloud, flat below | Mt Rainier above the clouds (Chris Light, CC BY-SA 4.0) | rounded billows, underside lit by the town | sky. First try had spiked ends and read as rock |
| Bolts, wheel and riveted plate | bank vault doors | the door has thickness and moving parts | gate |
| One glow in a dark iron hall | Menzel, The Iron Rolling Mill | the fire lights the edges first | gate's opening seam |

Not landed: roots and strongly coloured soil bands (the rooms' palettes have too few earths).

## Lessons

- A physical sink beats any flat transition: the parallax does the work, and the end is the approved view for free.
- Hiding a roof to look down into a room shows its sky behind; put a dark wall there. A scene background colour breaks the
  kit's per-pixel material pass.
- Whatever travels with the eye must leave without sweeping across the cursor.
- Lines that mean something (veins, ropes) must start and end somewhere.
- Films drawn picture by picture prove the look, not the speed.
- Sheets of 20 moments skip single pictures: a flat slab flashed for 1/30 s as the eye passed Firmware's ceiling and showed
  only by luck. Look at every picture around the moment the eye passes a room's own roof (`way.mjs <room> <way> <out> 0.7 0.8`).
- Check phone shots with the game's own panels over them: the tier list hid the "1" of RING −1.
- A scene that paints on its finished frame (Ring −2's light shafts) paints in the wrong place while its room is still sinking: it asks `SP_LEFT`, the
  rows still to go, and moves its light by them.
- Saving anything under `src/` reloads the game page and ruins a film being taken: pack and edit when nobody is filming.
