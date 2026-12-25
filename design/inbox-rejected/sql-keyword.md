# Rejected from the sql-keyword Inbox

Lines inbox-triage.py judged not answers (Sonnet, then Opus on what Sonnet was unsure of). Move one back to the bank's Inbox to rescue it.

## 2026-12-25

- FOREACH (suggested: heisenbug) — PL/pgSQL-only loop word; not in PostgreSQL's SQL keyword list.
- PERFORM (suggested: race) — PL/pgSQL-only statement; not in PostgreSQL's SQL keyword list.
- QUERY PLAN (suggested: race) — Fragment of SQLite's EXPLAIN QUERY PLAN, not its own clause.
- DEREF (suggested: race) — Names the dereference function; scope excludes function names even when reserved.
- ELEMENT (suggested: race) — Names the multiset ELEMENT function; scope excludes reserved function names.
- EXTRACT (suggested: npe) — Function name, excluded by scope.
- NORMALIZE (suggested: race) — NORMALIZE is a function name.
- RANK (suggested: npe) — RANK is a window function name.
- SPECIFICTYPE (suggested: heisenbug) — Names a built-in type-inspection method; scope excludes reserved function names.
- XML (suggested: npe) — Bare XML is a data type name; the clause would be FOR XML.
- XMLAGG (suggested: heisenbug) — Aggregate function name; scope excludes functions even when reserved.
- XMLCOMMENT (suggested: heisenbug) — SQL/XML function name.
- XMLCONCAT (suggested: heisenbug) — SQL/XML function name.
- XMLDOCUMENT (suggested: heisenbug) — SQL/XML function name.
- XMLELEMENT (suggested: race) — SQL/XML function name.
- XMLFOREST (suggested: heisenbug) — SQL/XML function name.
- XMLITERATE (suggested: heisenbug) — Names an XML function that iterates a sequence; function names are out even if reserved
- XMLPARSE (suggested: race) — SQL/XML function name.
- XMLPI (suggested: heisenbug) — SQL/XML function name.
- XMLQUERY (suggested: heisenbug) — SQL/XML function name.
- XMLROOT (suggested: heisenbug) — SQL/XML function name.
- XMLSERIALIZE (suggested: race) — SQL/XML function name.
- XMLTABLE (suggested: race) — Documented by engines as a table function; function names are out even if reserved
- XMLTEXT (suggested: heisenbug) — SQL/XML function name.
- XMLVALIDATE (suggested: heisenbug) — SQL/XML function name.
- CURRENT_USER (suggested: npe) — the precision check: Reserved in the appendix and kwlist.h, but it is a niladic function, and the scope excludes function names even when reserved.

## 2026-12-25, taken out of play by accepted-audit.py

- MOD — Function name (modulo); scope excludes functions even when reserved
