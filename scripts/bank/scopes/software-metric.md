# Scope: Name a software metric
id: software-metric · by: claude (draft: the owner may veto any line)
subtitle: Name a specific software engineering metric, not a raw count, family like complexity, FPS or ping

A quantitative or named measure used to assess software size, complexity, quality, performance, reliability, or process, as named in standard literature, tool documentation, or industry practice: a specific metric by its name or its established abbreviation, including named metric families. Any Unix-like or general context counts; the answer names the metric itself, not a tool that computes it.

## Sub-kinds
- size: lines of code (LOC/SLOC), function points, Halstead volume, KLOC, COCOMO's effort unit
- complexity: cyclomatic complexity (McCabe), cognitive complexity (SonarSource), Halstead difficulty, nesting depth, fan-in/fan-out
- coupling and cohesion: CBO (coupling between objects), LCOM (lack of cohesion of methods), afferent/efferent coupling, instability (Martin's I)
- object-oriented: WMC (weighted methods per class), DIT (depth of inheritance tree), NOC (number of children), RFC (response for a class)
- quality and defects: defect density, defect removal efficiency, MTBF, MTTR, escaped defects, Maintainability Index
- testing and coverage: branch coverage, statement coverage, MC/DC, mutation score, code churn
- performance and reliability: latency percentiles (p99), throughput, Apdex, availability/uptime (nines), error rate
- delivery and process: lead time, cycle time, deployment frequency, velocity, burndown, DORA metrics
- duplication and debt: duplication percentage, technical debt ratio, SQALE, rework ratio
- estimation: story points, COCOMO, use case points, Wideband Delphi (as a method, not a metric; see Out)

## In
- Named metrics from standard literature (Halstead, McCabe, Chidamber–Kemerer, Martin, Boehm, Fenton) and their abbreviations.
- Metric families and named indices when they are the commonly used name (DORA metrics, Apdex, MC/DC coverage).
- Metrics named by a tool's documentation or industry standard, when the metric itself is the thing named (SonarQube's cognitive complexity, ISO/IEC 25010 quality characteristics only where they name a measure).

## Out
- Tools and programs that compute metrics: cloc, SonarQube, radon, lizard, Jenkins, Prometheus.
- Config keys, flags, or API calls that report a metric: `--max-complexity`, `getCoverage()`.
- Individual measured values or project-specific figures: "our build took 4 minutes", "v2.3 had 40 bugs".
- Methods and processes that are not measures: Scrum, Kanban, code review, pair programming, Wideband Delphi, Planning Poker.
- Generic words that are not named metrics: "speed", "quality", "bugs", "test count", "commit count".
- Software quality models and standards as wholes (ISO 9126, CMMI, ITIL) unless the answer names a specific measure within them.

## Examples
- off-by-one: LOC, cyclomatic complexity, Halstead volume, code churn, MTBF
- npe: defect density, Maintainability Index, mutation score, lead time, Apdex
- leak: CBO, LCOM, DIT, technical debt ratio, DORA metrics
- race: p99 latency, deployment frequency, afferent coupling, escaped defects, SQALE
- heisenbug: instability (Martin's I), MC/DC coverage, Fenton's entropy measure, rework ratio, use case points

## Rulings
- 2026-12-09 · complexity is a family, not one answer: out until the redirect exists · by: align · owner may veto

## Levels
- complexity: family → redirect (not built yet; no guess spent)
