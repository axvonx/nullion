# Scope: Name an FFT algorithm
id: fft-algorithm · by: claude (draft: the owner may veto any line)

A named fast Fourier transform algorithm or variant that computes the discrete Fourier transform in O(n log n) time, or a named structural family of such algorithms, as described in papers, textbooks, library docs or the FFT literature. Covers radix and split-radix forms, the prime-factor and Winograd families, real-valued and multidimensional variants, and the number-theoretic and approximate transforms that are named FFT algorithms in their own right.

## Sub-kinds
- Cooley-Tukey: the original radix-2 decimation-in-time and decimation-in-frequency FFT (1965), and its mixed-radix generalisation
- radix-n families: radix-4, radix-8, radix-16 and the mixed-radix schemes used in FFTW and libraries
- split-radix: the 1968 Yavne/Duhamel-Hollmann algorithm, split-radix and its variants
- Bluestein: the chirp z-transform algorithm that handles arbitrary lengths via convolution
- Rader: the prime-length DFT algorithm that reduces to a cyclic convolution
- prime-factor: the Good-Thomas algorithm using the Chinese Remainder Theorem index map
- Winograd: the minimal-multiplication FFT (Winograd Fourier transform algorithm) and its small-n modules
- Bruun and Goertzel: Bruun's polynomial-based FFT and the Goertzel single-bin algorithm
- number-theoretic: the NTT and its named forms (Schönhage-Strassen's transform, Nussbaumer's polynomial transform)
- pruned and real-input: pruned FFT and real-valued FFTs such as the real-FFT packing trick

## In
- Named algorithms and families from the FFT literature, by author or by name (Cooley-Tukey, Good-Thomas, Bluestein).
- Named variants used in libraries and papers (FFTW's codelets, the Stockham autosort FFT, the Pease FFT).
- Multidimensional and parallel named forms (vector-radix FFT, the six-step and four-step FFT).

## Out
- Library function calls and API symbols (fftw_plan_dft_1d, numpy.fft.fft, scipy.fft.rfft).
- Single DFT definitions or the transform itself (the DFT, the Fourier transform, the Z-transform).
- Non-FFT transforms and filters (the DCT, the wavelet transform, the Hilbert transform, FIR filters).
- Generic terms with no named algorithm behind them (divide and conquer, butterfly, twiddle factor).
- Hardware blocks or specific chips (the FFT core, the Xilinx LogiCORE FFT IP).
- Per-instance parameters or sizes (the 1024-point FFT, the 8-point butterfly).

## Examples
- off-by-one: Cooley-Tukey, radix-2, Bluestein, Rader, split-radix
- npe: Good-Thomas, Winograd, Stockham, Pease, Schönhage-Strassen
- leak: FFTW, six-step FFT, vector-radix FFT, Nussbaumer's transform, Bruun's FFT
- race: prime-factor FFT, Goertzel algorithm, real-FFT packing, pruned FFT, Yavne's algorithm
- heisenbug: Cooley-Tukey decimation-in-frequency, four-step FFT, Chirp z-transform, Good-Thomas index map, Winograd Fourier transform algorithm
