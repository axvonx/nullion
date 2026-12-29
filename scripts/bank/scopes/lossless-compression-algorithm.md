# Scope: Name a lossless compression algorithm
id: lossless-compression-algorithm · by: claude (draft: the owner may veto any line)
source kinds: papers

A named algorithm, from any era or system, that compresses data so the original can be exactly recovered by its inverse. Entropy coders, dictionary and grammar coders, context-modelling coders, and lossless codecs for audio, images and video all count. Judged on the algorithm itself, not the program or file format that carries it.

## Sub-kinds
- dictionary coders: LZ77, LZ78, LZSS, LZW, LZMA, LZO, LZ4, Snappy, Zstandard's match stage
- entropy coders: Huffman coding, Shannon-Fano, arithmetic coding, range coding, ANS (rANS, tANS), FSE
- variable-to-fixed and grammar coders: Tunstall coding, Re-Pair, Sequitur, LZ-End
- run and universal codes: run-length encoding, Elias gamma and delta, Golomb coding, Rice coding, Exp-Golomb
- block-sorting coders: bzip2 (Burrows-Wheeler transform plus move-to-front and Huffman), Burrows-Wheeler coders
- context-modelling coders: PPM, PAQ and its descendants, CM, ZPAQ
- lossless audio, image and video codecs: FLAC, ALAC, Monkey's Audio, JPEG-LS, lossless JPEG, FFV1, lossless WebP

## Main sources
- Data compression: broader data compression articles (349 names new to the bank)
- Lossless compression algorithms: lists lossless compression algorithms broadly (133 names new to the bank)
- Entropy coding: entropy coding methods (10 names new to the bank)

## In
- Algorithms from any system or period, historical or current, including ones only published in papers.
- Named combinations or pipelines that are themselves a named algorithm (DEFLATE, LZMA, Brotli).
- Algorithms named by their own project name when that is how people say it (Brotli, Zstandard, Snappy, bzip2).
- gzip and zip, as other names for DEFLATE, the method they use. (owner, 2026-12-28)

## Out
- Lossy codecs and their parts: JPEG, MP3, AAC, quantisation, DCT, wavelet and vector quantisation.
- Pre-processing filters that do not compress on their own: bare Burrows-Wheeler transform, move-to-front, delta filters, byte shuffling.
- Programs named by their command (xz, zstd): name the algorithm they implement instead. 7z and rar: each is a format with several methods.
- Archive and container formats: tar, .xz, 7z containers, gzip headers.
- Differencing and patch tools: bsdiff, xdelta, rsync's delta algorithm.
- Checksums, hashes and error-correcting codes: CRC, Adler-32, Reed-Solomon.
- Encodings that do not shrink data: base64, UTF-8, Protocol Buffers varints.
- Theory concepts with no named algorithm: Shannon entropy, Kolmogorov complexity.

## Examples
- off-by-one: Huffman coding, run-length encoding, LZ77, DEFLATE, Elias gamma
- npe: LZW, Shannon-Fano, LZSS, Rice coding, Golomb coding
- leak: arithmetic coding, LZMA, PPM, Tunstall coding, Re-Pair
- race: ANS, Brotli, FLAC, Sequitur, PAQ
- heisenbug: Monkey's Audio, JPEG-LS, LZ-End, ZPAQ, FFV1

## Rulings
- 2026-12-28 · gzip and zip are other names for DEFLATE; bzip2 is in; 7z and rar stay out · by: owner (design/vet/prompts-recheck-2026-12-28.md)
