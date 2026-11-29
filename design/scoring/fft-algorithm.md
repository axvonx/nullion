# Scoring: fft-algorithm (Name an FFT algorithm)

56 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 1 (2%) | 2 | 0 |
| leak | 1 (2%) | 1 | 0 |
| race | 2 (4%) | 2 | 0 |
| heisenbug | 50 (89%) | 49 | 0 |

Same tier as today: 55/56 (98%).

## Off-by-one (2)

Cooley-Tukey 4.2 [4185c 0q 0f 0s], decimation-in-time FFT 2.6 [0c 0q 0f 0s]

## Null pointer exception (1)

FFTW 2.6 [0c 905q 54f 0s]

## Memory leak (1)

split-radix FFT 1.4 [21525c 0q 0f 0s]

## Race condition (2)

Goertzel algorithm 1.2 [1886c 28q 0f 0s], Schönhage-Strassen transform 0.9 [2986c 0q 0f 0s]

## Heisenbug (50)

radix-4 FFT 1.9 [0c 0q 0f 0s], decimation-in-frequency FFT 1.9 [0c 0q 0f 0s], real FFT 1.6 [0c 0q 0f 0s], mixed-radix FFT 1.5 [0c 0q 0f 0s], radix-2^2 FFT 1.2 [0c 0q 0f 0s], number-theoretic transform 1.2 [0c 0q 0f 0s], Singleton FFT 1.2 [0c 0q 0f 0s], Winograd FFT 1.1 [0c 0q 0f 0s], radix-8 FFT 1.1 [0c 0q 0f 0s], Bluestein's algorithm 1.1 [0c 0q 0f 0s], radix-3 FFT 1.0 [0c 0q 0f 0s], Good-Thomas algorithm 1.0 [313c 0q 0f 0s], radix-16 FFT 1.0 [0c 0q 0f 0s], Rader's algorithm 0.9 [307c 0q 2f 0s], Sliding DFT 0.9 [0c 0q 0f 0s], radix-5 FFT 0.9 [0c 0q 0f 0s], Pease FFT 0.8 [0c 0q 0f 0s], vector-radix FFT 0.8 [0c 0q 0f 0s], pruned FFT 0.8 [0c 0q 0f 0s], chirp transform algorithm 0.8 [0c 0q 0f 0s], Danielson-Lanczos algorithm 0.7 [0c 0q 0f 0s], Stockham autosort FFT 0.7 [0c 0q 0f 0s], Good-Thomas index map 0.6 [0c 0q 0f 0s], Kolba-Parks FFT 0.6 [0c 0q 0f 0s], modified split-radix FFT 0.6 [0c 0q 0f 0s], Johnson-Burrus FFT 0.6 [0c 0q 0f 0s], Rader-Brenner algorithm 0.6 [0c 0q 0f 0s], real-FFT packing trick 0.6 [0c 0q 0f 0s], FFTW codelets 0.5 [0c 0q 0f 0s], Fermat number transform 0.5 [0c 0q 0f 0s], Gentleman-Sande FFT 0.5 [0c 0q 0f 0s], Mersenne number transform 0.5 [0c 0q 0f 0s], Bailey's FFT algorithm 0.5 [0c 0q 0f 0s], Nussbaumer's transform 0.5 [0c 0q 0f 0s], radix-7 FFT 0.5 [0c 0q 0f 0s], Temperton FFT 0.5 [0c 0q 0f 0s], Yavne's algorithm 0.5 [0c 0q 0f 0s], radix-4 Stockham FFT 0.5 [0c 0q 0f 0s], Korn-Lambiotte FFT 0.4 [0c 0q 0f 0s], Bruun's FFT 0.4 [0c 0q 0f 0s], six-step FFT 0.4 [0c 0q 0f 0s], Sorensen real-valued FFT 0.4 [0c 0q 0f 0s], Bruun's FFT algorithm 0.4 [39c 0q 0f 0s], Bailey's FFT 0.4 [0c 0q 0f 0s], conjugate-pair split-radix FFT 0.3 [0c 0q 0f 0s], Pollard's finite-field FFT 0.3 [0c 0q 0f 0s], Duhamel-Hollmann algorithm 0.2 [0c 0q 0f 0s], Glassman FFT 0.2 [0c 0q 0f 0s], Nussbaumer-Quandalle polynomial transform 0.2 [0c 0q 0f 0s], Irrational base discrete weighted transform 0.1 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
