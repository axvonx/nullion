# Breadth pilot: lock (Name a type of lock)

Report only. 117 answers (the owner's picks left out): 29 in the head (the decision model's call, untouched), 88 in the tail, tiered here by how many audiences attest them.
Cut-offs: wiki 1,500 / 5,000 clicks a month (some / strong); hn 50 / 464 mentions in 24 months (linked to wiki's); se 10 / 30 questions; stars 1,000 / 5,000; specialist sources attest at arXiv 10, dblp 10, kernel 10, distro families 20.

| tail tier | bank today | by breadth | by breadth, as of 2024-12 |
|---|---|---|---|
| Null pointer exception | 0 | 0 | 0 |
| Memory leak | 11 | 0 | 0 |
| Race condition | 20 | 2 | 4 |
| Heisenbug | 57 | 86 | 84 |

## 1. Tail answers breadth would move (32 of 88), biggest moves first

- **adaptive mutex**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 1 · arXiv 3 · dblp 9 · se 0 · stars 0 · kernel 0 · distros 0
- **advisory lock**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 11 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 2 · distros 0
- **backoff lock**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **bakery lock**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 770 · hn 2 · arXiv 6 · dblp 10 · se 0 · stars 0 · kernel 2 · distros 0
- **Dekker's algorithm**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 872 · hn 3 · arXiv 1 · dblp 3 · se 0 · stars 0 · kernel 0 · distros 0
- **Peterson lock**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 1,497 · hn 7 · arXiv 6 · dblp 3 · se 0 · stars 0 · kernel 0 · distros 0
- **queue lock**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 2 · arXiv 4 · dblp 4 · se 0 · stars 0 · kernel 13 · distros 0
- **record lock**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 3 · arXiv 0 · dblp 1 · se 25 · stars 0 · kernel 0 · distros 0
- **test-and-test-and-set lock**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 162 · hn 0 · arXiv 1 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **ticket lock**: Memory leak -> Heisenbug (confirmed line: would only be reported) — wiki 159 · hn 1 · arXiv 4 · dblp 2 · se 0 · stars 0 · kernel 0 · distros 0
- **Priority inheritance**: Heisenbug -> Race condition — wiki 190 · hn 12 · arXiv 15 · dblp 28 · se 0 · stars 0 · kernel 21 · distros 0
- **seqlock**: Memory leak -> Race condition (confirmed line: would only be reported) — wiki 577 · hn 6 · arXiv 3 · dblp 2 · se 10 · stars 0 · kernel 86 · distros 0
- **ACCESS EXCLUSIVE lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 7 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **Anderson lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **biased lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 1 · dblp 4 · se 8 · stars 0 · kernel 0 · distros 0
- **big kernel lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 158 · hn 1 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 2 · distros 0
- **CLH lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 1 · arXiv 2 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **executive spin lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **filter lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 1 · arXiv 1 · dblp 0 · se 0 · stars 0 · kernel 1 · distros 0
- **gap lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 1 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **Giant**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 12 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **intention lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **IS lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **IX lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **mandatory lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 7 · arXiv 1 · dblp 0 · se 0 · stars 0 · kernel 3 · distros 0
- **MCS lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 9 · dblp 2 · se 0 · stars 0 · kernel 3 · distros 0
- **next-key lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **predicate lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 0 · dblp 6 · se 0 · stars 0 · kernel 0 · distros 0
- **qspinlock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 0 · arXiv 2 · dblp 0 · se 0 · stars 0 · kernel 2 · distros 0
- **Redlock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 30 · arXiv 1 · dblp 0 · se 9 · stars 0 · kernel 0 · distros 0
- **SRW lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 20 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **update lock**: Race condition -> Heisenbug (confirmed line: would only be reported) — wiki 0 · hn 9 · arXiv 20 · dblp 0 · se 0 · stars 0 · kernel 3 · distros 0

## 2. Backtest: tail tiers that drifted between 2024-12 and now (2)

- **Dekker's algorithm**: Race condition -> Heisenbug (1 tier) — wiki: 1,692 -> 872
- **Peterson lock**: Race condition -> Heisenbug (1 tier) — wiki: 2,780 -> 1,497

## 3. Hacker News bursts: mentions at least tripled in the last 12 months (0)


## 4. The two general audiences disagree outright (0): a namesake or a missing link?


## 5. Head answers neither general audience attests (18 of 29)

- **distributed lock** (Null pointer exception, familiarity 3.6) — wiki 188 · hn 29 · arXiv 13 · dblp 16 · se 53 · stars 0 · kernel 5 · distros 0
- **row-level lock** (Null pointer exception, familiarity 3.4) — wiki 0 · hn 17 · arXiv 0 · dblp 1 · se 0 · stars 0 · kernel 0 · distros 0
- **named mutex** (Memory leak, familiarity 3.0) — wiki 0 · hn 3 · arXiv 1 · dblp 0 · se 0 · stars 0 · kernel 4 · distros 0
- **shared lock** (Null pointer exception, familiarity 3.0) — wiki 0 · hn 19 · arXiv 3 · dblp 6 · se 4 · stars 0 · kernel 256 · distros 19
- **two-phase locking** (Null pointer exception, familiarity 2.9) — wiki 520 · hn 3 · arXiv 15 · dblp 43 · se 0 · stars 0 · kernel 0 · distros 0
- **test-and-set lock** (Null pointer exception, familiarity 2.8) — wiki 747 · hn 0 · arXiv 1 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **binary semaphore** (Null pointer exception, familiarity 2.8) — wiki 0 · hn 4 · arXiv 4 · dblp 4 · se 45 · stars 0 · kernel 1 · distros 0
- **intrinsic lock** (Memory leak, familiarity 2.7) — wiki 1,120 · hn 7 · arXiv 2 · dblp 1 · se 0 · stars 0 · kernel 1 · distros 2
- **heavyweight lock** (Heisenbug, familiarity 2.7) — wiki 0 · hn 3 · arXiv 1 · dblp 0 · se 0 · stars 0 · kernel 1 · distros 0
- **table lock** (Null pointer exception, familiarity 2.7) — wiki 0 · hn 13 · arXiv 2 · dblp 0 · se 42 · stars 0 · kernel 55 · distros 0
- **counting semaphore** (Null pointer exception, familiarity 2.6) — wiki 0 · hn 4 · arXiv 0 · dblp 1 · se 4 · stars 0 · kernel 2 · distros 0
- **rw semaphore** (Heisenbug, familiarity 2.6) — wiki 0 · hn 1 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 115 · distros 0
- **recursive mutex** (Memory leak, familiarity 2.5) — wiki 193 · hn 4 · arXiv 8 · dblp 4 · se 233 · stars 0 · kernel 10 · distros 0
- **spin mutex** (Heisenbug, familiarity 2.3) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **page lock** (Memory leak, familiarity 2.3) — wiki 0 · hn 2 · arXiv 3 · dblp 1 · se 0 · stars 0 · kernel 25 · distros 0
- **thin lock** (Heisenbug, familiarity 2.2) — wiki 0 · hn 0 · arXiv 0 · dblp 1 · se 0 · stars 0 · kernel 0 · distros 0
- **key-range lock** (Heisenbug, familiarity 2.1) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 0
- **latch** (Memory leak, familiarity 2.0) — wiki 0 · hn 0 · arXiv 0 · dblp 0 · se 0 · stars 0 · kernel 0 · distros 1

## 6. Answers with no unambiguous phrase (2): text sources cannot see them

latch, Hemlock

