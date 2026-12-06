# Scoring: multiplication-algorithm (Name a multiplication algorithm)

59 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 4 (7%) | 4 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 4 (7%) | 4 | 0 |
| heisenbug | 50 (85%) | 50 | 0 |

Same tier as today: 59/59 (100%).

## Off-by-one (1)

long multiplication 5.3 [0c 0q 1f 0s 0p]

## Null pointer exception (4)

Shift-and-add multiplication 3.1 [0c 0q 0f 0s 0p], Karatsuba 2.6 [5869c 93q 0f 0s 36p], Booth's algorithm 2.4 [0c 0q 0f 0s 0p], Russian peasant multiplication 2.2 [0c 0q 0f 0s 2p]

## Memory leak (0)



## Race condition (4)

FOIL method 1.8 [1909c 0q 0f 0s 0p], Schönhage–Strassen algorithm 1.2 [2986c 0q 0f 0s 4p], Montgomery multiplication 0.9 [0c 15q 0f 0s 2p], Napier's bones 0.8 [3127c 0q 0f 0s 3p]

## Heisenbug (50)

FFT-based multiplication 1.9 [0c 0q 0f 0s 1p], Array multiplier 1.8 [0c 0q 0f 0s 0p], Sequential shift-add multiplier 1.8 [0c 0q 0f 0s 0p], Ancient Egyptian multiplication 1.8 [0c 0q 0f 0s 0p], Lattice multiplication 1.7 [0c 0q 0f 0s 1p], Iterative logarithmic multiplier 1.5 [0c 0q 0f 0s 0p], Vedic multiplication 1.4 [0c 0q 0f 0s 0p], Carry-save multiplier 1.3 [0c 0q 0f 0s 0p], Wallace tree 1.3 [1132c 0q 0f 0s 1p], Chinese finger multiplication 1.3 [0c 0q 0f 0s 0p], Bit-serial multiplier 1.3 [0c 0q 0f 0s 0p], Modified Booth encoding 1.2 [0c 0q 0f 0s 0p], Toom–Cook multiplication 1.2 [0c 0q 0f 0s 0p], Number-theoretic transform multiplication 1.1 [0c 0q 0f 0s 0p], Ethiopian multiplication 1.0 [0c 0q 0f 0s 0p], Systolic array multiplier 1.0 [0c 0q 0f 0s 0p], Radix-8 Booth encoding 0.9 [0c 0q 0f 0s 1p], Baugh–Wooley 0.8 [0c 0q 0f 0s 0p], Booth-encoded array multiplier 0.8 [0c 0q 0f 0s 0p], Dadda multiplier 0.8 [795c 0q 0f 0s 3p], Toom-4 0.7 [0c 0q 0f 0s 0p], CORDIC-based multiplication 0.7 [0c 0q 0f 0s 0p], Truncated FFT multiplication 0.7 [0c 0q 0f 0s 0p], Comba multiplication 0.7 [0c 0q 0f 0s 0p], Pezaris array multiplier 0.7 [0c 0q 0f 0s 0p], Chinese-remainder-theorem multiplication 0.6 [0c 0q 0f 0s 0p], Quarter-square multiplication 0.6 [0c 0q 0f 0s 0p], Booth-encoded Wallace tree 0.6 [0c 0q 0f 0s 1p], Winograd polynomial multiplication 0.6 [0c 0q 0f 0s 1p], Montgomery reduction 0.6 [0c 0q 0f 0s 2p], RNS multiplication 0.6 [537c 0q 0f 0s 0p], Winograd's inner-product trick 0.5 [0c 0q 0f 0s 1p], Canonical signed digit multiplication 0.5 [0c 0q 0f 0s 0p], Nussbaumer multiplication 0.5 [0c 0q 0f 0s 0p], Kronecker substitution 0.5 [224c 0q 0f 0s 0p], Modified Baugh–Wooley 0.5 [0c 0q 0f 0s 0p], 4:2 compressor tree multiplier 0.4 [0c 0q 0f 0s 0p], Toom-2.5 0.4 [0c 0q 0f 0s 0p], Plantard multiplication 0.4 [0c 0q 0f 0s 0p], Mastrovito multiplier 0.4 [0c 0q 0f 0s 0p], Shoup multiplication 0.4 [0c 0q 0f 0s 0p], Karatsuba over GF(2^m) 0.3 [0c 0q 0f 0s 0p], Interleaved modular multiplication 0.3 [0c 0q 0f 0s 0p], Barrett reduction 0.3 [575c 0q 0f 0s 3p], Mitchell's logarithmic multiplier 0.3 [0c 0q 0f 0s 0p], Brickell's modular multiplication 0.3 [0c 0q 0f 0s 0p], Fürer's algorithm 0.3 [0c 0q 0f 0s 0p], Massey–Omura multiplier 0.3 [0c 0q 0f 0s 0p], Covanov–Thomé algorithm 0.2 [0c 0q 0f 0s 0p], Crandall's Mersenne-prime multiplication 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
