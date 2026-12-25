# Rejected from the lock bank

Lines removed as not types of lock. Move one back to the bank's Inbox to rescue it.

## 2026-12-05

- priority inheritance (was: Bit Flip, owner-confirmed) — a scheduling protocol applied to a mutex's holder, not a lock; it entered through "protocol" in the Accepts line (owner, 2026-12-05). Its Mars Pathfinder note was the Bit Flip's story.
- priority ceiling protocol (was: Heisenbug, auto) — the same kind: a priority-inversion protocol, not a lock (owner, 2026-12-05).

## 2026-12-07

- BUF_LOCK (suggested: heisenbug) — Macro/API for locking a buffer, not a named lock type.
- Futex Requeue PI (suggested: race) — Futex requeue operation for PI; an operation/API, not a lock type.
- Linux kernel locks Spinlocks rwlock_t (suggested: race) — Page heading fragment concatenating several names, not an answer.
- Priority Ceiling Protocol | Setting the Mutex Attribute's Priority Ceiling (suggested: race) — Priority-inversion protocol, explicitly out of scope.
- Priority Inheritance Protocol | Setting the Mutex Attribute's Protocol (suggested: race) — Priority-inversion protocol, explicitly out of scope.
- mutex/rw (suggested: race) — Heading fragment combining mutex and rw, not a single answer.
- rw_sleep (suggested: heisenbug) — FreeBSD function that sleeps on an rwlock; an API call.

## 2026-12-07

- Hardware Spinlock Framework (suggested: heisenbug) — Kernel framework/API for hardware spinlocks, not a lock type itself.
- Double-checked locking (suggested: npe) — Software design pattern for lazy init, not a lock type.

## 2026-12-18

- Automatic mutual exclusion (suggested: race) — Programming paradigm replacing locks with atomic sections, not a lock
- Distributed lock manager (suggested: leak) — Lock-managing system component, not a type of lock itself
- Double-ended synchronization (suggested: heisenbug) — Synchronization of double-ended queue ends; control scheme, not a lock type.

## 2026-12-23

- hlist_bl lock (suggested: heisenbug) — A list data structure using a bit spinlock, not a lock name

## 2026-12-23, taken out of play by accepted-audit.py

- turnstile — Solaris turnstile is a sleep queue for blocked threads, not a lock

## 2026-12-25

- Data Locking (suggested: race) — the precision check: Generic granularity concept (lock data vs code) from Oracle docs; duplicates the idea of fine-grained locking rather than a named kind of lock.
- Consul lock (suggested: race) — the precision check: A binding/usage of a distributed lock recipe in Consul (session-based KV lock) rather than a distinct named kind; alias of distributed lock.
- Redisson lock (suggested: race) — the precision check: A library's binding of a Redis-based distributed lock (Redlock-like); an alias of distributed lock/Redlock, not a new kind.
- lck_mtx (suggested: heisenbug) — the precision check: XNU's lck_mtx_t is a plain binding of a generic mutex in the Darwin kernel, so it counts as an alias of mutex.
- rename_lock (suggested: heisenbug) — the precision check: Linux VFS rename_lock is a specific seqlock instance (a variable), not a kind of lock.
- runqueue lock (suggested: race) — the precision check: A specific instance (rq->lock) guarding one scheduler structure, not a named kind of lock.
- zone lock (suggested: race) — the precision check: A specific field (zone->lock) guarding one Linux memory zone, an instance rather than a kind.
