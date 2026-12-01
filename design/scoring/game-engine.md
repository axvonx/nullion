# Scoring: game-engine (Name a game engine)

166 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 12 (7%) | 14 | 0 |
| leak | 29 (17%) | 30 | 0 |
| race | 32 (19%) | 35 | 0 |
| heisenbug | 91 (55%) | 85 | 0 |

Same tier as today: 153/166 (92%).

## Off-by-one (2)

Unity 5.5 [18503c 76528q 2f 0s], Unreal Engine 5.2 [29425c 2334q 2f 0s]

## Null pointer exception (12)

Roblox 3.0* [268376c 2304q 1f 0s], Godot 2.9 [21858c 2148q 36f 121006s], CryEngine 2.5 [5860c 36q 0f 0s], RPG Maker 2.4 [8789c 20q 0f 0s], Frostbite 2.4 [9998c 0q 0f 0s], Cocos2d 2.2 [1432c 10174q 1f 19259s], Doom engine 2.2 [3142c 0q 0f 0s], Quake engine 2.0 [5251c 0q 0f 0s], Source 2.0* [11235c 10q 1f 0s], GameMaker 2.0* [7316c 464q 1f 0s], MonoGame 1.8 [2670c 1888q 3f 14682s]^, GDevelop 1.4 [1645c 0q 6f 29475s]^

## Memory leak (29)

Construct 1.9 [901c 114q 0f 0s], Ren'Py 1.9 [4212c 97q 12f 7085s], GoldSrc 1.5 [5738c 0q 0f 0s], Creation Engine 1.4 [6666c 0q 0f 0s], RE Engine 1.4 [14974c 0q 0f 0s], Defold 1.4 [766c 27q 3f 6498s], Babylon.js 1.3 [1068c 473q 0f 0s], LÖVE 1.3 [2300c 667q 30f 9016s], RAGE 1.3 [22125c 1q 1f 0s], RenderWare 1.2 [6506c 0q 0f 0s], S&box 1.1 [9699c 0q 0f 0s], Macromedia Director 1.1 [0c 31q 0f 0s], Wolfenstein 3D engine 1.1 [17778c 0q 0f 0s], Panda3D 1.1 [645c 191q 6f 5281s], jMonkeyEngine 1.0 [333c 262q 0f 0s], Decima 1.0 [5367c 0q 0f 0s], EGO 1.0 [12149c 0q 0f 0s], M.U.G.E.N 1.0 [7442c 0q 0f 0s], O3DE 1.0 [1663c 0q 3f 9943s], HUGO 0.7 [0c 1327q 0f 0s], Jedi Engine 0.7 [676c 176q 1f 0s], Luanti 0.7 [3424c 0q 33f 13914s], Glacier 0.5 [13484c 0q 0f 0s], Aleph One 0.4 [5524c 0q 14f 828s], Kinetica 0.4 [10816c 15q 0f 0s], Dagor Engine 0.4 [10173c 0q 0f 0s], Cobra 0.3 [9417c 0q 2f 373s], Enforce 0.2 [5761c 0q 0f 0s], Bork3D Game Engine 0.1 [9051c 0q 0f 0s]

## Race condition (32)

Quake II engine 1.5 [1921c 0q 0f 0s], Amazon Lumberyard 1.5 [2381c 0q 0f 0s], PlayCanvas 1.4 [375c 20q 0f 0s], Build engine 1.3 [3417c 5q 0f 0s], Anvil 1.3 [3036c 0q 2f 0s], Twine 1.3 [1707c 0q 23f 0s], Buildbox 1.3 [193c 23q 5f 0s], id Tech 1.2 [4447c 0q 0f 0s], Stencyl 1.2 [455c 18q 1f 0s], Infinity Engine 1.2 [3143c 0q 0f 0s], Solar2D 1.1 [290c 22q 2f 2903s], Snowdrop 1.1 [2630c 0q 1f 0s], GameSalad 1.1 [111c 16q 0f 0s], Fox Engine 1.0 [4221c 0q 0f 0s], Adventure Game Studio 1.0 [1590c 0q 8f 867s], Gamebryo 0.9 [4788c 0q 0f 0s], Torque 3D 0.9 [1808c 8q 0f 0s], Moai 0.8 [169c 29q 0f 0s], Stingray 0.8 [1594c 2q 1f 0s], Felgo 0.8 [60c 17q 0f 0s], LithTech 0.8 [2464c 0q 0f 0s], MT Framework 0.7 [3554c 0q 0f 0s], Jade 0.7 [3690c 0q 3f 0s], Plasma 0.6 [3376c 0q 6f 0s], StepMania 0.6 [1482c 0q 13f 2133s], Sherlock engine 0.5 [2691c 0q 0f 0s], Divinity Engine 0.5 [1926c 0q 0f 0s], GrimE 0.5 [0c 0q 34f 0s], Horde3D 0.4 [107c 1q 2f 1595s], Flare3D 0.4 [99c 14q 0f 0s], Katana Engine 0.3 [1553c 0q 0f 0s], Gold Box 0.3 [2255c 0q 0f 0s]

