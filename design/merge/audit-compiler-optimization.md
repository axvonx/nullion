# Same-answer audit: compiler-optimization

"Name a compiler optimization": 96 pairs scored.

## Suspect aliases (score, line, alias; * = confirmed line)

- none

## Possible duplicates (score, a / b, tiers; * = a confirmed line)

- 1.98 loop predication / If-conversion (Heisenbug / Heisenbug)
- 1.51 jump threading / DFA jump threading (Heisenbug / Bit Flip) *
- 1.49 loop unrolling / full unrolling (Null pointer exception / Null pointer exception)
- 1.44 n-ary reassociation / expression reassociation (Heisenbug / Heisenbug)
- 1.43 loop bound splitting / loop distribution (Heisenbug / Heisenbug)
- 1.32 global value numbering / value numbering (Heisenbug / Heisenbug)
- 1.30 aggressive dead code elimination / global dead code elimination (Null pointer exception / Heisenbug)
- 1.28 loop-invariant code motion / code motion (Null pointer exception / Null pointer exception)
- 1.21 epilogue vectorization / superword-level parallelism (Heisenbug / Heisenbug)
- 1.20 dead code elimination / aggressive dead code elimination (Null pointer exception / Null pointer exception)
- 1.17 loop vectorization / superword-level parallelism (Null pointer exception / Heisenbug)
- 1.16 GVN hoisting / global value numbering (Heisenbug / Heisenbug)
- 1.14 loop vectorization / load-store vectorization (Null pointer exception / Heisenbug)
- 1.10 dead code elimination / global dead code elimination (Null pointer exception / Heisenbug)
- 1.08 strength reduction / straight-line strength reduction (Null pointer exception / Heisenbug)
- 1.06 loop unrolling / partial unrolling (Null pointer exception / Null pointer exception)
- 1.06 constant propagation / sparse conditional constant propagation (Null pointer exception / Heisenbug)
- 1.04 dead code elimination / bit-tracking dead code elimination (Null pointer exception / Heisenbug)
- 1.04 code motion / lazy code motion (Null pointer exception / Heisenbug)
- 1.04 GVN sinking / global value numbering (Heisenbug / Heisenbug)
- 1.02 inlining / partial inlining (Off-by-one / Heisenbug)
- 1.02 bit-tracking dead code elimination / global dead code elimination (Heisenbug / Heisenbug)
- 1.02 aggressive dead code elimination / bit-tracking dead code elimination (Null pointer exception / Heisenbug)
- 1.00 full unrolling / partial unrolling (Null pointer exception / Null pointer exception)
- 1.00 dead store elimination / dead code elimination (Null pointer exception / Null pointer exception)
- 1.00 constant propagation / copy propagation (Null pointer exception / Heisenbug)
