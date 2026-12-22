# Name an FFT algorithm
id: fft-algorithm · domain: data-graphics-algorithms · status: approved
> Any named algorithm for computing the discrete Fourier transform fast, including radix, prime-factor and convolution-based variants.

## Off-by-one
- Cooley-Tukey | Cooley–Tukey FFT algorithm | radix-2 FFT | radix-2 | Cooley-Tukey FFT | Cooley-Tukey algorithm | Radix-2 decimation in time FFT | Radix-2 Decimation in Time FFT Algorithm | Danielson-Lanczos | Danielson | Radix-2 decimation in frequency FFT | Radix-2 Decimation in Frequency FFT Algorithm | Radix-2 DIT | radix-2 DIF | Danielson-Lanczos lemma (auto)
- decimation-in-time FFT | DIT FFT | decimation in time | DIT (auto)

## Works on my machine

## Null pointer exception
- FFTW | Fastest Fourier Transform in the West (auto)
- Row-column FFT (auto)

## Memory leak
- Radix-3 (auto)
- Split-radix | SRFFT (auto)

## Race condition
- Goertzel algorithm | Goertzel filter (auto)
- Sparse FFT | SFFT (auto)
- cache-oblivious FFT | cache-oblivious (auto)
- Sparse Fourier transform (auto)
- Conjugate-pair FFT (auto)
- Extended split-radix FFT (auto)
- Generalized Goertzel algorithm (auto)
- Radix-2^3 (auto)
- Tangent FFT (auto)

## Heisenbug
- Bailey's FFT algorithm | four-step FFT | Bailey's FFT | 4-step FFT (auto)
- sliding DFT | SDFT | sliding discrete Fourier transform (auto)
- decimation-in-frequency FFT | DIF FFT | decimation in frequency | DIF (auto)
- radix-16 FFT | radix-16 (auto)
- Duhamel-Hollmann algorithm (auto)
- Gentleman-Sande FFT | Gentleman-Sande (auto)
- Rader-Brenner algorithm | Rader-Brenner FFT (auto)
- radix-5 FFT | radix-5 (auto)
- radix-7 FFT | radix-7 (auto)
- Good-Thomas index map (auto)
- conjugate-pair split-radix FFT | CPSR FFT | CPSR (auto)
- modified split-radix FFT (auto)
- Glassman FFT (auto)
- Kolba-Parks FFT (auto)
- Johnson-Burrus FFT (auto)
- Nussbaumer-Quandalle polynomial transform (auto)
- FFTW codelets (auto)
- Pollard's finite-field FFT (auto)
- Bluestein's algorithm | Bluestein FFT | chirp z-transform | Bluestein | Bluestein's FFT | CZT | Chirp-z algorithm | Rabiner-Schafer-Rader chirp z-transform (auto)
- Rader's algorithm | Rader's FFT algorithm | Rader (auto)
- Stockham autosort FFT | Stockham algorithm | Stockham FFT | Stockham autosort (auto)
- radix-4 FFT | radix-4 (auto)
- mixed-radix FFT | mixed radix (auto)
- Pease FFT | Pease (auto)
- Bruun's FFT algorithm | Bruun's FFT | Bruun (auto)
- vector-radix FFT | Vector-radix FFT algorithm (auto)
- number-theoretic transform | NTT (auto)
- Nussbaumer's transform | Nussbaumer polynomial transform (auto)
- six-step FFT (auto)
- Fermat number transform | FNT (auto)
- Mersenne number transform | MNT (auto)
- radix-8 FFT | radix-8 (auto)
- real FFT | RFFT (auto)
- radix-3 FFT (auto)
- Yavne's algorithm (auto)
- pruned FFT (auto)
- real-FFT packing trick (auto)
- Korn-Lambiotte FFT (auto)
- Singleton FFT | Singleton mixed-radix FFT (auto)
- Temperton FFT | Temperton self-sorting FFT (auto)
- Sorensen real-valued FFT | Sorensen real FFT (auto)
- radix-2^2 FFT | radix-2² (auto)
- chirp transform algorithm (auto)
- radix-4 Stockham FFT (auto)
- Good-Thomas algorithm | Prime-factor FFT algorithm | prime-factor FFT | Good-Thomas | Good-Thomas FFT | prime-factor algorithm | PFA | Burrus-Eschenbacher in-place in-order PFA (auto)
- Winograd FFT | Winograd | Winograd Fourier transform algorithm | WFTA | Rader-Winograd | Winograd large-n algorithm | Winograd small-n modules (auto)
- Schönhage-Strassen | SSA | Schönhage-Strassen multiplication | Schoenhage Strassen | Schoenhage-Strassen algorithm (auto)
- split-radix FFT | Split-radix FFT algorithm (auto)
- Schönhage-Strassen transform | Schonhage-Strassen FFT (auto)
- cyclotomic fast Fourier transform | cyclotomic FFT (auto)
- irrational base discrete weighted transform | IBDWT (auto)
  note: Crandall and Fagin's 1994 IBDWT does multiplication modulo a Mersenne number without zero-padding, and it is the FFT at the heart of GIMPS's Prime95, which has found every record Mersenne prime since 1996.
- Bruun's algorithm | Bruun FFT (auto)
- Hexagonal fast Fourier transform | Hexagonal FFT (auto)

## Bit Flip
- Danielson-Lanczos algorithm | Danielson-Lanczos FFT
  note: Danielson and Lanczos published a recursive halving FFT in 1942 for X-ray crystallography computations, 23 years before Cooley and Tukey's 1965 paper.

## Inbox
- Nonuniform FFT (suggested: leak)
- Sande-Tukey (suggested: leak)
