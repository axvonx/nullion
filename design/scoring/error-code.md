# Scoring: error-code (Name an error-detecting or error-correcting code)

178 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 17 (10%) | 17 | 0 |
| leak | 3 (2%) | 2 | 0 |
| race | 3 (2%) | 3 | 0 |
| heisenbug | 154 (87%) | 155 | 0 |

Same tier as today: 177/178 (99%).

## Off-by-one (1)

parity bit 5.0 [0c 0q 1f 0s 0p]

## Null pointer exception (17)

cyclic redundancy check 4.3 [0c 0q 1f 0s 0p], cksum 4.2 [318c 0q 0f 0s 11p], CRC-32 3.8 [0c 589q 0f 0s 82p], Hamming code 3.7 [0c 98q 0f 0s 7p], CRC-16 3.2 [0c 328q 0f 0s 6p], Internet checksum 3.1 [1067c 0q 0f 0s 1p], Even-weight code 3.0* [13c 0q 0f 0s 0p], ISBN check digit 3.0 [0c 0q 0f 0s 0p], Luhn algorithm 2.8 [10005c 212q 1f 0s 31p], Reed–Solomon error correction 2.7 [0c 109q 2f 0s 73p], Repetition code 2.6 [262c 0q 0f 0s 0p], CRC-8 2.5 [0c 15q 0f 0s 3p], UPC check digit 2.5 [0c 0q 0f 0s 0p], CRC-64 2.2 [0c 21q 0f 0s 1p], CRC-16-CCITT 2.2 [0c 0q 0f 0s 1p], CRC-16/XMODEM 2.1 [0c 0q 0f 0s 1p], modulus 11 2.0 [0c 0q 0f 0s 0p]

## Memory leak (3)

Adler-32 1.9 [672c 39q 0f 0s 2p], X-Code 1.0* [0c 159991q 1f 0s 0p], bivariate bicycle code 0.1 [0c 614q 0f 0s 1p]

## Race condition (3)

low-density parity-check code 1.6 [2612c 0q 1f 0s 21p], BCH code 1.2 [1749c 3q 0f 0s 2p], binary Golay code 1.1 [1515c 0q 0f 0s 3p]

## Heisenbug (154)

CRC-32C 1.9 [0c 0q 17f 0s 10p], CRC-16/MODBUS 1.9 [0c 0q 0f 0s 0p], transverse redundancy check 1.8 [10c 0q 0f 0s 0p], SECDED Hamming 1.8 [0c 0q 0f 0s 7p], CRC-24 1.8 [0c 0q 0f 0s 0p], two-dimensional parity 1.7 [0c 0q 0f 0s 0p], EAN-13 check digit 1.7 [0c 0q 0f 0s 0p], IBAN check digits 1.7 [0c 0q 0f 0s 0p], Cauchy Reed-Solomon code 1.6 [0c 0q 0f 0s 2p], Luhn mod N algorithm 1.5 [271c 0q 0f 0s 0p], CRC-12 1.5 [0c 0q 0f 0s 0p], Cyclic code 1.5 [619c 0q 0f 0s 0p], turbo code 1.4 [0c 0q 9f 0s 3p], SYSV checksum 1.4 [10c 0q 0f 0s 0p], convolutional code 1.4 [1145c 0q 0f 0s 1p], longitudinal redundancy check 1.4 [283c 0q 0f 0s 0p], Linear code 1.4 [981c 0q 0f 0s 0p], polar code 1.3 [1051c 0q 3f 106s 2p], CRC-10 1.3 [0c 0q 0f 0s 0p], CRC-5 1.2 [0c 0q 0f 0s 2p], Fletcher's checksum 1.2 [690c 0q 0f 0s 1p], ISO 7064 MOD 97-10 1.2 [0c 0q 0f 0s 0p], Hsiao code 1.2 [0c 0q 0f 0s 0p], color code 1.2 [697c 0q 0f 0s 0p], LT code 1.2 [243c 0q 0f 0s 1p], ABA routing number check digit 1.2 [0c 0q 0f 0s 0p], BSD checksum 1.1 [63c 0q 0f 0s 0p], VIN check digit 1.1 [0c 0q 0f 0s 1p], sparse graph code 1.1 [24c 0q 0f 0s 0p], CRC-15-CAN 1.1 [0c 0q 0f 0s 0p], Perfect code 1.1 [0c 0q 0f 0s 0p], ISO/IEC 7064 1.0 [225c 0q 0f 0s 1p], CRC-64/XZ 1.0 [0c 0q 0f 0s 0p], residue code 1.0 [0c 0q 0f 0s 0p], Two-out-of-five code 1.0 [380c 0q 0f 0s 0p], EVENODD 1.0 [0c 0q 0f 0s 0p], Chipkill 1.0 [158c 0q 0f 0s 1p], Online codes 1.0 [0c 0q 0f 0s 0p], ISSN check digit 0.9 [0c 0q 0f 0s 0p], oFEC 0.9 [0c 0q 0f 0s 0p], Concatenated code 0.9 [161c 0q 0f 0s 0p], fountain code 0.9 [579c 0q 0f 0s 12p], Raptor code 0.9 [394c 0q 0f 0s 4p], Berger code 0.9 [69c 0q 0f 0s 0p], CRC-16/DNP 0.9 [0c 0q 0f 0s 0p], CRC-8/MAXIM-DOW 0.9 [0c 0q 0f 0s 0p], low-density generator-matrix code 0.9 [0c 0q 0f 0s 0p], Hadamard code 0.8 [695c 0q 0f 0s 1p], multidimensional parity-check code 0.8 [49c 0q 0f 0s 0p], trellis-coded modulation 0.8 [0c 0q 0f 0s 2p], interleaved Reed-Solomon code 0.8 [0c 0q 0f 0s 0p], ISIN check digit 0.8 [0c 0q 0f 0s 0p], Verhoeff algorithm 0.8 [845c 0q 0f 0s 2p], CRC-8/AUTOSAR 0.8 [0c 0q 0f 0s 0p], CRC-32Q 0.8 [0c 0q 0f 0s 0p], Reed–Muller code 0.8 [882c 0q 2f 0s 0p], turbo product code 0.8 [0c 0q 0f 0s 0p], ISO 7064 MOD 11-2 0.8 [0c 0q 0f 0s 0p], constant-weight code 0.8 [163c 0q 0f 0s 0p], m-of-n code 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
