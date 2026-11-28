# Scope: Name a computational model
id: computational-model · by: claude (draft: the owner may veto any line)

A formal or named abstraction of how computation happens: a machine, calculus, or system of rules that defines what can be computed and how, as used in theory, a textbook, or a research paper. It covers the classic theoretical models and the named models practitioners use to reason about concurrency, dataflow, and hardware. It does not cover programming languages, chips, algorithms, or the complexity classes that are measured against these models.

## Sub-kinds
- automata: finite automaton, pushdown automaton, linear bounded automaton, Turing machine, cellular automaton
- machine models: random access machine (RAM), register machine, counter machine, Kolmogorov-style machine
- calculi: lambda calculus, combinatory logic, pi-calculus, CCS, CSP
- concurrency models: actor model, Petri net, process calculus, bulk synchronous parallel (BSP)
- dataflow models: Kahn process network, synchronous dataflow, dataflow model
- circuit models: Boolean circuit, sorting network, quantum circuit model, reversible circuit
- neural models: perceptron, Hopfield network, spiking neural network
- other formal models: chemical reaction network, rewriting system, Post correspondence model, Markov chain model of computation

## In
- Named models from theory and textbooks, even when their names are not famous outside academia (Kahn process network, linear bounded automaton).
- Models from practice that are named as abstractions of computation, such as MapReduce's programming model or the actor model.
- Named variants and families that experts treat as distinct models (nondeterministic and alternating Turing machines).

## Out
- Programming languages and their paradigms (Python, Haskell, functional programming): these are languages, not models. Lambda calculus is in.
- Specific chips, ISAs and architectures (x86, ARM, RISC-V, Harvard architecture).
- Algorithms and data structures (Dijkstra's algorithm, B-tree, quicksort).
- Complexity classes and results (P, NP, PSPACE, the halting problem, Church–Turing thesis).
- Software products and simulators (JFLAP, Simulink, a particular runtime).
- Generic words (model, system, machine) without a named formal definition.

## Examples
- off-by-one: Turing machine, finite automaton, lambda calculus, Game of Life, Petri net
- npe: RAM model, pushdown automaton, Kahn process network, cellular automaton, perceptron
- leak: actor model, pi-calculus, bulk synchronous parallel, Hopfield network, chemical reaction network
- race: synchronous dataflow, CSP, quantum circuit model, sorting network, spiking neural network
- heisenbug: linear bounded automaton, combinatory logic, reversible circuit, Post correspondence model, counter machine
