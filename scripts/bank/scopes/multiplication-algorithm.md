# Scope: Name a multiplication algorithm
id: multiplication-algorithm · by: claude (draft: the owner may veto any line)

A named method for multiplying two numbers, polynomials or residues, from the schoolbook method taught in primary school to the fast transform-based algorithms used in bignum libraries and hardware multipliers. Counts when a textbook, paper, library doc or hardware reference names it as a kind of method, including historical and ancient methods. Modular-multiplication methods count because they are multiplication algorithms too.

## Sub-kinds
- Grade-school and hand methods: long multiplication, lattice (gelosia) multiplication, Napier's bones, Russian peasant and Ethiopian multiplication (doubling and halving).
- Divide-and-conquer integer multiplication: Karatsuba, Toom–Cook (Toom-3), Schönhage–Strassen, Fürer's algorithm, Harvey–van der Hoeven.
- Transform and polynomial methods: Nussbaumer multiplication, Kronecker substitution, Chinese-remainder-theorem multiplication.
- Modular multiplication: Montgomery multiplication, Barrett reduction, Crandall's Mersenne-prime multiplication.
- Signed and recoding methods: Booth's algorithm (Booth recoding), Baugh–Wooley for two's-complement products.
- Hardware multiplier designs: array multiplier, Wallace tree, Dadda multiplier, Booth-encoded Wallace tree.

## In
- Any named method that multiplies integers, polynomials, field elements or residues, in software or hardware, current or historical.
- A design named after its inventor or its structure when that is how the literature says it (Dadda multiplier, Baugh–Wooley).
- Ancient and folk methods that a textbook or history names (Ethiopian, Egyptian, Napier's bones).

## Out
- Matrix multiplication (Strassen, Coppersmith–Winograd, Le Gall): a different problem, even though Strassen's method is a multiplication method.
- Exponentiation by squaring and addition chains: they use multiplication but compute powers.
- Multiplicative inverse and modular inverse (extended Euclid): inversion, not multiplication.
- Machine instructions and intrinsics (`imul`, `mul`, `PCLMULQDQ`, `__int128` products) and language operators (`*`, `BigInteger.multiply`).
- Library functions and config symbols (`mpn_mul_basecase`, `GMP_MUL_FFT_THRESHOLD`): name the method, not the call.
- Floating-point multiplication and FMA: hardware format rules, not a named algorithm.
- Hashing schemes that multiply (Fibonacci hashing, multiply-shift): they use a product, but the algorithm is hashing.

## Examples
- off-by-one: long multiplication, Karatsuba, Russian peasant multiplication, Booth's algorithm, Montgomery multiplication
- npe: lattice multiplication, Toom-Cook, Barrett reduction, Dadda multiplier, Schönhage–Strassen
- leak: Wallace tree, Ethiopian multiplication, Napier's bones, Baugh–Wooley, Booth-encoded Wallace tree
- race: Fürer's algorithm, Harvey–van der Hoeven, Nussbaumer multiplication, Crandall's Mersenne-prime multiplication, array multiplier
- heisenbug: Kronecker substitution, Chinese-remainder-theorem multiplication, Mersenne-prime multiplication
