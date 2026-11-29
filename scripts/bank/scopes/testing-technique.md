# Scope: Name a software testing technique
id: testing-technique · by: claude (draft: the owner may veto any line)

A named method, strategy or practice for finding defects by exercising software, as the testing literature (ISTQB, IEEE 829, papers) or real projects name it: a design method, a coverage criterion, a generation or injection approach, or a process. It covers both the classic test-design techniques and the newer automated and production-facing ones. Tools that implement a technique and individual tests do not count, but the technique's own name does.

## Sub-kinds
- test design: boundary value analysis, equivalence partitioning, decision table testing, state transition testing, pairwise (all-pairs) combinatorial testing
- coverage criteria: MC/DC, branch coverage, path coverage, statement coverage, mutation coverage
- generated and random inputs: fuzzing (AFL, libFuzzer), property-based testing (QuickCheck, Hypothesis), concolic testing, symbolic execution testing
- model and oracle based: model-based testing, metamorphic testing, differential testing, golden-file testing, approval testing
- fault and change based: mutation testing, fault injection, fault tree analysis, regression testing, change impact analysis
- levels and scope: unit testing, integration testing, smoke testing, sanity testing, acceptance testing, black-box testing, white-box testing, grey-box testing
- load and endurance: soak testing, stress testing, spike testing, performance testing
- production and process: chaos engineering, canary testing, exploratory testing, test-driven development, behaviour-driven development, A/B testing

## In
- Named methods, criteria and strategies from textbooks, standards, papers and real projects, current or historical.
- Named practices that are testing approaches (TDD, BDD, chaos engineering), not general development methodologies.
- A technique with a common alternate name ("fuzz testing" for fuzzing, "model checking" when used as a testing method) is one answer, with the alternate as an alias.

## Out
- Testing tools and frameworks: JUnit, pytest, Selenium, Valgrind, ThreadSanitizer, Chaos Monkey as a product name. (Chaos Monkey is a tool; "chaos engineering" is the technique.)
- API calls, assertion helpers and test doubles: assertEquals, expect, mock objects, stubs.
- Single tests, test cases, test suites, test plans and reports, and metrics such as "code coverage" or "flaky test".
- Bug classes and defect names: race condition, off-by-one and the like are defects, not techniques.
- General development methodologies (Agile, Scrum, waterfall) and CI/CD pipelines.

## Examples
- off-by-one: unit testing, regression testing, smoke testing
- npe: black-box testing, boundary value analysis, pairwise testing
- leak: soak testing, mutation testing, property-based testing
- race: chaos engineering, differential testing, canary testing
- heisenbug: concolic testing, fault injection, metamorphic testing
