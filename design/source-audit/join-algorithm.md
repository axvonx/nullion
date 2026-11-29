# Source audit: join-algorithm (Name a join algorithm)

Status draft, 53 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Band and interval · ~6 in bank · 5 verified missing

Missing: range join, epsilon join, similarity join, temporal join, inequality join

- ✓ github `duckdb/duckdb src/execution/operator/join`: 18 entries, 4 already in the bank, 14 new; lists 1 of the missing (range join). New: CMakeLists, join filter pushdown, outer join marker, asof join, blockwise nl join, comparison join, cross product, delim join, join, left delim join
- ✓ url `https://en.wikipedia.org/wiki/Join_(SQL)`: HTTP 200, 261438 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Nested-loop family · ~6 in bank · 3 verified missing

Missing: naive nested-loop join, page nested-loop join, tuple nested-loop join

- ✗ local `src/postgres/src/backend/executor`: no such path under ~/nullion-corpora
- ✓ github `duckdb/duckdb src/execution/operator/join`: 18 entries, 4 already in the bank, 14 new. New: CMakeLists, join filter pushdown, outer join marker, asof join, blockwise nl join, comparison join, cross product, delim join, join, left delim join

## Hash family · ~10 in bank · 3 verified missing

Missing: classic hash join, partitioned hash join, dynamic hybrid hash join

- ✗ local `src/postgres/src/backend/executor`: no such path under ~/nullion-corpora
- ~ github `apache/spark sql/core/src/main/scala/org/apache/spark/sql/execution/joins`: 19 entries, 1 already in the bank, 18 new (shares almost nothing with the bank: probably not a list of this category). New: BaseJoinExec, BroadcastHashJoinExec, BroadcastNestedLoopJoinExec, BroadcastRangeJoinExec, CartesianProductExec, ChoosePerPartitionRuntimeFilters, ExternalLookupJoinEvaluatorFactory, ExternalLookupJoinExec, ExternalLookupJoinStrategy, HashedRelation

## Distributed and MapReduce · ~15 in bank · 3 verified missing

Missing: replicated join, broadcast join, co-partitioned join

- ~ github `apache/spark sql/core/src/main/scala/org/apache/spark/sql/execution/joins`: 19 entries, 1 already in the bank, 18 new (shares almost nothing with the bank: probably not a list of this category). New: BaseJoinExec, BroadcastHashJoinExec, BroadcastNestedLoopJoinExec, BroadcastRangeJoinExec, CartesianProductExec, ChoosePerPartitionRuntimeFilters, ExternalLookupJoinEvaluatorFactory, ExternalLookupJoinExec, ExternalLookupJoinStrategy, HashedRelation
- ✓ url `https://en.wikipedia.org/wiki/Join_(SQL)`: HTTP 200, 261438 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Streaming and adaptive · ~8 in bank · 3 verified missing

Missing: pipelined hash join, hash ripple join, sliding-window join

- ~ github `apache/flink flink-table/flink-table-runtime/src/main/java/org/apache/flink/table/runtime/operators/join`: 21 entries, 0 already in the bank, 21 new (shares almost nothing with the bank: probably not a list of this category). New: FlinkJoinType, HashJoinOperator, HashJoinType, JoinConditionWithNullFilters, KeyedCoProcessOperatorWithWatermarkDelay, NullAwareJoinHelper, OuterJoinPaddingUtil, SortMergeFullOuterJoinIterator, SortMergeInnerJoinIterator, SortMergeJoinFunction
- ✓ url `https://en.wikipedia.org/wiki/Join_(SQL)`: HTTP 200, 261438 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Bloom and filtering · ~2 in bank · 3 verified missing

Missing: semijoin, predicate transfer, sideways information passing

- ✓ url `https://en.wikipedia.org/wiki/Bloom_filter`: HTTP 200, 547016 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Join_(SQL)`: HTTP 200, 261438 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Multiway and worst-case optimal · ~6 in bank · 2 verified missing

Missing: leapfrog join, Minesweeper

- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `duckdb/duckdb src/execution/operator/join`: 18 entries, 4 already in the bank, 14 new. New: CMakeLists, join filter pushdown, outer join marker, asof join, blockwise nl join, comparison join, cross product, delim join, join, left delim join

## Acyclic queries · ~1 in bank · 2 verified missing

Missing: GYO reduction, hypertree decomposition join

- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://en.wikipedia.org/wiki/Join_(SQL)`: HTTP 200, 261438 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Sort-based · ~5 in bank · 1 verified missing

Missing: parallel sort-merge join

- ✗ local `src/postgres/src/backend/executor`: no such path under ~/nullion-corpora
- ✓ github `duckdb/duckdb src/execution/operator/join`: 18 entries, 4 already in the bank, 14 new. New: CMakeLists, join filter pushdown, outer join marker, asof join, blockwise nl join, comparison join, cross product, delim join, join, left delim join
