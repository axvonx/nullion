# Source audit: bug (Name a type of bug)

Status approved, 108 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## concurrency defects · ~9 in bank · 9 verified missing

Missing: starvation, lost update, lock convoy, memory ordering bug, lost wakeup, double fetch, lock-order inversion, double unlock, reentrancy bug

- ~ wiki `Category:Concurrency control`: 175 entries, 2 already in the bank, 173 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (lock convoy). New: ACID, Advanced Synchronization Facility, Array Based Queuing Locks, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data
- ✗ local `src/linux/kernel/locking`: no such path under ~/nullion-corpora

## memory errors · ~13 in bank · 5 verified missing

Missing: uninitialized memory read, wild pointer, use-after-return, use-after-scope, uninitialized pointer

- ~ wiki `Category:Memory management`: 185 entries, 2 already in the bank, 183 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: .bss, 3 GB barrier, A20 line, Adaptive replacement cache, Address Windowing Extensions, Alan Jay Smith, Automatic Reference Counting, Automatic variable, Average memory access time, B5000 instruction set
- ✗ local `src/linux/mm`: no such path under ~/nullion-corpora
- ✓ wiki `Category:Software bugs`: 131 entries, 17 already in the bank, 114 new, 13% of it already in the tiers. New: 1994 Mull of Kintyre Chinook crash, 2015 Seville Airbus A400M crash, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, ACropalypse, Antonio Roberts, Apache Allura, Ariane flight V88, Azure DevOps Server, Badlock

## arithmetic and numeric defects · ~7 in bank · 4 verified missing

Missing: integer truncation, catastrophic cancellation, sign extension error, sign extension defect

- ✗ wiki `Category:Floating-point arithmetic`: no such category in the local index
- ✓ local `refs/foldoc-Dictionary.txt`: a file (5451795 bytes) naming 0 of the missing: needs an extract regex to harvest

## heisenbug · ~1 in bank · 2 verified missing

Missing: probe effect, observer effect

- ~ local `refs/jargon`: 1 entries, 0 already in the bank, 1 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 4.4
- ✓ url `http://www.catb.org/jargon/html/index.html`: HTTP 200, 5018 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## control-flow and logic defects · ~8 in bank · 1 verified missing

Missing: boundary condition error

- ✓ wiki `Category:Software bugs`: 131 entries, 17 already in the bank, 114 new, 13% of it already in the tiers. New: 1994 Mull of Kintyre Chinook crash, 2015 Seville Airbus A400M crash, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, ACropalypse, Antonio Roberts, Apache Allura, Ariane flight V88, Azure DevOps Server, Badlock
- ~ local `refs/jargon`: 1 entries, 0 already in the bank, 1 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 4.4
