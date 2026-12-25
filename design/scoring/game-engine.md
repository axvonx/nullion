# Scoring: game-engine (Name a game engine)

368 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 12 (3%) | 13 | 0 |
| leak | 34 (9%) | 34 | 0 |
| race | 46 (12%) | 45 | 0 |
| heisenbug | 274 (74%) | 274 | 0 |

Same tier as today: 367/368 (100%).

## Off-by-one (2)

Unity 5.5 [18503c 76528q 2f 0s 56p], Unreal Engine 5.2 [29425c 2334q 2f 0s 0p]

## Null pointer exception (12)

Roblox 3.0* [268376c 2304q 1f 0s 1232p], Godot 2.9 [21858c 2148q 36f 121006s 1227p], CryEngine 2.5 [5860c 36q 0f 0s 16p], RPG Maker 2.4 [8789c 20q 0f 0s 57p], Frostbite 2.4 [9998c 0q 0f 0s 0p], Cocos2d 2.2 [1432c 10174q 1f 19259s 6p], Doom engine 2.2 [3142c 0q 0f 0s 0p], Quake engine 2.0 [5251c 0q 0f 0s 0p], Source 2.0* [11235c 10q 1f 0s 0p], GameMaker 2.0* [7316c 464q 1f 0s 65p], MonoGame 1.8 [2670c 1888q 3f 14682s 105p]^, GDevelop 1.4 [1645c 0q 6f 29475s 7p]^

## Memory leak (34)

PICO-8 1.9 [4236c 32q 1f 0s 166p], Construct 1.9 [901c 114q 0f 0s 1p], Ren'Py 1.9 [4212c 97q 12f 7085s 50p], GoldSrc 1.5 [5738c 0q 0f 0s 41p], Creation Engine 1.4 [6666c 0q 0f 0s 0p], RE Engine 1.4 [14974c 0q 0f 0s 0p], TIC-80 1.4 [898c 0q 9f 6249s 39p], Defold 1.4 [766c 27q 3f 6498s 60p], Babylon.js 1.3 [1068c 473q 0f 0s 34p], LÖVE 1.3 [2300c 667q 30f 9016s 138p], RAGE 1.3 [22125c 1q 1f 0s 0p], RenderWare 1.2 [6506c 0q 0f 0s 15p], Pyxel 1.2 [0c 6q 1f 18746s 13p], Kaboom.js 1.2 [0c 43q 3f 0s 2p], Solar2D 1.1 [290c 3140q 3f 2903s 2p], S&box 1.1 [9699c 0q 0f 0s 50p], Macromedia Director 1.1 [0c 31q 0f 0s 11p], Impact 1.1 [0c 51q 0f 0s 2p], Flixel 1.1 [0c 65q 1f 0s 1p], GB Studio 1.1 [0c 0q 3f 9496s 13p], Panda3D 1.1 [645c 191q 6f 5281s 5p], Ursina 1.1 [0c 257q 0f 0s 0p], jMonkeyEngine 1.0 [333c 262q 0f 0s 3p], HaxeFlixel 1.0 [0c 212q 0f 0s 3p], Decima 1.0 [5367c 0q 0f 0s 0p], M.U.G.E.N 1.0 [7442c 0q 0f 0s 0p], O3DE 1.0 [1663c 0q 3f 9943s 13p], Away3D 0.8 [63c 171q 0f 0s 1p], Gideros 0.7 [0c 42q 0f 0s 1p], Luanti 0.7 [3424c 2q 33f 13914s 88p], OpenMW 0.6 [1798c 0q 26f 6869s 54p], AnKi 3D Engine 0.6 [0c 217q 22f 0s 0p], Mach 0.5 [0c 163q 2f 0s 0p], SPARTAN 0.5 [0c 121q 1f 0s 0p]

## Race condition (46)

Quake II engine 1.5 [1921c 0q 0f 0s 2p], Amazon Lumberyard 1.5 [2381c 0q 0f 0s 3p], PlayCanvas 1.4 [375c 20q 0f 0s 26p], Ebitengine 1.3 [0c 0q 0f 0s 27p], Build engine 1.3 [3417c 5q 0f 0s 0p], Anvil 1.3 [3036c 0q 2f 0s 0p], Twine 1.3 [1707c 0q 23f 0s 0p], Buildbox 1.3 [193c 23q 5f 0s 2p], id Tech 1.2 [4447c 0q 19f 2909s 0p], Stencyl 1.2 [455c 18q 1f 0s 0p], Infinity Engine 1.2 [3143c 0q 0f 0s 0p], SCUMM 1.2 [3107c 0q 0f 0s 0p], Snowdrop 1.1 [2630c 0q 1f 0s 0p], GameSalad 1.1 [111c 16q 0f 0s 0p], Fox Engine 1.0 [4221c 0q 0f 0s 0p], Adventure Game Studio 1.0 [1590c 0q 8f 867s 0p], Urho3D 1.0 [0c 21q 2f 0s 0p], Gamebryo 0.9 [4788c 0q 0f 0s 2p], Torque 3D 0.9 [1808c 8q 0f 0s 0p], GZDoom 0.9 [0c 0q 22f 3127s 25p], Spring 0.9 [0c 0q 7f 4042s 0p], Moai 0.8 [169c 29q 0f 0s 0p], Stingray 0.8 [1594c 2q 1f 0s 3p], Felgo 0.8 [60c 17q 0f 0s 0p], LithTech 0.8 [2464c 0q 0f 0s 3p], PuzzleScript 0.8 [0c 0q 0f 0s 18p], melonJS 0.8 [0c 26q 0f 0s 1p], MT Framework 0.7 [3554c 0q 0f 0s 0p], HaxePunk 0.7 [0c 12q 0f 0s 0p], Cube 2 0.7 [0c 0q 22f 0s 21p], Corange 0.6 [0c 0q 1f 2007s 0p], Z-machine 0.6 [1248c 6q 7f 0s 55p], DragonRuby Game Toolkit 0.6 [0c 8q 0f 0s 22p], StepMania 0.6 [1482c 0q 13f 2133s 13p], Minko 0.6 [0c 27q 0f 0s 0p], V-Play 0.6 [0c 19q 0f 0s 0p], KorGE 0.6 [0c 21q 0f 0s 0p], FXGL 0.6 [0c 11q 0f 0s 2p], Divinity Engine 0.5 [1926c 0q 0f 0s 0p], GrimE 0.5 [0c 0q 34f 0s 0p], Fyrox 0.4 [0c 0q 0f 0s 28p], Citrus Engine 0.4 [0c 18q 0f 0s 0p], Horde3D 0.4 [107c 1q 2f 1595s 3p], Flare3D 0.4 [99c 14q 0f 0s 0p], Katana Engine 0.3 [1553c 0q 0f 0s 0p], Gold Box 0.3 [2255c 0q 0f 0s 0p]

