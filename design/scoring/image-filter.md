# Scoring: image-filter (Name an image filter)

78 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 22 (28%) | 22 | 0 |
| leak | 5 (6%) | 5 | 0 |
| race | 5 (6%) | 4 | 0 |
| heisenbug | 43 (55%) | 44 | 0 |

Same tier as today: 77/78 (99%).

## Off-by-one (3)

sepia 5.3 [0c 0q 1f 0s 0p], motion blur 5.0* [1191c 56q 0f 0s 0p], pixelate 4.9 [885c 63q 0f 0s 0p]

## Null pointer exception (22)

Gaussian blur 4.3 [4364c 224q 0f 0s 68p], low-pass filter 3.2 [9948c 182q 0f 0s 0p], Canny edge detector 3.1 [2962c 0q 0f 0s 0p], box blur 3.0* [611c 0q 0f 0s 15p], emboss 3.0* [0c 0q 15f 0s 0p], mosaic 3.0* [0c 0q 2f 0s 0p], oil paint 3.0 [0c 0q 0f 0s 0p], median filter 2.9 [1487c 0q 0f 0s 0p], posterise 2.7 [1502c 0q 0f 0s 11p], nearest-neighbour 2.6 [1480c 1166q 0f 0s 0p], mean filter 2.6 [0c 0q 0f 0s 0p], bicubic 2.4 [2595c 82q 0f 0s 4p], Sobel operator 2.4 [5311c 188q 0f 0s 4p], bilinear 2.4 [4652c 90q 0f 0s 0p], despeckle 2.4 [0c 0q 0f 0s 0p], CRT scanlines 2.3 [0c 0q 0f 0s 5p], histogram equalization 2.3 [1918c 22q 0f 0s 0p], gamma correction 2.2 [4310c 0q 0f 0s 0p], solarise 2.1 [977c 0q 0f 0s 2p], Laplacian operator 2.1 [1372c 0q 0f 0s 0p], unsharp mask 2.1 [1334c 0q 0f 0s 0p], vignette 2.0* [1813c 0q 0f 0s 0p]

## Memory leak (5)

Butterworth filter 1.9 [7186c 78q 0f 0s 1p], Lanczos 1.6 [2477c 31q 0f 0s 5p], Gabor filter 1.5 [1368c 52q 0f 0s 6p], Hermite 1.4 [0c 40q 0f 0s 0p], Savitzky-Golay filter 1.0 [5582c 0q 0f 0s 3p]

## Race condition (5)

Chromatic aberration 1.8 [0c 0q 0f 0s 61p], Laplacian of Gaussian 1.7 [0c 23q 0f 0s 0p], Wiener filter 1.6 [2666c 14q 0f 0s 0p], Floyd-Steinberg 1.6 [2285c 0q 0f 0s 30p], Bayer ordered dithering 0.8 [4183c 0q 0f 0s 6p]

## Heisenbug (43)

dilation 1.8 [626c 0q 0f 0s 0p], erosion 1.7 [1003c 0q 0f 0s 0p], difference of Gaussians 1.4 [1026c 0q 0f 0s 2p], wavelet denoising 1.4 [0c 0q 0f 0s 1p], Prewitt 1.4 [647c 0q 0f 0s 0p], feGaussianBlur 1.4 [0c 0q 0f 0s 2p], bilateral filter 1.3 [1102c 0q 0f 0s 0p], gray world 1.3 [0c 0q 0f 0s 0p], feColorMatrix 1.2 [0c 0q 0f 0s 1p], morphological opening 1.2 [430c 0q 0f 0s 0p], Atkinson dithering 1.2 [906c 0q 0f 0s 13p], Catmull-Rom 1.2 [0c 0q 0f 0s 12p], xBR 1.2 [0c 0q 0f 0s 0p], morphological closing 1.1 [385c 0q 0f 0s 0p], Scale2x 1.1 [0c 0q 6f 121s 1p], Stucki 1.1 [0c 0q 0f 0s 0p], Marr-Hildreth 1.0 [187c 0q 0f 0s 0p], guided filter 1.0 [160c 0q 0f 0s 1p], morphological gradient 1.0 [73c 0q 0f 0s 0p], EPX 1.0 [0c 0q 0f 0s 0p], Burkes dithering 1.0 [0c 0q 0f 0s 0p], 2xSaI 0.9 [0c 0q 0f 0s 1p], Jarvis-Judice-Ninke 0.9 [0c 0q 0f 0s 0p], blue noise dithering 0.9 [0c 0q 0f 0s 7p], black hat transform 0.9 [0c 0q 0f 0s 0p], Roberts cross 0.9 [315c 0q 0f 0s 0p], Kuwahara filter 0.8 [1322c 0q 0f 0s 3p], non-local means 0.8 [476c 0q 0f 0s 1p], domain transform filter 0.8 [0c 0q 0f 0s 0p], Kirsch operator 0.8 [56c 0q 0f 0s 0p], Eagle 0.8 [0c 0q 0f 0s 0p], Mitchell-Netravali 0.8 [284c 0q 0f 0s 4p], top-hat transform 0.8 [589c 0q 5f 0s 0p], hq2x 0.8 [0c 0q 0f 0s 1p], anisotropic diffusion 0.7 [467c 0q 0f 0s 0p], CLAHE 0.7 [1326c 0q 0f 0s 3p], multi-scale Retinex 0.7 [0c 0q 0f 0s 0p], Richardson-Lucy deconvolution 0.7 [0c 0q 0f 0s 3p], Scharr operator 0.7 [0c 0q 0f 0s 0p], Reinhard tone mapping 0.6 [0c 0q 0f 0s 0p], BlurPool 0.6 [0c 0q 0f 0s 0p], Riemersma dithering 0.5 [0c 0q 0f 0s 1p], DexiNed 0.4 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
