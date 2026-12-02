# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: SoC, system on a chip, system-on-chip.

## system-on-chip

270 candidates; 208 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Tegra | 11 | 10 | 8 | 0.93 | off-by-one | counts | npe | — |
| Versal | 2 | 5 | 8 | 0.82 | race | judge | race | — |
| Google Tensor | 0 | 5 | 29 | 0.80 | npe | counts | npe | — |
| Exynos | 4 | 3 | 8 | 0.77 | off-by-one | judge | off-by-one | — |
| Zynq UltraScale+ MPSoC | 2 | 1 | 21 | 0.64 | npe | counts | leak | — |
| Snapdragon | 1 | 1 | 13 | 0.61 | npe | counts | off-by-one | — |
| Tegra X2 | 2 | 3 | 2 | 0.56 | race | judge | race | — |
| Apple silicon | 0 | 2 | 7 | 0.56 | npe | judge | npe | — |
| Apple M1 | 0 | 4 | 2 | 0.53 | off-by-one | judge | off-by-one | — |
| Tegra Xavier | 0 | 1 | 9 | 0.50 | race | judge | race | — |
| Keystone ⚠ counts said leak | 17 | 1 | 1 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| Tegra K1 | 0 | 3 | 1 | 0.41 | npe | judge | npe | — |
| X-Gene | 5 | 1 | 1 | 0.40 | race | judge | race | — |
| STM32 | 3 | 1 | 1 | 0.37 | npe | judge | npe | — |
| Apple M2 | 0 | 1 | 2 | 0.32 | npe | judge | npe | — |
| Tegra241 | 7 | 0 | 1 | 0.27 | race | judge | race | — |
| Exynos 990 | 0 | 1 | 1 | 0.26 | leak | judge | leak | — |
| i.MX | 5 | 0 | 1 | 0.25 | leak | judge | leak | — |
| Apple A10 Fusion | 0 | 2 | 0 | 0.25 | leak | judge | leak | — |
| Rockchip RK3588 | 1 | 0 | 2 | 0.22 | leak | judge | leak | — |
| SM8250 | 0 | 0 | 3 | 0.21 | leak | judge | leak | — |
| SM8750 | 0 | 0 | 3 | 0.21 | leak | judge | leak | — |
| OMAP ⚠ counts said heisenbug | 15 | 0 | 0 | 0.20 | npe | judge (override) | npe | — |
| Tegra X1 | 2 | 0 | 1 | 0.19 | npe | judge | npe | — |
| Octeon | 9 | 0 | 0 | 0.19 | race | judge | race | — |
| Marvell Orion | 7 | 0 | 0 | 0.17 | race | judge | race | — |
| QCS6490 | 0 | 0 | 2 | 0.17 | race | judge | race | — |
| Apple M4 | 0 | 0 | 2 | 0.17 | npe | judge | npe | — |
| i.MX 8M Plus | 1 | 0 | 1 | 0.16 | race | judge | race | — |
| R-Car | 1 | 0 | 1 | 0.16 | race | judge | race | — |
| QorIQ Layerscape | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| AMD APU | 0 | 1 | 0 | 0.15 | npe | judge | npe | — |
| SPEAr | 5 | 0 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| AM43xx | 5 | 0 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Pistachio | 4 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Lantiq XWAY | 4 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| MSM8996 | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| SM8650 | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| X1E80100 | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| i.MX 8QuadMax | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Versal Net | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| RP2350 | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| Apple A14 | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| R-Car V4H | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| TI J721E | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| QCS8550 | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| SA8295P | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Rockchip RK3399 | 2 | 0 | 0 | 0.09 | npe | judge | npe | — |
| NXP LS2088A | 2 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Allwinner A1X | 2 | 0 | 0 | 0.09 | race | judge | race | — |
| Qualcomm Centriq | 2 | 0 | 0 | 0.09 | race | judge | race | — |
| NXP LPC | 2 | 0 | 0 | 0.09 | race | judge | race | — |
| IPQ9574 | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Allwinner A64 | 1 | 0 | 0 | 0.06 | npe | judge | npe | — |
| NXP LS1088A | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NXP LS2080A | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NXP LX2160A | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| NXP S32V234 | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Rockchip RK3288 | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| Marvell Dove | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Hercules | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| RZ/V2H | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| BCM63xx | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| MSM8916 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MSM8953 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSM8992 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSM8994 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MSM8998 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| APQ8096 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SDM630 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SDM660 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SDM845 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SDM850 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SC7180 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SC7280 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SC8280XP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SM8150 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SM8350 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SM8450 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SM8550 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QCS404 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QRB5165 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPQ8074 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| X1P42100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S905 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amlogic S905X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S912 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S922X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic A311D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S905X3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic A311D2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic C3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic A1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip PX30 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3308 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3326 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3328 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3368 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3399Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3528 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockchip RK3562 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rockchip RK3566 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rockchip RK3568 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rockchip RK3576 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner A100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner A133 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner H5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner H6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Allwinner H616 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allwinner H313 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner H700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allwinner A523 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT2712 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Helio P10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Helio P90 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Helio X10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Helio X20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek MT7622 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT7981 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT7986 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT7988 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8167 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8173 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8183 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8186 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8188 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8192 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek MT8195 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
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
| i.MX 8QuadXPlus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| i.MX 8DualXPlus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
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
| Exynos 7870 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 7885 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 850 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 8895 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos 9810 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exynos Auto V9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exynos Auto V920 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tegra Orin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tegra Thor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A8X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A9X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A10X Fusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple T2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A11 Bionic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple M1 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M1 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M1 Ultra ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M2 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M2 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M2 Ultra ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M3 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M3 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple M5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AWS Graviton ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RP2040 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A5X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A6X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A12X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple A13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A15 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A17 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A18 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A19 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple S1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple S2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sitara ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nomadik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NovaThor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSM7000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SigmaTel STMP3700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sony Handheld Engine | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Motorola X8 Mobile Computing System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freedom U540 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD Élan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vortex86 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cypress PSoC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microchip SmartFusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EFM32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atmel AT91 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VEGA Microprocessors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car H3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R-Car M3-W ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R-Car M3-N ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car V3M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car V3H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car E3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car D3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car V3U ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R-Car S4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2L ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2N ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2UL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/V2L ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/T2H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM62x ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI AM64x ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI AM65x ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TI AM62A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM62P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM68 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI AM69 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI J7200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI J721S2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI J784S4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI J722S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSM8917 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSM8937 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSM8939 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QDU1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic A113 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic S905X5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SDM670 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SC8180X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SA8155P ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IPQ6018 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amlogic S905D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amlogic S4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaTek Dimensity 1200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaTek Kompanio Ultra 910 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXP LS2081A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| i.MX 8DualX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| i.MX 943 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exynos 7420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple M3 Ultra ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atom SoC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple A20 Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R-Car V4M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G2LC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/G3S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/V2N ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RZ/N2H ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): OMAP (counts said heisenbug, now npe), Keystone (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## system-on-chip
_Name a system on a chip_

Works on my machine:
- [ ] Rockchip RK3588
- [ ] Rockchip RK3399
- [ ] Allwinner A64
- [ ] RK3588
- [ ] RK3399
- [ ] Amlogic S905
- [ ] Apple T2
- [ ] Tegra X1
- [ ] Zynq UltraScale+ MPSoC
- [ ] Apple M1
- [ ] Freedom U540
- [ ] Vortex86
- [ ] Tegra
- [ ] OMAP
- [ ] other: 

Bit Flip:
- [ ] Rockchip PX30
- [ ] QDU1000
- [ ] SC7180
- [ ] QCS404
- [ ] RK3308
- [ ] Allwinner H700
- [ ] NXP LX2160A
- [ ] NXP S32V234
- [ ] MediaTek MT7622
- [ ] Apple T2
- [ ] Tegra X2
- [ ] Nomadik
- [ ] Sony Handheld Engine
- [ ] Motorola X8 Mobile Computing System
- [ ] Vortex86
- [ ] NovaThor
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 50 |
| harvest | done | 16 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 21 |
| aliases | done | 49 |
| recall | failed | 65 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## system-on-chip
_Name a system on a chip_

Works on my machine:
- [ ] Rockchip RK3588
- [ ] Rockchip RK3399
- [ ] Allwinner A64
- [ ] RK3588
- [ ] RK3399
- [ ] Amlogic S905
- [ ] Apple T2
- [ ] Tegra X1
- [ ] Zynq UltraScale+ MPSoC
- [ ] Apple M1
- [ ] Freedom U540
- [ ] Vortex86
- [ ] Tegra
- [ ] OMAP
- [ ] other: 

Bit Flip:
- [ ] Rockchip PX30
- [ ] QDU1000
- [ ] SC7180
- [ ] QCS404
- [ ] RK3308
- [ ] Allwinner H700
- [ ] NXP LX2160A
- [ ] NXP S32V234
- [ ] MediaTek MT7622
- [ ] Apple T2
- [ ] Tegra X2
- [ ] Nomadik
- [ ] Sony Handheld Engine
- [ ] Motorola X8 Mobile Computing System
- [ ] Vortex86
- [ ] NovaThor
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 50 |
| harvest | done | 16 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 21 |
| aliases | done | 49 |
| recall | failed | 67 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-02 23:48 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 28/55 well-known probe answers playable (51%, bar 75% for claude-sonnet-5-5); all depths 51/122 (42%); 52 Inbox-only, 19 added to the Inbox; misses: MediaTek Helio, Unisoc Tiger, Intel Atom Z2460, Intel Lunar Lake, Intel Meteor Lake, AMD Ryzen Z1, Microsoft SQ1, AMD St**

Needs a human look:
- scripts/bank/plans/system-on-chip.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Sony Handheld Engine; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 266, pass B kept 273 of 3301 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted; skipped: Snapdragon (its names match 2 different answers); Apple A-series (its names match 2 different answers) |
| head recall | FAIL | head 28/55 well-known probe answers playable (51%, bar 75% for claude-sonnet-5-5); all depths 51/122 (42%); 52 Inbox-only, 19 added to the Inbox; misses: MediaTek Helio, Unisoc Tiger, Intel Atom Z2460, Intel Lunar Lake, Intel Meteor Lake, AMD Ryzen Z1, Microsoft SQ1, AMD Strix Point, Ampere Altra, Fujitsu A64FX, Marvell ThunderX2, Intel Xeon D ... (design/recall/system-on-chip-probe.md): below 75%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 279 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 32 | 32 |
| Memory leak | 43 | 43 |
| Race condition | 89 | 89 |
| Heisenbug | 109 | 109 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 131.

Source gaps (report only, adopting a source is the owner's call): 75 listed answers the bank lacks; 22 proposed sources exist (design/source-audit/system-on-chip.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Sony Handheld Engine**: Sony's real CXD2230 SoC from early-2000s Clié PDAs is documented but almost no one would think to type it.
- **Works on my machine: none**: No candidate passes all three tests: RK3588, RK3399, M1 and Tegra X1 are popular, sincere answers, and Apple T2, OMAP and Freedom U540 are either known to ordinary tech readers or too obscure to carry a named in-joke reputation.

Contenders:

- Bit Flip: Motorola X8 Mobile Computing System: The Moto X (2013) SoC was a real Motorola-branded design built around a Snapdragon S4 Pro and extra co-processors, but it is almost never named as a chip.
- Bit Flip: Nomadik: ST-Ericsson's early multimedia application processor line for phones is real and verifiable, but almost forgotten.
- Bit Flip: NovaThor: ST-Ericsson's late Cortex-A9 phone SoC family is real and exotic, remembered mainly by Samsung and Sony Ericsson phone fans.
- Works on my machine: Vortex86: Embedded and retro-DOS people cite this Taiwanese x86 SoC as the one still being made, but its reputation is niche and probably not widely known enough to count as a shibboleth.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## system-on-chip
_Name a system on a chip_

Works on my machine:
- [ ] Rockchip RK3588
- [ ] Rockchip RK3399
- [ ] Allwinner A64
- [ ] RK3588
- [ ] RK3399
- [ ] Amlogic S905
- [ ] Apple T2
- [ ] Tegra X1
- [ ] Zynq UltraScale+ MPSoC
- [ ] Apple M1
- [ ] Freedom U540
- [ ] Vortex86
- [ ] Tegra
- [ ] OMAP
- [ ] other: 

Bit Flip:
- [ ] Rockchip PX30
- [ ] QDU1000
- [ ] SC7180
- [ ] QCS404
- [ ] RK3308
- [ ] Allwinner H700
- [ ] NXP LX2160A
- [ ] NXP S32V234
- [ ] MediaTek MT7622
- [ ] Apple T2
- [ ] Tegra X2
- [ ] Nomadik
- [ ] Sony Handheld Engine
- [ ] Motorola X8 Mobile Computing System
- [ ] Vortex86
- [ ] NovaThor
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 50 |
| harvest | done | 16 |
| filter | done | 54 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 21 |
| aliases | done | 49 |
| recall | failed | 104 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
