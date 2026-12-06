# Authority discovery: conflict-free-replicated-data-type (Name a conflict-free replicated data type)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type: head 19/21, bank 19/32, 75 list items. Wikipedia CRDT article with sections for each known type: G-Counter, PN-Counter, G-Set, 2P-Set, LWW-Element-Set, OR-Set, sequence CRDTs (Treedoc, RGA, Logoot, W
- ★ candidate https://hackage.haskell.org/package/crdt-10.2/docs/doc-index.html: head 15/21, bank 10/32, 121 list items. Source-code index of a published CRDT library: module names list the implemented types (GCounter, PNCounter, LWW, MV register, GSet, TwoPSet, ORSet, RGA, etc.)
  - new to the bank (examples): Add, AddAfter, advanceFromLWW, AsEmpty, CausalOrd, Clock, Decrement, deleteMany, fromList, fromString, getMacAddress, getMax, getPid, getTime, getTimes, Increment, Intent, isEmpty, isKnown, isNotEmpty
- · https://crdt.tech/implementations: head 8/21, bank 6/32, 144 list items. Maintained registry of CRDT implementations/libraries (Automerge, Yjs, Loro, Yorkie, etc.) that point to their supported types
- · https://crdt.tech/papers.html: head 7/21, bank 16/32, 21 list items. Maintained, comprehensive bibliography of CRDT research papers (filterable by topic), useful for harvesting named designs such as Logoot, LSEQ, Treedoc, RGA, YA
- · https://www.csa.iisc.ac.in/~raghavan/CleanedPods2021/crdt-shapiro-2011-techreport.pdf: head 2/21, bank 1/32, 0 list items. Copy of Shapiro et al.'s INRIA RR-7506 'comprehensive study' (official HAL record: hal.inria.fr/inria-00555588). It catalogs the classic CRDT portfolio: counter
- · https://arxiv.org/pdf/1710.04469: head 0/21, bank 0/32, 0 list items. Pure Operation-Based Replicated Data Types: has a catalog of op-based CRDT designs (GCounter, PNCounter, GSet, 2PSet, Add-Wins Set, Remove-Wins Set, Multi-Value
