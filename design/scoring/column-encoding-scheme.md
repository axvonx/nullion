# Scoring: column-encoding-scheme (Name a column encoding scheme)

50 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 4 (8%) | 4 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (2%) | 0 | 0 |
| heisenbug | 43 (86%) | 44 | 0 |

Same tier as today: 49/50 (98%).

## Off-by-one (2)

run-length encoding 4.0* [3941c 256q 0f 0s 25p], dictionary encoding 3.2 [448c 0q 0f 0s 9p]

## Null pointer exception (4)

bit packing 3.1 [0c 65q 0f 0s 39p], delta encoding 2.9 [1203c 0q 0f 0s 0p], variable-byte encoding 2.4 [0c 0q 0f 0s 0p], Gorilla 2.2 [0c 0q 9f 0s 0p]

## Memory leak (0)



## Race condition (1)

FastLanes 0.5 [0c 0q 0f 0s 18p]

## Heisenbug (43)

delta byte array 1.9 [0c 0q 0f 0s 0p], T64 1.9 [0c 0q 0f 0s 0p], Run-end encoding 1.8 [0c 0q 0f 0s 0p], group varint 1.8 [0c 0q 0f 0s 0p], Delta-length byte array 1.8 [0c 0q 0f 0s 0p], Delta-of-delta encoding 1.6 [0c 0q 0f 0s 0p], RLE/bit-packing hybrid 1.6 [0c 0q 0f 0s 0p], Simple-8b 1.6 [0c 0q 0f 0s 1p], Simple-9 1.6 [0c 0q 0f 0s 5p], PForDelta 1.5 [0c 0q 0f 0s 1p], Rice coding 1.4 [0c 0q 0f 0s 3p], delta binary packed 1.4 [0c 0q 0f 0s 0p], front coding 1.3 [0c 0q 0f 0s 1p], Bitshuffle 1.3 [0c 0q 2f 0s 1p], Stream VByte 1.3 [0c 0q 6f 0s 2p], Masked VByte 1.2 [0c 0q 0f 0s 0p], FPC 1.2 [0c 0q 0f 0s 0p], Elias-Fano 1.1 [0c 0q 0f 0s 4p], ALP-RD 1.1 [0c 0q 0f 0s 0p], FastPFOR 1.1 [0c 0q 2f 980s 4p], Elf 1.1 [0c 0q 0f 0s 0p], double delta encoding 1.1 [0c 0q 0f 0s 0p], TSXor 1.0 [0c 0q 0f 0s 0p], Simple16 1.0 [0c 0q 0f 0s 5p], frame of reference 1.0 [0c 0q 0f 0s 0p], OptPFD 1.0 [0c 0q 0f 0s 0p], BitWeaving 1.0 [0c 0q 0f 0s 1p], ORC RLE v1 1.0 [0c 0q 0f 0s 0p], ORC RLE v2 1.0 [0c 0q 0f 0s 0p], Patas 0.8 [0c 0q 0f 0s 0p], SIMD-BP128 0.8 [0c 0q 0f 0s 0p], Chimp128 0.8 [0c 0q 0f 0s 2p], Chimp 0.8 [0c 0q 0f 0s 0p], patched frame of reference 0.7 [0c 0q 0f 0s 0p], Byte stream split 0.7 [0c 0q 0f 0s 2p], ALP 0.7 [0c 0q 0f 0s 0p], Pco 0.7 [0c 0q 0f 0s 6p], pseudodecimal encoding 0.7 [0c 0q 0f 0s 0p], NewPFD 0.6 [0c 0q 0f 0s 0p], FFOR 0.6 [0c 0q 0f 0s 0p], FSST 0.5 [0c 0q 0f 0s 16p], Sprintz 0.4 [0c 0q 0f 0s 2p], Varint-SU 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
