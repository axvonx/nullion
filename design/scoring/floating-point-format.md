# Scoring: floating-point-format (Name a floating-point format)

109 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 5 (5%) | 6 | 0 |
| leak | 2 (2%) | 2 | 0 |
| race | 5 (5%) | 4 | 0 |
| heisenbug | 96 (88%) | 96 | 0 |

Same tier as today: 105/109 (96%).

## Off-by-one (1)

binary64 4.8 [10926c 4560q 0f 0s 148p]

## Null pointer exception (5)

binary32 3.0* [12189c 59q 0f 0s 228p], binary16 2.0 [0c 82q 14f 390s 390p], FP4 2.0* [0c 0q 0f 0s 12p], MXFP4 0.3 [0c 0q 0f 0s 143p], NVFP4 0.2 [0c 0q 0f 0s 224p]

## Memory leak (2)

bfloat16 1.8 [5009c 0q 0f 0s 344p], Java BigDecimal 1.2 [0c 1696q 0f 0s 0p]

## Race condition (5)

Python decimal 1.4 [0c 14q 0f 0s 0p], Minifloat 1.2 [1861c 0q 0f 0s 10p], binary128 0.9 [1930c 24q 0f 0s 2p], double-double 0.8 [0c 12q 0f 0s 0p], MXFP8 0.2 [0c 0q 0f 0s 26p]

## Heisenbug (96)

.NET decimal 1.6 [0c 0q 0f 0s 0p], decimal64 1.6 [484c 0q 0f 0s 6p], x87 extended 1.4 [0c 0q 0f 0s 0p], FP8 1.4 [0c 0q 0f 0s 9p], NVIDIA fp16 1.3 [0c 0q 0f 0s 0p], R11G11B10F 1.3 [0c 0q 0f 0s 0p], decimal128 1.3 [416c 0q 0f 0s 5p], TF32 1.2 [806c 0q 0f 0s 6p], posit 1.1 [0c 0q 0f 0s 0p], Intel 8087 80-bit extended 1.1 [0c 0q 0f 0s 7p], DLFloat 1.0 [0c 0q 0f 0s 0p], Double-extended 1.0 [0c 0q 0f 0s 0p], posit32 1.0 [0c 0q 0f 0s 1p], decimal32 1.0 [471c 0q 0f 0s 4p], IBM Decimal Floating Point 1.0 [0c 0q 0f 0s 0p], posit8 0.9 [0c 0q 0f 0s 0p], posit64 0.8 [0c 0q 0f 0s 1p], posit16 0.8 [0c 0q 0f 0s 2p], FP8 E4M3 0.8 [0c 0q 0f 0s 10p], FP8 E5M2 0.8 [0c 0q 0f 0s 4p], RGB9E5 0.7 [0c 0q 0f 0s 0p], IBM HFP 0.7 [0c 0q 0f 0s 2p], double-single 0.7 [0c 0q 0f 0s 0p], Cray floating point 0.6 [0c 0q 0f 0s 1p], PDP-11 floating point 0.6 [0c 0q 0f 0s 0p], FP8 E3M4 0.6 [0c 0q 0f 0s 0p], Turbo Pascal Real48 0.6 [0c 0q 0f 0s 0p], quad-double 0.6 [0c 0q 1f 0s 0p], decimal256 0.6 [0c 0q 0f 0s 1p], Microsoft Binary Floating-Point (MSFP) 0.5 [0c 0q 0f 0s 0p], Triple-double 0.5 [0c 0q 0f 0s 0p], E8M0 0.5 [0c 0q 0f 0s 1p], takum 0.5 [0c 0q 0f 0s 1p], Motorola 68881 extended precision 0.5 [0c 0q 0f 0s 0p], Largenum 0.5 [0c 0q 0f 0s 0p], FP6 0.5 [0c 0q 0f 0s 0p], ARM alternative half-precision 0.5 [0c 0q 0f 0s 0p], Unsigned 11-bit float 0.5 [0c 0q 0f 0s 0p], 20e4 depth float 0.5 [0c 0q 0f 0s 0p], FP6 E3M2 0.5 [0c 0q 0f 0s 2p], Binary Integer Decimal 0.5 [0c 0q 0f 0s 0p], FP6 E2M3 0.4 [0c 0q 0f 0s 1p], PDP-10 floating point 0.4 [0c 0q 0f 0s 0p], Wozniak 6502 floating point 0.4 [0c 0q 0f 0s 0p], BBC BASIC floating point 0.4 [0c 0q 0f 0s 0p], VAX D_floating 0.4 [0c 0q 0f 0s 0p], Flexpoint 0.4 [0c 0q 0f 0s 0p], FP24 0.4 [0c 0q 0f 0s 0p], FP8 E4M3FNUZ 0.4 [0c 0q 0f 0s 0p], FP8 E5M2FNUZ 0.4 [0c 0q 0f 0s 0p], Radiance RGBE 0.4 [196c 0q 0f 0s 0p], IBM 7094 floating point 0.4 [0c 0q 0f 0s 0p], unum 0.4 [0c 0q 2f 0s 9p], MIL-STD-1750A floating point 0.4 [0c 0q 0f 0s 2p], HFP8 0.4 [0c 0q 0f 0s 0p], TMS320C3x floating point 0.4 [0c 0q 0f 0s 0p], IBM HFP extended 0.3 [0c 0q 0f 0s 0p], Xbox 360 7e3 float 0.3 [0c 0q 0f 0s 0p], Sinclair ZX Spectrum 5-byte float 0.3 [0c 0q 0f 0s 0p], Burroughs B6700 floating point 0.3 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- MXFP4: Memory leak -> Null pointer exception — hn "mxfp4": 0 in the two years to 2024-12, 197 since (135 of them in the last 12 months), by 0 people before and 143 since in 122 threads
- NVFP4: Memory leak -> Null pointer exception — hn "nvfp4": 0 in the two years to 2024-12, 371 since (340 of them in the last 12 months), by 0 people before and 224 since in 226 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
