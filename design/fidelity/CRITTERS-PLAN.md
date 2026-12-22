# Critters batch: the plan (greenlit 2026-12-22)

The game's critters in 3D for every set-piece layer on the props page (`build.py --props3t`), 11 agents on Sonnet 5.6
(`subagent_type: sonnet56`, defined in `.claude/agents/sonnet56.md`; it reported itself as claude-sonnet-5-6). Each
agent gets `BRIEF-CRITTERS.md` whole, then its own lines below.

## The owner's answers (2026-12-22, all the recommendations)
1. Libraries: extend the kit with a bridge into its own engine (agent 11).
2. Colours: each scene gets a small `critter` band so critters keep the game's sprite colours; redo Runtime's and
   Kernel's pilot critters to match (coordinator, after the batch).
3. Rare alternate species: their own species, `rare: 3`, always viewable alone.
4. Model: Sonnet 5.6.
5. All agents at once (Chrome capped at 4 shared slots by `slot.sh`).
6. Props for the other 30 layers: a separate batch after this one.

## Who does what (work folder: tools/props/work/a<N>/)
| Agent | Layers (accepted version) | Species | Notes |
|---|---|---|---|
| 1 | internet (y3t), browser (y3t) | RFC 1149 Carrier + alt drone; Floating Div (tab-bug) | |
| 2 | application (z4-3t), bytecode (y3t) | Sky Sprite + alt butterfly; Gilded Nodelet + alt opcode byte | |
| 3 | jit (y3t), linker (z6-3t) | Cinder Dart; Bind-Time Beetle + alt brass plug | |
| 4 | userspace (a3t), kernel-arch (z5-3t), landauer (z4-3t) | Horned Daemon; Spurious Bug; Maxwell Demon | |
| 5 | kernel-entry (z3t), kernel-vfs (z4-3t), kernel-block (z4-3t) | Syscall Clerk + alt padlock | one species file, three layers |
| 6 | kernel-mm (z3t), kernel-sched (z3t), drivers (z5-3t) | Thread-Bot (Kernel's pilot); Bus-Beetle | may move the Thread-Bot build from `props3t/kernel.critters.js` into `props3t/species/` (Kernel must look the same: sheet before/after) and the beetle from `props3t/ring-1.critters.js` likewise |
| 7 | bus-fabric (d3t), firmware (a3t), vmm (z4-3t) | Bus Flit; Sentinel Drone; VMM Mimic | the sentinel from `props3t/ring-1.critters.js` into `props3t/species/`, as agent 6 with the beetle (agree via the coordinator: agent 6 owns the beetle, agent 7 the sentinel) |
| 8 | ept (z5-3t), ring-2 (a3t), smram (z3t), ring-3 (z6-3t) | Twin-Pane Strider; Frozen Ghost; Vault Core; Bit-Mote | |
| 9 | me-minix-user (z5-3t), me-minix-kern (z6-3t), microcode (z4-3t), uarch (z6-3t) | Ring-Three Daemon; Fixed-Size Mite; Micro-Op | Micro-Op in one species file |
| 10 | rtl (z3t), cmos (z3t), litho (z5-3t), bandgap (y3t) | Gate Scuttler; Stray Electron + alt electron-hole pair; Killer Defect; Tunnel Drifter | |
| 11 | libraries (y) | Bookworm Blob | the bridge: its own section of the brief |

Already done (the pilot): Runtime (Heap Hopper), Kernel (Thread-Bot), Ring −1 (Mirror-Wisp; the Drivers beetle and
Firmware sentinel as visitors). Not in this batch: the Kabin's Cabin Sprite and the Slab Spa's Bubble Slime (layers not
among the 34), and props for the 30 layers without them.

## Done when
The full props page (`python3 -I build.py --props3t`) builds with all 34 layers, the smoke check
(`tools/props/slot.sh node tools/props/smoke.mjs <page> <outdir>`) prints `"errors":[]`, and a script over the page shows
every layer with at least one critter in `P3.boxes[layer]` (critter: true) on day 1 and each species renders alone
(including every rare one); and the coordinator has viewed every species' contact sheet with no clipping. Report against
this: met, not met, or not measured.

## After the batch (coordinator)
1. Read each report; view every contact sheet and a view per layer; send back what fails (SendMessage to that agent).
2. Retrofit Runtime's and Kernel's critters to the critter band (answer 2).
3. Full build, smoke, the done-when script; then present on a Lavish page: every layer's critters, the indicator bar.
4. Refresh the `design/fidelity/` snapshot (explicit-path commit, not pushed).

## State of the shared code before launch (all in .lavish/fidelity, gitignored; snapshot in design/fidelity)
- `build.py --props3t` takes layers with props, critters or both; loads `props3t/species/*.js` first.
- `props3t-kit.js`: `rare: n` on roam defs; `P3.after` hooks; critters as `mount: 'roam'` with routes.
- `props3t-fx.js`: the settled in-world indicators (SETTLED.md end); `three/kit.js` flags indicator pixels (+32 in the id
  pass; bands are now < 32, palettes allow 32).
- Check tools in `tools/props/` (README.md there): pp.sh, sheet.mjs, smoke.mjs, fxsheet.mjs, ppeek(-sel).mjs, errs.mjs, slot.sh.
