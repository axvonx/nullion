# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: image.

## image-file-format

69 candidates; 28 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| FITS ⚠ counts said off-by-one | 13 | 569 | 3385 | 1.00 | race | judge (override) | race | — |
| JPEG | 15 | 1352 | 774 | 0.97 | off-by-one | counts | off-by-one | — |
| ART ⚠ counts said off-by-one | 3 | 749 | 47630 | 0.91 | heisenbug | judge (override) | heisenbug | — |
| CUT ⚠ counts said npe | 1 | 600 | 1445 | 0.85 | heisenbug | judge (override) | heisenbug | — |
| SVG | 22 | 30 | 131 | 0.68 | npe | counts | off-by-one | — |
| DDS | 3 | 16 | 109 | 0.54 | leak | counts | leak | — |
| PNG ⚠ counts said leak | 4 | 14 | 77 | 0.53 | off-by-one | judge (override) | off-by-one | — |
| JPEG 2000 | 0 | 144 | 47 | 0.52 | leak | counts | leak | — |
| AVS ⚠ counts said leak | 0 | 15 | 223 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| IVUE ⚠ counts said leak | 0 | 68 | 21 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| EPS | 0 | 13 | 92 | 0.41 | leak | counts | npe | — |
| BPG | 0 | 12 | 54 | 0.38 | leak | counts | race | — |
| GIF ⚠ counts said leak | 0 | 12 | 46 | 0.37 | off-by-one | judge (override) | off-by-one | — |
| PCD | 0 | 10 | 37 | 0.35 | leak | counts | race | — |
| TIFF | 0 | 17 | 17 | 0.34 | leak | counts | npe | — |
| BMP ⚠ counts said leak | 1 | 8 | 11 | 0.33 | off-by-one | judge (override) | off-by-one | — |
| PSD | 0 | 6 | 38 | 0.32 | leak | counts | npe | — |
| WebP ⚠ counts said race | 0 | 5 | 41 | 0.32 | npe | judge (override) | npe | — |
| JPEG XT | 0 | 14 | 6 | 0.28 | race | counts | race | — |
| JPEG XL | 0 | 4 | 22 | 0.27 | race | counts | race | — |
| MTV | 0 | 4 | 11 | 0.24 | race | counts | heisenbug | — |
| JBIG2 | 0 | 9 | 3 | 0.22 | race | judge | race | — |
| EMF | 0 | 2 | 10 | 0.20 | heisenbug | counts | race | — |
| JPEG XR ⚠ counts said heisenbug | 0 | 12 | 1 | 0.20 | leak | judge (override) | leak | — |
| DNG | 1 | 0 | 8 | 0.17 | leak | judge | leak | — |
| RGBE | 0 | 5 | 2 | 0.17 | race | judge | race | — |
| CGM ⚠ counts said heisenbug | 0 | 0 | 18 | 0.16 | leak | judge (override) | leak | — |
| PNM | 0 | 1 | 7 | 0.16 | race | judge | race | — |
| ICNS | 0 | 2 | 4 | 0.16 | leak | judge | leak | — |
| FLIF | 0 | 2 | 4 | 0.16 | race | judge | race | — |
| XBM | 0 | 1 | 5 | 0.14 | womm | pin | race | — |
| OpenEXR | 0 | 7 | 0 | 0.13 | race | judge | race | — |
| JBIG | 0 | 7 | 0 | 0.13 | race | judge | race | — |
| TGA | 0 | 0 | 9 | 0.13 | leak | judge | leak | — |
| VML | 0 | 0 | 8 | 0.12 | leak | judge | leak | — |
| RLA | 0 | 0 | 8 | 0.12 | heisenbug | judge | heisenbug | — |
| WMF | 0 | 1 | 3 | 0.12 | leak | judge | leak | — |
| AAI | 0 | 0 | 6 | 0.11 | heisenbug | judge | heisenbug | — |
| CIFF | 0 | 2 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| PICT | 0 | 1 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| QOI | 0 | 0 | 4 | 0.09 | race | judge | race | — |
| ICO | 0 | 0 | 4 | 0.09 | npe | judge | npe | — |
| PGF | 0 | 3 | 0 | 0.09 | race | judge | race | — |
| FlashPix | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| HEIC | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| XCF | 1 | 0 | 0 | 0.05 | leak | judge | leak | — |
| VICAR | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| PCX | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| DPX | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| VIFF | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| WPG | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| XPM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ILBM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GEM IMG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SGI RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Utah RLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sun Raster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MIFF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenRaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultra HDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Farbfeld | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Sixel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WBMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XWD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scitex CT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cineon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CALS Raster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cartesian Perceptual Compression ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HRZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): PNG (counts said leak, now off-by-one), GIF (counts said leak, now off-by-one), BMP (counts said leak, now off-by-one), WebP (counts said race, now npe), CGM (counts said heisenbug, now leak), JPEG XR (counts said heisenbug, now leak), AVS (counts said leak, now heisenbug), ART (counts said off-by-one, now heisenbug), IVUE (counts said leak, now heisenbug), FITS (counts said off-by-one, now race), CUT (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## image-file-format
_Name an image file format_

Works on my machine:
- [ ] PCX
- [ ] XBM
- [ ] ILBM
- [ ] TGA
- [ ] other: 

Bit Flip:
- [ ] Utah RLE
- [ ] Sun Raster
- [ ] Scitex CT
- [ ] Farbfeld
- [ ] GEM IMG
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 19 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 11 |
| aliases | done | 20 |
| recall | done | 57 |
| links | done | 0 |
| precision | done | 17 |
| search | failed | 2 |
| report | pending |  |

## image-file-format
_Name an image file format_

Works on my machine:
- [ ] PCX
- [ ] XBM
- [ ] ILBM
- [ ] TGA
- [ ] other: 

Bit Flip:
- [ ] Utah RLE
- [ ] Sun Raster
- [ ] Scitex CT
- [ ] Farbfeld
- [ ] GEM IMG
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 19 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 11 |
| aliases | done | 20 |
| recall | done | 57 |
| links | done | 0 |
| precision | done | 17 |
| search | failed | 0 |
| report | pending |  |

## Pipeline report

Generated 2026-11-30 22:20 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/image-file-format.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Farbfeld; XBM): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/image-file-format.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 68, pass B kept 63 of 1155 harvested lines |
| obvious coverage | PASS | 18/18 obvious answers accepted |
| head recall | PASS | 48/56 real probe answers playable (86%); 0 Inbox-only, 8 added to the Inbox; misses: DEGAS, MacPaint, PlayStation TIM, SPIFF, CDR, AI, PAM, PGM (design/recall/image-file-format-probe.md) |
| link coverage | PASS | 51/70 answers have an article (51 found now) (73%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 70 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 17 | 17 |
| Race condition | 17 | 17 |
| Heisenbug | 22 | 22 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

Source gaps (report only, adopting a source is the owner's call): 13 listed answers the bank lacks; 8 proposed sources exist (design/source-audit/image-file-format.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Farbfeld**: A deliberately minimal 2008 suckless format with a fixed header and raw RGBA16 pixels, so almost no one has heard of it, yet it is real and verifiable.
- **Works on my machine: XBM**: The X Bitmap format is plain C source, a header of #define lines and a byte array, so an image file is also valid code that people love to show off.

Contenders:

- Bit Flip: Utah RLE: A real 1980s University of Utah run-length format that is obscure enough to surprise most people.
- Bit Flip: Sun Raster: A real Sun Microsystems raster format, known to Unix veterans but rarely named by others.
- Bit Flip: Scitex CT: A real continuous-tone format from the Scitex prepress systems, exotic and rarely typed.
- Works on my machine: PCX: The PC Paintbrush format is famous in DOS circles but is a mid-tier name rather than a true oddity.
- Works on my machine: ILBM: The Amiga IFF bitmap format is a cult favourite among retro fans, though it is less of a clever in-joke than XBM.
- Works on my machine: TGA: Truevision's Targa format is a well-known legacy format with a retold story, but it is more standard than clever.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## image-file-format
_Name an image file format_

Works on my machine:
- [ ] PCX
- [ ] XBM
- [ ] ILBM
- [ ] TGA
- [ ] other: 

Bit Flip:
- [ ] Utah RLE
- [ ] Sun Raster
- [ ] Scitex CT
- [ ] Farbfeld
- [ ] GEM IMG
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 19 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 41 |
| merge | done | 11 |
| aliases | done | 20 |
| recall | done | 57 |
| links | done | 0 |
| precision | done | 17 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:11 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): JBIG2 (Source line and Wikipedia article name JBIG2, but it is primarily a bilevel image compression standard and codec, which the Out rule excludes, rather than a standalone picture file format.))

