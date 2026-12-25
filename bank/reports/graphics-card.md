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

### 2026-12-22 04:50 UTC (Sonnet; its 61 unsure to Opus, which answered 54; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (1187): 3D Rage 128, 3D Rage Pro, AMD Radeon Pro, ATI 8514/Ultra, ATI Radeon 7200, ATI Radeon 8500, ATI Rage 128 MAXX, ATI Rage 128 Pro, ATI Rage Pro, Adreno 100, Adreno 110, Adreno 120, Adreno 130, Adreno 200, Adreno 203, Adreno 205, Adreno 220, Adreno 225, Adreno 302, Adreno 304, Adreno 305, Adreno 306, Adreno 308, Adreno 320, Adreno 330, Adreno 405, Adreno 418, Adreno 420, Adreno 430, Adreno 504, Adreno 505, Adreno 506, Adreno 508, Adreno 509, Adreno 510, Adreno 512, Adreno 530, Adreno 540, Adreno 605, Adreno 608, Adreno 610, Adreno 611, Adreno 612, Adreno 613, Adreno 615, Adreno 616, Adreno 618, Adreno 619, Adreno 619L, Adreno 620, Adreno 622, Adreno 623, Adreno 629, Adreno 630, Adreno 640, Adreno 642, Adreno 642L, Adreno 643L, Adreno 644, Adreno 650, Adreno 660, Adreno 663, Adreno 675, Adreno 680, Adreno 685, Adreno 690, Adreno 702, Adreno 710, Adreno 720, Adreno 722, Adreno 725, Adreno 730, Adreno 732, Adreno 735, Adreno 750, Adreno 810, Adreno 812, Adreno 825, Adreno 829, Adreno 830, Adreno 840, Adreno 845, Adreno 850, Adreno X1-45, Adreno X1-85, Adreno X2-45, Adreno X2-85, Adreno X2-90, All-in-Wonder Radeon 8500, All-in-Wonder 2006 PCI Express, All-in-Wonder 9000 Pro, All-in-Wonder 9200, All-in-Wonder 9600, All-in-Wonder 9700, All-in-Wonder 9800, All-in-Wonder HD 3650, All-in-Wonder Pro, All-in-Wonder Radeon 7500, All-in-Wonder VE, All-in-Wonder X1800 XL, All-in-Wonder X1900, All-in-Wonder X600 Pro, All-in-Wonder X800, Amiga A2410, Intel Arc B-Series, Aurora64V+, Chips & Technologies 82C480, Chips and Technologies F82C481, Chrome 1080, Chrome 1190, Chrome 430, Chrome 430 GT, Chrome 430 ULP, Chrome 435 ULP, Chrome 440, Chrome 440 GTX, Chrome 440 ULP, Chrome 460, Chrome 520, Chrome 530 GT, Chrome 540 GTX, Chrome 640, Chrome 645, Chrome 860, Chrome 960, Chrome S25, Chrome S27, Chrome9 HC, Chrome9 HC3, Chrome9 HCM, Chrome 9 HD, Dell NEC MVA-1024, DeltaChrome S4 Pro, DeltaChrome S8, DeltaChrome S8 Nitro, DeltaChrome S8 ULP, EGS SPECTRUM 110/24, FireGL 8700, FireGL 8800, FireGL T2-128, FireGL T2-64, FireGL V3100, FireGL V3200, FireGL V3300, FireGL V3350, FireGL V3400, FireGL V3600, FireGL V5100, FireGL V5200, FireGL V5600, FireGL V7100, FireGL V7200, FireGL V7350, FireGL V7400, FireGL V7600, FireGL V7700, FireGL V8600, FireGL V8650, FireGL X1-128, FireGL X1-256, FireGL X2-256, FireGL X2-256T, FireGL X3-256, FireGL Z1-128, FireMV 2200 PCI, FireMV 2250, FireMV 2260, FireMV 2270, FireMV 2400 PCI, FireMV 2450, FireMV 2460, FirePro 2250, FirePro 2270, FirePro 3D V3700, FirePro 3D V3750, FirePro 3D V3800, FirePro 3D V4800, FirePro 3D V5700, FirePro 3D V5800, FirePro 3D V7750, FirePro 3D V7800, FirePro 3D V8700, FirePro 3D V8750, FirePro 3D V8800, FirePro 3D V9800, FirePro R5000, FirePro RG220, FirePro S4000x, FirePro V3900, FirePro V4900, FirePro W2100, FirePro W4300, FirePro W5000, FirePro W600, FireStream 9170, GammaChrome S14, GammaChrome S18, GammaChrome S19, GeForce 205, GeForce 210, GeForce 305M, GeForce 310, GeForce 310M, GeForce 315, GeForce 315M, GeForce 320M, GeForce 405, GeForce 410M, GeForce 505, GeForce 510, GeForce 600M series, GeForce 605, GeForce 6100, GeForce 610M, GeForce 615, GeForce 6150, GeForce 6200, GeForce 6200 LE, GeForce 6200 SE TurboCache, GeForce 6200 TurboCache, GeForce 6200 X2, GeForce 6200A, GeForce 6500, GeForce 6600 LE, GeForce 6600 VE, GeForce 6610 XL, GeForce 6700 XL, GeForce 6800 GS, GeForce 6800 GTO, GeForce 6800 LE, GeForce 6800 Ultra Extreme Edition, GeForce 6800 XE, GeForce 7000M, GeForce 7025, GeForce 7050, GeForce 7100 GS, GeForce 710M, GeForce 7150M, GeForce 7200, GeForce 7200 GS, GeForce 7300, GeForce 7300 GS, GeForce 7300 GT, GeForce 7300 LE, GeForce 7300 SE, GeForce 7350 LE, GeForce 7500 LE, GeForce 7600 GT, GeForce 7600 LE, GeForce 7650 GS, GeForce 7800 GT, GeForce 7800 GTX 512, GeForce 7900 GS, GeForce 7900 GT, GeForce 7900 GTO, GeForce 7900 series, GeForce 7950 GT, GeForce 8100 mGPU, GeForce 810M, GeForce 8200 mGPU, GeForce 8200M G, GeForce 820M, GeForce 825M, GeForce 8300, GeForce 8300 GS, GeForce 8300 mGPU, GeForce 830M, GeForce 8400, GeForce 8400 GS, GeForce 8400 SE, GeForce 8400M G, GeForce 8400M GS, GeForce 8400M GT, GeForce 840M, GeForce 845M, GeForce 8500 GT, GeForce 8600 GS, GeForce 8600 GTS, GeForce 8600M GS, GeForce 8600M GT, GeForce 8700M GT, GeForce 8800 GS, GeForce 8800 GTS 512, GeForce 8800M GTS, GeForce 9100, GeForce 9100M G, GeForce 910M, GeForce 9200, GeForce 9200M GS, GeForce 920M, GeForce 920MX, GeForce 9300 GE, GeForce 9300 GS, GeForce 9300 SE, GeForce 9300 mGPU, GeForce 9300M G, GeForce 9300M GS, GeForce 930M, GeForce 930MX, GeForce 9400, GeForce 9400 GT, GeForce 9400 mGPU, GeForce 9400M G, GeForce 940M, GeForce 940MX, GeForce 945M, GeForce 9500 GS, GeForce 9500 GT, GeForce 9500M G, GeForce 9500M GS, GeForce 9600 GS, GeForce 9600 GSO, GeForce 9600M GS, GeForce 9600M GT, GeForce 9650M GS, GeForce 9650M GT, GeForce 9700M GT, GeForce 9700M GTS, GeForce 9800 GTX+, GeForce 9800M GS, GeForce 9800M GT, GeForce 9800M GTS, GeForce FX 5100, GeForce FX 5200 LE, GeForce FX 5200 Ultra, GeForce FX 5500, GeForce FX 5600, GeForce FX 5600 Ultra, GeForce FX 5600 XT, GeForce FX 5700, GeForce FX 5700 EP, GeForce FX 5700 LE, GeForce FX 5700 Ultra, GeForce FX 5700 VE, GeForce FX 5800 Ultra, GeForce FX 5900 XT, GeForce FX 5900 ZT, GeForce FX Go 5100, GeForce FX Go 5500, GeForce FX Go 5650, GeForce FX Go 5700, GeForce G 102M, GeForce G 103M, GeForce G 105M, GeForce G 110M, GeForce G100, GeForce G210, GeForce G210M, GeForce GT 1010, GeForce GT 120M, GeForce GT 130M, GeForce GT 140, GeForce GT 220M, GeForce GT 230, GeForce GT 230M, GeForce GT 240M, GeForce GT 320, GeForce GT 320M, GeForce GT 325M, GeForce GT 330, GeForce GT 330M, GeForce GT 335M, GeForce GT 340, GeForce GT 405, GeForce GT 415, GeForce GT 415M, GeForce GT 420, GeForce GT 420M, GeForce GT 425M, GeForce GT 430, GeForce GT 435M, GeForce GT 440, GeForce GT 445M, GeForce GT 520, GeForce GT 520M, GeForce GT 520MX, GeForce GT 525M, GeForce GT 530, GeForce GT 540M, GeForce GT 545, GeForce GT 550M, GeForce GT 555M, GeForce GT 610, GeForce GT 620, GeForce GT 620M, GeForce GT 625, GeForce GT 625M, GeForce GT 630, GeForce GT 630M, GeForce GT 635, GeForce GT 635M, GeForce GT 640, GeForce GT 640M, GeForce GT 640M LE, GeForce GT 645, GeForce GT 645M, GeForce GT 650M, GeForce GT 720, GeForce GT 720M, GeForce GT 730M, GeForce GT 735M, GeForce GT 740, GeForce GT 740M, GeForce GT 745M, GeForce GT 750M, GeForce GT 755M, GeForce GT 830M, GeForce GT 840M, GeForce GT 945A, GeForce GTS 150, GeForce GTS 150M, GeForce GTS 160M, GeForce GTS 240, GeForce GTS 250, GeForce GTS 250M, GeForce GTS 260M, GeForce GTS 350M, GeForce GTS 360M, GeForce GTS 450, GeForce GTX 10 series, GeForce GTX 1060 Max-Q, GeForce GTX 1070 Max-Q, GeForce GTX 1080 Max-Q, GeForce GTX 1650 Max-Q, GeForce GTX 1650 Ti, GeForce GTX 1650 Ti Max-Q, GeForce GTX 1660 Ti Max-Q, GeForce GTX 260M, GeForce GTX 280M, GeForce GTX 285M, GeForce GTX 460 SE, GeForce GTX 460M, GeForce GTX 470M, GeForce GTX 480M, GeForce GTX 485M, GeForce GTX 555, GeForce GTX 560, GeForce GTX 560 SE, GeForce GTX 560 Ti 448 Cores, GeForce GTX 560M, GeForce GTX 570M, GeForce GTX 580M, GeForce GTX 645, GeForce GTX 650, GeForce GTX 650 Ti BOOST, GeForce GTX 660, GeForce GTX 660M, GeForce GTX 670M, GeForce GTX 670MX, GeForce GTX 675M, GeForce GTX 675MX, GeForce GTX 680M, GeForce GTX 680MX, GeForce GTX 745, GeForce GTX 760, GeForce GTX 760 Ti OEM, GeForce GTX 760M, GeForce GTX 765M, GeForce GTX 770M, GeForce GTX 780M, GeForce GTX 850M, GeForce GTX 860M, GeForce GTX 870M, GeForce GTX 880M, GeForce GTX 950, GeForce GTX 950M, GeForce GTX 960M, GeForce GTX 965M, GeForce GTX 970M, GeForce GTX 980M, GeForce Go 6100, GeForce Go 6150, GeForce Go 6200, GeForce Go 6400, GeForce Go 6600, GeForce Go 6800 Ultra, GeForce Go 7200, GeForce Go 7300, GeForce Go 7400, GeForce Go 7600, GeForce Go 7600 GT, GeForce Go 7700, GeForce Go 7800, GeForce Go 7900 GS, GeForce Go 7950 GTX, GeForce MX130, GeForce MX230, GeForce MX330, GeForce MX550, GeForce MX570, GeForce PCX 5750, GeForce RTX 2060 Max-Q, GeForce RTX 2070 Max-Q, GeForce RTX 2070 Super Max-Q, GeForce RTX 2080 Max-Q, GeForce RTX 2080 Super Max-Q, GeForce RTX 3050 Ti, GeForce RTX 4050, GeForce RTX 4070 Mobile, GeForce RTX 4070 Ti Super, GeForce RTX 4080 Laptop, GeForce RTX 4090 Laptop, GeForce RTX 5050 Laptop, GeForce RTX 5060 Laptop, GeForce RTX 5070 Laptop, GeForce RTX 5070 Ti Laptop, GeForce RTX 5080 Laptop, GeForce RTX 5090 Laptop, GeForce2 Go 100, GeForce2 Go 200, GeForce4 Go 410, GeForce4 Go 420, GeForce4 Go 4200, GeForce4 Go 460, GeForce4 Go 488, GeForce4 MX 440 8x, GeForce4 MX 440 SE, GeForce4 Ti 4200 8x, GeForce4 Ti 4400, GeForce4 Ti 4800, GeForce4 Ti 4800 SE, ATI Graphics Wonder, IBM 1501 PGC, IMG AXE-1-16, IMG AXE-2-16, IMG AXM-8-256, IMG AXT-16-512, IMG AXT-32-1024, IMG AXT-48-1536, IMG AXT-64-2048, IMG BXE-1-16, IMG BXE-2-32, IMG BXM-4-64, IMG BXM-8-256, IMG BXS-1-16, IMG BXS-16-512, INMOS G300, INMOS G332, Immortalis-G715, Immortalis-G720, Immortalis-G925, Intel 82720, Intel 82786, Intel Extreme Graphics 2, Intel GMA 3000, Intel GMA 3100, Intel GMA 3150, Intel GMA 3600, Intel GMA 3650, Intel GMA 4500, Intel GMA 4500MHD, Intel GMA 500, Intel GMA 600, Intel GMA 900, Intel GMA X3500, Intel GMA X4500, Intel GMA X4500HD, Intel HD Graphics 2000, Intel HD Graphics 2500, Intel HD Graphics 3000, Intel HD Graphics 4000, Intel HD Graphics 4200, Intel HD Graphics 4400, Intel HD Graphics 4600, Intel HD Graphics 500, Intel HD Graphics 5000, Intel HD Graphics 505, Intel HD Graphics 510, Intel HD Graphics 515, Intel HD Graphics 520, Intel HD Graphics 530, Intel HD Graphics 5300, Intel HD Graphics 5500, Intel HD Graphics 5600, Intel HD Graphics 6000, Intel HD Graphics 610, Intel HD Graphics 615, Intel HD Graphics 620, Intel HD Graphics 630, Intel HD Graphics P3000, Intel HD Graphics P4000, Intel HD Graphics P4600, Intel HD Graphics P4700, Intel HD Graphics P530, Intel HD Graphics P5700, Intel HD Graphics P630, Intel Iris Graphics 5100, Intel Iris Graphics 540, Intel Iris Graphics 550, Intel Iris Graphics 6100, Intel Iris Plus Graphics 640, Intel Iris Plus Graphics 645, Intel Iris Plus Graphics 650, Intel Iris Plus Graphics 655, Intel Iris Pro Graphics 5200, Intel Iris Pro Graphics 580, Intel Iris Pro Graphics 6200, Intel Iris Pro Graphics P555, Intel Iris Pro Graphics P580, Intel Iris Pro Graphics P6300, Intel Iris Xe Max, Intel UHD Graphics 600, Intel UHD Graphics 605, Intel UHD Graphics 610, Intel UHD Graphics 620, Intel UHD Graphics 630, Intel UHD Graphics 710, Intel UHD Graphics 730, Intel UHD Graphics 750, Intel UHD Graphics 770, MOS Technology 8563, Mali-200, Mali-300, Mali-450, Mali-470, Mali-G1 Ultra, Mali-G31, Mali-G310, Mali-G51, Mali-G510, Mali-G52, Mali-G57, Mali-G610, Mali-G615, Mali-G620, Mali-G68, Mali-G71, Mali-G710, Mali-G715, Mali-G72, Mali-G720, Mali-G76, Mali-G77, Mali-T604, Mali-T622, Mali-T624, Mali-T628, Mali-T658, Mali-T678, Mali-T720, Mali-T820, Mali-T830, Mali-T860, Mali-T880, Matrox ALT-256, Matrox ALT-512, Matrox C420 LP, Matrox C680, Matrox C900, Matrox G100, Matrox G250, Matrox G450, Matrox G550, Matrox Impression, Matrox Impression Plus, Matrox Marvel G400-TV, Matrox Marvel G450 eTV, Matrox Millennium G200A, Matrox Millennium G250, Matrox Millennium G400 MAX, Matrox Millennium G450, Matrox Mystique 220, Matrox PG-1280, Matrox PG-640, Matrox QG-640, Matrox VG-640, Matrox m3D, Mobility Radeon 7000, Mobility Radeon 7500, Mobility Radeon 9000, Mobility Radeon 9200, Mobility Radeon 9500, Mobility Radeon 9550, Mobility Radeon 9600, Mobility Radeon 9600 Pro, Mobility Radeon 9800, Mobility Radeon HD 2300, Mobility Radeon HD 2400, Mobility Radeon HD 2400 XT, Mobility Radeon HD 2600, Mobility Radeon HD 2600 XT, Mobility Radeon HD 2700, Mobility Radeon HD 3000 series, Mobility Radeon HD 3100, Mobility Radeon HD 3200, Mobility Radeon HD 3400, Mobility Radeon HD 3410, Mobility Radeon HD 3430, Mobility Radeon HD 3450, Mobility Radeon HD 3470, Mobility Radeon HD 3600, Mobility Radeon HD 3650, Mobility Radeon HD 3670, Mobility Radeon HD 3850, Mobility Radeon HD 3850 X2, Mobility Radeon HD 3870, Mobility Radeon HD 3870 X2, Mobility Radeon HD 4200, Mobility Radeon HD 4225, Mobility Radeon HD 4250, Mobility Radeon HD 4270, Mobility Radeon HD 4330, Mobility Radeon HD 4530, Mobility Radeon HD 4550, Mobility Radeon HD 4570, Mobility Radeon HD 4650, Mobility Radeon HD 4670, Mobility Radeon HD 4830, Mobility Radeon HD 4860, Mobility Radeon HD 4870, Mobility Radeon HD 4870 X2, Mobility Radeon HD 5000 series, Mobility Radeon HD 5145, Mobility Radeon HD 5165, Mobility Radeon HD 530v, Mobility Radeon HD 5430, Mobility Radeon HD 5450, Mobility Radeon HD 545v, Mobility Radeon HD 5470, Mobility Radeon HD 550v, Mobility Radeon HD 560v, Mobility Radeon HD 5650, Mobility Radeon HD 565v, Mobility Radeon HD 5730, Mobility Radeon HD 5750, Mobility Radeon HD 5770, Mobility Radeon HD 5830, Mobility Radeon HD 5850, Mobility Radeon X1300, Mobility Radeon X1350, Mobility Radeon X1400, Mobility Radeon X1450, Mobility Radeon X1700, Mobility Radeon X1800, Mobility Radeon X1800 XT, Mobility Radeon X1900, Mobility Radeon X2300, Mobility Radeon X2500, Mobility Radeon X300, Mobility Radeon X600, Mobility Radeon X700, Mobility Radeon X800, Mobility Radeon X800 XT, Motorola MC6847, NVIDIA GeForce 2, NVIDIA GeForce 256, NVIDIA GeForce 3, NVIDIA TNT2 Ultra, NVIDIA NVS 2100M, NVIDIA NVS 4200M, NVIDIA NVS 5400M, NVIDIA GeForce RTX 3090, NVIDIA Quadro FX 4500, NVIDIA Quadro FX 4700 X2, NVIDIA Quadro FX 5600, NVIDIA Quadro FX 5800, NVIDIA TITAN X, PowerVR CLX2, PowerVR G6050, PowerVR G6060, PowerVR G6100, PowerVR G6110, PowerVR G6200, PowerVR G6230, PowerVR G6400, PowerVR G6430, PowerVR G6630, PowerVR GE7400, PowerVR GE7800, PowerVR GE8100, PowerVR GE8200, PowerVR GE8300, PowerVR GE8310, PowerVR GE8320, PowerVR GE8325, PowerVR GE8340, PowerVR GE8430, PowerVR GE9000, PowerVR GE9100, PowerVR GE9115, PowerVR GE9210, PowerVR GE9215, PowerVR GE9420, PowerVR GE9608, PowerVR GE9610, PowerVR GE9710, PowerVR GE9920, PowerVR GM9125, PowerVR GM9220, PowerVR GM9226, PowerVR GM9240, PowerVR GM9446, PowerVR GM9740, PowerVR GT7200, PowerVR GT7200 Plus, PowerVR GT7400, PowerVR GT7400 Plus, PowerVR GT7600, PowerVR GT7600 Plus, PowerVR GT7800, PowerVR GT7900, PowerVR GT8525, PowerVR GT8540, PowerVR GT9524, PowerVR GX5300, PowerVR GX6240, PowerVR GX6250, PowerVR GX6450, PowerVR GX6650, PowerVR GXA6850, PowerVR Kyro, PowerVR Kyro II, PowerVR Kyro II SE, PowerVR KYRO III, PowerVR MBX, PowerVR Midas3, PowerVR Neon 250, PowerVR PCX2, PowerVR PMX1, PowerVR SGX520, PowerVR SGX530, PowerVR SGX531, PowerVR SGX535, PowerVR SGX540, PowerVR SGX543, PowerVR SGX544, PowerVR SGX545, PowerVR2, ProSavage, Quadro 2000, Quadro 4000, Quadro 5000, Quadro 600, Quadro 7000, Quadro FX 1700, Quadro FX 3400, Quadro FX 3800, Quadro FX 4400, Quadro K2200, Quadro K2200M, Quadro K5000M, Quadro K5200, Quadro M1000M, Quadro M1200 Mobile, Quadro M2000M, Quadro M2200 Mobile, Quadro M3000M, Quadro M4000M, Quadro M5000, Quadro M5000M, Quadro M500M, Quadro M520 Mobile, Quadro M5500 Mobile, Quadro M600M, Quadro M620 Mobile, Quadro NVS 100, Quadro NVS 120M, Quadro NVS 160M, Quadro NVS 200, Quadro NVS 280, Quadro NVS 290, Quadro NVS 295, Quadro NVS 300, Quadro NVS 320M, Quadro NVS 50, Quadro NVS 510, Quadro NVS 810, Quadro P1000 Mobile, Quadro P2000 Mobile, Quadro P2200, Quadro P3000 Mobile, Quadro P3200 Mobile, Quadro P4000 Mobile, Quadro P4200 Mobile, Quadro P500 Mobile, Quadro P5000 Mobile, Quadro P5200 Mobile, Quadro P600, Quadro P600 Mobile, Quadro P620, Quadro RTX 3000 Mobile, Quadro RTX 4000 Mobile, Quadro RTX 5000 Mobile, Quadro RTX 6000 Mobile, Quadro T1000 Mobile, Quadro T1200 Mobile, Quadro T2000 Mobile, Quadro T500 Mobile, Quadro T550 Mobile, Quadro T600 Mobile, RTX 1000 Ada Generation Laptop GPU, RTX 2000 Ada Generation, RTX 2000 Ada Generation Laptop GPU, RTX 3000 Ada Generation Laptop GPU, RTX 3500 Ada Generation Laptop GPU, RTX 4000 Ada Generation Laptop GPU, RTX 4500 Ada Generation, RTX 500 Mobile Ada Generation, RTX 5000 Mobile Ada Generation, RTX A1000 Mobile, RTX A2000 Mobile, RTX A3000 Mobile, RTX A4000 Mobile, RTX A4500 Mobile, RTX A500 Mobile, RTX A5000 Mobile, RTX A5500 Mobile, RTX PRO 1000 Blackwell Mobile, RTX PRO 2000 Blackwell, RTX PRO 2000 Blackwell Mobile, RTX PRO 3000 Blackwell Mobile, RTX PRO 4000 Blackwell, RTX PRO 4000 Blackwell Mobile, RTX PRO 4500 Blackwell, RTX PRO 500 Blackwell Mobile, RTX PRO 5000 Blackwell Mobile, Radeon 3000 Graphics, Radeon 3100 Graphics, Radeon 320, Radeon 330, Radeon 340, Radeon 520, Radeon 530, Radeon 535, Radeon 540, Radeon 540X, Radeon 550X, Radeon 610, Radeon 620, Radeon 625, Radeon 630, Radeon 7100, Radeon 7200, Radeon 740M, Radeon 9100, Radeon 9100 Pro, Radeon 9250, Radeon 9250 SE, Radeon 9550, Radeon 9550 SE, Radeon 9600 SE, Radeon 9600 TX, Radeon 9650, Radeon 9700 TX, Radeon 9800 SE, Radeon 9800 XL, Radeon 9800 XXL, Radeon E2400, Radeon E4690, Radeon E6460, Radeon E6465, Radeon E6760, Radeon E8860, Radeon E8870, Radeon E8950, Radeon E9171, Radeon E9172, Radeon E9173, Radeon E9174, Radeon E9175, Radeon E9260, Radeon E9390, Radeon E9550, Radeon E9560, Radeon E9565, Radeon HD 2350, Radeon HD 2400, Radeon HD 2600, Radeon HD 2600 X2, Radeon HD 2900, Radeon HD 3300 Graphics, Radeon HD 3410, Radeon HD 3450, Radeon HD 3470, Radeon HD 3550, Radeon HD 3570, Radeon HD 3610, Radeon HD 3650, Radeon HD 3690, Radeon HD 3730, Radeon HD 3750, Radeon HD 3800 series, Radeon HD 3830, Radeon HD 3850 X2, Radeon HD 5400 series, Radeon HD 5450, Radeon HD 5500 series, Radeon HD 5550, Radeon HD 5570, Radeon HD 5600 series, Radeon HD 5670, Radeon HD 5700 series, Radeon HD 5750, Radeon HD 5770, Radeon HD 5800 series, Radeon HD 5830, Radeon HD 5850, Radeon HD 5900 series, Radeon HD 5970, Radeon HD 6300M, Radeon HD 6350, Radeon HD 6380G, Radeon HD 6450, Radeon HD 6480G, Radeon HD 6500M, Radeon HD 6520G, Radeon HD 6570, Radeon HD 6620G, Radeon HD 6670, Radeon HD 6750, Radeon HD 6770, Radeon HD 6790, Radeon HD 6800M, Radeon HD 6850, Radeon HD 6870, Radeon HD 6930, Radeon HD 6950, Radeon HD 6970, Radeon HD 6990, Radeon HD 6900 Series, Radeon HD 7350, Radeon HD 7450, Radeon HD 7470, Radeon HD 7510, Radeon HD 7570, Radeon HD 7670, Radeon HD 7700, Radeon HD 7730, Radeon HD 7750, Radeon HD 7770, Radeon HD 7790, Radeon HD 7800, Radeon HD 7850, Radeon HD 7870, Radeon HD 7870 XT, Radeon HD 7900, Radeon HD 7950, Radeon HD 7970, Radeon HD 7990, Radeon HD 8310G, Radeon HD 8350G, Radeon HD 8370D, Radeon HD 8410G, Radeon HD 8450G, Radeon HD 8470D, Radeon HD 8510G, Radeon HD 8550G, Radeon HD 8570D, Radeon HD 8610G, Radeon HD 8650G, Radeon HD 8670D, Radeon HD 8770, Radeon M300, Radeon Pro WX 3200, Radeon R5 220, Radeon R5 230, Radeon R5 235, Radeon R5 235X, Radeon R5 240, Radeon R5 310, Radeon R5 330, Radeon R5 340, Radeon R5 340X, Radeon R5 420, Radeon R5 430, Radeon R5 435, Radeon R7 240, Radeon R7 250, Radeon R7 250E, Radeon R7 250X, Radeon R7 260, Radeon R7 260X, Radeon R7 265, Radeon R7 340, Radeon R7 350, Radeon R7 350X, Radeon R7 370, Radeon R7 430, Radeon R7 435, Radeon R7 450, Radeon R9 270, Radeon R9 270X, Radeon R9 280, Radeon R9 280X, Radeon R9 285, Radeon R9 290, Radeon R9 360, Radeon R9 370, Radeon R9 370X, Radeon R9 380, Radeon R9 380X, Radeon R9 390, Radeon R9 390X, Radeon R9 Fury, Radeon R9 Nano, Radeon RX 455, Radeon RX 460, Radeon RX 470, Radeon RX 470D, Radeon RX 5300, Radeon RX 5300 XT, Radeon RX 5300M, Radeon RX 540, Radeon RX 540X, Radeon RX 550, Radeon RX 5500, Radeon RX 5500 XT, Radeon RX 5500M, Radeon RX 550X, Radeon RX 5600, Radeon RX 5600 XT, Radeon RX 5600M, Radeon RX 560X, Radeon RX 570, Radeon RX 5700, Radeon RX 5700 XT, Radeon RX 5700M, Radeon RX 570X, Radeon RX 580X, Radeon RX 590, Radeon RX 640, Radeon RX 6400, Radeon RX 9050, Radeon RX 9060, Radeon RX 9060 XT, Radeon RX 9070, Radeon RX 9070 GRE, Radeon RX 9070 XT, Radeon X550, Radeon X600 XT, Radeon X800 GT, Radeon X800 GTO, Radeon X800 XT Platinum Edition, ATI Rage Mobility M3, ATI Rage Mobility M4, Rainbow III, Rendition Vérité 2200, Rendition Vérité V1000, S3 801, S3 805, S3 805i, S3 805p, S3 924, S3 928, S3 928P, S3 Savage 2000, S3 Savage 3D, S3 Trio32, S3 ViRGE/MX, S3 Vision864, S3 Vision868, S3 Vision964, S3 Vision968, S3 Savage XP, SiS 305, SiS 530, SiS 620, SiS 6306, Spectre 1000, Spectre 2000, Spectre 3000, Sun CG5, S3 SuperSavage, TMS34020, NVIDIA Tesla C2050, NVIDIA Tesla C2070, Toshiba T6950, Tseng Labs ET4000/W32i, Tseng Labs ET4000/W32p, Velocity 100, Velocity 200, Vermont Microsystems IM-1024, Vermont Microsystems IM-640, VideoLogic Apocalypse 3D, VideoLogic Apocalypse 3Dx, VideoLogic Apocalypse 5D Sonic, 3dfx Voodoo 4 4500, 3dfx Voodoo 5 5000, 3dfx Voodoo 5 6000, 3dfx Voodoo3 2000, 3dfx Voodoo3 3000, 3dfx Voodoo4 4000, 3dfx Voodoo4 4800, Voodoo4-2 4000, Voodoo4-2 4200, Western Digital PWGA-1, XGI Volari V3 XT.
- Folded into an existing answer as an alias (74): 3D Rage II+ -> ATI Rage, ATI Mach 64 CT -> ATI Mach, ATI Mach 64 CX -> ATI Mach, ATI Mach 64 GX -> ATI Mach, ATI Mach 64 VT -> ATI Mach, ATI Mach 64 VT2 -> ATI Mach, ATI Mach 64 VT4 -> ATI Mach, ATI Radeon (R100) -> Radeon, GeForce 6800 GT AGP -> GeForce 6, GeForce 6800 Ultra AGP -> GeForce 6, GeForce 7600 GS AGP -> GeForce 7600 GS, GeForce 8800 GTS 320 -> GeForce 8, GeForce 8800 GTS 640 -> GeForce 8, GeForce GT 710 OEM -> GeForce GT 710, GeForce RTX 3070 Ti Mobile -> GeForce RTX 30, GeForce RTX 3080 12GB -> GeForce RTX 30, GeForce RTX 3080 Mobile -> GeForce RTX 30, GeForce RTX 3080 Ti Mobile -> GeForce RTX 30, GeForce RTX 4060 Laptop -> GeForce RTX 40, GeForce RTX 4060 Mobile -> GeForce RTX 40, GeForce RTX 4070 Laptop -> GeForce RTX 40, IMG BXS-2-32 -> PowerVR, IMG BXS-32-1024 -> PowerVR, IMG BXS-4-32 -> PowerVR, IMG BXS-4-64 -> PowerVR, IMG BXS-8-256 -> PowerVR, IMG BXT-16-512 -> PowerVR, IMG BXT-32-1024 -> PowerVR, IMG CXM-2-64 -> PowerVR, IMG CXM-4-128 -> PowerVR, IMG CXM-4-64 -> PowerVR, IMG DXD-72-2304 -> PowerVR, IMG DXS-48-1536 -> PowerVR, IMG DXS-8-256 -> PowerVR, IMG DXT-48-1536 -> PowerVR, IMG DXT-64-2048 -> PowerVR, IMG DXT-72-2304 -> PowerVR, IMG DXT-8-256 -> PowerVR, IMG DXTP-48-1536 -> PowerVR, IMG DXTP-64-2048 -> PowerVR, IMG DXTP-72-2304 -> PowerVR, IMG EXT-16-512 -> PowerVR, IMG EXT-24-768 -> PowerVR, IMG EXT-32-1024 -> PowerVR, IMG EXT-48-1536 -> PowerVR, IMG EXT-64-2048 -> PowerVR, IMG EXT-8-256 -> PowerVR, Intel 82750DA -> Intel i750, Intel 82750DB -> Intel i750, Intel 82750PA -> Intel i750, Intel 82750PB -> Intel i750, Intel 82750PD -> Intel i750, Intel Iris Xe Graphics -> Iris Xe Graphics, Matrox G200 MMS -> Matrox G200, Matrox G200A -> Matrox G200, Matrox G200e -> Matrox G200, Matrox G200eH -> Matrox G200, Matrox G200eH3 -> Matrox G200, Matrox G200eH5 -> Matrox G200, Matrox G200eR -> Matrox G200, Matrox G200eR2 -> Matrox G200, Matrox G200eV -> Matrox G200, Matrox G200eW -> Matrox G200, Matrox G200eW3 -> Matrox G200, Matrox G200se -> Matrox G200, RTX PRO 6000 Blackwell Max-Q Workstation Edition -> RTX PRO Blackwell, Radeon R5/R7/R9 200 series -> Radeon 200, S3 911A -> S3 86C911, TMS9118 -> TMS9918, TMS9128 -> TMS9918, TMS9129 -> TMS9918, TMS9928A -> TMS9918, TMS9929A -> TMS9918, Tseng Labs ET4000AX -> Tseng Labs ET4000.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graphics-card.md: 13.
- Left for you in the Inbox: 50 (50 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:08 UTC (Sonnet; its 14 unsure to Opus, which answered 13; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (53 more, 2 more flagged); flagged (stayed in the Inbox): Viola (Viola is a PlayStation 5 Pro GPU codename/SoC label listed in the AMD GPU list, a one-off internal codename and not a graphics card product; the AMD Instinct page listing is a namesake.); Adreno 726 (A specific model internally called Adreno 726 is the Adreno X1-45, which is a variant of the Adreno family; it has no article of its own and is a sub-model of an entry already covered by Adreno. Judged as a one-off internal label.); ASPEED AST2500 (A BMC management chip with basic 2D VGA, not a graphics card product people name; no source evidence, so unsure it counts.); Adreno 741 (Internal name/alias of Adreno X1-85, a specific model of the Adreno line; covered by Adreno. Source line is a prose fragment.); Latte (Latte is the Wii U's GPU die codename/internal label, not a sold graphics-card product or line; the bare name also collides with the drink.); Oberon (Oberon is the PS5 APU's chip codename (Oberon (PlayStation 5)), a one-off internal label with no product line of its own; out per scope's codename rule.))

- Accepted into their suggested tiers as (auto), no source names them (67): All-in-Wonder Radeon 8500 DV, All-in-Wonder HD, GammaChrome S18 CE, GammaChrome S18 Pro, GeForce 6150LE, GeForce 6150SE, GeForce 8500, PowerVR MBX Lite, Radeon HD 2400 Pro, Radeon HD 2400 XT, Radeon HD 2600 Pro, Western Digital WD9500, AMD Instinct MI325X, AMD Instinct MI355X, ASPEED AST2400, ATI Graphics Solution, Biren BR100, Biren BR104, Chips and Technologies 65550, DEC TGA, Flipper, Glenfly Arise, Graphics Synthesizer, IBM GXT4500P, Innosilicon Fantasy One, Jingjia Micro JM7200, Jingjia Micro JM9271, Jingjia Micro JM5400, Macintosh Display Card 8•24, Macintosh Display Card 8•24 GC, Moore Threads MTT S3000, Moore Threads MTT S4000, Moore Threads MTT S70, Moore Threads MTT S80, NV2A, NeoMagic MagicGraph 256, NeoMagic MagicGraph 256AV, Oak Technology OTI-077, Picasso II, Picasso IV, Piccolo SD64, Reality Coprocessor, Retina Z3, S3 Savage4, SGI Newport, SiS 315, Sigma Color 400, Sun CG3, Sun GX, Sun ZX, Trident Blade3D, Trident TGUI9440, Tseng Labs ET6000, VBoxVGA, VIA UniChrome, Vivante GC2000, XGI Volari Z7, ramfb, AMD Instinct MI100, AMD Instinct MI210, AMD Instinct MI250, AMD Instinct MI300A, Radeon Vega Frontier Edition, AMD Radeon HD 4000 series, AMD Radeon HD 5000 series, Radeon Instinct MI60, Radeon Sky series.
- Folded into an existing answer as an alias (19): GeForce 6200 AGP -> GeForce 6200, GeForce 6200 LE 512 -> GeForce 6200, GeForce 6200 PCI -> GeForce 6200, GeForce 6800 LE AGP -> GeForce 6, GeForce 7300 GT AGP -> GeForce 7300 GT, GeForce 7600 GT AGP -> GeForce 7600 GT, GeForce 7900 GS AGP -> GeForce 7900 GS, GeForce 7950 GT AGP -> GeForce 7950 GT, GeForce GT 720 OEM -> GeForce GT 720, GeForce GT 740 OEM -> GeForce GT 740, GeForce GTX 745 OEM -> GeForce GTX 745, GeForce RTX 4050 Mobile -> GeForce RTX 4050, GeForce RTX 4080 Mobile -> GeForce RTX 40, GeForce RTX 4090 Mobile -> GeForce RTX 40, Motorola MC6847Y -> Motorola 6847, Motorola MC6847T1 -> Motorola 6847, RTX PRO 4000 Blackwell SFF Edition -> RTX PRO 4000 Blackwell, Radeon RX 5700 XT 50th Anniversary Edition -> Radeon RX 5700 XT, Mach -> ATI Mach.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graphics-card.md: 5.
- Left for you in the Inbox: 26 (26 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): GeForce 9200M -> GeForce 9200M GS, GeForce RTX 3080 16GB -> GeForce RTX 30, Radeon DDR -> Radeon 7200, S3 Graphics 4300E -> Chrome 430.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graphics-card.md: 6.
- Left for you in the Inbox: 16 (16 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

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
| plan | pending |  |
| harvest | pending |  |
| filter | pending |  |
| compare | pending |  |
| escalate | pending |  |
| merge | pending |  |
| aliases | failed | 718 |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-22 05:07 UTC by scripts/bank/pipeline.py (stages built by pipeline none). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion-wt-opus56/scripts/bank/alias-pass.py graphics-card` exited 1: graphics-card: FAILED: graphics-card: aliases still fail the matcher after dropping the first failures (they are written: drop them with bankedit.drop_aliases): {('GeFo**

### Gates

| gate | result | detail |
|---|---|---|
| answer count | PASS | 1483 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 73 | 73 |
| Memory leak | 170 | 170 |
| Race condition | 490 | 490 |
| Heisenbug | 742 | 742 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 50.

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
| plan | pending |  |
| harvest | pending |  |
| filter | pending |  |
| compare | pending |  |
| escalate | pending |  |
| merge | pending |  |
| aliases | failed | 276 |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
