# Scope: Name a design pattern
id: design-pattern · by: claude (draft: the owner may veto any line)

A named, reusable object-oriented design solution to a recurring design problem, as catalogued in the Gang of Four book or a published pattern language such as POSA or Fowler's enterprise patterns. This includes migration and architectural patterns a catalogue names and C++ idioms: no principles, anti-patterns, algorithms, language features, tools or non-software patterns.

## Sub-kinds
- GoF creational patterns: Singleton, Factory Method, Abstract Factory, Builder, Prototype.
- GoF structural patterns: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy.
- GoF behavioral patterns: Observer, Strategy, Command, Iterator, Visitor, Chain of Responsibility, Memento, State, Template Method.
- Concurrency and enterprise patterns from published pattern languages: Monitor Object and Active Object (POSA), Publish-Subscribe (POSA), Repository and Unit of Work (Fowler's Patterns of Enterprise Application Architecture), Model-View-Controller (POSA).
- Migration and architectural patterns from the same literature: strangler fig (Fowler's incremental replacement of a legacy system), Broker (POSA).
- C++ idioms named as design solutions: curiously recurring template pattern (CRTP), Pimpl (pointer to implementation).

## In
- Architectural and cloud patterns that a published catalogue names as patterns (event sourcing, strangler fig).
- Patterns named in the GoF book, the POSA series, Fowler's enterprise and migration writing, and Hohpe and Woolf's Enterprise Integration Patterns.
- The pattern's name, as people say it, with or without its qualifier (Observer, "the Observer pattern").
- Patterns used across many languages, plus language-specific idioms that the C++ literature names as patterns.

## Out
- Anti-patterns and code smells: god object, spaghetti code, lava flow, singleton abuse.
- Principles and rules: SOLID, DRY, KISS, Law of Demeter, Liskov substitution principle.
- Refactorings: Extract Method, Replace Conditional with Polymorphism.
- Algorithms and data structures: quicksort, hash table, B-tree, Dijkstra.
- Language features and library types: Python decorator syntax, Java's Iterator interface, lambda, a library class named after a pattern.
- Methods and processes: Agile, Scrum.
- Tools and frameworks that implement or detect patterns: Spring, UML editors, pattern-detection linters.
- Non-software pattern languages: Christopher Alexander's building patterns, visual design patterns.
- Per-instance class names that merely embody a pattern, such as UserFactory or OrderObserver.

## Examples
- off-by-one: Adapter, Observer, Singleton, Decorator, Facade
- npe: Iterator, Strategy, Command, Proxy, Visitor
- leak: Flyweight, Memento, Prototype, Composite, Bridge
- race: Monitor Object, Active Object, Publish-Subscribe, Unit of Work, Broker
- heisenbug: curiously recurring template pattern, strangler fig, Abstract Factory, Chain of Responsibility, Model-View-Controller
