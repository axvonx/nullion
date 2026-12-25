# Rejected from the architectural-pattern Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Retry | Retry pattern [ 7 ] (suggested: leak) — Retry is a resilience technique, not system structure.
- Throttling (suggested: npe) — Throttling is a resource-control technique, not system structure.

## 2026-12-07

- Retry (suggested: leak) — Retry is a cloud resiliency/code-level technique, not a whole-system structure.

## 2026-12-18

- Messaging (suggested: npe) — Generic word naming a category, not one specific pattern.
- Rate Limiting (suggested: leak) — Traffic-control technique, not a system structure.
- Collaboration-oriented architecture (suggested: heisenbug) — Jericho Forum security approach, not a system-structure pattern.
- Component-based Scalable Logical Architecture (suggested: heisenbug) — CBSLA is an obscure named architecture of one product, not a common pattern.
- Windows DNA (suggested: race) — Windows DNA is a Microsoft product-specific architecture, out of scope.
- Zero trust architecture (suggested: race) — Security model and principle, not a software system structure.

## 2026-12-22

- Acceptor-Connector (suggested: race) — POSA concurrency design pattern, component-level, not whole-system architecture
- Active Object (suggested: race) — Concurrency design pattern at object level, not system architecture
- Request-Reply (suggested: npe) — Messaging interaction idiom, not whole-system architecture
- Screaming Architecture (suggested: race) — Robert Martin's principle about intent-revealing structure, not a pattern
- Supervising Controller (suggested: race) — Fowler UI presentation pattern at class level, not whole-system

## 2026-12-23

- Data lake (suggested: leak) — A kind of storage repository, not a system-structuring pattern
- Multi-agent system (suggested: npe) — Broad research field and system kind, not a named pattern
- Bounded context (suggested: leak) — DDD modelling boundary concept, not a system-structure pattern
- Data Vault (suggested: race) — Data warehouse modelling methodology, not software system architecture
- Gossip dissemination (suggested: heisenbug) — Communication protocol technique, not system structure
- Monitor object (suggested: heisenbug) — Object-level concurrency pattern, out per scope
- Process manager (suggested: race) — EIP component-level routing pattern, not whole-system shape
- Quorum (suggested: npe) — Coordination mechanism, not an architectural pattern
- Replicated Log (suggested: race) — Replication mechanism inside consensus, not system structure
- Service registry (suggested: leak) — Supporting component, not a system structure
- Write-ahead log (suggested: race) — Storage technique/mechanism, not a system architecture pattern.
- Business Delegate (suggested: race) — J2EE design-level pattern
- Channel Adapter (suggested: race) — EIP component-level messaging pattern
- Channel Purger (suggested: heisenbug) — Minor EIP testing/operations pattern, not architectural.
- Client Session State (suggested: race) — Session state technique, not system structure
- Command Message (suggested: leak) — Message type pattern, not a system structure.
- Composed Message Processor (suggested: heisenbug) — EIP component-level routing pattern
- Composite Entity (suggested: heisenbug) — J2EE object-level design pattern
- Content Enricher (suggested: leak) — EIP message transformation pattern, not architectural.
- Content Filter (suggested: leak) — EIP message transformation pattern, not architectural.
- Content Index (suggested: heisenbug) — Not a Fowler PoEAA architecture pattern; message-level minor.
- Control Bus (suggested: leak) — EIP management component, not system structure
- Correlation Identifier (suggested: leak) — Message-level technique, not system architecture.
- Data Transfer Object (suggested: npe) — Object-level design pattern
- Data Access Object (suggested: npe) — Object-level persistence design pattern
- Database Session State (suggested: leak) — Session state technique, not system structure
- Datatype Channel (suggested: heisenbug) — Minor EIP channel pattern, not architectural.
- Dead Letter Channel (suggested: leak) — Minor EIP error-handling channel pattern, not architectural.
- Detour (suggested: heisenbug) — Minor EIP routing pattern; generic word, not architectural.
- File Transfer (suggested: leak) — Generic integration technique name, not an architectural pattern
- Gateway (suggested: npe) — PoEAA base pattern wrapping external access; object-level, not system structure
- Integration Styles (suggested: race) — Section heading, not a pattern.
- Message Channel (suggested: leak) — Fine-grained EIP integration pattern, not a system-level architecture
- Message Dispatcher (suggested: race) — Fine-grained EIP messaging pattern
- Message Endpoint (suggested: leak) — Fine-grained EIP messaging pattern
- Message Expiration (suggested: race) — Message-level EIP detail pattern
- Message Filter (suggested: leak) — Fine-grained EIP routing pattern
- Message History (suggested: race) — Message-level EIP detail pattern
- Message Router (suggested: leak) — Fine-grained EIP routing pattern
- Message Sequence (suggested: race) — Message-level EIP detail pattern
- Message Store (suggested: race) — Fine-grained EIP pattern
- Message Translator (suggested: leak) — Fine-grained EIP transformation pattern
- Messaging Bridge (suggested: race) — Fine-grained EIP integration pattern
- Messaging Endpoint | Messaging Endpoints (suggested: leak) — Fine-grained EIP endpoint pattern
- Messaging Gateway (suggested: race) — Class-level integration gateway pattern
- Messaging Mapper (suggested: race) — Class-level EIP mapping pattern
- Messaging Systems (suggested: race) — EIP chapter heading, not a pattern
- Metadata Mapping (suggested: heisenbug) — PoEAA data-mapping pattern, class-level
- Point-to-Point Channel (suggested: leak) — Fine-grained EIP channel pattern
- Polling Consumer (suggested: race) — Fine-grained EIP consumer pattern
- Recipient List (suggested: race) — Fine-grained EIP routing pattern
- Registry (suggested: race) — Class-level object lookup pattern
- Remote Facade (suggested: leak) — Class-level PoEAA distribution pattern
- Repository (suggested: npe) — Data-access design pattern, not system shape
- Resequencer (suggested: race) — Fine-grained EIP pattern
- Return Address (suggested: heisenbug) — Message-level EIP detail pattern
- Row Data Gateway (suggested: race) — Class-level PoEAA data-access pattern
- Scheduled-task pattern (suggested: race) — Object-level concurrency design pattern, not a system-level architecture
- Scheduler (suggested: race) — Scheduler is a class-level concurrency design pattern, not architectural
- Selective Consumer (suggested: heisenbug) — Fine-grained EIP consumer pattern
- Separated Interface (suggested: race) — Class-level PoEAA pattern
- Serialized LOB (suggested: heisenbug) — Class-level PoEAA persistence pattern
- Servant (suggested: heisenbug) — Class-level design pattern
- Server Session State (suggested: race) — PoEAA session-state pattern, not system architecture
- Service Activator (suggested: heisenbug) — Fine-grained EIP endpoint pattern
- Service Stub (suggested: heisenbug) — Class-level testing pattern
- Service Locator (suggested: leak) — Dependency-lookup idiom like dependency injection; out per scope
- Single Table Inheritance (suggested: leak) — Class-level ORM mapping pattern
- Smart Proxy (suggested: race) — Fine-grained EIP pattern
- Special Case (suggested: heisenbug) — Class-level PoEAA pattern
- Splitter (suggested: heisenbug) — EIP message-routing/integration pattern, a component-level pattern, not a system architectural style.
- Table Data Gateway (suggested: race) — Fowler data-source pattern at object level, not a system architecture.
- Template View (suggested: race) — Fowler web presentation pattern, class-level design pattern, not an architectural style.
- Transactional Client (suggested: heisenbug) — EIP messaging endpoint pattern, component-level, not a system architecture.
- Transform View (suggested: race) — Fowler web presentation pattern, class-level, not an architectural style.
- Unit of Work (suggested: leak) — Fowler object-level persistence pattern, not a system architecture.
- Wire Tap (suggested: race) — EIP system-management pattern for message inspection, component-level, not an architectural style.

