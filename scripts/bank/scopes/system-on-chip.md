# Scope: Name a system on a chip
id: system-on-chip · by: claude (draft: the owner may veto any line)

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

## Out
- Bare CPU cores and ISAs with no system around them (Cortex-A78, Zen 4 core, RISC-V, ARMv8): name the SoC that contains them.
- Standalone CPUs, GPUs or memory (Intel Core i9-13900K desktop CPU without integrated system, NVIDIA RTX 4090, DRAM chips).
- Boards, devices and products that merely use a SoC (Raspberry Pi 4, iPhone 15, Pixel 8, Arduino Uno): name the chip, not the product.
- Chipset or southbridge chips that only add I/O to a separate CPU (Intel PCH, AMD X570).
- Bus, interconnect and IP blocks inside an SoC (AMBA AXI, ARM CoreLink, Mali-G78 GPU, Apple Neural Engine).
- Software stacks, boot firmware or BSPs for a SoC (Android, U-Boot, ESP-IDF, Raspberry Pi OS).
- Per-instance silicon and variants (a single die, a stepping, a binned part like "M1 with 7 GPU cores"): name the model or family.
- Fictional or unannounced chips with no public docs, datasheet or paper.

## Rulings
- 2026-12-07 · the historical sense counts: a whole system on one die, so the Intel 5810 (CHM's first SoC) is in · by: owner (pin bank-free-queue item 6, GitHub #8)

## Examples
- off-by-one: Snapdragon, Apple M1, Exynos, Raspberry Pi's BCM2835, ESP32
- npe: Tegra, Kirin, OMAP, Zynq-7000, Allwinner A64, RK3399
- leak: RP2040, Graviton, Apple A14, Rockchip RK3588, Ampere Altra, Cell Broadband Engine
- race: Rocket Chip, PULPino, OpenTitan, Microchip PolarFire SoC, Marvell Octeon, Mobileye EyeQ5
- heisenbug: StrongARM SA-1110, DragonBall MC68328, Cirrus Logic EP7312, Hailo-8, Tesla FSD chip, LiteX
