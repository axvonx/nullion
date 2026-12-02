# Scope: Name an integer sequence
id: integer-sequence · by: claude (draft: the owner may veto any line)

An integer sequence is a named, well-defined infinite (or canonically indexed) list of integers that mathematicians, computer scientists or programmers refer to by name, such as the Fibonacci numbers or the Catalan numbers, whether it appears in a paper, in the OEIS, in a math or algorithms textbook, or in a codebase. Each answer is a sequence as a whole, defined by a rule, recurrence or property, not one member of it, and not a function or API that merely generates numbers. Sequences count whether they arise in number theory, combinatorics, recreational mathematics or computing, and whether the terms are computed by formula, recurrence, sieve or search.

## Sub-kinds
- recurrence sequences: Fibonacci, Lucas, Pell, Padovan, Perrin, Tribonacci, Jacobsthal
- combinatorial counting sequences: Catalan, Bell, Motzkin, Schröder, Stirling numbers, derangement numbers, Euler zigzag numbers
- prime-related sequences: primes, Mersenne primes, twin primes, Sophie Germain primes, Fermat numbers, Carmichael numbers
- figurate and polynomial sequences: triangular, square, pentagonal, tetrahedral, pronic, centered hexagonal numbers
- multiplicative and arithmetic functions as sequences: Euler's totient, Möbius, divisor-sum sigma, Liouville lambda, abundant and perfect numbers
- iteration and conjecture sequences: Collatz trajectory lengths, Recamán, Hofstadter Q and Hofstadter G, look-and-say, Kolakoski
- self-referential and word-derived sequences: Golomb, Thue-Morse, Stern's diatomic, Gould's sequence, ruler function
- computing-specific sequences: Gray code, de Bruijn sequences, Josephus numbers, Sylvester's sequence, LFSR/Mersenne-twister outputs as pseudo-random integer streams, Sprague-Grundy nim-sequences
- digit-based sequences: palindromic numbers, Harshad numbers, happy numbers, Kaprekar numbers, narcissistic numbers

## In
- Any named sequence of integers with a definite rule, including those cataloged in the OEIS with a standard name (Fibonacci, Lucas, Catalan, Recamán).
- Sequences named for a person or a property (Fibonacci, Thue-Morse, square numbers, lucky numbers).
- Sequences whose terms are integers even if defined by non-integer means (Bernoulli numerators, partition numbers via generating functions).
- Sequence families by name (Stirling numbers of the second kind, Lucas sequences U and V, Beatty sequences), and a named member of a family when it is itself a widely-known sequence.
- Sequences studied in computing contexts: Gray code order, de Bruijn sequences, Josephus numbers, Sylvester's sequence, Hamming numbers (regular numbers), Sprague-Grundy sequences.
- Finite-by-definition but canonically named lists only when the OEIS or literature treats them as a sequence (e.g. the sporadic group orders are borderline, so a judge rejects them unless the source calls them a sequence).

## Out
- A single number or a single term (42, 1729, Graham's number, the 10th Fibonacci number).
- Real, rational or complex constants and their digit streams (pi, e, the golden ratio, Champernowne constant's decimal expansion, Apéry's constant): the digits of pi may be an OEIS sequence, but "pi" is a constant.
- Generic functions, API calls and library routines (`range()`, `itertools.count`, `rand()`, `numpy.arange`): the sequence is the math object, not the function that produces it.
- Generic data-structure terms (array, list, vector, tuple) and generic words (series, progression with no name), though named progressions like arithmetic progressions are borderline: accept only a specific named one such as the odd numbers or powers of two.
- Non-integer sequences (harmonic numbers as fractions, Farey sequences, Bernoulli numbers as fractions, continued-fraction convergents as rational values).
- Series, sums and limits (the Basel series, the harmonic series) unless the answer names the sequence of terms or partial sums.
- One-off instances: a particular LFSR seed, a specific PRNG's output for seed 1, a lone Collatz trajectory starting at 27, a user's own OEIS entry with no common name.
- Integer-valued functions of a single input with no sequence reading (gcd, popcount, floor) unless named as a sequence of values over n (popcount sequence, Euler's totient sequence).
- Unnamed OEIS entries identified only by an A-number or a description like "numbers whose digits sum to 7".
- Sets of integers without an order or enumeration rule, such as "the integers" or "the primes" as a mere set, though the primes in increasing order are accepted.

## Examples
- off-by-one: Fibonacci numbers, square numbers, prime numbers, triangular numbers, factorials
- npe: Catalan numbers, Lucas numbers, powers of two, Collatz sequence, Pell numbers
- leak: Bell numbers, Mersenne numbers, Euler's totient function sequence, Thue-Morse sequence, Motzkin numbers
- race: Recamán's sequence, look-and-say sequence, Stern's diatomic sequence, Hofstadter Q-sequence, Josephus numbers
- heisenbug: Kolakoski sequence, Sylvester's sequence, Perrin numbers, Gould's sequence, Sprague-Grundy nim-sequence
