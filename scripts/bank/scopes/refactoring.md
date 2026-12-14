# Scope: Name a refactoring
id: refactoring · by: claude (draft: the owner may veto any line)
source kinds: press

A named refactoring is a behaviour-preserving change to code or a database schema that has a name in a catalogue, book, paper or tool and is used as a term by practitioners, such as Extract Method, Introduce Null Object, Strangler Fig or Split Table. It covers Fowler's catalogue and its editions, Opdyke's 1992 thesis, Hammant's and Fowler's migration patterns, and Ambler and Sadalage's database refactorings. The answer is the name people use for the change, not the code it produces or the command that triggers it.

## Sub-kinds
- catalogue refactorings: Fowler's Refactoring (1999, 2018) names such as Extract Method, Inline Variable, Replace Temp with Query, Split Loop
- class and member moves: Move Method, Pull Up Field, Push Down Method, Extract Superclass, Replace Inheritance with Delegation
- data and encapsulation: Encapsulate Field, Replace Primitive with Object, Introduce Parameter Object, Introduce Null Object
- naming: Rename Method, Rename Variable, Change Function Declaration
- conditionals and control flow: Decompose Conditional, Replace Conditional with Polymorphism, Replace Nested Conditional with Guard Clauses
- migration patterns: Strangler Fig (Fowler), Branch by Abstraction (Hammant), Parallel Change (expand and contract)
- database refactorings: Ambler and Sadalage's Split Table, Introduce Surrogate Key, Rename Column

## In
- Named refactorings from Fowler's catalogue and its editions, and from Opdyke's 1992 thesis.
- Named migration and database refactorings from Fowler, Hammant, Ambler and Sadalage, and from talks and articles that give them a name.
- Refactoring names that are established terms, including those shown in IDE menus (Extract Method, Rename).

## Out
- Ad-hoc edits no one names, such as renaming foo to bar.
- Code smells: Long Method, Shotgun Surgery, Feature Envy.
- Design patterns: Factory Method, Visitor, Strategy.
- Keyboard shortcuts, command IDs and refactoring API calls.
- Tools and products: ReSharper, Rope, IntelliJ.
- The generic words refactor, cleanup and tidy-up.
- Codemods and migration scripts that have no established name.

## Examples
- off-by-one: Rename Method, Extract Method, Inline Variable, Extract Variable
- npe: Introduce Null Object, Replace Conditional with Polymorphism, Replace Nested Conditional with Guard Clauses
- leak: Encapsulate Field, Replace Inheritance with Delegation, Extract Interface, Split Table
- race: Branch by Abstraction, Parallel Change, Strangler Fig
- heisenbug: Split Loop, Replace Loop with Pipeline, Decompose Conditional
