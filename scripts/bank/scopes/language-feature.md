# Scope: Name a programming language feature
id: language-feature · by: claude (draft: the owner may veto any line)

A named construct or capability of a programming language, as its manual, specification or a research paper describes it: a syntactic form, type-system feature, control mechanism, evaluation rule or abstraction mechanism. Covers designs and named primitives from any language, current or historical, across functional, systems, scripting and academic languages. Answers name the feature itself, not the language it appears in.

## Sub-kinds
- control constructs: coroutines, generators, continuations (call/cc), labelled break, exceptions
- types and abstraction: generics, union types, typeclasses, traits, mixins, multiple dispatch
- null and error handling: nullable types, optional chaining, option types, result types, sum types
- memory and resource discipline: ownership and borrowing, linear types, region types, weak references, unowned references, finalizers
- metaprogramming: hygienic macros, templates, reflection, decorators, quasiquotation
- concurrency primitives: futures, channels, actors, software transactional memory, async/await
- evaluation and binding: lazy evaluation, call-by-name, dynamic scope, closures, lambdas

## In
- Paradigms and capabilities a language is said to support (functional programming, pattern matching, garbage collection).
- Any language, current or historical: Haskell, Rust, Lisp, C++, Python, Ada, Scheme and others count equally.
- Constructs a language specification or manual defines as part of the language, even when implementations vary.
- Named primitives from research papers on language design, such as effect handlers or delimited continuations.

## Out
- Compilers, interpreters, parser generators, linkers, assemblers, build systems, package managers, IDEs, linters, debuggers.
- Functions, built in or from a library: `map`, `std::vector`, `list.sort`, and compiler built-ins called like functions (Zig's `@sin`, `@ceil`, `@shuffle`; GCC's `__builtin_*`).
- Language names on their own (Python, Rust), and language versions.
- Single types, operators, keywords and punctuation spelled as code (`c_int`, `u0`, `else`, `->`, `:=`), unless people use that spelling as the name of a construct (`defer`, `goto`, `comptime`, `sizeof`, `async`).
- Section headings and descriptions from a manual ("Struct Naming", "Locally-scoped global variables").
- Compiler optimisations and implementation techniques (inlining, register allocation) unless a language specification names them as a feature.
- Compiler error messages and warnings.
- Per-instance names: one program's function, variable or type.
- Configuration keys and command-line flags.

## Examples
- off-by-one: lambda, enum, generics, foreach, closure
- npe: nullable types, optional chaining, option types, sum types, result types
- leak: weak references, finalizers, unowned references, region types, ownership types
- race: futures, channels, actors, software transactional memory, async/await
- heisenbug: continuations, lazy evaluation, dynamic scope, delimited continuations, effect handlers
