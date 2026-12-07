# Scoring: sql-keyword (Name a SQL keyword)

402 answers (Bit Flip and Works on my machine left out); 63 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 34 (8%) | 5 | 0 |
| npe | 85 (21%) | 29 | 0 |
| leak | 32 (8%) | 135 | 0 |
| race | 3 (1%) | 130 | 0 |
| heisenbug | 248 (62%) | 103 | 0 |

Same tier as today: 111/402 (28%).

## Off-by-one (34)

SELECT 5.9 [731c 670860q 0f 0s 0p], WHERE 5.6 [0c 9114q 0f 0s 0p], AND 5.5 [0c 95q 0f 0s 0p], FROM 5.4 [50c 0q 0f 0s 0p], INSERT 5.1 [572c 5121q 0f 0s 0p], HAVING 5.0* [343c 1171q 0f 0s 0p], TRUNCATE 5.0* [204c 0q 2f 0s 0p], AS 5.0* [106c 0q 0f 0s 0p], ALTER 5.0* [0c 1127q 2f 0s 0p], INTO 5.0* [0c 0q 0f 0s 0p], RIGHT JOIN 5.0* [0c 235q 0f 0s 0p], ASC 5.0* [0c 0q 0f 0s 0p], DESC 5.0* [0c 0q 0f 0s 0p], OUTER JOIN 5.0* [0c 1685q 0f 0s 0p], DATABASE 5.0* [0c 197891q 0f 0s 0p], JOIN 5.0 [0c 0q 0f 0s 0p], OR 5.0* [0c 158q 0f 0s 0p], SET 5.0* [0c 0q 0f 0s 0p], VALUES 5.0* [0c 0q 0f 0s 0p], VIEW 5.0* [0c 184q 0f 0s 0p], CASE 5.0* [0c 8187q 1f 0s 0p], EXISTS 5.0* [0c 1784q 0f 0s 0p], DEFAULT 5.0* [0c 2026q 0f 0s 0p], BETWEEN 5.0* [0c 0q 4f 0s 0p], COMMIT 5.0* [0c 0q 5f 0s 0p], FOREIGN KEY 5.0* [0c 11382q 1f 0s 0p], UNIQUE 5.0* [0c 1375q 0f 0s 0p], DELETE 4.8 [145c 0q 0f 0s 0p], CREATE 4.8 [0c 0q 0f 0s 0p], TABLE 4.8 [0c 1944q 1f 0s 0p], LIKE 4.7 [0c 3206q 0f 0s 0p], UPDATE 4.6 [377c 12101q 0f 0s 0p], NOT 4.6 [0c 53q 0f 0s 0p], NULL 4.5 [1094c 16329q 2f 0s 0p]

## Null pointer exception (85)

