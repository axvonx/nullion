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

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 23:40 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Sony Handheld Engine; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 481, pass B kept 388 of 5499 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted; skipped: Snapdragon (its names match 2 different answers); Exynos (its names match 2 different answers); Apple A-series (its names match 3 different answers); MediaTek Dimensity (its names match 2 different answers) |
| head recall | PASS | head 39/39 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 137/143 (96%); 6 Inbox-only, 0 added to the Inbox; misses: Durango, Liverpool, Lockhart, BOOM, Chipyard, Cheshire (design/recall/system-on-chip-probe.md) |
| link coverage | WARN | 27/540 answers have an article (0 found now) (5%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 540 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 35 | 35 |
| Memory leak | 79 | 79 |
| Race condition | 207 | 207 |
| Heisenbug | 212 | 212 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 19.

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
| aliases | done | 64 |
| recall | done | 17 |
| links | done | 0 |
| precision | done | 24 |
| search | done | 0 |
| report | running |  |
