# Scoring: game-graphics-setting (Name a graphics setting in a PC game's video options menu (e.g. anti-aliasing, V-Sync))

142 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (6%) | 6 | 0 |
| npe | 44 (31%) | 17 | 0 |
| leak | 6 (4%) | 37 | 0 |
| race | 5 (4%) | 39 | 0 |
| heisenbug | 79 (56%) | 43 | 0 |

Same tier as today: 61/142 (43%).

## Off-by-one (8)

motion blur 6.0* [1191c 56q 1f 0s 0p], fullscreen 6.0* [0c 3867q 0f 0s 0p], anti-aliasing 5.1 [3245c 1072q 0f 0s 0p], ray tracing 5.0* [7962c 1071q 0f 0s 0p], brightness 5.0* [0c 144q 1f 0s 0p], texture quality 4.9 [0c 5894q 0f 0s 0p], V-Sync 4.8 [0c 155q 1f 0s 0p], shadow quality 4.6 [0c 2055q 0f 0s 0p]

## Null pointer exception (44)

field of view 4.1 [0c 61q 0f 0s 0p], draw distance 4.1 [0c 0q 0f 0s 0p], windowed mode 4.0* [0c 55q 0f 0s 0p], borderless windowed 4.0* [0c 0q 0f 0s 0p], fps limit 4.0* [0c 0q 0f 0s 0p], DLSS 4.0* [0c 0q 1f 1769s 0p], graphics preset 4.0* [0c 0q 1f 0s 0p], HDR 4.0* [0c 0q 0f 0s 0p], refresh rate 4.0* [0c 141q 0f 0s 0p], MSAA 3.5 [1834c 146q 0f 0s 0p], render scale 3.4 [0c 0q 0f 0s 0p], adaptive sync 3.2 [0c 7q 1f 0s 0p], FSR 3.2 [0c 0q 0f 0s 0p], Display mode 3.0* [0c 19q 0f 0s 0p], Level of detail 3.0* [0c 88q 0f 0s 0p], effects quality 3.0* [0c 0q 0f 0s 0p], lighting quality 3.0* [0c 0q 0f 0s 0p], Shadow distance 3.0* [0c 0q 0f 0s 0p], Aspect ratio 3.0* [0c 1288q 0f 0s 0p], ambient occlusion 3.0 [2986c 0q 0f 0s 0p], Shader quality 2.9 [0c 0q 0f 0s 0p], particle quality 2.9 [0c 789q 0f 0s 0p], Ray traced reflections 2.9 [0c 0q 0f 0s 0p], FXAA 2.8 [1225c 12q 0f 0s 0p], Ray traced shadows 2.8 [0c 0q 0f 0s 0p], TAA 2.8 [1895c 0q 0f 0s 0p], anisotropic filtering 2.8 [2479c 0q 0f 0s 0p], upscaling 2.8 [0c 0q 3f 4s 0p], model detail 2.7 [0c 0q 0f 0s 0p], Post-processing quality 2.7 [0c 342q 0f 0s 0p], depth of field 2.6 [4174c 4741q 0f 0s 0p], dynamic resolution scaling 2.5 [0c 0q 0f 0s 0p], SSAO 2.4 [0c 63q 0f 0s 0p], frame generation 2.4 [0c 0q 0f 0s 0p], gamma 2.3 [0c 0q 2f 0s 0p], bloom 2.3 [0c 0q 28f 0s 0p], Terrain quality 2.2 [0c 0q 0f 0s 0p], XeSS 2.2 [0c 0q 0f 0s 0p], PhysX 2.2 [0c 131q 3f 0s 0p], Colorblind mode 2.2 [0c 0q 0f 0s 0p], foliage density 2.0 [0c 0q 0f 0s 0p], path tracing 2.0 [2797c 0q 0f 0s 0p], Soft shadows 2.0* [0c 0q 0f 0s 0p], Dynamic lighting 2.0* [0c 0q 0f 0s 0p]

## Memory leak (6)

Graphics adapter 1.9 [0c 5345q 0f 0s 0p], Double buffering 1.8 [0c 164q 0f 0s 0p], tessellation 1.8 [11478c 0q 0f 0s 0p], chromatic aberration 1.5 [6959c 0q 2f 0s 0p], bump mapping 1.5 [0c 62q 0f 0s 0p], dithering 1.0 [0c 98q 0f 0s 0p]

## Race condition (5)

