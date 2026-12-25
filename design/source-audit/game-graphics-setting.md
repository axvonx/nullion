# Source audit: game-graphics-setting (Name a graphics setting in a PC game's video options menu (e.g. anti-aliasing, V-Sync))

Status draft, 90 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## display and view options · ~12 in bank · 19 verified missing

Missing: Aspect ratio, Monitor selection, HDR peak brightness, Paper white, Ultrawide support, Graphics API, Graphics adapter, Color space, Safe area, VR render mode, Auto HDR, Vertical FOV, Gamma calibration, Texture compression, Shader cache, Overscan, Colour filter, Letterbox, Interface scale in menu

- ✓ url `https://www.pcgamingwiki.com/wiki/Glossary:Field_of_view_(FOV)`: HTTP 200, 43990 bytes, naming 2 of the missing (Aspect ratio, Vertical FOV): needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.pcgamingwiki.com/wiki/Glossary:High_dynamic_range_(HDR)`: HTTP 200, 60445 bytes, naming 2 of the missing (Paper white, Auto HDR): needs fetching (fetch-references.py) and an extract
- ~ wiki `Category:Display technology`: 700 entries, 6 already in the bank, 694 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 10K resolution, 16K resolution, 1:1 pixel mapping, 2K resolution, 32K resolution, 3D Maze, 3D display, 3D lookup table, 3LCD, 4 Cyano 4' pentylbiphenyl

## lighting and shading techniques · ~18 in bank · 18 verified missing

Missing: Ray traced shadows, Ray traced reflections, Ray traced global illumination, GTAO, VXAO, Contact hardening shadows, Soft shadows, Lumen, Displacement mapping, Planar reflections, Cube map reflections, Screen space global illumination, Dynamic lighting, Specular highlights, Physically based rendering, Shader model, Ambient light, Caustics

- ✓ wiki `Category:Global illumination algorithms`: 23 entries, 8 already in the bank, 15 new, 35% of it already in the tiers. New: Battlefield V, Beam tracing, Cone tracing, Distributed ray tracing, Image based lighting, Light Path Notation, Metropolis light transport, OptiX, Photon mapping, Radiosity
- ✓ wiki `Category:Shading`: 44 entries, 8 already in the bank, 36 new, 18% of it already in the tiers. New: ARB assembly language, Adobe Pixel Bender, Blinn–Phong reflection model, Computer graphics lighting, Deferred shading, Diffuse reflection, Gooch shading, Gouraud shading, HLSL2GLSL, High Level Shader Language
- ✓ wiki `Category:3D rendering`: 84 entries, 15 already in the bank, 69 new, 14% of it already in the tiers; lists 1 of the missing (Displacement mapping). New: ATI TruForm, Alpha mapping, Alternate frame rendering, Back face culling, Beam tracing, Bidirectional reflectance distribution function, Bidirectional scattering distribution function, Bidirectional texture function, Cinematic rendering, Clipmap

## frame pacing and latency · ~8 in bank · 18 verified missing

Missing: Low latency mode, Fast sync, Enhanced sync, Pre-rendered frames, Frame rate cap in menus, Half refresh rate vsync, Double buffering, Frame pacing, Reflex Boost, Intel Xe Low Latency, Unlimited frame rate, Target frame rate, Render thread, Nvidia G-Sync Pulsar, Black frame insertion, Flip model presentation, Frame latency waitable, Tear control

- ~ wiki `Category:Video game development`: 2107 entries, 2 already in the bank, 2105 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: .Gears, 07th Expansion, 1 Up Studio, 1047 Games, 10tons, 11 Bit Studios, 17 Bit, 1C Company, 2, 2015
- ✓ url `https://en.wikipedia.org/wiki/Screen_tearing`: HTTP 200, 97578 bytes, naming 1 of the missing (Double buffering): needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.pcgamingwiki.com/wiki/Glossary:Vertical_sync_(Vsync)`: HTTP 200, 64303 bytes, naming 4 of the missing (Fast sync, Enhanced sync, Double buffering, Frame pacing): needs fetching (fetch-references.py) and an extract

