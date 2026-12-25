# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: graphics, GPU, rendering.

## graphics-api

20 candidates; 7 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| OpenGL | 6 | 68 | 45 | 1.00 | off-by-one | counts | off-by-one | — |
| Vulkan | 6 | 29 | 30 | 0.99 | off-by-one | counts | off-by-one | — |
| Metal | 0 | 27 | 174 | 0.80 | npe | counts | npe | — |
| WebGPU | 0 | 12 | 33 | 0.71 | npe | counts | npe | — |
| Direct3D ⚠ counts said leak | 0 | 5 | 14 | 0.52 | off-by-one | judge (override) | off-by-one | — |
| OpenGL ES | 0 | 8 | 3 | 0.42 | npe | judge | npe | — |
| Glide | 0 | 2 | 10 | 0.40 | womm | pin | race | — |
| GX | 0 | 3 | 6 | 0.39 | race | judge | race | — |
| Mantle | 0 | 3 | 3 | 0.32 | race | judge | race | — |
| OpenVG | 0 | 8 | 0 | 0.26 | womm | pin | leak | — |
| GX2 | 1 | 0 | 0 | 0.20 | bitflip | pin | race | — |
| GNM | 0 | 0 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| GDI | 0 | 0 | 1 | 0.08 | womm | pin | npe | — |
| NVN | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| GXM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| deko3d ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SDL_gpu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DispmanX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XVideo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SDL_Renderer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Direct3D (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## graphics-api
_Name a graphics API_

Works on my machine:
- [ ] OpenVG
- [ ] WebGPU
- [ ] GDI
- [ ] Glide
- [ ] deko3d
- [ ] GX
- [ ] other: 

Bit Flip:
- [ ] deko3d
- [ ] GXM
- [ ] GX2
- [ ] OpenVG
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 4 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 7 |
| obvious | failed | 32 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: SDL_Renderer (Borderline. SDL_Renderer is the struct type for one renderer object, which the rule excludes. The SDL render API is the kind, so this name only aliases it. Keep it out unless the owner rules that SDL's render API counts as its own named API.).

## Pipeline report

Generated 2026-11-28 00:45 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/graphics-api.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (GX2; OpenVG, Glide, GDI): the owner vets them

### Gates

| gate | result | detail |
|---|---|---|
| obvious coverage | PASS | 27/27 obvious answers accepted |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 23/32 answers have a verified link (72%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | WARN | 32 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 0 | 0 |
| Race condition | 6 | 6 |
| Heisenbug | 3 | 3 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## graphics-api
_Name a graphics API_

Works on my machine:
- [ ] OpenVG
- [ ] WebGPU
- [ ] GDI
- [ ] Glide
- [ ] deko3d
- [ ] GX
- [ ] other: 

Bit Flip:
- [ ] deko3d
- [ ] GXM
- [ ] GX2
- [ ] OpenVG
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 4 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 7 |
| obvious | done | 0 |
| dupes | done | 0 |
| links | done | 15 |
| precision | done | 19 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/graphics-api.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): BRender, CyberGraphX, MiniGL, MiniGLX, Quartz 2D, QuickDraw 3D, raylib, RenderWare, Skia, Three.js, Warp3D.
- Folded into an existing answer as an alias (1): OpenGL SC -> OpenGL.
- Rejected to design/inbox-rejected/graphics-api.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:28 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): DirectFB, WebCL, ANGLE, bgfx, Borland Graphics Interface, Direct Rendering Infrastructure, GNMX, GSK, Canvas 2D API, IRIS GL, Java 2D, JavaFX, KAMUI, LWJGL, Open Inventor, PHIGS, PSGL, QuickDraw GX, RenderMan, SDL, SFML, Thor Vector Graphics, Utah GLX, WPF 3D, WPF, Magnum.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/graphics-api.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (28): Ab4d.SharpEngine, Core Image, HOOPS 3D Graphics System, OpenGL Performer, RAMSES, Rendition Verite, C++ AMP, Close to Metal, Coin3D, Core Animation, D3DX, DirectX Video Acceleration, EGL, Fahrenheit, Java 3D, JOGL, Managed DirectX, Matrox Simple Interface, Microsoft Talisman, M3G, O3D, OpenGL++, Quartz, ROCm, RenderMan Interface Specification, SceneKit, TIGA, WGL.
- Folded into an existing answer as an alias (2): Core OpenGL -> OpenGL, DirectX 10 -> Direct3D.
- Rejected to design/inbox-rejected/graphics-api.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:29 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 1/2; flagged (stayed in the Inbox): Direct Graphics Access (Direct Graphics Access is a Wikipedia article about a Windows-era/Atari-style direct framebuffer access technique, not a named API for issuing GPU commands; the evidence is only a page title match. Not a clear graphics API, so it's out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (1): VTK.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graphics-api.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:05 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 9/10; flagged (stayed in the Inbox): Radeon Rays (Ray-intersection library for GPU compute, not a general rendering/compute command API; borderline, leaning out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (39): AGC, ANARI, ATI 3D CIF, BrookGPU, Computer Graphics Interface, Dawn, Diligent Engine, GDI+, GKS, GKS-3D, HIP RT, IGL, Intel 3DR, LLGL, Level Zero, Mascot Capsule, MoltenVK, NVRHI, NanoVG, OpenRT, PEX, Pathfinder, PowerVR SGL, QuickDraw, QuickDraw 3D RAVE, Redline, Speedy3D, Starbase, XGL, The Forge, ThorVG, Veldrid, Vello, Vulkan SC, Win2D, XNA Framework, Zink, gsKit, libultra.
- Folded into an existing answer as an alias (2): Vulkan Ray Tracing -> Vulkan, SYCL SC -> SYCL.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graphics-api.md: 4.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): ATI CIF -> ATI 3D CIF.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graphics-api.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
