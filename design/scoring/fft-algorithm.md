# Scoring: fft-algorithm (Name an FFT algorithm)

55 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 1 (2%) | 1 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 51 (93%) | 51 | 0 |

Same tier as today: 55/55 (100%).

## Off-by-one (2)

Cooley-Tukey 4.2 [4185c 0q 0f 0s 11p], decimation-in-time FFT 2.6 [0c 0q 0f 0s 0p]

## Null pointer exception (1)

FFTW 2.6 [697c 905q 54f 0s 20p]

## Memory leak (0)



## Race condition (1)

Goertzel algorithm 1.2 [1886c 28q 0f 0s 23p]

## Heisenbug (51)

radix-4 FFT 1.9 [0c 0q 0f 0s 0p], decimation-in-frequency FFT 1.9 [0c 0q 0f 0s 0p], real FFT 1.6 [0c 0q 0f 0s 0p], mixed-radix FFT 1.5 [0c 0q 0f 0s 0p], split-radix FFT 1.4 [0c 0q 0f 0s 0p], radix-2^2 FFT 1.2 [0c 0q 0f 0s 0p], number-theoretic transform 1.2 [0c 0q 0f 0s 0p], Singleton FFT 1.2 [0c 0q 0f 0s 0p], Winograd FFT 1.1 [0c 0q 0f 0s 0p], radix-8 FFT 1.1 [0c 0q 0f 0s 0p], Bluestein's algorithm 1.1 [0c 0q 0f 0s 0p], radix-3 FFT 1.0 [0c 0q 0f 0s 0p], Schönhage-Strassen 1.0 [0c 0q 0f 0s 4p], Good-Thomas algorithm 1.0 [313c 0q 0f 0s 3p], radix-16 FFT 1.0 [0c 0q 0f 0s 3p], Schönhage-Strassen transform 0.9 [0c 0q 0f 0s 4p], Rader's algorithm 0.9 [307c 0q 2f 0s 0p], sliding DFT 0.9 [223c 0q 0f 0s 0p], radix-5 FFT 0.9 [0c 0q 0f 0s 0p], Pease FFT 0.8 [0c 0q 0f 0s 0p], vector-radix FFT 0.8 [36c 0q 0f 0s 0p], pruned FFT 0.8 [0c 0q 0f 0s 0p], chirp transform algorithm 0.8 [0c 0q 0f 0s 0p], Stockham autosort FFT 0.7 [0c 0q 0f 0s 0p], Good-Thomas index map 0.6 [0c 0q 0f 0s 3p], Kolba-Parks FFT 0.6 [0c 0q 0f 0s 0p], modified split-radix FFT 0.6 [0c 0q 0f 0s 0p], Johnson-Burrus FFT 0.6 [0c 0q 0f 0s 0p], Rader-Brenner algorithm 0.6 [0c 0q 0f 0s 0p], real-FFT packing trick 0.6 [0c 0q 0f 0s 0p], FFTW codelets 0.5 [0c 0q 0f 0s 0p], Fermat number transform 0.5 [0c 0q 0f 0s 0p], Gentleman-Sande FFT 0.5 [0c 0q 0f 0s 0p], Mersenne number transform 0.5 [0c 0q 0f 0s 0p], Bailey's FFT algorithm 0.5 [99c 0q 0f 0s 0p], Nussbaumer's transform 0.5 [0c 0q 0f 0s 0p], radix-7 FFT 0.5 [0c 0q 0f 0s 0p], Temperton FFT 0.5 [0c 0q 0f 0s 0p], Yavne's algorithm 0.5 [0c 0q 0f 0s 0p], radix-4 Stockham FFT 0.5 [0c 0q 0f 0s 0p], Korn-Lambiotte FFT 0.4 [0c 0q 0f 0s 0p], six-step FFT 0.4 [0c 0q 0f 0s 0p], Sorensen real-valued FFT 0.4 [0c 0q 0f 0s 0p], Bruun's FFT algorithm 0.4 [39c 0q 0f 0s 0p], conjugate-pair split-radix FFT 0.3 [0c 0q 0f 0s 0p], Pollard's finite-field FFT 0.3 [0c 0q 0f 0s 0p], cyclotomic fast Fourier transform 0.3 [94c 0q 0f 0s 0p], Duhamel-Hollmann algorithm 0.2 [0c 0q 0f 0s 0p], Glassman FFT 0.2 [0c 0q 0f 0s 0p], Nussbaumer-Quandalle polynomial transform 0.2 [0c 0q 0f 0s 0p], irrational base discrete weighted transform 0.1 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
