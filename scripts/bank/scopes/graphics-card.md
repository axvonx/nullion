# Scope: Name a graphics card
id: graphics-card · by: claude (draft: the owner may veto any line)

A discrete or integrated GPU product, product line or family that people name when they talk about graphics hardware: add-in cards, the chips on them, and historical display adapters, from any vendor and any era. Includes named designs in codebases, docs and papers (Mesa and Linux driver docs, X.Org and FreeBSD drivers, vendor whitepapers, retro-PC references). Not only current NVIDIA/AMD gaming cards.

## Sub-kinds
- NVIDIA GeForce and workstation: GeForce 256, GeForce 8800 GTX, RTX 4090, Quadro, RTX A6000, TITAN, Riva TNT
- NVIDIA datacenter: Tesla, V100, A100, H100, Blackwell B200
- AMD/ATI Radeon and pro: Radeon 9700 Pro, HD 5870, RX 7900 XTX, Vega, FirePro, Radeon Instinct, MI300X, ATI Rage
- Intel: Intel i740, GMA, HD Graphics, Iris Xe, Arc A770, Ponte Vecchio
- 3D accelerators (1990s): 3dfx Voodoo, Voodoo2, Matrox Mystique, S3 ViRGE, PowerVR, Rendition Verite, Permedia
- PC display adapters: MDA, CGA, EGA, VGA, Hercules, IBM 8514/A, S3 Trio64, Cirrus Logic GD5446, Tseng ET4000
- integrated and mobile GPUs: Apple M-series GPU, Adreno, Mali, VideoCore, Tegra, PowerVR SGX, AMD APU graphics
- workstation and legacy: SGI InfiniteReality, Sun Creator3D, 3Dlabs Wildcat, Matrox Millennium
- virtual GPUs: VMware SVGA II, virtio-gpu, QXL, Bochs VBE adapter

## In
- A product line, family or series by its common name (GeForce, Radeon, Voodoo).
- A specific model when it is a named product people refer to (RTX 3080, RX 580, GTX 1080 Ti).
- Compute accelerators sold as GPUs (A100, H100, MI300X), since they are named graphics-card lineages.
- Historical text-only and 2D adapters (MDA, CGA, VGA) and virtual adapters that emulate a graphics card.
- Mobile and integrated GPU families (Adreno, Mali, Intel Iris) as hardware names.

## Out
- GPU microarchitectures (Pascal, Fermi, Ada Lovelace, RDNA, Xe): the live gpu-microarchitecture category has them (split by Claude 2026-12-02 so the two days do not share answers; the owner may veto).
- Vendors alone (NVIDIA, AMD, Intel): name the card, not the company.
- Graphics APIs and driver stacks (OpenGL, Vulkan, CUDA, Mesa, nouveau, amdgpu).
- Chip codenames used only as one-off internal labels with no product (GK110 die number, NV40 as a bare die ID); the product line they ship in counts.
- Board-partner SKUs and per-vendor variants (ASUS ROG Strix RTX 4090, EVGA FTW3): name the GPU, not the partner board.
- Shader or render features (ray tracing cores, tensor cores, CUDA cores).
- Non-graphics accelerators: TPUs, NPUs, FPGAs, crypto ASICs, sound and network cards.
- Monitors, display connectors and standards (HDMI, DisplayPort), and video modes (1080p, SVGA as a resolution).
- A single physical card or a serial number: name the model, not the instance.

## Examples
- off-by-one: GeForce, Radeon, Voodoo, VGA, RTX 4090
- npe: GTX 1080, Quadro, Radeon HD 5870, Intel Arc, Matrox Millennium
- leak: Riva TNT, ATI Rage, S3 ViRGE, Iris Xe, Tesla V100, Adreno
- race: Rendition Verite, Cirrus Logic GD5446, VideoCore, QXL, FirePro, Hercules
- heisenbug: IBM 8514/A, Permedia, SGI InfiniteReality, Bochs VBE adapter, Tseng ET4000