## upscaling and frame generation · ~13 in bank · 17 verified missing

Missing: Fluid motion frames, PSSR, Temporal upscaling, Checkerboard rendering, DLSS Super Resolution, DLSS Quality mode, Upscaling sharpness, Nvidia Image Scaling, Dynamic resolution target fps, Resolution upscaling method, Lossless Scaling, Intel Xe Frame Generation, Nvidia Image Sharpening, Super sampling resolution, Virtual Super Resolution, Dynamic render scale, Resolution scaling mode

- ✗ wiki `Category:Image scaling algorithms`: no such category in the local index
- ~ wiki `Category:Nvidia software`: 15 entries, 1 already in the bank, 14 new, 7% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: CUDA, Gelato, High Level Shader Language, Nemotron, Nouveau, Nvidia CUDA Compiler, Nvidia GameWorks, Nvidia Omniverse, Nvidia Parabricks, Nvidia RTX
- ✓ url `https://en.wikipedia.org/wiki/Deep_Learning_Super_Sampling`: HTTP 200, 399000 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## quality controls · ~13 in bank · 14 verified missing

Missing: Level of detail, Water quality, Terrain quality, Cloud quality, Texture streaming, Shadow cascade count, Shadow distance, Decal quality, Crowd density, Virtual texture, Nanite, Cloth simulation quality, Skin shading quality, Shader quality

- ~ wiki `Category:Video game graphics`: 18 entries, 1 already in the bank, 17 new, 6% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 2, Adaptive tile refresh, Digital 3D, First person, Floating origin, Full motion video, Glossary of computer graphics, HD 2D, Isometric video game graphics, Lightmap
- ✗ url `https://www.pcgamingwiki.com/wiki/Glossary:Video_settings`: HTTPError: HTTP Error 404: Not Found
- ~ wiki `Category:Computer graphics`: 1870 entries, 38 already in the bank, 1832 new, 2% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: .nfo, 15, 1999, 1:1 pixel mapping, 2, 2D computer graphics, 2D plus Delta, 2D to 3D conversion, 2D plus depth, 360 video projection

## post-processing and camera effects · ~16 in bank · 13 verified missing

Missing: Camera shake, Color blind mode, Screen space lens flare, Cinematic bars, Per-object motion blur, Radial blur, Sepia, Screen distortion, Rain effects, Blood effects, Color saturation, Screen space subsurface, Pixelation filter

- ✓ wiki `Category:Image defects`: 42 entries, 7 already in the bank, 35 new, 17% of it already in the tiers. New: Anti Grain Geometry, Astigmatism, Attribute clash, Clipping, Clipping, Colour banding, Colour cast, Coma, Composite artifact colors, Compression artifact
- ~ wiki `Category:Video game graphics`: 18 entries, 1 already in the bank, 17 new, 6% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 2, Adaptive tile refresh, Digital 3D, First person, Floating origin, Full motion video, Glossary of computer graphics, HD 2D, Isometric video game graphics, Lightmap
- ✓ url `https://en.wikipedia.org/wiki/Video_post-processing`: HTTP 200, 102070 bytes, naming 1 of the missing (Sepia): needs fetching (fetch-references.py) and an extract

## anti-aliasing and filtering · ~13 in bank · 11 verified missing

Missing: CSAA, TXAA, CMAA, EQAA, Gamma correct anti-aliasing, Texture filtering quality, Nvidia Image Scaling, Mipmap bias, Temporal anti-aliasing upsampling, SMAA T2x, Edge smoothing

- ✓ wiki `Category:Anti-aliasing algorithms`: 10 entries, 9 already in the bank, 1 new, 90% of it already in the tiers. New: Xiaolin Wu's line algorithm
- ✓ url `https://www.pcgamingwiki.com/wiki/Glossary:Anti-aliasing_(AA)`: HTTP 200, 98686 bytes, naming 4 of the missing (CSAA, TXAA, CMAA, EQAA): needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Texture filtering`: 6 entries, 3 already in the bank, 3 new, 50% of it already in the tiers. New: Mipmap, Nearest neighbor value interpolation, Nearest neighbor interpolation
