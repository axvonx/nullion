# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: SoC, system on a chip, system-on-chip.

## system-on-chip

414 candidates; 341 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Tegra | 11 | 10 | 8 | 0.88 | npe | counts | npe | — |
| Google Tensor | 0 | 5 | 29 | 0.80 | npe | counts | leak | — |
| Versal | 2 | 5 | 8 | 0.76 | leak | judge | leak | — |
| MediaTek Dimensity | 0 | 4 | 47 | 0.76 | npe | counts | npe | — |
| Exynos | 4 | 3 | 8 | 0.72 | off-by-one | judge | off-by-one | — |
| Zynq UltraScale+ MPSoC | 2 | 1 | 23 | 0.64 | npe | counts | leak | — |
| Snapdragon ⚠ counts said leak | 1 | 1 | 13 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| Tegra X2 | 2 | 3 | 2 | 0.54 | leak | judge | leak | — |
| Apple silicon | 0 | 2 | 7 | 0.51 | off-by-one | judge | off-by-one | — |
| Apple M1 | 0 | 4 | 2 | 0.50 | off-by-one | judge | off-by-one | — |
| Tegra Xavier | 0 | 1 | 9 | 0.44 | leak | judge | leak | — |
| TI Keystone | 17 | 1 | 1 | 0.44 | leak | counts | race | — |
| Tegra K1 64-bit | 0 | 3 | 1 | 0.40 | leak | judge | leak | — |
| APM X-Gene | 5 | 1 | 1 | 0.39 | race | judge | race | — |
| Tegra Orin | 0 | 1 | 4 | 0.36 | leak | judge | leak | — |
| STM32 | 3 | 1 | 1 | 0.35 | leak | judge | leak | — |
| Apple A10 Fusion | 2 | 2 | 0 | 0.33 | leak | judge | leak | — |
| HiSilicon | 10 | 0 | 2 | 0.33 | leak | counts | race | — |
| Apple M2 | 0 | 1 | 2 | 0.29 | npe | judge | npe | — |
| AMD Kabini | 0 | 2 | 0 | 0.25 | race | judge | race | — |
| Exynos 5422 | 0 | 0 | 6 | 0.24 | race | judge | race | — |
| Exynos 990 | 0 | 1 | 1 | 0.24 | leak | judge | leak | — |
| i.MX | 5 | 0 | 1 | 0.23 | leak | judge | leak | — |
| Nvidia Grace | 4 | 0 | 1 | 0.22 | leak | judge | leak | — |
| OMAP ⚠ counts said heisenbug | 15 | 0 | 0 | 0.20 | npe | judge (override) | npe | — |
| Rockchip RK3588 | 1 | 0 | 2 | 0.19 | leak | judge | leak | — |
| Marvell Octeon | 9 | 0 | 0 | 0.19 | race | judge | race | — |
| Tegra X1 | 2 | 0 | 1 | 0.18 | npe | judge | npe | — |
| Snapdragon 865 | 0 | 0 | 3 | 0.17 | leak | judge | leak | — |
| Snapdragon 8 Elite | 0 | 0 | 3 | 0.17 | leak | judge | leak | — |
| Marvell Orion | 7 | 0 | 0 | 0.17 | race | judge | race | — |
| MediaTek Helio X20 | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| AMD Brazos | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| NXP DPAA2 | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| TI AM43xx | 5 | 0 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| i.MX 8M Plus | 1 | 0 | 1 | 0.14 | race | judge | race | — |
| QCM6490 | 0 | 0 | 2 | 0.14 | race | judge | race | — |
| Apple M1 Ultra | 0 | 0 | 2 | 0.14 | npe | judge | npe | — |
| Apple M4 | 0 | 0 | 2 | 0.14 | npe | judge | npe | — |
| Pistachio | 4 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Lantiq XWAY | 4 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Exynos 4210 | 3 | 0 | 0 | 0.11 | race | judge | race | — |
| Rockchip RK3399 | 2 | 0 | 0 | 0.09 | npe | judge | npe | — |
| NXP LS2088A | 2 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Qualcomm Centriq | 2 | 0 | 0 | 0.09 | race | judge | race | — |
| NXP LPC32xx | 2 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Snapdragon 820 | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Snapdragon 8 Gen 3 | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Snapdragon X Elite | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| SA8295P | 0 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| i.MX 8QuadMax | 0 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Versal Net | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Apple A14 | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| RP2350 | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Snapdragon XR2 | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| MediaTek Dimensity 9300 | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Snapdragon 750G | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| QCS8550 | 0 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| R-Car V4H | 0 | 0 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| IPQ9574 | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Allwinner A64 | 1 | 0 | 0 | 0.06 | npe | judge | npe | — |
| NXP LS1088A | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NXP LS2080A | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NXP LX2160A | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NXP S32V234 | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Rockchip RK3288 | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Hercules | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| RZ/V2H | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Allwinner A20 | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Allwinner A80 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Marvell Dove | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| ST SPEAr | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Broadcom BCM63xx | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Allwinner A31 | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| Snapdragon 410 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 845 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snapdragon 835 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snapdragon 808 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 810 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snapdragon 625 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 660 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 630 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 670 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 855 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snapdragon 888 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snapdragon 8 Gen 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snapdragon 8 Gen 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snapdragon 7c ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 7c+ Gen 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 8cx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 8cx Gen 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon X Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QCS404 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QRB5165 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SA8155P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPQ8074 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPQ6018 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPQ5018 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip PX30 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3308 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3328 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3368 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3399Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3528 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip RK3562 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip RK3566 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3568 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3576 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S905 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S912 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S922X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic A311D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S905D3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner A100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner A133 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner H5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner H6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Allwinner H616 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner H700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner A523 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek MT2712 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Helio P10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Helio P90 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Helio X10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Dimensity 1200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek MT7622 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT7981 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Filogic 830 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Filogic 880 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8167 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8173 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek MT8183 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8186 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8188 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8192 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8195 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek MT8196 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8365 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Genio 510 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Genio 700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Genio 1200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8516 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP LS1012A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP LS1028A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP LS1043A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP LS1046A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP LX2162A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 8M Mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| i.MX 8M Nano ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| i.MX 8M Quad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| i.MX 8QuadXPlus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 8DualX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 8DXL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 8ULP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 91 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 93 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| i.MX 94 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| i.MX 952 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP S32G2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP S32G3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP S32N79 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exynos 2200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Exynos 5433 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 7420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Exynos 7870 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 7885 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 850 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 8895 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 9810 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Exynos Auto V9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exynos Auto V920 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tegra Thor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple A8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A8X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A9X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A10X Fusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A11 Bionic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple T2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple M1 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M1 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M2 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M2 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M2 Ultra ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M3 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M3 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M3 Ultra ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple A5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A5X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A6X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A12X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A15 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A17 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple A18 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A19 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple M5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple S1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple S2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AWS Graviton ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Freedom U540 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nomadik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NovaThor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SigmaTel STMP3700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sitara ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sony Handheld Engine | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Motorola X8 Mobile Computing System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD APU ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AMD Élan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vortex86 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cypress PSoC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VEGA Microprocessors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EFM32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SmartFusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NXP LPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RP2040 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft SQ1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft SQ2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft SQ3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QSD8250 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snapdragon S4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MSM7200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2L ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RZ/G2M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM62x ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI AM64x ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI J721E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Helio ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| MediaTek Kompanio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Genio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Pentonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Filogic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek MT6589 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Helio P60 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Helio G99 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Dimensity 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek MT3620 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek MT6516 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exynos 5250 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 8890 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 2400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Exynos W920 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samsung Hummingbird ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A12Z Bionic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple T1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple R1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple H1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RV1108 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK1808 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RV1109 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3188 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3066 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner A13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Allwinner H3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Allwinner F1C100s ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner R8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner T3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tegra APX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tegra 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tegra 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tegra 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tegra 4i ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nvidia Atlan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Llano ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AMD Trinity ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AMD Richland ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Temash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Kaveri ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AMD Carrizo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Carrizo-L ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Bristol Ridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Stoney Ridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Raven Ridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AMD Picasso ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Renoir ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AMD Lucienne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Cezanne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Barceló ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Rembrandt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Phoenix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Dragon Range ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Mendocino ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Dalí ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Pollock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Hondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Beema ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Mullins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Steppe Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Crowned Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Bald Eagle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Merlin Falcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Brown Falcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Prairie Falcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Great Horned Owl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Banded Kestrel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Grey Hawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD River Hawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Kyoto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Toronto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atmel AT91 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 430 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 425 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 615 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 650 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 652 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 450 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 632 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 636 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 662 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 460 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 665 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 690 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 695 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 720G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 778G ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 4 Gen 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon 850 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapdragon X2 Elite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SA8540P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPQ5332 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPQ5424 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QDU1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snapdragon X75 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qualcomm Lemans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip RK3318 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip RK3582 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic S905W ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S805X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic S4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic A1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic AXG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic A4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic A5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic C3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic S6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic S7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic A311D2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner H313 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner H618 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner A527 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP i.MX 8DXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSM7000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snapdragon XR1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSM8974 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QCS605 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snapdragon Wear 3100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R-Car H3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R-Car M3-W ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R-Car M3-N ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car V3M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car V3H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car E3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car D3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car V3U ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car S4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car V4M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car X5H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2UL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/V2L ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G3S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2LC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/V2M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G3E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/V2N ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/T2H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/N2H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2N ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM62A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM62P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM65x ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM68 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM69 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM67A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI J7200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI J721S2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI J784S4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI J722S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snapdragon Wear 4100+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qualcomm QCC5100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT6595 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Helio X30 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Dimensity 9000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MediaTek MT2503 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT6575 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 5420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 2100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 2600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 9110 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exynos 1280 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3530 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip x3-C3230RK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner F1C200s ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner R40 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MT6572 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MT6582 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MT2625 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple S9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple W1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip RK2918 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip RK3036 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tegra T239 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD Gorgon Point ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMD G-Series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD R-Series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Snapdragon (counts said leak, now off-by-one), OMAP (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## system-on-chip
_Name a system on a chip_

Works on my machine:
- [ ] Snapdragon 845
- [ ] Rockchip RK3399
- [ ] Allwinner A64
- [ ] Snapdragon 835
- [ ] Amlogic S905
- [ ] Tegra
- [ ] Apple T2
- [ ] Versal
- [ ] Tegra X1
- [ ] Zynq UltraScale+ MPSoC
- [ ] RP2040
- [ ] Apple M1
- [ ] OMAP
- [ ] AWS Graviton
- [ ] Allwinner H3
- [ ] Exynos 7420
- [ ] Allwinner A10
- [ ] MediaTek Filogic
- [ ] Orin
- [ ] Xavier
- [ ] other: 

Bit Flip:
- [ ] Rockchip RK3308
- [ ] Allwinner A133
- [ ] Snapdragon 8cx
- [ ] Qualcomm IPQ8074
- [ ] Snapdragon 808
- [ ] Tegra K1 64-bit
- [ ] NXP S32V234
- [ ] MediaTek Helio X10
- [ ] Tegra Parker
- [ ] Exynos Auto V9
- [ ] NXP LS1028A
- [ ] Sony Handheld Engine
- [ ] Vortex86
- [ ] SigmaTel STMP3700
- [ ] Motorola X8 Mobile Computing System
- [ ] MediaTek MT3620
- [ ] Allwinner F1C200s
- [ ] MediaTek Pentonic
- [ ] Hummingbird
- [ ] MT3620
- [ ] Allwinner F1C100s
- [ ] Tegra APX
- [ ] Lantiq XWAY
- [ ] AMD Crowned Eagle
- [ ] Great Horned Owl
- [ ] Brown Falcon
- [ ] Pistachio
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 19 |
| filter | done | 86 |
| compare | done | 0 |
| escalate | done | 90 |
| merge | done | 27 |
| aliases | done | 113 |
| recall | failed | 117 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## system-on-chip
_Name a system on a chip_

Works on my machine:
- [ ] Snapdragon 845
- [ ] Rockchip RK3399
- [ ] Allwinner A64
- [ ] Snapdragon 835
- [ ] Amlogic S905
- [ ] Tegra
- [ ] Apple T2
- [ ] Versal
- [ ] Tegra X1
- [ ] Zynq UltraScale+ MPSoC
- [ ] RP2040
- [ ] Apple M1
- [ ] OMAP
- [ ] AWS Graviton
- [ ] Allwinner H3
- [ ] Exynos 7420
- [ ] Allwinner A10
- [ ] MediaTek Filogic
- [ ] Orin
- [ ] Xavier
- [ ] other: 

Bit Flip:
- [ ] Rockchip RK3308
- [ ] Allwinner A133
- [ ] Snapdragon 8cx
- [ ] Qualcomm IPQ8074
- [ ] Snapdragon 808
- [ ] Tegra K1 64-bit
- [ ] NXP S32V234
- [ ] MediaTek Helio X10
- [ ] Tegra Parker
- [ ] Exynos Auto V9
- [ ] NXP LS1028A
- [ ] Sony Handheld Engine
- [ ] Vortex86
- [ ] SigmaTel STMP3700
- [ ] Motorola X8 Mobile Computing System
- [ ] MediaTek MT3620
- [ ] Allwinner F1C200s
- [ ] MediaTek Pentonic
- [ ] Hummingbird
- [ ] MT3620
- [ ] Allwinner F1C100s
- [ ] Tegra APX
- [ ] Lantiq XWAY
- [ ] AMD Crowned Eagle
- [ ] Great Horned Owl
- [ ] Brown Falcon
- [ ] Pistachio
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 19 |
| filter | done | 86 |
| compare | done | 0 |
| escalate | done | 90 |
| merge | done | 27 |
| aliases | done | 113 |
| recall | failed | 17 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-03 23:37 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (125): MediaTek MT6858, Qualcomm SA8775P, Axis ARTPEC-9, Unisoc Tiger, Intel Moorestown, Intel Lunar Lake, Intel Meteor Lake, AMD Strix Point, Ampere Altra, Fujitsu A64FX, Intel Xeon D, Microsoft Cobalt 100, Google Axion, Marvell ThunderX2, Cavium ThunderX, Huawei Kunpeng 920, Alibaba Yitian 710, UltraSPARC T1, AMD Opteron A1100, Annapurna Labs Alpine, StarFive JH7110, STM32WB, Kendryte K210, TI CC2640, Silicon Labs EFR32, TI CC3200, TI CC1352, Dialog DA14531, Realtek RTL8710, Beken BK7231, Bouffalo BL602, PS5 Oberon, Xbox Series X Scarlett, Steam Deck Aerith, Nvidia Tegra T239, Xbox One Durango, PS4 Liverpool, Xbox 360 Vejle, Xbox Series S Lockhart, Steam Deck OLED Sephiroth, Intel Cyclone V SoC, AMD Versal, Microchip PolarFire SoC, Intel Arria 10 SoC, Intel Stratix 10 SoC, Altera Excalibur, Xilinx Zynq UltraScale+ RFSoC, Microchip SmartFusion2, Intel Agilex SoC FPGA, PULPino, OpenTitan, LiteX, SiFive Freedom E310, OpenPiton, PULPissimo, Occamy, OpenSPARC T1, Caravel, Mobileye EyeQ5, NVIDIA BlueField-3, Hailo-8, NVIDIA Drive Orin, Marvell Armada, Freescale QorIQ, Qualcomm Snapdragon Ride, Broadcom BCM5871X, NXP S32G, TI TDA4VM, Google Edge TPU, Intel Movidius Myriad 2, StrongARM SA-1110, Motorola DragonBall, Cirrus Logic EP7312, Intel XScale PXA255, Intel Quark, Atmel AT91SAM9, Apple A20 Pro, Apple A-series, Intel Atom Z2460, Marvell PXA270, Samsung S5PC100, AMD Ryzen Z1, Sun UltraSPARC T2, SpacemiT K1, Nordic nRF5340, Scorpio Engine, SiFive FU540, SiFive FU740, TI Jacinto, Mobileye EyeQ6, StrongARM SA-1100, DragonBall MC68328, NXP i.MX 8M, SiFive FE310, Qualcomm MSM7200, Intel Lakefield, AmpereOne, Microsoft Azure Cobalt 100, TI Sitara AM335x, Allwinner D1, Samsung Exynos 5422, Telink TLSR8258, Zynq UltraScale+ RFSoC, Intel Movidius Myriad X, MediaTek MT7621, Amlogic S7, Allwinner H313, Allwinner H618, Allwinner A527, RZ/G2LC, Exynos 5422, AMD R-Series, Samsung S5L8900, AMD Ryzen AI 300, Intel Alder Lake-N, Phytium FT-2000, Realtek RTL8720DN, ESP32-C6, NXP Kinetis KW41Z, AMD Ryzen Z1 Extreme, Microsemi SmartFusion2, Altera Arria V SoC, PULP, SweRVolf, Ambarella CV.
- Folded into an existing answer as an alias (2): ESP32-S3 -> ESP32, ESP32-C3 -> ESP32.
- Rejected to design/inbox-rejected/system-on-chip.md: 0.
- Left for you in the Inbox: 19 (17 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:11 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (467): Qualcomm MDM9615, Qualcomm SDX55, Qualcomm SDX65, Broadcom STB SoC, Cheshire, Atom SoC, Snapdragon X75, Qualcomm Lemans, Snapdragon 7s Gen 3 / 7+ Gen 3, Apple A12X/A12Z, Allwinner A333, Allwinner A733, Amlogic AML8726-M, Qualcomm APQ8017, Qualcomm APQ8026, Qualcomm APQ8028, Qualcomm APQ8030, Qualcomm APQ8053, Qualcomm APQ8055, Qualcomm APQ8060, Qualcomm APQ8060A, APQ8084, AT91CAP7, AT91CAP9, ATM702x, AWS Graviton2, AWS Graviton3, AWS Graviton4, AWS Graviton5, Actel SmartFusion, Actions ATM702x, Alif Semiconductor Ensemble, Amlogic AML8726, Amlogic M805, Amlogic S9 Family, Ampere Computing AmpereOne, Ampere eMAG, Analog Devices ADuCM4x50, Analog Devices ADuCM300, ASPEED AST2400, Atmel SAMA5D3, Broadcom BCM21xxx, Broadcom BCM2711, Broadcom BCM2836, Broadcom BCM2837, Cavium CNS3xxx, Cirrus Logic EP93xx, Cirrus Logic PS7000 series, Cypress PSoC 4000, Cypress PSoC 4000S, TI DM38x, TI DaVinci, Dialog DA1469x, MediaTek Dimensity 7200, MediaTek Dimensity 7500, MediaTek Dimensity 9000/9000+, Dimensity 9200, Dimensity 9400, Dimensity 9500, EFM32 Tiny Gecko, EZchip TILE-Mx100, Exynos 1080, Exynos 1580, Exynos 2500, Exynos 7570, Exynos 7872, Exynos 880, Exynos 9820, Snapdragon S1, Snapdragon S2, Snapdragon S3, Snapdragon S4 Plus, Snapdragon S4 Pro, Freescale i.MX1x, Freescale i.MX3x, Freescale i.MX5, Freescale i.MX6, Fujitsu FM3, GigaDevice GD32E2xx, GigaDevice GD32E5, Google Tensor G2, Google Tensor G3, Google Tensor G4, Google Tensor G5, Graviton5, HiSilicon K3V2, HiSilicon K3V3, HiSilicon Kirin 620, HiSilicon Kirin 710, HiSilicon Kirin 810, HiSilicon Kirin 9010S, HiSilicon Kirin 950, HiSilicon Hi1610, Holtek HT32F, Infineon PSoC Edge, Infineon XMC1000, Infineon XMC4000, InfoTM iMAPx820, InfoTM iMAPx912, InfoTM iMAPx210/220, Kirin 710, Kirin 810, Kirin 950, MediaTek Kompanio 540, Kunpeng 916, LPC1100, LPC1300, LPC2100, LPC2900, LPC3000, LPC4000, LPC5500, LPC800, Leadcore LC1810, Leadcore LC1813, MSM2300, MSM2310, MSM3000, MSM3100, MSM3300, MSM5000, MSM5100, MSM5105, MSM5200, MSM5500, MSM6000, MSM6025, MSM6050, MSM6100, MSM6125, MSM6150, MSM6175, MSM6200, MSM6225, MSM6245, MSM6246, MSM6250, MSM6255A, MSM6260, MSM6275, MSM6280, MSM6280A, MSM6290, MSM6300, MSM6500, MSM6550, MSM6550A, MSM6575, MSM6800, MSM6800A, MSM7200A, MSM7201, MSM7201A, MSM7225, MSM7225A, MSM7227, MSM7227A, MSM7230, MSM7500, MSM7500A, MSM7600, MSM7600A, MSM7625, MSM7625A, MSM7627, MSM7627A, MSM7850, MSM8208, MSM8225, MSM8225Q, MSM8226, MSM8227, MSM8228, MSM8230, MSM8255, MSM8255T, MSM8260, MSM8260A, MSM8274AA, MSM8274AB, MSM8274AC, MSM8625, MSM8625Q, MSM8626, MSM8627, MSM8628, MSM8630, MSM8655, MSM8655T, MSM8660, MSM8660A, MSM8674AA, MSM8674AB, MSM8905, MSM8909, MSM8909W, MSM8920, MSM8926, MSM8928, MSM8929, MSM8930, MSM8936, MSM8940, MSM8952, MSM8960T Pro, MSM8960T, MSM8974AA, MSM8974AB, MSM8974AC, MSM8976 Pro, MSM8996 Pro-AB, MSM8996 Pro-AC, MT6762, MT6765, MT6768, MT6769, MT6781, MediaTek MT6797, MediaTek MT6833, MediaTek MT6873, MediaTek MT6877, MediaTek MT6879, MediaTek MT8135, MediaTek MT8161, Marvell Armada 1500 Mini, Marvell Armada 1500 Mini Plus, Marvell Armada PXA1928, Marvell ThunderX3, MediaTek Dimensity 9200, MediaTek Dimensity 9400, MediaTek Dimensity 9500, MediaTek MT6771, MediaTek MT6799, Microchip CEC1302, Microsoft Azure Cobalt 200, Mindspeed Comcerto 1000, NXP S32, NXP LPC1100, NXP LPC1300, NXP LPC2100, NXP LPC2900, NXP LPC4000, NXP LPC5500, NXP LPC800, NXP QorIQ LS2, NXP S32Z, NXP i.MX 7, NXP i.MX 8X, Nexperia PNX4008, Nomadik STn8815, Nomadik STn8820, Nordic nRF51, Nordic nRF52, Nordic nRF91, Nufront NuSmart 2816M, Nuvoton M23xx, Nuvoton NUC900, Nvidia GB10 Superchip, Nvidia Tegra 4, Nvidia Tegra APX, Nvidia Tegra K1, Nvidia Tegra Xavier, ON Semiconductor RSL15, QCC3001, QCC3002, QCC3003, QCC3004, QCC3005, QCC3020, QCC3021, QCC3024, QCC3026, QCC3031, QCC3034, QCC3040, QCC3046, QCC5121, QCC5124, QCC5125, QCC5141, QCC5144, QCS403, QCS405, QCS407, QCS603, QM215, QSC6010, QSC6055, QSC6075, QSC6155, QSC6175, QSC6185, QSC6195, QSC6240, QSC6270, QSC6295, QSC6695, QSC7230, QSD8650, QorIQ LS1028A, QorIQ LS1046A, QorIQ LS1088A, QorIQ LS2088A, QorIQ LX2160A, Qualcomm MSM7000, Qualcomm Snapdragon 200, Qualcomm Snapdragon 650, Qualcomm Snapdragon 670, Qualcomm Snapdragon 690, Qualcomm Snapdragon 7 Gen 3, Qualcomm Snapdragon 7+ Gen 3, Qualcomm Snapdragon 8 Gen 2, Qualcomm Snapdragon 888, Qualcomm Snapdragon S4 Play, Rockchip RK27xx, Rockchip RK291x, Rockchip RK292x, Renesas EMMA EV2, Renesas R-Car H2, Renesas RA4, Renesas RA4W1, Renesas RA8, Renesas RZ/G2E, Renesas RZ/N2L, Renesas RZ/T1, Renesas RZ/V2M, Renesas Synergy S1, Renesas Synergy S3, Rockchip RK3126, Samsung S3C24xx, Samsung S3C64xx, Apple S5L8720, Samsung S5P6422, Samsung S5P6442, Apple S6, Apple S7, Apple S8, Qualcomm SA4155P, Qualcomm SA6145P, Qualcomm SA6150P, Qualcomm SA6155, Qualcomm SA6155P, Qualcomm SA7255P, Qualcomm SA8145P, Qualcomm SA8150P, Qualcomm SA8155, Qualcomm SA8195P, Qualcomm SA8255P, Qualcomm SA8650P, Qualcomm SA8770P, AT91SAM7L, AT91SAM9G, SAMA5D3, SC7180P, SC7731, SC8180, SC8180XP, SC8280, SC9820E, SC9832E, SC9863A, SDA660, SDM429, SDM429W, SDM439, SDM710, SDM712, SM4350, SM4375, SM4635, SM6150, SM6225, SM6450, SM6475, SM8475, SM8635, SM8850, STM32C5, STM32N6, ST-NXP Wireless Nomadik STn8820, Nomadik STn8810, STM32F0, STM32F1, STM32F3, STM32F7, STM32L0, STR7, STR9, Stellar G, Samsung Exynos 990, Silicon Labs Precision32, Silicon Labs Wireless Gecko Series 2, TI Sitara AM3xxx, TI Sitara AM4xxx, TI Sitara AM5xxx, TI Sitara AM6xxx, Qualcomm Snapdragon 4 Gen 1, Qualcomm Snapdragon 480, Qualcomm Snapdragon 6 Gen 4, Snapdragon 7 Gen 1, Snapdragon 7 Gen 3, Snapdragon 7+ Gen 3, Snapdragon 7+ Gen 2, Snapdragon 860, Snapdragon X2 Elite Extreme, Snapdragon X2 Plus, Sonix SN32F700, TCC8803, TCC892x, Telechips TCC8902, Tiva TM4C, OMAP1, OMAP2, OMAP3, OMAP4, OMAP5, Hercules RM4x, RM57x, Sitara AM6x, Toshiba TX03, Toshiba TX04, UNISOC SC7731, UNISOC SC9820E, UNISOC SC9863A, VIA WonderMedia WM87x0, VIA WonderMedia WM88x0, Vorago VA108x0, Snapdragon W5+ Gen 1, Snapdragon W5+ Gen 2, Snapdragon Wear 1200, Snapdragon Wear 2500, Snapdragon X1E-00-1DE, Snapdragon X1E-84-100, Snapdragon X1P-46-100, Snapdragon X1P-66-100, Snapdragon X2E-80-100, Snapdragon X2E-84-100, Snapdragon X2E-88-100, Snapdragon X2E-96-100, Snapdragon X2P-64-100, Snapdragon XR2 Gen 2, Snapdragon XR2+ Gen 1, Snapdragon XR2+ Gen 2, Xiaomi XRING O1, Xilinx Zynq-7000, Xilinx Zynq UltraScale+ MPSoC, ZiiLABS ZMS-05, ZiiLABS ZMS-08, ZiiLABS ZMS-20, Xilinx Zynq RFSoC, i.MX1, i.MX3x, i.MX5, i.MX6, i.MX6UL, i.MX7, i.MX8, i.MX8M, i.MX 8X, Google Tensor G6, HiSilicon Kirin 8000A, LC1810, LC1813, RDA RDA8810PL, Scaleo OLEA, iMAPx820, iMAPx912.
- Folded into an existing answer as an alias (3): MSM8916 v2 -> Snapdragon 410, MSM8939 v2 -> Snapdragon 615, Qualcomm Snapdragon 4 Gen 2 Accelerated Edition -> Snapdragon 4 Gen 2.
- Rejected to design/inbox-rejected/system-on-chip.md: 1.
- Left for you in the Inbox: 77 (75 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:00 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): BCM21xxx (Listed on the Qualcomm page, but it is a wildcard family placeholder for Broadcom BCM21xxx parts (e.g. BCM21654), not a specific named chip. Too generic and uncertain as an answer.))

- Accepted into their suggested tiers as (auto), no source names them (60): BlackParrot, Wii U Latte, Atmel ATmega328P, Atmel SAM D21, Microchip PIC32, Altera Cyclone V, Altera Stratix 10, BCM2836, Holtek HT32F52000, MSM6250A, MSP432, MStar 6A928, MStar 6A938, MT673x, MT675x, MediaTek MT65xx, MediaTek MT62xx, Philips Nexperia PNX4008, Qualcomm Snapdragon 410E, Qualcomm Snapdragon 600E, Qualcomm Snapdragon 602A, Snapdragon 800E, Snapdragon 810E, Snapdragon 820Am, Snapdragon 820E, Snapdragon 855A, Telechips TCC8803, Telechips TCC892x, Nuvoton NuMicro, APQ8009, APQ8064, MSM8210, MSM8212, MSM8610, MSM8612, S3C2410, S3C2412, S3C2413, S3C2416, S3C2440, S3C2442, S3C2443, S3C2450, S3C44B0, S3C6410, S5L2010, S5L8701, S5L8702, S5L8723, S5L8730, S5L8740, S5P6450, Qualcomm SM6225, Qualcomm SM6375, Qualcomm SM6435, Qualcomm SM6475, Qualcomm SM7150, Qualcomm SM7250, Qualcomm SM7325, Qualcomm SM7350.
- Folded into an existing answer as an alias (11): SM6150-AC -> SM6150, SM6225-AD -> SM6225, SM8150-AC -> Snapdragon 855, SM8550-AB -> Snapdragon 8 Gen 2, SM8550-AC -> Snapdragon 8 Gen 2, SM8650-AA -> Snapdragon 8 Gen 3, SM8650-AB -> Snapdragon 8 Gen 3, Qualcomm SM7450 -> Snapdragon 7 Gen 1, Qualcomm SM7475 -> Snapdragon 7+ Gen 2, Qualcomm SM7550 -> Snapdragon 7 Gen 3, Qualcomm SM7675 -> Snapdragon 7+ Gen 3.
- Rejected to design/inbox-rejected/system-on-chip.md: 19.
- Left for you in the Inbox: 58 (56 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (41): MediaTek MT6769, MSM7225AB, MSM8230AB, MSM8630AB, MSM8909AA, MSM8930AA, MSM8930AB, MSM8960DT, SM4250-AA, SM4350-AC, SM4450-AF, SM6115-AC, Qualcomm SM7435, Qualcomm SM7635, Qualcomm SM7750, AT91CAP, Intel Atom, Baikal-T1, DIGIC, DS80C390, ELVEES Multicore, IXP1200, Intel Timna, MT6235, MediaGX, Milbeaut, Milkymist SoC, NVIDIA BlueField, NVIDIA RTX Spark, PowerQUICC, Rabbit 2000, SiRFstarIII, Single-chip Cloud Computer, TILE-Gx, TILE64, TILEPro64, Texas Instruments AR7, Texas Instruments DaVinci, Tolapai, Vybrid, Xilleon.
- Folded into an existing answer as an alias (9): Qualcomm APQ8064-1AA -> APQ8064, Qualcomm APQ8064AB -> APQ8064, Qualcomm APQ8064M -> APQ8064, APQ8064T -> APQ8064, MSM8953 Pro -> Snapdragon 625, SM8150P -> Snapdragon 855, SM8250-AB -> Snapdragon 865, SM8250-AC -> Snapdragon 865, SM8350-AC -> Snapdragon 888.
- Rejected to design/inbox-rejected/system-on-chip.md: 1.
- Left for you in the Inbox: 40 (38 unsure, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:02 UTC (Sonnet; its 21 unsure to Opus, which answered 18; precision check 8/10, second sample 7/10; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): TMS320F28xx (TI C2000 DSP/MCU family; evidence only from the alias on a Qualcomm list, and the 'xx' wildcard name is a placeholder rather than a named chip.); Durango (Xbox One's codename/board; no source, ambiguous namesake. Not a distinct SoC name; unsure it counts.); ST33K (STMicroelectronics ST33K is a secure element/smartcard MCU, not a Qualcomm SoC. It appears on the Qualcomm list only as a companion part, and there is no evidence it is a full SoC.); Lockhart (No source; Lockhart is the Xbox Series S codename (a device) or a namesake, not a SoC name. Unsure it names a chip.); SA9000P • AI Accelerator (Source line is a table label with a bullet fragment. The SA9000P is an AI accelerator add-on to Snapdragon Ride, not a standalone SoC, and the name is a malformed fragment.))

- Accepted into their suggested tiers as (auto), no source names them (15): APQ8074AA, APQ8074AB, MT6761V, Dimensity 9600 Pro, Kirin 9010S, SM8425, X1-26-101, X2E-90-100, Xiaomi Xring O3, APQ8030AB, Apple M6, Emotion Engine, MCST-R500S, MSX-Engine, QUICC.
- Folded into an existing answer as an alias (2): Lahaina -> Snapdragon 888, SM6650 [ 134 ] -> Qualcomm Snapdragon 6 Gen 4.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/system-on-chip.md: 10.
- Left for you in the Inbox: 13 (11 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 04:45 UTC (Sonnet; its 64 unsure to Opus, which answered 63; precision check 9/10; flagged (stayed in the Inbox): TMS320F28xx (TI C2000 F28x is a DSP-style MCU family; the evidence line is a mismatched Snapdragon list reconstruction, and the name is a wildcard pattern rather than a specific named chip. Not clearly an SoC; unsure.))

- Accepted into their suggested tiers as (auto), no source names them (536): AIoT i300A, AIoT i300B, AIoT i300PA, AIoT i300PB, AIoT i500P, APL0098, APL0278, APL0298, APL2298, Allwinner A200, Allwinner A23, Allwinner A300, Allwinner A301, Allwinner A33, Allwinner A40i, Allwinner A50, Allwinner A63, Allwinner A83T, Allwinner F10, Allwinner F13, Allwinner F18, Allwinner F1E200, Allwinner F20, Allwinner H2, Allwinner H64, Allwinner H8, Allwinner R16, Allwinner R18, Allwinner R58, Allwinner T2, Allwinner T8, Amlogic A111, Amlogic A112, Amlogic A113, Amlogic A311X, Amlogic AML7366-M6C, Amlogic AML8726-M3, Amlogic AML8726-M6, Amlogic C305X, Amlogic C308X, Amlogic M6C, Amlogic M6D, Amlogic M6L, Amlogic M801, Amlogic M802, Amlogic M806, Amlogic M948, Amlogic MX, Amlogic S802, Amlogic S805, Amlogic S805X2, Amlogic S806, Amlogic S812, Amlogic S905L, Amlogic S905X2, Amlogic S905X3, Amlogic S905X4, Amlogic S905X5, Amlogic S905Y2, Amlogic S905Z, Amlogic S908X, Amlogic S922D, Amlogic S922XJ, Amlogic S928X, Amlogic T826, Amlogic T828, Amlogic T866, Amlogic T868, Amlogic T920L, Amlogic T950, Amlogic T962, Amlogic T966, Amlogic T968, Amlogic V901D, Apple A12X Bionic, Apple A18 Pro, Apple A19 Pro, Apple H2, Apple M4 Max, Apple M4 Pro, Apple M5 Max, Apple M5 Pro, Apple M5 Ultra, Apple S10, Apple S11, Apple S1P, Apple S3, Apple S4, Apple S5, Ascend 310, Ascend 910, Ascend 910B, Ascend 910C, Ascend 920, Dimensity 1000+, Dimensity 1000C, Dimensity 1000L, Dimensity 1050, Dimensity 1080, Dimensity 1100, Dimensity 1300, Dimensity 6020, Dimensity 6080, Dimensity 6100+, Dimensity 6300, Dimensity 6360, Dimensity 6400, Dimensity 6500, Dimensity 7020, Dimensity 7025, Dimensity 7030, Dimensity 7050, Dimensity 7060, Dimensity 7100, Dimensity 720, Dimensity 7300, Dimensity 7300X, Dimensity 7300e, Dimensity 7350, Dimensity 7360, Dimensity 7400, Dimensity 7400X, Dimensity 7450, Dimensity 7450X, Dimensity 7550, Dimensity 7550X, Dimensity 8000, Dimensity 800U, Dimensity 8020, Dimensity 8050, Dimensity 810, Dimensity 8100, Dimensity 820, Dimensity 8200, Dimensity 8250, Dimensity 8300, Dimensity 8350, Dimensity 8400, Dimensity 8450, Dimensity 8500, Dimensity 8550, Dimensity 9000, Dimensity 9000+, Dimensity 920, Dimensity 9200+, Dimensity 930, Dimensity 9300+, Dimensity 9400+, Dimensity 9400e, Dimensity 9500M, Dimensity 9600M, ESP32-C2, ESP32-C5, ESP32-H2, ESP32-P4, ESP32-S2, Exynos 1330, Exynos 1380, Exynos 1480, Exynos 1680, Exynos 3 Dual 3250, Exynos 3 Quad 3470, Exynos 3 Quad 3475, Exynos 4 Quad 4412, Exynos 4 Quad 4415, Exynos 4212, Exynos 5 Hexa 5260, Exynos 5 Octa 5410, Exynos 5 Octa 5430, Exynos 5 Octa 5800, Exynos 7 Dual 7270, Exynos 7 Octa 5433, Exynos 7 Octa 7580, Exynos 7 Octa 7870, Exynos 7 Quad 7570, Exynos 7 Quad 7578, Exynos 7880, Exynos 7884, Exynos 7884A, Exynos 7904, Exynos 9609, Exynos 9610, Exynos 9611, Exynos 980, Exynos 9825, Exynos Auto 8890, Exynos Auto T5123, Exynos Auto V7, Exynos W1000, Exynos W930, Exynos i S111, Exynos i T200, Genio 1200, Genio 130, Genio 130A, MediaTek Genio 350, MediaTek Genio 500, MediaTek Helio A20, MediaTek Helio A22, MediaTek Helio A25, MediaTek Helio G100, MediaTek Helio G200, MediaTek Helio G25, MediaTek Helio G36, MediaTek Helio G37, MediaTek Helio G50, MediaTek Helio G70, MediaTek Helio G80, MediaTek Helio G81, MediaTek Helio G88, MediaTek Helio G90, MediaTek Helio G90T, MediaTek Helio G91, MediaTek Helio G92, MediaTek Helio G95, MediaTek Helio P15, MediaTek Helio P18, MediaTek Helio P20, MediaTek Helio P23, MediaTek Helio P25, MediaTek Helio P30, MediaTek Helio P70, MediaTek Helio P95, MediaTek Helio X23, MediaTek Helio X25, MediaTek Helio X27, HiSilicon Hi1612, Huawei K3V2E, HiSilicon Kirin 650, HiSilicon Kirin 655, HiSilicon Kirin 658, HiSilicon Kirin 659, HiSilicon Kirin 710A, HiSilicon Kirin 8000, Kirin 8020, HiSilicon Kirin 820, HiSilicon Kirin 820E, HiSilicon Kirin 9000E, Kirin 9000S1, Kirin 9020, Kirin 9030, Kirin 9030 Pro, Kirin 9050 Pro, Kirin 910, Kirin 910T, Kirin 920, Kirin 925, Kirin 928, Kirin 930, Kirin 935, Kirin 955, Kirin 960, Kirin 970, Kirin 980, Kirin 985, Kirin 990 4G, Kirin 990 5G, Kirin 990E 5G, Kirin A1, Kirin A2, Kirin T80, Kirin T82, Kirin T90, Kirin T90A, Kirin T91, Kirin T92, Kirin W80, Kompanio 1300T, Kompanio 1380, Kompanio 528, Kompanio 800T, Kompanio 828, Kompanio 900T, Kompanio Ultra 910, Kunpeng 920B, Kunpeng 950, MSM7501, Qualcomm MSM7501A, Qualcomm MSM7601, Qualcomm MSM7601A, Qualcomm MSM7630, MediaTek MT2502, MediaTek MT2523D, MediaTek MT2523G, MediaTek MT2601, MediaTek MT2621, MediaTek MT2625, MediaTek MT2713, MediaTek MT2715, MediaTek MT2718, MediaTek MT3332, MediaTek MT3333, MediaTek MT3336, MediaTek MT3337, MediaTek MT3339, MediaTek MT5327, MediaTek MT5329, MediaTek MT5366, MediaTek MT5389, MediaTek MT5395, MediaTek MT5396, MediaTek MT5398, MediaTek MT5505, MediaTek MT5561, MediaTek MT5580, MediaTek MT5582, MediaTek MT5592, MediaTek MT5595, MediaTek MT5596, MediaTek MT5597, MediaTek MT5895, MediaTek MT6280, MediaTek MT6572, MediaTek MT7988A, MediaTek MT7988D, MediaTek MT8362A, MediaTek MT8362B, MediaTek MT8385, MediaTek MT8626, MediaTek MT8628, MediaTek MT8646, MediaTek MT8648, MediaTek MT8665, MediaTek MT8666, MediaTek MT8673, MediaTek MT8675, MediaTek MT8676, MediaTek MT8678, MediaTek MT9602, MediaTek MT9612, MediaTek MT9613, MediaTek MT9632, MediaTek MT9638, MediaTek MT9652, MediaTek MT9675, MediaTek MT9685, MediaTek MT9686, MediaTek MT9950, MediaTek MT9970A, MediaTek Pentonic 1000, MediaTek Pentonic 2000, MediaTek Pentonic 700, MediaTek Pentonic 800, MediaTek Pentonic 900, MediaTek RT3883, MediaTek RT6856, OMAP-DM270, OMAP-DM299, OMAP-DM500, OMAP-DM510, OMAP-DM515, OMAP-DM525, OMAP-L132, OMAP-L137, OMAP-L138, OMAP1510, OMAP161x, OMAP162x, OMAP171x, OMAP2420, OMAP2430, OMAP2431, OMAP310, OMAP331, OMAP3410, OMAP3420, OMAP3440, OMAP3503, OMAP3515, OMAP3525, OMAP3530, OMAP3621, OMAP3622, OMAP3630, OMAP3640, OMAP5430, OMAP5432, OMAP5910, OMAP5912, OMAP710, OMAP730, OMAP733, OMAP750, OMAP850, OMAP-V1030, OMAP-V1035, Qualcomm Snapdragon 205, Qualcomm Snapdragon 215, Rockchip RK2806, Rockchip RK2808A, Rockchip RK2816, Rockchip RK2906, Rockchip RK2926, Rockchip RK2928, Rockchip RK3026, Rockchip RK3028, Rockchip RK3068, Rockchip RK3128, Rockchip RK3168, Rockchip RK3668, Rockchip RK3688, STM32C0, STM32F2, STM32F4, STM32G0, STM32G4, STM32H7, STM32L1, STM32L4, STM32L4+, STM32L5, STM32MP1, STM32 MP2, STM32 U0, STM32 U3, STM32 U5, STM32W108, Snapdragon 208, Snapdragon 212, Snapdragon 4 Gen 1, Snapdragon 4 Gen 4, Snapdragon 4 Gen 5, Snapdragon 400, Snapdragon 412, Snapdragon 415, Snapdragon 427, Snapdragon 435, Snapdragon 480+, Snapdragon 4s Gen 2, Snapdragon 6 Gen 3, Snapdragon 6 Gen 5, Snapdragon 600, Snapdragon 602A, Snapdragon 610, Snapdragon 616, Snapdragon 617, Snapdragon 626, Snapdragon 675, Snapdragon 678, Snapdragon 685, Snapdragon 6s 4G Gen 1, Snapdragon 6s 4G Gen 2, Snapdragon 6s Gen 3, Snapdragon 6s Gen 4, Snapdragon 7 Gen 4, Snapdragon 710, Snapdragon 712, Snapdragon 730G, Snapdragon 732G, Snapdragon 765, Snapdragon 765G, Snapdragon 768G, Snapdragon 778G+, Snapdragon 780G, Snapdragon 782G, Snapdragon 7s Gen 2, Snapdragon 7s Gen 3, Snapdragon 7s Gen 4, Snapdragon 8 Elite Gen 6, Snapdragon 8 Gen 5, Snapdragon 805, Snapdragon 820A, Snapdragon 870, Snapdragon 888+, Snapdragon 8c, Snapdragon 8cx Gen 2 5G, Snapdragon 8s Gen 3, Snapdragon 8s Gen 4, Snapdragon AR1 Gen 1, Snapdragon AR2 Gen 1, Snapdragon G3x Gen 1, Snapdragon S4 Play, Tegra 600, Tegra 650, Tegra APX 2500, Tegra APX 2600, Tegra Atlan, Tegra X1+, i.MX 6 Dual, i.MX 6 DualLite, i.MX 6 DualPlus, i.MX 6 Quad, i.MX 6 QuadPlus, i.MX 6 SLL, i.MX 6 Solo, i.MX 6 SoloLite, i.MX 6 SoloX, i.MX 6 ULL, i.MX 6 UltraLite, i.MX 7Dual, i.MX 7Solo, i.MX 8 DualMax, i.MX 8 DualXPlus, i.MX 8 QuadPlus, i.MX 8M Dual, i.MX 8M Solo, i.MX RT1050, i.MX RT1160, i.MX RT1170, i.MX RT500, i.MX RT600, i.MX RT700, i.MX21, i.MX233, i.MX251, i.MX253, i.MX255, i.MX257, i.MX258, i.MX27, i.MX280, i.MX281, i.MX283, i.MX285, i.MX286, i.MX287, i.MX31, i.MX35, i.MX351, i.MX353, i.MX355, i.MX356, i.MX357, i.MX37, i.MX507, i.MX508, i.MX512, i.MX513, i.MX514, i.MX515, i.MX516, i.MX534, i.MX535, i.MX536, i.MX537, i.MXL.
- Folded into an existing answer as an alias (15): HiSilicon Kirin 710F -> Kirin 710, HiSilicon Kirin 9000L -> Kirin, RP2350A -> RP2350, RP2350B -> RP2350, RP2354A -> RP2350, RP2354B -> RP2350, Rockchip RK3188T -> Rockchip RK3188, Rockchip RK3288-C -> Rockchip RK3288, Rockchip RK3588S2 -> Rockchip RK3588, Snapdragon 410E -> Snapdragon 410, Tegra X1 (T210) -> Tegra X1, Nvidia Grace (T241) -> Nvidia Grace, i.MX 8M Mini Lite -> i.MX 8M Mini, i.MX 8M QuadLite -> i.MX8M, i.MX 8ULP-CS -> i.MX 8ULP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/system-on-chip.md: 10.
- Left for you in the Inbox: 28 (26 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:45 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): A15 Bionic -> Apple A15.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/system-on-chip.md: 0.
- Left for you in the Inbox: 29 (27 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:22 UTC (Sonnet; its 94 unsure to Opus, which answered 83; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (275): Oberon, AMD Liverpool, AMD Pensando Elba, AMD Élan SC400, AMD Élan SC520, Annapurna Labs Alpine v2, Atheros AR7161, Atheros AR9331, Atmel AT91SAM9260, Bestechnic BES2300, Briey, Broadcom BCM6358, CPU AGB, CPU CGB, CPU NTR, Carfield, Celerity, Columbia ESP, Croc, Esperanto ET-SoC-1, Freescale HCS12, Freescale MPC8548, Freescale P2020, Freescale S08, Freescale i.MX28, Fungible F1, Geode SC1100, Goke GK7205V200, Grain Media GM8136, HiSilicon Hi3516, HiSilicon Hi3518, HiSilicon Hi3798CV200, HiSilicon Hi3861, Hitachi SH7091, Hudson Soft HuC6280, Infineon AURIX, Ingenic JZ4740, Ingenic JZ4780, Ingenic T31, Intel Bay Trail, Intel CE4100, Intel Denverton, Intel Gemini Lake, Intel Jasper Lake, Intel Merrifield, Intel Mount Evans, Intel Snow Ridge, Kalray MPPA, Loongson 2K1000, MagicEyes MP2520F, Marvell Armada 3700, Marvell Armada 8040, Marvell Kirkwood, Microchip dsPIC, Motorola 68HC08, National Semiconductor COP400, National Semiconductor COP8, NetLogic XLP, Novatek NT96650, OMAP4430, Parallax Propeller, PicoSoC, Qualcomm Atheros QCA9558, Qualcomm CSR8675, Ralink RT3052, Ralink RT5350, Realtek RTD1295, STM8, STMicroelectronics ST6, STMicroelectronics ST7, STMicroelectronics STPC, STMicroelectronics STi7105, Sigma Designs SMP8635, SigmaStar SSC335, Sunplus SPG243, TI AM335x, TI TMS1000, TI TMS370, Tenstorrent Blackhole, V.R. Technology VT02, V.R. Technology VT03, Vortex86EX, WCH CH32V003, WCH CH582, WinnerMicro W800, X-HEEP, ZFx86, Zhaoxin KX-6000, National Semiconductor CR16, Freescale S12, Seiko Epson S1C17, Philips XA, EFM32 Zero Gecko, Nordic nRF91 Series, Freescale Kinetis, TI MSPM0, Seiko Epson S1C33, NEC 17K, COP400, MN1400, Seiko Epson S1C6x, TMS1000, W65C134, W65C265, 68HC08, 68HC12, 68HC16, NEC 75X, NEC 75XL, NEC 78K, NEC 78K0R, NEC 78K0S, C8051F, COP8, 8-bit LPC700, 8-bit MN1870, Seiko Epson S1C88, ST6, TMS370, 78K0, ADSP-21xx, EFM32 Wonder, AT89 series, AT91SAM, ATmega169, ATmega88, AVR32, American Microsystems S2000, CH32F103, Atmel SAM, Blackfin, C2000, C8051, CH32F203, CH32F205, CH32F207, CH32F208, CH32V103, CH32V203, CH32V208, CH32V303, CH32V305, CH32V307, CH56X, CH57X, CR16, Silicon Labs EFM8 series, ELM327, Elan EM78P GPIO-type MCU family, Elan EM78P low pin-count MCU family, Elan EM78P ADC-type MCU family, Essex SX 200, FCR4, FM3, FM4, Freescale 683XX, Freescale DSP56800, Freescale RS08, Fujitsu FR, F²MC Family, HK32 series, HT46RXX A/D type series, HT48FXX, HT48RXX, HT49RXX LCD type series, HT66FXX A/D Type Flash series, HT68FXX I/O Type Flash series, HT82XX Computer Peripheral series, HT85FXX 8051 Core based microcontroller series, HT95XX Telecom Peripheral series, Infineon TriCore, Infineon XMC, Intel 80186, Intel 80386EX, Intel 8061, Intel MCS-296, LPC700, M32C, M32R, MARC4, MAXQ, MCS-151, MCS-251, MN103, MN1500, MN1700, MN1880, MPC5554/MPC5566, MPC5777, MPC8240/MPC8250, MPC8540/MPC8555/MPC8560, MPC860, MPC5xx, MSPM0 series, MicroConverter, Mitsubishi 740, Mongoose V, Motorola 68HC12, Motorola 68HC16, Motorola S08, M·CORE, OpenSPARC, PIC16F84, PIC24, PIC32MZ, PPS-4, PSoC 1, PSoC 3, PSoC 5, Parallax SX, Philips 68070, PowerPC 5000, PowerPC MPC5xx, PowerQUICC II, PowerQUICC III, Propeller, Qorivva, R32C, Rockwell R6501, Rockwell R6511, R8070, RS08, RS13100, RS14100, Rabbit 3000, Rabbit 4000, Rabbit 5000, Rabbit 6000, S08, S1C6x, SHAKTI, SM2XX, SM321, SM323, SM325, SM330, SM340, SM350, SM370, SPARClite, SPC5, SPC900 series, SPC970 series, SR110 series, ST7, Stellaris, Sunway SW26010, SHARC, SuperH, TLCS-47, TLCS-870, TLCS-900, TLE984x, TLE986x, TLE987x, TMS320, TMS7000, TX19A, Texas Instruments TMS1000, Texas Instruments TMS1100, TigerSHARC, Tiva C Series, Toshiba TLCS, TriCore, XC800, XCore XS1, XE166, XE8000, XMC, Z80182, Zilog Z180, Zilog Z280, dsPIC, μCOM-4, μPSD.
- Folded into an existing answer as an alias (19): ST10 -> Infineon C166, 68HC05 -> Motorola 6805, AT90 -> Atmel AVR, ATmega328 -> Atmel ATmega328P, C166 family -> Infineon C166, C167 family -> Infineon C166, H8 Family -> Renesas H8, H8/Super Low Power -> Renesas H8, H8S -> Renesas H8, H8SX -> Renesas H8, MCF5xxx -> Freescale ColdFire, Motorola 68HC05 -> Motorola 6805, PIC10 and PIC12 -> Microchip PIC, PIC10/12/16/17/18 -> Microchip PIC, PIC32MM -> Microchip PIC32, PIC32MX -> Microchip PIC32, PICAXE -> Microchip PIC, Renesas R8C/Tiny -> Renesas R8C, Z8 Encore! -> Zilog eZ8 Encore!.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/system-on-chip.md: 57.
- Left for you in the Inbox: 51 (49 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (19): MT6763T -> MediaTek Helio P23, SM7635 [ 179 ] -> Snapdragon 7s Gen 3, Kirin 9006C -> HiSilicon Kirin 9000E, Kirin 9030S -> Kirin 9030, i.MX21S -> i.MX21, i.MX27L -> i.MX27, i.MX31L -> i.MX31, CR16C -> CR16, FR -> Fujitsu FR, FR Family -> Fujitsu FR, HT48FXX Flash I/O type series -> HT48FXX, HT48RXX I/O type series -> HT48RXX, MELPS 740 -> Mitsubishi 740, MN1030 -> MN103, MPC500 -> MPC5xx, PIC16x84 -> PIC16F84, PIC24/dsPIC -> PIC24, Stellaris and Tiva families -> Stellaris, XC2000 family -> XE166.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/system-on-chip.md: 5.
- Left for you in the Inbox: 27 (25 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## system-on-chip
_Name a system on a chip_

Works on my machine:
- [ ] Snapdragon 845
- [ ] Rockchip RK3399
- [ ] Allwinner A64
- [ ] Snapdragon 835
- [ ] Amlogic S905
- [ ] Tegra
- [ ] Apple T2
- [ ] Versal
- [ ] Tegra X1
- [ ] Zynq UltraScale+ MPSoC
- [ ] RP2040
- [ ] Apple M1
- [ ] OMAP
- [ ] AWS Graviton
- [ ] Allwinner H3
- [ ] Exynos 7420
- [ ] Allwinner A10
- [ ] MediaTek Filogic
- [ ] Orin
- [ ] Xavier
- [ ] other: 

Bit Flip:
- [ ] Rockchip RK3308
- [ ] Allwinner A133
- [ ] Snapdragon 8cx
- [ ] Qualcomm IPQ8074
- [ ] Snapdragon 808
- [ ] Tegra K1 64-bit
- [ ] NXP S32V234
- [ ] MediaTek Helio X10
- [ ] Tegra Parker
- [ ] Exynos Auto V9
- [ ] NXP LS1028A
- [ ] Sony Handheld Engine
- [ ] Vortex86
- [ ] SigmaTel STMP3700
- [ ] Motorola X8 Mobile Computing System
- [ ] MediaTek MT3620
- [ ] Allwinner F1C200s
- [ ] MediaTek Pentonic
- [ ] Hummingbird
- [ ] MT3620
- [ ] Allwinner F1C100s
- [ ] Tegra APX
- [ ] Lantiq XWAY
- [ ] AMD Crowned Eagle
- [ ] Great Horned Owl
- [ ] Brown Falcon
- [ ] Pistachio
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 19 |
| filter | done | 86 |
| compare | done | 0 |
| escalate | done | 90 |
| merge | done | 27 |
| aliases | done | 64 |
| recall | done | 17 |
| links | done | 0 |
| precision | done | 24 |
| search | done | 0 |
| report | running |  |

## Pipeline report

Generated 2026-12-18 02:05 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/alias-pass.py system-on-chip` exited 1: system-on-chip: FAILED: haiku failed after 2 attempts: ValueError: alias keys not entry names exactly as listed: ['Infineon PSoC 4000S', 'Ricoh 2A03', 'Sharp LR35902', 'Motorola**

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Sony Handheld Engine; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 481, pass B kept 388 of 5499 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted; skipped: Snapdragon (its names match 2 different answers); Exynos (its names match 2 different answers); Apple A-series (its names match 3 different answers); MediaTek Dimensity (its names match 2 different answers) |
| head recall | PASS | head 39/39 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 137/143 (96%); 6 Inbox-only, 0 added to the Inbox; misses: Durango, Liverpool, Lockhart, BOOM, Chipyard, Cheshire (design/recall/system-on-chip-probe.md) |
| link coverage | WARN | 28/1108 answers have an article (0 found now) (3%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 1157 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | microprocessor: 130/1157 (11%) already score there, e.g. apple m1, intel atom, apple m1 max, apple m1 ultra, apple m2 |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 106 | 106 |
| Memory leak | 112 | 112 |
| Race condition | 250 | 250 |
| Heisenbug | 686 | 685 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 13.

Source gaps (report only, adopting a source is the owner's call): 6 listed answers the bank lacks; 24 proposed sources exist (design/source-audit/system-on-chip.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Sony Handheld Engine**: A real Sony SoC from the mid-2000s Clié PDA era, documented but almost nobody would think to type it.
- **Works on my machine: none**: No answer here has a nameable in-joke or shibboleth reputation. The famous SoCs (Snapdragon, M1, RP2040, Tegra) are sincere answers for any tech-literate player, and the deep cuts are merely obscure, not known as the clever pick.

Contenders:

- Bit Flip: Motorola X8 Mobile Computing System: The Moto X's custom multi-core SoC with dedicated contextual and language processors; real and documented, but few would recall the name.
- Bit Flip: Vortex86: An x86-compatible SoC line from DM&P in Taiwan, used in industrial boards; real and very rarely named.
- Bit Flip: Lantiq XWAY: A MIPS-based router and VoIP gateway SoC family, known mainly to OpenWrt developers.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## system-on-chip
_Name a system on a chip_

Works on my machine:
- [ ] Snapdragon 845
- [ ] Rockchip RK3399
- [ ] Allwinner A64
- [ ] Snapdragon 835
- [ ] Amlogic S905
- [ ] Tegra
- [ ] Apple T2
- [ ] Versal
- [ ] Tegra X1
- [ ] Zynq UltraScale+ MPSoC
- [ ] RP2040
- [ ] Apple M1
- [ ] OMAP
- [ ] AWS Graviton
- [ ] Allwinner H3
- [ ] Exynos 7420
- [ ] Allwinner A10
- [ ] MediaTek Filogic
- [ ] Orin
- [ ] Xavier
- [ ] other: 

Bit Flip:
- [ ] Rockchip RK3308
- [ ] Allwinner A133
- [ ] Snapdragon 8cx
- [ ] Qualcomm IPQ8074
- [ ] Snapdragon 808
- [ ] Tegra K1 64-bit
- [ ] NXP S32V234
- [ ] MediaTek Helio X10
- [ ] Tegra Parker
- [ ] Exynos Auto V9
- [ ] NXP LS1028A
- [ ] Sony Handheld Engine
- [ ] Vortex86
- [ ] SigmaTel STMP3700
- [ ] Motorola X8 Mobile Computing System
- [ ] MediaTek MT3620
- [ ] Allwinner F1C200s
- [ ] MediaTek Pentonic
- [ ] Hummingbird
- [ ] MT3620
- [ ] Allwinner F1C100s
- [ ] Tegra APX
- [ ] Lantiq XWAY
- [ ] AMD Crowned Eagle
- [ ] Great Horned Owl
- [ ] Brown Falcon
- [ ] Pistachio
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 19 |
| filter | done | 86 |
| compare | done | 0 |
| escalate | done | 90 |
| merge | done | 27 |
| aliases | failed | 148 |
| recall | done | 17 |
| links | pending |  |
| precision | done | 24 |
| search | pending |  |
| report | done | 0 |
