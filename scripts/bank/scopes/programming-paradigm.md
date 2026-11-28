# Scope: Name a programming paradigm
id: programming-paradigm · by: claude (draft: the owner may veto any line)

A named style or model of programming, the way experts say it in a language's docs, a textbook or a paper: the thing a program is organised around, such as objects, functions, logic, actors or dataflow. Any language, current or historical, counts, and so does a paradigm a language is built around even when it is also used in other languages. The prompt asks for the kind of programming, not a language, a library, a feature or a pattern.

## Sub-kinds
- imperative and procedural: Fortran, ALGOL, Pascal, structured programming
- object-oriented: Simula, Smalltalk, prototype-based (Self, JavaScript's model), class-based
- functional: ML, Haskell, Scheme, lambda calculus, Erlang's functional core
- logic: Prolog, Datalog, miniKanren, answer set programming
- declarative and constraint: SQL's declarative style, constraint logic programming, MiniZinc, Oz
- concurrent and message-passing: actor model (Erlang, Akka), CSP (occam, Go's channels), Linda tuple spaces, process calculi (pi-calculus)
- dataflow and reactive: Lustre, Lucid, synchronous languages (Esterel), reactive programming (Rx)
- array and stack-based: APL, J, K, Forth, Factor, concatenative programming
- aspect-oriented, generic and metaprogramming: AspectJ, generic programming (STL), multi-stage programming, term rewriting
- research and niche models: reversible computing (Janus), quantum programming (Q#, Quipper)

## In
- Any paradigm name that experts use for a style or model of computation: "functional programming", "actor model", "reversible computing".
- Historical and academic models, if a paper or textbook names them: "term rewriting", "process calculus".
- A paradigm named by a language's own docs as the basis of the language: "Erlang's actor model" counts as "actor model".

## Out
- Languages by name (Python, Haskell): the paradigm is functional, not Haskell.
- Design patterns and architectures (MVC, singleton, observer, microservices, dependency injection).
- Language features and techniques (closures, generators, recursion, pattern matching, memoisation).
- Type systems (dependent types, gradual typing, linear types): these classify types, not styles of programming.
- Libraries, APIs and framework calls (Promise, std::async, React, the Node event loop).
- Adjectives and slang about a language ("Pythonic", "idiomatic Rust").

## Examples
- off-by-one: functional, object-oriented, imperative, procedural, declarative
- npe: reactive, dataflow, actor model, array programming, concatenative
- leak: aspect-oriented, constraint, term rewriting, multi-stage, logic
- race: CSP, transactional, synchronous, Linda tuple spaces, process calculus
- heisenbug: reversible, quantum, Petri-net-based, homoiconic, stream-processing
