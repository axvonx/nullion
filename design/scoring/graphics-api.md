# Scoring: graphics-api (Name a graphics API)

137 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (3%) | 3 | 0 |
| npe | 12 (9%) | 10 | 0 |
| leak | 29 (21%) | 28 | 0 |
| race | 10 (7%) | 45 | 0 |
| heisenbug | 82 (60%) | 51 | 0 |

Same tier as today: 83/137 (61%).

## Off-by-one (4)

OpenGL 5.0 [10675c 38497q 3f 0s 1048p], OpenGL ES 5.0* [1920c 14050q 0f 0s 60p], Canvas 2D API 5.0* [0c 0q 0f 0s 78p], Direct3D 4.5 [4349c 6088q 3f 0s 112p]

## Null pointer exception (12)

Vulkan 3.6 [15260c 2412q 13f 0s 1269p], WebGL 3.5 [5337c 6789q 0f 0s 1218p], Metal 3.0 [3899c 2215q 2f 0s 0p], CUDA 2.7 [18947c 14772q 16f 0s 2953p], GDI 2.5 [821c 0q 0f 0s 18p], SDL 2.5 [3508c 0q 0f 0s 59p], The Forge 2.1 [0c 0q 0f 0s 0p], Three.js 1.9 [6595c 21094q 1f 0s 692p]^, OpenCL 1.7 [3503c 5788q 0f 0s 262p]^, SFML 1.5 [600c 3593q 36f 12143s 36p]^, raylib 1.3 [1963c 213q 27f 35948s 242p]^, LWJGL 1.1 [2431c 3243q 6f 5499s 23p]^

## Memory leak (29)

GDI+ 1.9 [0c 2923q 0f 0s 18p], Direct2D 1.9 [509c 752q 0f 0s 35p], Cairo 1.8 [1125c 1257q 0f 0s 6p], Java 2D 1.7 [0c 1078q 0f 0s 2p], Skia 1.7 [0c 342q 12f 11061s 242p], WebGPU 1.7 [4726c 112q 0f 0s 1152p], DirectDraw 1.5 [503c 89q 0f 0s 20p], DirectCompute 1.5 [133c 80q 0f 0s 2p], Core Animation 1.4 [128c 4155q 0f 0s 0p], Core Image 1.4 [107c 1240q 6f 0s 1p], Quartz 2D 1.3 [147c 4776q 0f 0s 28p], SceneKit 1.3 [61c 4115q 0f 0s 16p], ROCm 1.3 [0c 0q 5f 0s 651p], JavaFX 1.2 [1706c 38564q 2f 0s 115p], D3DX 1.2 [0c 58q 1f 0s 1p], JOGL 1.1 [0c 1094q 0f 0s 2p], DirectX Video Acceleration 1.1 [1851c 38q 0f 0s 0p], OptiX 1.1 [397c 44q 3f 0s 16p], Managed DirectX 1.1 [0c 64q 0f 0s 2p], SYCL 1.1 [1068c 171q 0f 0s 66p], RenderWare 1.0 [6506c 0q 0f 0s 15p], MoltenVK 0.9 [670c 21q 4f 5968s 62p], bgfx 0.9 [0c 28q 5f 17719s 23p], Java 3D 0.9 [231c 494q 7f 0s 1p], Win2D 0.8 [0c 195q 0f 0s 2p], RenderScript 0.7 [67c 730q 0f 0s 1p], Stage3D 0.7 [106c 195q 0f 0s 2p], C++ AMP 0.7 [92c 161q 0f 0s 0p], DirectFB 0.6 [269c 62q 13f 268s 6p]

## Race condition (10)

RenderMan 1.0 [0c 15q 1f 0s 32p], QuickDraw 0.9 [619c 26q 0f 0s 73p], Pathfinder 0.8 [0c 0q 4f 3900s 0p], Open Inventor 0.6 [309c 25q 1f 140s 0p], Diligent Engine 0.6 [0c 0q 2f 4558s 0p], SDL_gpu 0.5 [0c 0q 2f 1238s 12p], OpenVG 0.5 [233c 29q 0f 0s 3p], Coin3D 0.5 [135c 18q 35f 385s 0p], LLGL 0.3 [0c 0q 3f 2659s 0p], ThorVG 0.2 [0c 0q 10f 1973s 15p]

