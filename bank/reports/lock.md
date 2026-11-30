# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## lock

10 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Multiple granularity locking | 0 | 3 | 0 | 0.40 | race | judge | race | — |
| Priority ceiling protocol | 0 | 18 | 1 | 0.40 | leak | counts | race | — |
| Priority inheritance | 21 | 36 | 15 | 0.40 | leak | counts | race | — |
| Locks with ordered sharing | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Szymański's algorithm | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Raymond's algorithm | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Eisenberg & McGuire algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lamport's distributed mutual exclusion algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Maekawa's algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naimi–Trehel algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: access exclusive lock, access share lock, adaptive mutex, advisory lock, anderson lock, auto-inc lock, backoff lock, bakery lock, biased lock, big kernel lock, binary semaphore, bit spinlock, bpf spin lock, brlock, clh lock, cna lock, counting semaphore, critical section, dekker's algorithm, distributed lock, eresource, exclusive lock, executive spin lock, fair lock, fast mutex, file lock, filter lock, fissile lock, futex, gap lock, giant, global interpreter lock, guarded mutex, heavyweight lock, hemlock, hierarchical backoff lock, hmcs lock, in-stack queued spin lock, insert intention lock, intention lock, interrupt spin lock, intrinsic lock, is lock, ix lock, key-range lock, latch, lglock, local lock, lock cohorting, lockmgr lock, lwlock, malthusian lock, mandatory lock, mcs lock, mutex, named mutex, next-key lock, optimistic lock, osq lock, page lock, parking lot lock, partitioned ticket lock, percpu rwsem, pessimistic lock, peterson lock, predicate lock, push lock, qrwlock, qspinlock, queue lock, raw spinlock, rcu, read-write lock, reciprocating lock, record lock, recursive mutex, redlock, relation extension lock, remove lock, rmlock, row exclusive lock, row share lock, row-level lock, rt mutex, rw semaphore, schema lock, semaphore, seqlock, share row exclusive lock, share update exclusive lock, shared lock, shuffle lock, six lock, sleep mutex, spin mutex, spinlock, srw lock, stampedlock, sx lock, table lock, test-and-set lock, test-and-test-and-set lock, thin lock, ticket lock, twa lock, two-phase locking, update lock, ww mutex

## Re-source report

2026-11-30 16:24 UTC, scripts/bank/resource.py (pipeline v1, 567a81a). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 108 -> 118 (10 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 64): 64 -> 64 playable. Still missed (no source names them; add by hand if they belong): none.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Concurrency control, refs/wikipedia-lists/Lock_(computer_science).links.txt.
- **Sub-kinds with no source** (nothing harvested for them; name a listing for each, or edit scripts/bank/scopes/lock.md if the sub-kind is wrong): spin locks, OS, file and kernel-global locks, runtime and distributed locks.
- Cost: 7 calls, 34,769 tokens in, 31,074 out; 161 s wall (scope 32s, memory 55s, sources 8s, pipeline 39s, names 18s, precision 9s).

### Added, by tier

- **Memory leak** (2): Priority ceiling protocol, Priority inheritance
- **Race condition** (2): Lamport's distributed mutual exclusion algorithm, Multiple granularity locking
- **Heisenbug** (6): Eisenberg & McGuire algorithm, Locks with ordered sharing, Maekawa's algorithm, Naimi–Trehel algorithm, Szymański's algorithm, Raymond's algorithm
