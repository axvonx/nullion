# Scope: Name a complexity class
id: complexity-class · by: claude (draft: the owner may veto any line)
source kinds: papers

A named class of decision problems defined by a resource bound (time, space, randomness, advice, circuit size, query or communication complexity) or by a computational model (Turing machine, circuit, interactive proof, quantum computer, oracle machine), as named in the Complexity Zoo or the complexity literature. Covers classes from the standard hierarchy through quantum, interactive, probabilistic, nonuniform and oracle-relative variants, whether named by a single acronym or by a formula such as NP ∩ coNP. Not limited to the textbook core.

## Sub-kinds
- deterministic time and space: P, EXP, PSPACE, L, LOGSPACE, E, EXPSPACE, DTIME(n log n)
- nondeterministic and alternating: NP, coNP, NEXP, NL, PH, AC, ATIME, Σ₂P, Π₂P, UP
- probabilistic: BPP, RP, coRP, ZPP, PP, BPL, MA, AM, IP, MIP
- nonuniform and advice: P/poly, NC, AC0, TC0, P/log, BQP/qpoly, SIZE(n²)
- quantum: BQP, QMA, QMA(2), QIP, MIP*, QCMA, BQNC, EQP
- oracle-relative and special: A_0PP, NP^NP, PSPACE^PSPACE, relativized classes such as P^A, and classes defined by oracle or promise constructions (promise-BPP, PromiseBQP)

## In
- Classes with a standard name in the Complexity Zoo (complexity.org) or in a paper that defines them.
- Classes given by a bound or model plus a superscript, subscript or prefix (co-, Σ_k, relativized to an oracle).
- Classes of decision problems defined by a resource bound, including nonuniform and oracle-relative ones.
- Complexity-class names written as formulas or intersections when they are used as the class name.
- Function Polynomial time (align 2026-12-09: Well-known complexity class; bank already accepts #P and PPAD, so the function-class exclusion is unprincipled.)

## Out
- Individual problems or languages (SAT, PRIMES, GRAPH-ISOMORPHISM, the halting problem): name the class they are complete for, not the problem.
- Complexity measures and bounds themselves (time, space, circuit size, query complexity) with no class attached.
- Theorems, conjectures and hypotheses (P vs NP, ETH, the Exponential Time Hypothesis, the Unique Games Conjecture).
- Complexity-theory researchers, results, and algorithms with no class name (Shor's algorithm, the AKS test).
- Non-decision classes such as function classes (FP, TFNP), search classes, or counting classes (#P, GapP) unless the literature lists them as complexity classes of decision problems under the Accepts line. Ruled out by the owner's existing answer set: none listed here.
- Programming-language or software complexity classes, complexity analysis notation such as O(n log n) in a source file, and "complex" or "class" in the everyday sense.

## Examples
- off-by-one: NP, P, PSPACE, BPP, EXP
- npe: NL, IP, AM, QMA, P/poly
- leak: NC, MA, ZPP, AC0, PP
- race: BQP, PromiseBQP, MIP*, QIP, A_0PP
- heisenbug: BQP/qpoly, CLIQUE-CLASS, UP, RP^NP, PH

## Rulings
- 2026-12-09 · Function Polynomial time is in · by: align (two Sonnet calls agreed) · owner may veto
