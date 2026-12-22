# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: programming language, language feature, compiler, semantics.

## language-feature

15 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| type inference | 0 | 29 | 141 | 0.80 | npe | counts | npe | — |
| static typing | 0 | 22 | 167 | 0.80 | npe | counts | off-by-one | — |
| coroutine | 0 | 5 | 24 | 0.80 | npe | counts | leak | — |
| dynamic dispatch | 0 | 1 | 13 | 0.48 | womm | pin | npe | — |
| list comprehension | 0 | 1 | 4 | 0.35 | npe | judge | npe | — |
| set comprehension | 0 | 0 | 7 | 0.26 | npe | judge | npe | — |
| implicit coercion | 0 | 0 | 3 | 0.17 | npe | judge | npe | — |
| static polymorphism | 0 | 0 | 2 | 0.14 | womm | pin | leak | — |
| dictionary comprehension | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| derive macro | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| generator-based coroutine | 0 | 0 | 1 | 0.09 | bitflip | pin | race | — |
| preprocessor macro ⚠ no evidence | 2 | 0 | 0 | 0.00 | npe | judge | npe | — |
| function-like macro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| attribute macro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| concept-based polymorphism ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-27 23:06 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/language-feature.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (generator-based coroutine; static polymorphism, dynamic dispatch): the owner vets them
- scripts/bank/obvious-draft/language-feature.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| obvious coverage | PASS | 47/47 obvious answers accepted |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 53/54 answers have a verified link (98%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 54 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 17 | 17 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 30 | 30 |
| Memory leak | 3 | 3 |
| Race condition | 1 | 1 |
| Heisenbug | 0 | 0 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## language-feature
_Name a programming language feature_

Works on my machine:
- [ ] type inference
- [ ] dynamic dispatch
- [ ] static polymorphism
- [ ] concept-based polymorphism
- [ ] generator-based coroutine
- [ ] coroutine
- [ ] other: 

Bit Flip:
- [ ] concept-based polymorphism
- [ ] generator-based coroutine
- [ ] attribute macro
- [ ] static polymorphism
- [ ] implicit coercion
- [ ] function-like macro
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 3 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 7 |
| obvious | done | 31 |
| dupes | done | 0 |
| links | done | 21 |
| precision | done | 23 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): algebraic effects, delimited continuations, multiple dispatch, macro hygiene.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/language-feature.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (61): Access modifiers, Advice, Arithmetic shift, Assignment, Autoload, Block, Boxing, Class, Constant, Constructor, Continuations, Continue statement, Control flow, Declaration, Docstring, eval, Expression, fexpr, Flow-sensitive typing, fold, Forward declaration, Function, Higher-order function, Identifier, Include directive, Join point, Keyword, lvalue, Label, Literal, Loop, Map, Metatable, Mixin, Monitor, Operator, Option type, Parameter passing, Postcondition, Precondition, Property, rvalue, Range, Recursion, Reference, Scope, Statement, Subroutine, Tacit programming, Type alias, Type class, Type introspection, Type variable, Type variance, Variable, Variable shadowing, Variable-length array, Variadic function, Zahn's construct, Goal-directed evaluation, String scanning.
- Folded into an existing answer as an alias (1): Parameterized macro -> preprocessor macro.
- Rejected to design/inbox-rejected/language-feature.md: 2.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:04 UTC (Sonnet; precision check 8/10, second sample 8/10; flagged (stayed in the Inbox): Typing (Generic bare word; not a distinct named feature (static/dynamic typing are the kinds). Also overlaps with Type safety and typing discipline entries.); Object-capability model (Real, but it is a security model rather than a language feature in itself; though listed in the Rosetta comparison table, it is a neighbouring-domain concept. Specialist tier otherwise fits.); Imperative programming (A programming paradigm rather than a language feature or construct; listed on Rosetta Code table as a paradigm column, so out of scope for the prompt.); Implicitly typed lambda expression (Rosetta Code's Typing/Expression/Implicit is a category page about implicit typing of expressions, not a named lambda feature; the answer is a rephrased description. Implicit typing or lambda expression would be the real names.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/language-feature.md: 12.
- Left for you in the Inbox: 72 (72 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (185): Delimited continuation, Predeclared identifier, Regular expression, Symbol, Anaphoric macro, Array slicing, Assignment operators, COMEFROM, Call by object reference, Data type, Dynamic variable, Evaluation strategy, Fat comma, Here document, Immediately invoked function expression, Late binding, Structured Exception Handling (SEH), Monkey patch, Name binding, Occurs check, Pass by reference, Pass by value, Reserved word, Run-time type information, Type punning, Typing, Duck typing, Nominal typing, Structural typing, Explicitly typed lambda expression, Implicitly typed lambda expression, Type safety, Strong typing, Weak typing, Hoisting, Array, Aspect-oriented programming, Co-expression, Communicating event loops, Concatenative programming, Concurrency, Control structures, Dataflow programming, Declarative programming, Event-driven programming, Functional programming, Imperative programming, Object-capability model, Object-oriented programming, Procedural programming, Abstract type, Ad hoc polymorphism, Argument-dependent name lookup, Assignment operator, Attribute, Augmented assignment, Automatic variable, Autovivification, Blocks, Bounded quantification, C++/CX, CAR and CDR, C preprocessor, Call-with-current-continuation, Callable object, Class variable, Coarray Fortran, Comma operator, Command substitution, Common Lisp Object System, Compile-time function execution, Composite data type, Concept, Conditional, Cons, constexpr, Copy constructor, Covariant return type, Cut, decltype, Default argument, Dependent type, Diamond operator, Digraphs and trigraphs, Double dispatch, ECMAScript for XML, Effect system, Elvis operator, Escape sequences in C, Exception chaining, Extension method, External variable, FLWOR, First-class citizen, First-class function, Flexible array member, Friend class, Friend function, Function composition, Function object, Function pointer, Futures and promises, Generic function, Generics in Java, Global variable, Gradual typing, Guard, Higher-order message, Hindley–Milner type system, Hollerith constant, IIf, Increment and decrement operators, Indexer, Inline, Inline assembly, Inner class, JSX, Java annotation, LINQ, Let expression, Local variable, long double, Magic quotes, Manifest typing, Metaclass, Method cascading, Method overriding, Move assignment operator, Nested function, Null coalescing operator, Nullable type, Off-side rule, ORDER BY, Partial application, Partial template specialization, Placement new, P/Invoke, Pointcut, Polymorphic recursion, #pragma once, Primitive wrapper class, Quasi-quotation, Ravenscar profile, Refinement type, Relational operator, Row polymorphism, Safe navigation operator, Scope resolution operator, Select, Session type, Short-circuit evaluation, sizeof, Special member functions, static, static_cast, static import, Static variable, strictfp, String literal, Template, Template Haskell, Ternary conditional operator, this, Trailing return type, Trait, Type constructor, Type conversion, Type qualifier, typedef, typename, typeof, Uniform function call syntax, Uniqueness type, Unit type, Value semantics, Variadic macro, Variadic template, Virtual function, Virtual inheritance, Virtual thread, Void safety, Void type, volatile, Wildcard, XML literals.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/language-feature.md: 5.
- Left for you in the Inbox: 45 (44 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:15 UTC (Sonnet; its 25 unsure to Opus, which answered 25; precision check 9/10; flagged (stayed in the Inbox): Alias (Source line says a feature of SQL (column/table alias); generic word naming an SQL feature, not a clearly distinct language feature, and the article is a disambiguation page. Too generic.))

- Accepted into their suggested tiers as (auto), no source names them (24): Fiber, Fixed-point combinator, Operators, Repeat loop, Type compatibility, Path expression, Tagged pointer, Two-dimensional pattern matching, Aspect, Concepts, Direct mode, Field specification, HAVING, Java Platform Module System, JOIN, Nullary constructor, PEEK and POKE, PL/I preprocessor, Predication, SQL/PSM, Set operations, Signals and slots, Thunk, User-defined function.
- Folded into an existing answer as an alias (1): Data types -> Data type.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/language-feature.md: 16.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:09 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 5/6; flagged (stayed in the Inbox): Alias (The evidence is an SQL alias (a feature of SQL, a query language) from a disambiguation page; 'Alias' alone is a generic name, not a clear named language construct, and it is ambiguous.))

- Accepted into their suggested tiers as (auto), no source names them (5): Abstract data types, Type systems, Encapsulation, If statement, Promise.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/language-feature.md: 0.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
