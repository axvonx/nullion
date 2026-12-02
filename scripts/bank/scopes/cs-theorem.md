# Scope: Name a theorem from computer science
id: cs-theorem · by: claude (draft: the owner may veto any line)

A named theorem, lemma, law or impossibility result that experts cite by name in computer science: a proven (or, for named conjectures, explicitly flagged) statement about computation, algorithms, complexity, languages, logic, distributed systems, information, learning or cryptography. It must be a named result with a standard name in papers, textbooks or docs, not a generic "lemma 3.2" or a one-off proof step. Named after a person, a property or a description (Cook-Levin, CAP, No Free Lunch) all count, and so do theorem-like laws that the literature treats as proven results.

## Sub-kinds
- computability: results on what can be computed (Rice's theorem, Church-Turing thesis as cited, Kleene's recursion theorem, Post's theorem, halting problem undecidability, Gödel's incompleteness theorems, Turing's theorem, Rice-Shapiro)
- complexity: results on resources and class relations (Cook-Levin, Savitch's, time/space hierarchy theorems, Immerman-Szelepcsényi, Ladner's, Toda's, PCP, Shannon's circuit lower bound, Baker-Gill-Solovay)
- algorithms and data structures: proven bounds and correctness results (Master theorem, Sorting lower bound theorem, Tarjan's bridge theorem, Max-flow min-cut, Kleene's theorem, Dilworth's)
- formal languages and automata: Myhill-Nerode, pumping lemma, Kleene's theorem, Chomsky-Schützenberger, Rabin-Scott powerset construction as theorem
- distributed systems: impossibility and bounds (CAP, FLP, Two Generals, Byzantine Generals results, PACELC as cited, Brewer's, Lamport's bakery correctness)
- logic and type theory: Curry-Howard, Löwenheim-Skolem, compactness, Church-Rosser, Rice-style normalization, Girard's, Cut elimination theorem, Strong normalization
- information, coding and cryptography: Shannon's source and channel coding, Nyquist-Shannon sampling, Kerckhoffs-style results as theorems only, Chinese remainder, Fermat's little, Gödel-Dehn-free results, Impagliazzo's, Goldreich-Levin
- learning and probability in CS: No Free Lunch, PAC bounds, VC theorem, Universal approximation, Cover's theorem, Bias-variance decomposition, Chernoff bound, Hoeffding's

## In
- Named theorems, lemmas, corollaries and bounds with an established name: Cook-Levin, Rice's, Savitch's, Master, CAP, FLP, Myhill-Nerode, Curry-Howard.
- Named results from adjacent mathematics when computer scientists cite them as theory: Fermat's little theorem, Chinese remainder, Chernoff bound.
- Name variants and short forms (Cook's theorem for Cook-Levin, Brewer's theorem for CAP, Halting theorem).
- Named lemmas (pumping lemma, Schwartz-Zippel, Yao's minimax) and named conjectures only when stated as such and widely cited as a named result.
- Impossibility theorems, lower bounds and no-go results.

## Out
- Named algorithms, data structures or protocols (Dijkstra's, Paxos, quicksort): the theorem about them is in, the algorithm is not.
- Unproven open problems (P vs NP, Collatz): the problem is not a theorem. Named conjectures count only under the flagged-conjecture rule in In.
- Empirical laws and rules of thumb (Moore's law, Amdahl's law, Conway's law, Brooks's law, Hyrum's law, Zipf's law): observations, not theorems. Amdahl's law is the usual edge case: out unless a source states it as a derived bound.
- Pure mathematics theorems nobody in computing cites (Fermat's last theorem, Poincaré).
- Generic labels without a standard name (lemma 3, the main theorem, a proof step).
- Complexity classes and problems by themselves (NP-complete, 3-SAT, the halting problem): the class is not the result.
- Software artifacts, library functions, tests or proof assistant lemmas (Coq's `plus_comm`, Lean's `Nat.add_comm`).
- Principles, paradoxes and design heuristics (End-to-end principle, Postel's law, Byzantine fault as a concept).

## Examples
- off-by-one: Master theorem, Rice's theorem, Cook-Levin theorem, CAP theorem, Pumping lemma
- npe: Savitch's theorem, Myhill-Nerode theorem, Curry-Howard correspondence, FLP impossibility, Shannon's source coding theorem
- leak: Immerman-Szelepcsényi theorem, Nyquist-Shannon sampling theorem, Church-Rosser theorem, Max-flow min-cut theorem, Chernoff bound, Kleene's recursion theorem
- race: Ladner's theorem, Toda's theorem, Baker-Gill-Solovay theorem, Löwenheim-Skolem theorem, Goldreich-Levin theorem, Schwartz-Zippel lemma
- heisenbug: Rice-Shapiro theorem, Chomsky-Schützenberger theorem, Impagliazzo's hardcore lemma, Cover's theorem, Yao's minimax principle, Sipser-Lautemann theorem
