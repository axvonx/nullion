# Scope: Name an architectural pattern
id: architectural-pattern · by: claude (draft: the owner may veto any line)

A named way to structure a whole software system or a major part of one, such as how its components are split, how they talk, or how data flows between them. It covers the styles and designs catalogued in architecture literature (Buschmann et al.'s *Pattern-Oriented Software Architecture*, Fowler's *Patterns of Enterprise Application Architecture*, cloud and distributed-systems references) and the named architectures that real codebases, their docs and papers use. Accepted answers are the pattern's name or its common aliases; the answer's scope is the system's shape, not the code inside one class.

## Sub-kinds
- Layering and boundaries: layered (n-tier, three-tier), hexagonal (ports and adapters), onion, clean architecture
- Component and UI structure: MVC, MVP, MVVM, model-view-update, pipe and filter, microkernel (plug-in architecture)
- Distribution and deployment: client-server, peer-to-peer, microservices, service-oriented architecture (SOA), monolith (monolithic architecture), space-based architecture, cell-based architecture
- Event and messaging: event-driven architecture, publish-subscribe, broker topology, staged event-driven architecture (SEDA)
- Data flow and storage: CQRS, event sourcing, lambda architecture, kappa architecture, blackboard
- Concurrency and actors: actor model, reactor, leader-follower
- Shared-state and coordination: shared-nothing architecture, tuple space, master-worker

## In
- Named architectural styles and patterns from the literature, the pattern catalogues and vendor reference architectures that are in common use (layered, microservices, CQRS, blackboard).
- Named variants with their own name in use (clean architecture, space-based architecture, Kappa architecture), and aliases for the same pattern ("ports and adapters" for hexagonal).
- Patterns that take their name from a system, when people say the system's name for the pattern (the Unix pipeline as "pipe and filter", Erlang's "let it crash" is out, the Erlang process model is in).

## Out
- Design patterns of the class or object level (Singleton, Observer, Factory, Strategy, Decorator): these are GoF design patterns, not architectural patterns.
- Idioms and coding techniques (dependency injection, copy-on-write, double buffering, RAII).
- Principles and qualities (separation of concerns, SOLID, DRY, scalability, high availability, Conway's law).
- Products, frameworks and platforms (Spring, Rails, Kubernetes, Kafka, AWS Lambda): tools that implement a pattern are not the pattern.
- Notations and diagram languages (UML, C4, ArchiMate).
- One team's or one product's own architecture ("the Netflix stack", "Twitter's architecture") and any named instance of a system.
- Generic words that name no pattern on their own ("architecture", "layer", "service", "design").

## Examples
- off-by-one: MVC, microservices, layered architecture, client-server
- npe: event sourcing, pipe and filter, hexagonal architecture, microkernel
- leak: blackboard, CQRS, service-oriented architecture, lambda architecture
- race: actor model, staged event-driven architecture, broker topology, leader-follower
- heisenbug: space-based architecture, cell-based architecture, tuple space, shared-nothing architecture
