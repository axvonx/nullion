# Scoring: system-on-chip (Name a system on a chip)

539 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 6 | 0 |
| npe | 93 (17%) | 35 | 0 |
| leak | 7 (1%) | 79 | 0 |
| race | 7 (1%) | 207 | 0 |
| heisenbug | 431 (80%) | 212 | 0 |

Same tier as today: 237/539 (44%).

## Off-by-one (1)

Apple M1 4.5 [0c 2805q 0f 0s]

## Null pointer exception (93)

Snapdragon 4.4 [18365c 0q 0f 0s], Apple silicon 4.0* [32929c 553q 0f 0s], Apple M2 3.6 [0c 26q 0f 0s], Snapdragon 888 3.5 [0c 0q 0f 0s], Apple A-series 3.5 [0c 0q 0f 0s], Apple M3 3.5 [0c 0q 0f 0s], Snapdragon 855 3.5 [0c 0q 0f 0s], Apple A14 3.5 [0c 0q 0f 0s], Apple A12 3.4 [0c 0q 0f 0s], Snapdragon 865 3.4 [0c 0q 0f 0s], Snapdragon 8 Gen 2 3.4 [0c 0q 0f 0s], Apple A15 3.4 [0c 0q 0f 0s], Snapdragon 820 3.3 [0c 0q 0f 0s], Apple M1 Max 3.3 [0c 0q 0f 0s], Apple A13 3.3 [0c 0q 0f 0s], Snapdragon 845 3.2 [0c 0q 0f 0s], Snapdragon 8 Gen 3 3.2 [0c 0q 0f 0s], ESP32 3.2 [29038c 3160q 0f 0s], ESP8266 3.1 [0c 2491q 0f 0s], Apple A17 Pro 3.0 [0c 0q 0f 0s], Snapdragon 8 Gen 1 3.0 [0c 0q 0f 0s], Apple M3 Pro 3.0 [0c 0q 0f 0s], Apple M2 Pro 3.0 [0c 0q 0f 0s], Apple M4 2.9 [0c 0q 0f 0s], Apple A11 Bionic 2.9 [0c 0q 0f 0s], Apple A16 2.9 [0c 0q 0f 0s], Tegra 2.9 [9723c 119q 1f 0s], Apple M3 Max 2.9 [0c 0q 0f 0s], Apple M1 Ultra 2.9 [0c 0q 0f 0s], Snapdragon 8 Elite 2.8 [0c 0q 0f 0s], AMD APU 2.8 [0c 0q 0f 0s], STM32 2.8 [6197c 5381q 0f 0s], MediaTek Dimensity 2.7 [0c 0q 0f 0s], Snapdragon 660 2.7 [0c 0q 0f 0s], Kirin 2.7 [0c 0q 0f 0s], Apple A5 2.7 [0c 0q 0f 0s], MediaTek Helio 2.7 [0c 0q 6f 0s], Exynos 2.7 [7168c 5q 0f 0s], Snapdragon 835 2.7 [0c 0q 0f 0s], Snapdragon 850 2.7 [0c 0q 0f 0s], Apple M2 Max 2.6 [0c 0q 0f 0s], Snapdragon 636 2.6 [0c 0q 0f 0s], Snapdragon 778G 2.6 [0c 0q 0f 0s], Snapdragon 665 2.6 [0c 0q 0f 0s], Snapdragon 690 2.5 [0c 0q 0f 0s], Snapdragon 720G 2.5 [0c 0q 0f 0s], Snapdragon 810 2.5 [0c 0q 0f 0s], Apple A10 Fusion 2.5 [159c 0q 0f 0s], Snapdragon 695 2.5 [0c 0q 0f 0s], Apple A6 2.5 [0c 0q 0f 0s], Snapdragon 652 2.4 [0c 0q 0f 0s], Snapdragon 632 2.4 [0c 0q 0f 0s], Broadcom BCM2835 2.4 [0c 0q 5f 0s], Snapdragon 460 2.4 [0c 0q 0f 0s], Apple A8 2.4 [0c 0q 0f 0s], Snapdragon 410 2.4 [0c 0q 0f 0s], NVIDIA Jetson Orin 2.4 [0c 0q 0f 0s], Apple A7 2.4 [0c 0q 0f 0s], Snapdragon 450 2.4 [0c 0q 0f 0s], Snapdragon 670 2.3 [0c 0q 0f 0s] ...

## Memory leak (7)

Cell Broadband Engine 2.0 [6278c 0q 1f 0s], OMAP 1.9 [964c 86q 0f 0s], nRF52840 1.7 [0c 173q 0f 0s], Zynq-7000 1.7 [0c 274q 0f 0s], Cypress PSoC 1.5 [398c 52q 0f 0s], Google Edge TPU 1.4 [0c 35q 0f 0s], Rocket Chip 1.2 [0c 135q 6f 0s]

## Race condition (7)