## Heisenbug (91)

REDengine 1.6 [0c 0q 0f 0s], Dunia 1.6 [0c 0q 0f 0s], Bevy 1.4 [0c 0q 0f 0s], Unigine 1.3 [753c 0q 0f 0s], IW Engine 1.3 [0c 0q 0f 0s], Blender Game Engine 1.3 [1329c 0q 0f 0s], Pixel Game Maker MV 1.2 [267c 0q 0f 0s], Ignite 1.1 [691c 0q 0f 0s], Clickteam Fusion 1.1 [0c 0q 0f 0s], Irrlicht Engine 1.0 [782c 0q 0f 0s], LayaBox 1.0 [107c 0q 0f 0s], AppGameKit 0.9 [511c 0q 0f 0s], 4A Engine 0.9 [0c 0q 0f 0s], Cube Engine 0.9 [701c 0q 0f 0s], Aurora Engine 0.9 [0c 0q 0f 0s], Dark Engine 0.9 [1113c 0q 0f 0s], 3D GameStudio 0.9 [759c 0q 0f 0s], Leadwerks 0.9 [115c 0q 0f 0s], CraftStudio 0.9 [116c 0q 0f 0s], SAGA 0.9 [0c 0q 0f 0s], HeroEngine 0.8 [722c 0q 0f 0s], Visual Pinball 0.8 [989c 0q 0f 0s], UbiArt Framework 0.8 [693c 0q 0f 0s], Virtools 0.8 [0c 0q 0f 0s], DGDS 0.8 [0c 0q 0f 0s], ORX 0.8 [84c 0q 0f 0s], PhyreEngine 0.8 [1392c 0q 0f 0s], Forgelight 0.8 [0c 0q 0f 0s], Chrome Engine 0.8 [0c 0q 0f 0s], Crystal Space 0.7 [204c 0q 3f 0s], DX Studio 0.7 [92c 0q 0f 0s], Serious Engine 0.7 [0c 0q 2f 94s], Luminous Engine 0.7 [1133c 0q 0f 0s], Marmalade 0.7 [310c 0q 1f 0s], mTropolis 0.7 [45c 0q 0f 0s], GOB 0.7 [0c 0q 0f 0s], Crystal Tools 0.7 [702c 0q 0f 0s], Stride 0.7 [379c 0q 3f 0s], Cube 2 Engine 0.7 [0c 0q 0f 0s], Dæmon Engine 0.7 [0c 0q 0f 0s], NScripter 0.6 [1327c 0q 0f 0s], Wintermute Engine 0.6 [523c 0q 0f 0s], C4 Engine 0.6 [304c 0q 0f 0s], Blend4Web 0.6 [118c 0q 0f 0s], SCI 0.6 [0c 0q 0f 0s], AGI 0.6 [709c 0q 0f 0s], Vicious Engine 0.6 [0c 0q 0f 0s], dim3 0.6 [52c 0q 0f 0s], Iron Engine 0.6 [0c 0q 0f 0s], Virtual Theatre 0.5 [135c 0q 0f 0s], Sword2 engine 0.5 [0c 0q 0f 0s], NGI 0.5 [0c 0q 0f 0s], SLUDGE 0.5 [0c 0q 2f 0s], Genie Engine 0.5 [564c 0q 0f 0s], Clausewitz 0.5 [0c 0q 0f 0s], AGOS 0.5 [0c 0q 0f 0s], Stratagus 0.4 [468c 0q 17f 750s], Mohawk 0.4 [0c 0q 1f 0s], HPL1 Engine 0.4 [0c 0q 0f 0s], Platinum Arts Sandbox 0.4 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