- Accepted into their suggested tiers as (auto), no source names them (9): VML, DEGAS, MacPaint, PlayStation TIM, SPIFF, CDR, AI, PAM, PGM.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/image-file-format.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): APNG.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/image-file-format.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:14 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): MNG (MNG (Multiple-image Network Graphics) is an animation format, which the scope excludes as video and animation containers; it holds multiple images, not a single picture.))

- Accepted into their suggested tiers as (auto), no source names them (61): JBIG2, AFPhoto, ARW, Adobe Illustrator Artwork, CALS, CIN, CPT, CR2, CRW, CUR, DCR, DCS, DCX, DEEP, DICOM, DjVu, ECW, EPSI, ERF, FUIF, HP-GL, HVIF, JNG, JPEG-LS, JPEG XS, KDC, KRA, MPO, MRW, MVG, NAPLPS, NEF, NRRD, ORF, Palm Pixmap, PDN, PEF, PGML, PIK, PIX, PSB, PSP, RAF, Radiance HDR, SAI, TIM, X3F, XISF, HEJ2K, IEF, ACES, JPH, JPM, KTX, BTIF, PWG Raster, CUPS Raster, Microsoft Office Document Imaging (MDI), NITF, RIPscrip, Xara.
- Folded into an existing answer as an alias (10): EMF+ -> EMF, J2C -> JPEG 2000, J2K -> JPEG 2000, JFIF -> JPEG, JPC -> JPEG 2000, LogLuv TIFF -> TIFF, RAS -> Sun Raster, TIFF-FX -> TIFF, JPX -> JPEG 2000, ZBrush PCX -> PCX.
- Rejected to design/inbox-rejected/image-file-format.md: 10.
- Left for you in the Inbox: 40 (39 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 10:28 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): ODG (ODG is the OpenDocument Graphics drawing document format, a drawing/document format rather than a plain image format. It is listed on the Wikipedia page, but the scope excludes document formats and the evidence is a disambiguation page, so it is not clearly an image format.))

