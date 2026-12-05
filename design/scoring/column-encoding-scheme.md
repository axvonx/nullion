# Scoring: column-encoding-scheme (Name a column encoding scheme)

50 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 4 (8%) | 4 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 44 (88%) | 44 | 0 |

Same tier as today: 50/50 (100%).

## Off-by-one (2)

run-length encoding 4.0* [3941c 256q 0f 0s], dictionary encoding 3.2 [448c 0q 0f 0s]

## Null pointer exception (4)

bit packing 3.1 [0c 65q 0f 0s], delta encoding 2.9 [1203c 0q 0f 0s], variable-byte encoding 2.4 [0c 0q 0f 0s], Gorilla 2.2 [0c 0q 9f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (44)

delta byte array 1.9 [0c 0q 0f 0s], T64 1.9 [0c 0q 0f 0s], Run-end encoding 1.8 [0c 0q 0f 0s], group varint 1.8 [0c 0q 0f 0s], Delta-length byte array 1.8 [0c 0q 0f 0s], Delta-of-delta encoding 1.6 [0c 0q 0f 0s], RLE/bit-packing hybrid 1.6 [0c 0q 0f 0s], Simple-8b 1.6 [0c 0q 0f 0s], Simple-9 1.6 [0c 0q 0f 0s], PForDelta 1.5 [0c 0q 0f 0s], Rice coding 1.4 [0c 0q 0f 0s], delta binary packed 1.4 [0c 0q 0f 0s], front coding 1.3 [0c 0q 0f 0s], Bitshuffle 1.3 [0c 0q 2f 0s], Stream VByte 1.3 [0c 0q 6f 0s], Masked VByte 1.2 [0c 0q 0f 0s], FPC 1.2 [0c 0q 0f 0s], Elias-Fano 1.1 [0c 0q 0f 0s], ALP-RD 1.1 [0c 0q 0f 0s], FastPFOR 1.1 [0c 0q 2f 980s], Elf 1.1 [0c 0q 0f 0s], double delta encoding 1.1 [0c 0q 0f 0s], TSXor 1.0 [0c 0q 0f 0s], Simple16 1.0 [0c 0q 0f 0s], frame of reference 1.0 [0c 0q 0f 0s], OptPFD 1.0 [0c 0q 0f 0s], BitWeaving 1.0 [0c 0q 0f 0s], ORC RLE v1 1.0 [0c 0q 0f 0s], ORC RLE v2 1.0 [0c 0q 0f 0s], Patas 0.8 [0c 0q 0f 0s], SIMD-BP128 0.8 [0c 0q 0f 0s], Chimp128 0.8 [0c 0q 0f 0s], Chimp 0.8 [0c 0q 0f 0s], patched frame of reference 0.7 [0c 0q 0f 0s], Byte stream split 0.7 [0c 0q 0f 0s], ALP 0.7 [0c 0q 0f 0s], Pco 0.7 [0c 0q 0f 0s], pseudodecimal encoding 0.7 [0c 0q 0f 0s], NewPFD 0.6 [0c 0q 0f 0s], FFOR 0.6 [0c 0q 0f 0s], FastLanes 0.5 [0c 0q 0f 0s], FSST 0.5 [0c 0q 0f 0s], Sprintz 0.4 [0c 0q 0f 0s], Varint-SU 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
