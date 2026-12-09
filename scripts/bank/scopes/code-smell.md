# Scope: Name a code smell
id: code-smell · by: claude (draft: the owner may veto any line)

A named pattern of poor code design, or a named symptom of it, in any programming language or codebase. The name comes from Fowler and Beck's *Refactoring* catalogue, a named anti-pattern (AntiPatterns, the Wikipedia list), a named folk smell that experts use in talk or writing, or a paper or tool's own named smell (test smells, for example). Players name the smell itself, not the bug it causes or the fix for it.

## Sub-kinds
- Bloaters: Long Method, Large Class (God Class), Long Parameter List, Data Clumps, Primitive Obsession
- Object-orientation abusers: Switch Statements, Refused Bequest, Temporary Field, Alternative Classes with Different Interfaces
- Change preventers: Divergent Change, Shotgun Surgery, Parallel Inheritance Hierarchies
- Dispensables: Duplicated Code, Dead Code, Lazy Class, Data Class, Speculative Generality, Comments as Deodorant
- Couplers: Feature Envy, Inappropriate Intimacy, Message Chains, Middle Man, Incomplete Library Class
- Folk and anti-pattern smells: Spaghetti Code, Lava Flow, Golden Hammer, Cargo Cult Programming, Copy-Paste Programming, Boat Anchor, Action at a Distance, Yo-yo Problem
- Domain smells that experts name: test smells (Assertion Roulette, Mystery Guest, Eager Test), database smells, CSS and SQL smells

## In
- Any smell named in *Refactoring*, the AntiPatterns books, the Wikipedia list or a named paper, in any language.
- Folk names that programmers use for a smell in talk or writing (Spaghetti Code, Cargo Cult Programming).
- Smells named for a domain, such as test smells, as long as the name is a standard name for a kind of problem, not one tool's rule.
- Deep Nesting (align 2026-12-09: Widely named smell (arrow code); a named symptom of poor design, fair to include.)

## Out
- Bugs and error classes: null dereference, off-by-one error, race condition, memory leak. These are the failures a smell may cause, not the smell.
- Refactorings and cures: Extract Method, Rename Variable, Move Method.
- Design patterns (Singleton, Observer, Visitor) and principles (SOLID, DRY, YAGNI, KISS).
- Metrics: cyclomatic complexity, lines of code, coupling counts, cognitive complexity.
- Linter and tool rule names, check IDs and config keys (ESLint `no-param-reassign`, PMD `ExcessiveMethodLength`).
- Vague labels: "bad code", "messy code", "technical debt" (a metaphor, not a named smell), "code rot".
- Gotchas that experts do not call smells (Python's mutable default argument, JavaScript's `==` coercion).
- Specific instances: "the 3,000-line handler in checkout.py".

## Examples
- off-by-one: Duplicated Code, Long Method, Dead Code, Magic Number, God Class
- npe: Feature Envy, Message Chains, Lazy Class, Middle Man, Refused Bequest
- leak: Speculative Generality, Lava Flow, Temporary Field, Boat Anchor
- race: Divergent Change, Shotgun Surgery, Parallel Inheritance Hierarchies, Yo-yo Problem
- heisenbug: Action at a Distance, Cargo Cult Programming, Alternative Classes with Different Interfaces, Incomplete Library Class

## Rulings
- 2026-12-09 · Deep Nesting is in · by: align (two Sonnet calls agreed) · owner may veto