SSAA 1.9 [1663c 0q 0f 0s 0p], lens flare 1.5 [2232c 0q 0f 0s 0p], stereoscopic 3D 1.3 [0c 13q 0f 0s 0p], lens distortion 1.1 [2583c 0q 0f 0s 0p], vignette 1.1 [1813c 0q 0f 0s 0p]

## Heisenbug (79)

screen space reflections 2.0 [0c 0q 0f 0s 0p], god rays 1.9 [0c 0q 0f 0s 0p], Multithreaded rendering 1.9 [0c 0q 0f 0s 0p], contrast 1.9 [0c 0q 4f 0s 0p], cel shading 1.9 [0c 0q 0f 0s 0p], reflection quality 1.9 [0c 0q 0f 0s 0p], Temporal upscaling 1.9 [0c 0q 0f 0s 0p], Crowd density 1.9 [0c 0q 0f 0s 0p], volumetric lighting 1.9 [0c 0q 0f 0s 0p], HBAO+ 1.9 [0c 0q 0f 0s 0p], Texture streaming 1.8 [0c 0q 0f 0s 0p], global illumination 1.8 [1223c 0q 0f 0s 0p], volumetric fog 1.8 [0c 0q 0f 0s 0p], sharpening 1.8 [0c 0q 0f 0s 0p], NVIDIA Image Scaling 1.7 [0c 0q 0f 0s 0p], SMAA 1.7 [0c 0q 0f 0s 0p], NVIDIA Reflex 1.7 [0c 0q 8f 604s 0p], ray-traced ambient occlusion 1.7 [81c 0q 0f 0s 0p], Saturation 1.7 [0c 0q 0f 0s 0p], GTAO 1.6 [0c 0q 0f 0s 0p], Maximum pre-rendered frames 1.6 [0c 0q 0f 0s 0p], triple buffering 1.6 [0c 0q 0f 0s 0p], Shadow cascades 1.6 [0c 0q 0f 0s 0p], TSR 1.6 [0c 0q 0f 0s 0p], AMD Anti-Lag 1.6 [0c 0q 0f 0s 0p], Texture compression 1.6 [0c 0q 0f 0s 0p], HairWorks 1.5 [0c 0q 0f 0s 0p], TXAA 1.5 [0c 0q 0f 0s 0p], DLAA 1.5 [1127c 0q 0f 0s 0p], FidelityFX CAS 1.5 [0c 0q 0f 0s 0p], DLSS Ray Reconstruction 1.5 [0c 0q 0f 0s 0p], Radial blur 1.5 [0c 0q 0f 0s 0p], contact shadows 1.5 [0c 0q 0f 0s 0p], MLAA 1.4 [1071c 0q 0f 0s 0p], film grain 1.4 [0c 0q 2f 0s 0p], TAAU 1.4 [0c 0q 0f 0s 0p], Specular highlights 1.4 [0c 0q 0f 0s 0p], Decal quality 1.4 [0c 0q 0f 0s 0p], Screen space global illumination 1.3 [0c 0q 0f 0s 0p], color grading 1.3 [0c 0q 0f 0s 0p], Xe Low Latency 1.3 [0c 0q 0f 0s 0p], Monitor selection 1.2 [0c 0q 0f 0s 0p], integer scaling 1.2 [0c 0q 0f 0s 0p], Cloth simulation quality 1.2 [0c 0q 0f 0s 0p], scanlines 1.2 [0c 0q 0f 0s 0p], CMAA 1.2 [0c 0q 0f 0s 0p], Checkerboard rendering 1.2 [0c 0q 0f 0s 0p], tone mapping 1.2 [0c 0q 0f 0s 0p], eye adaptation 1.2 [0c 0q 0f 0s 0p], Camera shake 1.1 [0c 0q 0f 0s 0p], Caustics 1.1 [0c 0q 0f 0s 0p], Water quality 1.1 [0c 0q 0f 0s 0p], per-pixel lighting 1.0 [123c 0q 0f 0s 0p], Colour filter 1.0 [0c 0q 0f 0s 0p], Skin shading quality 1.0 [0c 0q 0f 0s 0p], CSAA 1.0 [0c 0q 0f 0s 0p], VXAO 1.0 [0c 0q 0f 0s 0p], variable rate shading 0.9 [0c 0q 0f 0s 0p], Blood effects 0.9 [0c 0q 0f 0s 0p], MetalFX 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
