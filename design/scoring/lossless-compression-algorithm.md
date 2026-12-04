# Scoring: lossless-compression-algorithm (Name a lossless compression algorithm)

105 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 16 (15%) | 16 | 0 |
| leak | 5 (5%) | 5 | 0 |
| race | 9 (9%) | 10 | 0 |
| heisenbug | 74 (70%) | 73 | 0 |

Same tier as today: 104/105 (99%).

## Off-by-one (1)

Huffman coding 4.6 [10299c 1063q 1f 0s]

## Null pointer exception (16)

DEFLATE 4.2 [5391c 0q 0f 0s], run-length encoding 4.2 [3941c 256q 0f 0s], Lempel-Ziv 3.5 [0c 0q 0f 0s], bzip2 3.2 [1657c 411q 62f 0s], FLAC 2.9 [7815c 435q 60f 2495s], Brotli 2.9 [19879c 162q 55f 15186s], Zstandard 2.8 [5429c 100q 60f 28371s], LZ77 2.7 [0c 43q 0f 0s], Dictionary coder 2.7 [448c 0q 0f 0s], LZMA 2.6 [0c 257q 19f 0s], LZ4 2.4 [1989c 0q 0f 12890s], arithmetic coding 2.4 [2562c 0q 0f 0s], Snappy 2.2 [510c 0q 47f 6633s], LZ78 2.1 [0c 0q 0f 0s], Burrows-Wheeler transform 2.0 [1856c 30q 0f 0s], LZW 2.0* [3024c 0q 0f 0s]

## Memory leak (5)

Byte-pair encoding 1.7 [5321c 7q 0f 0s], QOI 1.1 [0c 0q 0f 7579s], Fibonacci coding 0.8 [500c 2365q 1f 0s], Levenshtein coding 0.6 [69c 974q 0f 0s], Re-Pair 0.6 [290c 527q 0f 0s]

## Race condition (9)

Apple Lossless Audio Codec 1.7 [2314c 14q 0f 0s], Apple Lossless 1.6 [0c 14q 0f 0s], WavPack 1.2 [698c 0q 51f 467s], Zopfli 1.1 [809c 9q 37f 3616s], asymmetric numeral systems 1.1 [1619c 0q 0f 0s], ZPAQ 1.0 [702c 2q 22f 0s], LZFSE 1.0 [284c 0q 22f 1825s], JBIG2 0.7 [690c 26q 0f 0s], FLIF 0.7 [0c 0q 13f 3752s]

## Heisenbug (74)

Delta encoding 1.9 [1203c 0q 0f 0s], LZMA2 1.9 [0c 0q 0f 0s], Canonical Huffman coding 1.9 [382c 0q 0f 0s], adaptive Huffman coding 1.8 [252c 0q 0f 0s], range coding 1.7 [321c 2q 0f 0s], LZO 1.7 [415c 0q 0f 0s], LZSS 1.5 [664c 0q 0f 0s], Modified Huffman coding 1.4 [166c 0q 0f 0s], LZX 1.4 [0c 0q 0f 0s], Lossless JPEG 1.4 [679c 0q 0f 0s], LZF 1.4 [0c 0q 0f 0s], Golomb coding 1.3 [0c 0q 0f 0s], Shannon-Fano coding 1.3 [732c 0q 0f 0s], Monkey's Audio 1.3 [991c 0q 18f 0s], Huffyuv 1.2 [151c 0q 0f 0s], PackBits 1.2 [187c 0q 0f 0s], AZ64 1.2 [11c 0q 0f 0s], Exponential-Golomb coding 1.2 [287c 0q 0f 0s], FastLZ 1.2 [0c 0q 6f 550s], PPM 1.2 [0c 0q 0f 0s], CABAC 1.2 [356c 0q 0f 0s], LZ4HC 1.2 [0c 0q 0f 0s], WMA Lossless 1.1 [0c 0q 0f 0s], Lempel–Ziv 842 1.1 [0c 0q 0f 0s], Unary coding 1.1 [430c 0q 0f 0s], PPMd 1.1 [0c 0q 4f 0s], LZHAM 1.1 [0c 0q 6f 728s], Algorithm BSTW 1.1 [10c 0q 0f 0s], OptimFROG 1.1 [0c 0q 1f 0s], LZRW 1.1 [90c 0q 0f 0s], Shorten 1.0 [0c 0q 16f 0s], Rice coding 1.0 [0c 0q 0f 0s], JBIG 1.0 [203c 0q 0f 0s], Elias gamma coding 1.0 [481c 0q 0f 0s], move-to-front transform 1.0 [277c 0q 0f 0s], Lossless Transform Audio Compression 1.0 [0c 0q 0f 0s], Lagarith 1.0 [93c 0q 0f 0s], CCITT Group 4 0.9 [0c 0q 0f 0s], LZJB 0.9 [0c 0q 0f 0s], QuickLZ 0.9 [0c 0q 1f 0s], Dolby TrueHD 0.9 [0c 0q 0f 0s], LZS 0.9 [211c 0q 0f 0s], LZP 0.8 [0c 0q 0f 0s], Elias delta coding 0.8 [290c 0q 0f 0s], Microsoft Point-to-Point Compression 0.8 [31c 0q 0f 0s], DTS-HD Master Audio 0.8 [0c 0q 0f 0s], Grammar-based code 0.8 [140c 0q 0f 0s], MSU Lossless Video Codec 0.8 [11c 0q 0f 0s], JPEG-LS 0.8 [0c 0q 1f 0s], Ut Video Codec Suite 0.7 [115c 0q 3f 0s], Sequitur algorithm 0.7 [277c 0q 1f 0s], Shannon coding 0.7 [326c 0q 0f 0s], Lizard 0.7 [0c 0q 0f 0s], FFV1 0.7 [1055c 0q 0f 0s], Shannon–Fano–Elias coding 0.7 [289c 0q 0f 0s], Context mixing 0.6 [134c 0q 0f 0s], Elias omega coding 0.6 [195c 0q 0f 0s], dynamic Markov compression 0.6 [60c 0q 0f 0s], TTA 0.6 [0c 0q 0f 0s], Finite State Entropy 0.5 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