LIMIT 4.4 [0c 0q 0f 0s 0p], ORDER BY 4.4 [107c 7664q 0f 0s 0p], PRIMARY KEY 4.3 [0c 4562q 0f 0s 0p], IN 4.2 [0c 154q 0f 0s 0p], DROP 4.1 [0c 154q 1f 0s 0p], DISTINCT 4.0 [0c 0q 0f 0s 0p], GROUP BY 4.0 [170c 27942q 0f 0s 0p], ON 4.0* [0c 35q 0f 0s 0p], ELSE 4.0* [0c 0q 0f 0s 0p], SCHEMA 4.0* [0c 0q 1f 0s 0p], OFFSET 4.0* [0c 0q 0f 0s 0p], FULL JOIN 4.0* [0c 5q 0f 0s 0p], WHEN 4.0* [0c 0q 0f 0s 0p], THEN 4.0* [0c 0q 0f 0s 0p], END 4.0* [0c 0q 0f 0s 0p], ALL 4.0* [0c 0q 0f 0s 0p], COLUMN 4.0* [0c 344q 1f 0s 0p], PROCEDURE 4.0* [0c 0q 0f 0s 0p], FUNCTION 4.0* [0c 0q 0f 0s 0p], KEY 4.0* [0c 0q 0f 0s 0p], CAST 4.0* [0c 0q 1f 0s 0p], ADD 4.0* [0c 0q 0f 0s 0p], LEFT JOIN 4.0 [0c 8269q 0f 0s 0p], UNION 4.0 [0c 0q 21f 0s 0p], INNER JOIN 3.9 [0c 6666q 0f 0s 0p], ROLLBACK 3.5 [0c 0q 0f 0s 0p], INDEX 3.4 [0c 0q 0f 0s 0p], TRIGGER 3.0 [0c 0q 0f 0s 0p], IS 3.0* [0c 0q 0f 0s 0p], FOR 3.0* [0c 0q 0f 0s 0p], USING 3.0* [0c 1814q 0f 0s 0p], TRUE 3.0* [0c 0q 0f 0s 0p], FALSE 3.0* [0c 0q 0f 0s 0p], IF 3.0* [0c 0q 0f 0s 0p], REPLACE 3.0* [0c 0q 3f 0s 0p], WITH 3.0 [0c 4238q 3f 0s 0p], ISNULL 2.9 [0c 707q 0f 0s 0p], CHECK 2.9 [0c 0q 49f 0s 0p], TRANSACTION 2.9 [0c 0q 1f 0s 0p], DECLARE 2.9 [0c 0q 0f 0s 0p], SHOW 2.8 [0c 0q 1f 0s 0p], REFERENCES 2.8 [0c 17238q 0f 0s 0p], TEMPORARY 2.7 [0c 0q 0f 0s 0p], COMMITTED 2.7 [0c 0q 5f 0s 0p], EXECUTE 2.7 [0c 0q 0f 0s 0p], COMMENT 2.6 [0c 0q 1f 0s 0p], CONSTRAINT 2.6 [0c 8907q 0f 0s 0p], EXCEPT 2.6 [0c 0q 0f 0s 0p], CROSS JOIN 2.6 [0c 537q 2f 0s 0p], USER 2.6 [0c 0q 0f 0s 0p], LOCK 2.6 [0c 0q 4f 0s 0p], ROWS 2.5 [0c 7782q 1f 0s 0p], GRANT 2.5 [0c 0q 2f 0s 0p], BEGIN 2.5 [0c 0q 0f 0s 0p], EXPLAIN 2.5 [0c 0q 3f 0s 0p], CALL 2.4 [0c 0q 0f 0s 0p], RETURNS 2.4 [0c 0q 0f 0s 0p], ANY 2.4 [0c 0q 0f 0s 0p], IDENTITY 2.4 [0c 0q 6f 0s 0p], INTERSECT 2.3 [0c 0q 1f 0s 0p] ...

## Memory leak (32)

PARTITION BY 2.0 [0c 274q 0f 0s 0p], SERIALIZABLE 1.8 [0c 895q 0f 0s 0p], GENERATED 1.7 [0c 209q 0f 0s 0p], NESTED 1.6 [0c 16533q 0f 0s 0p], ENCRYPTED 1.5 [0c 37133q 0f 0s 0p], ROLLUP 1.5 [0c 1460q 5f 0s 0p], MATERIALIZED 1.5 [0c 64q 0f 0s 0p], CHECKPOINT 1.5 [0c 387q 1f 0s 0p], VARYING 1.4 [0c 54q 0f 0s 0p], TABLESPACE 1.4 [0c 325q 0f 0s 0p], CATALOG 1.3 [0c 458q 0f 0s 0p], ENCODING 1.3 [0c 25257q 0f 0s 0p], INLINE 1.2 [0c 3790q 0f 0s 0p], OPTIONS 1.2 [0c 393q 7f 0s 0p], REINDEX 1.2 [0c 479q 0f 0s 0p], DEFAULTS 1.1 [0c 3700q 0f 0s 0p], INOUT 1.1 [0c 100q 0f 0s 0p], STDIN 1.1 [0c 4316q 0f 0s 0p], GROUPS 1.0* [0c 468q 0f 0s 0p], NOTNULL 1.0* [0c 302q 0f 0s 0p], NAMES 1.0* [0c 881q 1f 0s 0p], GROUPING SETS 0.9 [0c 12102q 2f 0s 0p], STDOUT 0.9 [0c 5479q 0f 0s 0p], VARIADIC 0.9 [0c 683q 0f 0s 0p], OVERRIDING 0.8 [0c 8155q 0f 0s 0p], DEPENDS ON 0.7 [0c 71q 1f 0s 0p], WHITESPACE 0.7 [0c 4623q 1f 0s 0p], CHARACTERISTICS 0.6 [0c 116q 0f 0s 0p], MAPPING 0.6 [0c 9927q 0f 0s 0p], TRUSTED 0.6 [0c 68q 0f 0s 0p], VALIDATOR 0.4 [0c 67508q 3f 0s 0p], QUOTES 0.0* [0c 2141q 0f 0s 0p]

