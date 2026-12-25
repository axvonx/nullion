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

### 2026-12-07 02:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (115): Sim RPG Maker, Future Pinball, Ambient, Amethyst, AnKi 3D Engine, Ardor3D, Armory3D, Away3D, Cafu Engine, Castle Game Engine, Ceramic, Chrome Engine 6, CopperCube, CopperLicht, Corange, Corgi Engine, ct.js, Cube, Cube 2, Dagon, Drag[en]gine, Duality, Egret, Engo, Evergine, Excalibur.js, FIFE, FXGL, Flame, FlatRedBall, Flax Engine, Flixel, FreeSpace Open, Fyrox, G3N, GB Studio, Galacean, GameGuru, Gamestudio, GateEngine, Gideros, Halley, HaxeFlixel, HaxePunk, Hazel, Heaps, Hilo3D, Impact, Insomniac Engine, Kaboom.js, KlayGE, KorGE, LayaAir, Lina Engine, LiteScene.js, LittleJS, LumixEngine, Lumos Engine, Luxe, Mach Engine, Magnum, Minko, Moai SDK, Monofoxe, MxEngine, Nau Engine, Nazara Engine, Nebula Device, NeoAxis, Northlight Engine, Nu Game Engine, Nuake, Oasis Engine, OpenMW, Oryol, Ouzel, Polycode, Pyrogenesis, REDengine 3, RavEngine, Razix Engine, Rootex, Skylicht Engine, Spartan Engine, TIC-80, Torque, Tribes Engine, Turso3D, UPBGE, UntoldEngine, Urho3D, V-Play, VRAGE, Visionaire Studio, Warscape Engine, Wicked Engine, WorldForge, ezEngine, melonJS, microStudio, nCine, ZDoom, Citrus Engine, QICI Engine, Superpowers, Crown Engine, Doriax, Hork-Source, Imagine Engine, Infinite Reality Engine, Parin, RPG in a Box, Retro Engine, Vicarious Visions Alchemy, ÖbEngine.
- Folded into an existing answer as an alias (3): AnvilNext 2.0 -> Anvil, Luminous Studio -> Luminous Engine, id Tech 6 / id Tech 7 -> id Tech.
- Rejected to design/inbox-rejected/game-engine.md: 18.
- Left for you in the Inbox: 51 (51 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:08 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): Mach (Listed on awesome-game-engine-dev as a Zig game engine (Mach engine), so it is a real engine, but the bare name is ambiguous with the Mach kernel; the list evidence supports it exists.))

- Accepted into their suggested tiers as (auto), no source names them (4): Disrupt Engine, Ebitengine, SPARTAN, 🔒 Enigma.
- Folded into an existing answer as an alias (1): id Tech 1 -> id Tech.
- Rejected to design/inbox-rejected/game-engine.md: 21.
- Left for you in the Inbox: 25 (24 unsure, 0 titles to name, 1 clash with a tiered name).

