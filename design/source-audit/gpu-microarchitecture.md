# Source audit: gpu-microarchitecture (Name a GPU microarchitecture)

Status draft, 72 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Vendor-named microarchitecture families for AI accelerators · ~2 in bank · 9 verified missing

Missing: Wormhole, Blackhole, Gaudi, Trainium, Inferentia, Trillium, Ironwood, DaVinci, Groq LPU

- ~ github `tenstorrent/tt-metal tt_metal/hw/inc`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: api, experimental, hostdev, internal

## Intel graphics · ~9 in bank · 8 verified missing

Missing: Gen6, Gen8, Gen10, Xe-HP, Xe-LPG, Xe3, Alchemist, Battlemage

- ~ wiki `Category:Intel graphics`: 18 entries, 2 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: 3Dlabs, Accelerated Graphics Port, Chips and Technologies, Dynamic video memory technology, Flexible Display Interface, Intel 2700G, Intel 810, Intel Arc, Intel GMA, Intel Graphics Technology
- ~ local `kernel/linux-src/drivers/gpu/drm/i915`: 3 entries, 0 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, Kconfig, Kconfig.profile
- ~ local `kernel/linux-src/drivers/gpu/drm/xe`: 3 entries, 0 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, Kconfig, Kconfig.profile

## AMD consumer and compute · ~23 in bank · 6 verified missing

Missing: Terascale 2, Terascale 3, CDNA 2, CDNA 3, CDNA 4, RDNA 3.5

- ✓ wiki `Category:AMD microarchitectures`: 29 entries, 7 already in the bank, 22 new. New: AMD 10h, AMD K12, AMD K5, AMD K6, AMD K8, AMD K9, Athlon, Bobcat, Bulldozer, Excavator
- ~ local `kernel/linux-src/drivers/gpu/drm/radeon`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ✗ local `kernel/linux-src/drivers/gpu/drm/amd/include/asic_reg`: no such path under ~/nullion-corpora

## Historical and research parallel designs · ~5 in bank · 5 verified missing

Missing: PixelFlow, Pixel-Planes, PowerVR CLX2, Wormhole, Blackhole


## Shader or ISA-level named designs · ~2 in bank · 5 verified missing

Missing: PTX, SASS, AMDIL, HSAIL, SPIR-V

- ✗ local `src/llvm/lib/Target/AMDGPU`: no such path under ~/nullion-corpora
- ✗ local `src/llvm/lib/Target/NVPTX`: no such path under ~/nullion-corpora

## Mobile and embedded GPUs · ~14 in bank · 4 verified missing

Missing: Utgard, Xclipse, PowerVR Series7XT, Vivante GC

- ~ local `kernel/linux-src/drivers/gpu/drm/panfrost`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/drivers/gpu/drm/panthor`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig
- ~ local `kernel/linux-src/drivers/gpu/drm/imagination`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig

## Console and legacy vendor designs · ~4 in bank · 4 verified missing

Missing: Flipper, Hollywood, NV2A, Liverpool


## NVIDIA · ~17 in bank · 1 verified missing

Missing: Fahrenheit

- ✓ wiki `Category:Nvidia microarchitectures`: 17 entries, 17 already in the bank, 0 new
- ✗ local `kernel/linux-src/drivers/gpu/drm/nouveau/nvkm/engine/gr`: no such path under ~/nullion-corpora
