# Scoring: system-on-chip (Name a system on a chip)

539 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 94 (17%) | 93 | 0 |
| leak | 13 (2%) | 7 | 0 |
| race | 12 (2%) | 7 | 0 |
| heisenbug | 419 (78%) | 431 | 0 |

Same tier as today: 524/539 (97%).

## Off-by-one (1)

Apple M1 4.5 [0c 2805q 0f 0s 169p]

## Null pointer exception (94)

Snapdragon 4.4 [18365c 0q 0f 0s 90p], Apple silicon 4.0* [32929c 553q 0f 0s 0p], Apple M2 3.6 [0c 26q 0f 0s 42p], Snapdragon 888 3.5 [0c 0q 0f 0s 4p], Apple A-series 3.5 [0c 0q 0f 0s 0p], Apple M3 3.5 [0c 0q 0f 0s 66p], Snapdragon 855 3.5 [0c 0q 0f 0s 2p], Apple A14 3.5 [0c 0q 0f 0s 4p], Apple A12 3.4 [0c 0q 0f 0s 5p], Snapdragon 865 3.4 [0c 0q 0f 0s 1p], Snapdragon 8 Gen 2 3.4 [0c 0q 0f 0s 12p], Apple A15 3.4 [0c 0q 0f 0s 7p], Snapdragon 820 3.3 [0c 0q 0f 0s 2p], Apple M1 Max 3.3 [0c 0q 0f 0s 367p], Apple A13 3.3 [0c 0q 0f 0s 4p], Snapdragon 845 3.2 [0c 0q 0f 0s 10p], Snapdragon 8 Gen 3 3.2 [0c 0q 0f 0s 13p], ESP32 3.2 [29038c 3160q 0f 0s 1920p], ESP8266 3.1 [0c 2491q 0f 0s 137p], Apple A17 Pro 3.0 [0c 0q 0f 0s 25p], Snapdragon 8 Gen 1 3.0 [0c 0q 0f 0s 3p], Apple M3 Pro 3.0 [0c 0q 0f 0s 146p], Apple M2 Pro 3.0 [0c 0q 0f 0s 110p], Apple M4 2.9 [0c 0q 0f 0s 126p], Apple A11 Bionic 2.9 [0c 0q 0f 0s 5p], Apple A16 2.9 [0c 0q 0f 0s 2p], Tegra 2.9 [9723c 119q 1f 0s 85p], Apple M3 Max 2.9 [0c 0q 0f 0s 207p], Apple M1 Ultra 2.9 [0c 0q 0f 0s 67p], Snapdragon 8 Elite 2.8 [0c 0q 0f 0s 39p], AMD APU 2.8 [0c 0q 0f 0s 43p], STM32 2.8 [6197c 5381q 0f 0s 271p], MediaTek Dimensity 2.7 [0c 0q 0f 0s 28p], Snapdragon 660 2.7 [0c 0q 0f 0s 0p], Kirin 2.7 [0c 0q 0f 0s 32p], Apple A5 2.7 [0c 0q 0f 0s 0p], MediaTek Helio 2.7 [0c 0q 6f 0s 5p], Exynos 2.7 [7168c 5q 0f 0s 71p], Snapdragon 835 2.7 [0c 0q 0f 0s 4p], Snapdragon 850 2.7 [0c 0q 0f 0s 1p], Apple M2 Max 2.6 [0c 0q 0f 0s 130p], Snapdragon 636 2.6 [0c 0q 0f 0s 0p], Snapdragon 778G 2.6 [0c 0q 0f 0s 1p], Snapdragon 665 2.6 [0c 0q 0f 0s 0p], Snapdragon 690 2.5 [0c 0q 0f 0s 0p], Snapdragon 720G 2.5 [0c 0q 0f 0s 0p], Snapdragon 810 2.5 [0c 0q 0f 0s 3p], Apple A10 Fusion 2.5 [159c 0q 0f 0s 1p], Snapdragon 695 2.5 [0c 0q 0f 0s 0p], Apple A6 2.5 [0c 0q 0f 0s 1p], Snapdragon 652 2.4 [0c 0q 0f 0s 0p], Snapdragon 632 2.4 [0c 0q 0f 0s 0p], Broadcom BCM2835 2.4 [0c 0q 5f 0s 7p], Snapdragon 460 2.4 [0c 0q 0f 0s 0p], Apple A8 2.4 [0c 0q 0f 0s 1p], Snapdragon 410 2.4 [0c 0q 0f 0s 13p], NVIDIA Jetson Orin 2.4 [0c 0q 0f 0s 96p], Apple A7 2.4 [0c 0q 0f 0s 1p], Snapdragon 450 2.4 [0c 0q 0f 0s 0p], Snapdragon 670 2.3 [0c 0q 0f 0s 1p] ...

## Memory leak (13)

Cell Broadband Engine 2.0 [6278c 0q 1f 0s 0p], OMAP 1.9 [964c 86q 0f 0s 9p], nRF52840 1.7 [0c 173q 0f 0s 56p], Zynq-7000 1.7 [0c 274q 0f 0s 48p], Intel Lunar Lake 1.5 [0c 0q 0f 0s 118p], Cypress PSoC 1.5 [398c 52q 0f 0s 8p], Rockchip RK3588 1.5 [0c 7q 0f 0s 104p], RP2350 1.4 [3814c 0q 0f 0s 270p], Google Edge TPU 1.4 [0c 35q 0f 0s 14p], Rocket Chip 1.2 [0c 135q 6f 0s 0p], Apple M5 1.0* [0c 0q 0f 0s 96p], Apple M1 Pro 1.0* [0c 0q 0f 0s 342p], Apple M2 Ultra 1.0* [0c 0q 0f 0s 101p]

## Race condition (12)

