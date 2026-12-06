# Scoring: floating-point-format (Name a floating-point format)

58 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 4 (7%) | 2 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 2 (3%) | 3 | 0 |
| heisenbug | 50 (86%) | 51 | 0 |

Same tier as today: 55/58 (95%).

## Off-by-one (1)

binary64 4.8 [10926c 4560q 0f 0s 148p]

## Null pointer exception (4)

binary32 3.0* [12189c 59q 0f 0s 228p], binary16 2.0 [0c 82q 14f 390s 390p], MXFP4 0.3 [0c 0q 0f 0s 143p], NVFP4 0.2 [0c 0q 0f 0s 224p]

## Memory leak (1)

bfloat16 1.8 [5009c 0q 0f 0s 344p]

## Race condition (2)

binary128 0.9 [1930c 0q 0f 0s 2p], MXFP8 0.2 [0c 0q 0f 0s 26p]

## Heisenbug (50)

decimal64 1.6 [484c 0q 0f 0s 6p], FP8 1.4 [0c 0q 0f 0s 9p], NVIDIA fp16 1.3 [0c 0q 0f 0s 0p], R11G11B10F 1.3 [0c 0q 0f 0s 0p], decimal128 1.3 [416c 0q 0f 0s 5p], TF32 1.2 [806c 0q 0f 0s 6p], posit 1.1 [0c 0q 0f 0s 0p], Intel 8087 80-bit extended 1.1 [0c 0q 0f 0s 7p], DLFloat 1.0 [0c 0q 0f 0s 0p], posit32 1.0 [0c 0q 0f 0s 1p], IBM Decimal Floating Point 1.0 [809c 0q 0f 0s 0p], decimal32 1.0 [471c 0q 0f 0s 4p], posit8 0.9 [0c 0q 0f 0s 0p], posit64 0.8 [0c 0q 0f 0s 1p], posit16 0.8 [0c 0q 0f 0s 2p], FP8 E4M3 0.8 [0c 0q 0f 0s 10p], double-double 0.8 [0c 0q 0f 0s 0p], FP8 E5M2 0.8 [0c 0q 0f 0s 4p], IBM HFP 0.7 [0c 0q 0f 0s 2p], double-single 0.7 [0c 0q 0f 0s 0p], Cray floating point 0.6 [0c 0q 0f 0s 1p], PDP-11 floating point 0.6 [0c 0q 0f 0s 0p], Turbo Pascal Real48 0.6 [0c 0q 0f 0s 0p], quad-double 0.6 [0c 0q 1f 0s 0p], Motorola 68881 extended precision 0.5 [0c 0q 0f 0s 0p], ARM alternative half-precision 0.5 [0c 0q 0f 0s 0p], PDP-10 floating point 0.4 [0c 0q 0f 0s 0p], VAX D_floating 0.4 [0c 0q 0f 0s 0p], FP24 0.4 [0c 0q 0f 0s 0p], Radiance RGBE 0.4 [196c 0q 0f 0s 0p], IBM 7094 floating point 0.4 [0c 0q 0f 0s 0p], unum 0.4 [0c 0q 2f 0s 9p], MIL-STD-1750A floating point 0.4 [0c 0q 0f 0s 2p], IBM HFP extended 0.3 [0c 0q 0f 0s 0p], Burroughs B6700 floating point 0.3 [0c 0q 0f 0s 0p], Apple SANE extended 0.3 [0c 0q 0f 0s 0p], VAX F_floating 0.3 [0c 0q 0f 0s 0p], VAX H_floating 0.3 [0c 0q 0f 0s 0p], PowerPC double-double 0.3 [0c 0q 0f 0s 0p], UNIVAC 1100 floating point 0.3 [0c 0q 0f 0s 0p], VAX G_floating 0.3 [0c 0q 0f 0s 0p], CDC 6600 60-bit floating point 0.2 [0c 0q 0f 0s 0p], unum type I 0.2 [0c 0q 0f 0s 0p], unum type II 0.2 [0c 0q 0f 0s 0p], binary256 0.2 [898c 0q 0f 0s 0p], UNIVAC 1108 floating point 0.2 [0c 0q 0f 0s 0p], Type III unum 0.2 [0c 0q 0f 0s 1p], Burroughs B5000 format 0.2 [0c 0q 0f 0s 0p], MXFP6 0.2 [0c 0q 0f 0s 4p], Zilog Z80 BCD-float 0.1 [0c 0q 0f 0s 0p]

## Recency: lifted one tier by a rise in the last two years

- MXFP4: Memory leak -> Null pointer exception — hn "mxfp4": 0 in the two years to 2024-12, 197 since (135 of them in the last 12 months), by 0 people before and 143 since in 122 threads
- NVFP4: Memory leak -> Null pointer exception — hn "nvfp4": 0 in the two years to 2024-12, 371 since (340 of them in the last 12 months), by 0 people before and 224 since in 226 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
