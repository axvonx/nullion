# Scope: Name a sorting algorithm
id: sorting-algorithm · by: claude (draft: the owner may veto any line)

Any algorithm that puts the items of a sequence into order, whether by comparing elements, distributing them by key, or running a randomized or physical process. It covers the classic textbook sorts, the modern hybrids used in standard libraries, and the joke sorts that show up in puzzles and lectures.

## Sub-kinds
- exchange and selection sorts: bubble sort, cocktail shaker sort, selection sort, insertion sort
- gap sorts: shell sort, comb sort, library sort
- divide-and-conquer sorts: quicksort, merge sort, pdqsort
- heap and tree sorts: heapsort, smoothsort
- hybrid adaptive sorts: timsort, introsort
- distribution and digit sorts: counting sort, radix sort, bucket sort
- network and parallel sorts: bitonic sort
- joke and physical sorts: bogosort, sleep sort, spaghetti sort

## Main sources
- Sorting algorithm: Wikipedia sorting algorithm list (161 names new to the bank)
- Sorting algorithms: sorting algorithm category (38 names new to the bank)
- Comparison sorts: comparison sorts category (6 names new to the bank)

## In
- A named algorithm that sorts a sequence, found in a textbook, paper, or a language or library's source code, classic or modern.
- Named variants and hybrids count as the answer they vary, such as a quicksort variant counting as quicksort.
- Sorting networks and parallel sorts, when they have a name (bitonic sort).

## Out
- Sort calls and library functions: qsort(3), Array.prototype.sort, Python's sorted(), sort(1).
- Comparators, sort keys and orderings, such as a comparison function or the Schwartzian transform.
- Topological sort, which orders a graph rather than a sequence.
- Searches over sorted data: binary search, interpolation search.
- Shuffles: Fisher–Yates permutes a sequence without ordering it.
- Ordered data structures: balanced trees, skip lists, sorted sets, priority queues.

## Examples
- off-by-one: bubble sort, insertion sort, selection sort, quicksort, merge sort
- npe: heapsort, shell sort, radix sort, counting sort, timsort
- leak: introsort, cocktail shaker sort, comb sort, bucket sort
- race: pdqsort, smoothsort, bitonic sort, library sort
- heisenbug: spaghetti sort, sleep sort, bogosort