## Heisenbug (274)

REDengine 1.6 [0c 0q 0f 0s 4p], Dunia 1.6 [0c 0q 0f 0s 0p], Drag[en]gine 1.5 [0c 0q 2f 93s 0p], REDengine 3 1.4 [0c 0q 0f 0s 4p], Sim RPG Maker 1.4 [0c 0q 0f 0s 0p], Bevy 1.4 [0c 0q 0f 0s 0p], Cube 1.3 [0c 0q 4f 0s 0p], Unigine 1.3 [753c 0q 0f 0s 8p], IW Engine 1.3 [0c 0q 0f 0s 1p], Blender Game Engine 1.3 [1329c 0q 0f 0s 0p], Torque 1.3 [0c 0q 11f 0s 0p], Bitsy 1.2 [0c 4q 0f 0s 0p], Egret 1.2 [0c 0q 0f 0s 0p], Flame 1.2 [0c 0q 2f 0s 0p], Pixel Game Maker MV 1.2 [267c 0q 0f 0s 0p], ct.js 1.2 [0c 0q 1f 0s 0p], G3N 1.1 [0c 0q 0f 0s 0p], Corgi Engine 1.1 [0c 0q 0f 0s 0p], Ignite 1.1 [691c 0q 0f 0s 0p], Wolfenstein 3D engine 1.1 [0c 0q 1f 0s 0p], Clickteam Fusion 1.1 [0c 0q 0f 0s 1p], ZDoom 1.1 [0c 0q 7f 379s 7p], X-Ray Engine 1.0 [0c 0q 0f 0s 0p], Microsoft MakeCode Arcade 1.0 [0c 0q 0f 0s 4p], Irrlicht Engine 1.0 [782c 0q 0f 0s 16p], Monofoxe 1.0* [0c 0q 0f 0s 0p], GameGuru 1.0 [0c 0q 0f 0s 0p], LayaAir 1.0 [0c 0q 0f 0s 0p], EGO 1.0 [0c 0q 0f 0s 0p], LayaBox 1.0 [107c 0q 0f 0s 0p], Gamestudio 1.0 [0c 0q 0f 0s 0p], Monogatari 0.9 [0c 0q 0f 0s 0p], AppGameKit 0.9 [511c 0q 0f 0s 0p], 4A Engine 0.9 [0c 0q 0f 0s 0p], FWK 0.9 [0c 0q 0f 0s 0p], TyranoBuilder 0.9 [0c 0q 0f 0s 0p], Cube Engine 0.9 [701c 0q 0f 0s 0p], Aurora Engine 0.9 [0c 0q 0f 0s 0p], The Games Factory 0.9 [0c 0q 0f 0s 1p], CopperCube 0.9 [0c 0q 0f 0s 1p], Dark Engine 0.9 [1113c 0q 0f 0s 0p], 3D GameStudio 0.9 [759c 0q 0f 0s 0p], Leadwerks 0.9 [115c 0q 0f 0s 3p], Excalibur.js 0.9 [98c 0q 1f 0s 1p], Flowlab.io 0.9 [0c 0q 0f 0s 0p], Tribes Engine 0.9 [0c 0q 0f 0s 0p], Hork-Source 0.9 [0c 0q 0f 0s 0p], CraftStudio 0.9 [116c 0q 0f 0s 0p], SAGA 0.9 [0c 0q 0f 0s 0p], Wolf RPG Editor 0.8 [0c 0q 0f 0s 1p], HeroEngine 0.8 [722c 0q 0f 0s 1p], Armory3D 0.8 [0c 0q 3f 0s 3p], Flax Engine 0.8 [0c 0q 1f 0s 0p], Avalanche Engine 0.8 [0c 0q 0f 0s 0p], Visual Pinball 0.8 [989c 0q 0f 0s 0p], UbiArt Framework 0.8 [693c 0q 0f 0s 0p], Mini Micro 0.8 [0c 0q 0f 0s 0p], Torque 2D 0.8 [0c 0q 0f 0s 0p], DGDS 0.8 [0c 0q 0f 0s 1p], Virtools 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
