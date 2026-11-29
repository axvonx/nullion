# Source audit: conflict-free-replicated-data-type (Name a conflict-free replicated data type)

Status draft, 32 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## maps and documents · ~2 in bank · 4 verified missing

Missing: Automerge, Yjs, LWW-Map, Observed-Remove Map

- ~ github `automerge/automerge rust/automerge/src`: 57 entries, 0 already in the bank, 57 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Automerge). New: actor, actor, admission, admission, anonymize, anonymize, author, author, autocommit, autocommit
- ✗ github `yjs/yjs src/types`: gh api: gh: Not Found (HTTP 404)
- ~ github `basho/riak_dt src`: 15 entries, 1 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: dt.app, dt, dt disable flag, dt emcntr, dt enable flag, dt gcounter, dt gset, dt lwwreg, dt od flag, dt oe flag

## sets · ~8 in bank · 2 verified missing

Missing: Add-Wins Set, Delta-OR-Set

- ✓ github `akka/akka akka-distributed-data/src/main/scala/akka/cluster/ddata`: 22 entries, 5 already in the bank, 17 new. New: DeltaPropagationSelector, DistributedData, DurableStore, EstimatedSize, FastMerge, Flag, Key, LWWMap, ORMap, ORMultiMap
- ~ github `basho/riak_dt src`: 15 entries, 1 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: dt.app, dt, dt disable flag, dt emcntr, dt enable flag, dt gcounter, dt gset, dt lwwreg, dt od flag, dt oe flag
- ✓ url `https://crdt.tech/`: HTTP 200, 13751 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## registers · ~2 in bank · 2 verified missing

Missing: Enable-Wins Flag, Disable-Wins Flag

- ✓ github `akka/akka akka-distributed-data/src/main/scala/akka/cluster/ddata`: 22 entries, 5 already in the bank, 17 new. New: DeltaPropagationSelector, DistributedData, DurableStore, EstimatedSize, FastMerge, Flag, Key, LWWMap, ORMap, ORMultiMap
- ~ github `basho/riak_dt src`: 15 entries, 1 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: dt.app, dt, dt disable flag, dt emcntr, dt enable flag, dt gcounter, dt gset, dt lwwreg, dt od flag, dt oe flag

## sequences and text · ~11 in bank · 1 verified missing

Missing: Eg-walker

- ✗ github `yjs/yjs src/types`: gh api: gh: Not Found (HTTP 404)
- ~ github `automerge/automerge rust/automerge/src`: 57 entries, 0 already in the bank, 57 new (shares almost nothing with the bank: probably not a list of this category). New: actor, actor, admission, admission, anonymize, anonymize, author, author, autocommit, autocommit
- ✓ url `https://crdt.tech/`: HTTP 200, 13751 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## counters · ~4 in bank · 0 verified missing

- ✓ github `akka/akka akka-distributed-data/src/main/scala/akka/cluster/ddata`: 22 entries, 5 already in the bank, 17 new. New: DeltaPropagationSelector, DistributedData, DurableStore, EstimatedSize, FastMerge, Flag, Key, LWWMap, ORMap, ORMultiMap
- ~ github `basho/riak_dt src`: 15 entries, 1 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: dt.app, dt, dt disable flag, dt emcntr, dt enable flag, dt gcounter, dt gset, dt lwwreg, dt od flag, dt oe flag
- ✓ url `https://crdt.tech/`: HTTP 200, 13751 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## rich text · ~1 in bank · 0 verified missing

- ✗ github `yjs/yjs src/types`: gh api: gh: Not Found (HTTP 404)
- ~ github `automerge/automerge rust/automerge/src`: 57 entries, 0 already in the bank, 57 new (shares almost nothing with the bank: probably not a list of this category). New: actor, actor, admission, admission, anonymize, anonymize, author, author, autocommit, autocommit

## trees and graphs · ~2 in bank · 0 verified missing

- ✓ local `refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://crdt.tech/`: HTTP 200, 13751 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
