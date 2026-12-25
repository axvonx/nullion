# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: physics.

## physics-engine

22 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Bullet | 0 | 5 | 26 | 0.80 | npe | counts | off-by-one | — |
| PhysX | 0 | 7 | 18 | 0.80 | npe | counts | off-by-one | — |
| Vortex ⚠ counts said npe | 1 | 11 | 138 | 0.80 | race | judge (override) | race | — |
| Havok | 0 | 0 | 3 | 0.19 | off-by-one | judge | off-by-one | — |
| Project Chrono | 0 | 0 | 3 | 0.19 | race | judge | race | — |
| Open Dynamics Engine | 0 | 0 | 2 | 0.15 | womm | pin | leak | — |
| Simulation Open Framework Architecture | 0 | 0 | 2 | 0.15 | race | judge | race | — |
| Euphoria | 0 | 0 | 2 | 0.15 | race | judge | race | — |
| Box2D | 0 | 0 | 1 | 0.09 | off-by-one | judge | off-by-one | — |
| Jolt Physics | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| AGX Dynamics | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Chipmunk | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Cannon.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Endorphin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Newton Game Dynamics | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Godot Physics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Molecular Matter | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Meqon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phyz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Box3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RealFlow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OE-Cake! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Vortex (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## physics-engine
_Name a physics engine_

Works on my machine:
- [ ] Chipmunk
- [ ] Open Dynamics Engine
- [ ] Endorphin
- [ ] Newton Game Dynamics
- [ ] Godot Physics
- [ ] other: 

Bit Flip:
- [ ] Digital Molecular Matter
- [ ] Meqon
- [ ] Phyz
- [ ] OE-Cake!
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 25 |
| harvest | done | 3 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 10 |
| obvious | done | 16 |
| recall | failed | 133 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## physics-engine
_Name a physics engine_

Works on my machine:
- [ ] Chipmunk
- [ ] Open Dynamics Engine
- [ ] Endorphin
- [ ] Newton Game Dynamics
- [ ] Godot Physics
- [ ] other: 

Bit Flip:
- [ ] Digital Molecular Matter
- [ ] Meqon
- [ ] Phyz
- [ ] OE-Cake!
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 25 |
| harvest | done | 3 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 10 |
| obvious | done | 16 |
| recall | failed | 63 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: OE-Cake! (Unsure this physics engine exists under this name, and no source is in the batch, so per the strict rule it is false. Heisenbug would fit if it is real.).

## physics-engine
_Name a physics engine_

Works on my machine:
- [ ] Chipmunk
- [ ] Open Dynamics Engine
- [ ] Endorphin
- [ ] Newton Game Dynamics
- [ ] Godot Physics
- [ ] other: 

Bit Flip:
- [ ] Digital Molecular Matter
- [ ] Meqon
- [ ] Phyz
- [ ] OE-Cake!
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 25 |
| harvest | done | 3 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 10 |
| obvious | done | 16 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 26 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): DiffTaichi (No source line supports it, so it is kept from memory. It is a differentiable programming language and compiler for writing physics simulators (Hu et al., 2019), not a named engine that steps a simulation under its own name, so it falls outside the In rules. Heisenbug fits a niche research DSL if it were accepted.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:28 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): DiffTaichi (DiffTaichi is a differentiable programming language/framework for physics simulators (a paper and set of simulators built on Taichi), not a standalone engine under its own name; no source lists it. Unsure it counts, so false.))

- Accepted into their suggested tiers as (auto), no source names them (6): AGX Multiphysics, Ipion Virtual Physics, MathEngine, Phun, Siconos, nphysics.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:07 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): DiffTaichi.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:45 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): CryPhysics, SOFA, Cyclone Physics.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 10.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:32 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): MSC Adams.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:47 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 6/8; flagged (stayed in the Inbox): NVIDIA Warp (Warp is a general GPU kernel and simulation framework in Python, not a physics engine under the scope; it has some physics examples but is not itself an engine.); Drake (Drake is a robotics modeling and control toolbox from MIT/TRI with a multibody dynamics simulator, closer to a robot simulator than a standalone physics engine; unsure it fits the scope, and the evidence is only a disambiguation page.))

- Accepted into their suggested tiers as (auto), no source names them (6): Aether.Physics2D, Avian, Nimble Physics, NvCloth, OpenTissue, VPhysics.
- Folded into an existing answer as an alias (3): Box2D.js -> Box2D, MuJoCo MJX -> MuJoCo, Newton -> Newton Game Dynamics.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:15 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 9/10; flagged (stayed in the Inbox): Box2DWeb (Box2DWeb is a JavaScript port of Box2D (Box2DFlash port). Box2D ports have their own names (Planck.js), but this is a plain port name, so it is treated as an alias or binding of Box2D. Not a distinct entry.))

- Accepted into their suggested tiers as (auto), no source names them (31): Drake, NVIDIA Warp, APE, ARCSim, Arcade Physics, Bounce, Box2DFlash, Edyn, Fisix, Goblin Physics, JBox2D, JaxSim, JigLibFlash, JigLibJS, Moby, Motor2, MuJoCo Warp, NVIDIA APEX, NVIDIA Blast, NVIDIA Flow, Phys2D, Physaxe, Rubikon, True Axis, Vega FEM, Velcro Physics, WOW-Engine, bevy_xpbd, gradSim, qu3e, verlet-js.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Fisix Engine -> Fisix.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/physics-engine.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Pipeline report

Generated 2026-12-07 02:28 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned)). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/alias-pass.py physics-engine` exited 1: physics-engine: FAILED: haiku exited 1: CLI error {"subtype": "success", "api_error_status": 429, "terminal_reason": "api_error", "result": "You've hit your 5-hour limit · reset**

Needs a human look:
- scripts/bank/plans/physics-engine.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Digital Molecular Matter; Chipmunk, Open Dynamics Engine, Newton Game Dynamics): the owner vets them
- scripts/bank/obvious-draft/physics-engine.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 21, pass B kept 20 of 306 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 54/57 real probe answers playable (95%); 3 Inbox-only, 0 added to the Inbox; misses: DiffTaichi, RBDL, Pinocchio (design/recall/physics-engine-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 25/62 answers have a verified link (40%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 68 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 8/68 (12%) already score there, e.g. bullet, chipmunk, genesis, rapier, chaos |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 6 | 6 |
| Race condition | 11 | 11 |
| Heisenbug | 41 | 41 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## physics-engine
_Name a physics engine_

Works on my machine:
- [ ] Chipmunk
- [ ] Open Dynamics Engine
- [ ] Endorphin
- [ ] Newton Game Dynamics
- [ ] Godot Physics
- [ ] other: 

Bit Flip:
- [ ] Digital Molecular Matter
- [ ] Meqon
- [ ] Phyz
- [ ] OE-Cake!
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 25 |
| harvest | done | 3 |
| filter | done | 55 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 10 |
| aliases | failed | 1 |
| recall | done | 0 |
| links | pending |  |
| precision | done | 26 |
| search | pending |  |
| report | done | 0 |
