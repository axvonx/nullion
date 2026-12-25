# Rejected from the combinatorial-optimization-heuristic Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Scientific Community Metaphor (suggested: leak) — A problem-solving model, not an optimization heuristic.

## 2026-12-22

- Label propagation algorithm (suggested: race) — Clustering and label-spreading algorithm, not framed as an optimization heuristic

## 2026-12-25

- Espresso heuristic | Espresso heuristic logic minimizer (suggested: heisenbug) — the precision check: Espresso is a heuristic logic minimizer for two-level Boolean functions (a real heuristic), but it is also a program for digital logic minimization, which is a neighbouring domain, not a general combinatorial optimization metaheuristic. The Out rule excludes the software that implements a method, and the evidence line describes it as a computer program.
- Iterated conditional modes (suggested: heisenbug) — the precision check: Iterated conditional modes is a greedy local optimization for MAP estimation in Markov random fields (image processing/statistics), not a named combinatorial optimization heuristic in the OR sense. It is a neighbouring-domain method, so reject.
- Feasibility pump (suggested: leak) — the precision check: Feasibility pump is a primal heuristic for finding feasible solutions to MIP problems; it is a solver-internal heuristic for mixed-integer programming, not a combinatorial optimization metaheuristic or local search per the scope. Borderline, but it targets MIP feasibility rather than a combinatorial problem.
- Louvain method (suggested: race) — the precision check: Community detection modularity-greedy algorithm on networks, not a heuristic for a combinatorial optimization problem in the OR sense; out of scope, though it greedily optimizes modularity.
- Relaxation enforced neighborhood search (suggested: heisenbug) — the precision check: RENS is a MIP solver primal heuristic (Berthold) built into solvers like SCIP; it relies on LP relaxation, which is a solver-internal method rather than a combinatorial metaheuristic in scope.
- Critical ratio rule (suggested: heisenbug) — the precision check: Critical ratio is a job-scheduling dispatching priority rule, not a search heuristic for a combinatorial optimization problem in the sense of the scope; borderline, but it is a simple dispatch rule.
