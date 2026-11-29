# Scope: Name an Intel microarchitecture
id: intel-microarchitecture · by: claude (draft: the owner may veto any line)

A named processor core design that Intel created and documented, from the i486 era to today's chips, including the codenames it used internally and publicly for each generation, refresh, and low-power or accelerator line. The prompt asks for the design itself (the codename or name of the core), not a product, brand, platform, or feature built on it.

## Sub-kinds
- P5 and P6 family: Pentium (P5), Pentium Pro, Klamath, Deschutes, Katmai, Coppermine, Tualatin
- NetBurst: Willamette, Northwood, Prescott, Tejas (cancelled successor, but documented)
- Mobile and low-power: Banias, Dothan, Yonah, Silvermont, Goldmont, Tremont, Gracemont
- Core line, desktop and server: Nehalem, Westmere, Sandy Bridge, Ivy Bridge, Haswell, Broadwell, Skylake, Kaby Lake, Coffee Lake, Comet Lake, Rocket Lake, Ice Lake, Tiger Lake, Alder Lake, Raptor Lake
- Accelerator and many-core: Knights Ferry, Knights Corner, Knights Landing, Knights Mill
- Itanium (IA-64) cores: Merced, McKinley, Poulson
- Named refreshes of a core design, when Intel's own documents name them as a design: Cascade Lake, Whiskey Lake, Cannon Lake

## In
- Codenames Intel's own documentation, optimisation manuals, or public launches use for a core design (Skylake, Haswell, Tremont).
- Named refreshes and derivatives Intel documents as their own design (Comet Lake, Coffee Lake, Westmere).
- Cancelled designs that Intel publicly named and documented (Tejas, Merced).
- Designs from every Intel line: desktop, server, mobile, Atom, Itanium, and Xeon Phi.

## Out
- Brand and product names: Pentium, Core, Atom, Celeron, Xeon, Core i7, Pentium 4.
- Platforms, sockets and chipsets: LGA1151, X299, Skylake-SP, 8-series chipset, Intel Management Engine.
- Process nodes and fabrication names: 14nm, Intel 7, Intel 4, FinFET.
- Instruction-set extensions and features: AVX-512, SSE4, TSX, AMX, Hyper-Threading, Turbo Boost, the uop cache, the Loop Stream Detector.
- Integrated and discrete GPU architectures: Gen9, Xe, Xe-LP, Arc, Alchemist. These belong to the GPU-microarchitecture prompt.
- Individual SKUs, steppings and die revisions: i7-6700K, Prescott 2M, C0 stepping.
- Non-Intel designs, including AMD Zen, Cyrix and VIA cores, even when they are x86.

## Examples
- off-by-one: Skylake, Haswell, Sandy Bridge, NetBurst, Nehalem
- npe: Goldmont, Tremont, Silvermont, Knights Landing, Bonnell
- leak: Westmere, Kaby Lake, Cannon Lake, Coppermine, Dothan
- race: Banias, Yonah, Knights Corner, Tiger Lake, Broadwell
- heisenbug: Tualatin, Katmai, Willamette, Tejas, Merced
