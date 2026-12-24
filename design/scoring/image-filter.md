# Scoring: image-filter (Name an image filter)

183 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (2%) | 4 | 0 |
| npe | 29 (16%) | 25 | 0 |
| leak | 9 (5%) | 33 | 0 |
| race | 6 (3%) | 41 | 0 |
| heisenbug | 135 (74%) | 80 | 0 |

Same tier as today: 122/183 (67%).

## Off-by-one (4)

sepia 5.3 [0c 0q 1f 0s 0p], high-pass filter 5.0* [3707c 46q 0f 0s 0p], motion blur 5.0* [1191c 56q 0f 0s 0p], pixelate 4.9 [885c 63q 0f 0s 0p]

## Null pointer exception (29)

Gaussian blur 4.3 [4364c 224q 0f 0s 68p], low-pass filter 3.2 [9948c 182q 0f 0s 0p], Canny edge detector 3.1 [2962c 272q 0f 0s 0p], box blur 3.0* [611c 0q 0f 0s 15p], emboss 3.0* [0c 0q 15f 0s 0p], mosaic 3.0* [0c 0q 2f 0s 0p], oil paint 3.0 [0c 0q 0f 0s 0p], median filter 2.9 [1487c 0q 1f 0s 0p], Bloom 2.8 [0c 0q 3f 0s 0p], posterise 2.7 [1502c 0q 1f 254s 11p], nearest-neighbour 2.6 [1480c 1166q 0f 0s 0p], mean filter 2.6 [0c 0q 0f 0s 0p], Tilt-shift 2.6 [0c 0q 0f 0s 0p], bicubic 2.4 [2595c 82q 0f 0s 4p], Sobel operator 2.4 [5311c 188q 0f 0s 4p], bilinear 2.4 [4652c 90q 0f 0s 0p], despeckle 2.4 [0c 0q 0f 0s 0p], Charcoal 2.3 [0c 0q 1f 0s 0p], CRT scanlines 2.3 [0c 0q 0f 0s 5p], Laplacian 2.3 [0c 55q 0f 0s 0p], histogram equalization 2.3 [1918c 22q 0f 0s 0p], gamma correction 2.2 [4310c 0q 0f 0s 0p], solarise 2.1 [977c 0q 1f 0s 2p], Area averaging 2.1 [0c 0q 0f 0s 0p], FXAA 2.1 [0c 12q 0f 0s 9p], Laplacian operator 2.1 [1372c 0q 0f 0s 0p], unsharp mask 2.1 [1334c 0q 0f 0s 0p], vignette 2.0* [1813c 0q 0f 0s 0p], Lens blur 2.0* [0c 0q 0f 0s 0p]

## Memory leak (9)

Butterworth filter 1.9 [7186c 78q 0f 0s 1p], Lanczos 1.6 [2477c 31q 0f 0s 5p], Gabor filter 1.5 [1368c 52q 0f 0s 6p], Hermite 1.4 [0c 40q 0f 0s 0p], Mean shift 1.1 [0c 54q 0f 0s 0p], Savitzky-Golay filter 1.0 [5582c 0q 0f 0s 3p], B-spline 1.0 [0c 1196q 0f 0s 0p], geometric mean filter 1.0 [0c 33q 0f 0s 0p], Hessian filter 0.9 [0c 159q 3f 0s 0p]

## Race condition (6)

Chromatic aberration 1.8 [0c 0q 0f 0s 61p], Laplacian of Gaussian 1.7 [0c 23q 0f 0s 0p], Wiener filter 1.6 [2666c 14q 0f 0s 0p], Notch filter 1.6 [1584c 0q 0f 0s 0p], Floyd-Steinberg 1.6 [2285c 0q 0f 0s 30p], Bayer ordered dithering 0.8 [4183c 0q 0f 0s 6p]

## Heisenbug (135)

