# Scope: Name a programming language designer
id: language-designer · by: claude (draft: the owner may veto any line)

A person (or, for committee-designed languages, a named design group) who created or led the design of a programming language, whether a general-purpose language, a domain-specific language, a markup or query language, or a historical or esoteric one. Designers count whether the language is widely used, academic, retired, or a joke, and whether the work was a solo effort or a team's. Implementers count only when they are credited as designers. The answer is the designer by name (Guido van Rossum), not the language.

## Sub-kinds
- Founders of mainstream languages: Dennis Ritchie (C), Bjarne Stroustrup (C++), Guido van Rossum (Python), James Gosling (Java), Yukihiro Matsumoto (Ruby), Brendan Eich (JavaScript), Rob Pike, Ken Thompson and Robert Griesemer (Go)
- Pioneers and historical designers: John Backus (Fortran), Grace Hopper (FLOW-MATIC), Jean Sammet (FORMAC), John McCarthy (Lisp), Kristen Nygaard and Ole-Johan Dahl (Simula), Niklaus Wirth (Pascal, Modula-2, Oberon)
- Academic and functional language designers: Robin Milner (ML), Simon Peyton Jones and Philip Wadler (Haskell committee), Xavier Leroy (OCaml), Martin Odersky (Scala), Rich Hickey (Clojure), Guy Steele (Scheme, Common Lisp)
- Systems and modern-language designers: Graydon Hoare (Rust), Chris Lattner (Swift), Anders Hejlsberg (Turbo Pascal, C#, TypeScript), Andrew Kelley (Zig), Jeremy Ashkenas (CoffeeScript)
- Scripting and text-processing designers: Larry Wall (Perl), Rasmus Lerdorf (PHP), Roberto Ierusalimschy (Lua), Alfred Aho, Peter Weinberger and Brian Kernighan (AWK)
- Domain-specific, query and markup designers: Donald Chamberlin and Raymond Boyce (SQL), Ken Iverson (APL), Tim Berners-Lee (HTML), Seymour Papert (Logo), Ryan Dahl (Deno's runtime, not a language; see Out)
- Esoteric and hobby designers: Urban Müller (brainfuck), Chris Pressey (Befunge), David Morgan-Mar (Piet)
- Design committees and groups: the ALGOL 60 committee, the CODASYL group (COBOL), Jean Ichbiah's Ada team, the Haskell Committee

## In
- Anyone credited in a language's official docs, Wikipedia infobox, a history-of-programming-languages paper (HOPL) or the language's own spec as designer, creator, or lead designer.
- Co-designers, each by name (Pike, Thompson and Griesemer for Go).
- Designers of DSLs, query languages, shell languages, markup languages that are Turing-incomplete (SQL, HTML, regex syntax) when the source calls them a programming or computer language.
- Designers of historical languages (Plankalkül's Konrad Zuse, Short Code's John Mauchly) and esoteric ones.
- Later lead designers who took over a language's direction (Anders Hejlsberg for C#, Don Syme for F#).
- A design group by its name when no individual is credited (the ALGOL 60 committee).

## Out
- Language implementers or compiler authors not credited with the design (Linus Torvalds, who wrote Linux; Walter Bright counts only because he designed D).
- Maintainers, release managers or contributors to a language's standard library, and members of a standards body who did not design it.
- Authors of frameworks, libraries, runtimes or tools (Ryan Dahl's Node.js and Deno, John Resig's jQuery, Dan Abramov's Redux, DHH's Rails): the language designer is the person behind the language itself.
- Authors of configuration or data formats not called a programming language (Douglas Crockford's JSON, Tom Preston-Werner's TOML) unless the source calls them one.
- Theorists with no language (Alan Turing, Alonzo Church unless counting lambda calculus as a language, which a judge rules out here), and companies or products (Sun Microsystems, Mozilla, JetBrains).
- Language names, paradigms or books (Python, "object-oriented", K&R) given instead of a person.
- Fictional or unverifiable designers, and one-off personal DSLs with no public spec.

## Examples
- off-by-one: Guido van Rossum, Dennis Ritchie, James Gosling, Bjarne Stroustrup, Larry Wall
- npe: Brendan Eich, Anders Hejlsberg, Yukihiro Matsumoto, Niklaus Wirth, John McCarthy
- leak: Rob Pike, Chris Lattner, Martin Odersky, Rich Hickey, Graydon Hoare
- race: Roberto Ierusalimschy, Xavier Leroy, Don Syme, Guy Steele, Ken Iverson
- heisenbug: Urban Müller, Chris Pressey, Jean Sammet, Konrad Zuse, David Morgan-Mar
