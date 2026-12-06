# Scoring: design-principle (Name a software design principle)

72 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (11%) | 8 | 0 |
| npe | 34 (47%) | 34 | 0 |
| leak | 3 (4%) | 3 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 27 (38%) | 27 | 0 |

Same tier as today: 72/72 (100%).

## Off-by-one (8)

DRY 5.7 [7008c 2213q 0f 0s], KISS 5.2 [14820c 0q 0f 0s], Separation of concerns 5.1 [4126c 492q 0f 0s], Occam's razor 5.0* [77804c 0q 0f 0s], Form follows function 5.0* [4804c 0q 0f 0s], Fail-fast 5.0* [0c 52q 0f 0s], SOLID 5.0 [14618c 1171q 0f 0s], Information hiding 4.5 [1021c 134q 0f 0s]

## Null pointer exception (34)

Single source of truth 4.0 [3376c 0q 0f 0s], Principle of least astonishment 4.0 [2372c 0q 0f 0s], Separation of content and presentation 4.0* [319c 0q 0f 0s], Composition over inheritance 4.0 [3830c 0q 0f 0s], YAGNI 3.9 [6572c 27q 0f 0s], Principle of least privilege 3.7 [6896c 29q 0f 0s], Liskov substitution principle 3.4 [5223c 303q 0f 0s], Dependency inversion principle 3.4 [3589c 131q 0f 0s], Inversion of control 3.3 [3015c 4386q 0f 0s], Convention over configuration 3.1 [1144c 0q 0f 0s], Orthogonality 3.0 [0c 0q 0f 0s], Unix philosophy 2.9 [0c 52q 0f 0s], Graceful degradation 2.9 [0c 118q 0f 0s], Postel's law 2.8 [2641c 0q 0f 0s], Make the common case fast 2.8 [0c 0q 0f 0s], Principle of locality 2.8 [1361c 21q 0f 0s], defence in depth 2.7 [2530c 0q 0f 0s], End-to-end principle 2.6 [1582c 0q 0f 0s], Conway's law 2.6 [20660c 0q 0f 0s], Law of leaky abstractions 2.6 [1193c 0q 0f 0s], Law of Demeter 2.6 [1833c 138q 0f 0s], Twelve-Factor App methodology 2.3 [1112c 0q 0f 0s], Tell, don't ask 2.3 [0c 27q 0f 0s], Progressive enhancement 2.2 [756c 186q 0f 0s], Acyclic dependencies principle 2.2 [161c 0q 0f 0s], Separation of policy and mechanism 2.2 [0c 0q 0f 0s], Command–query separation 2.2 [1171c 52q 0f 0s], Conceptual integrity 2.1 [0c 0q 0f 0s], Package principles 2.1 [0c 0q 0f 0s], Three-click rule 2.1 [0c 0q 0f 0s], Fail-safe defaults 2.1 [0c 0q 0f 0s], Privacy by design 2.1 [1244c 0q 0f 0s], Separation of duties 2.1 [988c 0q 0f 0s], Data minimization 2.0* [295c 0q 0f 0s]

## Memory leak (3)

Brooks's law 1.8 [6622c 0q 0f 0s], Amdahl's law 1.4 [24081c 0q 0f 0s], Kerckhoffs's principle 1.4 [6054c 0q 0f 0s]

## Race condition (0)



## Heisenbug (27)

Principle of orthogonal design 2.0 [0c 0q 0f 0s], Hollywood principle 1.9 [0c 0q 0f 0s], Stable dependencies principle 1.9 [0c 0q 0f 0s], Stable abstractions principle 1.9 [0c 0q 0f 0s], Natural mapping 1.9 [88c 0q 0f 0s], Hyrum's law 1.9 [0c 0q 0f 0s], Zero, one, infinity rule 1.8 [0c 0q 0f 0s], Single level of abstraction principle 1.8 [0c 0q 0f 0s], Economy of mechanism 1.8 [0c 0q 0f 0s], Common reuse principle 1.8 [0c 0q 0f 0s], Rule of least power 1.7 [515c 0q 0f 0s], Complete mediation 1.7 [0c 0q 0f 0s], PACELC 1.7 [0c 0q 0f 0s], Rule of composition 1.6 [0c 0q 0f 0s], Gall's law 1.6 [0c 0q 0f 0s], Uniform access principle 1.5 [280c 0q 0f 0s], Least common mechanism 1.5 [0c 0q 0f 0s], Psychological acceptability 1.4 [0c 0q 0f 0s], Rule of representation 1.4 [0c 0q 0f 0s], Common closure principle 1.4 [0c 0q 0f 0s], Tesler's law 1.2 [0c 0q 0f 0s], Reuse/release equivalence principle 1.1 [0c 0q 0f 0s], Waterbed theory 1.0 [0c 0q 0f 0s], Open design principle 1.0* [0c 0q 0f 0s], Rule of separation 1.0* [0c 0q 0f 0s], Gustafson's law 0.7 [1350c 0q 0f 0s], Shannon's maxim 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
