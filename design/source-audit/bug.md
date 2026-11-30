# Source audit: bug (Name a type of bug)

Status approved, 117 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## arithmetic and numeric defects · ~8 in bank · 6 verified missing

Missing: catastrophic cancellation, truncation error, Y10K problem, leap second bug, endianness bug, sign extension bug

- ✗ wiki `Category:Floating-point arithmetic`: no such category in the local index
- ✓ local `refs/foldoc-Dictionary.txt`: a file (5451795 bytes) naming 0 of the missing: needs an extract regex to harvest

## concurrency defects · ~10 in bank · 6 verified missing

Missing: resource starvation, lost update, lock convoy, lock-order inversion, lost wakeup, memory ordering bug

- ~ wiki `Category:Concurrency control`: 175 entries, 2 already in the bank, 173 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (lock convoy). New: ACID, Advanced Synchronization Facility, Array Based Queuing Locks, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data
- ~ local `kernel/linux-src/kernel/locking`: 21 entries, 0 already in the bank, 21 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: lock events, spinlock debug, test ww mutex, percpu rwsem, rtmutex, rtmutex api, mutex, irqflag debug, rwbase rt, locktorture

## memory errors · ~13 in bank · 2 verified missing

Missing: wild pointer, strict aliasing violation

- ✓ wiki `Category:Software bugs`: 131 entries, 28 already in the bank, 103 new, 21% of it already in the tiers. New: 1994 Mull of Kintyre Chinook crash, 2015 Seville Airbus A400M crash, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, ACropalypse, Antonio Roberts, Apache Allura, Ariane flight V88, Azure DevOps Server, Badlock
- ~ local `kernel/linux-src/mm`: 136 entries, 0 already in the bank, 136 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: gup test, filemap, shrinker debug, percpu km, page frag cache, slab common, pgtable generic, char mem, cma debug, bpf memcontrol

## control-flow and logic defects · ~7 in bank · 1 verified missing

Missing: dangling else

- ✓ wiki `Category:Software bugs`: 131 entries, 28 already in the bank, 103 new, 21% of it already in the tiers. New: 1994 Mull of Kintyre Chinook crash, 2015 Seville Airbus A400M crash, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, ACropalypse, Antonio Roberts, Apache Allura, Ariane flight V88, Azure DevOps Server, Badlock
- ~ local `refs/jargon`: 1 entries, 0 already in the bank, 1 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 4.4

## heisenbug · ~2 in bank · 0 verified missing

- ✓ url `https://en.wikipedia.org/wiki/Heisenbug`: HTTP 200, 127761 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
