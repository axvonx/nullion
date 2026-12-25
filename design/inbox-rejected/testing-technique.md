# Rejected from the testing-technique Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Dogfooding (suggested: leak) — Dogfooding is a general product practice, not a defect-finding test technique.
- Code coverage (suggested: npe) — Code coverage is a metric, excluded by scope.
- Given-When-Then (suggested: leak) — Given-When-Then is a specification template, not a technique itself.
- Microsoft Reaction Card Method (suggested: heisenbug) — Usability feedback method, not a software defect-finding technique.
- Partial concurrent thinking aloud (suggested: heisenbug) — Usability-testing think-aloud protocol, not a software testing technique here.
- Service virtualization (suggested: race) — Service virtualization emulates dependencies; it is tooling/test double approach, not a technique.

## 2026-12-07

- Fagan inspection (suggested: leak) — Fagan inspection is a static review process, not exercising software.
- Software reviews | Software review (suggested: leak) — Software review is static examination, not exercising software; the scope requires exercising it.
- Domain-to-range ratio (suggested: heisenbug) — Domain-to-range ratio is a metric, not a technique.
- Semantic decision table (suggested: heisenbug) — Semantic decision table is a knowledge-modelling format, not a testing technique.

## 2026-12-07

- Aspect-oriented (suggested: heisenbug) — Aspect-oriented is a programming paradigm, not a testing technique by itself.
- Search (suggested: leak) — Bare 'Search' is too generic; it is not a technique name.

## 2026-12-07

- Cleanroom (suggested: race) — Cleanroom is a development methodology, not a testing technique.
- Partial concurrent thinking aloud (suggested: race) — Usability think-aloud protocol variant, not a software defect testing technique.

## 2026-12-18

- Spiral testing | Spiral (suggested: leak) — Spiral is a development model, not a testing technique; 'Spiral testing' is dubious.
- V-model (suggested: npe) — Development lifecycle process model, not a testing technique.
- Pluralistic walkthrough (suggested: race) — Usability inspection method for UI design, not a software testing technique.
- Self-healing test automation (suggested: race) — Test maintenance practice that repairs tests; it does not find defects.
- Tester-driven development (suggested: heisenbug) — Joke anti-pattern describing a development process, not a testing technique.

## 2026-12-22

- Attack patterns (suggested: race) — Wikipedia category page title; attack patterns are security attack catalog, not a named technique
- Delta debugging (suggested: race) — Debugging technique that minimizes failure-inducing inputs after a failure; it does not test.
- RITE Method (suggested: race) — Usability research method with users, not a defect-finding software testing technique.

## 2026-12-22, by hand

- Static program analysis (suggested: npe) — The prompt's ✗ chip rules out static analysis.

## 2026-12-23

- Randoop feedback-directed random testing (suggested: race) — Fuses tool name Randoop with technique; technique belongs under its own name
- Breach and attack simulation (suggested: leak) — Security-control validation product category, not a software testing technique
- Dynamic partial order reduction (suggested: heisenbug) — State-space reduction algorithm for model checking, not itself a test method
- Vulnerability scanning (suggested: npe) — Vulnerability scanning is a security assessment activity, not a test-design technique.
- Cantata++ (suggested: heisenbug) — Cantata++ is a testing tool, out of scope.
- Cyclomatic complexity (suggested: leak) — Cyclomatic complexity is a metric, not a testing technique.
- Test coverage (suggested: off-by-one) — Test coverage is a metric, excluded like code coverage.
- Finite-state machine (suggested: race) — Finite-state machine is a model, not a technique; state transition testing covers it.

## 2026-12-25

- Static code analysis (suggested: npe) — the precision check: It analyses code without executing it, but the scope says techniques find defects by exercising software. It is a generic analysis category, not a technique that runs tests. Tier 'npe' is also off for a name this generic.
- Fagan inspection (suggested: race) — the precision check: Real and named (Wikipedia Category:Software testing), but it is a static document and code review, not a method of exercising software, which the scope requires. The specialist tier would fit if it were kept.
- Software inspection (suggested: race) — the precision check: A peer review of artifacts without exercising software. The scope requires exercising software, so it is a review technique, not a testing one.
- Trace table (suggested: leak) — the precision check: A trace table is a manual dry-run aid for tracing program values, mostly educational. It is a tool for desk-checking, not a testing technique, and the leak tier is too common for it.
- Breakpoint testing (suggested: race) — the precision check: No evidence it is a named technique in testing literature; breakpoints are a debugging tool feature.
- Runtime verification (suggested: race) — the precision check: A Wikipedia article exists, but it is a formal lightweight verification and monitoring method rather than a test design technique. Not really a testing technique under the scope.
- Multivariate testing (suggested: npe) — the precision check: MVT is a website/UX optimization experiment, a cousin of A/B testing, not a software defect-finding technique. The Wikipedia hit is a namesake (Hotelling's T-squared). Scope lists A/B testing, but this is not clearly a software testing technique, so reject.
- Parameter value coverage (suggested: race) — the precision check: Generic coverage description with no clear established technique name; I can't confirm it as a distinct named method, and the Code coverage article is only a namesake.
- Red teaming (suggested: npe) — the precision check: A security and adversarial exercise, not a software testing technique in the literature in this scope; it is closer to penetration testing, which is a separate entry.
- Taint analysis (suggested: leak) — the precision check: Primarily a security/program analysis technique for tracking data flow, not a testing technique; dynamic taint analysis is an analysis method, not a named test method. Memory leak tier also wrong.
- Ternary Logic Partitioning (suggested: heisenbug) — the precision check: I am not sure it exists under this name. 'Ternary Logic Partitioning' (TLP) is a known DBMS logic-bug testing method (Rigger and Su, 'Finding bugs in database systems via query partitioning'), but the name is not confirmed by evidence. The source line is None and the model memory is unverified. Tier would be a deep one if it were kept.
- Boolean expression testing | Boolean expression (suggested: leak) — the precision check: Wikipedia's Code coverage list item 'Boolean expression' is a namesake of the generic concept, not a named technique; 'Boolean expression testing' is a descriptive coinage, not an established name, and the criterion is condition/decision coverage.
