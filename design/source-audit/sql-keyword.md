# Source audit: sql-keyword (Name a SQL keyword)

Status draft, 403 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## query clauses · ~11 in bank · 8 verified missing

Missing: TOP, FETCH FIRST, QUALIFY, CONNECT BY, START WITH, PIVOT, UNPIVOT, ROWNUM

- ✓ local `src/postgres-kw/src/include/parser kwlist.h`: 22 entries, 7 already in the bank, 15 new, 32% of it already in the tiers. New: relation, kwlist, agg, clause, oper, utilcmd, coerce, scansup, node, expr
- ✓ url `https://www.postgresql.org/docs/current/sql-keywords-appendix.html`: HTTP 200, 201481 bytes, naming 1 of the missing (TOP): needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.sqlite.org/lang_keywords.html`: HTTP 200, 9459 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## data manipulation · ~12 in bank · 6 verified missing

Missing: ON CONFLICT, ON DUPLICATE KEY UPDATE, OUTPUT, DO NOTHING, INSERT OR REPLACE, LOW_PRIORITY

- ✓ local `src/postgres-kw/src/include/parser kwlist.h`: 22 entries, 7 already in the bank, 15 new, 32% of it already in the tiers. New: relation, kwlist, agg, clause, oper, utilcmd, coerce, scansup, node, expr
- ✗ url `https://dev.mysql.com/doc/refman/8.0/en/keywords.html`: HTTPError: HTTP Error 403: Forbidden
- ✓ url `https://www.sqlite.org/lang_keywords.html`: HTTP 200, 9459 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## joins and set operations · ~13 in bank · 5 verified missing

Missing: UNION ALL, MINUS, STRAIGHT_JOIN, CROSS APPLY, OUTER APPLY

- ✓ local `src/postgres-kw/src/include/parser kwlist.h`: 22 entries, 7 already in the bank, 15 new, 32% of it already in the tiers. New: relation, kwlist, agg, clause, oper, utilcmd, coerce, scansup, node, expr
- ✗ url `https://dev.mysql.com/doc/refman/8.0/en/keywords.html`: HTTPError: HTTP Error 403: Forbidden
- ✓ url `https://www.postgresql.org/docs/current/sql-keywords-appendix.html`: HTTP 200, 201481 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## transactions and access control · ~12 in bank · 5 verified missing

Missing: START TRANSACTION, DENY, ISOLATION LEVEL, FOR UPDATE, LOOP

- ✓ local `src/postgres-kw/src/include/parser kwlist.h`: 22 entries, 7 already in the bank, 15 new, 32% of it already in the tiers. New: relation, kwlist, agg, clause, oper, utilcmd, coerce, scansup, node, expr
- ✓ url `https://www.postgresql.org/docs/current/sql-keywords-appendix.html`: HTTP 200, 201481 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ url `https://dev.mysql.com/doc/refman/8.0/en/keywords.html`: HTTPError: HTTP Error 403: Forbidden

## expressions and conditionals · ~16 in bank · 4 verified missing

Missing: UNBOUNDED PRECEDING, WITHIN GROUP, NULLS FIRST, CURRENT ROW

- ✓ local `src/postgres-kw/src/include/parser kwlist.h`: 22 entries, 7 already in the bank, 15 new, 32% of it already in the tiers. New: relation, kwlist, agg, clause, oper, utilcmd, coerce, scansup, node, expr
- ✓ url `https://www.postgresql.org/docs/current/sql-keywords-appendix.html`: HTTP 200, 201481 bytes, naming 1 of the missing (CURRENT ROW): needs fetching (fetch-references.py) and an extract
- ✗ url `https://dev.mysql.com/doc/refman/8.0/en/keywords.html`: HTTPError: HTTP Error 403: Forbidden

## data definition · ~14 in bank · 3 verified missing

Missing: MATERIALIZED VIEW, PRAGMA, AUTO_INCREMENT

- ✓ local `src/postgres-kw/src/include/parser kwlist.h`: 22 entries, 7 already in the bank, 15 new, 32% of it already in the tiers. New: relation, kwlist, agg, clause, oper, utilcmd, coerce, scansup, node, expr
- ✓ url `https://www.sqlite.org/lang_keywords.html`: HTTP 200, 9459 bytes, naming 1 of the missing (PRAGMA): needs fetching (fetch-references.py) and an extract
- ✗ url `https://dev.mysql.com/doc/refman/8.0/en/keywords.html`: HTTPError: HTTP Error 403: Forbidden

## constraints and keys · ~13 in bank · 3 verified missing

Missing: INITIALLY DEFERRED, GENERATED ALWAYS, WITHOUT ROWID

- ✓ local `src/postgres-kw/src/include/parser kwlist.h`: 22 entries, 7 already in the bank, 15 new, 32% of it already in the tiers. New: relation, kwlist, agg, clause, oper, utilcmd, coerce, scansup, node, expr
- ✓ url `https://www.postgresql.org/docs/current/sql-keywords-appendix.html`: HTTP 200, 201481 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## predicates and operators · ~16 in bank · 3 verified missing

Missing: IS DISTINCT FROM, GLOB, REGEXP

- ✓ local `src/postgres-kw/src/include/parser kwlist.h`: 22 entries, 7 already in the bank, 15 new, 32% of it already in the tiers. New: relation, kwlist, agg, clause, oper, utilcmd, coerce, scansup, node, expr
- ✓ url `https://www.sqlite.org/lang_keywords.html`: HTTP 200, 9459 bytes, naming 2 of the missing (GLOB, REGEXP): needs fetching (fetch-references.py) and an extract
