# Scoring: proof-system (Name a proof system)

82 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 4 (5%) | 5 | 0 |
| leak | 7 (9%) | 6 | 0 |
| race | 2 (2%) | 2 | 0 |
| heisenbug | 67 (82%) | 67 | 0 |

Same tier as today: 81/82 (99%).

## Off-by-one (2)

Hoare logic 2.6 [2855c 52q 0f 0s], Natural deduction 2.6 [0c 0q 0f 0s]

## Null pointer exception (4)

Resolution 2.4 [0c 0q 0f 0s], Sequent calculus 2.3 [0c 1q 0f 0s], Martin-Löf type theory 2.1 [0c 0q 0f 0s], Lean kernel 1.4 [49519c 0q 7f 0s]^

## Memory leak (7)

Calculus of Inductive Constructions 1.9 [0c 0q 0f 5685s], zk-SNARK 1.9 [9100c 28q 0f 0s], Isabelle/HOL 1.8 [0c 1127q 4f 0s], Agda 1.8 [2292c 841q 9f 2983s], Principia Mathematica 1.6 [14140c 0q 0f 0s], Spartan 1.1 [0c 121q 1f 0s], Cubical type theory 0.8 [434c 34q 0f 0s]

## Race condition (2)

Calculus of Constructions 1.7 [3861c 0q 0f 0s], Nullstellensatz certificates 0.5 [2823c 0q 0f 0s]

## Heisenbug (67)

Fitch-style natural deduction 1.9 [0c 0q 0f 0s], Separation logic 1.7 [867c 0q 0f 0s], Linear logic 1.6 [0c 0q 0f 0s], Robinson resolution calculus 1.5 [0c 0q 0f 0s], Analytic tableaux 1.5 [0c 0q 0f 0s], Smullyan tableaux 1.4 [0c 0q 0f 0s], Method of analytic tableaux 1.4 [0c 0q 0f 0s], Semantic tableaux 1.4 [0c 0q 0f 0s], Logical framework 1.4 [276c 0q 0f 0s], Hilbert system 1.4 [0c 0q 0f 0s], Bulletproofs 1.4 [0c 0q 0f 0s], SLD resolution 1.3 [255c 6q 0f 0s], Pure type system 1.3 [1335c 0q 0f 0s], Prawitz's natural deduction 1.3 [0c 0q 0f 0s], Extensional type theory 1.2 [0c 0q 0f 0s], Rely-guarantee logic 1.2 [0c 0q 0f 0s], Sonic 1.2 [0c 0q 0f 0s], HOL Light 1.1 [515c 0q 2f 0s], Cutting planes 1.1 [0c 0q 0f 0s], Beth tableaux 1.1 [0c 0q 0f 0s], STARK 1.1 [0c 0q 0f 0s], Gentzen's NJ 1.1 [0c 0q 0f 0s], Dynamic logic 1.0 [358c 0q 0f 0s], Gentzen's NK 1.0 [0c 0q 0f 0s], KeY 1.0 [0c 0q 0f 0s], Gentzen's LJ 1.0 [0c 0q 0f 0s], Sum-of-squares proof system 1.0 [0c 0q 0f 0s], Gentzen's LK 0.9 [0c 0q 0f 0s], Hyperresolution 0.9 [0c 0q 0f 0s], Lambda-mu calculus 0.9 [300c 0q 0f 0s], Logic for Computable Functions 0.9 [508c 0q 0f 0s], Isabelle/Pure 0.9 [0c 0q 0f 0s], Implicational propositional calculus 0.9 [0c 0q 0f 0s], Girard's LL 0.8 [0c 0q 0f 0s], Connection calculus 0.8 [0c 0q 0f 0s], Ordered resolution 0.8 [0c 0q 0f 0s], Model elimination 0.8 [0c 0q 0f 0s], Frege's Begriffsschrift 0.8 [1043c 0q 0f 0s], Proof net 0.7 [136c 0q 0f 0s], System U 0.7 [902c 0q 0f 0s], Frege system 0.7 [239c 0q 0f 0s], Prefixed tableaux 0.7 [0c 0q 0f 0s], LK without cut 0.7 [0c 0q 0f 0s], Automath 0.6 [306c 0q 0f 0s], Lambek calculus 0.6 [0c 0q 0f 0s], Superposition calculus 0.6 [44c 0q 0f 0s], Ligero 0.6 [0c 0q 0f 0s], Deep inference 0.6 [0c 0q 0f 0s], Primitive recursive functional 0.5 [0c 0q 0f 0s], Hypersequent 0.5 [0c 0q 0f 0s], Calculus of structures 0.5 [0c 0q 0f 0s], Aurora 0.5 [0c 0q 0f 0s], Hilbert-Ackermann calculus 0.5 [0c 0q 0f 0s], Kleene's G3 0.5 [0c 0q 0f 0s], Incorrectness logic 0.5 [0c 0q 0f 0s], Nested sequent calculus 0.5 [0c 0q 0f 0s], Polynomial calculus 0.5 [0c 0q 0f 0s], Hypersequent calculus 0.4 [0c 0q 0f 0s], Lovász-Schrijver proof system 0.4 [0c 0q 0f 0s], Epsilon calculus 0.4 [581c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
