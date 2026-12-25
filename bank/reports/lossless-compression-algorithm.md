# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: compression.

## lossless-compression-algorithm

50 candidates; 28 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Re-Pair | 0 | 6 | 12 | 0.80 | npe | counts | leak | — |
| Shorten (codec) ⚠ counts said npe | 0 | 6 | 127 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Lossless JPEG | 0 | 5 | 8 | 0.71 | race | judge | race | — |
| Context tree weighting | 0 | 3 | 7 | 0.61 | leak | judge | leak | — |
| Grammar-based code | 0 | 5 | 2 | 0.54 | race | judge | race | — |
| FLAC | 0 | 1 | 8 | 0.49 | race | judge | race | — |
| Exponential-Golomb coding | 0 | 3 | 2 | 0.46 | leak | judge | leak | — |
| Byte-pair encoding | 0 | 0 | 59 | 0.40 | leak | counts | npe | — |
| JBIG | 0 | 8 | 0 | 0.40 | race | judge | race | — |
| Fibonacci coding | 0 | 1 | 4 | 0.39 | npe | judge | npe | — |
| Context mixing | 0 | 1 | 3 | 0.36 | leak | judge | leak | — |
| FELICS | 0 | 2 | 1 | 0.33 | heisenbug | judge | heisenbug | — |
| Shannon coding | 0 | 0 | 4 | 0.25 | leak | judge | leak | — |
| Unary coding | 0 | 1 | 1 | 0.25 | npe | judge | npe | — |
| Audio Lossless Coding | 0 | 2 | 0 | 0.23 | heisenbug | judge | heisenbug | — |
| Sequitur algorithm | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Huffyuv | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Free Lossless Image Format | 0 | 1 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Microsoft Point-to-Point Compression | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Lempel–Ziv–Stac | 0 | 1 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Elias omega coding | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| FFV1 | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| WavPack | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Dictionary coder ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Modified Huffman coding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Shannon–Fano–Elias coding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elias delta coding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Negafibonacci coding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Levenshtein coding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Even–Rodeh coding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PackBits ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple Lossless Audio Codec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monkey's Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OptimFROG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lossless Transform Audio Compression ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meridian Lossless Packing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dolby TrueHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DTS-HD Master Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSU Lossless Video Codec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lagarith ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ut Video Codec Suite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QOI (image format) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AZ64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Binary Ordered Compression for Unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Algorithm BSTW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LZWL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YULS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 842 (compression algorithm) ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Modulo-N code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Package-merge algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Shorten (codec) (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: adaptive huffman coding, arithmetic coding, asymmetric numeral systems, brotli, burrows-wheeler transform, bzip2, cabac, canonical huffman coding, cmix, deflate, delta encoding, dynamic markov compression, elias gamma coding, fastlz, finite state entropy, golomb coding, huffman coding, lempel-ziv, lizard, lz4, lz4hc, lz77, lz78, lzf, lzfse, lzham, lzjb, lzma, lzma2, lzo, lzp, lzrw, lzss, lzw, lzx, move-to-front transform, paq, ppm, ppmd, quicklz, range coding, rice coding, run-length encoding, shannon-fano coding, snappy, tunstall coding, zopfli, zpaq, zstandard

## Re-source report

2026-11-30 06:22 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 49 -> 97 (48 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 62): 36 -> 54 playable. Still missed (no source names them; add by hand if they belong): LZ-End, Burrows-Wheeler coding, bijective BWT, CTW, lossless WebP, JPEG-LS, TTA, CALIC.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Data compression, Category:Entropy coding, Category:Lossless compression algorithms; scope Main sources written: Data compression, Lossless compression algorithms, Entropy coding.
- Cost: 7 calls, 39,389 tokens in, 43,498 out; 161 s wall (scope 21s, memory 47s, sources 2s, pipeline 57s, names 21s, precision 13s).

### Added, by tier

