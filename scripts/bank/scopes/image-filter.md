# Scope: Name an image filter
id: image-filter · by: claude (draft: the owner may veto any line)

A named image-processing operation, algorithm or effect that transforms pixels: a convolution kernel, a resampler, a dithering method, an edge detector, a colour-space transform, a morphological operator, or a photo-style effect, as experts name it in a codebase, its docs or a paper. Covers the algorithm or effect itself, a named variant when the literature gives it its own name, and the project or library name when that is how people say it. Filters from any era or toolkit count, from classic image-processing textbooks to GIMP, Photoshop, ImageMagick, OpenCV, and the CSS and SVG filter primitives.

## Sub-kinds
- convolution kernels: Gaussian blur, box blur, sharpen, Sobel, Prewitt, Laplacian, emboss, unsharp mask
- edge detectors: Canny, Sobel, Prewitt, Roberts cross, Laplacian of Gaussian, Marr-Hildreth
- resampling and scaling: bilinear, bicubic, Lanczos, nearest-neighbour, Mitchell-Netravali, xBR, hq2x
- dithering and halftoning: Floyd-Steinberg, Atkinson, Bayer ordered dithering, Jarvis-Judice-Ninke, Stucki, error diffusion
- morphological operators: erosion, dilation, opening, closing, top-hat, morphological gradient
- colour and tone: sepia, grayscale luminance, histogram equalisation, gamma correction, posterise, solarise, CLAHE
- denoising and smoothing: median filter, bilateral filter, non-local means, anisotropic diffusion (Perona-Malik), Wiener filter
- frequency-domain and photo effects: high-pass, low-pass, Butterworth, Kuwahara, oil paint, pixelate, mosaic, vignette, glow, CSS and SVG primitives such as feGaussianBlur and feColorMatrix

## In
- Named algorithms and effects from the image-processing literature, textbooks and papers (Canny, Floyd-Steinberg, Lanczos) at any era.
- Named variants that have their own name (unsharp mask, Atkinson dithering, Lanczos-3).
- Filter products and libraries when that is how people say it (GIMP's "Gaussian Blur" as a toolkit feature, Photoshop's Liquify is out, see below; Instagram-style filters are out).
- The plain filters of CSS and photo editors: blur, sharpen, grayscale, invert, brightness, contrast. (owner, 2026-12-28)
- Named photo-style effects that are a whole algorithm: Kuwahara, oil paint, pixelate, posterise.

## Out
- Individual API calls, function names and parameters (cv2.GaussianBlur, ImageFilter.BLUR, the `sigma` argument).
- Generic words with no named algorithm behind them: glow, "drop shadow" on its own.
- Image formats and codecs (JPEG, PNG, WebP, HEIF) and compression methods (DCT, wavelet compression).
- Non-filter transforms: rotate, crop, flip, affine warp, perspective transform, Hough transform, Fourier transform as a whole.
- Editor tools that are not per-pixel filters: Liquify, healing brush, clone stamp, content-aware fill, magic wand.
- Commercial brand-named looks and social-app filters with no published algorithm (Instagram Valencia, Lomo filter as a product preset).
- Specific library implementation names that are only a port of a named filter (Pillow's `ImageFilter.EMBOSS` is the emboss kernel, not a separate answer).

## Examples
- off-by-one: Gaussian blur, Sobel, bilinear, sepia
- npe: Canny, Floyd-Steinberg, Lanczos, unsharp mask, median filter
- leak: Kuwahara, Bayer ordered dithering, bilateral filter, Perona-Malik diffusion, Butterworth filter
- race: Atkinson dithering, Mitchell-Netravali, xBR, CLAHE, Laplacian of Gaussian
- heisenbug: Jarvis-Judice-Ninke, Marr-Hildreth, non-local means, Roberts cross, hq2x

## Rulings
- 2026-12-28 · blur, grayscale, brightness, contrast, invert and sharpen are in · by: owner (design/vet/prompts-recheck-2026-12-28.md)
