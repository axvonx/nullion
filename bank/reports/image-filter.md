# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: image.

## image-filter

17 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Histogram equalization | 0 | 247 | 156 | 0.80 | npe | counts | npe | — |
| Motion blur | 1 | 232 | 604 | 0.80 | npe | counts | npe | — |
| Bilateral filter | 1 | 235 | 94 | 0.78 | womm | pin | leak | — |
| Median filter | 0 | 218 | 91 | 0.77 | npe | counts | npe | — |
| Gabor filter | 0 | 168 | 97 | 0.76 | npe | counts | leak | — |
| Guided filter | 0 | 203 | 73 | 0.75 | womm | pin | leak | — |
| Wiener filter | 0 | 118 | 38 | 0.66 | womm | pin | leak | — |
| CLAHE ⚠ counts said npe | 0 | 51 | 79 | 0.66 | race | judge (override) | race | — |
| Gaussian blur | 0 | 26 | 118 | 0.64 | npe | counts | off-by-one | — |
| Laplacian operator | 0 | 26 | 43 | 0.56 | leak | counts | leak | — |
| Unsharp mask | 0 | 60 | 19 | 0.55 | leak | counts | npe | — |
| Sobel operator ⚠ counts said leak | 0 | 26 | 17 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| Box blur | 0 | 9 | 11 | 0.38 | leak | counts | npe | — |
| Canny edge detector | 0 | 6 | 10 | 0.34 | leak | counts | npe | — |
| BlurPool | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| StackBlur | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| DexiNed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Sobel operator (counts said leak, now off-by-one), CLAHE (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## image-filter
_Name an image filter_

Works on my machine:
- [ ] Guided filter
- [ ] Gabor filter
- [ ] Bilateral filter
- [ ] Stack blur
- [ ] Wiener filter
- [ ] other: 

Bit Flip:
- [ ] DexiNed
- [ ] BlurPool
- [ ] StackBlur
- [ ] guided filter
- [ ] CLAHE
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 59 |
| harvest | done | 1 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 10 |
| obvious | done | 24 |
| recall | failed | 89 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: BlurPool (A CNN downsampling layer (Zhang 2019) that works on feature maps inside a network, not a named image filter. It is neighbouring-domain and outside the In list.).

## Pipeline report

Generated 2026-11-28 21:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/image-filter.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (StackBlur; Bilateral filter, Guided filter, Wiener filter): the owner vets them
- scripts/bank/obvious-draft/image-filter.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 15 of 347 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/image-filter-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 49/65 answers have a verified link (75%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 65 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 14 | 14 |
| Race condition | 12 | 12 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## image-filter
_Name an image filter_

Works on my machine:
- [ ] Guided filter
- [ ] Gabor filter
- [ ] Bilateral filter
- [ ] Stack blur
- [ ] Wiener filter
- [ ] other: 

Bit Flip:
- [ ] DexiNed
- [ ] BlurPool
- [ ] StackBlur
- [ ] guided filter
- [ ] CLAHE
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 59 |
| harvest | done | 1 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 10 |
| obvious | done | 24 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 26 |
| precision | done | 30 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:12 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): Savitzky-Golay filter, 2xSaI, Eagle, Hermite, Blue noise dithering, Black hat transform, Reinhard tone mapping, Gray world, Richardson-Lucy deconvolution, Wavelet denoising, Despeckle, Low-pass filter.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/image-filter.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): Deriche edge detector, Frei–Chen operator, Laplacian, Log-Gabor filter, Phase stretch transform, Robinson compass mask, Scharr, Farid, Frangi filter, Meijering filter, Sato filter.
- Folded into an existing answer as an alias (4): Unsharp masking -> unsharp mask, Minimum filter -> erosion, Prewitt filter -> Prewitt, Roberts filter -> Roberts cross.
- Rejected to design/inbox-rejected/image-filter.md: 1.
- Left for you in the Inbox: 12 (10 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:20 UTC (Sonnet; precision check 4/8; flagged (stayed in the Inbox): CIELAB transform (CIELAB is a colour space; the scope allows colour-space transforms, but this is a generic description of a space conversion, not a named filter, and no source evidence. Also tier too deep for a well-known space.); YCbCr transform (YCbCr is a colour space/encoding; the 'transform' name is a descriptive phrase, not a named filter, and there is no source evidence.); Mean shift filtering (Duplicate/variant of 'mean shift filter' (differs only by inflection); its alias is an API function signature, which is out.); Interleaved gradient noise (A noise function (Jimenez) used for dithering/sampling patterns, not clearly a named image filter; from memory only, no source. Unsure it fits.))

- Accepted into their suggested tiers as (auto), no source names them (4): Haralick edge detector, SUSAN, mean shift filter, geometric mean filter.
- Folded into an existing answer as an alias (3): erode -> erosion, Equalize -> histogram equalization, Local gradient -> morphological gradient.
- Rejected to design/inbox-rejected/image-filter.md: 30.
- Left for you in the Inbox: 25 (23 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:28 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): Phase congruency, Majority filter, Modal filter, Mean shift filtering, BM3D, COSFIRE, FXAA, General mn-type image filter, Homomorphic filtering, hqx, Optimum "L" filter, Oriented energy filters, Steerable filter.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/image-filter.md: 1.
- Left for you in the Inbox: 26 (24 unsure, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:30 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 7/10, second sample 2/4; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Hysteresis thresholding (A thresholding step used in Canny, not an image filter per se; listed in scikit-image but it is a technique stage, not a named filter.); Huang's algorithm (Wikipedia's Huang's algorithm is a distributed termination detection algorithm, a namesake, not the Huang median filter.); Interleaved gradient noise (A noise function (Jimenez) used for dithering/sampling in real-time rendering, not an image filter itself; no source evidence.); Ridge filter (Listed on Kernel (image processing) as a ridge/edge-detection kernel, but that is a generic kernel description. Ridge detection is a generic task, not a distinct named algorithm. Also the evidence is only a namesake Wikipedia article.); Farid horizontal (farid_h is a scikit-image function name (skimage.filters.farid_h) for the horizontal component of the Farid-Simoncelli edge filter; an API call/binding. The named kind is the Farid filter, not this function.))

- Accepted into their suggested tiers as (auto), no source names them (9): YCbCr transform, Hessian filter, Percentile filter, Entropy filter, Census transform, Line integral convolution, Mean shift, Quadrature filter, Wiener deconvolution.
- Folded into an existing answer as an alias (2): Rank filter -> median filter, Maximum filter -> dilation.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/image-filter.md: 5.
- Left for you in the Inbox: 10 (8 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:33 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 5/10, second sample 10/10; flagged (stayed in the Inbox): Hysteresis thresholding (Thresholding step of Canny, a thresholding technique rather than a convolution, edge-preserving or edge-detecting filter; scikit-image lists it as an API function.); Cartoon (Generic effect word with no specific named algorithm; the Wikipedia article is a namesake.); Farid horizontal (farid_h is a scikit-image function name for the horizontal component of the Farid edge filter; the named kind is the Farid filter (alias, API call).); Radial blur (Generic blur description (Photoshop effect), no named algorithm; falls under the generic blur exclusion.); feMorphology (SVG filter primitive for erosion/dilation; the scope names CSS/SVG primitives such as feGaussianBlur, so it counts as a named primitive.))

- Accepted into their suggested tiers as (auto), no source names them (18): Farid vertical, Adaptive median filter, Alpha-trimmed mean filter, Area averaging, Area opening, Charcoal, Holistically-nested edge detection, Ideal low-pass filter, Kaiser filter, Lanczos-2, Lens blur, Notch filter, Rolling guidance filter, Shen-Castan, Tilt-shift, Total variation denoising, Weighted median filter, feConvolveMatrix.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/image-filter.md: 5.
- Left for you in the Inbox: 10 (8 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:06 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 9/10; flagged (stayed in the Inbox): Farid horizontal (scikit-image function farid_h is an API binding for the Farid-Simoncelli derivative filter; the named kind is Farid, and farid_h/horizontal is a variant/function name, not a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (50): Gaussian high-pass filter, feMorphology, Anime4K, B-spline, Blackman, Bloom, Contrast Adaptive Sharpening, Crystallize, Durand bilateral tone mapping, Fattal tone mapping, FidelityFX Super Resolution 1, Frei-Chen, Frost filter, Hann, Jinc, Kawase blur, Kopf-Lischinski, Kuan filter, L0 smoothing, Lee filter, MLAA, Nevatia-Babu, Omniscale, Ostromoukhov dithering, Robidoux, Robidoux Sharp, RotSprite, SABR, SMAA, ScaleFX, Sierra dithering, Spline36, Super Eagle, Super xBR, XDoG, Symmetric nearest neighbour, xBRZ, Deblocking filter, ScaleNx, ArtCNN, cleanEdge, FSR, mwsr, NEDI, NIS, nnEDI3, Sinc interpolation, vectorscale, xSAL, xSoft.
- Folded into an existing answer as an alias (1): scalehq -> hq2x.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/image-filter.md: 2.
- Left for you in the Inbox: 9 (7 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): Sobel (horizontal) -> Sobel operator, Sobel (vertical) -> Sobel operator, Blackman window -> Blackman, Sierra Lite -> Sierra dithering.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/image-filter.md: 5.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
