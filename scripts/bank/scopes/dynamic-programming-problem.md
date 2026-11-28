# Scope: Name a dynamic programming problem
id: dynamic-programming-problem · by: claude (draft: the owner may veto any line)

A named problem or algorithm whose standard solution is dynamic programming: it breaks the task into overlapping subproblems and combines their optimal answers into a table or memo. Counts for any Unix-like or computing context in which experts name it: textbooks, library docs, source code, and papers. It is the problem or algorithm itself, not the technique used to solve it.

## Sub-kinds
- sequence alignment and distance: edit distance (Levenshtein), Needleman–Wunsch, Smith–Waterman, Wagner–Fischer (the same algorithm as edit distance, so an alias)
- longest-subsequence problems: longest common subsequence, longest increasing subsequence, longest palindromic subsequence
- knapsack and subset problems: 0/1 knapsack, unbounded knapsack, subset sum, partition problem
- counting and change: coin change, rod cutting, egg dropping problem, word break
- interval and tree splits: matrix chain multiplication, optimal binary search tree, optimal polygon triangulation
- graph DP: Floyd–Warshall, Bellman–Ford, Held–Karp (bitmask DP for the travelling salesman problem)
- sequence models: Viterbi algorithm, forward algorithm (for hidden Markov models)

## In
- Named problems and algorithms that experts call dynamic programming, whether textbook classics (knapsack problem), named algorithms from papers or libraries (Needleman–Wunsch, Viterbi algorithm, Held–Karp).
- Named kinds that a real codebase, its docs or a paper uses as a name for the problem, even when the name is a surname or a project name.
- Kinds are counted once, so a name and its textbook alias (Levenshtein distance, edit distance) give one answer.

## Out
- Techniques and principles: memoization, tabulation, optimal substructure, overlapping subproblems, the principle of optimality, the Bellman equation.
- Other paradigms: greedy algorithms (Dijkstra's algorithm, Huffman coding), divide and conquer (merge sort), and the Hungarian algorithm.
- Tools and API calls that happen to solve one: `diff` (the tool; its LCS algorithm is the answer), `difflib`, `functools.lru_cache`, `numpy.convolve`.
- One-off instances: a particular contest problem number, an Advent of Code day, or a puzzle with specific numbers.
- Generic phrases: "dynamic programming", "DP table", "DP problem".

## Examples
- off-by-one: knapsack problem, longest common subsequence, coin change, edit distance, rod cutting
- npe: Needleman–Wunsch, Viterbi algorithm, Held–Karp, Floyd–Warshall, egg dropping problem
- leak: word break, longest palindromic subsequence, optimal binary search tree, Bellman–Ford, subset sum
- race: matrix chain multiplication, Smith–Waterman, forward algorithm, partition problem, unbounded knapsack
- heisenbug: optimal polygon triangulation, Wagner–Fischer, longest increasing subsequence, Baum–Welch (as a DP-based variant), bitmask DP
