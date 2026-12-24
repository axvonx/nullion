# Scoring: lossless-compression-algorithm (Name a lossless compression algorithm)

284 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 16 (6%) | 16 | 0 |
| leak | 8 (3%) | 7 | 0 |
| race | 16 (6%) | 71 | 0 |
| heisenbug | 243 (86%) | 189 | 0 |

Same tier as today: 213/284 (75%).

## Off-by-one (1)

Huffman coding 4.6 [10299c 1063q 1f 0s 51p]

## Null pointer exception (16)

DEFLATE 4.2 [5391c 2394q 56f 7273s 0p], run-length encoding 4.2 [3941c 256q 0f 0s 25p], Lempel-Ziv 3.5 [0c 0q 0f 0s 10p], bzip2 3.2 [1657c 411q 62f 0s 126p], FLAC 2.9 [7815c 435q 60f 2495s 423p], Brotli 2.9 [19879c 162q 55f 15186s 264p], Zstandard 2.8 [5429c 100q 60f 28371s 567p], LZ77 2.7 [0c 43q 0f 0s 30p], dictionary coder 2.7 [448c 0q 0f 0s 0p], LZMA 2.6 [0c 257q 30f 0s 76p], LZ4 2.4 [1989c 0q 0f 12890s 0p], arithmetic coding 2.4 [2562c 0q 0f 0s 68p], Snappy 2.2 [510c 0q 47f 6633s 0p], LZ78 2.1 [0c 0q 0f 0s 1p], Burrows-Wheeler transform 2.0 [1856c 30q 0f 0s 20p], LZW 2.0* [3024c 0q 0f 0s 1p]

## Memory leak (8)

byte-pair encoding 1.7 [5321c 7q 0f 0s 25p], JPEG XL 1.4 [18737c 8q 0f 0s 399p], QOI 1.1 [0c 0q 0f 7579s 2p], C-Pack 1.1 [0c 339q 0f 0s 0p], Lossless Transform Audio Compression 1.0 [0c 73q 0f 0s 0p], Fibonacci coding 0.8 [500c 2365q 1f 0s 0p], bzip3 0.5 [0c 0q 36f 1541s 57p], Freeman chain code 0.5 [143c 168q 0f 0s 0p]

## Race condition (16)

delta encoding 1.9 [1203c 0q 0f 0s 35p], Apple Lossless Audio Codec 1.7 [2314c 14q 0f 0s 1p], LZO 1.7 [415c 0q 44f 0s 0p], Apple Lossless 1.6 [0c 14q 0f 0s 0p], Lossless JPEG 1.4 [679c 0q 0f 0s 24p], WavPack 1.2 [698c 0q 51f 467s 5p], Zopfli 1.1 [809c 9q 37f 3616s 37p], asymmetric numeral systems 1.1 [1619c 0q 0f 0s 8p], ZPAQ 1.0 [702c 2q 22f 0s 17p], LZFSE 1.0 [284c 0q 22f 1825s 10p], rzip 0.9 [164c 0q 20f 101s 0p], Dolby TrueHD 0.9 [0c 0q 0f 0s 20p], JPEG XR 0.7 [943c 17q 1f 0s 7p], JBIG2 0.7 [690c 26q 0f 0s 35p], FLIF 0.7 [0c 0q 13f 3752s 0p], OpenZL 0.4 [0c 0q 5f 3338s 36p]

## Heisenbug (243)

LZMA2 1.9 [0c 0q 0f 0s 12p], Canonical Huffman coding 1.9 [382c 0q 0f 0s 2p], LZH (LHA) 1.8 [0c 0q 0f 0s 0p], adaptive Huffman coding 1.8 [252c 0q 0f 0s 2p], WebP lossless 1.8 [0c 0q 0f 0s 12p], range coding 1.7 [321c 2q 0f 0s 2p], LZSS 1.5 [664c 0q 0f 0s 4p], Modified Huffman coding 1.4 [166c 0q 0f 0s 0p], LZX 1.4 [0c 0q 0f 0s 0p], LZF 1.4 [0c 0q 0f 0s 0p], Golomb coding 1.3 [0c 0q 0f 0s 4p], Shannon-Fano coding 1.3 [732c 0q 0f 0s 0p], LZMS 1.3 [0c 0q 0f 0s 0p], Monkey's Audio 1.3 [991c 0q 18f 0s 1p], Kraken 1.2 [0c 0q 6f 0s 1p], Huffyuv 1.2 [151c 0q 0f 0s 3p], PackBits 1.2 [187c 0q 0f 0s 0p], AZ64 1.2 [11c 0q 0f 0s 1p], Exponential-Golomb coding 1.2 [287c 0q 0f 0s 1p], FastLZ 1.2 [0c 0q 6f 550s 0p], PPM 1.2 [0c 0q 0f 0s 0p], CABAC 1.2 [356c 0q 0f 0s 4p], LZO1X 1.2 [0c 0q 0f 0s 1p], LZ4HC 1.2 [0c 0q 0f 0s 4p], Microsoft RLE 1.1 [0c 0q 0f 0s 0p], Kosinski 1.1 [0c 0q 0f 0s 0p], WMA Lossless 1.1 [0c 0q 0f 0s 1p], LZO1 1.1 [0c 0q 0f 0s 0p], Lempel–Ziv 842 1.1 [0c 0q 0f 0s 0p], unary coding 1.1 [430c 0q 0f 0s 1p], PPMd 1.1 [0c 0q 4f 0s 7p], AVIzlib LCL 1.1 [0c 0q 0f 0s 0p], BCIF 1.1 [0c 0q 1f 0s 0p], LZNT1 1.1 [0c 0q 0f 0s 0p], LZHAM 1.1 [0c 0q 6f 728s 2p], V.44 1.1 [0c 0q 0f 0s 0p], Algorithm BSTW 1.1 [10c 0q 0f 0s 0p], OptimFROG 1.1 [0c 0q 1f 0s 0p], FPC 1.1 [0c 0q 0f 0s 0p], ZRLE 1.1 [0c 0q 0f 0s 1p], LZRW 1.1 [90c 0q 0f 0s 0p], PForDelta 1.0 [0c 0q 0f 0s 1p], Shorten 1.0 [0c 0q 16f 0s 0p], LZO1B 1.0 [0c 0q 0f 0s 1p], Rice coding 1.0 [0c 0q 0f 0s 3p], GeCo 1.0 [0c 0q 0f 0s 0p], JBIG 1.0 [203c 0q 0f 0s 0p], TAK 1.0 [0c 0q 0f 0s 0p], Implode 1.0 [0c 0q 0f 0s 0p], wflz 2015-09-16 1.0 [0c 0q 0f 0s 0p], GDeflate 1.0* [0c 0q 0f 0s 0p], LA 1.0* [0c 0q 0f 0s 0p], SPRING 1.0* [0c 0q 7f 0s 0p], BCM 1.0* [0c 0q 0f 3s 0p], Elias gamma coding 1.0 [481c 0q 0f 0s 2p], move-to-front transform 1.0 [277c 0q 0f 0s 0p], lzmat 1.01 v1.0 1.0 [0c 0q 0f 0s 0p], Lagarith 1.0 [93c 0q 0f 0s 1p], QM-coder 1.0 [0c 0q 0f 0s 0p], Symbol ranking 0.9 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- bzip3: Race condition -> Memory leak — hn "bzip3": 6 in the two years to 2024-12, 80 since (46 of them in the last 12 months), by 6 people before and 57 since in 13 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
