# Scope: Name a software failure
id: software-failure · by: claude (draft: the owner may veto any line)
subtitle: Named bug incident: not attacks, nicknames, operator error, bug types, non-bug outages

A real, documented failure of software or computer systems that has its own name or a well-known story: a named accident, a named defect, or a named bug with a documented history. Each answer should be a specific failure that people refer to by name, not a category of bug.

## Sub-kinds
- named incidents: software-caused accidents and losses with a documented story, such as Ariane 5 Flight 501, Therac-25, Mars Climate Orbiter, Knight Capital's 2012 trading loss
- named defects: a hardware or software flaw that carries its own name, such as the Pentium FDIV bug, the Y2K bug, Mars Pathfinder's priority inversion
- named computing errors: documented failures known by a nickname or a single incident, such as the Patriot missile Dhahran failure, the Heartbleed bug

## In
- Failures with a name or a documented story, whether the cause was software, firmware, or a hardware flaw that software exposed.
- Failures of historical or current systems, in any domain: aerospace, medical, finance, consumer electronics, telecoms.
- Named vulnerabilities that became a failure with a documented story, such as Heartbleed.
- 2024 CrowdStrike incident (align 2026-12-14: Named defective-update failure with a famous story; bank already includes AT&T 1990 crash.)
- 2012 Microsoft Azure leap day outage (align 2026-12-14: Documented leap-day bug with a known story, like CrowdStrike.)
- 2022 Southwest Airlines scheduling meltdown (align 2026-12-14: Famous crew-scheduling software failure, same standing as CrowdStrike.)
- 2018 TSB IT migration failure (align 2026-12-14: Famous failed migration with a well-documented story, like CrowdStrike.)
- 2010 McAfee faulty update incident (align 2026-12-14: Defective-update failure with a famous story, like CrowdStrike.)
- 2012 leap second bug (align 2026-12-14: Specific documented software bug that crashed many systems.)
- 2012 RBS Group IT failure (align 2026-12-14: Documented batch-upgrade failure; bank already admits CrowdStrike and AT&T 1990.)
- AS 7007 incident (align 2026-12-14: Named 1997 BGP routing failure with a documented story.)
- 1980 ARPANET collapse (align 2026-12-14: Named, documented 1980 software failure in a historic network.)

## Out
- Bug types in general, such as off-by-one, null pointer, race condition, memory leak, heisenbug. These are the Examples, not answers.
- Service outages and IT outages with no single identified software defect behind them, such as cloud provider outages, plus operator error or a mascot spanning many outages; a one-off outage traced to a specific software fault (AT&T long-distance crash, Azure leap day outage) stays here.
- Unnamed one-off bugs, bugs found in a codebase without a documented story, and error codes or exception class names.
- Security attacks and breaches as such (the attack or the attacker), unless the failure itself has its own name.
- Tools that detect, debug, or prevent failures, and fictional failures from films or games.

## Examples
- off-by-one: Y2K bug
- npe: Ariane 5 Flight 501
- leak: Heartbleed
- race: Therac-25
- heisenbug: Mars Pathfinder priority inversion

## Rulings
- 2026-12-14 · 2024 CrowdStrike incident is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · 2012 Microsoft Azure leap day outage is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · 2022 Southwest Airlines scheduling meltdown is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · 2018 TSB IT migration failure is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · 2010 McAfee faulty update incident is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · 2012 leap second bug is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · 2012 RBS Group IT failure is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · AS 7007 incident is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · 1980 ARPANET collapse is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Fail Whale is a other, not one answer: out until the redirect exists · by: align · owner may veto
- 2026-12-14 · the Out line on it-outage tests the property, not the label (GitHub #9; was: "Service outages and IT outages with no separate named failure, such as the CrowdStrike 2024 update outage or cloud provider outages.") · by: align (Sonnet, from the hybrids' rulings) · owner may veto (CrowdStrike example dropped by hand: round 2 ruled the 2024 CrowdStrike incident in)

## Levels
- Fail Whale: other → redirect (not built yet; no guess spent)