Snapdragon X2 Elite 2.0 [0c 0q 1f 0s 42p], ESP32-C6 1.9 [0c 0q 0f 0s 39p], HiSilicon 1.8 [4772c 0q 0f 0s 9p], Intel Meteor Lake 1.8 [0c 0q 0f 0s 24p], Ampere Altra 1.6 [0c 0q 0f 0s 27p], AMD Ryzen AI 300 1.5 [0c 0q 0f 0s 27p], Zynq UltraScale+ MPSoC 1.5 [0c 19q 0f 0s 6p], Nvidia Grace 1.4 [0c 0q 20f 0s 35p], Fujitsu A64FX 0.9 [0c 0q 0f 0s 19p], AmpereOne 0.8 [0c 0q 0f 0s 23p], LiteX 0.7 [0c 0q 1f 4226s 21p], OpenTitan 0.6 [0c 0q 0f 0s 35p]

## Heisenbug (419)

Tegra Xavier 2.0 [0c 0q 0f 0s 1p], Apple A18 2.0 [0c 0q 0f 0s 15p], Snapdragon 4 Gen 2 2.0 [0c 0q 0f 0s 0p], Snapdragon X Plus 1.9 [0c 0q 0f 0s 0p], AMD Raven Ridge 1.9 [0c 0q 0f 0s 0p], Apple S2 1.9 [0c 0q 0f 0s 0p], Snapdragon 8cx Gen 3 1.9 [0c 0q 0f 0s 3p], MediaTek Helio X10 1.9 [0c 0q 0f 0s 1p], Apple A9X 1.9 [0c 0q 0f 0s 0p], MediaTek Helio X20 1.8 [0c 0q 0f 0s 0p], NVIDIA Drive Orin 1.8 [0c 0q 0f 0s 0p], Apple S1 1.8 [0c 0q 0f 0s 0p], MediaTek Helio G99 1.8 [0c 0q 0f 0s 2p], Snapdragon 615 1.8 [0c 0q 0f 0s 0p], Tegra X2 1.8 [0c 0q 0f 0s 2p], MediaTek Helio P90 1.8 [0c 0q 0f 0s 0p], Apple T2 1.8 [0c 0q 0f 0s 4p], MediaTek Kompanio 1.8 [0c 0q 0f 0s 0p], AMD Ryzen Z1 1.8 [0c 0q 0f 0s 3p], AMD Ryzen Z1 Extreme 1.8 [0c 0q 0f 0s 4p], Snapdragon XR2 1.8 [0c 0q 0f 0s 0p], Snapdragon XR1 1.8 [0c 0q 0f 0s 0p], MediaTek Helio P10 1.7 [0c 0q 0f 0s 1p], Apple A10X Fusion 1.7 [0c 0q 0f 0s 3p], MSM8974 1.7 [0c 0q 0f 0s 2p], Apple A6X 1.7 [0c 0q 0f 0s 0p], MediaTek Dimensity 1000 1.7 [0c 0q 0f 0s 0p], MediaTek Helio P60 1.7 [0c 0q 0f 0s 1p], i.MX 8M Quad 1.7 [0c 0q 0f 0s 4p], Exynos 7420 1.7 [0c 0q 0f 0s 0p], Exynos 990 1.7 [0c 0q 0f 0s 0p], Apple A8X 1.7 [0c 0q 0f 0s 0p], Exynos 2200 1.6 [0c 0q 0f 0s 1p], Exynos 9810 1.6 [0c 0q 0f 0s 0p], AMD Cezanne 1.6 [0c 0q 0f 0s 0p], i.MX 8M Mini 1.6 [0c 0q 0f 0s 1p], i.MX 8M Nano 1.6 [0c 0q 0f 0s 0p], MediaTek Helio X30 1.6 [0c 0q 0f 0s 0p], NXP i.MX 8M 1.6 [0c 0q 0f 0s 10p], Exynos 2100 1.6 [0c 0q 0f 0s 1p], Microsoft SQ1 1.6 [0c 0q 0f 0s 0p], Exynos 2400 1.6 [0c 0q 0f 0s 0p], Apple R1 1.6 [0c 0q 0f 0s 0p], AMD Trinity 1.6 [0c 0q 1f 0s 0p], AMD Rembrandt 1.6 [0c 0q 0f 0s 0p], Snapdragon Wear 3100 1.6 [0c 0q 0f 0s 1p], AMD Llano 1.5 [0c 0q 0f 0s 0p], AMD Phoenix 1.5 [0c 0q 0f 0s 14p], STM32WB 1.5 [0c 0q 0f 0s 5p], i.MX 8M Plus 1.5 [0c 0q 0f 0s 2p], Amlogic S905 1.5 [0c 0q 0f 0s 1p], Apple T1 1.5 [0c 0q 0f 0s 0p], Allwinner A20 1.5 [0c 0q 0f 0s 2p], Apple H1 1.5 [0c 0q 0f 0s 0p], Qualcomm Snapdragon Ride 1.5 [0c 0q 0f 0s 0p], Intel Cyclone V SoC 1.5 [0c 0q 0f 0s 0p], MediaTek MT7621 1.5 [0c 0q 0f 0s 1p], Exynos 850 1.5 [0c 0q 0f 0s 0p], Exynos 8890 1.5 [0c 0q 0f 0s 0p], Snapdragon Wear 4100+ 1.4 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Apple M5: Race condition -> Memory leak — hn "apple m5": 3 in the two years to 2024-12, 104 since (81 of them in the last 12 months), by 3 people before and 96 since in 88 threads
- Apple M3 Ultra: Memory leak -> Null pointer exception — hn "m3 ultra": 48 in the two years to 2024-12, 560 since (313 of them in the last 12 months), by 44 people before and 351 since in 244 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