## Heisenbug (82)

WPF 1.9 [0c 0q 0f 0s 6p], Quartz 1.7 [0c 0q 5f 0s 0p], DirectX Raytracing 1.6 [725c 0q 0f 0s 4p], IGL 1.4 [0c 0q 0f 0s 0p], Direct Rendering Infrastructure 1.4 [754c 0q 0f 0s 1p], Dawn 1.4 [0c 0q 0f 0s 0p], EGL 1.4 [977c 0q 0f 0s 0p], ANGLE 1.3 [963c 0q 0f 0s 0p], Computer Graphics Interface 1.2 [0c 0q 0f 0s 0p], XNA Framework 1.2 [0c 0q 0f 0s 1p], O3D 1.1 [0c 0q 0f 0s 0p], WGL 1.1 [134c 0q 0f 0s 0p], Mantle 1.1 [1149c 0q 1f 0s 0p], SDL_Renderer 1.1 [0c 0q 0f 0s 5p], HIP 1.0 [0c 0q 1f 0s 0p], Magnum 1.0 [0c 0q 0f 0s 0p], VTK 0.9 [407c 0q 0f 0s 5p], Level Zero 0.9 [0c 0q 18f 0s 0p], WPF 3D 0.9 [0c 0q 0f 0s 0p], GNMX 0.8 [0c 0q 0f 0s 4p], WebCL 0.8 [72c 8q 0f 0s 1p], OpenRT 0.8 [0c 0q 0f 0s 0p], Sokol 0.7 [0c 0q 5f 0s 2p], NanoVG 0.7 [0c 0q 7f 0s 5p], Borland Graphics Interface 0.7 [279c 0q 0f 0s 1p], BRender 0.6 [0c 0q 0f 0s 2p], DispmanX 0.6 [0c 0q 0f 0s 1p], Warp3D 0.6 [49c 0q 0f 0s 0p], RAMSES 0.6 [0c 0q 1f 384s 0p], HOOPS 3D Graphics System 0.6 [72c 0q 0f 0s 0p], Veldrid 0.6 [0c 0q 0f 0s 0p], GX 0.5 [0c 0q 0f 0s 0p], QuickDraw 3D 0.5 [143c 0q 0f 0s 2p], OpenGL Performer 0.5 [35c 0q 0f 0s 0p], RenderMan Interface Specification 0.5 [423c 0q 0f 0s 0p], PSGL 0.5 [219c 0q 0f 0s 1p], GKS 0.5 [0c 0q 0f 0s 0p], Zink 0.5 [0c 0q 0f 0s 0p], Rendition Verite 0.5 [0c 0q 0f 0s 0p], MiniGL 0.4 [213c 0q 1f 0s 7p], AGC 0.4 [0c 0q 0f 0s 0p], IRIS GL 0.4 [165c 0q 0f 0s 4p], QuickDraw GX 0.4 [83c 0q 0f 0s 5p], GX2 0.4 [0c 0q 0f 0s 0p], LibGCM 0.4 [0c 0q 0f 0s 0p], HIP RT 0.4 [0c 0q 4f 0s 1p], gsKit 0.4 [0c 0q 0f 0s 0p], Vulkan SC 0.4 [0c 0q 0f 0s 1p], Vello 0.4 [0c 0q 0f 0s 0p], NVN 0.4 [0c 0q 0f 0s 0p], BrookGPU 0.4 [378c 0q 5f 0s 5p], Utah GLX 0.4 [40c 0q 0f 0s 0p], OpenGL++ 0.4 [0c 0q 0f 0s 0p], Intel 3DR 0.4 [0c 0q 0f 0s 0p], PowerVR SGL 0.3 [0c 0q 0f 0s 0p], NVRHI 0.3 [0c 0q 1f 0s 8p], Redline 0.3 [0c 0q 0f 0s 0p], PHIGS 0.3 [220c 0q 0f 0s 2p], Speedy3D 0.3 [0c 0q 0f 0s 0p], Mascot Capsule 0.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