- **Off-by-one** (1): Dictionary coder
- **Null pointer exception** (3): FLAC, Unary coding, PackBits
- **Memory leak** (9): Monkey's Audio, WavPack, Byte-pair encoding, Modified Huffman coding, Shannon coding, Elias delta coding, Exponential-Golomb coding, Context mixing, 842 (compression algorithm)
- **Race condition** (15): Dolby TrueHD, DTS-HD Master Audio, Meridian Lossless Packing, OptimFROG, FLIF, QOI, Shannon–Fano–Elias coding, Fibonacci coding, Grammar-based code, Sequitur algorithm, Lossless JPEG, JBIG, Apple Lossless Audio Codec, Huffyuv, Microsoft Point-to-Point Compression
- **Heisenbug** (20): Shorten, Lossless Transform Audio Compression, Levenshtein coding, Re-Pair, Elias omega coding, Negafibonacci coding, Even–Rodeh coding, FELICS, FFV1, Audio Lossless Coding, MSU Lossless Video Codec, Lagarith, Ut Video Codec Suite, AZ64, Binary Ordered Compression for Unicode, Algorithm BSTW, LZWL, YULS, Modulo-N code, Package-merge algorithm

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (10): Apple Lossless, Direct Stream Transfer, TTA, WMA Lossless, JBIG2, JPEG-LS, Lempel–Ziv 842, Context Tree Weighting (CTW), Sequitur, LZS.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 2.
- Left for you in the Inbox: 4.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:12 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): CCITT Group 4.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): LZH (LZH is the LHA/LZH archive file format/extension, not a distinct algorithm; the algorithm is LZSS plus Huffman coding (LHA's LZSS+Huffman, also called LZHUF). Evidence is only a model-memory suggestion and a disambiguation page. Alias/format name, so not a new entry.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Lempel-Ziv compression -> LZ77.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 5.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Freeman chain code.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): MPEG-4 SLS, BriefLZ, Crush, CSC, Density, Gipfeli, GLZA, Kanzi, LZAV, LZG, lzmat 1.01 v1.0, LZO1, LZO1A, LZO1B, LZO1C, LZO1F, LZO1X, LZO1Y, LZO1Z, LZO2A, LZRW1, LZSSE, LZVN, NRV2B, NRV2D, NRV2E.
- Folded into an existing answer as an alias (2): LZH -> LZSS, lzlib -> LZMA.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 16.
- Left for you in the Inbox: 33 (33 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Context tree weighting.
- Folded into an existing answer as an alias (3): zlib -> DEFLATE, wlz4/wlz4hc 1.3.0 -> LZ4, x-compress -> LZW.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 4.
- Left for you in the Inbox: 35 (35 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:31 UTC (Sonnet; its 24 unsure to Opus, which answered 21; precision check 9/10; flagged (stayed in the Inbox): JPEG 2000 (Primarily a lossy wavelet codec (wavelet is out of scope); the standard has a reversible mode but the name denotes the lossy-oriented standard. Not a named lossless algorithm.))

- Accepted into their suggested tiers as (auto), no source names them (25): JPEG XL, JPEG XR, bsc, bzip3, LZFSE/LZVN, LZSSE2, LZSSE4, LZSSE8, MemLZ, misa77, OpenZL, Pack200, Tamp, Tornado, UCL, wflz 2015-09-16, yalz77, yappy 2014-03-22, Zling, rzip, SDCH, SQUOZE, Set redundancy compression, SheerVideo, Terse.
- Folded into an existing answer as an alias (3): fast-lzma2 -> LZMA, mbrotli -> Brotli, SLZ -> DEFLATE.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:38 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): Elias-Fano encoding (Elias-Fano is a quasi-succinct representation of monotone integer sequences, used for compressed inverted indexes. It does compress losslessly, but it's more a data structure/encoding than a named compression algorithm in the sources; borderline, rejected as not clearly a lossless compression algorithm.))

- Accepted into their suggested tiers as (auto), no source names them (17): BCIF, Brunsli, CALIC, DEFLATE64, LZ-End, LZMS, LZSA, Lepton, MQ-coder, PForDelta, packJPG, QM-coder, Simple-8b, Simple-9, Stream VByte, Yaz0, lpaq.
- Folded into an existing answer as an alias (4): SLZ gzip -> DEFLATE, PPM* -> PPM, PPMC -> PPM, PPMZ -> PPM.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 2.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:10 UTC (Sonnet; its 79 unsure to Opus, which answered 63; precision check 9/10; flagged (stayed in the Inbox): sfArk (Source is a list of archive formats; sfArk is a program and format for SoundFont compression, not a distinctly named algorithm. Scope judges the algorithm, not the format.))

- Accepted into their suggested tiers as (auto), no source names them (118): ALDC, ALP, BB-ANS, Base-Delta-Immediate, Binary interpolative coding, BioCompress, C-Pack, Chimp, CorePNG, DCLZ, DNACompress, DSRC, DURILCA, DeepZip, Elf, Elias-Fano coding, Exomizer, FPC, FSST, Frequent Pattern Compression, GDeflate, GeCo, GenCompress, Gorilla, GraLIC, Group varint, Implode, Kosinski, Kraken, LA, LZNT1, Leviathan, MFCompress, MRP, MagicYUV, Mermaid, NNCP, Nemesis, NewPFD, OptPFD, Patas, Pseudodecimal encoding, Pucrunch, Quantum, Quip, SIMD-BP128, SLDC, SPDP, SPRING, Selkie, Shrinkler, Simple-16, Sprintz, TAK, V.42bis, V.44, WKdm, Xpress, ZX0, ZX7, aPLib, fpzip, fqzcomp, lstm-compress, ndzip, Genozip, ADC codec, ATRAC Advanced Lossless, AVIzlib LCL, Alparysoft Lossless Video Codec, Apple Animation, ArithYUV, Autodesk Animator Codec, BBB, BiM, CM, CTXf, CamStudio lossless codec, Compressia, Crinkler, FM Screen Capture Codec, Flash Screen Video, Fraps codec, G.711.0, Grass Valley Lossless, Intel RLE, JPEG XT, LZH (LHA), LPAC, Substring enumeration, M03, MPEG-4 DST, MSU Screen Capture Lossless Codec, Microsoft RLE, OSQ, QuickTime Animation, ROLZ, RealAudio Lossless, Shorten (SHN), Scalable Lossless Coding (SLS), Symbol ranking, TTA True Audio, Toponoky, VBLE, VC-6, WebP, Windows Media Audio Lossless, XWRT, ZMBV, ZRLE, ZeroCodec, BCM, fpaq0, Rsupport Screen Capture Codec (RSCC), LZRW1-A, LZRW3, PPMVC, unary.
- Folded into an existing answer as an alias (1): Delta coding -> Elias delta coding.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (7): PAQ8L -> PAQ, PAQ8PX -> PAQ, PAQ6 -> PAQ, PAQ7 -> PAQ, PAQ8HP -> PAQ, PAQ9A -> PAQ, PAQ1 -> PAQ.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 139.
- Left for you in the Inbox: 34 (25 unsure, 7 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): LZSSE4-Fast -> LZSSE4, misa77 0.9.0 -> misa77, CorePNG [ de ] -> CorePNG, LHA -> LZH (LHA), TAK (Tom's lossless Audio Kompressor) -> TAK.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/lossless-compression-algorithm.md: 2.
- Left for you in the Inbox: 27 (19 unsure, 7 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
