# Same-answer audit: lock

"Name a type of lock": 360 pairs scored.

## Suspect aliases (score, line, alias; * = confirmed line)

- 0.26 Anderson lock / array lock *
- 0.26 parking lot lock / WTF::Lock *
- 0.33 update lock / U lock *
- 0.43 Anderson lock / array-based queue lock *

## Possible duplicates (score, a / b, tiers; * = a confirmed line)

- 1.87 SIX lock / sx lock (Heisenbug / Heisenbug) *
- 1.76 intention lock / IS lock (Race condition / Race condition) *
- 1.73 queue lock / qspinlock (Memory leak / Race condition) *
- 1.66 shared lock / ACCESS SHARE lock (Null pointer exception / Heisenbug) *
- 1.62 hierarchical backoff lock / HMCS lock (Heisenbug / Heisenbug) *
- 1.58 ticket lock / TWA lock (Memory leak / Heisenbug) *
- 1.54 next-key lock / key-range lock (Race condition / Heisenbug) *
- 1.48 local lock / lglock (Heisenbug / Heisenbug) *
- 1.44 intention lock / SIX lock (Race condition / Heisenbug) *
- 1.44 exclusive lock / ACCESS EXCLUSIVE lock (Memory leak / Race condition) *
- 1.41 intention lock / IX lock (Race condition / Race condition) *
- 1.40 IS lock / insert intention lock (Race condition / Heisenbug) *
- 1.27 intention lock / insert intention lock (Race condition / Heisenbug) *
- 1.26 raw spinlock / interrupt spin lock (Heisenbug / Heisenbug) *
- 1.23 qspinlock / in-stack queued spin lock (Race condition / Heisenbug) *
- 1.20 mutex / Giant (Off-by-one / Race condition) *
- 1.17 global interpreter lock / lglock (Null pointer exception / Heisenbug) *
- 1.14 mutex / guarded mutex (Off-by-one / Heisenbug) *
- 1.13 semaphore / counting semaphore (Off-by-one / Null pointer exception) *
- 1.13 brlock / rmlock (Heisenbug / Heisenbug) *
- 1.12 spinlock / executive spin lock (Off-by-one / Race condition) *
- 1.12 shared lock / SIX lock (Null pointer exception / Heisenbug) *
- 1.12 read-write lock / rw semaphore (Null pointer exception / Heisenbug) *
- 1.11 spinlock / BPF spin lock (Off-by-one / Heisenbug) *
- 1.11 filter lock / Fair lock (Race condition / Heisenbug) *
- 1.10 queue lock / qrwlock (Memory leak / Heisenbug) *
- 1.09 futex / fast mutex (Memory leak / Heisenbug) *
- 1.09 SHARE ROW EXCLUSIVE lock / SHARE UPDATE EXCLUSIVE lock (Heisenbug / Heisenbug) *
- 1.08 read-write lock / SRW lock (Null pointer exception / Race condition) *
- 1.08 queue lock / Anderson lock (Memory leak / Race condition) *
- 1.08 Anderson lock / TWA lock (Race condition / Heisenbug) *
- 1.07 read-write lock / brlock (Null pointer exception / Heisenbug) *
- 1.06 spinlock / raw spinlock (Off-by-one / Heisenbug) *
- 1.06 spinlock / interrupt spin lock (Off-by-one / Heisenbug) *
- 1.06 spinlock / bit spinlock (Off-by-one / Heisenbug) *
- 1.06 mutex / ww mutex (Off-by-one / Heisenbug) *
- 1.06 mutex / sleep mutex (Off-by-one / Heisenbug) *
- 1.06 backoff lock / hierarchical backoff lock (Memory leak / Heisenbug) *
- 1.05 read-write lock / qrwlock (Null pointer exception / Heisenbug) *
- 1.04 mutex / spin mutex (Off-by-one / Heisenbug) *
- 1.04 mutex / named mutex (Off-by-one / Memory leak) *
- 1.04 mutex / fast mutex (Off-by-one / Heisenbug) *
- 1.03 ticket lock / partitioned ticket lock (Memory leak / Heisenbug) *
- 1.03 spinlock / in-stack queued spin lock (Off-by-one / Heisenbug) *
- 1.03 semaphore / binary semaphore (Off-by-one / Null pointer exception) *
- 1.03 exclusive lock / sx lock (Memory leak / Heisenbug) *
- 1.03 ACCESS SHARE lock / ROW SHARE lock (Heisenbug / Heisenbug) *
- 1.02 spinlock / ticket lock (Off-by-one / Memory leak) *
- 1.02 shared lock / IS lock (Null pointer exception / Race condition) *
- 1.02 rw semaphore / percpu rwsem (Heisenbug / Heisenbug) *
- 1.02 row-level lock / ROW EXCLUSIVE lock (Null pointer exception / Heisenbug) *
- 1.02 mutex / adaptive mutex (Off-by-one / Memory leak) *
- 1.02 executive spin lock / bit spinlock (Race condition / Heisenbug) *
- 1.01 spinlock / qspinlock (Off-by-one / Race condition) *
- 1.01 mutex / rt mutex (Off-by-one / Heisenbug) *
- 1.01 mutex / futex (Off-by-one / Memory leak) *
- 1.01 executive spin lock / interrupt spin lock (Race condition / Heisenbug) *
- 1.01 MCS lock / HMCS lock (Race condition / Heisenbug) *
- 1.00 test-and-set lock / test-and-test-and-set lock (Null pointer exception / Memory leak) *
- 1.00 shared lock / sx lock (Null pointer exception / Heisenbug) *
- 1.00 rmlock / remove lock (Heisenbug / Heisenbug) *
- 1.00 mutex / recursive mutex (Off-by-one / Memory leak) *
