# Scope: Name a GPU microarchitecture
id: gpu-microarchitecture · by: claude (draft: the owner may veto any line)

A named hardware design generation of a graphics processing unit (GPU) or GPU-like parallel accelerator, as a vendor or researchers name it: the architecture family an end-user GPU, data-centre accelerator or research design belongs to. Not the product (a specific card or SKU), not the chip die, and not the programming API that targets it.

## Sub-kinds
- NVIDIA: named architecture generations, e.g. Tesla, Fermi, Kepler, Maxwell, Pascal, Volta, Turing, Ampere, Ada Lovelace, Hopper, Blackwell
- AMD consumer and compute: GCN, RDNA, CDNA, TeraScale, Vega, Navi (as a family name), Polaris
- Intel graphics: Gen (Gen9, Gen11), Xe, Xe-HPG, Xe2 (Alchemist and Battlemage are product lines on Xe-family designs; list the architecture names)
- Mobile and embedded GPUs: Mali (Midgard, Bifrost, Valhall, Immortalis), PowerVR (Rogue, Series6, Series8), Adreno (Qualcomm's named generations), Apple GPU families (G13, G14, G15, G16 as named in Metal feature sets)
- Console and legacy vendor designs: Xenos, RSX, Latte, Maxwell-based Switch GPU (Tegra X1); Voodoo, Rage, Radeon R100–R500 generations, GeForce 256-era names
- Historical and research parallel designs: Larrabee, Intel Knights Corner/Knights Landing (as GPU-like accelerators), Cell SPE arrays (only where the architecture is named), Cerebras and Graphcore IPU generations
- Vendor-named microarchitecture families for AI accelerators: Tensor Core generations named as architectures, Google TPU generations only if the vendor calls them a microarchitecture
- Shader or ISA-level named designs: RDNA-based, NV-SM families (Streaming Multiprocessor generations named as architectures)

## In
- Vendor-named generations of GPUs and GPU-like accelerators, current or historical, across NVIDIA, AMD, Intel, Arm, Imagination, Qualcomm, Apple, Sony/Microsoft/Nintendo consoles and research chips.
- Named sub-families a vendor uses as an architecture name (Pascal, Maxwell, GCN, RDNA, Xe-HPG, Valhall).
- Named microarchitecture lines that appear in a vendor's docs, a paper or a driver source tree, even when the product marketing uses a different name.

## Out
- Product and SKU names: GeForce RTX 4090, Radeon RX 7900 XTX, Tesla V100, Arc A770, Adreno 740, Mali-G78 (the SKU; the family is Valhall).
- Chip die or silicon codenames used only for a single chip: GA102, AD102, Navi 31, GB202, Tahiti, Hawaii, Pitcairn.
- Graphics APIs and shading languages: Vulkan, DirectX, OpenGL, Metal, CUDA, HLSL, GLSL, ROCm, oneAPI.
- Internal units and terms: CUDA core, Streaming Multiprocessor, compute unit, Tensor Core, RT core, warp, wavefront, SIMT.
- Memory standards and interconnects: GDDR6X, HBM3, NVLink, Infinity Fabric, PCIe.
- Driver, firmware and software-release names: Game Ready drivers, Adrenalin, Catalyst, Mesa radeonsi.
- CPU microarchitectures with integrated graphics (Skylake, Zen) unless the GPU block is itself the named architecture.

## Examples
- off-by-one: Pascal, Turing, Ampere, Hopper, RDNA
- npe: Maxwell, Volta, Xe-HPG, Valhall, Larrabee
- leak: Fermi, GCN, Adreno, Knights Landing, Ada Lovelace
- race: Tesla, Kepler, Vega, PowerVR Rogue, Xenos
- heisenbug: TeraScale, Gen9, Midgard, Latte, Graphcore IPU
