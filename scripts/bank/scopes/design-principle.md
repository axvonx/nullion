# Scope: Name a software design principle
id: design-principle · by: claude (draft: the owner may veto any line)

A named principle that guides how software is designed, structured, secured or evolved, the kind a textbook, paper, standard or project's docs cite by name: DRY, SOLID, least privilege, Conway's law. It must be a principle, not a specific technique, pattern or concept. Accepted answers are the names people use for the principle, with aliases for common variants (SOLID's parts, "Liskov substitution" for "Liskov substitution principle"). Named laws that describe how software or teams behave count when a design or engineering source calls them principles.

## Sub-kinds
- Object-oriented: SOLID (single responsibility, open-closed, Liskov substitution, interface segregation, dependency inversion), Law of Demeter, Tell, don't ask
- Simplicity: DRY (don't repeat yourself), KISS (keep it simple), YAGNI (you aren't gonna need it), Occam's razor as applied to code
- Modularity and coupling: separation of concerns, information hiding (Parnas), Hollywood principle, command–query separation
- Robustness and interfaces: Postel's law (robustness principle), principle of least astonishment, fail-fast
- Security: principle of least privilege, complete mediation, fail-safe defaults, defence in depth (Saltzer and Schroeder)
- Organisations and evolution: Conway's law, Brooks's law, Gall's law, Tesler's law (conservation of complexity)
- Performance: mechanical sympathy, principle of locality, Amdahl's law as applied to design choices
- Data: single source of truth, the principle of least surprise for data shapes (only when a design source names it)

## In
- Principles, rules of thumb and laws stated as design guidance, in any language or field of software (systems, networking, security, UI, databases).
- Names from the originator's paper or book, or from a project's own docs, even if the principle is also in folklore.
- Historical principles (Saltzer and Schroeder, Parnas) as much as modern ones.

## Out
- Design patterns and architectures (Observer, MVC, microservices, hexagonal): a different prompt.
- Anti-patterns and code smells (God object, spaghetti code, lava flow, shotgun surgery).
- Concepts with no principle name (abstraction, encapsulation, cohesion, coupling, modularity) unless a named principle wraps them, like information hiding.
- Unnamed maxims and quotes, even when attributed to someone ("premature optimisation is the root of all evil").
- Coding style and lint rules (naming conventions, 80-column limits, "no magic numbers").
- Book titles, essays and manifestos (Clean Code, No Silver Bullet, the Agile Manifesto) unless the principle has its own name.
- Process methods (Scrum, Kanban, Extreme Programming): project management, not design.
- Specific API calls, library names and tools.

## Examples
- off-by-one: DRY, KISS, YAGNI, SOLID
- npe: Law of Demeter, Postel's law, Tell, don't ask
- leak: principle of least privilege, information hiding, command–query separation
- race: Conway's law, Brooks's law, Tesler's law
- heisenbug: Gall's law, complete mediation, mechanical sympathy