HiSilicon 1.8 [4772c 0q 0f 0s], Apple M3 Ultra 1.8 [0c 0q 0f 0s], Zynq UltraScale+ MPSoC 1.5 [0c 19q 0f 0s], Nvidia Grace 1.4 [0c 0q 20f 0s], RP2350 1.4 [3814c 0q 0f 0s], Apple M5 1.0* [0c 0q 0f 0s], LiteX 0.7 [0c 0q 1f 4226s]

## Heisenbug (431)

Tegra Xavier 2.0 [0c 0q 0f 0s], Apple A18 2.0 [0c 0q 0f 0s], Snapdragon 4 Gen 2 2.0 [0c 0q 0f 0s], Snapdragon X2 Elite 2.0 [0c 0q 1f 0s], Snapdragon X Plus 1.9 [0c 0q 0f 0s], ESP32-C6 1.9 [0c 0q 0f 0s], AMD Raven Ridge 1.9 [0c 0q 0f 0s], Apple S2 1.9 [0c 0q 0f 0s], Snapdragon 8cx Gen 3 1.9 [0c 0q 0f 0s], MediaTek Helio X10 1.9 [0c 0q 0f 0s], Apple A9X 1.9 [0c 0q 0f 0s], MediaTek Helio X20 1.8 [0c 0q 0f 0s], NVIDIA Drive Orin 1.8 [0c 0q 0f 0s], Apple S1 1.8 [0c 0q 0f 0s], MediaTek Helio G99 1.8 [0c 0q 0f 0s], Snapdragon 615 1.8 [0c 0q 0f 0s], Tegra X2 1.8 [0c 0q 0f 0s], MediaTek Helio P90 1.8 [0c 0q 0f 0s], Apple T2 1.8 [0c 0q 0f 0s], Intel Meteor Lake 1.8 [0c 0q 0f 0s], MediaTek Kompanio 1.8 [0c 0q 0f 0s], AMD Ryzen Z1 1.8 [0c 0q 0f 0s], AMD Ryzen Z1 Extreme 1.8 [0c 0q 0f 0s], Snapdragon XR2 1.8 [0c 0q 0f 0s], Snapdragon XR1 1.8 [0c 0q 0f 0s], MediaTek Helio P10 1.7 [0c 0q 0f 0s], Apple A10X Fusion 1.7 [0c 0q 0f 0s], MSM8974 1.7 [0c 0q 0f 0s], Apple A6X 1.7 [0c 0q 0f 0s], MediaTek Dimensity 1000 1.7 [0c 0q 0f 0s], MediaTek Helio P60 1.7 [0c 0q 0f 0s], i.MX 8M Quad 1.7 [0c 0q 0f 0s], Exynos 7420 1.7 [0c 0q 0f 0s], Exynos 990 1.7 [0c 0q 0f 0s], Apple A8X 1.7 [0c 0q 0f 0s], Exynos 2200 1.6 [0c 0q 0f 0s], Exynos 9810 1.6 [0c 0q 0f 0s], AMD Cezanne 1.6 [0c 0q 0f 0s], i.MX 8M Mini 1.6 [0c 0q 0f 0s], Ampere Altra 1.6 [0c 0q 0f 0s], i.MX 8M Nano 1.6 [0c 0q 0f 0s], MediaTek Helio X30 1.6 [0c 0q 0f 0s], NXP i.MX 8M 1.6 [0c 0q 0f 0s], Exynos 2100 1.6 [0c 0q 0f 0s], Microsoft SQ1 1.6 [0c 0q 0f 0s], Exynos 2400 1.6 [0c 0q 0f 0s], Apple R1 1.6 [0c 0q 0f 0s], AMD Trinity 1.6 [0c 0q 1f 0s], AMD Rembrandt 1.6 [0c 0q 0f 0s], Snapdragon Wear 3100 1.6 [0c 0q 0f 0s], AMD Llano 1.5 [0c 0q 0f 0s], Intel Lunar Lake 1.5 [0c 0q 0f 0s], AMD Phoenix 1.5 [0c 0q 0f 0s], STM32WB 1.5 [0c 0q 0f 0s], i.MX 8M Plus 1.5 [0c 0q 0f 0s], Amlogic S905 1.5 [0c 0q 0f 0s], Apple T1 1.5 [0c 0q 0f 0s], AMD Ryzen AI 300 1.5 [0c 0q 0f 0s], Allwinner A20 1.5 [0c 0q 0f 0s], Apple H1 1.5 [0c 0q 0f 0s] ...

## Recency: lifted one tier by a rise in the last two years

- Apple M5: Heisenbug -> Race condition — hn "apple m5": 3 in the two years to 2024-12, 98 since (75 of them in the last 12 months), by 3 people before and 93 since in 85 threads
- Apple M3 Ultra: Heisenbug -> Race condition — hn "m3 ultra": 48 in the two years to 2024-12, 556 since (311 of them in the last 12 months), by 44 people before and 350 since in 240 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
