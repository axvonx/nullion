# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: sequence, integer, numbers.

## integer-sequence

258 candidates; 130 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Prime numbers | 5 | 606 | 1533 | 0.93 | off-by-one | counts | off-by-one | — |
| Square numbers | 5 | 484 | 5698 | 0.93 | off-by-one | counts | off-by-one | — |
| Composite numbers | 5 | 426 | 3670 | 0.93 | off-by-one | counts | npe | — |
| natural numbers | 23 | 228 | 612 | 0.91 | off-by-one | counts | npe | — |
| Partition numbers | 12 | 160 | 254 | 0.82 | npe | counts | leak | — |
| Powers of two | 36 | 45 | 239 | 0.75 | npe | counts | npe | — |
| even numbers | 11 | 41 | 154 | 0.70 | npe | counts | off-by-one | — |
| Fibonacci sequence | 0 | 442 | 231 | 0.70 | npe | counts | off-by-one | — |
| odd numbers | 10 | 48 | 132 | 0.70 | npe | counts | off-by-one | — |
| Automatic sequence ⚠ counts said npe | 1 | 121 | 88 | 0.61 | race | judge (override) | race | — |
| Maximum-length sequence ⚠ counts said npe | 0 | 272 | 69 | 0.60 | race | judge (override) | race | — |
| De Bruijn sequence | 0 | 181 | 55 | 0.56 | npe | counts | leak | — |
| Stirling numbers | 0 | 171 | 35 | 0.53 | leak | counts | leak | — |
| Prime powers | 0 | 40 | 172 | 0.52 | leak | counts | leak | — |
| Catalan numbers | 0 | 126 | 43 | 0.52 | leak | counts | npe | — |
| Harmonic divisor numbers ⚠ counts said leak | 8 | 3 | 145 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| Euler numbers | 0 | 89 | 17 | 0.45 | leak | counts | race | — |
| Lucas numbers | 0 | 87 | 14 | 0.44 | leak | counts | npe | — |
| Thue–Morse sequence | 0 | 33 | 31 | 0.42 | leak | counts | leak | — |
| Bell numbers | 0 | 42 | 19 | 0.41 | leak | counts | leak | — |
| Powerful numbers | 5 | 4 | 15 | 0.39 | leak | counts | race | — |
| Lucas sequence | 0 | 50 | 9 | 0.38 | leak | counts | race | — |
| Stirling numbers of the second kind | 0 | 29 | 17 | 0.38 | leak | counts | leak | — |
| Eulerian numbers | 0 | 49 | 7 | 0.37 | leak | counts | race | — |
| Fermat numbers | 0 | 56 | 5 | 0.36 | leak | counts | leak | — |
| Telephone numbers | 0 | 32 | 10 | 0.36 | leak | counts | race | — |
| Smooth numbers | 0 | 21 | 15 | 0.35 | leak | counts | race | — |
| Perfect numbers ⚠ counts said race | 0 | 36 | 3 | 0.31 | npe | judge (override) | npe | — |
| Rudin–Shapiro sequence | 0 | 13 | 11 | 0.31 | race | counts | heisenbug | — |
| Rough numbers | 0 | 56 | 1 | 0.30 | race | counts | heisenbug | — |
| Cube numbers ⚠ counts said race | 0 | 16 | 7 | 0.30 | off-by-one | judge (override) | off-by-one | — |
| Derangement numbers | 0 | 13 | 9 | 0.30 | race | counts | leak | — |
| Stirling numbers of the first kind | 0 | 22 | 4 | 0.29 | race | counts | leak | — |
| Beatty sequence | 0 | 21 | 4 | 0.29 | race | counts | race | — |
| Pell numbers ⚠ counts said race | 0 | 25 | 3 | 0.29 | npe | judge (override) | npe | — |
| Genocchi numbers | 0 | 27 | 2 | 0.28 | race | counts | heisenbug | — |
| Collatz sequence | 0 | 9 | 8 | 0.27 | npe | judge | npe | — |
| Motzkin numbers | 0 | 18 | 3 | 0.27 | race | counts | leak | — |
| Padovan sequence | 0 | 14 | 4 | 0.27 | race | counts | race | — |
| Schröder numbers | 0 | 13 | 4 | 0.26 | race | counts | race | — |
| Regular paperfolding sequence | 0 | 9 | 6 | 0.26 | heisenbug | judge | heisenbug | — |
| Square-free integers | 0 | 10 | 5 | 0.26 | race | counts | leak | — |
| Triangular numbers ⚠ counts said race | 0 | 14 | 3 | 0.25 | off-by-one | judge (override) | off-by-one | — |
| Carmichael numbers | 0 | 18 | 2 | 0.25 | race | counts | leak | — |
| Mersenne primes ⚠ counts said race | 0 | 4 | 13 | 0.25 | npe | judge (override) | npe | — |
| Semiprimes | 0 | 4 | 12 | 0.25 | race | counts | leak | — |
| Star numbers | 0 | 3 | 14 | 0.24 | race | counts | race | — |
| Dedekind numbers | 0 | 7 | 5 | 0.23 | race | judge | race | — |
| Practical numbers | 0 | 2 | 16 | 0.23 | race | counts | heisenbug | — |
| Kolakoski sequence | 0 | 7 | 4 | 0.22 | heisenbug | judge | heisenbug | — |
| Elliptic divisibility sequence | 0 | 11 | 2 | 0.22 | race | counts | heisenbug | — |
| Narayana numbers | 0 | 11 | 2 | 0.22 | race | counts | race | — |
| Jacobsthal numbers | 0 | 8 | 3 | 0.22 | race | judge | race | — |
| Pentagonal numbers ⚠ counts said heisenbug | 0 | 15 | 1 | 0.22 | npe | judge (override) | npe | — |
| Abundant numbers | 0 | 3 | 9 | 0.22 | leak | judge | leak | — |
| Regular numbers | 0 | 5 | 5 | 0.22 | race | judge | race | — |
| Integer complexity | 0 | 12 | 1 | 0.21 | heisenbug | counts | heisenbug | — |
| Amicable numbers | 0 | 8 | 2 | 0.20 | leak | judge | leak | — |
| Delannoy numbers | 0 | 8 | 2 | 0.20 | race | judge | race | — |
| Pseudoprimes | 0 | 6 | 3 | 0.20 | leak | judge | leak | — |
| Polygonal numbers ⚠ counts said heisenbug | 0 | 11 | 1 | 0.20 | leak | judge (override) | leak | — |
| Centered hexagonal numbers | 15 | 0 | 0 | 0.20 | heisenbug | counts | race | — |
| Stanley sequence | 0 | 7 | 2 | 0.20 | heisenbug | judge | heisenbug | — |
| Perfect powers | 0 | 2 | 7 | 0.19 | leak | judge | leak | — |
| Powers of ten | 1 | 1 | 4 | 0.18 | npe | judge | npe | — |
| Lah numbers | 0 | 15 | 0 | 0.18 | heisenbug | counts | race | — |
| Perrin numbers | 0 | 7 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| Deficient numbers | 0 | 3 | 3 | 0.17 | leak | judge | leak | — |
| Riesel numbers | 0 | 4 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Repdigits ⚠ counts said heisenbug | 0 | 10 | 0 | 0.16 | leak | judge (override) | leak | — |
| Hexagonal numbers | 0 | 3 | 2 | 0.15 | npe | judge | npe | — |
| Schröder–Hipparchus numbers | 0 | 3 | 2 | 0.15 | heisenbug | judge | heisenbug | — |
| Weyl sequence | 0 | 2 | 3 | 0.15 | heisenbug | judge | heisenbug | — |
| Arithmetic numbers | 0 | 4 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Poly-Bernoulli numbers | 0 | 4 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Sierpiński numbers | 0 | 4 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Sum-free sequence | 0 | 7 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Look-and-say sequence | 0 | 2 | 2 | 0.13 | race | judge | race | — |
| Ménage numbers | 0 | 2 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Ehrenfeucht–Mycielski sequence | 0 | 3 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Markov numbers | 0 | 3 | 1 | 0.13 | race | judge | race | — |
| Odious numbers | 0 | 1 | 3 | 0.12 | race | judge | race | — |
| Ordered Bell numbers | 0 | 1 | 3 | 0.12 | race | judge | race | — |
| Tetrahedral numbers | 0 | 5 | 0 | 0.12 | leak | judge | leak | — |
| Lucky numbers | 0 | 2 | 1 | 0.11 | leak | judge | leak | — |
| Repunits | 0 | 2 | 1 | 0.11 | leak | judge | leak | — |
| Somos sequence | 0 | 2 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Blum integers | 0 | 4 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Lehmer sequence | 0 | 4 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Baum–Sweet sequence | 0 | 1 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| Evil numbers | 0 | 0 | 5 | 0.10 | race | judge | race | — |
| Leonardo numbers | 0 | 3 | 0 | 0.09 | race | judge | race | — |
| Woodall numbers | 0 | 3 | 0 | 0.09 | race | judge | race | — |
| Double factorials | 0 | 1 | 1 | 0.08 | leak | judge | leak | — |
| Fibonacci primes | 0 | 1 | 1 | 0.08 | leak | judge | leak | — |
| Heptagonal numbers | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| Palindromic numbers | 0 | 1 | 1 | 0.08 | npe | judge | npe | — |
| Weird numbers | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| Behrend sequence | 0 | 1 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Strong pseudoprimes | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| Alcuin's sequence | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Highly composite numbers | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| Octahedral numbers | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| Recamán's sequence | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| Refactorable numbers | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Semiperfect numbers | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| Figurate numbers | 0 | 2 | 0 | 0.07 | leak | judge | leak | — |
| Friendly numbers | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Golomb sequence | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| Primorials | 0 | 0 | 2 | 0.06 | leak | judge | leak | — |
| Sociable numbers | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| Unusual numbers | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Wall–Sun–Sun primes | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Cullen numbers | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Double Mersenne numbers | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Euclid–Mullin sequence | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Fermat pseudoprimes | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Friedman numbers | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Happy numbers | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Harshad numbers | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Hofstadter sequence | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Hyperperfect numbers | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Löschian numbers | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Meertens numbers | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Multiply perfect numbers | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Narcissistic numbers | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Pentatope numbers | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Primary pseudoperfect numbers | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Pyramidal numbers | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Quasiperfect numbers | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Smith numbers | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Superabundant numbers | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Ulam numbers | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Wedderburn–Etherington numbers | 0 | 1 | 0 | 0.05 | bitflip | pin | heisenbug | — |
| Almost primes | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Aronson's sequence | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Betrothed numbers | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Euclid numbers | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Rencontres numbers | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Achilles numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Almost perfect numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alternating factorials ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Automorphic numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cake numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Centered cube numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered decagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered dodecahedral numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered heptagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered icosahedral numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered nonagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered octagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered octahedral numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered pentagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered polygonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Centered square numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Centered tetrahedral numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centered triangular numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Circular primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Colossally abundant numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Congruum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Decagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Delicate primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dihedral primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dodecagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dodecahedral numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doubly triangular numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dudeney numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emirps ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Equidigital numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erdős–Woods numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exponential factorials ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Extravagant numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Factorial primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Factoriangular numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fermi–Dirac primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fibbinary numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fibonorials ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fortunate numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Frugal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gijswijt's sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Giuga numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gould's sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Göbel's sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hemiperfect numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highly abundant numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highly cototient numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highly powerful numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highly totient numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Home primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyperfactorials ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Icosahedral numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Idoneal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interprimes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jordan–Pólya numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Juggler sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kaprekar numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keith numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lazy caterer's sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leyland numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lobb numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lucas–Carmichael numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lucky numbers of Euler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lychrel numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mian–Chowla sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moser–de Bruijn sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nonagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Noncototients ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nonhypotenuse numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nontotients ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Octagonal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Palindromic primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pandigital numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Parasitic numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perfect digital invariants ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perfect totient numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Permutable primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pernicious numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Polite numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polydivisible numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Primeval numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Primorial primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pronic numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Self numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Self-descriptive numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smarandache–Wellin numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sphenic numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Square pyramidal numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Square triangular numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stella octangula numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strobogrammatic numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Størmer numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sublime numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super-Poulet numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superfactorials ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superior highly composite numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superperfect numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sylvester's sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tetradic numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thabit numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Truncatable primes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Undulating numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unitary perfect numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Untouchable numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vampire numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zeisel numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Factorions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Primefree sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Descartes numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Euler pseudoprimes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lucas pseudoprimes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Irrationality sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Katydid sequence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perfect digit-to-digit invariant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Primitive abundant numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Squared triangular numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sum-product numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erdős–Nicolas numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sparsely totient numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Cube numbers (counts said race, now off-by-one), Harmonic divisor numbers (counts said leak, now heisenbug), Maximum-length sequence (counts said npe, now race), Mersenne primes (counts said race, now npe), Pell numbers (counts said race, now npe), Pentagonal numbers (counts said heisenbug, now npe), Perfect numbers (counts said race, now npe), Polygonal numbers (counts said heisenbug, now leak), Repdigits (counts said heisenbug, now leak), Triangular numbers (counts said race, now off-by-one), Automatic sequence (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## integer-sequence
_Name an integer sequence_

Works on my machine:
- [ ] Recamán's sequence
- [ ] Thue–Morse sequence
- [ ] Kolakoski sequence
- [ ] Look-and-say sequence
- [ ] Fibonacci numbers
- [ ] prime numbers
- [ ] powers of two
- [ ] odd numbers
- [ ] even numbers
- [ ] Weyl sequence
- [ ] other: 

Bit Flip:
- [ ] Gijswijt's sequence
- [ ] Euclid–Mullin sequence
- [ ] Ban numbers
- [ ] Wedderburn–Etherington numbers
- [ ] powers of two
- [ ] odd numbers
- [ ] even numbers
- [ ] natural numbers
- [ ] Weyl sequence
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 14 |
| filter | done | 76 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 19 |
| aliases | done | 40 |
| recall | done | 60 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 2 |
| report | running |  |

## integer-sequence
_Name an integer sequence_

Works on my machine:
- [ ] Recamán's sequence
- [ ] Thue–Morse sequence
- [ ] Kolakoski sequence
- [ ] Look-and-say sequence
- [ ] Fibonacci numbers
- [ ] prime numbers
- [ ] powers of two
- [ ] odd numbers
- [ ] even numbers
- [ ] Weyl sequence
- [ ] other: 

Bit Flip:
- [ ] Gijswijt's sequence
- [ ] Euclid–Mullin sequence
- [ ] Ban numbers
- [ ] Wedderburn–Etherington numbers
- [ ] powers of two
- [ ] odd numbers
- [ ] even numbers
- [ ] natural numbers
- [ ] Weyl sequence
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 14 |
| filter | done | 76 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 19 |
| aliases | done | 40 |
| recall | done | 41 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 0 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/integer-sequence.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Wedderburn–Etherington numbers; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 250, pass B kept 255 of 2637 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: Lucas numbers (its names match 2 different answers) |
| head recall | PASS | head 40/46 well-known probe answers playable (87%, bar 80% for claude-sonnet-5-5); all depths 57/69 (83%); 12 Inbox-only, 0 added to the Inbox; misses: Sophie Germain primes, Wieferich primes, Möbius function sequence, Divisor sum sigma sequence, Liouville lambda sequence, Van Eck's sequence, Hofstadter G-sequence, Hofstadter Figure-Figure sequences, Stern's diatomic sequence, Ruler function, Josephus numbers, Sprague-Grundy nim-sequence (design/recall/integer-sequence-probe.md) |
| link coverage | PASS | 201/258 answers have an article (0 found now) (78%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 258 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 3 | 3 |
| Race condition | 23 | 23 |
| Heisenbug | 212 | 212 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 29.

Source gaps (report only, adopting a source is the owner's call): 12 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/integer-sequence.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Wedderburn–Etherington numbers**: A real OEIS sequence counting unordered binary trees (1, 1, 1, 2, 3, 6, 11, 23...), and almost no player would type it.
- **Works on my machine: none**: The famous sequences (Fibonacci, Recamán, Thue–Morse, look-and-say) are sincere answers for any tech-literate player, and the in-jokes like evil/odious numbers are too niche to count as a shared reputation.

Contenders:

- Bit Flip: Gijswijt's sequence: A real sequence that grows absurdly slowly, with a Numberphile following, so it is slightly more likely to be typed.
- Bit Flip: Euclid–Mullin sequence: Real and well defined (smallest prime factor of the product of earlier terms plus 1), but only a few players would know it.
- Bit Flip: Katydid sequence: A rare, verifiable OEIS-style name that almost nobody would reach for.
- Works on my machine: Evil numbers: Players who know the evil/odious pun from Winning Ways might type it for the joke, but it is too niche to be a shared in-joke.
- Works on my machine: Kolakoski sequence: Its self-describing run-length definition and open density question could draw show-offs, but it is more obscure than iconic.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## integer-sequence
_Name an integer sequence_

Works on my machine:
- [ ] Recamán's sequence
- [ ] Thue–Morse sequence
- [ ] Kolakoski sequence
- [ ] Look-and-say sequence
- [ ] Fibonacci numbers
- [ ] prime numbers
- [ ] powers of two
- [ ] odd numbers
- [ ] even numbers
- [ ] Weyl sequence
- [ ] other: 

Bit Flip:
- [ ] Gijswijt's sequence
- [ ] Euclid–Mullin sequence
- [ ] Ban numbers
- [ ] Wedderburn–Etherington numbers
- [ ] powers of two
- [ ] odd numbers
- [ ] even numbers
- [ ] natural numbers
- [ ] Weyl sequence
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 14 |
| filter | done | 76 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 19 |
| aliases | done | 40 |
| recall | done | 9 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:16 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Narayana's cows sequence (Duplicate/variant of Narayana's cows (listed on List of integer sequences); keep the shorter listed form.))

- Accepted into their suggested tiers as (auto), no source names them (44): Integer complexity, natural numbers, Ménage numbers, Erdős–Nicolas numbers, Sparsely totient numbers, Central binomial coefficients, Sophie Germain primes, Safe primes, Wieferich primes, Proth primes, Möbius function sequence, Number of divisors sequence, Liouville lambda sequence, Mertens function sequence, Ramanujan tau function sequence, Van Eck's sequence, Hofstadter G-sequence, Aliquot sequence, Stern's diatomic sequence, Ruler function, Josephus numbers, Sprague-Grundy nim-sequence, Divisor sum sigma sequence, Hofstadter Figure-Figure sequences, Ban number, Carol numbers, Eighth powers, Fifth powers, Fourth powers, Hilbert numbers, Landau's function, Mersenne prime exponents, Multiplicative digital root, Narayana's cows, Powers of three, Primitive semiperfect numbers, Ramanujan primes, Riordan numbers, Seventh powers, Sixth powers, Sorting numbers, Wagstaff primes, Wilson primes, Wolstenholme primes.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/integer-sequence.md: 0.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 10:31 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (40): Rough numbers, Narayana's cows sequence, LFSR output sequence, Mersenne Twister output, Divisor function, Pascal's triangle, Zero sequence, Number of divisors, Number of partitions into distinct parts, Euler totient function, Nonsquares, Mersenne exponents, Tetranacci numbers, free polyominoes, 1's-counting sequence, Binary partition numbers of 2n, Double factorials of even numbers, Labeled rooted trees (n^(n-1)), Franel numbers, Tangent numbers, lower Wythoff sequence, Planar partitions, Powers of 3, Sets of lists, Odd part of n, Powers of 4, Schröder's fourth problem, Numerators of Bernoulli numbers B_2n, Arrangements, Sum of odd divisors, Ramanujan tau function, Irreducible chord diagrams, Self-conjugate partitions, Partitions of n into parts of 2 kinds, Aliquot sums, Double factorials of odd numbers, Primorial numbers, Radical of n, Bernoulli number numerators, Ulam sequence.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/integer-sequence.md: 1053.
- Left for you in the Inbox: 60 (54 unsure, 6 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (31): Divisor sigma function sequence, The zero sequence, Number of groups of order n, All-ones sequence, Bracelets with n beads of 2 colors, Necklaces with n beads of 2 colors, Number of trees with n unlabeled nodes, Number of unlabeled rooted trees, Number of graphs on n nodes, Pseudoprimes to base 3, Meander numbers, Cabtaxi number, Central binomial coefficient, Chen prime, Cousin prime, Erdős–Nicolas number, Full reptend prime, Fuss–Catalan number, Granville number, Harmonic prime, Mertens function, Newman–Shanks–Williams prime, Pierpont prime, Pythagorean primes, Sexy primes, Stern primes, Super-primes, Taxicab numbers, Toothpick sequence, Williams number, Šindel sequence.
- Folded into an existing answer as an alias (1): Safe and Sophie Germain primes -> Sophie Germain primes.
- Rejected to design/inbox-rejected/integer-sequence.md: 23.
- Left for you in the Inbox: 38 (32 unsure, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:30 UTC (Sonnet; its 30 unsure to Opus, which answered 30; precision check 7/10, second sample 1/1; flagged (stayed in the Inbox): Catalan pseudoprime (A set of composite numbers (pseudoprimes), not a defined named sequence; though in the Integer sequences category, it is a set of numbers without enumeration rule as a sequence. Borderline, but Carmichael-type pseudoprime sets are accepted in scope, so reconsider.); JPL sequence (A binary sequence used in telecommunications ranging codes, not an integer sequence in the numerical sense; not in the Integer sequences category.); Fibonacci word (A binary word/string of 0s and 1s, not an integer sequence in the sense of the prompt, though in the category; the Fibonacci recurrence is on strings.))

- Accepted into their suggested tiers as (auto), no source names them (8): Divisor function σ, integer square root sequence, Catalan's triangle, Centered polyhedral number, Divisor summatory function, Langford pairing, Pillai sequence, Sidon sequence.
- Folded into an existing answer as an alias (1): Binomial(n,4) -> pentatope numbers.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/integer-sequence.md: 20.
- Left for you in the Inbox: 9 (3 unsure, 0 proposed aliases, 6 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:08 UTC (Sonnet; its 40 unsure to Opus, which answered 39; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Williams numbers (The source line 'Williams' resolves to a disambiguation page, so it is unclear which sense is meant; no article or evidence for a sequence called Williams numbers.); Prime triplets (Duplicate: a plural, inflection-only variant of 'Prime triplet', which is already an entry.); Prime quadruplets (Plural/inflection variant of Prime quadruplet, an alias not a new entry.))

- Accepted into their suggested tiers as (auto), no source names them (111): Attractive numbers, Balanced primes, Bell triangle, Bit-reversal permutation, Busy beaver function, Busy beaver numbers, Carmichael function, Catalan pseudoprimes, Ciura gap sequence, Comma sequence, Connell sequence, Cullen primes, Dedekind psi function, Diagonal Ramsey numbers, Doudna sequence, EKG sequence, Elliptic pseudoprimes, Entringer numbers, Esthetic numbers, Euler–Jacobi pseudoprimes, Fibonacci pseudoprimes, Floyd's triangle, Frobenius pseudoprimes, Gapful numbers, Hibbard gap sequence, Hofstadter-Conway $10,000 sequence, Humble numbers, Inventory sequence, Jordan's totient function, Knuth gap sequence, Latin square counts, Levine's sequence, Lozanić's triangle, Luby sequence, Ludic numbers, Magnanimous numbers, N-queens solution counts, Perrin pseudoprimes, Pisano periods, Polyomino numbers, Pratt gap sequence, Prime omega sequence, Prime-counting function, Sedgewick gap sequence, Self-avoiding walk counts, Somer–Lucas pseudoprimes, Tokuda gap sequence, Trinomial triangle, Woodall primes, Yellowstone permutation, Zumkeller numbers, Lesser twin primes, Poulet numbers, Primes congruent to 3 mod 4, Cuban primes, Quartan primes, Quintan primes, Arithmetic derivative, Balanced prime, Bernoulli's triangle, Bi-twin chain, Chen primes, Cluster prime, Cousin primes, Cunningham chain, Dudley triangle, Elliptic pseudoprime, Extra strong Lucas pseudoprimes, Fibonomial coefficients, Full reptend primes, Good prime, Goodstein sequence, Happy primes, Hermite number, Higgs prime, Hosoya's triangle, Lucas primes, Minimal prime, Multiplicative partition, Newman–Shanks–Williams numbers, Pi prime, Pierpont numbers, Pillai prime, Pillai's arithmetical function, Poulet number, Prime gap, Prime omega function, Prime quadruplet, Prime triplet, Radical of an integer, Regular primes, Solinas primes, Strong primes, Strong Frobenius pseudoprimes, Strong Lucas pseudoprimes, Supersingular primes, Totient summatory function, Triangle of partition numbers, Isolated primes, Unique primes, Williams primes, Wilson quotient, Wolstenholme number, Wolstenholme quotient, Wythoff array, Zimmert set, class 1- primes, cototient, cyclic numbers, prime gaps, Repunit primes.
- Folded into an existing answer as an alias (4): Primeval -> primeval numbers, Regular -> regular numbers, Sophie Germain / safe primes -> Sophie Germain primes, Tetradic -> tetradic numbers.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/integer-sequence.md: 132.
- Left for you in the Inbox: 18 (10 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): Carmichael function sequence -> Carmichael function, Dedekind psi sequence -> Dedekind psi function, Prime-counting sequence -> Prime-counting function.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/integer-sequence.md: 6.
- Left for you in the Inbox: 9 (1 unsure, 0 proposed aliases, 8 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
