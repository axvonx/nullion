# Scoring: multiplication-algorithm (Name a multiplication algorithm)

59 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 4 (7%) | 5 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 6 (10%) | 6 | 0 |
| heisenbug | 47 (80%) | 46 | 0 |

Same tier as today: 58/59 (98%).

## Off-by-one (1)

long multiplication 5.3 [0c 0q 1f 0s]

## Null pointer exception (4)

Shift-and-add multiplication 3.1 [0c 0q 0f 0s], Karatsuba 2.6 [5869c 93q 0f 0s], Booth's algorithm 2.4 [0c 0q 0f 0s], Russian peasant multiplication 2.2 [0c 0q 0f 0s]

## Memory leak (1)

Chinese-remainder-theorem multiplication 0.6 [10865c 0q 0f 0s]

## Race condition (6)

FOIL method 1.8 [1909c 0q 0f 0s], Schönhage–Strassen algorithm 1.2 [2986c 0q 0f 0s], Systolic array multiplier 1.0 [2739c 0q 0f 0s], Montgomery multiplication 0.9 [0c 15q 0f 0s], Napier's bones 0.8 [3127c 0q 0f 0s], CORDIC-based multiplication 0.7 [4432c 0q 0f 0s]

## Heisenbug (47)

FFT-based multiplication 1.9 [0c 0q 0f 0s], Array multiplier 1.8 [0c 0q 0f 0s], Sequential shift-add multiplier 1.8 [0c 0q 0f 0s], Ancient Egyptian multiplication 1.8 [0c 0q 0f 0s], Lattice multiplication 1.7 [0c 0q 0f 0s], Iterative logarithmic multiplier 1.5 [0c 0q 0f 0s], Vedic multiplication 1.4 [0c 0q 0f 0s], Carry-save multiplier 1.3 [0c 0q 0f 0s], Wallace tree 1.3 [1132c 0q 0f 0s], Chinese finger multiplication 1.3 [0c 0q 0f 0s], Bit-serial multiplier 1.3 [0c 0q 0f 0s], Modified Booth encoding 1.2 [0c 0q 0f 0s], Toom–Cook multiplication 1.2 [0c 0q 0f 0s], Number-theoretic transform multiplication 1.1 [0c 0q 0f 0s], Ethiopian multiplication 1.0 [0c 0q 0f 0s], Radix-8 Booth encoding 0.9 [0c 0q 0f 0s], Baugh–Wooley 0.8 [0c 0q 0f 0s], Booth-encoded array multiplier 0.8 [0c 0q 0f 0s], Dadda multiplier 0.8 [795c 0q 0f 0s], Toom-4 0.7 [0c 0q 0f 0s], Truncated FFT multiplication 0.7 [0c 0q 0f 0s], Comba multiplication 0.7 [0c 0q 0f 0s], Pezaris array multiplier 0.7 [0c 0q 0f 0s], Quarter-square multiplication 0.6 [0c 0q 0f 0s], Booth-encoded Wallace tree 0.6 [0c 0q 0f 0s], Winograd polynomial multiplication 0.6 [0c 0q 0f 0s], Montgomery reduction 0.6 [0c 0q 0f 0s], RNS multiplication 0.6 [537c 0q 0f 0s], Winograd's inner-product trick 0.5 [0c 0q 0f 0s], Canonical signed digit multiplication 0.5 [0c 0q 0f 0s], Nussbaumer multiplication 0.5 [0c 0q 0f 0s], Kronecker substitution 0.5 [224c 0q 0f 0s], Modified Baugh–Wooley 0.5 [0c 0q 0f 0s], 4:2 compressor tree multiplier 0.4 [0c 0q 0f 0s], Toom-2.5 0.4 [0c 0q 0f 0s], Plantard multiplication 0.4 [0c 0q 0f 0s], Mastrovito multiplier 0.4 [0c 0q 0f 0s], Shoup multiplication 0.4 [0c 0q 0f 0s], Karatsuba over GF(2^m) 0.3 [0c 0q 0f 0s], Interleaved modular multiplication 0.3 [0c 0q 0f 0s], Barrett reduction 0.3 [575c 0q 0f 0s], Mitchell's logarithmic multiplier 0.3 [0c 0q 0f 0s], Brickell's modular multiplication 0.3 [0c 0q 0f 0s], Fürer's algorithm 0.3 [0c 0q 0f 0s], Massey–Omura multiplier 0.3 [0c 0q 0f 0s], Covanov–Thomé algorithm 0.2 [0c 0q 0f 0s], Crandall's Mersenne-prime multiplication 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
