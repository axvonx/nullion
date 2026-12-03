# Source audit: system-on-chip (Name a system on a chip)

Status draft, 415 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## open-source and research SoCs · ~2 in bank · 16 verified missing

Missing: PULPino, OpenTitan, LiteX, Kendryte K210, PULP, BOOM, OpenPiton, Chipyard, SiFive FU740, Freedom E310, Caravel, Cheshire, PULPissimo, OpenSPARC T1, SweRVolf, Occamy

- ~ github `torvalds/linux arch/riscv/boot/dts`: 13 entries, 1 already in the bank, 12 new, 8% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: andes, anlogic, canaan, eswin, microchip, renesas, sifive, sophgo, spacemit, starfive
- ~ github `ucb-bar/chipyard generators`: 28 entries, 2 already in the bank, 26 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (BOOM). New: ara, bar fetchers, caliptra aes acc, compress acc, constellation, cva6, diplomacy, fft generator, gemmini, hardfloat
- ✗ github `pulp-platform/pulpissimo rtl`: gh api: gh: Not Found (HTTP 404)

## network, automotive and embedded SoCs · ~6 in bank · 14 verified missing

Missing: Mobileye EyeQ5, NVIDIA Drive Orin, NVIDIA BlueField-3, Broadcom BCM5871X, Snapdragon Ride, TI TDA4VM, Hailo-8, Google Edge TPU, Intel Movidius Myriad X, Marvell Armada, StrongARM SA-1110, DragonBall MC68328, Cirrus Logic EP7312, Ambarella CV

- ~ github `torvalds/linux arch/arm64/boot/dts/freescale`: 758 entries, 20 already in the bank, 738 new, 3% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: fsl ls1012a, fsl ls1012a frdm, fsl ls1012a frwy, fsl ls1012a oxalis, fsl ls1012a qds, fsl ls1012a rdb, fsl ls1012a tqmls1012al, fsl ls1012a tqmls1012al mbls1012al, fsl ls1012a tqmls1012al mbls1012al emmc, fsl ls1028a
- ✓ github `torvalds/linux arch/arm64/boot/dts/renesas`: 243 entries, 26 already in the bank, 217 new, 11% of it already in the tiers. New: aistarvision mipi adapter 2, beacon renesom baseboard, beacon renesom som, cat875, condor common, draak, draak ebisu panel aa104xd12, ebisu, gray hawk single, hihope common
- ~ github `torvalds/linux arch/arm64/boot/dts/marvell`: 66 entries, 0 already in the bank, 66 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: ac5 98dx25xx, ac5 98dx35xx, ac5 98dx35xx rd, ac5x rd carrier, ac5x rd carrier cn9131, 3720 atlas v5, 3720 db, 3720 eDPU, 3720 espressobin, 3720 espressobin emmc

## server and data-center SoCs · ~3 in bank · 12 verified missing

Missing: Ampere Altra, Fujitsu A64FX, Intel Xeon D, Microsoft Cobalt 100, Google Axion, Marvell ThunderX2, Cavium ThunderX, AmpereOne, Alibaba Yitian 710, Huawei Kunpeng 920, Phytium FT-2000, UltraSPARC T2

- ✗ github `torvalds/linux arch/arm64/boot/dts/ampere`: gh api: gh: Not Found (HTTP 404)
- ~ github `torvalds/linux arch/arm64/boot/dts/cavium`: 1 entries, 0 already in the bank, 1 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 88xx
- ~ github `torvalds/linux arch/arm64/boot/dts/apm`: 4 entries, 0 already in the bank, 4 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: merlin, mustang, shadowcat, storm

## microcontroller and IoT SoCs · ~6 in bank · 12 verified missing

Missing: ESP32-S3, ESP32-C3, STM32WB, Nordic nRF5340, TI CC2640, Silicon Labs EFR32, TI CC3200, Realtek RTL8720DN, Beken BK7231, Telink TLSR8258, ESP32-C6, NXP Kinetis KW41Z

- ✓ wiki `Category:ARM-based microcontrollers`: 9 entries, 8 already in the bank, 1 new, 89% of it already in the tiers. New: Atmel ARM based processors
- ✓ wiki `Category:System on a chip`: 49 entries, 26 already in the bank, 23 new, 55% of it already in the tiers. New: ARC, ARM System on Chip Architecture, Actions Technology, Advanced Microcontroller Bus Architecture, Advanced eXtensible Interface, Amlogic, Atom, Baseband processor, InfoTM, InvenSense
- ~ wiki `Category:Microcontrollers`: 295 entries, 14 already in the bank, 281 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: .NET Gadgeteer, 78K, 8000 Plus, AES 90, AMD Am29000, AMD Dragon, AMD K12, AMD K8, AMD Spider, AMULET

## console and gaming SoCs · ~3 in bank · 9 verified missing

Missing: Oberon, Scarlett, Aerith, Sephiroth, Durango, Liverpool, Scorpio Engine, Lockhart, Ryzen Z1 Extreme

