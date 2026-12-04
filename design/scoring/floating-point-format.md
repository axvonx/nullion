# Scoring: floating-point-format (Name a floating-point format)

58 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 2 (3%) | 2 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 3 (5%) | 3 | 0 |
| heisenbug | 51 (88%) | 51 | 0 |

Same tier as today: 58/58 (100%).

## Off-by-one (1)

binary64 4.8 [10926c 4560q 0f 0s]

## Null pointer exception (2)

binary32 3.0* [12189c 59q 0f 0s], binary16 2.0 [0c 82q 14f 390s]

## Memory leak (1)

bfloat16 1.8 [5009c 0q 0f 0s]

## Race condition (3)

binary128 0.9 [1930c 0q 0f 0s], MXFP4 0.3 [0c 0q 0f 0s], NVFP4 0.2 [0c 0q 0f 0s]

## Heisenbug (51)

decimal64 1.6 [484c 0q 0f 0s], FP8 1.4 [0c 0q 0f 0s], NVIDIA fp16 1.3 [0c 0q 0f 0s], R11G11B10F 1.3 [0c 0q 0f 0s], decimal128 1.3 [416c 0q 0f 0s], TF32 1.2 [806c 0q 0f 0s], posit 1.1 [0c 0q 0f 0s], Intel 8087 80-bit extended 1.1 [0c 0q 0f 0s], posit32 1.0 [0c 0q 0f 0s], IBM Decimal Floating Point 1.0 [809c 0q 0f 0s], decimal32 1.0 [471c 0q 0f 0s], posit8 0.9 [0c 0q 0f 0s], posit64 0.8 [0c 0q 0f 0s], posit16 0.8 [0c 0q 0f 0s], FP8 E4M3 0.8 [0c 0q 0f 0s], double-double 0.8 [0c 0q 0f 0s], FP8 E5M2 0.8 [0c 0q 0f 0s], IBM HFP 0.7 [0c 0q 0f 0s], double-single 0.7 [0c 0q 0f 0s], Cray floating point 0.6 [0c 0q 0f 0s], PDP-11 floating point 0.6 [0c 0q 0f 0s], Turbo Pascal Real48 0.6 [0c 0q 0f 0s], quad-double 0.6 [0c 0q 1f 0s], Motorola 68881 extended precision 0.5 [0c 0q 0f 0s], ARM alternative half-precision 0.5 [0c 0q 0f 0s], PDP-10 floating point 0.4 [0c 0q 0f 0s], Microsoft Binary Format 0.4 [334c 0q 0f 0s], VAX D_floating 0.4 [0c 0q 0f 0s], FP24 0.4 [0c 0q 0f 0s], Radiance RGBE 0.4 [196c 0q 0f 0s], IBM 7094 floating point 0.4 [0c 0q 0f 0s], unum 0.4 [0c 0q 2f 0s], MIL-STD-1750A floating point 0.4 [0c 0q 0f 0s], IBM HFP extended 0.3 [0c 0q 0f 0s], Burroughs B6700 floating point 0.3 [0c 0q 0f 0s], Apple SANE extended 0.3 [0c 0q 0f 0s], VAX F_floating 0.3 [0c 0q 0f 0s], VAX H_floating 0.3 [0c 0q 0f 0s], PowerPC double-double 0.3 [0c 0q 0f 0s], UNIVAC 1100 floating point 0.3 [0c 0q 0f 0s], VAX G_floating 0.3 [0c 0q 0f 0s], CDC 6600 60-bit floating point 0.2 [0c 0q 0f 0s], MXFP8 0.2 [0c 0q 0f 0s], Unum type I 0.2 [0c 0q 0f 0s], Unum type II 0.2 [0c 0q 0f 0s], binary256 0.2 [898c 0q 0f 0s], UNIVAC 1108 floating point 0.2 [0c 0q 0f 0s], Type III unum 0.2 [0c 0q 0f 0s], Burroughs B5000 format 0.2 [0c 0q 0f 0s], MXFP6 0.2 [0c 0q 0f 0s], Zilog Z80 BCD-float 0.1 [0c 0q 0f 0s]

## Recency: lifted one tier by a rise in the last two years

- MXFP4: Heisenbug -> Race condition — hn "mxfp4": 0 in the two years to 2024-12, 197 since (135 of them in the last 12 months), by 0 people before and 142 since in 122 threads
- NVFP4: Heisenbug -> Race condition — hn "nvfp4": 0 in the two years to 2024-12, 365 since (334 of them in the last 12 months), by 0 people before and 223 since in 223 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
