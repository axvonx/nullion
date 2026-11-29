# Source audit: language-feature (Name a programming language feature)

Status draft, 54 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## typing discipline and polymorphism · ~8 in bank · 10 verified missing

Missing: gradual typing, dependent types, union types, type erasure, higher-kinded types, subtyping, row polymorphism, parametric polymorphism, existential types, intersection types

- ✓ wiki `Category:Type systems`: 116 entries, 7 already in the bank, 109 new; lists 2 of the missing (gradual typing, subtyping). New: 4D vector, Abstract data type, Abstract graphical data type, Address constant, Advanced Scientific Data Format, Algebraic data type, Anonymous type, Any type, Array, Associative array
- ✓ wiki `Category:Polymorphism (computer science)`: 33 entries, 4 already in the bank, 29 new; lists 3 of the missing (subtyping, row polymorphism, parametric polymorphism). New: Abseil, Ad hoc polymorphism, Allocator, Boost, Bounded quantification, CAPD library, Concept, Generic Image Library, Generics in Java, Intel Array Building Blocks
- ~ github `rust-lang/reference src`: 62 entries, 2 already in the bank, 60 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (subtyping). New: SUMMARY, abi, appendices, attributes, attributes, behavior considered undefined, behavior not considered unsafe, comments, conditional compilation, const eval

## functions and callables · ~6 in bank · 10 verified missing

Missing: currying, partial application, higher-order function, named arguments, keyword-only arguments, call by name, call by reference, function pointer, delegate, method reference

- ✓ wiki `Category:Functional programming`: 259 entries, 6 already in the bank, 253 new; lists 3 of the missing (currying, partial application, higher-order function). New: *Lisp, A Sharp, A normal form, APL, ATS, Actant, Agda, Algebraic data type, Allegro Common Lisp, Anamorphism
- ✓ wiki `Category:Subroutines`: 99 entries, 10 already in the bank, 89 new; lists 4 of the missing (currying, higher-order function, function pointer, delegate). New: Aggregate function, Binary safe, Blocks, Call site, Call stack, Call with current continuation, Callable object, Callback, Calling convention, Constructor
- ✗ local `src/cpython/Doc/reference`: no such path under ~/nullion-corpora

## control flow constructs · ~6 in bank · 10 verified missing

Missing: defer statement, guard statement, labeled break, do-while loop, fallthrough, short-circuit evaluation, try-with-resources, finally clause, setjmp/longjmp, with statement

- ✓ wiki `Category:Control flow`: 161 entries, 13 already in the bank, 148 new; lists 1 of the missing (short-circuit evaluation). New: Aggregate function, Anonymous recursion, Bar recursion, Binary safe, Blocks, Boolean flag, Branch, Branch table, Brute force search, COMEFROM
- ✗ local `src/cpython/Doc/reference`: no such path under ~/nullion-corpora
- ~ github `rust-lang/reference src`: 62 entries, 2 already in the bank, 60 new (shares almost nothing with the bank: probably not a list of this category). New: SUMMARY, abi, appendices, attributes, attributes, behavior considered undefined, behavior not considered unsafe, comments, conditional compilation, const eval

## data definition and aggregates · ~7 in bank · 10 verified missing

Missing: record, tagged union, algebraic data type, bit field, union, reference, option type, value type, sum type, flexible array member

- ✓ wiki `Category:Data types`: 143 entries, 7 already in the bank, 136 new; lists 5 of the missing (record, tagged union, algebraic data type, reference, option type). New: 4D vector, Abstract data type, Abstract graphical data type, Address constant, Advanced Scientific Data Format, Algebraic data type, Alternation, Anonymous type, Any type, Array
- ~ github `rust-lang/reference src`: 62 entries, 2 already in the bank, 60 new (shares almost nothing with the bank: probably not a list of this category). New: SUMMARY, abi, appendices, attributes, attributes, behavior considered undefined, behavior not considered unsafe, comments, conditional compilation, const eval

## operators and syntactic sugar · ~2 in bank · 10 verified missing

Missing: null coalescing operator, optional chaining, safe navigation operator, pipe operator, walrus operator, spaceship operator, user-defined literal, elvis operator, raw string literal, tagged template