## 2026-12-25

- MapReduce (suggested: npe) — the precision check: A programming model and framework (Google/Hadoop) for data processing, not an architectural style. Out as a product/technique.
- Application Controller (suggested: race) — the precision check: Listed in Fowler's PoEAA catalogue, but it is a web-presentation pattern at the component level (routing screens and actions), not a whole-system architecture. Out as a class-level design pattern.
- BLoC (suggested: leak) — the precision check: A Flutter state-management pattern/library convention, not a catalogued architectural pattern. No source line; closer to a framework-specific tool.
- Clean Swift (suggested: race) — the precision check: An iOS-specific VIP template that applies Clean Architecture. It is a variant or implementation of clean architecture, not its own pattern. No source.
- Content-Based Router (suggested: race) — the precision check: Enterprise Integration Pattern at message-routing level, not a whole-system architectural style; closer to a component-level integration pattern.
- Data Mapper (suggested: leak) — the precision check: A Fowler PoEAA object-relational mapping pattern at the class/persistence layer. The Wikipedia category lists it, but it is not whole-system shape, so it falls under the class-level exclusion.
- Evaluator-optimizer (suggested: race) — the precision check: It is an LLM agent workflow pattern from Anthropic's agent guidance, not a software architecture pattern in the catalogues. It is a recent term with no architecture-literature standing.
- Page Controller (suggested: race) — the precision check: Fowler PEAA web presentation pattern, but it is a class-level/presentation pattern, not a whole-system shape; same tier as Front Controller would be code-level.
- Prompt chaining (suggested: race) — the precision check: It is an LLM workflow technique, not an architectural pattern from the architecture literature. It is closer to a coding technique.
- Routing Slip (suggested: heisenbug) — the precision check: Enterprise Integration Pattern for message routing within a flow; a messaging design pattern, not a system architecture style.
- Two Step View (suggested: heisenbug) — the precision check: Fowler PoEAA web presentation pattern, but it's a class-level pattern for rendering, not a whole-system shape.
- Canonical data model (suggested: race) — the precision check: EIP integration pattern about message formats, not a whole-system structure; a data design pattern.
- Consistent core (suggested: race) — the precision check: Not sure it is an established named architecture; the term is obscure and unsourced, so unverified.
- Domain Model (suggested: npe) — the precision check: Fowler PEAA domain logic pattern: how objects model business logic inside an application, not the system's overall shape.
- Hub and spoke data warehouse (suggested: leak) — the precision check: Data warehouse design (Inmon's corporate information factory) is a data-warehouse architecture, not a software system architectural pattern in the catalogues; no source line, from memory only. Unsure it counts.
- Point-to-point integration (suggested: leak) — the precision check: Generic integration approach/antipattern, no source line, only from memory; 'point-to-point' is a generic description of direct connections rather than a catalogued architectural pattern.
- Transaction Script (suggested: race) — the precision check: Fowler PoEAA domain-logic pattern organizing code inside the business layer, not whole-system shape; code-level pattern.