### 2026-12-07 13:24 UTC (Sonnet; precision check 8/10, second sample 7/9; flagged (stayed in the Inbox): Pyxel (Pyxel is a retro game engine for Python per its own description, listed on awesome-game-engines; but it is a Python library/framework akin to Pygame, which the scope excludes. Marked false cautiously.); IW 7.0 (IW 7.0 is a version of the IW engine (Infinity Ward), so it is an engine version, which is out of scope; the base entry would be IW engine.); 🎉 OSRE (Source line includes an emoji marker; the engine is OSRE (Open Source Render Engine), and the decorated form is a variant, not a clean name.); ⭐ FWK (Source line includes an emoji marker; the engine is FWK, and the starred form is a spelling variant with decoration, not a clean name.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): ioquake3 -> id Tech.
- Rejected to design/inbox-rejected/game-engine.md: 12.
- Left for you in the Inbox: 39 (39 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 8/10, second sample 8/10; flagged (stayed in the Inbox): Mini Micro (Mini Micro is a MiniScript virtual computer/IDE environment rather than an engine; listed on awesome-game-engines but it is more a fantasy-computer environment.); Pyxel (Pyxel is a retro game engine for Python, listed on awesome-game-engines; named engine, though it is library-like it calls itself a retro game engine, so it counts.); IW 7.0 (IW 7.0 is a version of Infinity Ward's IW engine, so it is an engine version, which is out of scope. The kind is IW Engine.); 🎉 Corange (The emoji is a list decoration, so the entry is a punctuation variant. The real name is Corange (a real engine), which should be entered without the emoji.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Void Engine -> id Tech.
- Rejected to design/inbox-rejected/game-engine.md: 1.
- Left for you in the Inbox: 45 (45 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-09 16:31 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): DOME, Dark Basic, Flowlab.io, G3D Innovation Engine, Jake2, Mach, PICO-8, Pyxel, HypeHype, Mini Micro, Renzora Engine, RoniTech Engine, FWK, OSRE, CHASM, Falling Everything Engine, HARFANG 3D, MOLEK-SYNTEZ, Microsoft MakeCode Arcade, Ursina, Action Game Maker, BennuGD, Episode Engine, Fancade, ParaEngine, XnGine.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/game-engine.md: 1.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:29 UTC (Sonnet; its 17 unsure to Opus, which answered 16; precision check 8/10, second sample 1/1; flagged (stayed in the Inbox): Rebel Fork Framework (Listed on two lists but named a framework; scope excludes libraries and frameworks.); jle (Listed on two lists, but at 3 letters it is an abbreviation of 'Jet Light Engine'-style name; bare lowercase abbreviation is too generic and not a recognised public name.))

- Accepted into their suggested tiers as (auto), no source names them (9): Zero Engine, Lumos, Vectarine, Lumino, Inferno, Mini Pixel, Echo, Limitless Engine, cubacadabra.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-engine.md: 7.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:27 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 5/6; flagged (stayed in the Inbox): Naughty Dog Engine (Generic studio-plus-engine description, not a public name; no official engine name.))

- Accepted into their suggested tiers as (auto), no source names them (5): Avalanche Engine, Foundation Engine, Telltale Tool, TyranoScript, Xash3D.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-engine.md: 3.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:04 UTC (Sonnet; its 17 unsure to Opus, which answered 14; precision check 9/10; flagged (stayed in the Inbox): Quest (Bare 'Quest' is too generic and ambiguous; source lines are Chex Quest and Depression Quest (individual games). The text adventure tool is 'Quest' but the name is a common English word, so it should be left out.))

- Accepted into their suggested tiers as (auto), no source names them (41): Arcade Game Designer, Asura, BGI/Ethornell, Bitsy, Blam Engine, CatSystem2, DarkPlaces, Dragon Engine, EDuke32, Enfusion, Evolution Engine, FTEQW, ForzaTech, GZDoom, Graphic Adventure Creator, Hedgehog Engine, Isogenic Engine, Magma Engine, MegaZeux, Monogatari, NESmaker, Professional Adventure Writer, PuzzleScript, RealLive, Recoil, SiglusEngine, Slipspace Engine, Swarm Engine, TADS, The Games Factory, The Quill, Tiger Engine, Wolf RPG Editor, Wonderland Engine, X-Ray Engine, YU-RIS, DragonRuby Game Toolkit, Flickgame, Pixel Vision 8, Torque 2D, TyranoBuilder.
- Folded into an existing answer as an alias (2): Clickteam Fusion 2.5 -> Clickteam Fusion, Multimedia Fusion 2 -> Clickteam Fusion.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-engine.md: 8.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): DragonRuby -> DragonRuby Game Toolkit, www.flickgame.org -> Flickgame.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/game-engine.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Pipeline report

Generated 2026-12-07 02:28 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/alias-pass.py game-engine` exited 1: game-engine: FAILED: haiku exited 1: CLI error {"subtype": "success", "api_error_status": 429, "terminal_reason": "api_error", "result": "You've hit your 5-hour limit · resets 12am**

Needs a human look:
- scripts/bank/plans/game-engine.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- scripts/bank/obvious-draft/game-engine.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| obvious coverage | PASS | 35/35 obvious answers accepted |
| duplicates | PASS | 0 likely duplicate pairs |
| filter kept | PASS | pass A kept 66, pass B kept 114 of 1179 harvested lines |
| link coverage | PASS | 125/170 answers have an article (1 found now) (74%); score.py looks up the rest itself |
| head recall (re-source: no drop) | PASS | 34/53 -> 42/53 probe answers playable; misses: BigWorld, Flax Engine, Genesis3D, NeoAxis, Nebula Device, Glacier, Infernal Engine, Bitsy, Visual Novel Maker, TADS, ADRIFT |
| precision (added answers) | PASS | 10/10 sampled additions are members |
| answer count | PASS | 286 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 29 | 29 |
| Race condition | 82 | 82 |
| Heisenbug | 159 | 159 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 51.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## game-engine
_Name a game engine_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 102 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 10 |
| aliases | failed | 50 |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