- ✓ url `https://en.wikipedia.org/wiki/List_of_AMD_accelerated_processing_units`: HTTP 200, 2339645 bytes, naming 7 of the missing (Oberon, Scarlett, Aerith, Sephiroth, Durango, Liverpool): needs fetching (fetch-references.py) and an extract
- ✓ github `torvalds/linux arch/arm64/boot/dts/nvidia`: 53 entries, 6 already in the bank, 47 new, 11% of it already in the tiers. New: tegra132 norrin, tegra132 peripherals opp, tegra186 p2771 0000, tegra186 p3310, tegra186 p3509 0000+p3636 0001, tegra194 lenovo thinkedge se70, tegra194 p2888, tegra194 p2972 0000, tegra194 p3509 0000, tegra194 p3509 0000+p3668 0000
- ✓ url `https://en.wikipedia.org/wiki/Tegra`: HTTP 200, 961287 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## FPGA and hybrid SoCs · ~4 in bank · 8 verified missing

Missing: Intel Cyclone V SoC, Microchip PolarFire SoC, Intel Arria 10 SoC, Intel Stratix 10 SoC, Intel Agilex SoC, Microsemi SmartFusion2, Zynq UltraScale+ RFSoC, Altera Arria V SoC

- ~ github `torvalds/linux arch/arm64/boot/dts/xilinx`: 39 entries, 2 already in the bank, 37 new, 5% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: avnet ultra96 rev1, versal net clk, versal net vn x b2197 01 revA, xlnx versal clk, xlnx versal net clk, xlnx versal net power, xlnx versal net resets, xlnx versal power, xlnx versal resets, xlnx zynqmp clk
- ✓ wiki `Category:System on a chip`: 49 entries, 26 already in the bank, 23 new, 55% of it already in the tiers. New: ARC, ARM System on Chip Architecture, Actions Technology, Advanced Microcontroller Bus Architecture, Advanced eXtensible Interface, Amlogic, Atom, Baseband processor, InfoTM, InvenSense

## desktop and laptop SoCs · ~10 in bank · 5 verified missing

Missing: Intel Lunar Lake, Intel Meteor Lake, AMD Ryzen Z1, AMD Ryzen AI 300, Intel Alder Lake-N

- ✓ url `https://en.wikipedia.org/wiki/Apple_silicon`: HTTP 200, 1806788 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ github `torvalds/linux arch/arm64/boot/dts/apple`: 218 entries, 25 already in the bank, 193 new, 12% of it already in the tiers. New: hwmon common, hwmon fan, hwmon fan dual, hwmon laptop, hwmon mini, multi die cpp, s5l8960x 5s, s5l8960x air1, s5l8960x common, s5l8960x j71
- ✓ url `https://en.wikipedia.org/wiki/List_of_AMD_accelerated_processing_units`: HTTP 200, 2339645 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## single-board computer SoCs · ~14 in bank · 3 verified missing

Missing: NXP i.MX 8M, Allwinner D1, StarFive JH7110

- ~ github `torvalds/linux arch/arm64/boot/dts/rockchip`: 341 entries, 14 already in the bank, 327 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: px30 cobra, px30 cobra ltk050h3146w, px30 cobra ltk050h3146w a2, px30 cobra ltk050h3148w, px30 cobra ltk500hd1829, px30 engicam common, px30 engicam ctouch2, px30 engicam edimm2, px30 engicam px30 core, px30 engicam px30 core ctouch2
- ✓ github `torvalds/linux arch/arm64/boot/dts/allwinner`: 86 entries, 6 already in the bank, 80 new, 9% of it already in the tiers. New: axp803, a100 allwinner perf1, a100 cpu opp, a133 helperboard, a133 helperboard core, a133 liontron h a133l, a133 teclast p80, a64 amarula relic, a64 bananapi m64, a64 cpu opp
- ✓ github `torvalds/linux arch/arm64/boot/dts/amlogic`: 150 entries, 13 already in the bank, 137 new, 9% of it already in the tiers. New: amlogic a4 a113l2 ba400, amlogic a4 common, amlogic a4 reset, amlogic a5 a113x2 av400, amlogic a5 reset, amlogic a9, amlogic a9 a311y3 by401, amlogic c3 c302x aw409, amlogic c3 c308l aw419, amlogic s6 s905x5 bl209

## mobile application processors · ~14 in bank · 2 verified missing

Missing: Unisoc Tiger, Samsung S5L8900

- ✓ url `https://en.wikipedia.org/wiki/List_of_Qualcomm_Snapdragon_systems_on_chips`: HTTP 200, 2061949 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/List_of_MediaTek_systems_on_chips`: HTTP 200, 1323986 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ github `torvalds/linux arch/arm64/boot/dts/qcom`: 654 entries, 56 already in the bank, 598 new, 8% of it already in the tiers. New: agatti, apq8016 sbc, apq8016 sbc d3 camera mezzanine, apq8016 sbc usb host, apq8016 schneider hmibsc, apq8039 t2, apq8094 sony xperia kitakami karin windy, apq8096 db820c, apq8096 ifc6640, apq8096sg db820c
