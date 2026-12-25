# Scoring: column-encoding-scheme (Name a column encoding scheme)

89 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 7 (8%) | 7 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 2 (2%) | 2 | 0 |
| heisenbug | 78 (88%) | 78 | 0 |

Same tier as today: 89/89 (100%).

## Off-by-one (2)

run-length encoding 4.0* [3941c 256q 0f 0s 25p], dictionary encoding 3.2 [448c 0q 0f 0s 9p]

## Null pointer exception (7)

bit packing 3.1 [0c 65q 0f 0s 39p], Varint encoding 3.0 [0c 0q 0f 0s 12p], Huffman coding 3.0* [10299c 1063q 0f 0s 51p], delta encoding 2.9 [1203c 0q 0f 0s 0p], Bit-vector encoding 2.4 [0c 0q 0f 0s 0p], variable-byte encoding 2.4 [0c 0q 0f 0s 0p], Gorilla 2.2 [0c 0q 9f 0s 0p]

## Memory leak (0)



## Race condition (2)

Zigzag encoding 1.9 [0c 10q 0f 0s 5p], FastLanes 0.5 [0c 0q 0f 0s 18p]

## Heisenbug (78)

delta byte array 1.9 [0c 0q 0f 0s 0p], T64 1.9 [0c 0q 0f 0s 0p], AZ64 1.9 [0c 0q 0f 0s 1p], Run-end encoding 1.8 [0c 0q 0f 0s 0p], group varint 1.8 [0c 0q 0f 0s 0p], Delta-length byte array 1.8 [0c 0q 0f 0s 0p], DateTimeParts 1.7 [0c 0q 0f 0s 0p], SentinelEncoding 1.7 [0c 0q 0f 0s 0p], Delta-of-delta encoding 1.6 [0c 0q 0f 0s 0p], Elias gamma coding 1.6 [0c 0q 0f 0s 2p], RLE/bit-packing hybrid 1.6 [0c 0q 0f 0s 0p], Simple-8b 1.6 [0c 0q 0f 0s 1p], Simple-9 1.6 [0c 0q 0f 0s 5p], Null suppression 1.5 [0c 0q 0f 0s 0p], PForDelta 1.5 [0c 0q 0f 0s 1p], Rice coding 1.4 [0c 0q 0f 0s 3p], delta binary packed 1.4 [0c 0q 0f 0s 0p], Elias delta coding 1.4 [0c 0q 0f 0s 0p], Golomb coding 1.4 [0c 0q 0f 0s 4p], front coding 1.3 [0c 0q 0f 0s 1p], Bitshuffle 1.3 [0c 0q 2f 0s 1p], Stream VByte 1.3 [0c 0q 6f 0s 2p], Masked VByte 1.2 [0c 0q 0f 0s 0p], FPC 1.2 [0c 0q 0f 0s 0p], Elias-Fano 1.1 [0c 0q 0f 0s 4p], ALP-RD 1.1 [0c 0q 0f 0s 0p], FastPFOR 1.1 [0c 0q 2f 980s 4p], DELTARANGE_COMP 1.1 [0c 0q 0f 0s 0p], MOSTLY8 1.1 [0c 0q 0f 0s 0p], ByteSlice 1.1 [0c 0q 0f 0s 2p], VSEncoding 1.1 [0c 0q 0f 0s 0p], Elf 1.1 [0c 0q 0f 0s 0p], double delta encoding 1.1 [0c 0q 0f 0s 0p], Mainly constant encoding 1.0 [0c 0q 0f 0s 0p], TSXor 1.0 [0c 0q 0f 0s 0p], SparseBoolEncoding 1.0 [0c 0q 0f 0s 0p], Simple16 1.0 [0c 0q 0f 0s 5p], MOSTLY32 1.0 [0c 0q 0f 0s 0p], SimplePFOR 1.0 [0c 0q 0f 0s 0p], Plain 1.0* [0c 0q 1f 0s 0p], Constant encoding 1.0* [0c 0q 0f 0s 0p], frame of reference 1.0 [0c 0q 0f 0s 0p], OptPFD 1.0 [0c 0q 0f 0s 0p], BitWeaving 1.0 [0c 0q 0f 0s 1p], ORC RLE v1 1.0 [0c 0q 0f 0s 0p], ORC RLE v2 1.0 [0c 0q 0f 0s 0p], MOSTLY16 1.0 [0c 0q 0f 0s 0p], BtrBlocks 0.9 [0c 0q 0f 0s 9p], Byte shuffle 0.9 [0c 0q 0f 0s 0p], PDICT 0.9 [0c 0q 0f 0s 0p], Patas 0.8 [0c 0q 0f 0s 0p], SIMD-BP128 0.8 [0c 0q 0f 0s 0p], Chimp128 0.8 [0c 0q 0f 0s 2p], Chimp 0.8 [0c 0q 0f 0s 0p], patched frame of reference 0.7 [0c 0q 0f 0s 0p], Byte stream split 0.7 [0c 0q 0f 0s 2p], OnPair 0.7 [0c 0q 0f 0s 0p], ALP 0.7 [0c 0q 0f 0s 0p], Pco 0.7 [0c 0q 0f 0s 6p], pseudodecimal encoding 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
