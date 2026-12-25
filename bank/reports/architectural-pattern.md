# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: architecture.

## architectural-pattern

19 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Layered architecture | 3 | 483 | 576 | 0.80 | npe | counts | off-by-one | — |
| Microservices | 0 | 910 | 613 | 0.80 | npe | counts | off-by-one | — |
| Service-oriented architecture | 0 | 1700 | 210 | 0.80 | npe | counts | leak | — |
| Publish–subscribe | 0 | 92 | 64 | 0.61 | npe | counts | npe | — |
| Blackboard | 0 | 101 | 33 | 0.56 | womm | pin | leak | — |
| Serverless computing | 0 | 20 | 82 | 0.53 | leak | counts | npe | — |
| MVC ⚠ counts said leak | 0 | 48 | 27 | 0.50 | off-by-one | judge (override) | off-by-one | — |
| Micro frontend | 0 | 21 | 5 | 0.33 | leak | counts | npe | — |
| Hexagonal architecture | 0 | 7 | 6 | 0.28 | womm | pin | npe | — |
| Space-based architecture | 0 | 7 | 4 | 0.25 | heisenbug | judge | heisenbug | — |
| Pipe and filter | 0 | 9 | 3 | 0.25 | npe | judge | npe | — |
| Entity component system | 0 | 3 | 6 | 0.24 | race | judge | race | — |
| Model–view–viewmodel | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| Model–view–presenter | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| Self-contained system | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Action–domain–responder | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Entity–control–boundary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Model–view–adapter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LCHH architecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): MVC (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## architectural-pattern
_Name an architectural pattern_

Works on my machine:
- [ ] Blackboard
- [ ] Hexagonal architecture
- [ ] Entity–control–boundary
- [ ] Entity component system
- [ ] Pipe and filter
- [ ] other: 

Bit Flip:
- [ ] Action–domain–responder
- [ ] Entity–control–boundary
- [ ] Self-contained system
- [ ] Space-based architecture
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 45 |
| harvest | done | 10 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 38 |
| merge | done | 12 |
| obvious | done | 15 |
| recall | failed | 100 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:37 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/architectural-pattern.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Action–domain–responder; Hexagonal architecture, Blackboard): the owner vets them
- scripts/bank/obvious-draft/architectural-pattern.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 17 of 425 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/architectural-pattern-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 28/68 answers have a verified link (41%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 68 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 11 | 11 |
| Race condition | 22 | 22 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## architectural-pattern
_Name an architectural pattern_

Works on my machine:
- [ ] Blackboard
- [ ] Hexagonal architecture
- [ ] Entity–control–boundary
- [ ] Entity component system
- [ ] Pipe and filter
- [ ] other: 

Bit Flip:
- [ ] Action–domain–responder
- [ ] Entity–control–boundary
- [ ] Self-contained system
- [ ] Space-based architecture
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 45 |
| harvest | done | 10 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 38 |
| merge | done | 12 |
| obvious | done | 15 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 19 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 04:38 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Two-tier architecture, Enterprise service bus.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/architectural-pattern.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:11 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): API Gateway, Backend for Frontends, Client-side UI composition, Client-side discovery, Competing Consumers, Database per Service, Decompose by business capability, Decompose by subdomain, Deployment Stamps, Remote Procedure Invocation, Server-side discovery, Server-side page fragment composition, Serverless deployment, Shared database, Time-Triggered Architecture.
- Folded into an existing answer as an alias (2): Client–server model -> client-server, Pipes and Filters -> pipe and filter.
- Rejected to design/inbox-rejected/architectural-pattern.md: 2.
- Left for you in the Inbox: 24 (24 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Publisher-Subscriber -> publish–subscribe.
- Rejected to design/inbox-rejected/architectural-pattern.md: 1.
- Left for you in the Inbox: 43 (43 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:25 UTC (Sonnet; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Circuit Breaker (Listed in microservices.io and Azure pattern catalogues, but it is a resilience/fault-handling pattern within a component's calls, not a structure of the whole system; closer to a design-level pattern.); Front controller (Fowler PoEAA web presentation pattern, in the Wikipedia architectural pattern category; it is a single-handler structure inside a web tier, closer to a component-level design pattern. Excluded as not whole-system shape.); JAMstack (A web development stack/branded approach (JavaScript, APIs, Markup), closer to a technology stack than an architectural pattern; out as product/stack. Tier moot.))

- Accepted into their suggested tiers as (auto), no source names them (19): Saga, Scheduler Agent Supervisor, Sidecar, ANSI-SPARC architecture, Broker, Data, Context and Interaction, Database-centric architecture, Federated architecture, Hierarchical control system, JSP Model 1 architecture, JSP Model 2 architecture, Resource-oriented architecture, Service layer, Software bus, Subsumption architecture, System prevalence, Unidirectional data flow, Web-oriented architecture, XRX.
- Folded into an existing answer as an alias (1): Three-layer architecture -> layered architecture.
- Rejected to design/inbox-rejected/architectural-pattern.md: 0.
- Left for you in the Inbox: 56 (56 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:06 UTC (Sonnet; its 47 unsure to Opus, which answered 47; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (50): Data lakehouse, Primary-replica, Circuit Breaker, Claim Check, Command-side replica, Distributed Data Management Architecture, Distributed Relational Database Architecture, Federated Identity, Gateway Aggregation, Gateway Offloading, Gateway Routing, Microservice chassis, Multiple service instances per host, Self registration, Sequential Convoy, Service Template, Service deployment platform, Service instance per Container, Service instance per VM, Service instance per host, Static Content Hosting, Transaction log tailing, Transactional outbox, Valet Key, 3rd Party Registration, Ambassador, Asynchronous Request-Reply, Bulkhead, Cache-Aside, Choreography, Compensating Transaction, Compute Resource Consolidation, External Configuration Store, Gatekeeper, Geode, Health Endpoint Monitoring, Queue-Based Load Leveling, Sharding, Domain inventory, Enterprise inventory, Front controller, Hybrid transactional/analytical processing, Transactional inbox and outbox, JAMstack, Naked Objects, Node graph architecture, Polyglot persistence, Resource-oriented computing, Service normalization pattern, Sidecar proxy.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/architectural-pattern.md: 6.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:11 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 8/10, second sample 1/1; flagged (stayed in the Inbox): MapReduce (A programming model and framework (Google/Hadoop) for data processing, not an architectural style. Out as a product/technique.); Dataflow architecture (The Wikipedia article is about a computer hardware architecture (dataflow machines), a namesake. The software style is pipe and filter or dataflow programming, which would be an alias of that entry.))

- Accepted into their suggested tiers as (auto), no source names them (9): Client-queue-client, Component-based architecture, Hub-and-spoke architecture, Medallion architecture, Mediator topology, Reactive architecture, Repository architecture, Shared-everything architecture, Zeta architecture.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/architectural-pattern.md: 5.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:00 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Dataflow architecture.
- Folded into an existing answer as an alias (1): Pipeline -> pipe and filter.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/architectural-pattern.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:35 UTC (Sonnet; its 55 unsure to Opus, which answered 55; precision check 8/10, second sample 7/10; below 90%: every accepted line reviewed (27 more, 11 more flagged); flagged (stayed in the Inbox): Evaluator-optimizer (It is an LLM agent workflow pattern from Anthropic's agent guidance, not a software architecture pattern in the catalogues. It is a recent term with no architecture-literature standing.); Prompt chaining (It is an LLM workflow technique, not an architectural pattern from the architecture literature. It is closer to a coding technique.); Content-Based Router (Enterprise Integration Pattern at message-routing level, not a whole-system architectural style; closer to a component-level integration pattern.); Two Step View (Fowler PoEAA web presentation pattern, but it's a class-level pattern for rendering, not a whole-system shape.); Transaction Script (Fowler PoEAA domain-logic pattern organizing code inside the business layer, not whole-system shape; code-level pattern.); BLoC (A Flutter state-management pattern/library convention, not a catalogued architectural pattern. No source line; closer to a framework-specific tool.); Application Controller (Listed in Fowler's PoEAA catalogue, but it is a web-presentation pattern at the component level (routing screens and actions), not a whole-system architecture. Out as a class-level design pattern.); Clean Swift (An iOS-specific VIP template that applies Clean Architecture. It is a variant or implementation of clean architecture, not its own pattern. No source.); Data Mapper (A Fowler PoEAA object-relational mapping pattern at the class/persistence layer. The Wikipedia category lists it, but it is not whole-system shape, so it falls under the class-level exclusion.); Page Controller (Fowler PEAA web presentation pattern, but it is a class-level/presentation pattern, not a whole-system shape; same tier as Front Controller would be code-level.); Routing Slip (Enterprise Integration Pattern for message routing within a flow; a messaging design pattern, not a system architecture style.); Domain Model (Fowler PEAA domain logic pattern: how objects model business logic inside an application, not the system's overall shape.); Consistent core (Not sure it is an established named architecture; the term is obscure and unsourced, so unverified.); Canonical data model (EIP integration pattern about message formats, not a whole-system structure; a data design pattern.); Point-to-point integration (Generic integration approach/antipattern, no source line, only from memory; 'point-to-point' is a generic description of direct connections rather than a catalogued architectural pattern.); Hub and spoke data warehouse (Data warehouse design (Inmon's corporate information factory) is a data-warehouse architecture, not a software system architectural pattern in the catalogues; no source line, from memory only. Unsure it counts.))

- Accepted into their suggested tiers as (auto), no source names them (31): Active Record, App shell, Component Configurator, Corporate Information Factory, Data warehouse bus architecture, Exokernel, Group chat orchestration, Handoff orchestration, Hybrid kernel, Monolithic kernel, Multikernel, Nanokernel, Orchestrator-workers, Retrieval-augmented generation, Separation kernel, Single-page application, Unikernel, VIPER, Data fabric, delta architecture, Functional core, imperative shell, Interceptor, Islands architecture, Message broker, Presentation Model, Primary-backup, Reflection, Service mesh, State machine replication, Table Module, Intercepting Filter.
- Folded into an existing answer as an alias (3): The Elm Architecture -> model-view-update, Plug-in -> microkernel architecture, Publish-Subscribe Channel -> publish–subscribe.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/architectural-pattern.md: 77.
- Left for you in the Inbox: 17 (17 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/architectural-pattern.md: 17.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
