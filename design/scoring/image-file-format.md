# Scoring: image-file-format (Name an image file format)

78 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 7 (9%) | 7 | 0 |
| leak | 16 (21%) | 15 | 0 |
| race | 12 (15%) | 12 | 0 |
| heisenbug | 40 (51%) | 41 | 0 |

Same tier as today: 76/78 (97%).

## Off-by-one (3)

JPEG 6.4 [18976c 5378q 24f 0s 2009p], GIF 6.2 [33680c 0q 0f 0s 0p], PNG 5.7 [19694c 7159q 0f 0s 0p]

## Null pointer exception (7)

SVG 4.2 [12974c 44189q 0f 0s 0p], BMP 4.0* [9412c 15751q 26f 0s 12p], TIFF 4.0* [7039c 2522q 59f 0s 0p], WebP 3.0* [10110c 810q 0f 0s 1112p], PSD 3.0 [0c 3649q 0f 0s 3p], HEIC 2.6 [8280c 103q 1f 0s 225p], ICO 2.0* [2320c 229q 0f 0s 31p]

## Memory leak (16)

EPS 1.9 [1573c 543q 0f 0s 2p], AVIF 1.9 [7773c 54q 0f 0s 435p], WMF 1.8 [0c 103q 0f 0s 1p], JPEG 2000 1.7 [3877c 204q 0f 0s 40p], PPM 1.5 [0c 288q 0f 0s 0p], TGA 1.4 [1677c 81q 0f 0s 0p], APNG 1.4 [2824c 69q 0f 0s 58p], JPEG XL 1.3 [18737c 453q 0f 0s 399p], PGM 1.3 [0c 178q 0f 0s 0p], OpenEXR 1.3 [1050c 102q 49f 1893s 14p], QOI 1.2 [0c 0q 0f 7579s 2p], DNG 1.1 [1415c 74q 0f 0s 0p], FITS 0.8 [1098c 341q 0f 0s 0p], SGI RGB 0.6 [175c 34q 0f 0s 0p], VML 0.5 [219c 277q 0f 0s 0p], Sixel 0.3 [2807c 0q 0f 0s 115p]

## Race condition (12)

EMF 1.6 [0c 17q 0f 0s 0p], PBM 1.4 [0c 22q 0f 0s 0p], XCF 1.3 [727c 16q 0f 0s 0p], GEM IMG 1.3 [1312c 27q 0f 3988s 0p], PCX 1.1 [595c 17q 0f 0s 2p], PNM 1.0 [0c 23q 40f 0s 8p], ICNS 1.0 [454c 23q 0f 0s 4p], BPG 1.0 [385c 17q 0f 0s 0p], PGF 0.9 [138c 0q 0f 1379s 0p], JPEG XR 0.9 [943c 17q 0f 0s 7p], MacPaint 0.8 [1160c 0q 0f 0s 65p], FLIF 0.7 [371c 0q 13f 3752s 10p]

## Heisenbug (40)

DDS 1.4 [822c 7q 0f 0s 1p], CDR 1.4 [0c 0q 0f 0s 0p], PAM 1.3 [0c 0q 0f 0s 0p], XPM 1.1 [607c 0q 0f 0s 0p], AI 1.0* [0c 0q 0f 0s 0p], JBIG 0.9 [203c 0q 0f 0s 0p], IVUE 0.8 [0c 0q 0f 0s 0p], OpenRaster 0.8 [334c 0q 0f 0s 3p], PICT 0.7 [168c 0q 0f 0s 0p], Sun Raster 0.7 [20c 0q 0f 0s 0p], AAI 0.7 [0c 0q 0f 0s 0p], Ultra HDR 0.7 [393c 0q 0f 0s 12p], PCD 0.7 [0c 0q 1f 0s 4p], SPIFF 0.7 [0c 0q 3f 0s 0p], AVS 0.7 [0c 0q 0f 0s 0p], CUT 0.6 [0c 0q 0f 0s 0p], CIFF 0.6 [119c 0q 0f 0s 0p], WBMP 0.6 [89c 0q 0f 0s 1p], MTV 0.6 [0c 0q 0f 0s 0p], DEGAS 0.6 [0c 0q 0f 0s 0p], CGM 0.5 [268c 8q 0f 0s 0p], XWD 0.5 [190c 0q 0f 0s 0p], ART 0.5 [189c 0q 0f 0s 0p], JPEG XT 0.5 [717c 0q 1f 0s 3p], FlashPix 0.5 [88c 0q 0f 0s 0p], DPX 0.5 [243c 0q 0f 25s 0p], RGBE 0.5 [196c 0q 0f 0s 2p], Utah RLE 0.4 [0c 0q 0f 0s 0p], RLA 0.4 [0c 0q 0f 0s 0p], HRZ 0.4 [0c 0q 0f 0s 0p], ILBM 0.4 [156c 0q 0f 0s 3p], MIFF 0.4 [28c 0q 0f 0s 0p], PlayStation TIM 0.3 [0c 0q 0f 0s 0p], VIFF 0.3 [0c 0q 1f 0s 0p], WPG 0.2 [0c 0q 0f 0s 0p], Cineon 0.2 [330c 0q 0f 0s 3p], CALS Raster 0.2 [0c 0q 0f 0s 0p], Cartesian Perceptual Compression 0.1 [21c 0q 0f 0s 0p], Scitex CT 0.1 [10c 0q 0f 0s 0p], VICAR 0.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
