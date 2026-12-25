# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: SQL.

## sql-keyword

406 candidates; 94 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| TO | 0 | 1582 | 2276 | 0.80 | npe | counts | npe | — |
| SQL ⚠ counts said npe | 0 | 4395 | 2320 | 0.80 | race | judge (override) | race | — |
| FOR | 0 | 1636 | 2121 | 0.80 | npe | counts | leak | — |
| AND | 0 | 1063 | 2308 | 0.78 | npe | counts | npe | — |
| IN | 0 | 889 | 2149 | 0.77 | npe | counts | npe | — |
| WITH | 0 | 536 | 1806 | 0.73 | npe | counts | leak | — |
| ON | 0 | 440 | 1988 | 0.72 | npe | counts | npe | — |
| DATABASE | 0 | 569 | 1247 | 0.71 | npe | counts | leak | — |
| DATA ⚠ counts said npe | 0 | 416 | 1310 | 0.70 | race | judge (override) | race | — |
| LANGUAGE ⚠ counts said npe | 0 | 406 | 1310 | 0.70 | race | judge (override) | race | — |
| GENERATED ⚠ counts said npe | 0 | 408 | 1267 | 0.70 | race | judge (override) | race | — |
| USING | 0 | 342 | 1391 | 0.69 | npe | counts | leak | — |
| SYSTEM ⚠ counts said npe | 0 | 265 | 1073 | 0.66 | race | judge (override) | race | — |
| FROM | 0 | 169 | 1266 | 0.65 | npe | counts | off-by-one | — |
| NATURAL JOIN | 0 | 127 | 755 | 0.61 | npe | counts | leak | — |
| SCHEMA | 0 | 157 | 538 | 0.60 | npe | counts | leak | — |
| EXECUTE ⚠ counts said npe | 0 | 95 | 839 | 0.60 | race | judge (override) | race | — |
| INTO | 0 | 76 | 792 | 0.58 | npe | counts | npe | — |
| AS | 0 | 43 | 1425 | 0.58 | npe | counts | npe | — |
| METHOD ⚠ counts said npe | 0 | 65 | 678 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| OVER | 0 | 60 | 690 | 0.56 | npe | counts | leak | — |
| IS | 0 | 25 | 1664 | 0.56 | npe | counts | leak | — |
| AT | 0 | 53 | 758 | 0.56 | leak | counts | race | — |
| DOMAIN | 0 | 82 | 448 | 0.56 | leak | counts | race | — |
| SUPPORT ⚠ counts said leak | 0 | 70 | 480 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| USER | 0 | 53 | 591 | 0.55 | leak | counts | leak | — |
| TABLE | 0 | 71 | 406 | 0.54 | leak | counts | npe | — |
| SERVER | 0 | 184 | 129 | 0.54 | leak | counts | race | — |
| LEVEL | 0 | 60 | 384 | 0.53 | leak | counts | race | — |
| CASE | 0 | 76 | 272 | 0.53 | leak | counts | npe | — |
| OR | 0 | 25 | 832 | 0.52 | leak | counts | npe | — |
| PROGRAM ⚠ counts said leak | 0 | 76 | 257 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| EXTENSION | 0 | 61 | 320 | 0.52 | leak | counts | race | — |
| NEW | 0 | 37 | 517 | 0.52 | leak | counts | race | — |
| ERROR | 0 | 57 | 312 | 0.52 | leak | counts | race | — |
| SELECT ⚠ counts said leak | 0 | 50 | 347 | 0.52 | off-by-one | judge (override) | off-by-one | — |
| ACCESS | 0 | 47 | 345 | 0.51 | leak | counts | race | — |
| FUNCTION | 0 | 62 | 256 | 0.51 | leak | counts | leak | — |
| OPERATOR | 0 | 29 | 454 | 0.50 | leak | counts | race | — |
| TRANSFORM | 0 | 59 | 217 | 0.50 | leak | counts | race | — |
| SET | 0 | 19 | 608 | 0.49 | leak | counts | npe | — |
| NOT | 0 | 19 | 594 | 0.49 | leak | counts | npe | — |
| VALIDATE | 0 | 31 | 350 | 0.49 | leak | counts | race | — |
| VALIDATOR ⚠ counts said leak | 0 | 31 | 350 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| VALID | 0 | 31 | 350 | 0.49 | leak | counts | race | — |
| SECURITY | 0 | 59 | 178 | 0.49 | leak | counts | race | — |
| SOURCE ⚠ counts said leak | 0 | 24 | 418 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| BETWEEN | 0 | 23 | 428 | 0.49 | leak | counts | npe | — |
| DEPENDS ON ⚠ counts said leak | 0 | 44 | 218 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| SEARCH | 0 | 45 | 212 | 0.49 | leak | counts | race | — |
| RULE | 0 | 47 | 196 | 0.48 | leak | counts | race | — |
| ENABLE | 0 | 18 | 506 | 0.48 | leak | counts | race | — |
| COST | 0 | 29 | 307 | 0.48 | leak | counts | race | — |
| LIKE | 0 | 28 | 295 | 0.48 | leak | counts | npe | — |
| TYPE | 0 | 27 | 281 | 0.47 | leak | counts | race | — |
| CONSTRAINT | 0 | 37 | 189 | 0.47 | leak | counts | leak | — |
| OBJECT | 0 | 48 | 138 | 0.47 | leak | counts | race | — |
| STORED | 0 | 32 | 201 | 0.46 | leak | counts | race | — |
| AGGREGATE | 0 | 36 | 178 | 0.46 | leak | counts | race | — |
| MAPPING ⚠ counts said leak | 0 | 36 | 171 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| VALUES | 0 | 29 | 211 | 0.46 | leak | counts | npe | — |
| STATEMENT | 0 | 50 | 118 | 0.46 | leak | counts | race | — |
| LIMIT | 0 | 13 | 461 | 0.46 | leak | counts | npe | — |
| ANALYZE | 0 | 22 | 263 | 0.46 | leak | counts | leak | — |
| WHEN | 0 | 13 | 434 | 0.46 | leak | counts | npe | — |
| WITHOUT | 0 | 13 | 423 | 0.46 | leak | counts | race | — |
| EXPRESSION ⚠ counts said leak | 0 | 27 | 197 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| PLAN | 0 | 25 | 205 | 0.45 | leak | counts | race | — |
| MATCHED | 0 | 23 | 219 | 0.45 | leak | counts | race | — |
| MATCH | 0 | 23 | 219 | 0.45 | leak | counts | race | — |
| HAVING | 0 | 7 | 684 | 0.45 | leak | counts | npe | — |
| FIRST | 0 | 10 | 485 | 0.45 | leak | counts | leak | — |
| PARALLEL | 0 | 55 | 87 | 0.45 | leak | counts | race | — |
| ONLY | 0 | 9 | 507 | 0.45 | leak | counts | race | — |
| ALL | 0 | 12 | 384 | 0.45 | leak | counts | leak | — |
| SIMILAR TO | 0 | 28 | 158 | 0.45 | leak | counts | race | — |
| KEY | 0 | 15 | 287 | 0.44 | leak | counts | race | — |
| COLUMN | 0 | 20 | 198 | 0.44 | leak | counts | leak | — |
| END | 0 | 16 | 242 | 0.44 | leak | counts | npe | — |
| WORK | 0 | 7 | 532 | 0.44 | leak | counts | race | — |
| JOIN | 0 | 25 | 151 | 0.44 | leak | counts | npe | — |
| CONVERSION ⚠ counts said leak | 0 | 35 | 99 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| STORAGE | 0 | 33 | 100 | 0.43 | leak | counts | race | — |
| PARSER ⚠ counts said leak | 0 | 28 | 110 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| WHERE ⚠ counts said leak | 0 | 8 | 364 | 0.42 | off-by-one | judge (override) | off-by-one | — |
| SIMPLE | 0 | 19 | 156 | 0.42 | leak | counts | race | — |
| CHAIN | 0 | 26 | 107 | 0.42 | leak | counts | race | — |
| DO | 0 | 15 | 179 | 0.42 | leak | counts | leak | — |
| PATH | 0 | 18 | 142 | 0.42 | leak | counts | race | — |
| INDEX | 0 | 26 | 97 | 0.42 | leak | counts | leak | — |
| INCLUDE | 0 | 5 | 462 | 0.41 | leak | counts | race | — |
| INCLUDING ⚠ counts said leak | 0 | 5 | 462 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| REFERENCES | 0 | 19 | 129 | 0.41 | leak | counts | leak | — |
| EXISTS | 0 | 3 | 687 | 0.41 | leak | counts | leak | — |
| LOGGED ⚠ counts said leak | 0 | 27 | 87 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| DOCUMENT ⚠ counts said leak | 0 | 19 | 124 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| VIEW | 0 | 21 | 111 | 0.41 | leak | counts | leak | — |
| INPUT | 0 | 10 | 227 | 0.41 | leak | counts | race | — |
| ENCODING | 0 | 18 | 125 | 0.41 | leak | counts | race | — |
| CHECK | 0 | 18 | 124 | 0.41 | leak | counts | leak | — |
| VERSION ⚠ counts said leak | 0 | 19 | 105 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| CONTINUE | 0 | 16 | 122 | 0.40 | leak | counts | race | — |
| LOCAL | 0 | 14 | 139 | 0.40 | leak | counts | race | — |
| TARGET ⚠ counts said leak | 0 | 9 | 211 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| DEFINER | 0 | 10 | 190 | 0.40 | leak | counts | race | — |
| CONTENT ⚠ counts said leak | 0 | 19 | 95 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| POLICY | 0 | 15 | 114 | 0.40 | leak | counts | race | — |
| WRITE | 0 | 13 | 126 | 0.39 | leak | counts | race | — |
| CLUSTER | 0 | 25 | 65 | 0.39 | leak | counts | race | — |
| PRESERVE ⚠ counts said leak | 0 | 11 | 147 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| SEQUENCE | 0 | 15 | 108 | 0.39 | leak | counts | leak | — |
| RECURSIVE | 0 | 39 | 38 | 0.39 | leak | counts | race | — |
| SECOND | 0 | 9 | 166 | 0.39 | leak | counts | race | — |
| LABEL | 0 | 13 | 112 | 0.39 | leak | counts | race | — |
| CALL | 0 | 5 | 273 | 0.39 | leak | counts | leak | — |
| CALLED ON NULL INPUT ⚠ counts said leak | 0 | 5 | 273 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| CONDITIONAL ⚠ counts said leak | 0 | 11 | 131 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| BOTH | 0 | 2 | 559 | 0.39 | leak | counts | race | — |
| ROLE | 0 | 13 | 110 | 0.39 | leak | counts | leak | — |
| NESTED ⚠ counts said leak | 0 | 23 | 61 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| DECLARE | 0 | 14 | 100 | 0.39 | leak | counts | leak | — |
| WITHIN | 0 | 5 | 250 | 0.38 | leak | counts | race | — |
| CONFIGURATION ⚠ counts said leak | 0 | 13 | 100 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| FILTER | 0 | 10 | 123 | 0.38 | leak | counts | race | — |
| GROUPS | 0 | 12 | 98 | 0.38 | leak | counts | race | — |
| GROUPING | 0 | 12 | 98 | 0.38 | leak | counts | race | — |
| TRANSACTION | 0 | 22 | 52 | 0.38 | leak | counts | leak | — |
| NO ACTION | 0 | 12 | 91 | 0.37 | leak | counts | race | — |
| PROCEDURE | 0 | 16 | 66 | 0.37 | leak | counts | leak | — |
| PROCEDURAL ⚠ counts said leak | 0 | 16 | 66 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| OFF | 0 | 10 | 101 | 0.37 | leak | counts | race | — |
| ATTRIBUTE | 0 | 11 | 90 | 0.37 | leak | counts | race | — |
| CURRENT | 0 | 3 | 278 | 0.37 | leak | counts | race | — |
| SHARE | 0 | 7 | 132 | 0.37 | leak | counts | race | — |
| ALSO ⚠ counts said leak | 0 | 1 | 565 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| CLASS | 0 | 6 | 146 | 0.36 | leak | counts | race | — |
| IMPORT | 0 | 4 | 207 | 0.36 | leak | counts | race | — |
| THEN | 0 | 3 | 261 | 0.36 | leak | counts | npe | — |
| INCREMENT | 0 | 18 | 48 | 0.36 | leak | counts | race | — |
| OUT | 0 | 5 | 158 | 0.36 | leak | counts | race | — |
| TEMPLATE | 0 | 12 | 69 | 0.36 | leak | counts | race | — |
| CREATE | 0 | 5 | 155 | 0.36 | leak | counts | npe | — |
| UPDATE ⚠ counts said leak | 0 | 7 | 114 | 0.36 | off-by-one | judge (override) | off-by-one | — |
| ISOLATION | 0 | 10 | 77 | 0.36 | leak | counts | race | — |
| STATISTICS | 0 | 7 | 105 | 0.35 | leak | counts | race | — |
| EXPLAIN | 0 | 11 | 65 | 0.35 | leak | counts | leak | — |
| ANY | 0 | 3 | 207 | 0.35 | leak | counts | leak | — |
| ENCRYPTED ⚠ counts said leak | 0 | 36 | 19 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| PARTIAL | 0 | 13 | 54 | 0.35 | leak | counts | race | — |
| READ | 0 | 9 | 77 | 0.35 | leak | counts | race | — |
| SHOW | 0 | 0 | 818 | 0.35 | leak | counts | race | — |
| PARAMETER | 0 | 5 | 115 | 0.34 | leak | counts | race | — |
| CLOSE | 0 | 4 | 131 | 0.34 | leak | counts | race | — |
| RELEASE | 0 | 4 | 130 | 0.34 | leak | counts | leak | — |
| PRECISION | 0 | 3 | 155 | 0.34 | leak | counts | race | — |
| EVENT | 0 | 11 | 47 | 0.34 | leak | counts | race | — |
| ASSIGNMENT ⚠ counts said leak | 0 | 10 | 50 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| WINDOW | 0 | 9 | 55 | 0.33 | leak | counts | race | — |
| CACHE | 0 | 16 | 30 | 0.33 | leak | counts | race | — |
| RANGE | 0 | 3 | 140 | 0.33 | leak | counts | leak | — |
| YEAR | 0 | 4 | 101 | 0.33 | leak | counts | race | — |
| AUTHORIZATION | 0 | 9 | 48 | 0.33 | leak | counts | race | — |
| NEXT | 0 | 6 | 70 | 0.33 | leak | counts | leak | — |
| NULL ⚠ counts said race | 0 | 16 | 22 | 0.32 | npe | judge (override) | npe | — |
| NAMES | 0 | 2 | 140 | 0.32 | race | counts | race | — |
| NAME | 0 | 2 | 140 | 0.32 | race | counts | race | — |
| EXTERNAL | 0 | 3 | 103 | 0.32 | race | counts | race | — |
| RETURNING | 0 | 4 | 81 | 0.32 | race | counts | race | — |
| RETURN | 0 | 4 | 81 | 0.32 | race | counts | leak | — |
| RETURNS | 0 | 4 | 81 | 0.32 | race | counts | race | — |
| FINALIZE | 0 | 1 | 213 | 0.32 | race | counts | heisenbug | — |
| TRIGGER | 0 | 7 | 46 | 0.31 | race | counts | leak | — |
| FORMAT | 0 | 3 | 94 | 0.31 | race | counts | race | — |
| EACH | 0 | 0 | 388 | 0.31 | race | counts | race | — |
| MATERIALIZED | 0 | 5 | 58 | 0.31 | race | counts | race | — |
| PUBLICATION | 0 | 2 | 121 | 0.31 | race | counts | race | — |
| PASSING | 0 | 3 | 88 | 0.31 | race | counts | heisenbug | — |
| INITIALLY | 0 | 3 | 87 | 0.31 | race | counts | race | — |
| ROW | 0 | 3 | 85 | 0.31 | race | counts | leak | — |
| ROWS | 0 | 3 | 85 | 0.31 | race | counts | leak | — |
| PARTITION BY | 0 | 8 | 35 | 0.30 | race | counts | race | — |
| BEFORE | 0 | 2 | 112 | 0.30 | race | counts | race | — |
| TRUSTED | 0 | 6 | 45 | 0.30 | race | counts | heisenbug | — |
| LOAD | 0 | 6 | 45 | 0.30 | race | counts | race | — |
| COMPRESSION | 0 | 8 | 33 | 0.30 | race | counts | heisenbug | — |
| AFTER | 0 | 3 | 77 | 0.30 | race | counts | race | — |
| GLOBAL | 0 | 4 | 57 | 0.30 | race | counts | race | — |
| FOLLOWING | 0 | 1 | 146 | 0.30 | race | counts | race | — |
| IF | 0 | 2 | 95 | 0.30 | race | counts | leak | — |
| DEPTH | 0 | 5 | 44 | 0.29 | race | counts | race | — |
| OTHERS | 0 | 0 | 291 | 0.29 | race | counts | heisenbug | — |
| FALSE | 0 | 4 | 51 | 0.29 | race | counts | leak | — |
| RESPECT | 0 | 1 | 130 | 0.29 | race | counts | heisenbug | — |
| RESTRICT | 0 | 3 | 62 | 0.29 | race | counts | race | — |
| PRIOR | 0 | 1 | 129 | 0.29 | race | counts | race | — |
| RELATIVE | 0 | 2 | 83 | 0.29 | race | counts | race | — |
| ENFORCED | 0 | 3 | 61 | 0.29 | race | counts | heisenbug | — |
| ARRAY | 0 | 8 | 25 | 0.29 | race | counts | leak | — |
| IMPLICIT | 0 | 5 | 38 | 0.29 | race | counts | heisenbug | — |
| CONNECTION | 0 | 2 | 78 | 0.29 | race | counts | race | — |
| CHARACTERISTICS | 0 | 3 | 53 | 0.28 | race | counts | heisenbug | — |
| PREPARE | 0 | 5 | 34 | 0.28 | race | counts | race | — |
| PREPARED | 0 | 5 | 34 | 0.28 | race | counts | heisenbug | — |
| CONCURRENTLY | 0 | 5 | 33 | 0.28 | race | counts | race | — |
| LOCATION | 0 | 6 | 27 | 0.28 | race | counts | race | — |
| STRING | 0 | 6 | 27 | 0.28 | race | counts | heisenbug | — |
| KEEP | 0 | 3 | 49 | 0.28 | race | counts | race | — |
| LEADING | 0 | 0 | 204 | 0.28 | race | counts | race | — |
| SESSION | 0 | 4 | 33 | 0.27 | race | counts | race | — |
| MERGE | 0 | 4 | 31 | 0.27 | race | counts | leak | — |
| VIRTUAL | 0 | 4 | 29 | 0.26 | race | counts | race | — |
| PRIMARY KEY | 0 | 2 | 50 | 0.26 | race | counts | leak | — |
| SOME | 0 | 0 | 160 | 0.26 | race | counts | leak | — |
| DISTINCT ⚠ counts said race | 0 | 1 | 74 | 0.26 | npe | judge (override) | npe | — |
| DROP ⚠ counts said race | 0 | 2 | 46 | 0.26 | npe | judge (override) | npe | — |
| FOREIGN KEY | 0 | 4 | 26 | 0.26 | race | counts | leak | — |
| FAMILY | 0 | 1 | 67 | 0.26 | race | counts | heisenbug | — |
| MOVE | 0 | 2 | 42 | 0.25 | race | counts | race | — |
| START | 0 | 1 | 59 | 0.25 | race | counts | race | — |
| MODE | 0 | 1 | 56 | 0.25 | race | counts | race | — |
| UNKNOWN | 0 | 2 | 31 | 0.24 | race | counts | race | — |
| REPLACE | 0 | 1 | 46 | 0.24 | race | counts | leak | — |
| STRICT | 0 | 1 | 45 | 0.24 | race | counts | race | — |
| CASCADE | 0 | 4 | 16 | 0.23 | race | counts | leak | — |
| ADD | 0 | 1 | 43 | 0.23 | race | counts | leak | — |
| INSTEAD OF | 0 | 0 | 90 | 0.23 | race | counts | race | — |
| TREAT | 0 | 0 | 88 | 0.23 | race | counts | heisenbug | — |
| OPTION | 0 | 1 | 42 | 0.23 | race | counts | race | — |
| OPTIONS | 0 | 1 | 42 | 0.23 | race | counts | race | — |
| IDENTITY | 0 | 1 | 40 | 0.23 | race | counts | race | — |
| UNION ⚠ counts said race | 0 | 2 | 25 | 0.23 | npe | judge (override) | npe | — |
| TRUE | 0 | 2 | 25 | 0.23 | race | counts | leak | — |
| CATALOG | 0 | 2 | 25 | 0.23 | race | counts | race | — |
| CONFLICT | 0 | 3 | 18 | 0.23 | race | counts | race | — |
| UNIQUE | 0 | 0 | 79 | 0.23 | race | counts | leak | — |
| VARYING | 0 | 0 | 79 | 0.23 | race | counts | race | — |
| LAST | 0 | 1 | 34 | 0.22 | race | counts | leak | — |
| PRIVILEGES | 0 | 3 | 15 | 0.22 | heisenbug | counts | race | — |
| FORWARD | 0 | 1 | 30 | 0.22 | heisenbug | counts | heisenbug | — |
| INSERT ⚠ counts said heisenbug | 0 | 2 | 19 | 0.21 | off-by-one | judge (override) | off-by-one | — |
| ALWAYS | 0 | 1 | 29 | 0.21 | heisenbug | counts | race | — |
| FORCE | 0 | 1 | 29 | 0.21 | heisenbug | counts | race | — |
| INHERITS | 0 | 2 | 18 | 0.21 | heisenbug | counts | race | — |
| LOCK ⚠ counts said heisenbug | 0 | 3 | 13 | 0.21 | leak | judge (override) | leak | — |
| SKIP LOCKED | 0 | 3 | 13 | 0.21 | heisenbug | counts | race | — |
| CYCLE | 0 | 1 | 26 | 0.21 | heisenbug | counts | race | — |
| SCALAR | 0 | 4 | 9 | 0.21 | heisenbug | judge | heisenbug | — |
| ATOMIC | 0 | 1 | 25 | 0.21 | heisenbug | counts | race | — |
| OVERLAPS | 0 | 1 | 23 | 0.20 | heisenbug | counts | race | — |
| COPY ⚠ counts said heisenbug | 0 | 1 | 22 | 0.20 | leak | judge (override) | leak | — |
| COMMENT | 0 | 3 | 10 | 0.20 | heisenbug | counts | race | — |
| EXCEPT ⚠ counts said heisenbug | 0 | 1 | 19 | 0.19 | leak | judge (override) | leak | — |
| REPEATABLE | 0 | 0 | 40 | 0.19 | heisenbug | counts | race | — |
| HOLD | 0 | 0 | 40 | 0.19 | heisenbug | counts | race | — |
| PLACING | 0 | 0 | 40 | 0.19 | heisenbug | counts | heisenbug | — |
| ASSERTION | 0 | 3 | 8 | 0.19 | race | judge | race | — |
| ROUTINE | 0 | 2 | 11 | 0.19 | heisenbug | counts | race | — |
| INTERSECT ⚠ counts said heisenbug | 0 | 1 | 17 | 0.19 | leak | judge (override) | leak | — |
| DAY | 0 | 0 | 32 | 0.18 | heisenbug | counts | race | — |
| ABSOLUTE | 0 | 0 | 30 | 0.18 | heisenbug | counts | race | — |
| TRAILING | 0 | 2 | 8 | 0.17 | race | judge | race | — |
| IGNORE | 0 | 0 | 27 | 0.17 | heisenbug | counts | race | — |
| GROUP BY ⚠ counts said heisenbug | 0 | 0 | 26 | 0.17 | npe | judge (override) | npe | — |
| LATERAL | 0 | 0 | 26 | 0.17 | heisenbug | counts | race | — |
| NOTHING | 0 | 1 | 12 | 0.17 | heisenbug | counts | race | — |
| CHECKPOINT | 0 | 1 | 12 | 0.17 | heisenbug | counts | race | — |
| STABLE | 0 | 0 | 25 | 0.17 | heisenbug | counts | race | — |
| CUBE | 0 | 2 | 7 | 0.17 | race | judge | race | — |
| OLD | 0 | 2 | 7 | 0.17 | race | judge | race | — |
| SNAPSHOT | 0 | 0 | 23 | 0.16 | heisenbug | counts | race | — |
| BEGIN ⚠ counts said heisenbug | 0 | 0 | 22 | 0.16 | leak | judge (override) | leak | — |
| PERIOD | 0 | 0 | 22 | 0.16 | heisenbug | counts | race | — |
| DICTIONARY | 0 | 1 | 10 | 0.16 | heisenbug | counts | heisenbug | — |
| INVOKER | 0 | 0 | 21 | 0.16 | heisenbug | counts | race | — |
| NONE | 0 | 0 | 21 | 0.16 | heisenbug | counts | race | — |
| MINUTE | 0 | 0 | 21 | 0.16 | heisenbug | counts | race | — |
| IMMEDIATE | 0 | 0 | 20 | 0.16 | heisenbug | counts | race | — |
| UNTIL | 0 | 0 | 20 | 0.16 | heisenbug | counts | heisenbug | — |
| COMMIT ⚠ counts said heisenbug | 0 | 0 | 19 | 0.16 | leak | judge (override) | leak | — |
| COMMITTED | 0 | 0 | 19 | 0.16 | heisenbug | counts | race | — |
| INLINE | 0 | 2 | 5 | 0.15 | heisenbug | judge | heisenbug | — |
| FETCH ⚠ counts said heisenbug | 0 | 0 | 18 | 0.15 | leak | judge (override) | leak | — |
| HOUR | 0 | 0 | 17 | 0.15 | heisenbug | counts | race | — |
| OUTER JOIN | 0 | 3 | 3 | 0.15 | npe | judge | npe | — |
| DEFAULT ⚠ counts said heisenbug | 0 | 0 | 16 | 0.15 | leak | judge (override) | leak | — |
| DEFAULTS | 0 | 0 | 16 | 0.15 | heisenbug | counts | heisenbug | — |
| REFERENCING | 0 | 1 | 7 | 0.15 | race | judge | race | — |
| CSV | 0 | 1 | 7 | 0.15 | race | judge | race | — |
| DELETE ⚠ counts said heisenbug | 0 | 0 | 15 | 0.14 | off-by-one | judge (override) | off-by-one | — |
| VOLATILE | 0 | 2 | 4 | 0.14 | race | judge | race | — |
| TIES | 0 | 0 | 14 | 0.14 | heisenbug | counts | race | — |
| STANDALONE | 0 | 0 | 14 | 0.14 | heisenbug | counts | heisenbug | — |
| ABSENT | 0 | 0 | 14 | 0.14 | heisenbug | counts | heisenbug | — |
| HEADER | 0 | 1 | 6 | 0.14 | heisenbug | judge | heisenbug | — |
| ALTER ⚠ counts said heisenbug | 0 | 0 | 13 | 0.14 | npe | judge (override) | npe | — |
| UNBOUNDED | 0 | 0 | 13 | 0.14 | heisenbug | counts | race | — |
| DISCARD | 0 | 0 | 13 | 0.14 | heisenbug | counts | race | — |
| EXCLUDE | 0 | 0 | 13 | 0.14 | heisenbug | counts | race | — |
| EXCLUDING | 0 | 0 | 13 | 0.14 | heisenbug | counts | heisenbug | — |
| REFRESH | 0 | 0 | 12 | 0.13 | heisenbug | counts | race | — |
| EXCLUSIVE | 0 | 0 | 12 | 0.13 | heisenbug | counts | race | — |
| EMPTY | 0 | 0 | 12 | 0.13 | heisenbug | counts | race | — |
| GRANT | 0 | 1 | 5 | 0.13 | leak | judge | leak | — |
| MONTH | 0 | 0 | 11 | 0.13 | heisenbug | counts | race | — |
| BREADTH | 0 | 0 | 10 | 0.12 | heisenbug | counts | race | — |
| OWNER | 0 | 0 | 10 | 0.12 | heisenbug | counts | race | — |
| OMIT | 0 | 0 | 10 | 0.12 | heisenbug | counts | heisenbug | — |
| NATIONAL | 0 | 0 | 10 | 0.12 | heisenbug | counts | heisenbug | — |
| ASYMMETRIC | 0 | 1 | 4 | 0.12 | race | judge | race | — |
| ORDER BY | 0 | 0 | 9 | 0.12 | npe | judge | npe | — |
| FREEZE | 0 | 0 | 9 | 0.12 | race | judge | race | — |
| BACKWARD | 0 | 0 | 9 | 0.12 | heisenbug | judge | heisenbug | — |
| TEMPORARY | 0 | 1 | 3 | 0.11 | leak | judge | leak | — |
| TRUNCATE | 0 | 0 | 6 | 0.10 | leak | judge | leak | — |
| DEFERRED | 0 | 0 | 6 | 0.10 | race | judge | race | — |
| IMMUTABLE | 0 | 0 | 6 | 0.10 | race | judge | race | — |
| ATTACH | 0 | 0 | 6 | 0.10 | race | judge | race | — |
| CAST | 0 | 0 | 6 | 0.10 | leak | judge | leak | — |
| HANDLER | 0 | 1 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| CURSOR | 0 | 0 | 5 | 0.09 | leak | judge | leak | — |
| PRECEDING | 0 | 0 | 5 | 0.09 | race | judge | race | — |
| DISABLE | 0 | 0 | 5 | 0.09 | race | judge | race | — |
| ZONE | 0 | 0 | 5 | 0.09 | race | judge | race | — |
| REPLICA | 0 | 0 | 5 | 0.09 | race | judge | race | — |
| RENAME | 0 | 0 | 4 | 0.08 | leak | judge | leak | — |
| SERIALIZABLE | 0 | 0 | 4 | 0.08 | race | judge | race | — |
| WRAPPER | 0 | 0 | 4 | 0.08 | race | judge | race | — |
| ESCAPE | 0 | 1 | 1 | 0.07 | race | judge | race | — |
| SYMMETRIC | 0 | 0 | 3 | 0.07 | race | judge | race | — |
| PASSWORD | 0 | 0 | 3 | 0.07 | race | judge | race | — |
| REVOKE | 0 | 2 | 0 | 0.06 | leak | judge | leak | — |
| INNER JOIN | 0 | 0 | 2 | 0.06 | npe | judge | npe | — |
| VERBOSE | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| DETACH | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| ADMIN | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| ABORT | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| QUOTES | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| WHITESPACE | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| UNENCRYPTED | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| YES | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| WAIT | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| VACUUM | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| SCROLL | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| RESTART | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| ORDINALITY | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| LEFT JOIN | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| OFFSET | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| ROLLBACK | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| GROUPING SETS | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| NOTIFY | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| COLLATE | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| OWNED BY | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| SUBSCRIPTION | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| UNCONDITIONAL | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| INSENSITIVE | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| REASSIGN | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| COLLATION | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| LARGE OBJECT | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| RESET | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| STRIP | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| SYSTEM_USER | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| RIGHT JOIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ASC ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DESC ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FULL JOIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CROSS JOIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ELSE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SAVEPOINT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ILIKE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ROLLUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| REINDEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DEFERRABLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UNCOMMITTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DEALLOCATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LISTEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UNLISTEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TABLESPACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| INOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISNULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NOTNULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MINVALUE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MAXVALUE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UNLOGGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NOWAIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TABLESAMPLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UESCAPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LEAKPROOF | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ASENSITIVE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OIDS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SETOF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VARIADIC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DELIMITER ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STDIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STDOUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OVERRIDING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LSN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFKC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFKD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REPACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INDENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SESSION_USER ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ENUM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| REF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): SELECT (counts said leak, now off-by-one), WHERE (counts said leak, now off-by-one), INSERT (counts said heisenbug, now off-by-one), UPDATE (counts said leak, now off-by-one), DELETE (counts said heisenbug, now off-by-one), GROUP BY (counts said heisenbug, now npe), DISTINCT (counts said race, now npe), UNION (counts said race, now npe), DROP (counts said race, now npe), ALTER (counts said heisenbug, now npe), NULL (counts said race, now npe), DEFAULT (counts said heisenbug, now leak), EXCEPT (counts said heisenbug, now leak), INTERSECT (counts said heisenbug, now leak), COMMIT (counts said heisenbug, now leak), BEGIN (counts said heisenbug, now leak), LOCK (counts said heisenbug, now leak), COPY (counts said heisenbug, now leak), FETCH (counts said heisenbug, now leak), EXECUTE (counts said npe, now race), LANGUAGE (counts said npe, now race), GENERATED (counts said npe, now race), NESTED (counts said leak, now heisenbug), CONDITIONAL (counts said leak, now heisenbug), PROCEDURAL (counts said leak, now heisenbug), VALIDATOR (counts said leak, now heisenbug), ENCRYPTED (counts said leak, now heisenbug), CALLED ON NULL INPUT (counts said leak, now heisenbug), PARSER (counts said leak, now heisenbug), CONFIGURATION (counts said leak, now heisenbug), CONVERSION (counts said leak, now heisenbug), MAPPING (counts said leak, now heisenbug), LOGGED (counts said leak, now heisenbug), SYSTEM (counts said npe, now race), INCLUDING (counts said leak, now heisenbug), DATA (counts said npe, now race), ASSIGNMENT (counts said leak, now heisenbug), PRESERVE (counts said leak, now heisenbug), SUPPORT (counts said leak, now heisenbug), DEPENDS ON (counts said leak, now heisenbug), DOCUMENT (counts said leak, now heisenbug), CONTENT (counts said leak, now heisenbug), TARGET (counts said leak, now heisenbug), SOURCE (counts said leak, now heisenbug), EXPRESSION (counts said leak, now heisenbug), VERSION (counts said leak, now heisenbug), METHOD (counts said npe, now heisenbug), SQL (counts said npe, now race), ALSO (counts said leak, now heisenbug), PROGRAM (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 9/20 also have an acceptable tier. Not members: none.

## sql-keyword
_Name a SQL keyword_

Works on my machine:
- [ ] LATERAL
- [ ] ILIKE
- [ ] SAVEPOINT
- [ ] other: 

Bit Flip:
- [ ] UESCAPE
- [ ] LEAKPROOF
- [ ] SYSID
- [ ] ORDINALITY
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 83 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 29 |
| aliases | done | 62 |
| recall | done | 72 |
| links | done | 0 |
| precision | done | 9 |
| search | failed | 0 |
| report | pending |  |

## sql-keyword
_Name a SQL keyword_

Works on my machine:
- [ ] LATERAL
- [ ] ILIKE
- [ ] SAVEPOINT
- [ ] other: 

Bit Flip:
- [ ] UESCAPE
- [ ] LEAKPROOF
- [ ] SYSID
- [ ] ORDINALITY
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 83 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 29 |
| aliases | done | 62 |
| recall | done | 72 |
| links | done | 0 |
| precision | done | 9 |
| search | failed | 0 |
| report | pending |  |

## Pipeline report

Generated 2026-12-05 23:28 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/sql-keyword.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (LEAKPROOF; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/sql-keyword.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 405, pass B kept 358 of 514 harvested lines |
| obvious coverage | PASS | 52/52 obvious answers accepted |
| head recall | PASS | head 10/11 well-known probe answers playable (91%, bar 80% for claude-sonnet-5-5); all depths 107/144 (74%); 0 Inbox-only, 37 added to the Inbox; misses: TOP, FETCH FIRST, QUALIFY, CONNECT BY, START WITH, PIVOT, UNPIVOT, ROWNUM, UNION ALL, MINUS, STRAIGHT_JOIN, CROSS APPLY ... (design/recall/sql-keyword-probe.md) |
| link coverage | WARN | 11/403 answers have an article (11 found now) (3%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 9/20 with acceptable tier |
| answer count | PASS | 403 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 29 | 29 |
| Memory leak | 135 | 135 |
| Race condition | 130 | 130 |
| Heisenbug | 103 | 103 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 40.

Source gaps (report only, adopting a source is the owner's call): 37 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/sql-keyword.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: LEAKPROOF**: cautionary: PostgreSQL 9.2 introduced LEAKPROOF to fix the leaky-view problem, where a user-defined function in a WHERE clause could see rows that a security_barrier view or row-level security policy was meant to hide.
- **Works on my machine: none**: LATERAL, ILIKE and SAVEPOINT are known sincerely by ordinary SQL users and have no in-joke or shibboleth reputation, so typing them signals nothing.

Contenders:

- Bit Flip: SIMILAR TO: oddity: SQL:1999's SIMILAR TO is a hybrid pattern syntax that combines LIKE's % and _ wildcards with regex operators, and PostgreSQL is essentially the only major engine that implements it.
- Bit Flip: INHERITS: first: PostgreSQL's table inheritance (CREATE TABLE ... INHERITS) survives from Michael Stonebraker's object-relational POSTGRES project at Berkeley, which is where the database's name comes from.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## sql-keyword
_Name a SQL keyword_

Works on my machine:
- [ ] LATERAL
- [ ] ILIKE
- [ ] SAVEPOINT
- [ ] other: 

Bit Flip:
- [ ] UESCAPE
- [ ] LEAKPROOF
- [ ] SYSID
- [ ] ORDINALITY
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 83 |
| compare | done | 0 |
| escalate | done | 39 |
| merge | done | 29 |
| aliases | done | 62 |
| recall | done | 72 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:56 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (36): STRING, SQL, TOP, FETCH FIRST, QUALIFY, CONNECT BY, START WITH, PIVOT, UNPIVOT, ROWNUM, UNION ALL, MINUS, STRAIGHT_JOIN, CROSS APPLY, OUTER APPLY, ON CONFLICT, ON DUPLICATE KEY UPDATE, OUTPUT, LOW_PRIORITY, PRAGMA, AUTO_INCREMENT, INITIALLY DEFERRED, GENERATED ALWAYS, WITHOUT ROWID, IS DISTINCT FROM, GLOB, REGEXP, UNBOUNDED PRECEDING, WITHIN GROUP, NULLS FIRST, CURRENT ROW, START TRANSACTION, DENY, ISOLATION LEVEL, FOR UPDATE, LOOP.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/sql-keyword.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:29 UTC (Sonnet; its 29 unsure to Opus, which answered 29; precision check 9/10; flagged (rejected): CURRENT_USER (Reserved in the appendix and kwlist.h, but it is a niladic function, and the scope excludes function names even when reserved.))

- Accepted into their suggested tiers as (auto), no source names them (231): LSN, DO NOTHING, MATERIALIZED VIEW, ANTI JOIN, ASOF JOIN, CLUSTER BY, CLUSTERED, CORRESPONDING, DEFINE, DELAYED, DESCRIBE, DIAGNOSTICS, DISTINCTROW, DISTRIBUTE BY, DYNAMIC, ELSEIF, EXIT, FAIL, FULLTEXT, HIGH_PRIORITY, HOLDLOCK, IDENTIFIED, IDENTITY_INSERT, INDEXED, INDICATOR, ITERATE, LATERAL VIEW, LEAVE, LEFT SEMI JOIN, MATCH_RECOGNIZE, MEASURES, NOAUDIT, NOCOMPRESS, NOCYCLE, NOLOCK, NONCLUSTERED, PATTERN, PCTFREE, PERMUTE, POSITIONAL JOIN, RAISE, RAISERROR, RESIGNAL, ROWGUIDCOL, ROWID, SAMPLE, SEMI JOIN, SIGNAL, SORT BY, SQLEXCEPTION, SQLSTATE, SQLWARNING, SQL_CALC_FOUND_ROWS, SUBSET, SUMMARIZE, SYNONYM, SYSTEM_TIME, UNDROP, WAITFOR, WHENEVER, WHILE, ZEROFILL, ACCORDING, ADA, ALLOCATE, ALTER SYSTEM, ARE, BEGIN_FRAME, BEGIN_PARTITION, BERNOULLI, BINARY, BY, CASCADED, CATALOG_NAME, CHARACTERS, CHARACTER_SET_NAME, CHARACTER_SET_SCHEMA, CHARACTER_SET_CATALOG, CLASS_ORIGIN, COLLATION_CATALOG, COLLATION_NAME, COLLATION_SCHEMA, COLUMN_NAME, COMMAND_FUNCTION, COMMAND_FUNCTION_CODE, CONDITION, CONDITION_NUMBER, CONNECT, CONNECTION_NAME, CONSTRAINT_CATALOG, CONSTRAINT_NAME, CONSTRAINT_SCHEMA, CONSTRUCTOR, CONTAINS, CONTROL, COPARTITION, CURRENT_CATALOG, CURRENT_DATE, CURRENT_PATH, CURRENT_ROLE, CURRENT_SCHEMA, CURRENT_TIME, CURRENT_TIMESTAMP, CURRENT_DEFAULT_TRANSFORM_GROUP, CURRENT_TRANSFORM_GROUP_FOR_TYPE, CURSOR_NAME, DATETIME_INTERVAL_CODE, DATETIME_INTERVAL_PRECISION, DEGREE, DESCRIPTOR, DETERMINISTIC, DISCONNECT, DYNAMIC_FUNCTION, DYNAMIC_FUNCTION_CODE, END-EXEC, END_FRAME, END_PARTITION, EQUALS, EVERY, EXCEPTION, FILE, FINAL, FLAG, FORTRAN, FOUND, FRAME_ROW, FREE, GENERAL, GET, GOTO, GRANTED, HIERARCHY, IMPLEMENTATION, INITIAL, INSTANCE, INSTANTIABLE, INTERVAL, JSON_TABLE_PRIMITIVE, LIBRARY, LIKE_REGEX, LINK, LOCALTIME, LOCALTIMESTAMP, LOCATOR, MAP, MEMBER, MESSAGE_LENGTH, MESSAGE_OCTET_LENGTH, MESSAGE_TEXT, MOD, MODIFIES, MODULE, MULTISET, NAMESPACE, NESTING, NO, NORMALIZED, OCCURRENCE, OCTETS, OF, ON NULL, ONE, OPEN, ORDERING, OVERFLOW, PAD, PASCAL, PASS, PASSTHROUGH, PAST, PERCENT, PIPE, PLI, PORTION, PRECEDES, PUBLIC, RECOVERY, RESTORE, RESULT, RETURNED_CARDINALITY, RETURNED_LENGTH, RETURNED_SQLSTATE, RETURNED_OCTET_LENGTH, ROUTINE_CATALOG, ROUTINE_NAME, ROUTINE_SCHEMA, ROW_COUNT, RUNNING, SCALE, SCHEMA_NAME, SCOPE, SCOPE_CATALOG, SCOPE_NAME, SCOPE_SCHEMA, SECTION, SEEK, SELECTIVE, SELF, SEMANTICS, SENSITIVE, SERVER_NAME, SIZE, SORT_DIRECTION, SPACE, SPECIFIC, SPECIFIC_NAME, SQLCODE, SQLERROR, STATE, STATIC, STRUCTURE, STYLE, SUBCLASS_ORIGIN, SUBMULTISET, SUCCEEDS, TIMEZONE_HOUR, TIMEZONE_MINUTE, TRANSLATION, UNDER, UNLINK, UNMATCHED, UNNEST, USAGE, VERSIONING, XMLATTRIBUTES, XMLBINARY, XMLCAST, XMLDECLARATION, XMLEXISTS, XMLNAMESPACES, XMLSCHEMA.
- Folded into an existing answer as an alias (7): INSERT OR REPLACE -> REPLACE, TRAN -> TRANSACTION, GROUP -> GROUP BY, ORDER -> ORDER BY, ASOF -> ASOF JOIN, ELSIF -> ELSEIF, LEFT ANTI JOIN -> ANTI JOIN.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/sql-keyword.md: 26.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
