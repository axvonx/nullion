# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: game engine, engine.

## game-engine

90 candidates; 71 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Build ⚠ counts said npe | 5 | 661 | 4360 | 0.80 | race | judge (override) | race | — |
| Vision ⚠ counts said npe | 0 | 288 | 2098 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| RE Engine | 0 | 647 | 140 | 0.69 | npe | counts | leak | — |
| Enforce ⚠ counts said npe | 1 | 27 | 889 | 0.64 | heisenbug | judge (override) | heisenbug | — |
| Ignite ⚠ counts said npe | 0 | 173 | 59 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Plasma ⚠ counts said leak | 0 | 17 | 46 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| SAGE | 0 | 13 | 32 | 0.39 | leak | counts | race | — |
| S&box | 0 | 11 | 8 | 0.30 | race | counts | race | — |
| EGO | 0 | 1 | 53 | 0.28 | race | counts | heisenbug | — |
| Jade | 0 | 7 | 9 | 0.28 | heisenbug | judge | heisenbug | — |
| Cobra | 0 | 3 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| Roblox | 0 | 1 | 5 | 0.15 | npe | judge | npe | — |
| Glacier | 0 | 4 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Blender Game Engine | 0 | 3 | 1 | 0.14 | race | judge | race | — |
| Sherlock engine | 0 | 0 | 4 | 0.09 | heisenbug | judge | heisenbug | — |
| Jedi | 0 | 0 | 3 | 0.08 | race | judge | race | — |
| Doom engine | 0 | 1 | 0 | 0.05 | npe | judge | npe | — |
| Unigine | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Dark Engine | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Panta Rhei | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Delta3D | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Genie Engine | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Mugen | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Kinetica | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Quake engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GoldSrc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fox Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LithTech ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Divinity Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IW engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Messiah Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Luminous Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Essence Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HeroEngine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chrome Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dagor Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vengeance Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vicious Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gold Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Filmation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pie in the Sky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MT Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Katana Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odyssey Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iron Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enigma Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shark 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silent Storm engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual Pinball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crystal Space ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leadwerks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wolfenstein 3D engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Turbulenz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlayCanvas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LayaBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OHRRPGCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stratagus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jMonkeyEngine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quake II engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Luanti ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RenderWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StepMania ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virtual Theatre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sword2 engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LURE engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stencyl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GDevelop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crystal Tools ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3D GameStudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DX Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C4 Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buildbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CraftStudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameSalad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dim3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DimensioneX Multiplayer Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flare3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blend4Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qfusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ORX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aleph One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thousand Parsec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xconq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pixel Game Maker MV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NScripter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bork3D Game Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PhyreEngine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Solar2D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual3D Game Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UbiArt Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Build (counts said npe, now race), Ignite (counts said npe, now heisenbug), Plasma (counts said leak, now heisenbug), Enforce (counts said npe, now heisenbug), Vision (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: adventure game studio, agi, agos, amazon lumberyard, anvil, bevy, clausewitz, clickteam fusion, cocos2d, construct, creation engine, cryengine, cryo omni3d, decima, defold, dgds, dunia, freescape, frostbite, gamebryo, gamemaker, gob, godot, grime, groovie, hpl1 engine, hugo, id tech, infinity engine, kyra, löve, macromedia director, made, mads, mohawk, monogame, mtropolis, ngi, o3de, panda3d, parallaction, qdengine, rage, redengine, ren'py, rpg maker, saga, sci, scumm, serious engine, sludge, snowdrop, source, stingray, stride, tetraedge, tinsel, torque 3d, twine, unity, unreal engine, wage, wintermute engine, z-vision

## Re-source report

2026-11-30 08:44 UTC, scripts/bank/resource.py (pipeline v1, 4ac4f77+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 64 -> 152 (88 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 53): 34 -> 42 playable. Still missed (no source names them; add by hand if they belong): BigWorld, Flax Engine, Genesis3D, NeoAxis, Nebula Device, Glacier, Infernal Engine, Bitsy, Visual Novel Maker, TADS, ADRIFT.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Video game engines, refs/wikipedia-lists/List_of_game_engines.links.txt; scope Main sources written: List of game engines, Video game engines, scummvm/scummvm/engines.
- Cost: 8 calls, 56,188 tokens in, 72,456 out; 268 s wall (scope 19s, memory 47s, sources 2s, pipeline 154s, names 33s, precision 12s).

### Added, by tier

- **Null pointer exception** (4): Doom engine, Quake engine, PlayCanvas, Roblox
- **Memory leak** (22): Gold Box, GoldSrc, M.U.G.E.N, RenderWare, Crystal Tools, IW Engine, PhyreEngine, Unigine, Buildbox, Fox Engine, Luminous Engine, RE Engine, Build engine, Quake II engine, GDevelop, jMonkeyEngine, Luanti, S&box, EGO, Wolfenstein 3D engine, Jade, SAGE
- **Race condition** (20): 3D GameStudio, Dark Engine, Jedi Engine, LithTech, NScripter, C4 Engine, GameSalad, MT Framework, Stencyl, UbiArt Framework, Crystal Space, Blender Game Engine, Solar2D, Chrome Engine, Dagor Engine, Divinity Engine, DX Studio, Messiah Engine, Essence Engine, StepMania
- **Heisenbug** (42): Virtual Theatre, Flare3D, HeroEngine, Leadwerks, Vision Engine, Pixel Game Maker MV, Stratagus, Bork3D Game Engine, dim3, Thousand Parsec, Delta3D, ORX, Aleph One, Blend4Web, CraftStudio, Vengeance Engine, Vicious Engine, Filmation, Ignite, Pie in the Sky, Katana Engine, Odyssey Engine, Iron Engine, Enigma Engine, Genie Engine, Kinetica, Plasma, Enforce, Cobra, Shark 3D, Silent Storm engine, Panta Rhei, Visual Pinball, Turbulenz, LayaBox, OHRRPGCE, Sherlock engine, Sword2 engine, DimensioneX Multiplayer Engine, Qfusion, Xconq, Visual3D Game Engine

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (18): Virtools, Marmalade, 4A Engine, Felgo, Forgelight, Irrlicht Engine, Dæmon Engine, Horde3D, Moai, AppGameKit, Aurora Engine, Babylon.js, Cube Engine, Cube 2 Engine, Platinum Arts Sandbox, Mugen, Glacier, LURE engine.
- Folded into an existing answer as an alias (1): id Tech 2 -> id Tech.
- Rejected to design/inbox-rejected/game-engine.md: 20.
- Left for you in the Inbox: 2.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-engine.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:10 UTC (Sonnet; precision check 2/4; flagged (stayed in the Inbox): Void Engine (Void Engine is the marketing name of id Tech 5, an engine version of id Tech. Engine versions are out of scope, and the bank already covers id Tech. Race is too deep for a name that gaming enthusiasts know, so the tier is also off.); Disrupt Engine (No source line names it and I cannot confirm it exists as a game engine, so I judge it unsure. Its tier cannot be validated.))

- Accepted into their suggested tiers as (auto), no source names them (2): Spring, Kirikiri.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-engine.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).
