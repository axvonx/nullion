# Scoring: image-filter (Name an image filter)

78 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 22 (28%) | 22 | 0 |
| leak | 5 (6%) | 5 | 0 |
| race | 4 (5%) | 4 | 0 |
| heisenbug | 44 (56%) | 44 | 0 |

Same tier as today: 78/78 (100%).

## Off-by-one (3)

sepia 5.3 [0c 0q 1f 0s], motion blur 5.0* [1191c 56q 0f 0s], pixelate 4.9 [885c 63q 0f 0s]

## Null pointer exception (22)

Gaussian blur 4.3 [4364c 224q 0f 0s], low-pass filter 3.2 [9948c 182q 0f 0s], Canny edge detector 3.1 [2962c 0q 0f 0s], box blur 3.0* [611c 0q 0f 0s], emboss 3.0* [0c 0q 15f 0s], mosaic 3.0* [0c 0q 2f 0s], oil paint 3.0 [0c 0q 0f 0s], median filter 2.9 [1487c 0q 0f 0s], posterise 2.7 [1502c 0q 0f 0s], nearest-neighbour 2.6 [1480c 1166q 0f 0s], mean filter 2.6 [0c 0q 0f 0s], bicubic 2.4 [2595c 82q 0f 0s], Sobel operator 2.4 [5311c 188q 0f 0s], bilinear 2.4 [4652c 90q 0f 0s], despeckle 2.4 [0c 0q 0f 0s], CRT scanlines 2.3 [0c 0q 0f 0s], histogram equalization 2.3 [1918c 22q 0f 0s], gamma correction 2.2 [4310c 0q 0f 0s], solarise 2.1 [977c 0q 0f 0s], Laplacian operator 2.1 [1372c 0q 0f 0s], unsharp mask 2.1 [1334c 0q 0f 0s], vignette 2.0* [1813c 0q 0f 0s]

## Memory leak (5)

Butterworth filter 1.9 [7186c 78q 0f 0s], Lanczos 1.6 [2477c 31q 0f 0s], Gabor filter 1.5 [1368c 52q 0f 0s], Hermite 1.4 [0c 40q 0f 0s], Savitzky-Golay filter 1.0 [5582c 0q 0f 0s]

## Race condition (4)

Laplacian of Gaussian 1.7 [0c 23q 0f 0s], Wiener filter 1.6 [2666c 14q 0f 0s], Floyd-Steinberg 1.6 [2285c 0q 0f 0s], Bayer ordered dithering 0.8 [4183c 0q 0f 0s]

## Heisenbug (44)

dilation 1.8 [626c 0q 0f 0s], Chromatic aberration 1.8 [0c 0q 0f 0s], erosion 1.7 [1003c 0q 0f 0s], difference of Gaussians 1.4 [1026c 0q 0f 0s], wavelet denoising 1.4 [0c 0q 0f 0s], Prewitt 1.4 [647c 0q 0f 0s], feGaussianBlur 1.4 [0c 0q 0f 0s], bilateral filter 1.3 [1102c 0q 0f 0s], gray world 1.3 [0c 0q 0f 0s], feColorMatrix 1.2 [0c 0q 0f 0s], morphological opening 1.2 [430c 0q 0f 0s], Atkinson dithering 1.2 [906c 0q 0f 0s], Catmull-Rom 1.2 [0c 0q 0f 0s], xBR 1.2 [0c 0q 0f 0s], morphological closing 1.1 [385c 0q 0f 0s], Scale2x 1.1 [0c 0q 6f 121s], Stucki 1.1 [0c 0q 0f 0s], Marr-Hildreth 1.0 [187c 0q 0f 0s], guided filter 1.0 [160c 0q 0f 0s], morphological gradient 1.0 [73c 0q 0f 0s], EPX 1.0 [0c 0q 0f 0s], Burkes dithering 1.0 [0c 0q 0f 0s], 2xSaI 0.9 [0c 0q 0f 0s], Jarvis-Judice-Ninke 0.9 [0c 0q 0f 0s], blue noise dithering 0.9 [0c 0q 0f 0s], black hat transform 0.9 [0c 0q 0f 0s], Roberts cross 0.9 [315c 0q 0f 0s], Kuwahara filter 0.8 [1322c 0q 0f 0s], non-local means 0.8 [476c 0q 0f 0s], domain transform filter 0.8 [0c 0q 0f 0s], Kirsch operator 0.8 [56c 0q 0f 0s], Eagle 0.8 [0c 0q 0f 0s], Mitchell-Netravali 0.8 [284c 0q 0f 0s], top-hat transform 0.8 [589c 0q 5f 0s], hq2x 0.8 [0c 0q 0f 0s], anisotropic diffusion 0.7 [467c 0q 0f 0s], CLAHE 0.7 [1326c 0q 0f 0s], multi-scale Retinex 0.7 [0c 0q 0f 0s], Richardson-Lucy deconvolution 0.7 [0c 0q 0f 0s], Scharr operator 0.7 [0c 0q 0f 0s], Reinhard tone mapping 0.6 [0c 0q 0f 0s], BlurPool 0.6 [0c 0q 0f 0s], Riemersma dithering 0.5 [0c 0q 0f 0s], DexiNed 0.4 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
