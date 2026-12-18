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