- Accepted into their suggested tiers as (auto), no source names them (14): JPEG Stereo, MNG, Adobe Illustrator (AI), CALS-1840, JPEG-HDR, TinyVG, CALS Type I (MIL-R-28002), Xara XAR, Photoshop PSD, Microsoft Document Imaging (MODI), PCO B16, Tencent TAP, Valve VTF, VTF.
- Folded into an existing answer as an alias (4): DCM -> DICOM, PTIF -> TIFF, Windows Metafile (WMF) -> WMF, Adobe Photoshop PSD -> PSD.
- Rejected to design/inbox-rejected/image-file-format.md: 394.
- Left for you in the Inbox: 75 (66 unsure, 9 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): Exif (Exif is a metadata standard embedded in JPEG/TIFF, not a standalone image file format (Exif/JPEG is a variant of JPEG); not a distinct image format answer.))

- Accepted into their suggested tiers as (auto), no source names them (8): AVCI, KTX2, Drawfile, FXG, MBM, MrSID, OTA, Segmented Hyper Graphics.
- Folded into an existing answer as an alias (1): GeoTIFF -> TIFF.
- Rejected to design/inbox-rejected/image-file-format.md: 9.
- Left for you in the Inbox: 68 (59 unsure, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:42 UTC (Sonnet; its 36 unsure to Opus, which answered 33; precision check 6/10, second sample 9/10; flagged (stayed in the Inbox): vnd.drawoble.drawing+zip (Not in the image/ tree as such; a zip-based drawing document container with no clear named image format, and the answer is a bare media-type fragment.); ImmerVision IVP (IANA lists it as application/vnd.immervision-ivp, an application type for panoramic lens data, not an image media type; not clearly an image file format.); DICONDE (DICONDE is a DICOM-based NDE data standard (images plus metadata), not a single image file format; GraphicsMagick lists it as a readable format but it is not a named raster/vector image format.); DRG (Digital raster graphic is a USGS scanned topographic map product/concept, not a distinct file format (usually GeoTIFF); the DRG page is a disambiguation.); OpenDocument Image (vnd.oasis.opendocument.image is the media type for ODF Image documents (.odi), which is a document format from the OpenDocument suite and not a standalone single-picture format. The scope excludes document formats.))

- Accepted into their suggested tiers as (auto), no source names them (21): Exif, ODG, TIFF/EP, TIFF/IT, XAR, G3 fax, Karbon, KDE Kontour, OpenDocument Image (ODI), DECE graphic, EDMICS MMR, EDMICS RLC, image/vnd.globalgraphics.pgb, image/vnd.imgformats.ssimf, vnd.3lightssoftware.imagescal, Fuji Xerox ART-EX, Fuji Xerox ART4, Micrografx IGX, ICER, ICS, MRC.
- Folded into an existing answer as an alias (13): HEIC sequence -> HEIC, HEIF sequence -> HEIC, HTJ2K -> JPEG 2000, JPHC -> JPEG 2000, JXSC -> JPEG XS, JXSI -> JPEG XS, JXSS -> JPEG XS, NetFPX -> FlashPix, image/jxrA -> JPEG XR, image/jxrS -> JPEG XR, Sealed PNG -> PNG, Softseal GIF -> GIF, Softseal JPEG -> JPEG.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/image-file-format.md: 13.
- Left for you in the Inbox: 21 (12 unsure, 0 proposed aliases, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:33 UTC (Sonnet; its 3 unsure to Opus, which answered 2; precision check 3/4; flagged (stayed in the Inbox): KDE Karbon (Karbon is KDE's vector drawing application; the IANA media type names a program's document type, not a distinct named image format. Evidence shows only the MIME type, not a format name.))

- Accepted into their suggested tiers as (auto), no source names them (3): OpenDocument Graphics (ODG), GEM Metafile, PFM.
- Folded into an existing answer as an alias (1): WebCGM -> CGM.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/image-file-format.md: 1.
- Left for you in the Inbox: 19 (10 unsure, 0 proposed aliases, 9 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:03 UTC (Sonnet; its 408 unsure to Opus, which answered 390; precision check 9/10; flagged (stayed in the Inbox): ANSI Art (ANSI art is an art style/text-mode art stored in plain text files, not a named image file format; listed on archiveteam but it's a genre.))

- Accepted into their suggested tiers as (auto), no source names them (613): 3FR, Advanced Art Studio, Analyze, Andrew Toolkit raster, Aseprite, BLP, BSB, Bennet Yee face, Bio-Rad confocal, CADRG, CMU window manager bitmap, CMX, CR3, Crack Art, DRW, Doodle, ENVI, ERDAS IMAGINE, FreeHand, IconVG, Koala Painter, Lisp Machine bitmap, MAG, MAKI, MDP, MGR bitmap, MINC, NEOchrome, NIfTI, PKM, PVR, QRT, RISC OS Sprite, RW2, SRW, Spectrum 512, Sun icon, TPL, Tiny Stuff, Usenix FaceSaver, VectorDrawable, WAL, Xfig, ZX Spectrum SCR, ARRIRAW, .bay, .cri, Hasselblad FFF, GoPro RAW (GPR), .mdc, Mamiya MEF, Leaf MOS, .pxn, Panasonic RW2 (RAW), Rawzor RWZ, Sony SR2, Sony SRF, .tco, 2DL, ADEX IMG, ADRG, AIPD, AMOS Icon Bank, AMOS Picture Bank, AMOS Sprite Bank, AN2, ANSI 379, ANSI 381, AVS X image, AWD, Abekas YUV, Acorn Draw, Acorn Sprite, Adobe Illustrator Exchange, Alias PIX, Alpha Microsystems BMP, Amber ARR Bitmap Image, Amiga Metafile, Amiga Workbench icon, Analyze AVW, Animator PIC/CEL, Animator Pro PIC, Apac3 APP, Aperio SVS, Apple Preferred, Applixware Bitmap, Applixware Graphics, Art Director, ArtMaster88, ArtPro, ArtWorks, ArtWorx Data Format, Arts & Letters graphics file, Atari Graphics Studio, Atari Interlaced Studio, AtariGraphics, AtariTools-800, AutoCAD Slide, BEF, BFLI, BGI image, BMI, BRS, BRender PIX, BT, BTPC, Bio-Rad confocal image (PIC), Bob ray tracer bitmap, Brunsli, Bugbiter APAC239i, CCX, CD-I IFF IMAG, CD5, CDU-Paint, CDView encrypted image, CEOS, CMP, CMU Andrew Toolkit image, COASP, COSAR, CPA, CPG, Calamus Raster Graphic, Calamus Vector Graphic, Canon CR2, Canon CR3, Canvas, Casio CAM, CgBI, Champions' Interlace, Cloé picture, ColoRIX, Color Exchange Format, ColorViewSquash, CompuLog, CompuServe RLE, Corel Photo-Paint image, Corel Wavelet, Cyber Paint Cell, D-GRAPH, DEGAS Elite brush, DEGAS Elite icon, DESR VFF, DGI, DIMAP, DIN, DM2, DM3, DM4, DOQ1, DOQ2, DR2D, DRAWX, DUO, DXP, DataShow GRA, DataShow Sprite, Deep Zoom, DelmPaint, DeltaVision, DeskMate Draw, DeskMate Paint, DeskPic, Dia, Diddle sketch, DiddleBug sketch, Digi Paint, Dir Logo Maker, Doré Raster, Draw256, DrawIt, DrawPlus, DrawStudio, Drazlace, Drazpaint, DuneGraph, ECI Graphic Editor, ENVI .hdr Labelled Raster, EPOC MBM, EPOC Sketch, EPSILON, ER Mapper Raster, ER Mapper Vector, ERDAS Imagine IMG, ERDAS LAN/GIS, ERI, ESAT, EZ-Art, EZ-Art Professional, Eclipse TILE, EggPaint, Elecard Wavelet Image, Embedded Vector Editor, Envision, Epson Printer Bitmaps, ESM Software PIX, EOSAT FAST, FAXX, FBM, FFLI, FIASCO, FL32, FLI Graph, FLI Profi, FMAC2COM, FONTASY graphics, FRA, FSH, FaceSaver, Falcon True Color, FastSpr sprite file, Fastgraph Pixel Run Format, Freelance Graphics Drawing, Fullscreen Construction Kit, Fun with Art, Funpaint, G9B, GAF, GD, GD2, GED, GEM VDI Metafile, GEM-View Dither, GFF, GFY, GIFBLAST, GIMP animated brush, GIMP Brush, GIMP Pattern, GRF, GRFX, GST ART, GX1, GX2, GXA, GXF, GenBin, Gephard Hires Graphics, Gerber, Gifpress, Gigascreen, GlowIcons, Graph Saurus, Graph2Font, Graphic PhotoDefiner, Graphic Workshop Thumbnail, Graphic Workshop self-displaying picture, HF2, HFA, HIPS, HLR, HMR, HP 100LX/200LX icon, HR, HRU, HS2, HSI JPEG, HSI Raw, Hard Interlace Picture, Harvard Graphics, Harvard Montage, Hi-Eddi, Hi-Pic Creator, Hires FLI Designer, Hires Manager, Hires-Bitmap, IBM KIPS bitmap, ICE, ICN, ICR, IFF DEEP, ILWIS Raster Map, IMG Scan, IMPACJ, ING 15, INT95a, IPI, IPLab, IRIS CMYK Front End Processor CT, ISIS2, ISIS3, IWC, Ikon, Image Exchange Format, ImageWise Picture, ImageZero, Imagic Film/Picture, Img Software Set, ImgStar, In-A-Vision, InShape IIM, IndyPaint, Inset PIX, INSP, Instant Graphics and Sound, InterPainter, Intergraph Raster, Interlace Graphics Editor, Interlace Hires Editor, Interlace Logo Designer, Interleaf image, J Wavelet Image Codec, J6I, JAM, JAXA PALSAR, JEDMICS C4, JGF5, JPEG 360, JPEG Pleno, JPEGT, Jeff's Image Format, Jet Graphics Planner, Jovian Logic VI, Just Buttons BTN, KEA, KFX, KIFF, KQP, KRO, KSS-Paint, KYG, KiSS CEL, Koala MicroIllustrator, Kolor Raw, Kompresor do Animatora, KwikDraw, L1B, ERDAS LAN, LEONARD's Sketch, LIFF, LSM, LSS16, Larka Edytor Obiekt, Laughing Dog Screen Maker, LdPic, Leveller, Liberty IM, LightWork Image, Little Draw, Logo-Painter, Lossless JPEG, Lotus 1-2-3 Chart, Lotus Manuscript graphics, Ludek Maker, Lumena CEL, Lumena PIX/BPX, LuraDocument Format, LuraWave, MAKIchan Graphics, MCS, MDA/MDP, MDI, MFF, MFF2, MIG, MLDF, MPH, MRF, MSGN, MSP, MTN, MZM, Mad Designer, Mad Studio, Magic Desk icon, Magic Painter, Magick Persistent Cache, Mamut, Maya IFF, MegaPaint BLD, MetaMorph Stack, MiraMon Raster, Mono Magic, Multi Palette Picture, Multi-Lace Editor, Multi-Picture Format, NASA Raster Metafile, NLAPS Data Format, NETPIC, NIST IHead, NWT_GRD, NXI, NeXT 2-bit RLE, NeoDesk icon, NeoDraw, NewIcons, Newsroom, Nintendo Wii TPL, Nitrogen Fingers Paint, Nitrogen Fingers Text, Nokia Group Graphic (NGG), Nokia Operator Logo (NOL), Nokia Startup Logo, Nova AEX, OLPC 565, OPTIKS COM image, OS/2 Bitmap Array (BA), OS/2 Icon (ICO), OS/2 Pointer (PTR), ObjectGraphics OGL, P-Screen COM Screen, P4I, PAX, PAux, PCIDSK, PCIF, PCPaint BSAVE, PCPaint CLP, PCPaint PIC, PCR image, PCRaster, PDS, PEP, PFS, PGC, PGX, PHM, PHOTOMOD Raster File, PIC, PIC2, PICTRIS PIC, PICtor, PIF, PKP, PL4, PM, PTG, PWC, PWDraw, PXM, PabloPaint, Paint Magic, Paint.NET (PDN), PaintPro, PaintShop Pro (PSP), PaintTool SAI (SAI), Painter PIX, Painter RIFF, Painter's Apprentice, Paintworks, Palette Master, Palm Database ImageViewer, Palm bitmap, Panasonic RW2, PaperPort (MAX), Pegasus PIC, Pegasus PIC2, Pentax PEF, Perfect Pix, PhotoChrome, Picroma Plasma, Pixar picture, Pixia, Pixie, Pixlr document, Plan 9 image, PowerGraphics, Presentation Manager Metafile, PrintMaster, PrintPartner, Printfox bitmap, Prism Paint, ProShape, Professional Draw, Psion PIC, Public Painter, Q0, QDV, QOIR, QRT Ray Tracer bitmap, QTIF, Quake 2 texture (WAL), Quantel VPB image, QuantumPaint, RAG-D, RAMbrandt, RAW, RDIB, REKO Cardset, RGFX, RIK, RIPscrip Icon, RK Image, RLI, RMC, RMF, ROI_PAC, RPF, RRASTER, Idrisi Raster Format, RUN Paint, Rainbow Painter, Raster Master RAW, Arc/Info ASCII Grid, Rocky Interlace Picture, SAGA GIS grid, SAMAR Hires Interlace, CEOS SAR, SBIG CCDOPS image, SCODL, SCR, SDA, SDW, SIGDEM, SRP, SRTM HGT, STAD PAC, STiNG, Saracen Paint, Satori Canvas, Second Nature Screensaver Graphic, Semi-Graphic logos Editor, Serious Engine texture file, Signum! Compressed Image, Simple Vector Format, Sinbad Slideshow, Sinclair QL screen, Skencil SK, Sketch, SlideShow for VBXE, Smart Zoom Image, Softimage PIC, Somera Graphic Format, Sony ARW, Spectrum 512 Extended, Spooky Sprites, Sprite Master, SpritePad, Standard Graphics 3, Star Painter, Starbase bitmap file, Stop Press Canvas, Storyboard PIC/CAP, Structured Fax File, StuffIt Image Format, Sun TAAC image, Super IRG, Sxz, Syberia Texture, SymbOS graphic, Synu, TG4, TI picture file, TIM2, TLG, TUNDRA, TXS, Taquart Interlace Picture, TealPaint, Technicolor Dream, TelePaint/Splash graphics, TheDraw Save File, TilePic, Tilez texture, TkImg RAW, Top Draw, ToyBox icon, True Paint I, Trzmiel, UHIC, UNIX plot format, Unirast, V.Flash PTX, VBM, VEGX, VIPS, VITec, VORT, Verity Image, Vidcom 64, Vidig Paint, Vista data file, Vivid IMG, WGT Block, WGT Sprite, WOBA, WPB, WSQ, WhyPic, Wigmore Artist 64, WinDraw, WinMiPS, Windows DDB, X-Face, XBIN, XIFF, XL-Paint, XLD4, XNG, XVT-Draw, Xcursor, Xerox Doodle brush, Xerox EDMICS-MMR, Xerox EDMICS-RLC, Xim, YBM, Yale LUX, Young Picasso, ZBR, ZMF, ZX Paintbrush, ZXpaintyONE, ZZ ROUGH, Zeiss BIVAS, Zoomify PFF, Zoomify ZIF, Zpng, geoPaint, HiPix, iCEDraw, iThmb, mDraw, xRes.
- Folded into an existing answer as an alias (15): Cloud Optimized GeoTIFF -> TIFF, BigTIFF -> TIFF, Dexxa TIFF -> TIFF, Extended DEGAS -> DEGAS, Fireworks PNG -> PNG, GEM Raster -> GEM IMG, ICO/CUR -> ICO, Island Graphics TIFF -> TIFF, JPEG 2000 codestream -> JPEG 2000, MIAF -> HEIC, OS/2 Bitmap (BMP) -> BMP, Olympus FluoView Image -> TIFF, RLE -> Utah RLE, SNAP GeoTIFF -> TIFF, WebP 2 -> WebP.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/image-file-format.md: 88.
- Left for you in the Inbox: 72 (40 unsure, 0 proposed aliases, 32 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): WinFax SPD.
- Folded into an existing answer as an alias (17): Adobe DNG (Digital Negative) -> DNG, BSB (Maptech/NOAA BSB) -> BSB, BT (VTP .bt) -> BT, Spot DIMAP -> DIMAP, CUT (Dr. Halo) -> CUT, ERMapper ERS -> ER Mapper Raster, HF2/HFZ -> HF2, Laughing Dog Screen Maker COM file -> Laughing Dog Screen Maker, Daylon Leveller Heightfield -> Leveller, NWT_GRD/NWT_GRC -> NWT_GRD, Nokia Logo Manager bitmap (NOL) -> Nokia Operator Logo (NOL), PDS3 -> PDS, PDS4 -> PDS, PRF -> PHOTOMOD Raster File, TGA (Truevision TARGA) -> TGA, CUR (Windows cursor) -> CUR, ICO (Windows icon) -> ICO.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/image-file-format.md: 7.
- Left for you in the Inbox: 47 (22 unsure, 0 proposed aliases, 25 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
