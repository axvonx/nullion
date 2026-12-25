# Rejected from the image-filter Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Hann window (suggested: heisenbug) — Window function for spectral analysis, not an image filter.

## 2026-12-07

- Identity (suggested: leak) — Identity kernel is a no-op, generic.
- LPIFilter2D (suggested: heisenbug) — scikit-image class name, an API item.
- LSD (suggested: race) — Line segment detector, not a filter.
- Sharpen (suggested: off-by-one) — Generic word with no named algorithm.
- Sliding window histogram (suggested: race) — Implementation technique, not a named filter.
- Autolevel (suggested: race) — scikit-image rank function name.
- Autolevel percentile (suggested: race) — scikit-image rank function name.
- SpecialFilter | cv::SpecialFilter (suggested: heisenbug) — OpenCV API call.
- spatial gradient | cv::spatialGradient (suggested: race) — OpenCV API call, generic gradient.
- squared box filter | cv::sqrBoxFilter (suggested: heisenbug) — OpenCV API function name.
- enhance_contrast (suggested: heisenbug) — scikit-image function name.
- enhance_contrast_percentile (suggested: heisenbug) — scikit-image function name.
- entropy (suggested: race) — Local entropy function, not a named filter.
- gradient (suggested: npe) — Generic word, function name.
- gradient percentile (suggested: race) — scikit-image function name.
- https://ftp.iis.sinica.edu.tw/JISE/2001/200109_01.pdf (suggested: race) — A URL, not a filter name.
- Percentile autolevel | skimage.filters.rank.autolevel_percentile (suggested: heisenbug) — skimage function name, not a named filter in the literature
- Percentile enhance contrast | skimage.filters.rank.enhance_contrast_percentile (suggested: heisenbug) — skimage function variant; API name only
- Percentile gradient | skimage.filters.rank.gradient_percentile (suggested: heisenbug) — skimage percentile variant; API name only
- Percentile mean filter | skimage.filters.rank.mean_percentile (suggested: race) — skimage percentile variant; API name only
- Noise filter | skimage.filters.rank.noise_filter (suggested: heisenbug) — Generic skimage function name, no named algorithm
- Population filter | skimage.filters.rank.pop (suggested: heisenbug) — skimage function name for a neighbourhood count
- Bilateral population filter | skimage.filters.rank.pop_bilateral (suggested: heisenbug) — skimage function variant; API name only
- Percentile population filter | skimage.filters.rank.pop_percentile (suggested: heisenbug) — skimage percentile variant; API name only
- Subtract mean filter | skimage.filters.rank.subtract_mean (suggested: heisenbug) — skimage function name; no named algorithm
- Percentile subtract-mean filter | skimage.filters.rank.subtract_mean_percentile (suggested: heisenbug) — skimage percentile variant; API name only
- Sum filter | skimage.filters.rank.sum (suggested: heisenbug) — skimage function name for a local sum
- Bilateral sum filter | skimage.filters.rank.sum_bilateral (suggested: heisenbug) — skimage function variant; API name only
- Percentile sum filter | skimage.filters.rank.sum_percentile (suggested: heisenbug) — skimage percentile variant; API name only
- sum bilateral (suggested: heisenbug) — Raw skimage function name fragment

## 2026-12-07

- exponential filters (suggested: race) — Generic phrase, no specific named algorithm.

## 2026-12-18

- CIELAB transform (suggested: heisenbug) — Colour space conversion, not a named filter; category lists colour-space transforms though, ambiguous.
- Harris corner detector | Harris operator (suggested: leak) — Corner detector, not edge filter; feature detector rather than image filter.
- Shapiro (suggested: heisenbug) — Bare surname; not a filter name by itself.
- Structure tensor | Structure tensor Generalized structure tensor (suggested: race) — Feature-analysis tensor descriptor, not a pixel-transforming filter.
- Zero-crossing (suggested: leak) — Zero-crossing is a criterion, not a named filter.

## 2026-12-22

- Ridge operator | Ridge operators (suggested: race) — Family name covering Frangi, Sato and Meijering, not one filter
- Ridge detector (suggested: leak) — Generic term for a class of detectors
- Huang's algorithm (suggested: heisenbug) — Huang's algorithm is a distributed termination detection algorithm, a namesake, not an image filter.
- Convex hull filter (suggested: heisenbug) — Not an established named filter
- Gaussian mixture denoising (suggested: race) — Family of denoising methods, not one named filter

## 2026-12-22

- Cartoon (suggested: leak) — Generic effect name, no specific named algorithm.
- Auto-box (suggested: heisenbug) — Shader preset that picks integer box scaling, not a distinct algorithm.

## 2026-12-25

- Interleaved gradient noise (suggested: heisenbug) — the precision check: A noise function (Jimenez) used for dithering/sampling in real-time rendering, not an image filter itself; no source evidence.
- Farid horizontal | farid_h (suggested: heisenbug) — the precision check: scikit-image function farid_h is an API binding for the Farid-Simoncelli derivative filter; the named kind is Farid, and farid_h/horizontal is a variant/function name, not a separate entry.
- Hysteresis thresholding (suggested: race) — the precision check: Thresholding step of Canny, a thresholding technique rather than a convolution, edge-preserving or edge-detecting filter; scikit-image lists it as an API function.
- Ridge filter | Ridge (suggested: leak) — the precision check: Listed on Kernel (image processing) as a ridge/edge-detection kernel, but that is a generic kernel description. Ridge detection is a generic task, not a distinct named algorithm. Also the evidence is only a namesake Wikipedia article.
- Radial blur (suggested: npe) — the precision check: Generic blur description (Photoshop effect), no named algorithm; falls under the generic blur exclusion.
