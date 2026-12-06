# Scope: Name a SQL keyword
id: sql-keyword · by: claude (draft: the owner may veto any line)

A reserved or non-reserved word or clause of SQL, as defined by the ISO/IEC 9075 standard or by a major engine (PostgreSQL, MySQL/MariaDB, Oracle, SQL Server, SQLite, DB2, and the like). Multi-word clauses count as one answer (GROUP BY, ORDER BY, INNER JOIN). Function names and data type names do not count, even when an engine reserves them.

## Sub-kinds
- query clauses: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT, OFFSET, FETCH FIRST, DISTINCT, WINDOW, QUALIFY
- joins and set operations: JOIN, INNER JOIN, LEFT JOIN, CROSS JOIN, LATERAL, ON, USING, UNION, INTERSECT, EXCEPT, MINUS
- data manipulation: INSERT, UPDATE, DELETE, MERGE, VALUES, RETURNING, ON CONFLICT, TRUNCATE
- data definition: CREATE, ALTER, DROP, TABLE, INDEX, VIEW, SEQUENCE, SCHEMA, TRIGGER
- constraints and keys: PRIMARY KEY, FOREIGN KEY, REFERENCES, UNIQUE, CHECK, DEFAULT, NOT NULL, CASCADE
- predicates and operators: IN, EXISTS, BETWEEN, LIKE, IS NULL, ANY, ALL, SOME, AND, OR, NOT
- expressions and conditionals: CASE, WHEN, THEN, ELSE, END, AS, OVER, PARTITION BY, FILTER, WITH, RECURSIVE
- transactions and access control: BEGIN, COMMIT, ROLLBACK, SAVEPOINT, GRANT, REVOKE, LOCK

## In
- Reserved and non-reserved keywords listed in the SQL standard or in a major engine's keyword documentation.
- Engine-specific keywords from a major engine (QUALIFY, ILIKE, PRAGMA, ROWNUM, AUTO_INCREMENT).
- Multi-word clauses as a single answer (GROUP BY, PARTITION BY, ON CONFLICT, IS NOT NULL).
- Keywords the standard or an engine has dropped or only reserved for future use.
- Keywords of procedural extensions when the engine lists them as SQL keywords (DECLARE, CURSOR, LOOP).

## Out
- Function names: COUNT, SUM, COALESCE, NOW, ROW_NUMBER.
- Data type names: INTEGER, VARCHAR, TIMESTAMP, BOOLEAN.
- Operator symbols and punctuation (=, <>, ||, %).
- Client commands and shell tools (psql, \d, mysqldump, sqlcmd).
- Configuration settings, system variables and table or column names (max_connections, information_schema).
- Query tools and neighbours: ORMs, query builders, parsers, optimisers, database engines themselves.
- Non-SQL query languages and their keywords (MATCH in Cypher, SPARQL's OPTIONAL, MongoDB's $lookup).

## Examples
- off-by-one: SELECT, FROM, WHERE, INSERT, UPDATE
- npe: JOIN, GROUP BY, ORDER BY, HAVING, DISTINCT, UNION
- leak: PRIMARY KEY, FOREIGN KEY, LIMIT, CASE, EXISTS, TRUNCATE
- race: LATERAL, PARTITION BY, SAVEPOINT, RETURNING, MERGE, INTERSECT
- heisenbug: QUALIFY, ON CONFLICT, WINDOW, FETCH FIRST, RECURSIVE
