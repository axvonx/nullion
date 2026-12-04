# Scoring: image-file-format (Name an image file format)

78 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 7 (9%) | 9 | 0 |
| leak | 20 (26%) | 18 | 0 |
| race | 10 (13%) | 14 | 0 |
| heisenbug | 38 (49%) | 34 | 0 |

Same tier as today: 71/78 (91%).

## Off-by-one (3)

JPEG 6.4 [18976c 5378q 24f 0s], GIF 6.2 [33680c 0q 0f 0s], PNG 5.7 [19694c 7159q 0f 0s]

## Null pointer exception (7)

SVG 4.2 [12974c 44189q 0f 0s], BMP 4.0* [9412c 15751q 26f 0s], TIFF 4.0* [7039c 2522q 59f 0s], WebP 3.0* [10110c 810q 0f 0s], PSD 3.0 [0c 3649q 0f 0s], HEIC 2.6 [8280c 103q 1f 0s], ICO 2.0* [2320c 229q 0f 0s]

## Memory leak (20)

EPS 1.9 [1573c 543q 0f 0s], AVIF 1.9 [7773c 54q 0f 0s], WMF 1.8 [0c 103q 0f 0s], JPEG 2000 1.7 [3877c 204q 0f 0s], EMF 1.6 [0c 515q 0f 0s], PPM 1.5 [0c 288q 0f 0s], TGA 1.4 [1677c 81q 0f 0s], DDS 1.4 [822c 273q 0f 0s], APNG 1.4 [2824c 69q 0f 0s], CDR 1.4 [0c 122q 0f 0s], JPEG XL 1.3 [18737c 453q 0f 0s], PGM 1.3 [0c 178q 0f 0s], GEM IMG 1.3 [1312c 113974q 0f 3988s], OpenEXR 1.3 [1050c 102q 49f 1893s], QOI 1.2 [0c 0q 0f 7579s], DNG 1.1 [1415c 74q 0f 0s], PGF 0.9 [138c 92q 0f 1379s], FITS 0.8 [1098c 341q 0f 0s], SGI RGB 0.6 [175c 34q 0f 0s], VML 0.5 [219c 277q 0f 0s]

## Race condition (10)

PBM 1.4 [0c 22q 0f 0s], XCF 1.3 [727c 16q 0f 0s], PCX 1.1 [595c 17q 0f 0s], PNM 1.0 [0c 23q 40f 0s], ICNS 1.0 [454c 23q 0f 0s], BPG 1.0 [385c 17q 0f 0s], JPEG XR 0.9 [943c 17q 0f 0s], FLIF 0.7 [371c 0q 13f 3752s], AVS 0.7 [0c 22q 0f 0s], Sixel 0.3 [2807c 0q 0f 0s]

## Heisenbug (38)

PAM 1.3 [0c 0q 0f 0s], XPM 1.1 [607c 0q 0f 0s], AI 1.0* [0c 0q 0f 0s], JBIG 0.9 [203c 0q 0f 0s], IVUE 0.8 [0c 0q 0f 0s], MacPaint 0.8 [1160c 0q 0f 0s], OpenRaster 0.8 [334c 0q 0f 0s], PICT 0.7 [168c 0q 0f 0s], Sun Raster 0.7 [20c 0q 0f 0s], AAI 0.7 [0c 0q 0f 0s], Ultra HDR 0.7 [393c 0q 0f 0s], PCD 0.7 [0c 0q 1f 0s], SPIFF 0.7 [0c 0q 3f 0s], CUT 0.6 [0c 0q 0f 0s], CIFF 0.6 [119c 0q 0f 0s], WBMP 0.6 [89c 0q 0f 0s], DEGAS 0.6 [0c 0q 0f 0s], MTV 0.6 [0c 0q 0f 0s], CGM 0.5 [268c 8q 0f 0s], XWD 0.5 [190c 0q 0f 0s], ART 0.5 [189c 0q 0f 0s], JPEG XT 0.5 [717c 0q 1f 0s], FlashPix 0.5 [88c 0q 0f 0s], DPX 0.5 [243c 0q 0f 25s], RGBE 0.5 [196c 0q 0f 0s], Utah RLE 0.4 [0c 0q 0f 0s], RLA 0.4 [0c 0q 0f 0s], HRZ 0.4 [0c 0q 0f 0s], ILBM 0.4 [156c 0q 0f 0s], MIFF 0.4 [28c 0q 0f 0s], PlayStation TIM 0.3 [0c 0q 0f 0s], VIFF 0.3 [0c 0q 1f 0s], WPG 0.2 [0c 0q 0f 0s], Cineon 0.2 [330c 0q 0f 0s], CALS Raster 0.2 [0c 0q 0f 0s], Cartesian Perceptual Compression 0.1 [21c 0q 0f 0s], Scitex CT 0.1 [10c 0q 0f 0s], VICAR 0.1 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