- ✓ wiki `Category:Operators (programming)`: 65 entries, 1 already in the bank, 64 new; lists 3 of the missing (null coalescing operator, safe navigation operator, elvis operator). New: Alternation, Arithmetic shift, Assignment, Assignment operator, Augmented assignment, Barrel shifter, Bitwise operation, Bitwise ternary logic instruction, Boolean expression, Comma operator
- ✗ wiki `Category:Syntax (programming languages)`: no such category in the local index
- ~ github `rust-lang/reference src`: 62 entries, 2 already in the bank, 60 new (shares almost nothing with the bank: probably not a list of this category). New: SUMMARY, abi, appendices, attributes, attributes, behavior considered undefined, behavior not considered unsafe, comments, conditional compilation, const eval

## object model and memory lifetime · ~7 in bank · 9 verified missing

Missing: mixin, trait, virtual function, method overriding, constructor, prototype-based inheritance, reference counting, RAII, weak reference

- ✓ wiki `Category:Object-oriented programming`: 342 entries, 7 already in the bank, 335 new; lists 3 of the missing (mixin, virtual function, constructor). New: ABAP, ASCEND, ATS, Abstraction, Actian NoSQL Object Database, Active Oberon, Actor, AgentSheets, Aldor, Allegro Common Lisp
- ✗ wiki `Category:Garbage collection (computer science)`: no such category in the local index
- ✓ wiki `Category:Memory management`: 185 entries, 2 already in the bank, 183 new; lists 2 of the missing (reference counting, weak reference). New: .bss, 3 GB barrier, A20 line, Adaptive replacement cache, Address Windowing Extensions, Alan Jay Smith, Automatic Reference Counting, Automatic variable, Average memory access time, B5000 instruction set

## concurrency and asynchrony · ~4 in bank · 9 verified missing

Missing: goroutine, channel, green thread, fiber, future, promise, software transactional memory, select statement, actor model

- ~ wiki `Category:Concurrency (computer science)`: 208 entries, 2 already in the bank, 206 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (actor model). New: ABA problem, ACID, API Calculus, Active object, Actor model, Actor model and process calculi, Actor model implementation, Actor model later history, Actor model middle history, Actor model theory
- ✓ local `src/cpython/Doc/library`: 351 entries, 4 already in the bank, 347 new; lists 1 of the missing (future). New: asyncio eventloop, asyncio runner, time, msvcrt, email.iterators, hashlib, asyncio threading, venv, superseded, os.path

## metaprogramming and macros · ~6 in bank · 8 verified missing

Missing: hygienic macro, C++ templates, constexpr, eval, annotations, quasiquotation, procedural macro, compile-time evaluation

- ~ wiki `Category:Metaprogramming`: 23 entries, 0 already in the bank, 23 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (hygienic macro). New: C to HDL, Code motion, Compiler compiler, DMS Software Reengineering Toolkit, Expression templates, Hygienic macro, JetBrains MPS, Language workbench, MacroML, Metaprogramming
- ✗ wiki `Category:Macro (computer science)`: no such category in the local index
- ✓ local `src/llvm/llvm/docs`: 242 entries, 3 already in the bank, 239 new. New: MCJIT creation, StackMaps, HowToUpdateDebugInfo, HowToSubmitABug, LFI, GitBisecting, CIBestPractices, MarkedUpDisassembly, Instrumentor, Vectorizers

## iteration and sequence expressions · ~6 in bank · 6 verified missing

Missing: generator expression, range-based for loop, for-each loop, yield statement, spread operator, stream

- ✓ wiki `Category:Programming constructs`: 394 entries, 19 already in the bank, 375 new. New: 1 in 3 SAT, 4D vector, AND gate, Absorption law, Abstract data type, Abstract graphical data type, Access modifiers, Address constant, Advanced Scientific Data Format, Advice
- ✗ local `src/cpython/Doc/reference`: no such path under ~/nullion-corpora

## modules and scoping · ~2 in bank · 6 verified missing

Missing: package, import statement, export statement, include directive, using directive, visibility modifier

- ✗ wiki `Category:Scope (computer science)`: no such category in the local index
- ✗ local `src/cpython/Doc/reference`: no such path under ~/nullion-corpora
