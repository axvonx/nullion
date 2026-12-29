# Scope: Name a type of bug
id: bug · by: claude (draft: the owner may veto any line)
subtitle: A code defect type, not a symptom (crash, lag), process (debugging), test term, incident

Any named kind of software bug or defect that experts name in a real codebase, its documentation, or a paper: a class of programming error, a runtime or concurrency failure, a timing or data-representation defect, or a named metaphorical or historical bug category. The answer names the kind of defect, never the tool that finds or fixes it, and never one specific instance of a bug.

## Sub-kinds
- memory errors: null pointer dereference, memory leak, use-after-free, double free, buffer overflow, stack overflow, segfault
- arithmetic and numeric defects: off-by-one, integer overflow, bit flip, Y2K, Y2038
- control-flow and logic defects: infinite loop, Bohrbug, Mandelbug, Schrödinbug, Hindenbug, moth
- concurrency defects: race condition, deadlock, priority inversion, ABA problem, TOCTOU, torn write, false sharing
- heisenbug: a bug that vanishes or shifts when observed or debugged (the name itself is the kind)

## In
- Named classes of software defect used in codebases, docs, textbooks or papers, including memorable folklore names such as heisenbug and moth.
- Named bug families and vocabulary from the bug-taxonomy literature, such as Bohrbug and Mandelbug.
- Named failure patterns of software or hardware defects that are themselves kinds, such as bit flip or torn write.
- Security vulnerability classes and the attacks named after them: SQL injection, cross-site scripting, path traversal, clickjacking. (owner, 2026-12-28)
- Typo (align 2026-12-09: A typo is a common, nameable kind of code defect players readily name.)

## Out
- Bug-finding, analysis or fixing tools: linters, sanitizers, debuggers, fuzzers, static analysers, valgrind, AddressSanitizer.
- Specific bug reports or individual incidents: the Ariane 5 failure, the Therac-25 incident, a particular CVE.
- Error messages, exception names and error codes: NullPointerException, SIGSEGV, EFAULT, ENOMEM.
- Programming languages, compilers, parsers, interpreters, assemblers, linkers and build systems.
- Attacks on people rather than on code: phishing, social engineering.
- Software engineering practices and process terms: technical debt, regression, flaky test, code smell.

## Examples
- off-by-one: off-by-one
- npe: null pointer dereference
- leak: memory leak
- race: race condition
- heisenbug: heisenbug

## Rulings
- 2026-12-28 · the security attacks stay in · by: owner (design/vet/prompts-recheck-2026-12-28.md)
- 2026-12-09 · Typo is in · by: align (two Sonnet calls agreed) · owner may veto