Crystallize 1.9 [0c 0q 0f 0s 0p], Majority filter 1.9 [0c 0q 0f 0s 0p], dilation 1.8 [626c 0q 0f 0s 0p], Deblocking filter 1.8 [0c 0q 0f 0s 3p], FSR 1.8 [0c 0q 0f 0s 0p], Percentile filter 1.7 [0c 0q 0f 0s 0p], erosion 1.7 [1003c 0q 0f 0s 0p], Gaussian high-pass filter 1.6 [0c 0q 0f 0s 0p], difference of Gaussians 1.4 [1026c 0q 0f 0s 2p], wavelet denoising 1.4 [0c 0q 0f 0s 1p], Weighted median filter 1.4 [0c 0q 0f 0s 0p], Prewitt 1.4 [647c 0q 0f 0s 0p], Lanczos-2 1.4 [0c 0q 0f 0s 0p], feGaussianBlur 1.4 [0c 0q 0f 0s 2p], YCbCr transform 1.3 [0c 0q 0f 0s 0p], bilateral filter 1.3 [1102c 0q 0f 0s 0p], feConvolveMatrix 1.3 [0c 0q 0f 0s 1p], gray world 1.3 [0c 0q 0f 0s 0p], Adaptive median filter 1.2 [0c 0q 0f 0s 0p], feColorMatrix 1.2 [0c 0q 0f 0s 1p], morphological opening 1.2 [430c 0q 0f 0s 0p], Lee filter 1.2 [0c 0q 0f 0s 0p], Frost filter 1.2 [0c 0q 0f 0s 0p], Atkinson dithering 1.2 [906c 0q 0f 0s 13p], Sierra dithering 1.2 [0c 0q 0f 0s 0p], Catmull-Rom 1.2 [0c 0q 0f 0s 12p], xBR 1.2 [0c 0q 0f 0s 0p], ScaleNx 1.2 [0c 0q 0f 0s 1p], Blackman 1.1 [0c 0q 1f 0s 0p], Sinc interpolation 1.1 [0c 0q 0f 0s 2p], morphological closing 1.1 [385c 0q 0f 0s 0p], SMAA 1.1 [0c 0q 0f 0s 10p], Hann 1.1 [0c 0q 0f 0s 0p], cleanEdge 1.1 [0c 0q 0f 0s 0p], Scale2x 1.1 [0c 0q 6f 121s 1p], Stucki 1.1 [0c 0q 0f 0s 0p], Robidoux 1.0 [0c 0q 0f 0s 0p], NIS 1.0 [0c 0q 0f 0s 0p], MLAA 1.0 [0c 0q 0f 0s 0p], Ideal low-pass filter 1.0 [0c 0q 0f 0s 0p], Marr-Hildreth 1.0 [187c 0q 0f 0s 0p], guided filter 1.0 [160c 0q 0f 0s 1p], Spline36 1.0 [0c 0q 0f 0s 1p], Modal filter 1.0* [0c 0q 2f 0s 0p], SUSAN 1.0* [0c 0q 0f 0s 0p], morphological gradient 1.0 [73c 0q 0f 0s 0p], Contrast Adaptive Sharpening 1.0 [0c 0q 0f 0s 0p], Symmetric nearest neighbour 1.0 [0c 0q 0f 0s 0p], EPX 1.0 [0c 0q 0f 0s 0p], Burkes dithering 1.0 [0c 0q 0f 0s 0p], Robidoux Sharp 1.0 [0c 0q 0f 0s 0p], Anime4K 0.9 [0c 0q 2f 0s 3p], 2xSaI 0.9 [0c 0q 0f 0s 1p], Jarvis-Judice-Ninke 0.9 [0c 0q 0f 0s 0p], Super xBR 0.9 [0c 0q 0f 0s 0p], Total variation denoising 0.9 [940c 0q 0f 0s 0p], Deriche edge detector 0.9 [101c 0q 0f 0s 0p], Scharr 0.9 [0c 0q 0f 0s 0p], XDoG 0.9 [0c 0q 0f 0s 0p], blue noise dithering 0.9 [0c 0q 0f 0s 7p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
