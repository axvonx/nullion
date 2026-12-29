# Scope: Name a proof system
id: proof-system · by: claude (draft: the owner may veto any line)
subtitle: A formal logic calculus or a zero-knowledge proof system, not a proof technique or crypto consensus

A named formal proof system or proof calculus used to establish theorems, in logic, mathematics, type theory, or computer-verified mathematics: the systems themselves, their named variants, and the named proof primitives or methods they are built on. Covers classical, intuitionistic, and substructural logics, as well as proof assistants and their kernels. Systems may be historical or current. Interactive, succinct and zero-knowledge proof systems from cryptography count as much as the logics (owner, 2026-12-28).

## Sub-kinds
- Hilbert-style calculi: Hilbert system, Frege system, and axiomatic systems such as Łukasiewicz's three-axiom calculus for propositional logic
- Natural deduction: Gentzen's NK and NJ, Prawitz's natural deduction, and the Fitch-style variant used in teaching
- Sequent calculi: Gentzen's LK and LJ, Kleene's G3, and Girard's LL linear logic sequent calculus
- Resolution and refutation: resolution, SLD resolution, and the Robinson resolution calculus
- Tableaux: analytic tableaux (Beth, Smullyan), and semantic tableaux
- Type-theoretic and proof-assistant systems: Martin-Löf type theory, the Calculus of Constructions, Coq's CIC, Lean's kernel, Agda, Isabelle/HOL, and HOL Light
- Algebraic and computational proof methods: Gröbner basis proof certificates, Nullstellensatz certificates, and Positivstellensatz refutations
- Proof-theoretic calculi for specific logics: Hoare logic, separation logic, and dynamic logic (KeY)
- Frege-style and cut-free variants named in the literature, such as LK without cut and the cut-elimination-based systems of Gentzen
- Cryptographic proof systems: zero-knowledge proof, zk-SNARK, STARK, Bulletproofs

## In
- Named systems by their standard or project name, including historical ones (Frege's Begriffsschrift, Principia Mathematica's calculus).
- Proof assistant logics and kernels when people name them as systems (Coq's CIC, Lean's kernel, HOL Light).
- Named proof techniques or certificates that are established systems in their own right (resolution, tableaux, Nullstellensatz certificates).
- Abbreviated names used in the literature (LK, NK, NJ, LL, CIC, MLTT).
- "Zero-knowledge proof", the kind of argument system players name first. (owner, 2026-12-27)
- Named interactive, succinct or zero-knowledge proof systems, from a paper or a published implementation. (owner, 2026-12-28)

## Out
- Individual proofs, theorems, or lemmas (Gödel's incompleteness proof, Cantor's diagonal argument).
- Proof tactics and commands in a specific assistant (Lean's `simp`, Coq's `auto`, Isabelle's `sledgehammer`).
- Proof-assistant tools, editors, and libraries (Mathlib, Agda-mode, Isabelle's jEdit front end).
- Individual axioms or rules taken alone (modus ponens, the axiom of choice, Peano's axioms).
- Model-theoretic or semantic frameworks without a proof calculus (Kripke semantics, Tarski's truth definition).
- Formal verification methods that are not proof systems (model checking, SAT solving, symbolic execution).
- Logic names without a proof calculus (first-order logic, modal logic, Boolean algebra).
- Program-correctness tools and verifiers, such as Dafny, Why3, or Frama-C.

## Examples
- off-by-one: Hilbert system, Gentzen's NK, Coq's CIC, Lean's kernel, resolution
- npe: Łukasiewicz's three-axiom calculus, LK, Martin-Löf type theory, Isabelle/HOL, separation logic
- leak: Frege's Begriffsschrift, SLD resolution, Calculus of Constructions, Agda, Hoare logic
- race: analytic tableaux, Girard's LL, Nullstellensatz certificates, HOL Light, dynamic logic
- heisenbug: Positivstellensatz refutations, Kleene's G3, Prawitz's natural deduction, Fitch-style deduction, Robinson resolution calculus

## Rulings
- 2026-12-28 · logics and zero-knowledge systems both count · by: owner (design/vet/prompts-recheck-2026-12-28.md)
