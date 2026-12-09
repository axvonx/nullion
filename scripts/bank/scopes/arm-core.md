# Scope: Name an ARM core
id: arm-core · by: claude (draft: the owner may veto any line)
subtitle: A specific CPU core design, not a chip or family (no Cortex-M, ARM11); licensee cores count

A named CPU core design from the ARM architecture family: ARM Holdings' own Cortex, Neoverse and classic ARM cores, plus custom cores that licensees such as Apple, Qualcomm and Nvidia built on ARM's architecture. Count the core by its model name as experts write it in technical reference manuals, datasheets, kernel sources or papers. The chip, board, GPU, interconnect and instruction set around a core do not count.

## Sub-kinds
- Cortex-A application cores: Cortex-A5, Cortex-A9, Cortex-A53, Cortex-A72, Cortex-A78, in phones, boards and laptops.
- Cortex-X performance cores: Cortex-X1, Cortex-X4, the top-clocked tier of big.LITTLE-style designs.
- Cortex-R real-time cores: Cortex-R4, Cortex-R5, Cortex-R52, in brake, storage and automotive controllers.
- Cortex-M microcontroller cores: Cortex-M0, Cortex-M3, Cortex-M4, Cortex-M7, Cortex-M33, Cortex-M55.
- Neoverse server and infrastructure cores: Neoverse N1, Neoverse N2, Neoverse V1.
- Classic ARM cores: ARM1, ARM2, ARM3, ARM6, ARM7TDMI, ARM9TDMI, ARM926EJ-S, ARM1176JZF-S (the ARM11 core).
- Early licensed ARM cores: StrongARM, XScale (Intel, from DEC's StrongARM design).
- Custom ARM-architecture cores from licensees: Apple Firestorm and Icestorm, Qualcomm Kryo, Nvidia Carmel.

## In
- Any named core design from the ARM architecture, current or historical, including Cortex, Neoverse and classic cores.
- Licensee custom cores that experts name as cores (Firestorm, Kryo, Carmel).
- A core by its model name alone when that is how people say it (A72, M4).

## Out
- Chips and SoCs built around cores: Snapdragon, Exynos, Apple M1, BCM2711, the Raspberry Pi board.
- Family names with no model number: Cortex-A, Cortex-M, Neoverse, ARM9, ARM11 as a family.
- Architecture versions and instruction sets: ARMv7, ARMv8-A, Thumb, NEON, SVE, TrustZone.
- Non-CPU IP: Mali GPUs, Ethos NPUs, CoreLink interconnects, CoreSight tracing, the GIC.
- Registers, errata and configuration names: MIDR_EL1, CPUECTLR, a specific erratum number.
- Companies and the architecture's own name: Arm Holdings, ARM Ltd, "ARM" on its own.
- Per-instance names such as "core 0" or a cluster label.

## Examples
- off-by-one: Cortex-A53, Cortex-M3, Cortex-A72
- npe: Cortex-M0, Cortex-R52, Neoverse N1, ARM7TDMI
- leak: ARM9TDMI, StrongARM, XScale, ARM1176JZF-S
- race: Cortex-X1, Neoverse V1, Cortex-A5, Kryo
- heisenbug: ARM1, ARM2, ARM6, Carmel

## Rulings
- 2026-12-09 · ARM Cortex-M is a family, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-09 · ARM11 is a family, not one answer: out until the redirect exists · by: align · owner may veto

## Levels
- ARM Cortex-M: family → redirect (not built yet; no guess spent)
- ARM11: family → redirect (not built yet; no guess spent)
