# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: graphics card, GPU, graphics, video card, display adapter.

## graphics-card

243 candidates; 189 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| SGI IMPACT ⚠ counts said off-by-one | 3 | 177 | 1139 | 0.97 | heisenbug | judge (override) | heisenbug | — |
| Tesla | 1 | 12 | 185 | 0.89 | off-by-one | counts | npe | — |
| Titan | 0 | 8 | 139 | 0.79 | npe | counts | npe | — |
| GeForce | 1 | 4 | 100 | 0.74 | npe | counts | off-by-one | — |
| Radeon | 6 | 5 | 11 | 0.72 | npe | counts | off-by-one | — |
| Radeon Instinct | 0 | 8 | 40 | 0.69 | npe | counts | leak | — |
| Adreno | 1 | 7 | 11 | 0.66 | npe | counts | leak | — |
| Tegra | 4 | 2 | 17 | 0.63 | npe | counts | leak | — |
| Mali | 0 | 5 | 17 | 0.55 | leak | counts | leak | — |
| Titan X | 0 | 1 | 86 | 0.48 | leak | counts | leak | — |
| RTX A6000 | 0 | 1 | 37 | 0.41 | leak | counts | leak | — |
| GeForce RTX 40 ⚠ counts said leak | 0 | 0 | 161 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| GeForce 10 ⚠ counts said leak | 1 | 0 | 30 | 0.36 | off-by-one | judge (override) | off-by-one | — |
| GeForce RTX 50 | 0 | 0 | 83 | 0.35 | leak | counts | npe | — |
| Quadro | 1 | 0 | 19 | 0.32 | leak | counts | npe | — |
| RTX PRO Blackwell | 0 | 0 | 46 | 0.30 | race | counts | race | — |
| Video Graphics Array | 0 | 2 | 2 | 0.29 | off-by-one | judge | off-by-one | — |
| Riva | 1 | 1 | 1 | 0.27 | leak | judge | leak | — |
| Intel Arc | 0 | 1 | 4 | 0.25 | npe | judge | npe | — |
| Intel Extreme Graphics | 0 | 3 | 0 | 0.25 | race | judge | race | — |
| GeForce RTX 20 ⚠ counts said race | 0 | 0 | 18 | 0.23 | npe | judge (override) | npe | — |
| GeForce RTX 30 ⚠ counts said race | 0 | 0 | 16 | 0.22 | off-by-one | judge (override) | off-by-one | — |
| Titan RTX ⚠ counts said heisenbug | 0 | 0 | 14 | 0.21 | leak | judge (override) | leak | — |
| A10G | 0 | 0 | 12 | 0.20 | heisenbug | counts | race | — |
| GeForce 8 | 0 | 2 | 0 | 0.20 | npe | judge | npe | — |
| Intel 810 | 4 | 0 | 0 | 0.20 | race | judge | race | — |
| Voodoo | 4 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| PowerVR | 4 | 0 | 0 | 0.20 | leak | judge | leak | — |
| Titan V ⚠ counts said heisenbug | 0 | 0 | 11 | 0.20 | leak | judge (override) | leak | — |
| virtio-gpu | 3 | 0 | 0 | 0.17 | race | judge | race | — |
| Quadro RTX | 0 | 0 | 6 | 0.15 | leak | judge | leak | — |
| Matrox Mystique | 1 | 0 | 1 | 0.14 | leak | judge | leak | — |
| GeForce 900 | 0 | 0 | 4 | 0.13 | npe | judge | npe | — |
| GeForce 6 | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Radeon 9000 | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Intel Graphics Technology | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Professional Graphics Controller | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| InfiniteReality | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| ANTIC | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| GeForce 400 | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| GeForce GTX 16 | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| Radeon Pro | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| FirePro | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| S3 Savage | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Quadro FX | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| Quadro P | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| RIVA TNT2 | 1 | 0 | 0 | 0.09 | leak | judge | leak | — |
| Tseng Labs ET4000 | 1 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Cirrus Logic GD5446 | 1 | 0 | 0 | 0.09 | race | judge | race | — |
| GeForce 500 | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| GeForce 600 | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Nvidia GRID | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Hercules Graphics Card | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Quadro M | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| RTX Ada Generation | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| XGPU | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Radeon 780M | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Iris Xe Graphics | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| GeForce RTX 5060 | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Quadro 6000 | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| GeForce 256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce FX ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeForce 200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce 800M ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quadro Plex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RIVA 128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RIVA TNT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NV1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RSX Reality Synthesizer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xenos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon 200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon 600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon 8000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 3000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 4000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon HD 5000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon HD 6000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 7000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 8000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon X800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon X700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon X1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon X300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon R100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon R300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon R400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon RX 5000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon RX 6000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon RX 7000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon RX 9000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon RX Vega ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FireMV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATI Rage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ATI Mach ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ATI Wonder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| All-in-Wonder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intel GMA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intel740 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intel i750 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel 2700G ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Voodoo2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Voodoo Banshee ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Voodoo3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Voodoo 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Matrox G200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matrox G400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matrox Parhelia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| S3 ViRGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| S3 Trio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| S3 Chrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Volari ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SiS 6326 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SiS 300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glaze3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VideoCore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GoForce ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monochrome Display Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Color Graphics Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Enhanced Graphics Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Super VGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Extended Graphics Array ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Multi-Color Graphics Array ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM 8514/A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hercules InColor Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tandy Graphics Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plantronics Colorplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadram Quadcolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orchid Graphics Adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cromemco Dazzler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VDM-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroAngelo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IrisVision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NeXTdimension ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sup'R'Terminal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RealityEngine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SGI VPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visualize EG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elan Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QXL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bochs VBE adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VMware SVGA II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeForce2 MX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce2 GTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce4 MX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce4 Ti ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce PCX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeForce GTX 280 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce MX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GeForce Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Riva Vanta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadro NVS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quadro2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quadro4 XGL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadro K ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quadro GV100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quadro VX 200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadro CX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NVIDIA T1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rage 128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rage Fury MAXX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rage Mobility ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radeon 7000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon 7500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon 8500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 9200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon 9500 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 9600 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon 9800 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Radeon X850 XT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon X1800 XT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon X1900 XTX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon X1950 XTX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon Xpress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radeon VII ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mobility Radeon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon Sky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FireGL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FirePro D-Series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FireStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel i752 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel Iris Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intel UHD Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GeForce 7600 GS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeForce 300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon R430 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Extended Video Graphics Array ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RealMagic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ULTRAY2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD XGP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PICA200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hollywood ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SiS 630 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple 80-Column Text Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inmos G364 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TMS34010 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TMS9918 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MOS Technology VIC-II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga Original Chip Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga Enhanced Chip Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga Advanced Graphics Architecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NEC μPD7220 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yamaha V9938 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motorola 6845 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC Weasel 2000 | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| GeForce FX Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeForce Go 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeForce GT 240 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeForce GT 1030 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeForce RTX 2050 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeForce 8M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeForce 9M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeForce GTX TITAN Z ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mobility Quadro NVS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadro DDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadro DCC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadro Go GL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quadro FX Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radeon HD 4670 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radeon HD 3200 Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radeon HD 4200 Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radeon Pro Vega ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon Pro W6000 series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon Pro V series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radeon Embedded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FirePro S9150 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FirePro Remote ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GMA 3100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GMA X3000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Larrabee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon X600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon X1300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radeon X1600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): GeForce 10 (counts said leak, now off-by-one), GeForce RTX 20 (counts said race, now npe), GeForce RTX 30 (counts said race, now off-by-one), GeForce RTX 40 (counts said leak, now off-by-one), SGI IMPACT (counts said off-by-one, now heisenbug), Titan V (counts said heisenbug, now leak), Titan RTX (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## graphics-card
_Name a graphics card_

Works on my machine:
- [ ] Voodoo2
- [ ] RIVA TNT
- [ ] S3 ViRGE
- [ ] Matrox Parhelia
- [ ] ATI Rage
- [ ] Riva TNT
- [ ] NV1
- [ ] GeForce FX
- [ ] GeForce 256
- [ ] Quadro FX
- [ ] Intel i740
- [ ] Radeon 9700 Pro
- [ ] other: 

Bit Flip:
- [ ] Cromemco Dazzler
- [ ] IBM 8514/A
- [ ] Bochs VBE adapter
- [ ] NeXTdimension
- [ ] STG-2000
- [ ] Quadro Plex
- [ ] RSX
- [ ] NVIDIA NV1
- [ ] Quadro VX 200
- [ ] GeForce PCX
- [ ] Rage Fury MAXX
- [ ] Larrabee
- [ ] FirePro Remote
- [ ] Mach 8
- [ ] ATI Wonder
- [ ] Radeon Sky
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 20 |
| filter | done | 65 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 33 |
| aliases | done | 54 |
| recall | failed | 55 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:37 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- 1 aliases claimed by two candidates were kept on one only: Riva TNT2 (of RIVA TNT, kept by RIVA TNT2)
- Bit Flip / Works on my machine are PRELIMINARY (PC Weasel 2000; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 308, pass B kept 312 of 3087 harvested lines |
| obvious coverage | PASS | 35/35 obvious answers accepted; skipped: TITAN (its names match 2 different answers) |
| head recall | PASS | head 44/50 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 67/86 (78%); 18 Inbox-only, 1 added to the Inbox; misses: Tesla V100, L40S, GH200, Ponte Vecchio, Rendition Verite, Permedia, PowerVR Kyro, Apple M-series GPU, PowerVR SGX, Apple AGX, Immortalis, Vivante GC ... (design/recall/graphics-card-probe.md) |
| link coverage | PASS | 114/238 answers have an article (114 found now) (48%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 238 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 46 | 46 |
| Memory leak | 56 | 56 |
| Race condition | 69 | 69 |
| Heisenbug | 60 | 60 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 84.

Source gaps (report only, adopting a source is the owner's call): 19 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/graphics-card.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: PC Weasel 2000**: A real ISA card that fakes a VGA adapter and redirects the text console to a serial port, so it is a 'graphics card' that draws nothing, and almost nobody would type it.
- **Works on my machine: none**: The proposed names (Voodoo2, RIVA TNT, NV1, GeForce 256, Radeon 9700 Pro and so on) are ones tech-literate players type sincerely as plain answers; none is known as an in-joke or a shibboleth, and the obscure ones like IBM 8514/A are only specialist facts.

Contenders:

- Bit Flip: Cromemco Dazzler: The 1976 S-100 color graphics card for the Altair-era hobbyist machines, a real and verifiable early-PC oddity that few would think of.
- Bit Flip: Inmos G364: An obscure transputer-maker framebuffer and RAMDAC chip used in MIPS workstations, real and documented in Linux and NetBSD but rarely named.
- Bit Flip: MicroAngelo: A 1980s Scion graphics board for the Apple II and similar machines, a real period product that almost nobody remembers.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## graphics-card
_Name a graphics card_

Works on my machine:
- [ ] Voodoo2
- [ ] RIVA TNT
- [ ] S3 ViRGE
- [ ] Matrox Parhelia
- [ ] ATI Rage
- [ ] Riva TNT
- [ ] NV1
- [ ] GeForce FX
- [ ] GeForce 256
- [ ] Quadro FX
- [ ] Intel i740
- [ ] Radeon 9700 Pro
- [ ] other: 

Bit Flip:
- [ ] Cromemco Dazzler
- [ ] IBM 8514/A
- [ ] Bochs VBE adapter
- [ ] NeXTdimension
- [ ] STG-2000
- [ ] Quadro Plex
- [ ] RSX
- [ ] NVIDIA NV1
- [ ] Quadro VX 200
- [ ] GeForce PCX
- [ ] Rage Fury MAXX
- [ ] Larrabee
- [ ] FirePro Remote
- [ ] Mach 8
- [ ] ATI Wonder
- [ ] Radeon Sky
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 20 |
| filter | done | 65 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 33 |
| aliases | done | 54 |
| recall | done | 17 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:19 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (69): V100, H200, Tesla K80, GH200, GB200, L40S, AMD Instinct MI250X, Radeon SDR, Intel Arc B580, Ponte Vecchio, Intel GMA X3100, Rendition Verite, Kyro II, Number Nine Imagine 128, 3dfx Voodoo Rush, Trident TVGA9000, S3 86C911, Oak OTI-067, Apple M1 GPU, Arm Immortalis, Apple AGX, Samsung Xclipse, Vivante GC, Mali-G78, Adreno 740, 3Dlabs Wildcat, Sun Elite3D, 3Dlabs GLINT, 3Dlabs Oxygen, NVIDIA vGPU, QEMU Cirrus VGA, VBoxSVGA, Hyper-V synthetic video, AMD MxGPU, Tesla T4, Tesla P100, Intel Iris Pro Graphics, Permedia, Paradise PVGA1A, Apple M-series GPU, AMD APU graphics, PowerVR SGX, Mali-T760, Sun Creator3D, HP Visualize fx, Sun XVR-1000, IBM GXT, VirGL, NVIDIA NVS, GeForce GT 710, FirePro W9100, Intel GMA 950, Intel Data Center GPU Max, PowerVR PCX1, VideoCore VI, Microsoft Basic Display Adapter, QEMU stdvga, Extended Video Graphics Array, RealMagic, AMD XGP, Hollywood, Motorola 6845, GeForce 8M, GeForce 9M, Mobility Quadro NVS, Quadro Go GL, Radeon Embedded, FirePro Remote, MI300X.
- Folded into an existing answer as an alias (1): Tseng ET4000/W32 -> Tseng Labs ET4000.
- Rejected to design/inbox-rejected/graphics-card.md: 10.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:16 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (46): AMD Instinct MI350X, AMD Radeon RX 5000 series, AMD Radeon RX 6000 series, AMD Radeon RX 7000 series, Arc Pro, FireMV 2200 PCIe, FireMV 2400 PCIe, FirePro 2450 Multi-View, FirePro 2460 Multi-View, AMD Radeon HD 2600 XT, AMD Radeon HD 2900 GT, AMD Radeon HD 2900 XT, Mobility FireGL 7800, Mobility FireGL 9000, Mobility FireGL T2, Mobility FireGL T2e, Mobility FireGL V3100, Mobility FireGL V3200, Mobility FireGL V5000, Mobility FireGL V5200, Mobility FireGL V5250, Mobility FireGL V5600, Mobility FireGL V5700, Mobility FireGL V5725, RTX A1000, RTX A400, Radeon HD 7770 GHz Edition, Radeon HD 7870 GHz Edition, Radeon HD 7970 GHz Edition, Radeon Pro 5000/5000M series, Radeon Pro Duo, Radeon Pro W5000/W5000M series, Radeon Pro W6000/W6000M series, Radeon Pro W7900 Dual Slot, Radeon R7 360, Radeon R7 M460, Radeon R7 M465, Radeon R9 295X2, Radeon R9 Fury X, Radeon R9 M395X, Radeon RX 560, Radeon RX 6550S, Radeon RX 6600S, Radeon RX 6650M, Radeon RX 6700M, Intel i810.
- Folded into an existing answer as an alias (5): Arc 3 -> Intel Arc, Arc 5 -> Intel Arc, Arc 7 -> Intel Arc, Intel HD Graphics 2000/3000/4000/5000/6000 -> Intel Graphics Technology, Radeon HD 5870 Eyefinity Edition -> Radeon HD 5000.
- Rejected to design/inbox-rejected/graphics-card.md: 11.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): TXGA, ULTRAY2000, i810-DC100, Hitachi HD63484 ACRTC, Cromemco Octart, MOS Technology 8568, Matrox Graphics eXpansion Module, Motorola 6847, NVIDIA Ion, Texas Instruments Graphics Architecture, Yamaha V9958.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/graphics-card.md: 3.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:54 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/3; flagged (stayed in the Inbox): Radeon RX Vega 64 Liquid (Listed on Wikipedia's AMD GPU list, but it is a liquid-cooled variant of the Radeon RX Vega 64, so it is a variant of an existing product rather than a separate entry; the plain RX Vega 64 / Vega name covers it.))

- Accepted into their suggested tiers as (auto), no source names them (2): ATI Radeon Xpress 200, ATI Radeon Xpress 3200.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graphics-card.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
