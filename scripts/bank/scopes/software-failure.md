# Scope: Name a software failure
id: software-failure · by: claude (draft: the owner may veto any line)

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

## Out
- Bug types in general, such as off-by-one, null pointer, race condition, memory leak, heisenbug. These are the Examples, not answers.
- Service outages and IT outages with no separate named failure, such as the CrowdStrike 2024 update outage or cloud provider outages.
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