## Race condition (3)

PARALLEL 1.4 [0c 0q 42f 0s 0p], GLOBAL 1.4 [0c 0q 29f 0s 0p], INDENT 0.7 [0c 0q 37f 0s 0p]

## Heisenbug (248)

RECURSIVE 2.0 [0c 0q 0f 0s 0p], NEW 1.9 [0c 0q 0f 0s 0p], ATOMIC 1.9 [0c 0q 1f 0s 0p], SOME 1.9 [0c 0q 0f 0s 0p], INCLUDE 1.9 [0c 0q 1f 0s 0p], LOAD 1.9 [0c 0q 0f 0s 0p], MINUTE 1.9 [0c 0q 0f 0s 0p], OPTION 1.9 [0c 0q 0f 0s 0p], COPY 1.9 [0c 0q 1f 0s 0p], WINDOW 1.9 [0c 0q 2f 0s 0p], ILIKE 1.9 [0c 0q 0f 0s 0p], CLOSE 1.9 [0c 0q 0f 0s 0p], FIRST 1.9 [0c 0q 0f 0s 0p], PRECISION 1.8 [0c 0q 0f 0s 0p], PREPARE 1.8 [0c 0q 0f 0s 0p], HOUR 1.8 [0c 0q 0f 0s 0p], CURRENT 1.8 [0c 0q 0f 0s 0p], GROUPING 1.8 [0c 0q 0f 0s 0p], REFRESH 1.8 [0c 0q 0f 0s 0p], ACCESS 1.8 [0c 0q 0f 0s 0p], START 1.8 [0c 0q 1f 0s 0p], LEVEL 1.8 [0c 0q 0f 0s 0p], MODE 1.8 [0c 0q 0f 0s 0p], NONE 1.8 [0c 0q 0f 0s 0p], ESCAPE 1.7 [0c 0q 1f 0s 0p], ISOLATION 1.7 [0c 0q 0f 0s 0p], BOTH 1.7 [0c 0q 0f 0s 0p], WITHOUT 1.7 [0c 0q 0f 0s 0p], AUTHORIZATION 1.7 [0c 0q 0f 0s 0p], RELEASE 1.7 [0c 0q 2f 0s 0p], SESSION 1.7 [0c 0q 4f 0s 0p], OFF 1.7 [0c 0q 0f 0s 0p], EVENT 1.7 [0c 0q 0f 0s 0p], ENABLE 1.6 [0c 0q 0f 0s 0p], VACUUM 1.6 [0c 0q 0f 0s 0p], MATCH 1.6 [0c 0q 3f 0s 0p], SAVEPOINT 1.6 [0c 0q 0f 0s 0p], CUBE 1.6 [0c 0q 4f 0s 0p], IMMUTABLE 1.6 [0c 0q 0f 0s 0p], PREPARED 1.6 [0c 0q 0f 0s 0p], REPLICA 1.6 [0c 0q 0f 0s 0p], SECURITY 1.6 [0c 0q 0f 0s 0p], RESET 1.6 [0c 0q 0f 0s 0p], NEXT 1.6 [0c 0q 1f 0s 0p], LAST 1.6 [0c 0q 6f 0s 0p], VIRTUAL 1.6 [0c 0q 0f 0s 0p], SNAPSHOT 1.6 [0c 0q 0f 0s 0p], RANGE 1.6 [0c 0q 0f 0s 0p], LOCAL 1.6 [0c 0q 2f 0s 0p], MAXVALUE 1.6 [0c 0q 0f 0s 0p], CLUSTER 1.5 [0c 0q 0f 0s 0p], INCREMENT 1.5 [0c 0q 0f 0s 0p], STATISTICS 1.5 [0c 0q 0f 0s 0p], NOTHING 1.5 [0c 0q 1f 0s 0p], OBJECT 1.5 [0c 0q 0f 0s 0p], READ 1.5 [0c 0q 0f 0s 0p], CACHE 1.5 [0c 0q 0f 0s 0p], UNKNOWN 1.5 [0c 0q 0f 0s 0p], ERROR 1.5 [0c 0q 1f 0s 0p], DO 1.5 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
