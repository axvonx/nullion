# Scope: Name a system on a chip
id: system-on-chip · by: claude (draft: the owner may veto any line)
subtitle: The chip itself, not a board or device (Raspberry Pi), a CPU core (XScale), or 8051

A named integrated circuit design or product line that puts a processor and most of a computer's other subsystems (memory controllers, I/O, graphics, radios, accelerators) on one die or package, in any era, architecture or market: phones, PCs, servers, microcontrollers, embedded and FPGA boards, and open-source research cores. The answer is the SoC's name, either a specific chip (Apple M1, Exynos 2400) or a named family or kind (Snapdragon, Raspberry Pi's BCM2711, OMAP, RISC-V Rocket Chip). It is not a bare CPU core, a board, a device that uses the chip, or a software platform.

## Sub-kinds
- mobile application processors: Snapdragon 8 Gen 3, Apple A17 Pro, Exynos 2400, Kirin 9000, Dimensity 9300, Tensor G4, OMAP 3430, Tegra X1
- desktop and laptop SoCs: Apple M1/M2/M4, Snapdragon X Elite, Intel Lunar Lake, AMD Ryzen Z1, Microsoft SQ1
- server and data-center SoCs: AWS Graviton4, Ampere Altra, Intel Xeon D, Marvell ThunderX2, Fujitsu A64FX, NVIDIA Grace
- single-board computer SoCs: Broadcom BCM2711, Rockchip RK3588, Allwinner H6, Amlogic S905, i.MX 8M, NVIDIA Jetson Orin
- microcontroller and IoT SoCs: ESP32, nRF52840, STM32WB, RP2040, Nordic nRF5340, TI CC2640, Silicon Labs EFR32
- console and gaming SoCs: PS5's Oberon, Xbox Series X's Scarlett, Nintendo Switch's Tegra X1, Steam Deck's Aerith, Cell Broadband Engine
- FPGA and hybrid SoCs: Xilinx Zynq-7000, Zynq UltraScale+ MPSoC, Intel Cyclone V SoC, Microchip PolarFire SoC, Versal
- open-source and research SoCs: Rocket Chip, PULPino, Ibex-based OpenTitan, LiteX SoCs, BOOM, OpenPiton
- network, automotive and embedded SoCs: Broadcom BCM5871X, Marvell Octeon, NXP Layerscape, Tesla FSD chip, Mobileye EyeQ5, Qualcomm Snapdragon Ride

## In
- Any era: the 1990s embedded SoCs (StrongARM SA-1100, Cirrus Logic EP7312, Motorola DragonBall) count as much as 2020s ones.
- Named families and individual chips alike (Snapdragon, Snapdragon 8 Gen 3), and codenames with SoC meaning (Apple's T2, Tesla's HW3).
- Microcontrollers with integrated radios, memory and peripherals (ESP32, RP2040, nRF52840) when documented as an SoC or clearly the whole computer on one chip.
- FPGA SoCs and soft-core SoC designs described in papers or repos (LiteX, Rocket Chip, PULPino).
- Chiplet or multi-die packages sold as one SoC (Apple M1 Ultra, AMD Ryzen APUs, Intel Meteor Lake).
- Accelerator and DPU chips that integrate cores with I/O (NVIDIA BlueField-3, Google Edge TPU SoC, Hailo-8).
- TI MSP430 (align 2026-12-14: MCU family like the accepted MSP432 and Tiva families.)
- Atmel AVR (align 2026-12-14: MCU family; ATmega328P is already an answer.)
- Freescale ColdFire (align 2026-12-14: Integrated embedded MCU family, like the accepted PowerQUICC.)
- Microchip PIC (align 2026-12-14: Iconic MCU family; PIC32 is already an answer.)
- Renesas H8 (align 2026-12-14: MCU family with on-chip memory and peripherals.)
- Renesas RL78 (align 2026-12-14: MCU family like the accepted RA4 and STM32 families.)
- Renesas RX (align 2026-12-14: MCU family like the accepted RA4 and STM32 families.)
- Renesas M16C (align 2026-12-14: MCU family with integrated memory and peripherals.)
- Zilog Z8 (align 2026-12-14: Historical single-chip microcontroller family, per the historical ruling.)
- Renesas R8C (align 2026-12-14: MCU family with integrated memory and peripherals.)
- Renesas RH850 (align 2026-12-14: Automotive MCU family; Renesas RA families are already accepted.)
- Zilog eZ8 Encore! (align 2026-12-14: MCU family with on-chip flash and peripherals.)
- Zilog eZ80 (align 2026-12-14: MCU family with integrated memory and peripherals.)
- Infineon C166 (align 2026-12-14: MCU family with integrated peripherals.)
- NEC V850 (align 2026-12-14: MCU family with integrated memory and peripherals.)
- Intel MCS-48 (align 2026-12-14: Historical single-chip computer family, in under the historical ruling.)
- Motorola 6805 (align 2026-12-14: Historical single-chip computer family, in under the historical ruling.)
- Motorola 68HC11 (align 2026-12-14: MCU family with on-chip memory and I/O.)
- Intel MCS-96 (align 2026-12-14: Single-chip MCU family, like the accepted STM32 and LPC families.)
- NEORV32 (align 2026-12-14: Open-source RISC-V SoC project with integrated peripherals.)
- Ricoh 2A03 (align 2026-12-14: Whole-system chip with CPU and APU; historical sense counts.)
- Intel Elkhart Lake (align 2026-12-14: Atom SoC for embedded, like other accepted Atom SoCs.)
- Intel Panther Lake (align 2026-12-14: Client SoC like Lunar Lake and Meteor Lake.)
- NEC V25 (align 2026-12-14: Microcontroller-style CPU with integrated peripherals; historical SoC.)
- Ricoh 5A22 (align 2026-12-14: SNES CPU with integrated DMA and I/O; historical sense counts.)
- Intel Apollo Lake (align 2026-12-14: Atom SoC, same kind as other accepted Atom SoCs.)
- Intel Tunnel Creek (align 2026-12-14: Atom E600 embedded SoC, an integrated system.)
- Intel Wildcat Lake (align 2026-12-14: Client SoC like Lunar Lake and Meteor Lake.)
- Intel Cloverview (align 2026-12-14: Atom Z2760 SoC, an integrated system.)
- Intel Avoton (align 2026-12-14: Atom C2000 server SoC, an integrated system.)
- Intel Cherry Trail (align 2026-12-14: Atom SoC, same kind as other accepted Atom SoCs.)
- Intel Twin Lake (align 2026-12-14: Distinct 2025 refresh line; the bank lists refreshes separately, like Snapdragon 860.)
- Sharp LR35902 (align 2026-12-14: Game Boy SoC with CPU, sound and I/O on one die.)

## Out
- Bare CPU cores and ISAs with no system around them, or made by many vendors with no single chip (Cortex-A78, Zen 4 core, RISC-V, ARMv8, 8051): name the SoC that contains them. A single-chip family with its own on-chip memory and peripherals (MSP430, AVR, PIC) does count.
- Standalone CPUs, GPUs or memory with no other system blocks on the die (Intel Core i9-13900K desktop CPU without integrated system, NVIDIA RTX 4090, DRAM chips), and core families rather than one specific chip (StrongARM, XScale). A CPU with integrated I/O, audio or controllers, like Ricoh 2A03 or Apollo Lake, does count.
- Boards, devices and products that merely use a SoC (Raspberry Pi 4, iPhone 15, Pixel 8, Arduino Uno): name the chip, not the product.
- Chipset or southbridge chips that only add I/O to a separate CPU (Intel PCH, AMD X570).
- Bus, interconnect and IP blocks inside an SoC (AMBA AXI, ARM CoreLink, Mali-G78 GPU, Apple Neural Engine).
- Software stacks, boot firmware or BSPs for a SoC (Android, U-Boot, ESP-IDF, Raspberry Pi OS).
- Per-instance silicon and variants (a single die, a stepping, a binned part like "M1 with 7 GPU cores"): name the model or family.
- Fictional or unannounced chips with no public docs, datasheet or paper.

## Rulings
- 2026-12-07 · the historical sense counts: a whole system on one die, so the Intel 5810 (CHM's first SoC) is in · by: owner (pin bank-free-queue item 6, GitHub #8)
- 2026-12-17 · Intel 5810 (the 1974 Microma watch chip) enters at Heisenbug; the Sony Handheld Engine stays the Bit Flip · by: owner (Lavish pins-session (5))
- 2026-12-14 · TI MSP430 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Atmel AVR is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Freescale ColdFire is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Microchip PIC is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Renesas H8 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Renesas RL78 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Renesas RX is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Renesas M16C is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Zilog Z8 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Renesas R8C is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Renesas RH850 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Zilog eZ8 Encore! is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Zilog eZ80 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Infineon C166 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · NEC V850 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Intel MCS-48 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Motorola 6805 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Motorola 68HC11 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Intel MCS-96 is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · NEORV32 is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Ricoh 2A03 is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Elkhart Lake is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Panther Lake is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · NEC V25 is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Ricoh 5A22 is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Apollo Lake is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Tunnel Creek is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Wildcat Lake is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Cloverview is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Avoton is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Cherry Trail is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Intel Twin Lake is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Sharp LR35902 is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · 8051 is a other, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-14 · StrongARM is a family, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-14 · XScale is a family, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-14 · the Out line on instruction-set-architecture tests the property, not the label (GitHub #9; was: "Bare CPU cores and ISAs with no system around them (Cortex-A78, Zen 4 core, RISC-V, ARMv8): name the SoC that contains them.") · by: align (Sonnet, from the hybrids' rulings) · owner may veto
- 2026-12-14 · the Out line on microprocessor tests the property, not the label (GitHub #9; was: "Standalone CPUs, GPUs or memory (Intel Core i9-13900K desktop CPU without integrated system, NVIDIA RTX 4090, DRAM chips).") · by: align (Sonnet, from the hybrids' rulings) · owner may veto

## Examples
- off-by-one: Snapdragon, Apple M1, Exynos, Raspberry Pi's BCM2835, ESP32
- npe: Tegra, Kirin, OMAP, Zynq-7000, Allwinner A64, RK3399
- leak: RP2040, Graviton, Apple A14, Rockchip RK3588, Ampere Altra, Cell Broadband Engine
- race: Rocket Chip, PULPino, OpenTitan, Microchip PolarFire SoC, Marvell Octeon, Mobileye EyeQ5
- heisenbug: StrongARM SA-1110, DragonBall MC68328, Cirrus Logic EP7312, Hailo-8, Tesla FSD chip, LiteX

## Levels
- 8051: other → redirect (not built yet; no guess spent)
- StrongARM: family → redirect (not built yet; no guess spent)
- XScale: family → redirect (not built yet; no guess spent)
